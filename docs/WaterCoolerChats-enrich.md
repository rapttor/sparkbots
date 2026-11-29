# Water cooler chats: how to enrich them (review, 2026-11-29)

What exists today: [WaterCoolerChats-inventory.md](WaterCoolerChats-inventory.md) (figures below are from the 158-chat set, before Does not compute and Earthlings).

## What is thin

| Finding | Detail |
|---|---|
| Chats ignore the moment | A chat is picked at random or by the topic button. The only reaction to real life: agents talk more often while rate limited. |
| Chats ignore the place | Nothing links a chat to where you stand, although the office has a water cooler, coffee station, kitchen, cafe, gym, data room, conference room and more. |
| Same voice for every bot | Spark, Codex and OpenCode bots say the same things. |
| Uneven topics | games, cars, life, work: 30 each. office, dev, gossip: 6 each. They average 1.5 questions per path (the big ones 2.0 to 2.3). |
| Random favours big topics | "Surprise me" and idle chats pick any chat, so a 6-chat topic comes up about 1 time in 26. Hundreds of rumours would drown the rest. |
| No sequels | 269 endings chain to a random chat of the topic; none chains to a specific one, although the format allows it. |
| Answers are forgotten | Nothing you answer is ever mentioned again. |
| Overlaps | Two meeting chats (`office-a-01`, `work-a-01`), two naming chats (`dev-a-02`, `work-a-03`), two rage-quit chats (`games-a-10`, `games-c-09`), two road trips (`cars-a-04`, `cars-b-04`). |
| Two garbled lines | `cars-c-03-o5` answer "No, I pretend it's a hobby I don't have"; `games-a-06` reply starting "Role names:". |

## Ideas, in the order I would do them

Model tags: [H] Haiku, [S] Sonnet, [O] Opus.

| # | Idea | What you notice | Work |
|---|---|---|---|
| 1 | **Fair random**: pick a topic first, then a chat | every topic shows up, however big the others get | [S] small |
| 2 | **Moments**: chats tagged `when` (rate limited, task just finished, error, long idle, Friday, late night); matching chats come first | the bot talks about what just happened | [S] code, [H] about 10 chats per moment |
| 3 | **Places**: rumours prefer the source you stand next to; place chats for gym, cafe, kitchen, data room | the coffee machine tells coffee machine rumours | [S] code, [H] chats |
| 4 | **Sequels and arcs**: "Part 2" chains for the best rumours (beanbag, the cheese forecast) | a reason to come back | [H] chats, no code |
| 5 | **Fill thin topics**: office, dev, gossip to 30 each (72 chats) | less repetition | [H] |
| 6 | **Voices per bot**: some chats only for spark, Codex or OpenCode bots, each with its own habit | the three robots feel different | [O] voices, [S] code, [H] chats |
| 7 | **Callbacks**: remember a few answers and let later chats mention them | "Still on team pineapple?" | [S] |
| 8 | **Cleanup**: rewrite the overlaps and the two garbled lines | polish | [H] |

## Limits to keep

- Chats stay written in advance: no model calls, no network.
- Moments use only local state the app already has (working, idle, error, rate limit, clock). Never transcript text, file names or project contents.

## For social ads later

Sources (rumours), places and moments each give an ad a ready opening scene. Video scripts exist for the first seven topics; grapewire has none yet.
