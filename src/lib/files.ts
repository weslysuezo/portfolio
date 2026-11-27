// Server-only: uses Node's file system, so import it only from Server Components.
import fs from "node:fs";
import path from "node:path";

/**
 * True when a file such as "/images/intruguard.png" exists in public/.
 * Lets sections skip images and the resume button until the files are added.
 * Runs on the server at build time only.
 */
export function publicFileExists(publicPath: string | undefined): boolean {
  if (!publicPath || !publicPath.startsWith("/")) return false;
  return fs.existsSync(path.join(process.cwd(), "public", publicPath));
}
