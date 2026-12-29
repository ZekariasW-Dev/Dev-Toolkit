export type AdapterId = "github-copilot";

export interface ManagedFileRecord {
  owner: string;
  ownership: "created";
  source_sha256: string;
  installed_sha256: string;
}

export interface InstallationManifest {
  schema_version: "1.0";
  toolkit_id: "dev-toolkit-v10";
  toolkit_version: string;
  installer_version: string;
  adapter: AdapterId;
  installed_at: string;
  files: Record<string, ManagedFileRecord>;
}

export interface SourceFile {
  path: string;
  absolutePath: string;
  sha256: string;
}

export interface FileChange {
  path: string;
  content?: Buffer;
  delete?: boolean;
}

export interface Conflict {
  path: string;
  reason: string;
}

export interface OperationResult {
  action: string;
  path: string;
  status: "planned" | "written" | "deleted" | "unchanged" | "preserved";
  reason?: string;
}
