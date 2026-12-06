# One Line, One Excuse

[![One Line, One Excuse](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/hioraeriska/one-line-one-excuse-v1/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/hioraeriska/one-line-one-excuse-v1/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

One funny sentence giving an excuse for why a game studio delayed its biggest game yet again — entry for the make.fun bounty **One Line, One Excuse** (sponsor: gendhis).

## The line

> Our dragon is legally too similar to a Danish pastry, so we've delayed launch to re-skin 4,000 scales into legally distinct croissant-adjacent lumps.

149 characters, one sentence. Chosen by a local Best-of-15 pairwise tournament (see the tournament record in the build notes): a believable production disaster — a legal complaint about the dragon — pushed one absurd step further, with concrete numbers and the punch landing in the last three words.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt`. Nothing else: no clock, no randomness, no network, no subprocesses. Running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
