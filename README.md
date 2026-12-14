# boost-x-daily-20261214-2000

[![make.fun · boost-x-daily-20261214-2000](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/nimonandang15/boost-x-daily-20261214-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/nimonandang15/boost-x-daily-20261214-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261214-2000)

Entry repository for the make.fun boost-x-daily-20261214-2000 competition: up to four quote posts on X, each tied to a different @makefunai pool post, with the resulting post URLs listed in POSTS.json.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai (https://x.com/makefunai).

## How to run

Requires Node.js 22 or later. No dependencies, standard library only.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

main.ts reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates that posts is an array of at most four x.com or twitter.com status URLs with distinct ids, prints them, and writes the list to POSTS.json inside MAKEFUN_OUTPUT_DIR (default /output), exiting 0 on success and 1 with a clear error otherwise.

The four draft quote posts and their target pool posts are in x-posts.md.
