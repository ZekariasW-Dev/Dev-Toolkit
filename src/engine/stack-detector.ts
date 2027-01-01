import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../utils/path-safety";

export interface StackFinding {
  category: string;
  name: string;
  evidence: string[];
  confidence: "high" | "medium";
  /** A declared dependency specifier or project-configured pin, never an installed version. */
  version?: string;
  versionKind?: "declared" | "configured";
  versionSource?: string;
}

export interface StackDetection {
  findings: StackFinding[];
  warnings: string[];
}

async function exists(root: string, relative: string): Promise<boolean> {
  try {
    await access(path.join(root, relative));
    return true;
  } catch (error) {
    if (isMissing(error)) return false;
    throw error;
  }
}

async function readJsonDependencies(root: string, warnings: string[]): Promise<Map<string, string>> {
  try {
    const content = await readFile(path.join(root, "package.json"), "utf8");
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      warnings.push("package.json is invalid JSON; JavaScript framework and database hints were skipped.");
      return new Map();
    }
    if (typeof parsed !== "object" || parsed === null) {
      warnings.push("package.json does not contain a JSON object; package-based hints were skipped.");
      return new Map();
    }
    const record = parsed as Record<string, unknown>;
    const dependencies = new Map<string, string>();
    for (const key of ["dependencies", "devDependencies", "optionalDependencies"]) {
      const value = record[key];
      if (typeof value === "object" && value !== null) {
        for (const [name, version] of Object.entries(value)) {
          dependencies.set(name, typeof version === "string" ? version : "");
        }
      }
    }
    return dependencies;
  } catch (error) {
    if (isMissing(error)) return new Map();
    throw error;
  }
}

async function readComposerDependencies(root: string, warnings: string[]): Promise<Set<string>> {
  try {
    const content = await readFile(path.join(root, "composer.json"), "utf8");
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      warnings.push("composer.json is invalid JSON; PHP framework hints were skipped.");
      return new Set();
    }
    if (typeof parsed !== "object" || parsed === null) {
      warnings.push("composer.json does not contain a JSON object; PHP framework hints were skipped.");
      return new Set();
    }
    const record = parsed as Record<string, unknown>;
    const dependencies = new Set<string>();
    for (const key of ["require", "require-dev"]) {
      const value = record[key];
      if (typeof value === "object" && value !== null) {
        for (const name of Object.keys(value)) dependencies.add(name);
      }
    }
    return dependencies;
  } catch (error) {
    if (isMissing(error)) return new Set();
    throw error;
  }
}

async function readTextIfPresent(root: string, relative: string): Promise<string | undefined> {
  try {
    return await readFile(path.join(root, relative), "utf8");
  } catch (error) {
    if (isMissing(error)) return undefined;
    throw error;
  }
}

function declaredDependencyVersion(specification: string | undefined): string | undefined {
  const value = specification?.trim();
  if (!value) return undefined;
  const version = "v?(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)\\.(?:0|[1-9]\\d*)(?:-[0-9A-Za-z.-]+)?(?:\\+[0-9A-Za-z.-]+)?";
  const comparator = `(?:\\^|~|>=?|<=?|=)?\\s*${version}`;
  const clause = `${comparator}(?:\\s+${comparator})*`;
  return new RegExp(`^${clause}(?:\\s*\\|\\|\\s*${clause})*$`).test(value) ? value : undefined;
}

function expoAppConfig(appJson: unknown): { version?: string } | undefined {
  if (typeof appJson !== "object" || appJson === null) return undefined;
  const record = appJson as Record<string, unknown>;
  const expo = record.expo;
  if (typeof expo !== "object" || expo === null) return undefined;
  const sdkVersion = (expo as Record<string, unknown>).sdkVersion;
  return typeof sdkVersion === "string" && sdkVersion.trim() ? { version: sdkVersion.trim() } : {};
}

