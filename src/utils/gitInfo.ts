import { execSync } from "node:child_process";

function git(args: string): string {
  try {
    return execSync(`git ${args}`, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

/**
 * Branch and short commit hash for the status bar, read at build time.
 * GIT_BRANCH / GIT_COMMIT env vars win, for builds without .git (Docker).
 */
export function getGitInfo(): { branch: string; hash: string } {
  return {
    branch:
      process.env.GIT_BRANCH || git("rev-parse --abbrev-ref HEAD") || "main",
    hash: process.env.GIT_COMMIT?.slice(0, 7) || git("rev-parse --short HEAD"),
  };
}
