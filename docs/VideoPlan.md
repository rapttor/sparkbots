# Water cooler videos: effort and plan

Measured on 2026-11-29 on the Chat Only topic (50 chats). How to write scripts: [WATERCOOLER_GUIDE.md](../presskit/social/WATERCOOLER_GUIDE.md).

## Measured

| Step | Cost |
|---|---|
| Scripts, 10 videos (Sonnet) | about 120k tokens, about 2 minutes (files run in parallel) |
| Scripts, 50 videos (one topic) | about 600k tokens |
| Opening scene for a new topic | one small code change, once per topic (tokens not measured) |
| Rendering one video (about 40 s long) | 2 min 20 s, 12 MB |
| Rendering with `--jobs=3` | about 70 s per video (316 videos in about 6 hours, 3.8 GB) |

## Haiku or Sonnet

Both used about the same number of tokens (Haiku 129k, Sonnet 115k to 135k per 10 videos). Haiku passed the checker, but in 7 of 10 posts it said the office bot did what Chatsworth did. Fixing that file with Sonnet cost another 149k, more than writing it with Sonnet. **Use Sonnet.**

## Where we are (2026-11-30)

All chats are now scripted: after the first round below, 172 and then 560 more scripts were written (about 56 plus 19 Sonnet agents).

First round: the owner chose option B: 10 videos for each of the 13 remaining new topics, and the older Haiku scripts written again.

| | Videos | State |
|---|---|---|
| Scripted, all by Sonnet | 1050 (every chat) | 0 problems in the checker, no repeated cover, loop or shout |
| Left out of rendering | 2 | `games-a-02` and `games-a-05` show real game names from the chats |
| Rendered | 438 | all 1080x1920, 28 to 44 s, each with a cover PNG; stills of 8 viewed |
| Waiting to be rendered | 610 | rendering now with `--jobs=2` (estimate: 12 to 18 hours, about 7 GB) |

All 21 topics have their own opening scene (`watercooler-hooks.js` and `-2` to `-4`). Videos are in `presskit/social/out/watercooler/`. The first run filled the disk with temp folders; fixed (task 13.9.30). Earlier renders are kept in `presskit/social/out/watercooler-old/`.

Token use of this round (17 Sonnet agents): about 2.6M, under the 3.3M estimate.
