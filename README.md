# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/azkamahvin88/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/azkamahvin88/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Quotes and replies to make.fun's newest X posts, chasing reposts and likes. Each post in `POSTS.json` quotes, or directly replies to, a different one of @makefunai's newest posts, carries make.fun and the entrant's play code in its own words, and was posted from one public X account inside the bounty window. Score: 2 points per repost, 2 per quote, 1 per like, summed over all posts; the top 50 share $500 in USDC.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai (https://x.com/makefunai).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `POSTS.json` at the repository root, checks it names 1 to 15 post addresses, and copies it byte for byte to `out/POSTS.json`. It touches no network, no clock, and no file outside the repository.

## The posts

`POSTS.json` holds the entry's posts:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Up to 15 posts, one per make.fun post answered. The posts stay up and the account stays public until the results are out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=d7ry1fct&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
