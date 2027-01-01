import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { install } from "../../dist/engine/installer.js";
import { detectStack } from "../../dist/engine/stack-detector.js";
import { resolveDefaultSource } from "../../dist/engine/version.js";

const root = path.resolve("tests/fixtures/e2e");
const fixtures = [
  { name: "next-nest-postgres", expected: ["Next.js", "NestJS", "pg"] },
  { name: "react-node-mongodb", expected: ["React", "Express", "mongoose"] },
  { name: "django-postgresql", expected: ["Django", "psycopg"] },
  { name: "spring-boot", expected: ["Spring Boot", "org.postgresql:postgresql"] },
  { name: "aspnet", expected: ["ASP.NET"] },
  { name: "laravel", expected: ["Laravel"] },
  { name: "expo-app", expected: ["Expo", "Mobile Engineering", "mobile-engineering"] },
  { name: "react-native-cli", expected: ["React Native CLI", "Mobile Engineering", "mobile-engineering"] },
  { name: "flutter-app", expected: ["Dart", "Flutter", "Mobile Engineering", "mobile-engineering"] }
];

test("representative projects are detected and receive only the supported Copilot adapter", async (t) => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-e2e-stacks-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));

  for (const fixture of fixtures) {
    const project = path.join(parent, fixture.name);
    await cp(path.join(root, fixture.name), project, { recursive: true });

    const detection = await detectStack(project);
    const found = new Set(detection.findings.map((item) => item.name));
    for (const expected of fixture.expected) {
      assert.ok(found.has(expected), `${fixture.name} did not detect ${expected}; got ${[...found].join(", ")}`);
    }

    const sourceFileNames = (await readdir(project)).sort();
    const result = await install({ target: project, source: resolveDefaultSource() });
    assert.equal(result.conflicts.length, 0, `${fixture.name} had unexpected install conflicts`);
    assert.equal(result.changed, true);
    assert.equal(result.stack.length, detection.findings.length);
    const manifest = JSON.parse(await readFile(path.join(project, ".devkit/installer-manifest.json"), "utf8"));
    assert.equal(manifest.adapter, "github-copilot");
    assert.deepEqual((await readdir(project)).filter((name) => sourceFileNames.includes(name)).sort(), sourceFileNames);
  }
});

