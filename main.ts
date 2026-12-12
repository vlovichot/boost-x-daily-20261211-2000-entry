// Entry program for boost-x-daily-20261211-2000 (Node 22, standard library only).
//
// The entry is the four quote posts in POSTS.json, posted from @sjwlowic on X.
// Each one quotes a different one of @makefunai's newest posts, in its own
// words carrying @makefunai, a make.fun link and the play code, and each
// quoted make.fun post is liked from the same account. The house reads
// POSTS.json from this repository and the posts' reposts, quotes and likes
// from X, so this program only has to hand the list over: it checks the list,
// copies it to the output directory and exits 0.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const STATUS_URL = /^https:\/\/(x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const { posts } = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}

const seen = new Set<string>();
let handle: string | null = null;
for (const post of posts) {
  const match = typeof post === 'string' ? STATUS_URL.exec(post) : null;
  if (!match) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(match[3])) {
    console.error(`post ${match[3]} is named twice`);
    process.exit(1);
  }
  seen.add(match[3]);
  const account = match[2].toLowerCase();
  if (handle === null) handle = account;
  else if (handle !== account) {
    console.error('all posts must come from one X account');
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`${posts.length} posts from @${handle} handed over:`);
for (const post of posts) console.log(`  ${post}`);
