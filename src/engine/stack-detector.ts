import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../utils/path-safety";

export interface StackFinding {
  category: string;
  name: string;
  evidence: string[];
  confidence: "high" | "medium";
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

async function readJsonDependencies(root: string, warnings: string[]): Promise<Set<string>> {
  try {
    const content = await readFile(path.join(root, "package.json"), "utf8");
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      warnings.push("package.json is invalid JSON; JavaScript framework and database hints were skipped.");
      return new Set();
    }
    if (typeof parsed !== "object" || parsed === null) {
      warnings.push("package.json does not contain a JSON object; package-based hints were skipped.");
      return new Set();
    }
    const record = parsed as Record<string, unknown>;
    const dependencies = new Set<string>();
    for (const key of ["dependencies", "devDependencies", "optionalDependencies"]) {
      const value = record[key];
      if (typeof value === "object" && value !== null) {
        for (const name of Object.keys(value)) {
          dependencies.add(name);
        }
      }
    }
    return dependencies;
  } catch (error) {
    if (isMissing(error)) return new Set();
    throw error;
  }
}

export async function detectStack(root: string): Promise<StackDetection> {
  const findings: StackFinding[] = [];
  const warnings: string[] = [];
  const add = (category: string, name: string, evidence: string[], confidence: "high" | "medium" = "high") => {
    findings.push({ category, name, evidence, confidence });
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
  try {
    const entries = await readdir(root);
    if (entries.some((entry) => entry.endsWith(".csproj") || entry.endsWith(".sln"))) {
      add("language", "C#", ["project or solution file"]);
    }
    if (entries.includes("apps") && entries.includes("packages")) {
      add("architecture", "multi-package repository layout", ["apps/ and packages/"]);
    } else if (entries.includes("client") && entries.includes("server")) {
      add("architecture", "client/server directory layout", ["client/ and server/"], "medium");
    }
  } catch (error) {
    if (!isMissing(error)) throw error;
  }

  return { findings, warnings };
}
