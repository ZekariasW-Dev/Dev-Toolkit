export class DevkitError extends Error {
  public readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = "DevkitError";
    this.code = code;
  }
}
