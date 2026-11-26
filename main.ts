// makefun-x-reposts-02 entry (Node 22, standard library only).
//
// The entry is the X posts themselves: quotes and replies to make.fun's newest
// posts on x.com/makefunai, listed in POSTS.json at this repository's root.
// This program only carries that list into the grader's output directory:
// it reads POSTS.json, checks it is a list of 1 to 15 post addresses, checks
// every address has the shape of an X post URL
// (https://x.com/<handle>/status/<digits>), and copies it byte for byte to
// <output>/POSTS.json. Nothing here touches the
// network, the clock, or any file outside the repository, so two runs on the
// same repository write the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const targetPath = join(OUTPUT_DIR, 'POSTS.json');

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 15) {
  console.error('POSTS.json must name between 1 and 15 posts.');
  process.exit(1);
}
if (!posts.every((post) => typeof post === 'string' && post.length > 0)) {
  console.error('POSTS.json must hold only post addresses as strings.');
  process.exit(1);
}

const POST_URL = /^https:\/\/x\.com\/[\w.]{1,15}\/status\/\d+$/;
for (const post of posts) {
  if (!POST_URL.test(post)) {
    console.error(`Bad post address in POSTS.json: ${post} (expected https://x.com/<handle>/status/<digits>)`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(sourcePath, targetPath);
} catch (err) {
  console.error(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
