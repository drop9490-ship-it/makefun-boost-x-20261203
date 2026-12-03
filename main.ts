// Boost X entry: hand the list of quoted X posts to the grader, byte for byte.
//
// The posts themselves live on X; this program only carries their addresses
// from POSTS.json in the repo to the output folder the grader reads.
// It runs twice and must finish cleanly both times, writing identical bytes.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(repoRoot, "POSTS.json");
const rawText = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(rawText);

if (typeof parsed !== "object" || parsed === null) {
  throw new Error("POSTS.json must hold one JSON object");
}
const listed = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(listed)) {
  throw new Error("POSTS.json must hold a posts array");
}
if (listed.length < 1 || listed.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}
for (const item of listed) {
  if (typeof item !== "string" || !item.includes("/status/")) {
    throw new Error("every item in POSTS.json must be an X post address");
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, join(outDir, "POSTS.json"));