export async function detectStack(root: string): Promise<StackDetection> {
  const findings: StackFinding[] = [];
  const warnings: string[] = [];
  let rootEntries: string[] = [];
  try {
    rootEntries = await readdir(root);
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  const add = (
    category: string,
    name: string,
    evidence: string[],
    confidence: "high" | "medium" = "high",
    version?: string,
    versionKind?: StackFinding["versionKind"],
    versionSource?: string
  ) => {
    findings.push({
      category,
      name,
      evidence,
      confidence,
      ...(version ? { version, versionKind, versionSource } : {})
    });
  };

  const packageJson = await exists(root, "package.json");
  const packageLock = await exists(root, "package-lock.json");
  const pnpmLock = await exists(root, "pnpm-lock.yaml");
  const yarnLock = await exists(root, "yarn.lock");
  const bunLock = await exists(root, "bun.lockb") || await exists(root, "bun.lock");
  const typeScriptConfig = await exists(root, "tsconfig.json");
  if (packageJson) {
    add("language", "JavaScript", ["package.json"]);
    if (typeScriptConfig) {
      add("language", "TypeScript", ["tsconfig.json"]);
      add("build_system", "TypeScript configuration", ["tsconfig.json"]);
    }
    if (packageLock) add("package_manager", "npm", ["package-lock.json"]);
    if (pnpmLock) add("package_manager", "pnpm", ["pnpm-lock.yaml"]);
    if (yarnLock) add("package_manager", "Yarn", ["yarn.lock"]);
    if (bunLock) add("package_manager", "Bun", ["bun.lock or bun.lockb"]);
    const dependencies = await readJsonDependencies(root, warnings);
    const expoDependency = dependencies.get("expo");
    const reactNativeDependency = dependencies.get("react-native");

    let expoVersion = declaredDependencyVersion(expoDependency);
    let expoVersionKind: StackFinding["versionKind"] = expoVersion ? "declared" : undefined;
    let expoVersionSource = expoVersion ? "package.json" : undefined;
    let expoConfigPresent = await exists(root, "app.config.js") || await exists(root, "app.config.ts");
    for (const configFile of ["app.json", "app.config.json"]) {
      const text = await readTextIfPresent(root, configFile);
      if (!text) continue;
      try {
        const expoConfig = expoAppConfig(JSON.parse(text));
        if (expoConfig) {
          expoConfigPresent = true;
          if (!expoVersion && expoConfig.version) {
            expoVersion = expoConfig.version;
            expoVersionKind = "configured";
            expoVersionSource = configFile;
          }
        }
      } catch {
        warnings.push(`${configFile} is invalid JSON; Expo SDK version could not be resolved.`);
      }
    }

    if (expoDependency !== undefined || expoConfigPresent) {
      const evidence = [
        ...(expoDependency !== undefined ? [`package.json dependency: expo@${expoDependency}`] : []),
        ...(expoConfigPresent ? ["Expo app config marker"] : [])
      ];
      add(
        "framework",
        "Expo",
        evidence,
        expoDependency !== undefined ? "high" : "medium",
        expoVersion,
        expoVersionKind,
        expoVersionSource
      );
      add("workflow", "Mobile Engineering", ["Expo framework detected"], "high");
      add("skill", "mobile-engineering", ["Expo framework detected"], "high");
    } else if (reactNativeDependency !== undefined) {
      const reactNativeVersion = declaredDependencyVersion(reactNativeDependency);
      add(
        "framework",
        "React Native CLI",
        [`package.json dependency: react-native@${reactNativeDependency}`],
        "high",
        reactNativeVersion,
        reactNativeVersion ? "declared" : undefined,
        reactNativeVersion ? "package.json" : undefined
      );
      add("workflow", "Mobile Engineering", ["Bare React Native framework detected"], "high");
      add("skill", "mobile-engineering", ["Bare React Native framework detected"], "high");
    }

    const frameworkPackages: Record<string, string> = {
      react: "React",
      next: "Next.js",
      vue: "Vue",
      "@angular/core": "Angular",
      svelte: "Svelte",
      express: "Express",
      "@nestjs/core": "NestJS",
      hono: "Hono"
    };
    for (const [packageName, framework] of Object.entries(frameworkPackages)) {
      if (dependencies.has(packageName)) {
        add("framework", framework, ["package.json dependency name"], "medium");
      }
    }
    for (const packageName of ["vitest", "@vitest/runner"]) {
      if (dependencies.has(packageName)) add("test_system", "Vitest", ["package.json dependency name"], "medium");
    }
    for (const packageName of ["jest", "@jest/core"]) {
      if (dependencies.has(packageName)) add("test_system", "Jest", ["package.json dependency name"], "medium");
    }
    for (const packageName of ["playwright", "@playwright/test"]) {
      if (dependencies.has(packageName)) add("test_system", "Playwright", ["package.json dependency name"], "medium");
    }
    for (const databasePackage of ["pg", "mysql2", "mongoose", "mssql", "ioredis", "prisma", "@prisma/client"]) {
      if (dependencies.has(databasePackage)) {
        add("database_hint", databasePackage, ["package.json dependency name"], "medium");
      }
    }
    const aiProviderPackages: Record<string, string> = {
      openai: "OpenAI provider SDK",
      "@anthropic-ai/sdk": "Anthropic provider SDK",
      "@google/genai": "Google GenAI provider SDK",
      "@huggingface/transformers": "Hugging Face Transformers.js",
    };
    for (const [packageName, capability] of Object.entries(aiProviderPackages)) {
      if (dependencies.has(packageName)) {
        add("ai_hint", capability, ["package.json dependency name"], "medium");
      }
    }
    const ragPackages: Record<string, string> = {
      langchain: "LangChain RAG/orchestration",
      "@langchain/core": "LangChain RAG/orchestration",
      llamaindex: "LlamaIndex RAG/orchestration",
    };
    for (const [packageName, capability] of Object.entries(ragPackages)) {
      if (dependencies.has(packageName)) {
        add("ai_hint", capability, ["package.json dependency name"], "medium");
      }
    }
    const vectorPackages: Record<string, string> = {
      "@qdrant/js-client-rest": "Qdrant",
      "@pinecone-database/pinecone": "Pinecone",
      "weaviate-ts-client": "Weaviate",
      chromadb: "Chroma",
    };
    for (const [packageName, provider] of Object.entries(vectorPackages)) {
      if (dependencies.has(packageName)) {
        add("vector_hint", provider, ["package.json dependency name"], "medium");
      }
    }
    if (dependencies.has("@modelcontextprotocol/sdk") || dependencies.has("@modelcontextprotocol/server")) {
      add("ai_hint", "MCP integration", ["package.json dependency name"], "medium");
    }
    if (await exists(root, "pnpm-workspace.yaml")) {
      add("architecture", "pnpm workspace", ["pnpm-workspace.yaml"]);
    } else if (await exists(root, "lerna.json")) {
      add("architecture", "Lerna monorepo", ["lerna.json"]);
    } else if (await exists(root, "nx.json")) {
      add("architecture", "Nx monorepo", ["nx.json"]);
    }
  }

  const markers: Array<[string, string, string, string]> = [
    ["pyproject.toml", "Python", "language", "pyproject.toml"],
    ["requirements.txt", "Python", "language", "requirements.txt"],
    ["Pipfile", "Python", "language", "Pipfile"],
    ["go.mod", "Go", "language", "go.mod"],
    ["Cargo.toml", "Rust", "language", "Cargo.toml"],
    ["pom.xml", "Java", "language", "pom.xml"],
    ["build.gradle", "Java", "language", "build.gradle"],
    ["composer.json", "PHP", "language", "composer.json"],
    ["pubspec.yaml", "Dart", "language", "pubspec.yaml"],
    ["Directory.Build.props", "C#", "language", "Directory.Build.props"]
  ];
  for (const [file, name, category, evidence] of markers) {
    if (await exists(root, file)) {
      add(category, name, [evidence]);
    }
  }

  const pubspecText = await readTextIfPresent(root, "pubspec.yaml");
  if (pubspecText) {
    const flutterSdkDependency = /^\s{2,}flutter:\s*(?:$|sdk:\s*flutter\b)/m.test(pubspecText);
    if (flutterSdkDependency) {
      let flutterVersion: string | undefined;
      let flutterVersionSource: string | undefined;
      let versionEvidence = "pubspec.yaml Flutter SDK dependency";

      const flutterVersionText = await readTextIfPresent(root, ".flutter-version");
      if (flutterVersionText?.trim()) {
        flutterVersion = flutterVersionText.trim();
        flutterVersionSource = ".flutter-version";
        versionEvidence = ".flutter-version";
      }

      const fvmText = await readTextIfPresent(root, ".fvmrc");
      if (!flutterVersion && fvmText) {
        try {
          const parsed: unknown = JSON.parse(fvmText);
          if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
            const configuredVersion = (parsed as Record<string, unknown>).flutterSdkVersion;
            if (typeof configuredVersion === "string" && configuredVersion.trim()) {
              flutterVersion = configuredVersion.trim();
              flutterVersionSource = ".fvmrc";
              versionEvidence = ".fvmrc flutterSdkVersion";
            }
          }
        } catch {
          warnings.push(".fvmrc is invalid JSON; Flutter SDK version could not be resolved.");
        }
      }

      add(
        "framework",
        "Flutter",
        [versionEvidence, "pubspec.yaml Flutter SDK dependency"],
        "high",
        flutterVersion,
        flutterVersion ? "configured" : undefined,
        flutterVersionSource
      );
      add("workflow", "Mobile Engineering", ["Flutter framework detected"], "high");
      add("skill", "mobile-engineering", ["Flutter framework detected"], "high");
    }
  }

  const pythonDependencySources = ["requirements.txt", "pyproject.toml", "Pipfile"];
  for (const source of pythonDependencySources) {
    if (!(await exists(root, source))) continue;
    const text = await readFile(path.join(root, source), "utf8");
    const dependencies = new Set(
      [...text.matchAll(/^\s*["']?([a-zA-Z][a-zA-Z0-9_.-]*)/gm)]
        .map((match) => match[1].toLowerCase().replace(/_/g, "-"))
    );
    const pythonFrameworks: Record<string, string> = {
      django: "Django",
      flask: "Flask",
      fastapi: "FastAPI"
    };
    for (const [dependency, framework] of Object.entries(pythonFrameworks)) {
      if (dependencies.has(dependency)) {
        add("framework", framework, [source + " dependency name"], "medium");
      }
    }
    for (const dependency of ["psycopg", "psycopg2", "psycopg2-binary"]) {
      if (dependencies.has(dependency)) {
        add("database_hint", dependency, [source + " dependency name"], "medium");
      }
    }
    const pythonAiProviders: Record<string, string> = {
      openai: "OpenAI provider SDK",
      anthropic: "Anthropic provider SDK",
      "google-genai": "Google GenAI provider SDK",
      "sentence-transformers": "Sentence Transformers",
      transformers: "Hugging Face Transformers",
      trackio: "Trackio observability",
    };
    for (const [dependency, capability] of Object.entries(pythonAiProviders)) {
      if (dependencies.has(dependency)) {
        add("ai_hint", capability, [source + " dependency name"], "medium");
      }
    }
    const pythonRagPackages: Record<string, string> = {
      langchain: "LangChain RAG/orchestration",
      "llama-index": "LlamaIndex RAG/orchestration",
    };
    for (const [dependency, capability] of Object.entries(pythonRagPackages)) {
      if (dependencies.has(dependency)) {
        add("ai_hint", capability, [source + " dependency name"], "medium");
      }
    }
    const pythonVectorPackages: Record<string, string> = {
      "qdrant-client": "Qdrant",
      pinecone: "Pinecone",
      "weaviate-client": "Weaviate",
      chromadb: "Chroma",
      pgvector: "PostgreSQL pgvector",
    };
    for (const [dependency, provider] of Object.entries(pythonVectorPackages)) {
      if (dependencies.has(dependency)) {
        add("vector_hint", provider, [source + " dependency name"], "medium");
      }
    }
    if (dependencies.has("mcp")) {
      add("ai_hint", "MCP integration", [source + " dependency name"], "medium");
    }
  }

  if (await exists(root, ".mcp.json") || await exists(root, "mcp.json")) {
    add("ai_hint", "MCP configuration", ["MCP configuration file"], "medium");
  }

  const composerJson = await exists(root, "composer.json");
  if (composerJson) {
    const dependencies = await readComposerDependencies(root, warnings);
    if (dependencies.has("laravel/framework")) {
      add("framework", "Laravel", ["composer.json dependency name"], "medium");
    }
  }

  const javaBuildFiles = ["pom.xml", "build.gradle", "build.gradle.kts"];
  for (const buildFile of javaBuildFiles) {
    const text = await readTextIfPresent(root, buildFile);
    if (!text) continue;
    if (/spring-boot-(?:starter(?:-[\w-]+)?|dependencies|maven-plugin)/i.test(text)
      || /org\.springframework\.boot/i.test(text)) {
      add("framework", "Spring Boot", [buildFile + " dependency or plugin"], "medium");
    }
    if (/org\.postgresql\s*[\s\S]{0,300}?(?:<artifactId>\s*postgresql\s*<\/artifactId>|:postgresql\b)/i.test(text)) {
      add("database_hint", "org.postgresql:postgresql", [buildFile + " dependency"], "medium");
    }
  }

  const composerText = composerJson ? await readTextIfPresent(root, "composer.json") : undefined;
  if (composerText && /ext-pdo_pgsql/i.test(composerText)) {
    add("database_hint", "PostgreSQL PDO extension", ["composer.json dependency name"], "medium");
  }

  const projectFiles = rootEntries.filter((entry) => entry.endsWith(".csproj"));
  for (const projectFile of projectFiles) {
    const text = await readTextIfPresent(root, projectFile);
    if (text && /Microsoft\.(?:AspNetCore(?:\.App|\.Mvc|\.Hosting|\.WebUtilities)?|NET\.Sdk\.Web)/i.test(text)) {
      add("framework", "ASP.NET", [projectFile + " framework or package reference"], "medium");
    }
    if (text && /Npgsql/i.test(text)) {
      add("database_hint", "Npgsql", [projectFile + " package reference"], "medium");
    }
  }

  if (await exists(root, "schema.prisma")) {
    add("database_hint", "Prisma schema", ["schema.prisma"]);
  }
  if (await exists(root, "prisma/schema.prisma")) {
    add("database_hint", "Prisma schema", ["prisma/schema.prisma"]);
  }
  if (await exists(root, "Dockerfile") || await exists(root, "docker-compose.yml") || await exists(root, "compose.yaml")) {
    add("container_system", "Docker", ["Dockerfile or compose configuration"]);
  }
  if (await exists(root, "serverless.yml") || await exists(root, "serverless.yaml")) {
    add("deployment_system", "Serverless configuration", ["serverless configuration"]);
  }
  if (await exists(root, "vercel.json")) {
    add("deployment_system", "Vercel configuration", ["vercel.json"]);
  }
  if (await exists(root, "netlify.toml")) {
    add("deployment_system", "Netlify configuration", ["netlify.toml"]);
  }

  if (await exists(root, "pytest.ini") || await exists(root, "pytest.toml")) {
    add("test_system", "pytest", ["pytest configuration"]);
  }
  if (await exists(root, "vitest.config.ts") || await exists(root, "vitest.config.js")) {
    add("test_system", "Vitest", ["vitest.config"]);
  }
  if (await exists(root, "jest.config.js") || await exists(root, "jest.config.ts")) {
    add("test_system", "Jest", ["jest.config"]);
  }
  if (await exists(root, ".github/workflows")) {
    add("workflow_system", "GitHub Actions", [".github/workflows/"]);
  }
  if (await exists(root, "pom.xml")) {
    add("build_system", "Maven", ["pom.xml"]);
  }
  if (await exists(root, "build.gradle") || await exists(root, "build.gradle.kts")) {
    add("build_system", "Gradle", ["Gradle build file"]);
  }
  if (await exists(root, "Cargo.toml")) {
    add("build_system", "Cargo", ["Cargo.toml"]);
  }
  if (await exists(root, "go.mod")) {
    add("build_system", "Go modules", ["go.mod"]);
  }
  if (rootEntries.some((entry) => entry.endsWith(".csproj") || entry.endsWith(".sln"))) {
    add("language", "C#", ["project or solution file"]);
  }
  if (rootEntries.includes("apps") && rootEntries.includes("packages")) {
    add("architecture", "multi-package repository layout", ["apps/ and packages/"]);
  } else if (rootEntries.includes("client") && rootEntries.includes("server")) {
    add("architecture", "client/server directory layout", ["client/ and server/"], "medium");
  }

  return { findings, warnings };
}
