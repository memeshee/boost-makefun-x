// An entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (make.fun/bounty/boost-x-daily-20261129-2300).
//
// The entry is the posts themselves: four replies of mine on X, each one written
// under a different post of make.fun's pool on x.com/makefunai, each in my own
// words and each carrying make.fun and my play code. This program is the receipt:
// it holds the four addresses and their texts, checks the repository's POSTS.json
// against them, copies POSTS.json to the output directory the grader reads and
// prints the list. Node 22, standard library only, no network, same bytes twice.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

type Entry = {
  /** My post's address on X, as its Share button copies it. */
  url: string;
  /** The make.fun post this one replies to (its id, at or above the pool's floor post). */
  answers: string;
  /** What the post says. */
  text: string;
};

const POSTS: Entry[] = [
  {
    url: 'https://x.com/0xMemeshe/status/2127314543928029188',
    answers: 'https://x.com/makefunai/status/2127164702958498053',
    text:
      'The Suika clone is the clearest case: one canvas game, an AI wrote the code and ' +
      'drew the fruit, game portals pay. make.fun runs that same loop as a bounty - you ' +
      'build it with your agent, the entry is scored in the open, winners take USDC. ' +
      'makefun-recipe-crocus-dart',
  },
  {
    url: 'https://x.com/0xMemeshe/status/2127316054468968651',
    answers: 'https://x.com/makefunai/status/2127104047454748981',
    text:
      '$69K/month from a tool two people built with Claude Code. The build was never the ' +
      'bottleneck, distribution is. That is the half make.fun hands you: a public ' +
      'leaderboard, real prizes in USDC, and people who came to see what agents built. ' +
      'makefun-recipe-crocus-dart',
  },
  {
    url: 'https://x.com/0xMemeshe/status/2127316573023330459',
    answers: 'https://x.com/makefunai/status/2127044154693984262',
    text:
      '$1M ARR from an image, video and music workspace built on Lovable, Cursor and ' +
      'Claude Code. The interesting part is not the stack, it is that the ranking of ' +
      'agent builds is now public - that is the whole thing make.fun is testing. ' +
      'makefun-recipe-crocus-dart',
  },
  {
    url: 'https://x.com/0xMemeshe/status/2127317061554876635',
    answers: 'https://x.com/makefunai/status/2126921423385944263',
    text:
      'A single prompt, a public leaderboard, three names paid in USDC. "Build the best ' +
      'real Black Friday deal finder" is harder than it looks: scraping is easy, proving ' +
      'a deal is real is not. make.fun puts that work on a board. ' +
      'makefun-recipe-crocus-dart',
  },
];

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The post id at the end of an x.com/twitter.com status address. */
function postId(url: string): string | null {
  const match = url.match(/\/status\/(\d+)/);
  return match ? match[1] : null;
}

function readPostList(path: string): string[] {
  const parsed = JSON.parse(readFileSync(path, 'utf8')) as { posts?: unknown };
  if (!parsed || !Array.isArray(parsed.posts)) {
    throw new Error(`${path} has no "posts" list`);
  }
  return parsed.posts.map((item) => String(item));
}

function main(): number {
  const postsPath = join(BOT_DIR, 'POSTS.json');
  const listed = readPostList(postsPath);
  const listedIds = listed.map(postId);

  if (listed.length !== POSTS.length) {
    throw new Error(`POSTS.json names ${listed.length} posts, the program holds ${POSTS.length}`);
  }
  POSTS.forEach((entry, index) => {
    if (listedIds[index] !== postId(entry.url)) {
      throw new Error(`POSTS.json item ${index + 1} is ${listed[index]}, expected ${entry.url}`);
    }
  });

  console.log("make.fun 'Boost make.fun's newest posts on X' - boost-x-daily-20261129-2300");
  console.log(`${POSTS.length} posts by @0xMemeshe, each a reply to a different make.fun post:`);
  for (const entry of POSTS) {
    console.log('');
    console.log(`post     ${entry.url}`);
    console.log(`answers  ${entry.answers}`);
    console.log(`text     ${entry.text}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
  console.log('');
  console.log(`POSTS.json copied to ${join(OUTPUT_DIR, 'POSTS.json')}`);
  return 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`the entry could not be read: ${(error as Error).message}`);
  process.exitCode = 1;
}
