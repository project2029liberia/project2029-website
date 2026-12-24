import { statSync } from "node:fs";
import path from "node:path";

/** Real size of a file in /public, read at build time. */
export function fileSize(publicPath: string) {
  const bytes = statSync(path.join(process.cwd(), "public", publicPath)).size;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
