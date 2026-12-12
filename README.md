# Boost make.fun's newest posts on X

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261211-2000/vlovichot/boost-x-daily-20261211-2000-entry/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261211-2000/vlovichot/boost-x-daily-20261211-2000-entry/reward.svg)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/c/boost-x-daily-20261211-2000):
four quote posts from [@sjwlowic](https://x.com/sjwlowic), each quoting a different one of
[@makefunai](https://x.com/makefunai)'s newest posts, in its own words carrying @makefunai, a
[make.fun](https://make.fun) link and the play code; each quoted make.fun post is liked from the same account.

The posts, named in `POSTS.json`:

- https://x.com/sjwlowic/status/2131481908483932287
- https://x.com/sjwlowic/status/2131482032975040945
- https://x.com/sjwlowic/status/2131482131931234524
- https://x.com/sjwlowic/status/2131482232837812681

`main.ts` (Node 22, standard library only) validates `POSTS.json` and copies it to the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
