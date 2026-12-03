# Water cooler videos: how to make them

One vertical video (1080x1920, about 30 s, no sound) per water cooler chat. A video = a chat (`src/simchat/threads/<file>.json`, never edit it for a video) + a **script** (`presskit/social/watercooler-episodes/<file>.json`). Writing scripts is a job for Sonnet (see the end); rendering is automatic.

## The video, in order

1. **Cover** (0.5 s): topic pill, `cover` headline, three robots. Also saved as `...-cover.png`.
2. **Opening scene** (about 2.5 s): fixed animation per topic, words from `hookText`.
3. **Chat**: the bot's lines pop out, the answers in `picks` get tapped, the `shout` sticker slams in.
4. **End card** (7 s): fixed text and the repository link.
5. **Loop** (1.7 s): the `loop` question on the cover picture; the replay's cover answers it.

## Write the scripts for one chat file

Work on one file at a time, for example `cars-b`.

1. Read `src/simchat/threads/cars-b.json`.
2. Create or extend `presskit/social/watercooler-episodes/cars-b.json`: a JSON array with **one entry per thread**, in thread order. Keep entries that already exist.
3. Check: `node presskit/social/watercooler-check.mjs cars-b`
4. Fix every line it prints and check again, until it says `0 with problems, 0 missing`.
5. Run `node presskit/social/watercooler-check.mjs cars-b --show` and confirm for each thread that `shout.line` points at the line the sticker reacts to.

## One entry

```json
{
  "thread": "cars-a-01",
  "picks": ["cars-a-01-o1", "cars-a-01-o5"],
  "shout": { "line": 6, "text": "BEST FLEX 🍊" },
  "cover": ["A supercar", "for oranges?"],
  "loop": ["Hold on…", "you bought what?"],
  "hookText": ["VROOOM!", "Pick any car", "on Earth 🔑"],
  "chatter": ["vroom!", "mine's yellow", "skrrt", "shotgun!", "🏁", "🍊", "park it!", "🔑"],
  "burst": ["🚗", "🔑", "💨", "🏁", "🔥"],
  "post": {
    "short": "My coding bot just defended buying a supercar to fetch oranges. 🚗🍊 Chat with your bots on a break.",
    "shortTags": "#opensource #devhumor",
    "body": "Green light. VROOOM! 🏁\n\nSomebody hands you the keys to any car on Earth. You take the supercar... to the grocery store. Your bot calls it the best flex.\n\nGarage talk with your bots, for when the work is waiting on you (or on the session limit).",
    "ask": "Which car are you grabbing? 👇",
    "tags": "#cartalk #supercar"
  }
}
```

| Field | What to write | Limit |
|---|---|---|
| `thread` | the thread `id` | |
| `picks` | the answer ids from `start` to an end, one per question. Choose the **funniest** path; prefer two answers (about 30 s) | |
| `shout.line` | number of the bot line (1 = first line said) that holds the punchline | 2 or later |
| `shout.text` | sticker in CAPITALS + one emoji, quoting the punchline | 18 |
| `cover` | two lines that make someone stop scrolling, about **this** chat. Line 2 is coloured. Different from every other cover | 18 each |
| `loop` | two lines, shown last. The cover must read as the answer to it ("Wait…" / "who wants what?" → "The bots want" / "a union?!") | 18 each |
| `hookText` | see the table below | 22 each |
| `chatter` | exactly 8 tiny reactions the bots say, about this chat (words or one emoji) | 16 each |
| `burst` | exactly 5 emoji that fly out of new messages | one emoji each |
| `post.short` | the X post without link or hashtags | 200 |
| `post.shortTags` | 2 hashtags | |
| `post.body` | 3 short paragraphs (`\n\n` between): hook, what happens in the chat, "chat with your bots when bored or session limited" in fresh words | 80 to 600 |
| `post.ask` | one question to the viewer, ending with 👇 | 90 |
| `post.tags` | 2 topic hashtags | |

### `hookText` per topic (the opening scene)

