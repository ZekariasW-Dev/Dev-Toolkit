import { doctor, type CommandOptions } from "../engine/installer";

export async function runDoctor(options: CommandOptions) {
  return doctor(options);
}
