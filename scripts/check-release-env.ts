// Run by the release workflow before it builds anything; see release-env.ts.
import { appendFileSync } from "node:fs";
import { checkReleaseEnv } from "./release-env.ts";

const production = process.env.RELEASE_ENVIRONMENT === "production";
const { publish, errors } = checkReleaseEnv(process.env, production);
const where = `Settings > Environments > ${production ? "production" : "staging"} > Variables (see docs/deployment.md)`;
for (const error of errors) {
  process.stdout.write(`::error::${error}. Set it in ${where}.\n`);
}
if (!publish && errors.length === 0) {
  process.stdout.write(
    `::notice::Staging is not configured, so nothing is published. Set the variables in ${where}.\n`,
  );
}
appendFileSync(process.env.GITHUB_OUTPUT ?? "/dev/stdout", `publish=${publish}\n`);
process.exitCode = errors.length > 0 ? 1 : 0;
