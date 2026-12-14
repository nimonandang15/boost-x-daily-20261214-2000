// Entry program for the make.fun boost-x-daily-20261214-2000 bounty.
// The real entry is up to four quote posts on X, each tied to a different
// @makefunai pool post; this program only validates their addresses in
// POSTS.json and hands the list to the grader output directory.
// Node 22+, standard library only, no network access.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const statusPattern: RegExp = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(message: string): never {
  console.error(`boost-x-daily entry: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
} catch {
  fail(`POSTS.json not readable in ${botDir}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('POSTS.json is not valid JSON');
}

const posts: unknown = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail('POSTS.json must hold an object with a "posts" array');
if (posts.length > 4) fail(`at most 4 posts allowed, found ${posts.length}`);

const seenIds = new Set<string>();
let account: string | null = null;
for (const post of posts) {
  if (typeof post !== 'string') fail('every entry in posts must be a string URL');
  const match = statusPattern.exec(post);
  if (!match) fail(`not an X status URL: ${post}`);
  if (seenIds.has(match[3])) fail(`duplicate post id in list: ${match[3]}`);
  seenIds.add(match[3]);
  const handle = match[2].toLowerCase();
  if (account === null) account = handle;
  else if (handle !== account) fail(`all posts must come from one X account, found @${account} and @${handle}`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), JSON.stringify({ posts }, null, 2) + '\n');

if (posts.length === 0) {
  console.log('POSTS.json holds no posts yet: fill in the quote post URLs before submitting.');
} else {
  console.log(`Validated ${posts.length} X post URL(s):`);
  for (const post of posts as string[]) console.log(`  ${post}`);
}