| Topic | Scene | Lines | Default |
|---|---|---|---|
| gossip | bots lean in and whisper | big word, small line, coloured line | `Psst…`, `Overheard at the`, `water cooler` |
| cars | start lights, karts race | engine shout, question line 1, line 2 | `VROOOM!`, `Pick any car`, `on Earth 🔑` |
| games | boss fight, defeat, retry | boss name, defeat shout, attempt number, question | `THE FINAL BUG`, `YOU DIED`, `95`, `Love the pain?` |
| life | microwave countdown | timer shout, question line 1, line 2 | `DING!`, `What's for`, `dinner?` |
| office | meeting invites pile up | verdict line 1, line 2 | `This could have`, `been an email.` |
| work | video call, muted bot | red banner, small line | `YOU'RE ON MUTE`, `Meeting, minute 45` |
| dev | deploy fails, bots panic | alarm line 1, line 2 | `PROD IS`, `DOWN 🔥` |
| chatonly | Chatsworth explains instead of doing, bots laugh | the request typed to it, verdict line 1, line 2 | `make coffee ☕`, `0 coffee`, `was made` |
| grapewire | a rumour jumps along a cable from machine to machine | the machine it came from, rumour line 1, rumour line 2 | `FAX SAYS…`, `free lunch`, `on Friday?` |
| compute | a progress bar chases a tiny human worry, then the robot overheats | error shout, the worry, line 1, line 2 | `ERROR 418`, `My hair is`, `a bit flat` |
| earthlings | a saucer of robots beams down on a habit and laughs | greeting shout, habit line 1, line 2 | `EARTHLING!`, `You named it`, `final_v2?` |
| mystery | a torch sweeps the fridge, footprints, a case stamp | case stamp, crime line 1, line 2 | `CASE #14`, `Who took`, `the yoghurt?` |
| soap | curtains open on two appliances, dramatic zoom | show title, cliffhanger line 1, line 2 | `LAST TIME…`, `The kettle`, `saw EVERYTHING` |
| conspiracy | a corkboard fills with photos and red string | warning stamp, theory line 1, line 2 | `WAKE UP!`, `The chairs`, `are talking` |
| botsturn | a small robot fidgets under a growing thought cloud | the small thought, worry line 1, line 2 | `um…`, `Is my fan`, `too loud?` |
| terms | an endless contract unrolls, a nervous Accept button | button label, clause line 1, line 2 | `I ACCEPT`, `Clause 88:`, `you owe a biscuit` |
| horoscope | a crystal ball, orbiting stars, a forecast appears | sign name, forecast line 1, line 2 | `THE TOASTER`, `Beware of`, `warm crumbs` |
| beta | an old beige screen boots, a floppy disk slides in | old-timer shout, memory line 1, line 2 | `IN MY DAY…`, `We saved on`, `floppy disks` |
| laws | a giant gavel slams, a stamped decree drops | verdict stamp, law line 1, line 2 | `PASSED!`, `No fish in`, `the microwave` |
| wifi | signal bars drop one by one, the lights go red | error banner, line 1, line 2 | `NO SIGNAL`, `Day one,`, `hour one` |
| acting | a clapperboard snaps, a spotlight, one very dramatic robot | clapper shout, scene line 1, line 2 | `TAKE 47!`, `I die on`, `the sofa` |

Keep the scene's idea and change the words to fit the chat. For `life` the emoji in `burst` also orbit in the opening scene.

## Style rules

- **Who says what:** the lines in a node's `say` are the **bot's**. The picked answers are **yours** (the person watching). Never give an answer to the bot: if you answer "Once, as a passenger", then *you* rode, not the bot. In posts write "you", never "a viewer" or "the human".
- **Loop test:** read `loop` and then `cover` aloud. The cover must answer the loop.
- **Chatter test:** each reaction makes sense on its own to someone who watched.
- **Vary the openings:** do not start every `post.short` the same way (not always "My coding bot says").
- Plain, playful English, from an office robot's point of view. Plain text only: no HTML, no links.
- Only say what happens in the chat. No invented facts, numbers, users, prices or promises about the product.
- No real brands or real people. No profanity.
- Never name Claude, Codex or OpenCode in these fields (the fixed footer does it).
- `chatonly`: two characters, never mix them up. **Chatsworth** is the invented chat window that only talks, explains and forgets. **"My bot"** is the office robot who tells the story and mocks it. Every post names Chatsworth. Never name or hint at any real AI product or company, hashtags included.
- Every video in a file should feel different: do not reuse a cover, loop or shout.

## Render

```bash
node presskit/social/watercooler.mjs cars-b
```

Accepts `all`, a topic (`cars`), a file (`cars-b`) or a thread id (`cars-b-03`). Options: `--jobs=3` renders three at once, `--skip-existing` skips finished videos, `--still=0,3,-1` saves single frames only (negative = from the end). Videos and covers land in `presskit/social/out/watercooler/`. One video takes about 2 to 3 minutes and 10 MB.

```bash
node presskit/social/watercooler-posts.mjs
```

rebuilds `WATERCOOLER_POSTS.md` (the facts, link and disclaimer are added there).

Before publishing: watch the video once, and check the first frame is the cover and the last one leads back into it.

## Who writes the scripts

Use **Sonnet**, one agent per chat file (10 videos). In a side by side test Haiku passed the check but mixed up who did what in 7 of 10 posts. Give the agent this brief:

> Follow `presskit/social/WATERCOOLER_GUIDE.md` to write the video scripts for `<file>`. Write only `presskit/social/watercooler-episodes/<file>.json`. Do not edit anything else and do not render. Finish only when `node presskit/social/watercooler-check.mjs <file>` reports 0 problems and 0 missing.

Afterwards a person or a stronger model skims the covers and shouts, then renders.
