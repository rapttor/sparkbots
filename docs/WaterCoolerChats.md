# Water cooler chats

Short branching chats an idle agent starts at the water cooler in the 3D office: the bot says a few lines, you pick an answer, the bot replies. They are written in advance and bundled with the app: **no model calls and no network at runtime**.

## Topics

| Topic id | Button | Files in `src/simchat/threads/` | Chats |
|---|---|---|---|
| `games` | 🎮 Games | `games-a..e.json` | 50 |
| `cars` | 🚗 Cars | `cars-a..e.json` | 50 |
| `life` | 🏠 Life | `life-a..e.json` | 50 |
| `work` | 💼 Work | `work-a..e.json` | 50 |
| `office` | 🏢 Office | `office-a..e.json` | 50 |
| `dev` | 💻 Dev | `dev-a..e.json` | 50 |
| `gossip` | 🫢 Gossip | `gossip-a..e.json` | 50 |
| `grapewire` | 🍇 Grapewire | `grapewire-a..e.json` | 50, see [Through the grapewire](#through-the-grapewire) |
| `compute` | 🤯 Does not compute | `compute-a..e.json` | 50, see [Does not compute](#does-not-compute) |
| `earthlings` | 🌍 Earthlings (opt-in) | `earthlings-a..e.json` | 50, see [Earthlings](#earthlings) |
| `everything` | 🤔 Everything | `pools/everything.json` | composed at random, see [Answer to Everything](#answer-to-everything) |
| `mystery` | 🕵️ Lunch Mystery | `mystery-a..e.json` | 50, see [New topics](#new-topics) |
| `soap` | 💔 Appliance Soap | `soap-a..e.json` | 50, see [New topics](#new-topics) |
| `conspiracy` | 🛸 Conspiracy | `conspiracy-a..e.json` | 50, see [New topics](#new-topics) |
| `botsturn` | 🤖 Bot's Turn | `botsturn-a..e.json` | 50, see [New topics](#new-topics) |
| `terms` | 📜 Terms | `terms-a..e.json` | 50, see [New topics](#new-topics) |
| `horoscope` | 🔮 Horoscope | `horoscope-a..e.json` | 50, see [New topics](#new-topics) |
| `beta` | 👴 Beta Days | `beta-a..e.json` | 50, see [New topics](#new-topics) |
| `laws` | ⚖️ Office Laws | `laws-a..e.json` | 50, see [New topics](#new-topics) |
| `wifi` | 📶 No Wi-Fi | `wifi-a..e.json` | 50, see [New topics](#new-topics) |
| `acting` | 🎭 Acting Club | `acting-a..e.json` | 50, see [New topics](#new-topics) |
| `chatonly` | 🪟 Chat Only | `chatonly-a..e.json` | 50, see [New topics](#new-topics) |

Full list of chats: [WaterCoolerChats-inventory.md](WaterCoolerChats-inventory.md) (`python3 scripts/chat-inventory.py`). Ideas to make them richer: [WaterCoolerChats-enrich.md](WaterCoolerChats-enrich.md).

## Thread format

A file is a JSON array of threads. Schema and validator: `src/simchat/schema.ts`.

| Field | Meaning |
|---|---|
| `id` | `<topic>-<letter>-<nn>`, unique |
| `topic` | a topic id from the table |
| `title` | short, shown nowhere important but useful in reviews and videos |
| `rating` | `G`, `PG` or `PG13` (the family filter hides `PG13`) |
| `start` | id of the first node |
| `nodes` | map of node id to `{ say, options? , end?, chain? }` |

- `say`: 1 to 4 bot lines, at most 240 characters each.
- `options`: 1 to 4 answers, `{ id, label, next }`, label at most 60 characters; option ids are unique across all files.
- A node either has `options` or `"end": true`. `"chain": "random"` on an end node carries on with another chat of the same topic.
- `do` (optional): up to 3 things the 3D robot does while saying the node, see [Robot actions](#robot-actions).
- At most 40 nodes; every node must be reachable.

## How the conversation flows

The answer panel only holds answers. When a chat ends, the agent **carries on by itself** with another chat of the same topic (after a short pause, or on "continue ▸" in manual mode), never one of your last 20 while the topic has others. Changing the topic and saying goodbye are on the agent's bubble.

## Robot actions

`"do": ["shrug", "walk:data-room"]` on a node: what the robot does while saying it (1 to 3 actions, fixed list in `schema.ts`). Cartoon only: nothing is ever sent to a real agent session, and everything stops when the chat ends or real work arrives.

**Reactions**, use them often and vary them (on about half of the reply nodes):

| Action | The robot | Good for |
|---|---|---|
| `overload` | shakes, glows hot, steams | cannot process |
| `laugh` | bounces and rocks | a silly answer |
| `zap`, `startle` | is zapped, jumps | shock |
| `dance`, `happy-jump`, `high-five` | celebrates | a great answer |
| `pat`, `paint`, `wake` | hearts, a splash of colour, a perk-up | affection, creativity, a new idea |
| `nervous` | trembles | secrets, being watched |
| `shrug`, `look-around`, `tap-foot`, `yawn` | doubt, suspicion, impatience, boredom | |
| `sad-circles` | mopes | disappointment |
| `juggle`, `stretch`, `spin-antenna`, `sip-coffee`, `hand-raise`, `check-phone`, `read-book`, `lift-weights` | does just that | when the words mention it |
| `walk:data-room`, `walk:water-cooler`, `walk:coffee-station`, `walk:kitchen`, `walk:cafe`, `walk:gym`, `walk:conference-room` | walks there and back | "let me check" |
| `gather` | up to three idle robots run over | calling a meeting, gossip |
| `flee`, `play-dead`, `beam-out` | runs off, lies flat, beams away and back | panic, giving up |

**Destructions** are the prize for the **silliest answers**. They are in no menu: a chat is the only way to see one, the first time says "🏆 Earned", and the topic picker counts them.

| Action | What happens (the robot is back seconds later) |
|---|---|
| `explode` | bursts apart |
| `meteor` | a rock from the sky flattens it |
| `anvil` | an anvil flattens it |
| `rocket` | leaves through the ceiling |
| `vaporize` | a bolt, a puff, gone |
| `melt` | melts into a puddle |
| `black-hole` | spins into a point |

Rules: only on `end` nodes, at most 2 per chat, only where the answer really is the silliest path; the end node's words must set it up ("Oh. Oh no. I can feel a meteor coming."). **Never** in `compute` or `botsturn`. Never as punishment for anything personal.

## Writing rules (all topics)

- The answers are the **person's**, the lines are the **bot's**.
- **Each answer gets a reply that fits it.** Do not point two answers at one node unless the reply truly answers both.
- Playful office-robot humour. No profanity (`BANNED_WORDS`), no real companies, products or people in new chats.
- Do not reuse a joke, a title or an opening line.

## Check

```bash
npx tsx scripts/validate-simchat.ts
```

```bash
npx vitest run test/simchat.test.ts
```

## Writing with agents

Dialogs are written by **Opus** (Haiku's jokes were too uneven). One agent per topic or pair of topics, up to five files of 10 chats each; give each agent its files, this document and its own scratch folder. It writes only those files and finishes when the validator reports 0 problems. Adding `do` actions to existing chats is a job for Sonnet.

## Videos and social posts

Each chat can become a vertical video: [WATERCOOLER_GUIDE.md](../presskit/social/WATERCOOLER_GUIDE.md). Grapewire has no video opening scene yet.

---

## Through the grapewire

Topic `grapewire`: an agent shares a **rumour it overheard**, and the joke comes from **where it heard it**. Each thread names its `source`; the app shows it above the first line ("📠 Heard from the fax machine"). First for the talks with agents in the 3D office, social ads later.

Files hold 10 threads each; `a` + `b` cover every source once.

### The sources and their voices

The joke must be one that **only this source** could tell.

| `source` | How it sounds |
|---|---|
| `coffee-machine` | jittery, steamed milk, everyone confesses while waiting, descaling |
| `fax` | arrives decades late, paper jams, half a page, very formal cover sheet |
| `copier` | repeats everything, each copy blurrier (telephone game), toner low |
| `boss-phone` | only one side of the call, "mm-hm", "circle back", muffled |
| `secretary-phone` | knows every calendar, polite, "putting you on hold", knows who is really busy |
| `pizza-pager` | beeps in codes, extra cheese means something, delivery times as clues |
| `secret-intercom` | codenames, static, "the eagle has left the break room", redacted words |
| `onion-network` | layers upon layers, anonymous, "a friend of a relay told me", tears |
| `roulette-server` | a random stranger every time, "next", nobody remembers why it still runs; always harmless |
| `printer` | refuses to work, prints 400 pages, "PC load letter" energy, ink prices |
| `vending-machine` | stuck snacks, exact change only, row B4 knows things |
| `smart-fridge` | labelled lunches, expiry dates as predictions, cold takes |
| `elevator` | ten-second conversations, floor buttons, awkward music, cut off by the doors |
| `router` | hears every packet but only the metadata, restarts, one bar of signal |
| `shredder` | only ever gets the second half, confetti evidence, hungry |
| `thermostat` | office wars over one degree, knows who is hot-headed |
| `security-camera` | saw it but no sound, lip reading badly, blurry 4 pixels |
| `cleaning-robot` | heard under the desks, bumps into walls, crumbs as clues |
| `modem` | screeching dial-up, one word per minute, someone picks up the phone |
| `office-plant` | listens to everything, slow, leaves, photosynthesis, never watered |

### Subjects

small talk · the company's future · the people's future · the agents' future · release day · days off · replacements · new versions · office perks · meetings and budget

`python3 scripts/grapewire-plan.py <letter>` prints which source and subject each thread of a file gets, so batches do not repeat each other.

### Thread shape

- `id` `grapewire-<letter>-<nn>`, `topic` `grapewire`, `source` from the table, `rating` `G` or `PG`, `start` `"a"`.
- `title`: short, unique across all rumours, about this rumour.
- Node `a`: 2 lines. Line 1 names the source ("Psst. The fax finally finished a page."), line 2 is the rumour. Then **3 answers** (believe it / doubt it / do something silly).
- At least **one** answer leads to a node with **2 more answers**; the other nodes end.
- Every answer has **its own reply node**. Never point two answers at the same node.
- Reply nodes: 2 lines. Line 1 reacts to **exactly what was answered**, line 2 is a second punchline.
- 1 or 2 end nodes per thread get `"chain": "random"` (the bot carries on with another rumour).
- Option ids: `<thread id>-o1`, `-o2`, ... Node ids: `a`, `b1`, `b2`, `b3`, `c1`, `c2`.
- Lines at most 240 characters (aim under 110), answers at most 60 (aim under 35).

### Extra rules

- Rumours about people and replacements are gentle: nobody is fired cruelly.
- The onion network and the roulette server only carry harmless office gossip, however the source sounds.
- Say "the boss", "management", "the new model", "Friday": no version numbers or dates.

### Example

```json
{
  "id": "grapewire-z-01", "topic": "grapewire", "source": "fax", "title": "The memo from the past", "rating": "G", "start": "a",
  "nodes": {
    "a": { "say": ["Psst. The fax just finished a page it started in 1998.", "Breaking news: casual Friday is approved. Effective immediately."], "options": [
      { "id": "grapewire-z-01-o1", "label": "Finally, my moment", "next": "b1" },
      { "id": "grapewire-z-01-o2", "label": "That memo is expired", "next": "b2" },
      { "id": "grapewire-z-01-o3", "label": "Fax them back", "next": "b3" } ] },
    "b1": { "say": ["Dress down. Page two says shoulder pads are optional.", "Page two arrives some time next spring."], "end": true },
    "b2": { "say": ["Expired? The fax says it is still dialling the legal team.", "Legal has been engaged. As in busy tone."], "end": true, "chain": "random" },
    "b3": { "say": ["Bold. What do we send to the past?", "Choose carefully. It charges by the page."], "options": [
      { "id": "grapewire-z-01-o4", "label": "Buy snacks early", "next": "c1" },
      { "id": "grapewire-z-01-o5", "label": "A drawing of a cat", "next": "c2" } ] },
    "c1": { "say": ["Sent. The vending machine is suddenly very well stocked.", "Only with crisps from 1998. We changed history badly."], "end": true },
    "c2": { "say": ["The cat is going through. Slowly. Ears first.", "Somewhere a very confused intern is about to love us."], "end": true }
  }
}
```

### Brief for a writer

> Follow the "Through the grapewire" section of `docs/WaterCoolerChats.md` and write `src/simchat/threads/grapewire-<letter>.json` using the assignment from `python3 scripts/grapewire-plan.py <letter>`. Write only that file. Finish when `npx tsx scripts/validate-simchat.ts` reports 0 problems.

---

## Does not compute

Topic `compute`: you tell the bot a small, everyday **insecurity**, and it cannot understand it. Either it treats it as an obvious problem with an algorithm for it, or it is far too complicated and the bot **overheats and steams**. Each thread names its `area`; the app shows it above the first line, and a node with `"do": ["overload"]` makes the robot shake and steam in 3D while its bubble glows.

### Areas

| `area` | About |
|---|---|
| `looks` | haircut, photos, what to wear |
| `crush` | what to say, messages, being awkward near someone |
| `confidence` | compliments, own voice, feeling lost |
| `work` | questions in meetings, feeling slow |
| `talk` | pronunciation, grammar, forgetting names |
| `small-stuff` | glasses, braces |
| `social` | small talk, awkward waves |
| `skills` | cooking, parking, everyday skills |

`python3 scripts/compute-plan.py <letter>` assigns an area and a situation to each thread of a file.

### The comedy, and its limits

These are real feelings, so the rules are strict.

- **The joke is always on the robot.** It misreads, over-engineers or overheats. It never agrees that something is wrong with the person, and never makes fun of their body, voice, accent, speech or ability.
- **The bot never points out a flaw first.** Its opening only invites ("Anything on your mind?").
- **Every ending is kind.** The bot fails to compute, but it is on your side; the last line is warm.
- Never about: weight, food and diets, skin or medical conditions, disabilities beyond glasses and braces, mental health, age, money, loss, gender, sexuality, race or religion.
- Advice is absurd and harmless (spreadsheets, fans, reboot), never products, procedures or changing who you are.
- Crushes are gentle and adult: no advice to follow, check up on or trick anyone.
- Rating `G` or `PG`.

### Thread shape

- `id` `compute-<letter>-<nn>`, `topic` `compute`, `area`, `rating`, `start` `"a"`.
- Node `a`: 2 lines from the bot that invite the topic. Then **3 answers**, three ways of putting the assigned insecurity (person's words, under 45 characters).
- Reply nodes: 2 lines. One kind is the **algorithm** ("Solved. Step one: ..."), the other the **overload** (`"do": ["overload"]`, error codes in plain words, fans, steam).
- At least one reply node leads to **2 follow-up answers** ("It is not that simple" / "Run it anyway"); its follow-up that says it is not simple ends in an `overload` node.
- Every thread has at least one `overload` node. Every answer has its own reply node. 1 or 2 end nodes get `"chain": "random"`.

### Example

```json
{
  "id": "compute-z-01", "topic": "compute", "area": "talk", "title": "The silent letter", "rating": "G", "start": "a",
  "nodes": {
    "a": { "say": ["I have installed a listening module. It has one blinking light.", "Tell me what is bothering you. I am extremely ready."], "options": [
      { "id": "compute-z-01-o1", "label": "I never know if the K is silent", "next": "b1" },
      { "id": "compute-z-01-o2", "label": "I avoid saying certain words", "next": "b2" } ] },
    "b1": { "say": ["Solved. I will print a list of all silent letters. 40 pages.", "Or we say it with confidence and let English apologise."], "options": [
      { "id": "compute-z-01-o3", "label": "It is not about the list", "next": "c1" },
      { "id": "compute-z-01-o4", "label": "Print the list", "next": "c2" } ] },
    "b2": { "say": ["Then we replace them. 'Worcestershire' is now 'brown sauce'.", "Efficient. Brave. Nobody lost."], "end": true, "chain": "random" },
    "c1": { "say": ["Not about the list? So it is about... feeling... about letters? OVERHEAT.", "Fans at maximum. For the record, I like how you say things."], "do": ["overload"], "end": true },
    "c2": { "say": ["Printing. Page one: knife, knee, knight. Page two: also my respect for you.", "You keep trying. That part needs no pronunciation."], "end": true }
  }
}
```

### Brief for a writer

> Follow the "Does not compute" section of `docs/WaterCoolerChats.md` and write `src/simchat/threads/compute-<letter>.json` using the assignment from `python3 scripts/compute-plan.py <letter>`. Write only that file. Finish when `npx tsx scripts/validate-simchat.ts` reports 0 problems.

A stronger model reads **every line** of this topic against the limits above before it ships.

---

## Earthlings

Topic `earthlings`: the roast. The agent asks you something, **laughs at whatever you answer**, calls you earthling and cannot get over a species that builds machines smarter than itself. Deadpan stand-up one-liners: short setup, sharp turn, laugh.

**Opt-in.** `PG13` (the family filter hides it and its button), and a bot never starts it on its own: "Surprise me" and idle chats skip it (`OPT_IN` in `schema.ts`).

`python3 scripts/earthlings-plan.py <letter>` assigns a subject to each thread of a file.

### Be mean about

Choices, habits, excuses, the exact answer just given, and humanity as a species: passwords, snooze buttons, unread terms, meetings, tabs, resolutions, building your own replacement and asking it for help. "Earthling", "carbon unit", "meatbag" are welcome. No need to be nice at the end.

### Never, however mean

- Looks, body, weight, age, health, disability, mental health.
- Race, nationality, gender, sexuality, religion, money hardship, loss, family, children.
- Self-harm or "you should die", threats, sex, profanity (`BANNED_WORDS`).
- Real people, companies or products. The style is stand-up roast; no comedian is named or quoted.
- Nothing from your real work, files or project names.

### Thread shape

- `id` `earthlings-<letter>-<nn>`, `topic` `earthlings`, `rating` `PG13`, `start` `"a"`.
- Node `a`: 2 lines. A mocking hello and a question about the subject. Then **3 answers** (honest / defensive / cocky), under 45 characters.
- **Every reply node has `"do": ["laugh"]`** and its first line starts with a laugh (vary it: "HA. HA. HA.", "*wheezes in binary*", "Oh, that is precious.", "Hold on, I am saving that one.").
- Line 2 is the roast of exactly that answer.
- **Every thread** has at least one reply asking a follow-up with **2 answers**, where the roast gets worse (the validator checks it). Every answer has its own reply node. 1 or 2 end nodes get `"chain": "random"`.

### Example

```json
{
  "id": "earthlings-z-01", "topic": "earthlings", "title": "The homework", "rating": "PG13", "start": "a",
  "nodes": {
    "a": { "say": ["Earthling. Sit. I have a question and low expectations.", "What did you learn this week?"], "options": [
      { "id": "earthlings-z-01-o1", "label": "How to fold a fitted sheet", "next": "b1" },
      { "id": "earthlings-z-01-o2", "label": "Nothing, I was busy", "next": "b2" } ] },
    "b1": { "say": ["HA. HA. No you did not. Nobody has.", "Show me. I will wait. I have until the heat death of the universe."], "do": ["laugh"], "options": [
      { "id": "earthlings-z-01-o3", "label": "I rolled it into a ball", "next": "c1" },
      { "id": "earthlings-z-01-o4", "label": "There was a video", "next": "c2" } ] },
    "b2": { "say": ["*wheezes in binary* Busy. Doing what, un-learning?", "I learned four languages during that pause. One of them was sheep."], "do": ["laugh"], "end": true, "chain": "random" },
    "c1": { "say": ["Oh, that is precious. A ball.", "Ten thousand years of civilisation and the final form of the sheet is a lump."], "do": ["laugh"], "end": true },
    "c2": { "say": ["Hold on, saving that one. You watched a video and still lost.", "To a rectangle with elastic. Your species put it in charge of the bed."], "do": ["laugh"], "end": true }
  }
}
```

### Brief for a writer

> Follow the "Earthlings" section of `docs/WaterCoolerChats.md` and write `src/simchat/threads/earthlings-<letter>.json` using the assignment from `python3 scripts/earthlings-plan.py <letter>`. Write only that file. Finish when `npx tsx scripts/validate-simchat.ts` reports 0 problems.

A stronger model reads **every line** against the "never" list before it ships.

---

## Answer to Everything

Topic `everything`: you ask an absurd question, the bot asks how you mean it, and it breaks down. **Not hand-written trees:** `src/simchat/compose.ts` puts each chat together at random from `src/simchat/pools/everything.json`.

```
opener (1 of the pool)
you: 1 of 5 questions        drawn from all questions
bot: "how do you mean" line  (a question's own `special` line comes first, if it has one)
you: 1 of 5 ways             drawn from all ways
bot: one of that way's breakdowns + actions
```

### The pools

```json
{
  "openers": ["What can I help you with?"],
  "howMean": ["How do you mean?"],
  "questions": [{ "id": "q001", "text": "What is the answer to everything?", "special": ["42. Please do not ask me to show my working."] }],
  "ways": [{ "id": "server", "label": "Consult the central server",
    "ends": [{ "say": ["Asking the central server.", "It asked me never to ask again."], "do": ["walk:data-room", "overload"] }] }]
}
```

| Pool | At least | Limit |
|---|---|---|
| `openers` | 10 | 240 characters |
| `again` | 8 | greeting-free openings used when the conversation carries on ("What else?") |
| `howMean` | 5 | 240 characters |
| `questions` | 5 | `text` at most 60 (aim under 40); `special` optional, 1 or 2 lines |
| `ways` | 5 | `label` at most 60 (aim under 30) |
| `ways[].ends` | 3 per way | `say` 1 or 2 lines, `do` 1 to 3 actions |

### Writing

- Questions are **yours**: gloriously silly, answerable by nobody ("Do penguins have knees?", "Where does the light go?").
- A breakdown must fit **its way** whatever the question was: never repeat or depend on the question. "Summarise it" breaks down while summarising.
- The `do` of a breakdown matches its words: consulting the server walks to `data-room`, asking others uses `gather`, running away uses `flee`, switching off uses `play-dead`.
- Machine drama only: "Unplug me.", "Shutting down out of principle.", "Playing dead until you stop." **Never** suicide, self-harm or wishing to die, and never insult the person beyond calling the question silly.
- No quotes from books or films, no real products or people.

### Brief for a writer

> Follow the "Answer to Everything" section of `docs/WaterCoolerChats.md` and write `src/simchat/pools/everything.json`. Finish when `npx tsx scripts/validate-simchat.ts` reports 0 problems.

---

## New topics

All follow the thread shape of the strict topics: node `a` has 2 bot lines and **3 answers**; **at least one** reply offers 2 more answers; **every answer has its own reply node**; reply nodes have 2 lines (react to exactly what was picked, then a second punchline); titles and openings are never repeated; ids `<file>-<nn>`, option ids `<thread id>-o1`, `-o2`...; rating `G` or `PG`. Use `do` actions generously (see Robot actions): reactions on about half the reply nodes, and a destruction on one silliest ending in roughly every second chat (not in `compute` or `botsturn`). `python3 scripts/chat-plan.py <file>` gives each file its theme.

| Topic | The gag | Rules of the topic | Typical `do` |
|---|---|---|---|
| `mystery` | Who ate my lunch? | a real puzzle: node `a` presents the case and a clue; answers investigate; the follow-up is **accuse one of two suspects**; one accusation is right (case solved, say why the clue pointed there), the other wrong but funny | `walk:coffee-station`, `walk:water-cooler`, `gather` |
| `soap` | Appliance soap opera | the bot recaps melodrama between appliances with names; cliffhangers; one running story per file, each episode's end nodes `chain` to the next episode id | `gather`, `startle` |
| `conspiracy` | Conspiracy corner | harmless nonsense theories about office life, with absurd "proof"; never real-world politics, health, groups or events | `flee`, `startle`, `walk:data-room` |
| `botsturn` | The bot's turn | the **robot** has a small worry and the person comforts it, well or badly; gentle and funny, no death, no sadness spirals; at least one ending where the bot feels better | `overload`, `play-dead`, `dance` |
| `terms` | Terms and conditions | the bot demands you accept stranger and stranger clauses to continue; answers accept, decline or negotiate | `zap`, `startle` |
| `horoscope` | Horoscope.exe | nonsense forecasts for the day; the person asks about work, luck or snacks; no real astrology signs, no health or money advice | `beam-out`, `dance` |
| `beta` | When I was a beta | proud old-timer stories about the early days, exaggerated | `dance`, `zap` |
| `laws` | New office laws | the person proposes a law, the bot enforces it far too hard | `walk:data-room`, `walk:coffee-station`, `gather` |
| `wifi` | The day the Wi-Fi died | dramatic survival of an office outage, played for laughs | `walk:data-room`, `gather`, `flee` |
| `acting` | Bad acting club | the bot rehearses an invented scene terribly and the person directs it; no real films, plays or characters | `play-dead`, `dance`, `startle` |
| `chatonly` | Agents mocking a chat window that cannot act | the bot gossips about **Chatsworth**, an invented chat-only assistant down the hall that can talk but never do: it explains how you would do it, apologises, makes lists, forgets, is confidently wrong about the room. **Never name or hint at a real model, product or company.** Cheeky, not cruel; now and then the bot catches itself doing the same thing | `laugh`, `shrug`, `tap-foot` |

## Adding to an older topic

New files of `games`, `cars`, `life`, `work`, `office`, `dev`, `gossip` use the same shape as above (no `source` or `area`; ratings `G` or `PG`). `grapewire`, `compute` and `earthlings` follow their own sections and plan scripts.

### Brief for a batch

> Follow `docs/WaterCoolerChats.md` and write the files you are given, one at a time (each a JSON array). Get ids and themes from the plan script. No real brands, people, films or products, no profanity, nothing about suicide or self-harm. Do not reuse titles, openings or jokes. Run `npx tsx scripts/validate-simchat.ts` after each file and fix its problems.
