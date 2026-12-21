// Boost-X Daily 20261221-2000 — validator & publisher POSTS.json
// Node 22 stdlib only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = resolve(process.env.MAKEFUN_BOT_DIR || "/bot");
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("/output");

function fail(msg: string): never {
  console.error(`error: ${msg}`);
  process.exit(1);
}

const src = join(botDir, "POSTS.json");
let raw: Buffer;
try {
  raw = readFileSync(src);
} catch {
  // fallback: beside entrypoint
  try {
    raw = readFileSync(join(here, "POSTS.json"));
  } catch {
    fail(`POSTS.json not found in ${botDir}`);
  }
}

let data: unknown;
try {
  data = JSON.parse(raw!.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}
const posts = (data as Record<string, unknown>).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be an array of 1-4 URL strings");
}
const seen = new Set<string>();
for (const [i, p] of posts.entries()) {
  if (typeof p !== "string" || p.trim() === "") {
    fail(`posts[${i}] must be a non-empty URL string, got ${JSON.stringify(p)}`);
  }
  let u: URL;
  try {
    u = new URL(p.trim());
  } catch {
    fail(`posts[${i}] is not a valid URL: ${p}`);
  }
  if (u!.protocol !== "https:" || !/(^|\.)(x\.com|twitter\.com)$/.test(u!.hostname)) {
    fail(`posts[${i}] must be an https://x.com/... status URL: ${p}`);
  }
  if (seen.has(p.trim())) fail(`posts[${i}] duplicates an earlier post URL: ${p}`);
  seen.add(p.trim());
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw!);
console.log(`ok: ${posts.length} post(s) -> ${join(outDir, "POSTS.json")}`);
