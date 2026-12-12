// Run by the release workflow before it builds anything. Kept apart from release-env.ts so the
// unit tests import only the rules.
import { appendFileSync } from "node:fs";
import { checkReleaseEnv } from "./release-env.ts";

const production = process.env.RELEASE_ENVIRONMENT === "production";
const { publish, errors } = checkReleaseEnv(process.env, production);
const where = `Settings > Environments > ${production ? "production" : "staging"} > Variables (see docs/deployment.md)`;
for (const error of errors) {
  // Escaped as @actions/core does, so a value cannot end the message or start another workflow command.
  const escaped = error.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
  process.stdout.write(`::error::${escaped}. Set it in ${where}.\n`);
}
if (!publish && errors.length === 0) {
  process.stdout.write(
    `::notice::Staging is not configured, so nothing is published. Set the variables in ${where}.\n`,
  );
}
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `publish=${publish}\n`);
}
process.exitCode = errors.length > 0 ? 1 : 0;