test("mobile versions retain their declared or configured provenance", async (t) => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-e2e-mobile-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));

  for (const fixtureName of ["expo-app", "react-native-cli", "flutter-app", "web-react"]) {
    const project = path.join(parent, fixtureName);
    await cp(path.join(root, fixtureName), project, { recursive: true });
  }

  const expo = await detectStack(path.join(parent, "expo-app"));
  const expoFinding = expo.findings.find((item) => item.name === "Expo");
  assert.equal(expoFinding?.version, "~53.0.0");
  assert.equal(expoFinding?.versionKind, "declared");
  assert.equal(expoFinding?.versionSource, "package.json");
  assert.equal(expoFinding?.category, "framework");
  assert.ok(expo.findings.some((item) => item.category === "workflow" && item.name === "Mobile Engineering"));
  assert.ok(expo.findings.some((item) => item.category === "skill" && item.name === "mobile-engineering"));
  assert.equal(expo.findings.some((item) => item.name === "React Native CLI"), false);

  const bare = await detectStack(path.join(parent, "react-native-cli"));
  const bareFinding = bare.findings.find((item) => item.name === "React Native CLI");
  assert.equal(bareFinding?.version, "0.76.6");
  assert.equal(bareFinding?.versionKind, "declared");
  assert.equal(bareFinding?.versionSource, "package.json");
  assert.equal(bareFinding?.category, "framework");
  assert.ok(bare.findings.some((item) => item.category === "workflow" && item.name === "Mobile Engineering"));
  assert.ok(bare.findings.some((item) => item.category === "skill" && item.name === "mobile-engineering"));
  assert.equal(bare.findings.some((item) => item.name === "Expo"), false);

  const flutter = await detectStack(path.join(parent, "flutter-app"));
  const flutterFinding = flutter.findings.find((item) => item.name === "Flutter");
  assert.equal(flutterFinding?.version, "3.29.2");
  assert.equal(flutterFinding?.versionKind, "configured");
  assert.equal(flutterFinding?.versionSource, ".fvmrc");
  assert.equal(flutterFinding?.category, "framework");
  assert.ok(flutterFinding?.evidence.includes("pubspec.yaml Flutter SDK dependency"));
  assert.ok(flutter.findings.some((item) => item.category === "workflow" && item.name === "Mobile Engineering"));
  assert.ok(flutter.findings.some((item) => item.category === "skill" && item.name === "mobile-engineering"));

  const flutterOverride = path.join(parent, "flutter-override");
  await cp(path.join(root, "flutter-app"), flutterOverride, { recursive: true });
  await writeFile(path.join(flutterOverride, ".flutter-version"), "3.30.1\n");
  const overrideDetection = await detectStack(flutterOverride);
  const overrideFinding = overrideDetection.findings.find((item) => item.name === "Flutter");
  assert.equal(overrideFinding?.version, "3.30.1");
  assert.equal(overrideFinding?.versionKind, "configured");
  assert.equal(overrideFinding?.versionSource, ".flutter-version");

  const expoConfigOnly = path.join(parent, "expo-config-only");
  await mkdir(expoConfigOnly);
  await writeFile(path.join(expoConfigOnly, "package.json"), JSON.stringify({
    dependencies: { "react-native": "0.76.6" }
  }));
  await writeFile(path.join(expoConfigOnly, "app.json"), JSON.stringify({
    expo: { sdkVersion: "54.0.0" }
  }));
  const configOnlyDetection = await detectStack(expoConfigOnly);
  const configOnlyExpo = configOnlyDetection.findings.find((item) => item.name === "Expo");
  assert.equal(configOnlyExpo?.version, "54.0.0");
  assert.equal(configOnlyExpo?.versionKind, "configured");
  assert.equal(configOnlyExpo?.versionSource, "app.json");
  assert.equal(configOnlyDetection.findings.some((item) => item.name === "React Native CLI"), false);

  const malformedFvm = path.join(parent, "flutter-malformed-fvmrc");
  await mkdir(malformedFvm);
  await writeFile(path.join(malformedFvm, "pubspec.yaml"), "dependencies:\n  flutter:\n    sdk: flutter\n");
  await writeFile(path.join(malformedFvm, ".fvmrc"), "{ invalid json");
  const malformedDetection = await detectStack(malformedFvm);
  const malformedFlutter = malformedDetection.findings.find((item) => item.name === "Flutter");
  assert.equal(malformedFlutter?.version, undefined);
  assert.equal(malformedFlutter?.versionKind, undefined);
  assert.equal(malformedFlutter?.versionSource, undefined);
  assert.ok(malformedDetection.warnings.some((warning) => warning.includes(".fvmrc is invalid JSON")));

  const missingFvmVersion = path.join(parent, "flutter-missing-fvm-version");
  await mkdir(missingFvmVersion);
  await writeFile(path.join(missingFvmVersion, "pubspec.yaml"), "dependencies:\n  flutter:\n    sdk: flutter\n");
  await writeFile(path.join(missingFvmVersion, ".fvmrc"), JSON.stringify({ channel: "stable" }));
  const missingVersionDetection = await detectStack(missingFvmVersion);
  const missingVersionFlutter = missingVersionDetection.findings.find((item) => item.name === "Flutter");
  assert.equal(missingVersionFlutter?.version, undefined);
  assert.equal(missingVersionFlutter?.versionKind, undefined);
  assert.equal(missingVersionFlutter?.versionSource, undefined);
  assert.equal(missingVersionDetection.warnings.length, 0);

  const invalidDependencyVersion = path.join(parent, "invalid-dependency-version");
  await mkdir(invalidDependencyVersion);
  await writeFile(path.join(invalidDependencyVersion, "package.json"), JSON.stringify({
    dependencies: { "react-native": "^not-a-version" }
  }));
  const invalidVersionDetection = await detectStack(invalidDependencyVersion);
  const invalidVersionFinding = invalidVersionDetection.findings.find((item) => item.name === "React Native CLI");
  assert.ok(invalidVersionFinding);
  assert.equal(invalidVersionFinding.version, undefined);
  assert.equal(invalidVersionFinding.versionKind, undefined);
  assert.equal(invalidVersionFinding.versionSource, undefined);

  const web = await detectStack(path.join(parent, "web-react"));
  assert.equal(web.findings.some((item) =>
    item.name === "Expo" || item.name === "React Native CLI" || item.name === "Flutter"
  ), false);
  assert.ok(web.findings.some((item) => item.category === "framework" && item.name === "React"));
});

test("AI hints remain evidence-only and do not activate infrastructure", async (t) => {
  const parent = await mkdtemp(path.join(os.tmpdir(), "devkit-e2e-ai-"));
  t.after(async () => rm(parent, { recursive: true, force: true }));
  await writeFile(path.join(parent, "package.json"), JSON.stringify({
    private: true,
    dependencies: {
      openai: "1.0.0",
      "@qdrant/js-client-rest": "1.0.0",
      "@modelcontextprotocol/sdk": "1.0.0"
    }
  }));
  await writeFile(path.join(parent, ".mcp.json"), JSON.stringify({ mcpServers: {} }));

  const detection = await detectStack(parent);
  const found = new Set(detection.findings.map((item) => item.name));
  assert.ok(found.has("OpenAI provider SDK"));
  assert.ok(found.has("Qdrant"));
  assert.ok(found.has("MCP integration"));
  assert.ok(found.has("MCP configuration"));
  assert.ok(detection.findings.every((item) =>
    item.category !== "framework" || item.name !== "OpenAI provider SDK"
  ));
});
