// Checks the build variables of a release before anything is built or pushed. GitHub turns a variable
// that is not set into an empty string, and the build would quietly fall back to localhost origins.
// A staging release with none of them set is skipped, so a project fresh from the template stays green
// until it has somewhere to deploy; anything half set, malformed or a production release without them
// fails with a message that says what to set and where.

export type ReleaseEnv = Partial<Record<"SITE_ORIGIN" | "APP_ORIGIN" | "SITE_INDEXABLE", string>>;

export interface ReleaseCheck {
  publish: boolean;
  errors: string[];
}

function originProblem(name: string, value: string): string | undefined {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return `${name} is not a URL: "${value}"`;
  }
  if (url.protocol !== "https:" || url.origin !== value.replace(/\/$/, "")) {
    return `${name} must be an https origin with no path, such as https://www.example.com: "${value}"`;
  }
  return undefined;
}

export function checkReleaseEnv(env: ReleaseEnv, production: boolean): ReleaseCheck {
  const site = env.SITE_ORIGIN ?? "";
  const app = env.APP_ORIGIN ?? "";
  const indexable = env.SITE_INDEXABLE ?? "";
  if (!production && site === "" && app === "" && indexable === "") {
    return { publish: false, errors: [] };
  }
  const errors: string[] = [];
  for (const [name, value] of [
    ["SITE_ORIGIN", site],
    ["APP_ORIGIN", app],
  ] as const) {
    const problem = value === "" ? `${name} is not set` : originProblem(name, value);
    if (problem) {
      errors.push(problem);
    }
  }
  if (production && indexable !== "true") {
    errors.push(`SITE_INDEXABLE must be "true" in production: "${indexable}"`);
  } else if (!["", "true", "false"].includes(indexable)) {
    errors.push(`SITE_INDEXABLE must be "true" or "false": "${indexable}"`);
  }
  return { publish: errors.length === 0, errors };
}
