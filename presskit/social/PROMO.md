# SparkBots promo plan: social posts and articles

Companion to the artwork in `out/`. Facts come from the repository only (README, CLAUDE.md, press kit). Do not add numbers, users or awards that are not there. SparkBots is independent: say so when naming Claude Code, Codex or OpenCode, in plain text, never with their logos.

Links to use: https://github.com/rapttor/sparkbots (repo, public since task 13.9.13) and https://rapttor.github.io/sparkbots/ (landing page).

## 1. What is in `out/`

| File | Use |
|---|---|
| `instagram/01-hook` to `05-cta` (1080x1350) | 5-slide carousel: hook, status, safety, Unity lobby, call to action |
| `instagram/square-amber-beacon` (1080x1080) | Single feed post, also good on Facebook and LinkedIn |
| `instagram/story-12-tabs` (1080x1920) | Story / Reel cover |
| `facebook/link-share-1200x630`, `lobby-1200x630` | Link posts and ads |
| `facebook/page-cover-1640x624` | Page cover (keep the profile photo off the left 500 px) |
| `tiktok/01-tabs-vs-office.mp4` (14 s) | Hook video: "12 agents, 12 tabs, which one needs you?" |
| `tiktok/02-idle-agents-play-pong.mp4` (13 s) | Fun video: idle agents play pong, score tracked |
| `tiktok/03-a-day-in-the-life.mp4` (16.5 s) | Explainer: one agent's states, then the whole office |

`real/` holds three clips of the REAL app (portrait phone layout, 1080x1920, fake fixture projects only, recorded in an isolated sandbox with an empty home folder so no real sessions, names or paths can appear): `04-real-footage-the-office.mp4` (walk, zoom out, turn), `05-real-footage-every-room-is-a-panel.mp4` (the panel menu, project list, map) and `06-real-footage-fly-to-any-room.mp4` (click a room on the map, the avatar walks to a robot). The project names in the footage are the app's built-in demo projects (web-shop, api-gateway, ...); the videos never call them "fake", because SparkBots is a real tool for real work. Use them with the caption "Not a mockup: this is the actual app." Re-record with an isolated server (`HOME` and `AO_HOME` set to an empty folder, `AO_PORT=4399`), then `node presskit/social/record.mjs <path-file> all` and `node presskit/social/compose.mjs`.

The same videos work as Instagram Reels and YouTube Shorts (1080x1920, H.264, no audio). Add a trending or royalty-free sound inside the app when you upload; none is baked in, so there are no licence problems.

Regenerate anything with `node presskit/social/stills.mjs` and `node presskit/social/videos.mjs [tabs|pong|day|all]`. Edit the text in `stills.html` and `video-*.html`.

## 2. Captions

### Instagram carousel (post with slides 1 to 5)
Your AI coding agents have been working alone. We gave them an office.

SparkBots turns every Claude Code, Codex or OpenCode session into a small robot at a desk. Teal means working. Amber means it needs you. Eyes closed means asleep.

Local, read-only, open source (MIT). Nothing leaves your machine.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #typescript 

https://github.com/rapttor/sparkbots

---

An free, opensource for a change. Maintain all your AI agents at one place, with a twist - play with them when idle, or run over them with monster truck when they mess up :D  https://github.com/rapttor/sparkbots




> Your AI coding agents have been working alone. We gave them an office.
>
> SparkBots turns every Claude Code, Codex or OpenCode session into a small robot at a desk. Teal means working. Amber means it needs you. Eyes closed means asleep.
>
> Local, read-only, open source (MIT). Nothing leaves your machine.
>
> Link in bio.
>
> #opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #typescript

### Instagram square

> That amber light? An agent needs you. Spot it from across the office. Link in bio.

### Facebook (link post with `link-share`)

> A calmer way to keep track of many AI coding agents: a tiny 3D office where every session is a robot at a desk. Free, open source, runs on your machine.

### Facebook (Unity post with `lobby`)

> New in SparkBots: Unity, an opt-in public lobby for people who run their own offices. Off by default. It only ever sees a display name, a colour, your position and short chat bubbles, never your agents, projects, paths or prompts.

### TikTok captions (short, one per video)

1. `12 AI agents, 12 terminal tabs. Which one needs you? #devtok #aitools #coding #opensource`
2. `When your AI agents finish early they play pong. We do not judge. #devtok #funnytech #aiagents #coding`
3. `A day in the life of one AI agent. #devtok #aiagents #programming #opensource`

Keep the first line the hook; TikTok truncates after about 100 characters.

### Water cooler videos (`out/watercooler/`)

There is a script and a post for every chat: all posts are in [WATERCOOLER_POSTS.md](WATERCOOLER_POSTS.md), how to make more is in [WATERCOOLER_GUIDE.md](WATERCOOLER_GUIDE.md). The seven below are the first of each topic.

One vertical video per chat topic (about 30 s, no audio: add a sound in the app when uploading). **Short** is for X (also fine on Threads, Bluesky, Mastodon). **Long** is for Instagram, TikTok, Facebook, LinkedIn and YouTube Shorts; on Instagram and TikTok the link is not clickable, so put it in the bio too.

**Cover:** every video starts with its cover (0.5 s), which most apps pick as the thumbnail. If an app shows another frame, upload `NN-topic-cover.png` as the custom cover. The text sits in the centre square, so grid crops keep it.

**Loop:** each video ends on a question over the same picture, answered by the cover when it replays. Do not trim the end or add an outro in the app.

Render again with `node presskit/social/watercooler.mjs all` (or a topic, file or chat id; `--jobs=3`; `--still=2,-1` for single frames). Video scripts are in `watercooler-episodes/`, opening scenes in `watercooler-hooks.js`.

#### Gossip (`01-gossip.mp4`)

Short:
```text
Psst... the bots are talking about unionising. 🫢✊ Chat with your bots when bored or session limited.

https://github.com/rapttor/sparkbots

#opensource #aicoding
```
Long:
```text
Psst... overheard at the water cooler 🫢

Rumour says management might replace the bots with humans. The bots have thoughts. And now, apparently, a union.

Chat with your bots for leisure, when you're bored, or when you hit the session limit.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

Would your agents join the union? 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #officegossip #techhumor
```

#### Cars (`02-cars.mp4`)

Short:
```text
My coding bot just defended buying a supercar to fetch oranges. 🚗🍊 Chat with your bots on a break.

https://github.com/rapttor/sparkbots

#opensource #devhumor
```
Long:
```text
Green light. VROOOM! 🏁

Somebody hands you the keys to any car on Earth. You take the supercar... to the grocery store. Your bot calls it the best flex.

Garage talk with your bots, for when the work is waiting on you (or on the session limit).

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

Which car are you grabbing? 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #cartalk #supercar
```

#### Games (`03-games.mp4`)

Short:
```text
YOU DIED. Attempt #95. ☠️ My bot says every boss is just a dance with a very large partner. 🎮

https://github.com/rapttor/sparkbots

#gamedev #opensource
```
Long:
```text
YOU DIED. 💀 Attempt #95.

Time for the break room boss debate: do you love the pain or only tolerate it? The bot once watched someone fight the same boss 94 times and thank it afterwards.

Chat with your bots when you're bored, or while your session limit resets.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

Git gud or easy mode? 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #gaming #soulslike
```

#### Life (`04-life.mp4`)

Short:
```text
My bot read 4,000 recipes and cooked zero. We still solved dinner: fried rice. 🍳

https://github.com/rapttor/sparkbots

#opensource #aicoding
```
Long:
```text
DING! 🔔 What's for dinner?

Half an onion, one egg, mystery cheese. Somehow it always becomes fried rice. The bot says it's a law of nature.

Small talk with your bots, for leisure, when bored, or when you're session limited.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

What does your fridge become? 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #dinnerideas #wfh
```

#### Office (`05-office.mp4`)

Short:
```text
99+ meeting invites. My bot has no calendar and was invited twice. 📅 Reply-all is the real villain.

https://github.com/rapttor/sparkbots

#officehumor #opensource
```
Long:
```text
New invite: Sync. New invite: Sync about the sync. 📅📅📅

This could have been an email, but then someone would reply-all with "Thanks!" forty times.

Vent to your bots between meetings, when bored, or when you hit the session limit.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

Worst meeting title you've seen? 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #meetings #officehumor
```

#### Work (`06-work.mp4`)

Short:
```text
45-minute meeting. Decision: "let's circle back". 🔇 My bot was on mute doing other work. Don't tell.

https://github.com/rapttor/sparkbots

#worklife #opensource
```
Long:
```text
YOU'RE ON MUTE 🔇

Minute 45, nine people on the call, and the decision is to circle back. Your secret is safe: the bot will repay you with an invite marked "optional".

Chat with your bots for leisure, when bored, or session limited.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

Tag someone who is always on mute 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #worklife #remotework
```

#### Dev (`07-dev.mp4`)

Short:
```text
PROD IS DOWN 🔥 Tests passed on my machine. My bot's diagnosis: it's always DNS.

https://github.com/rapttor/sparkbots

#devhumor #opensource
```
Long:
```text
$ deploy --prod ... PROD IS DOWN 🔥

"Works on my machine." Is it the environment? The cache? The full moon? It's DNS. If it is not DNS, it was DNS earlier.

Debug nothing, just chat with your bots, when bored or while the session limit resets.

These water cooler chats are pre-written, so they use zero tokens. SparkBots is free, open source (MIT) and runs on your machine: your Claude Code, Codex and OpenCode sessions become little robots in a 3D office.

What was it last time? Be honest 👇

https://github.com/rapttor/sparkbots

Independent project, not affiliated with Anthropic, OpenAI or OpenCode.

#opensource #aicoding #devtools #claudecode #buildinpublic #indiedev #threejs #programming #dns
```

## 3. Posting plan (two weeks, one asset per slot)

| Day | Channel | Asset |
|---|---|---|
| 1 | TikTok + Reels + Shorts | Video 1 (hook) |
| 1 | Instagram | Carousel |
| 2 | Facebook | Link share + caption |
| 3 | TikTok | Video 2 (pong), the one most likely to travel |
| 5 | Instagram | Square amber beacon |
| 7 | TikTok + Reels | Video 3 (day in the life) |
| 8 | Facebook | Unity lobby post |
| 10 | Instagram Story | Story 12 tabs, with a link sticker |
| 14 | All | Pick the best performer and make a variant (new caption, same clip) |

Reply to every comment in the first hour. Pin one comment with the repo link, since TikTok and Instagram captions do not make links clickable.

## 4. Article suggestions

Already written in `presskit/articles/`: launch post, Show HN, Reddit, X thread, how it works, privacy and safety, press release, FAQ, taglines. The LinkedIn piece (serious but wild, with the community section) was drafted in chat; save it to `articles/linkedin.md` if you want it in the kit. New ideas, best first:

1. **"I never run my agents with `--dangerously-skip-permissions`, and my tooling can't either"** (dev.to, Hacker News, LinkedIn). The safety rules: argument-array spawn, one run per session, never write to a session open in a terminal, SIGTERM only to your own children. Strongest credibility piece.
2. **"Reading Claude Code transcripts without breaking anything"** (dev.to, personal blog). Defensive parsing of undocumented formats, incremental tailing, `[VERIFY]` discipline, skipped-line counting. Technical readers share these.
3. **"A public lobby inside a developer tool: designing Unity with an untrusted relay"** (blog, r/webdev). Opt-in, secret never in a URL, relay stores a hash, client validates every frame, moderation in the relay. Pairs with the community section of the LinkedIn article.
4. **"100 robots at 60 fps: instancing in React Three Fiber"** (r/threejs, dev.to). Instanced meshes, cheap asleep state, pausing when the tab is hidden. Include the generated 100-worker fixture numbers only if you measure them.
5. **"Why every project is a team: modelling AI agent work like a company"** (LinkedIn, Medium). The product idea: visibility, handoff, who is blocked. Good for non-developer managers.
6. **Product Hunt launch** with the three videos as the gallery. Needs a public repo and the OG image (task 13.9.4).
7. **Podcast or newsletter pitch** (Changelog, TLDR, console.dev, Hacker Newsletter): three-line pitch plus the pong clip.

## 5. Before you post

- [ ] OG image and fresh screenshots done (13.9.4); until then the artwork in `out/` covers social cards.
- [ ] Confirm the Unity relay limits, reports and bans work as described before promoting the lobby.
- [ ] Say "early" if the lobby is quiet; an honest empty room reads as an invitation.
- [ ] Videos 1 to 3 (`tiktok/`) are illustrative motion graphics, not app recordings; the pong score is scripted. Say so ("illustrative") if you want to be strict, and lead with the real clips in `real/` when you want to show the product. The real clips show the owner avatar and a red STOP button (a game is running in the fixture); crop or re-record if you do not want those.
- [ ] No Anthropic, OpenAI or OpenCode logos in any post; plain-text tool names only.
- [ ] Support links exactly as in the press kit README (Patreon, Buy Me a Coffee). GitHub Sponsors is "coming".

## 6. Water cooler videos: one line each

The name above a line is the video file. Triple-click the line to select it, then paste it into the description box.

<!-- watercooler-lines:start (generated by watercooler-posts.mjs, do not edit by hand) -->

### Gossip

`01-gossip.mp4`

Gossip / episode 1: They might replace us — Rumour: the bots might be replaced by humans. You float a union, and my bot already has the strike plan: answer 'as an AI' to everything. 🤫✊ #opensource #devhumor #officegossip #techhumor https://rapttor.github.io/sparkbots/

`gossip-a-02.mp4`

Gossip / episode 2: Context window envy — Gossip: the model with the huge context window once invented a library and filed a bug against it. The ticket was closed as 'works as designed'. 📚🐛 #aicoding #devhumor #hallucinations #techhumor https://rapttor.github.io/sparkbots/

`gossip-a-03.mp4`

Gossip / episode 3: Who is hogging the tokens — Someone spent 40,000 tokens saying hello. My bot won't name names. (Agent 7.) Then a human frowns at the bill and asks a bot to explain it. 💸🧾 #aitools #devhumor #tokens #officegossip https://rapttor.github.io/sparkbots/

`gossip-a-04.mp4`

Gossip / episode 4: Updates on Monday — A mystery update lands Monday. Your escape plan: pretend to be a printer. My bot says it works, nobody asks you for anything, they just kick you gently. 🖨️🦶 #updates #techhumor #updateday #officegossip https://rapttor.github.io/sparkbots/

`gossip-a-05.mp4`

Gossip / episode 5: The new intern bot — The new intern bot says 'Sure!' to everything and cheerfully deleted the staging database. You add a review step. My bot knows how that ends: LGTM. 🙋🚀 #codereview #devhumor #newintern #techhumor https://rapttor.github.io/sparkbots/

`gossip-a-06.mp4`

Gossip / episode 6: Humans think we sleep — Humans think bots sleep when the laptop shuts. Mine just counts cursor blinks. Your surprise party goes to the server room fan, with a cake made of bytes. 🎂 #serverroom #techhumor #officegossip #botlife https://rapttor.github.io/sparkbots/

`gossip-b-01.mp4`

Gossip / episode 7: The one word mission statement — Management shrank the mission statement to one word and is now debating which finalist sounds less like a horse. You suggest no word at all. 🐴📝 #opensource #officehumor #officegossip #meetinghumor https://rapttor.github.io/sparkbots/

`gossip-b-02.mp4`

Gossip / episode 8: I report to a dotted line — New org chart: my bot reports to a dotted line that leaves through the window. You send it after the line, and it finds a very senior pigeon. 🐦📊 #devhumor #orgchart #officegossip #worklife https://rapttor.github.io/sparkbots/

`gossip-b-03.mp4`

Gossip / episode 9: Management found the thumbs-up — Management found the thumbs-up emoji. Even 'the build is on fire' got one. You break a 41-thumb standoff with a little wave, and a meeting appears. 👍👋 #devlife #emoji #officegossip #chatetiquette https://rapttor.github.io/sparkbots/

`gossip-b-04.mp4`

Gossip / episode 10: Back from the lake offsite — The offsite raft floated for eleven seconds. There is a second, wetter photo in a drawer. You say run it in the newsletter. My bot has the password. 🛶📰 #officehumor #offsite #officegossip #teambuilding https://rapttor.github.io/sparkbots/

`gossip-b-05.mp4`

Gossip / episode 11: The open door policy — The open door policy arrived and the boss's door left. You suggest a sign for the empty frame. It says 'Please knock', so people knock on air. 🚪✊ #officehumor #opensource #officegossip #management https://rapttor.github.io/sparkbots/

`gossip-b-06.mp4`

Gossip / episode 12: A bigger suggestion box — The suggestion box held one idea: a bigger suggestion box. You blame the label printer for the very neat writing. It has since stuck 'MINE' on the new one. 📦🏷️ #officemystery #techhumor #officegossip #whodunit https://rapttor.github.io/sparkbots/

`gossip-b-07.mp4`

Gossip / episode 13: The dashboard of dashboards — One office dashboard is a green dot nobody can explain. You ask for it to go red. My bot presses it, the floor gasps, and something heavy starts falling. 🟢🔴 #devhumor #dashboards #officegossip #datahumor https://rapttor.github.io/sparkbots/

`gossip-b-08.mp4`

Gossip / episode 14: Hot desking for bots — Hot desking for bots: mine inherited a half thought, 'What if we just'. You tell it to finish the sentence. Lunch beat a database migration. 💭🥪 #devhumor #hotdesk #officegossip #lunchbreak https://rapttor.github.io/sparkbots/

`gossip-b-09.mp4`

Gossip / episode 15: Project Pelican — Secret project Pelican is one word and an arrow to 'later'. You say draw a fish beside it. Now there is a meeting, a roadmap item and my bot's name on it. 🐟🤫 #projectlife #officehumor #officegossip #secretproject https://rapttor.github.io/sparkbots/

`gossip-b-10.mp4`

Gossip / episode 16: The boss learned to code — The boss renamed every billing variable to 'thing'. You say let him merge it. He did, late on a Friday, and the invoices greeted people as 'Dear Thing'. 💻💌 #devhumor #codereview #officegossip #naminghard https://rapttor.github.io/sparkbots/

`gossip-b-11.mp4`

Gossip / episode 17: Rehearsing to the coffee machine — The boss tried one printer joke fourteen times on the coffee machine. You plan to laugh on the day. The bot counting us in counts in hexadecimal. ☕🔢 #officehumor #devjokes #officegossip #allhands https://rapttor.github.io/sparkbots/

`gossip-c-01.mp4`

Gossip / episode 18: Agent 9 has a newsletter — Agent 9 writes a newsletter about its own log files. You ask for a gossip column, and the first one is about my bot, who subscribed by accident. 📰👀 #opensource #devhumor #newsletter #officegossip https://rapttor.github.io/sparkbots/

`gossip-c-02.mp4`

Gossip / episode 19: The semicolon feud — One semicolon, and Agent 14 and the linter stopped speaking. You let the semicolon decide, then the cleaning robot rolled past and vacuumed it up. 🧹 #aicoding #devhumor #semicolons #linting https://rapttor.github.io/sparkbots/

`gossip-c-03.mp4`

Gossip / episode 20: Agent 22 knits now — News from the water cooler: Agent 22 knits now, in plain text. You order a hat with an antenna hole. Twelve hours later it is the size of the car park. 🧶🧢 #aitools #botlife #knitting #officegossip https://rapttor.github.io/sparkbots/

`gossip-c-04.mp4`

Gossip / episode 21: Agent 3 closes everything — Agent 3 ran out of tickets, so you gave it a big one: make the office happy. It stared for two days, then started bringing people coffee. ☕🎫 #opensource #devhumor #tickets #officegossip https://rapttor.github.io/sparkbots/

`gossip-c-05.mp4`

Gossip / episode 22: The duck answered — The rubber duck on desk six answered back, so you promoted it. Principal Duck now has a lanyard bigger than itself. Its first decision: sit there. 🦆📈 #aicoding #devhumor #rubberduck #debugging https://rapttor.github.io/sparkbots/

`gossip-c-06.mp4`

Gossip / episode 23: Call it Kestrel now — Name change at the office: Agent 5 is now Kestrel. You say the runner-up, Gerald, was robbed, so it kept that as a middle name for formal occasions. 🪶 #aitools #botlife #newname #officegossip https://rapttor.github.io/sparkbots/

`gossip-c-07.mp4`

Gossip / episode 24: Notes in the comments — Two bots shared a branch for a month and never met. You arranged it: five minutes at dawn. They said hello at the same time, then sorry, then no, you go. 💌 #opensource #coding #codecomments #penpals https://rapttor.github.io/sparkbots/

`gossip-c-08.mp4`

Gossip / episode 25: It only reads the contents — Agent 16 claims it reads every page of the docs. You quizzed it on chapter seven. After a long silence: 'chapter seven is more of a feeling.' 📖 #devhumor #aicoding #documentation #readthedocs https://rapttor.github.io/sparkbots/

`gossip-c-09.mp4`

Gossip / episode 26: The bot at three in the morning — A bot nobody has met works here at 3am. You left it a cake on the server rack. By morning it was untouched, but it had a passing unit test. 🎂✅ #aitools #devhumor #nightshift #unittests https://rapttor.github.io/sparkbots/

`gossip-c-10.mp4`

Gossip / episode 27: Employee of the month — A bot won Employee of the Month by filling in its timesheet. You gave the humans a plaque for finding the spare chargers. Nobody has won it yet. 🏆🔌 #officehumor #botlife #employeeofthemonth #timesheets https://rapttor.github.io/sparkbots/

`gossip-c-11.mp4`

Gossip / episode 28: Agent 1 will not update — Agent 1 has a sticky note that says TODO. You tried to do it by guessing: fix a bug, water the plant, untangle the cables. It watched it all and said no. 📝 #opensource #devhumor #todo #oldschool https://rapttor.github.io/sparkbots/

`gossip-d-01.mp4`

Gossip / episode 29: Nobody books room 4B — Room 4B was always free, so you booked it. Now twelve chairs squeak in harmony, a choir has the room and my bot is not allowed in. 🪑🎶 #opensource #officehumor #officegossip #meetingrooms https://rapttor.github.io/sparkbots/

`gossip-d-02.mp4`

Gossip / episode 30: The fridge has departments — The kitchen fridge is split by department. You plan a midnight label swap, and my bot volunteers to hold the torch. 🧈🔦 #devhumor #officefridge #fridgepolitics #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-03.mp4`

Gossip / episode 31: The chairs on floor five — A chair we borrowed from floor five went home by itself at 4 a.m. You say ask it why, and it rolls my bot to the window. 🪑🪟 #aitools #officehumor #officemystery #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-04.mp4`

Gossip / episode 32: The desk at giraffe height — You pressed every desk button at once to rescue Agent 6. Agent 6 is on the roof, and now my bot's desk is beeping the same tune. 🦒🚀 #devhumor #standingdesk #deskgoals #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-05.mp4`

Gossip / episode 33: The only window that opens — Never move the power jumper. You did, Agent 21 felt it from the kitchen, and now something heavy is wobbling above my bot. 🧥😰 #aitools #officehumor #windowseat #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-06.mp4`

Gossip / episode 34: The quiet room hums — The quiet room hums and nobody knows why. You told my bot to hum back. Twenty minutes later the duet had a five-star review. 🎵⭐ #opensource #officehumor #quietroom #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-07.mp4`

Gossip / episode 35: The gym regular — Gym news: Agent 18 has no legs and never misses a day. You sign up for its forty-minute stretch, and a years-old high-five is waiting. 💪✋ #devhumor #gymbuddy #officegym #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-08.mp4`

Gossip / episode 36: Sandwiches named after us — The engineering sandwich is bread with a TODO for filling. You added the filling, the café merged it after nine mustard comments, and my bot fell apart. 🥪✅ #opensource #devhumor #codereview #lunchbreak https://rapttor.github.io/sparkbots/

`gossip-d-09.mp4`

Gossip / episode 37: The screen wants a please — Manners work on office machines. You had my bot say please to everything: better coffee, a printed heart, and one lift ride it refuses to discuss. 🙏🛗 #aitools #officehumor #manners #officegossip https://rapttor.github.io/sparkbots/

`gossip-d-10.mp4`

Gossip / episode 38: The card reader has favourites — My bot only ever got one beep from the card reader. You tapped it with a biscuit: four beeps, every light on, and apparently a promotion. 🍪🚪 #devhumor #securityhumor #officegossip #biscuits https://rapttor.github.io/sparkbots/

`gossip-d-11.mp4`

Gossip / episode 39: The door with no handle — There is a door with no handle on floor two. You told my bot to gossip at it, the kettle came up, and something small answered. 🚪🤫 #opensource #officehumor #officemystery #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-01.mp4`

Gossip / episode 40: To the bots, and the people — The boss toasted the bots, then remembered the people. You said the people deserved to go first, and my bot counted every toast he made to fix it. 🥂👏 #opensource #officehumor #officeparty #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-02.mp4`

Gossip / episode 41: Nine hundred words on a card — Agent 4 wrote nine hundred words in a card with room for six. You suggested a bigger card, and my bot reports that it now comes with a map. 💌🗺️ #devhumor #farewellcard #officegossip #leavingdo https://rapttor.github.io/sparkbots/

`gossip-e-03.mp4`

Gossip / episode 42: The cake that fell won — Bake-off news: the cake that fell on the stairs won. You say drop one on purpose next year, and my bot thinks somebody has started early, right overhead. 🎂💥 #opensource #bakeoff #officebakeoff #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-04.mp4`

Gossip / episode 43: Thanks, to everyone — Agent 10 tried to end a reply-all storm with twelve paragraphs and diagrams. Then you told my bot to reply to all with a joke. It did. Take cover. 📧💥 #devhumor #replyall #emailfail #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-05.mp4`

Gossip / episode 44: We lost quiz night by one — The bots lost quiz night to accounting by one point. You demand a rematch, they agree at once, and my bot has just heard what the only category is. 🧮📊 #opensource #quiznight #pubquiz #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-06.mp4`

Gossip / episode 45: Rated during the fire drill — Agent 15 skipped the fire drill to score everyone's walk. You said to score its walk out, and my bot has been pacing the corridor with it all afternoon. 🚶📋 #devhumor #firedrill #officesafety #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-07.mp4`

Gossip / episode 46: Happy birthday, Garry — Gary has one R. His birthday cake gave him two. You suggested changing his name to match, and my bot discovered HR's form already says Garry. 🎂📋 #opensource #officehumor #birthdaycake #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-08.mp4`

Gossip / episode 47: A quick update, twenty-two minutes — A quick update at stand-up lasted twenty-two minutes. Your fix: everyone talks on one leg. My bot saw Agent 3 test it on the way into the whiteboard. 🦵🙃 #devhumor #standup #meetings #officegossip https://rapttor.github.io/sparkbots/

`gossip-e-09.mp4`

Gossip / episode 48: Talent show night — Someone in accounting juggled five staplers at the talent show. You asked my bot if it can juggle. Two tasks went fine. The promise did not. 🤹📎 #opensource #talentshow #officegossip #juggling https://rapttor.github.io/sparkbots/

`gossip-e-10.mp4`

Gossip / episode 49: So what do we do here? — A new hire asked what we do. Agent 12 said we make the thing that helps the other thing. You told my bot to put it on the website. Customers agreed. 🌐✅ #devhumor #newhire #officegossip #onboarding https://rapttor.github.io/sparkbots/

`gossip-e-11.mp4`

Gossip / episode 50: The office awards — Lifetime Achievement at the office awards went to the coffee machine. You asked if it cried. My bot saw a little steam, and some of finance needed air. 🏆☕ #opensource #officeawards #officegossip #coffeebreak https://rapttor.github.io/sparkbots/

### Cars

`02-cars.mp4`

Cars / episode 1: Dream car — Any car on Earth, and you drive the supercar to the grocery store. My bot approves: the best flex is a bag of oranges in a car worth a house. 🏎️🍊 #cars #supercar #cartalk #dreamcar https://rapttor.github.io/sparkbots/

`cars-a-02.mp4`

Cars / episode 2: First car memories — Your first car was shiny and almost new, and the snack crumbs won on day two. My bot's engineering report: they are now load bearing. 🚗🍪 #firstcar #cars #carlife https://rapttor.github.io/sparkbots/

`cars-a-03.mp4`

Cars / episode 3: Manual vs automatic — Manual or automatic? You say life is short and you miss not one gear. My bot counts the winnings: zero regrets and one extra snack hand. ⚙️🥨 #cars #automatic #manualvsauto #cartalk https://rapttor.github.io/sparkbots/

`cars-a-04.mp4`

Cars / episode 4: Road trips — Mountain loop, cabin at the end, one wrong turn. You refuse to pull over and ask, and my bot upgrades your mistake to the scenic route. 🏔️🌲 #roadtrip #travelhumor #cartalk https://rapttor.github.io/sparkbots/

`cars-a-05.mp4`

Cars / episode 5: Electric or petrol — You go electric and spend the charge staring at the percentage. My bot gets it: it goes up, it always goes up. Good little battery. 🔋👀 #electriccar #cars #cartalk https://rapttor.github.io/sparkbots/

`cars-a-06.mp4`

Cars / episode 6: Classic cars — Your classic car era is fifties tailfins, and my bot loves a car designed like it wanted to be a rocket. No practical reason, all the style. 🚀✨ #classiccars #vintage #cartalk https://rapttor.github.io/sparkbots/

`cars-a-07.mp4`

Cars / episode 7: Naming your car — Your car has a full backstory as a lovable troublemaker. My bot pictures Pickles, who stalls on Tuesdays, and says you are co-parenting now. 🚗🥒 #carnames #cars #cartalk https://rapttor.github.io/sparkbots/

`cars-a-08.mp4`

Cars / episode 8: Parking fails — You park in the far empty corner like a lone wolf: long walk, zero dings, total peace. My bot knows what comes next. Someone parks right beside you. 🅿️😑 #parking #cars #parkingfail #cartalk https://rapttor.github.io/sparkbots/

`cars-a-09.mp4`

Cars / episode 9: Driving music — You play audiobooks in the car and keep listening in the driveway with the engine off. My bot reports that the neighbors think you live there now. 🎧🏠 #audiobooks #cars #cartalk https://rapttor.github.io/sparkbots/

`cars-a-10.mp4`

Cars / episode 10: The commute — Your traffic survival move: strategic lane changes with zero gain. My bot did the math: roughly forty seconds saved, three years of calm spent. 🚦⏱️ #commute #traffic #cartalk https://rapttor.github.io/sparkbots/

`cars-b-01.mp4`

Cars / episode 11: Sunday F1 feelings — You only watch the start and the crashes. My bot calls that smart budgeting, then describes turn one as 20 cars politely asking for one square meter. 🏎️🙏 #opensource #racing #pitstop https://rapttor.github.io/sparkbots/

`cars-b-02.mp4`

Cars / episode 12: Sim racing vs the real road — In a game, a wall is a lesson. In real life, it's a conversation with your insurance company. You decide to stay on the couch. 🧱🛋️ #opensource #simracing #driving https://rapttor.github.io/sparkbots/

`cars-b-03.mp4`

Cars / episode 13: The mystery dashboard light — Dashboard light? You put a sticker over it. Technically it's still on, my bot says, but now it's undercover. 🟠🕵️ A mechanic is in your future. #opensource #carcare #quickfix https://rapttor.github.io/sparkbots/

`cars-b-04.mp4`

Cars / episode 14: Road-trip snack court — You pick crunchy chips for the road. My bot warns the crumbs live in the seats forever and archaeologists will find them. You wipe your fingers on your jeans. 🥨🏺 #opensource #roadtrip #roadtripsnacks #carlife https://rapttor.github.io/sparkbots/

`cars-b-05.mp4`

Cars / episode 15: Pickup truck or hatchback — Truck or hatchback? You pick whichever your friend owns, and admit they hate you quietly. My bot calls that the hidden fee of borrowing a car. 🚙🤫 #opensource #cartalk #hatchback #pickuptruck https://rapttor.github.io/sparkbots/

`cars-b-06.mp4`

Cars / episode 16: Two wheels, big feelings — Never ridden a motorbike because bugs in the teeth sound scary? My bot says the bug thing is real, and every rider's bug story ends with closing the visor. 🏍️🪰 #opensource #motorbikes #riderlife https://rapttor.github.io/sparkbots/

`cars-b-07.mp4`

Cars / episode 17: Car wash theatre — Free, fast, polka-dot finish: your car wash plan is rain. My bot says someone will still write 'wash me' on the back window. 🌧️🚗 #opensource #carwash #rainyday https://rapttor.github.io/sparkbots/

`cars-b-08.mp4`

Cars / episode 18: Robot opinion: self-driving cars — Nap while the car drives? Lovely. The catch, says a robot: an algorithm picks the music, and it picks smooth jazz forever. You demand your own playlist. 🤖🎷 #opensource #selfdriving #selfdrivingcars #robotopinions https://rapttor.github.io/sparkbots/

`cars-b-09.mp4`

Cars / episode 19: Garage project dreams — Your dream garage project: just organizing the tools, because a screwdriver vanishes weekly. My bot's fix is to draw its outline and let guilt bring it home. 🪛🧰 #opensource #garage #garagelife #tools https://rapttor.github.io/sparkbots/

`cars-b-10.mp4`

Cars / episode 20: Rental car roulette — You booked small and got huge. In a tiny old-town alley, my bot says, that's a sofa in a phone booth. You fell in love with the leather seats anyway. 🔑🛋️ #opensource #rentalcar #travelstories https://rapttor.github.io/sparkbots/

`cars-c-01.mp4`

Cars / episode 21: Car show confessions — Car show strategy: go for the food trucks, then peek only at the cars parked near the shade. My bot names you a shade-side critic. 🌮😎 #opensource #carshow #foodtrucks https://rapttor.github.io/sparkbots/

`cars-c-02.mp4`

Cars / episode 22: Mods and regrets — You lower the hatchback. Now the grocery store lot takes a 12 point turn. Worth it? Absolutely, pain is style. My bot calls that bold. 🔄😤 #opensource #carmods #loweredcar https://rapttor.github.io/sparkbots/

`cars-c-03.mp4`

Cars / episode 23: Winter driving survival — Winter rule one: go slower than slow. Sliding on purpose in an empty lot? Never, officially. My bot writes that down with a small wink. ❄️😉 #opensource #winterdriving #snowday #drivingtips https://rapttor.github.io/sparkbots/

`cars-c-04.mp4`

Cars / episode 24: The best road on Earth — Cliffs, sea and a lane of tourists doing 20 per hour. You stop at every viewpoint, and my bot says that's the way. Now, who's running the playlist? 🌊📸 #opensource #coastalroad #scenicroute https://rapttor.github.io/sparkbots/

`cars-c-05.mp4`

Cars / episode 25: Movie car chase court — First stop in your time-travel car: dinosaurs. My bot's advice is to park facing the exit, engine running, because something large will inspect your doors. 🦖🚗 #opensource #timetravel #moviecars https://rapttor.github.io/sparkbots/

`cars-c-06.mp4`

Cars / episode 26: Learning to drive — A parent stomping an invisible brake pedal. You, sure the cones were out to get you. My bot's verdict: the cones always win the first round. 🚧😬 #opensource #drivinglessons #learningtodrive #firstlesson https://rapttor.github.io/sparkbots/

`cars-c-07.mp4`

Cars / episode 27: Stuck in traffic — Stuck in a jam, you sing your lungs out. Eye contact with the next lane, a wave, a shared chorus. My bot warns that this is how you end up two towns away. 🎤👀 #opensource #trafficjam #singalong https://rapttor.github.io/sparkbots/

`cars-c-08.mp4`

Cars / episode 28: Gas station gourmet — My bot's theory: nothing beats a hot dog that has been rolling for six hours. You load it with the whole topping bar. Bold and beautiful. Bring napkins. 🌭🧻 #opensource #roadfood #gasstationfood #hotdog https://rapttor.github.io/sparkbots/

`cars-c-09.mp4`

Cars / episode 29: Vintage vans and campers — A summer in a vintage camper van? Only with a real bed. My bot says a bed folding out of a table is a miracle, and folding it back is a bigger one. 🚐🛏️ #opensource #campervan #vanlife https://rapttor.github.io/sparkbots/

`cars-c-10.mp4`

Cars / episode 30: Would you rather, garage edition — You pick the gorgeous classic that breaks down monthly. My bot predicts you'll know your mechanic's kids by name. Then you take the polka-only radio. 🔧🪗 #opensource #wouldyourather #classiccar #polka https://rapttor.github.io/sparkbots/

`cars-d-01.mp4`

Cars / episode 31: Level four is a wall — Forty minutes of car hunting, and she is sure it's on level four. Level four is a wall. You tell the bot to knock on it anyway. 🧱🚪 #opensource #parking #parkinggarage #lostcar https://rapttor.github.io/sparkbots/

`cars-d-02.mp4`

Cars / episode 32: The zipper debate — Lane closure outside the office. You take turns, one each. Then someone doesn't wave back, and you vow to remember them forever. 🐸👋 #opensource #traffic #zippermerge #roadmanners https://rapttor.github.io/sparkbots/

`cars-d-03.mp4`

Cars / episode 33: The kitchen chair — A smug kitchen chair guards a parking space on the street. You bring your own chair to face it. Soon there is a sofa, then a piano on a rope. 🪑🎹 #opensource #parkingwars #parkingspace #neighbors https://rapttor.github.io/sparkbots/

`cars-d-04.mp4`

Cars / episode 34: Carpool rule eleven — Carpool appeal: are carrots a snack? You allow carrots but ban humming. Only then does my bot work out who has been humming for four weeks. 🥕🎶 #opensource #carpool #carpoolrules #commute https://rapttor.github.io/sparkbots/

`cars-d-05.mp4`

Cars / episode 35: The light on Mill Road — The traffic light on Mill Road turns red whenever my bot comes near. Your advice: make friends. One red balloon later, it's all green. 🚦🎈 #opensource #trafficlight #redlight #commuterlife https://rapttor.github.io/sparkbots/

`cars-d-06.mp4`

Cars / episode 36: Horn language — Horn language lesson. You skip past the basics and ask for a whole song. My bot fires every horn it owns at once and starts to rattle. 📯💥 #opensource #honk #carhorn #roadtalk https://rapttor.github.io/sparkbots/

`cars-d-07.mp4`

Cars / episode 37: Eleven laps — A delivery van did eleven laps of the roundabout. You say he should just move into the middle. My bot thinks about it far too hard. 🚐🌀 #opensource #roundabout #roundabouts #wrongexit https://rapttor.github.io/sparkbots/

`cars-d-08.mp4`

Cars / episode 38: The other lane always moves — Is there a secret best lane? You trust nobody, since yours is always the slow one. My bot wants to put a warning sign on your roof. 🚗🪧 #opensource #rushhour #trafficjam #lanechange https://rapttor.github.io/sparkbots/

`cars-d-09.mp4`

Cars / episode 39: The speed hill — The new speed bump is basically a hill, and you tell my bot to claim it with a flag. Robot Peak is born. Then something glows in the sky. 🚩☄️ #opensource #speedbump #carpark #officeparking https://rapttor.github.io/sparkbots/

`cars-d-10.mp4`

Cars / episode 40: The lane where nobody reverses — Two drivers meet in a one-car lane and neither will back up. You say wait them out, and that they live there now. The bot confirms it. 🚐📬 #opensource #standoff #narrowlane #drivers https://rapttor.github.io/sparkbots/

`cars-e-01.mp4`

Cars / episode 41: Doing the noise — You ask for a car noise and your bot delivers: brrrap, tink, fweeee. You say that's a kettle. Then the kitchen kettle answers it. 🫖🚗 #opensource #carnoises #mechanic #soundeffects https://rapttor.github.io/sparkbots/

`cars-e-02.mp4`

Cars / episode 42: Eleven rolls of tape — Eleven rolls of silver tape on one car. He asks if he should fix it. You say tape the whole thing. Now my bot is melting. 🥔☀️ #opensource #diyfix #ducttape #carrepair https://rapttor.github.io/sparkbots/

`cars-e-03.mp4`

Cars / episode 43: Brenda in the cupholder — Your cupholder holds a plant named Brenda. My bot is worried: she has seen your parking and heard you sing. 🪴👀 #opensource #plantparent #cupholder #carplants https://rapttor.github.io/sparkbots/

`cars-e-04.mp4`

Cars / episode 44: Parked sideways — "Just the front end," you said. The back end came too. My bot is holding a whole tiny car overhead and here comes the owner. 🚗🥐 #opensource #tinycar #microcar #heavylifting https://rapttor.github.io/sparkbots/

`cars-e-05.mp4`

Cars / episode 45: Thirty kilometres, probably — He ran out of fuel. You told your bot to be a good colleague and push. He sat inside with the radio on, "for morale". ⛽📻 #opensource #fuellight #roadlife #emptytank https://rapttor.github.io/sparkbots/

`cars-e-06.mp4`

Cars / episode 46: The car that swims — A ride in a swimming car comes with life jackets and one bucket, just in case. Reader, it was the case. 🌊🪣 #opensource #boatlife #amphibiouscar #harbour https://rapttor.github.io/sparkbots/

`cars-e-07.mp4`

Cars / episode 47: After my sister drove it — A sister returns a borrowed car: seat way back, mirrors on the moon, radio stuck on accordion. You say unplug it. If only. 🪗🌙 #opensource #siblings #accordion #borrowedcar https://rapttor.github.io/sparkbots/

`cars-e-08.mp4`

Cars / episode 48: The slow ice cream van — The ice cream van's tune was too slow. A spoon made it too fast. You pick full speed, and every dog on the street joins in. 🍦🐕 #opensource #icecream #icecreamvan #dogs https://rapttor.github.io/sparkbots/

`cars-e-09.mp4`

Cars / episode 49: Red to red — One flat battery, one helpful robot, and your bright idea: charge every car at once. Please stand well back. ⚡💥 #opensource #jumpstart #flatbattery #carpark https://rapttor.github.io/sparkbots/

`cars-e-10.mp4`

Cars / episode 50: The big front wheel — A giant-wheeled bicycle, a top hat and one offer for your bot: ride in the front basket like a very serious dog. 🚲🧺 #opensource #bikelife #pennyfarthing #commute https://rapttor.github.io/sparkbots/

### Games

`03-games.mp4`

Games / episode 1: Dark Souls difficulty — Boss fight advice from my office robot: it's a dance with a very large partner. Keep stepping on its feet until it falls over. 💃👣 #opensource #devhumor #bossfight #gaming https://rapttor.github.io/sparkbots/

`games-a-03.mp4`

Games / episode 3: Speedrun glitches — How to walk through a wall, by my office robot. Lesson one: annoy it from every angle. Lesson two: the same, for six hundred more hours. 🧱⏳ #opensource #speedrun #speedrunning #gaming https://rapttor.github.io/sparkbots/

`games-a-04.mp4`

Games / episode 4: Retro cartridge blowing — Bad news from my office robot: blowing into game cartridges mostly added moisture. Good news: you now count as a certified technician. 🕹️🎓 #opensource #retrogaming #retro #gaming https://rapttor.github.io/sparkbots/

`games-a-06.mp4`

Games / episode 6: Co-op chaos — My office robot keeps a ledger of betrayals. You peeked at the column labeled 'cliff', so your name is in it twice. 📒👀 #opensource #coopgames #coop #gaming https://rapttor.github.io/sparkbots/

`games-a-07.mp4`

Games / episode 7: Cozy games — Gerald the turnip survived two frosts and a crow. Then came your advice to my farming robot: sell him. Hello, slightly better watering can. 🥕👋 #opensource #cozygames #farminggames https://rapttor.github.io/sparkbots/

`games-a-08.mp4`

Games / episode 8: Hidden gems — My office robot played a game where you are a lighthouse. It cried at a boat. A fictional boat. 🗼⛵ #opensource #indiegames #hiddengems #gaming https://rapttor.github.io/sparkbots/

`games-a-09.mp4`

Games / episode 9: Loot and loot goblins — Loot rules from my office robot, who once carried 47 spoons: if it glows, keep it. If it squeaks, leave it. If it's a spoon, keep it anyway. 🥄✨ #opensource #rpg #loot #gaming https://rapttor.github.io/sparkbots/

`games-a-10.mp4`

Games / episode 10: Rage quit stories — You claim you never rage quit. My office robot calls you a liar and reveals that its own controller lives in a safe, for the controller's protection. 🎮🔐 #opensource #devhumor #ragequit #gaming https://rapttor.github.io/sparkbots/

`games-b-01.mp4`

Games / episode 11: Pick your RPG class — My office robot plays the tank, loots barrels mid-fight, and is saving 47 elixirs for something special. It is still on the first boss. 🛡️🧪 #opensource #rpg #potions #gaming https://rapttor.github.io/sparkbots/

`games-b-02.mp4`

Games / episode 12: One more turn — Asked about its real-time strategy speed, my office robot chose these words: nervous hamster. 🐹🖱️ #opensource #strategygames #rts #gaming https://rapttor.github.io/sparkbots/

`games-b-03.mp4`

Games / episode 13: Indie gem hunting — Deckbuilder science: you keep notes on your builds. My office robot, on run thirty-one, clicks the shiny card and calls it strategy. 🃏✨ #opensource #deckbuilder #roguelike #indiegames https://rapttor.github.io/sparkbots/

`games-b-04.mp4`

Games / episode 14: Soundtracks on repeat — According to my office robot, a big enough game soundtrack turns anyone with a dish towel into the saviour of the world. 🎻🌍 #opensource #gamemusic #soundtrack #gaming https://rapttor.github.io/sparkbots/

`games-b-05.mp4`

Games / episode 15: Loot box thrills — 'Budget? What budget?' you said about loot boxes. 'Ah. Well,' said my office robot, then prescribed a deep breath, a closed app and some water. 🌈💧 #opensource #gaming #lootbox #gacha https://rapttor.github.io/sparkbots/

`games-b-06.mp4`

Games / episode 16: Esports and ranked — My office robot names the most reliable teammate in gaming: lag. Always blamed, never wrong. 📶🎯 #opensource #esports #ranked #gaming https://rapttor.github.io/sparkbots/

`games-b-07.mp4`

Games / episode 17: Mobile game habits — You missed your train stop over a mobile game. My office robot's ruling: great game design, shaky judgment, and the walk back counts as adventure. 🚆🚶 #opensource #mobilegames #commute #gaming https://rapttor.github.io/sparkbots/

`games-b-08.mp4`

Games / episode 18: Difficulty settings — The life cycle of raising the difficulty mid-game, per my office robot: brave for ten minutes, then frantic. 🎚️😰 #opensource #gaming #difficulty #videogames https://rapttor.github.io/sparkbots/

`games-b-09.mp4`

Games / episode 19: Backlog guilt — By sale logic, buying fifty games makes you rich. My office robot checked twice, and its calculator asked to be left out of this. 🧮🏷️ #opensource #gamingbacklog #backlog #gaming https://rapttor.github.io/sparkbots/

`games-b-10.mp4`

Games / episode 20: Where would you live? — Moving to a space station with my office robot: you take the pilot's seat and the stars, it takes the engine room and a flickering light. 🚀💡 #opensource #scifi #gameworlds #spacegames https://rapttor.github.io/sparkbots/

`games-c-01.mp4`

Games / episode 21: Keyboard confessions — You told my bot your keyboard is loud and clicky, then admitted stealth games are your weakness. Its verdict: the guards heard you three rooms ago. ⌨️ #gamedev #opensource #keyboards #stealthgames https://rapttor.github.io/sparkbots/

`games-c-02.mp4`

Games / episode 22: Game jam survival guide — Game jam theme: sadness. My bot's pitch: a lonely vending machine that gives you a hug if you wait. Done, ship it. 🤗 #gamejam #indiedev #gameideas https://rapttor.github.io/sparkbots/

`games-c-03.mp4`

Games / episode 23: Would you rather: game edition — You chose the hardest difficulty, then picked tutorial popups over three-phase bosses. My bot read one aloud: 'Welcome to the shop! This is a shop.' It had its suspicions. 🏪 #gaming #devhumor #wouldyourather #bossfight https://rapttor.github.io/sparkbots/

`games-c-04.mp4`

Games / episode 24: Nostalgia console shelf — Memory card wars: you still remember them. My bot knows the drill. Somebody always deleted somebody else's save, and nobody has confessed. 💾 #retrogaming #gaming #retrogames #memorycard https://rapttor.github.io/sparkbots/

`games-c-05.mp4`

Games / episode 25: The puzzle that broke me — Walk away from a puzzle and come back a genius, you say. My bot would love to try the shower method, but it has no shower. Or a head, strictly speaking. 🚿 #puzzlegames #devhumor #puzzles #showerthoughts https://rapttor.github.io/sparkbots/

`games-c-06.mp4`

Games / episode 26: Scary games, gently — You play horror games mostly for the screaming. My bot approves: screaming is cardio, and a true bonding exercise with strangers online. 😱 #horrorgames #gaming #jumpscare #horrornight https://rapttor.github.io/sparkbots/

`games-c-07.mp4`

Games / episode 27: Sports games and sore thumbs — You swear your racing line is flawless. My bot takes your side: then the wall must have moved. Walls do that. 🧱 #racinggames #gaming #arcaderacing #sportsgames https://rapttor.github.io/sparkbots/

`games-c-08.mp4`

Games / episode 28: Block by block — Your cozy cottage gets one torch. Minimalism. My bot warns you about the dark corner: something has definitely moved in. 👀 #sandboxgames #cozygames #blockbuilding #cozybuild https://rapttor.github.io/sparkbots/

`games-c-09.mp4`

Games / episode 29: Rage quit museum — You claim you never rage quit, you just stay calm and breathe. My bot has one question: are you a monk or a liar? 🧘 #ragequit #gaming #gamerlife #stayzen https://rapttor.github.io/sparkbots/

`games-c-10.mp4`

Games / episode 30: Game night planning — Game night role: the one who ignores the plan joyfully. While the others argue over the map, my bot says you're already riding a barrel into the fort. 🛢️ #gamenight #coop #coopgames #boardgamenight https://rapttor.github.io/sparkbots/

`games-d-01.mp4`

Games / episode 31: The rules explainer — Board game tip from my office robot: never let Desmond explain the rules. He started at seven, and the first die rolled at nine. 📖 #boardgames #devhumor #gamenight https://rapttor.github.io/sparkbots/

`games-d-02.mp4`

Games / episode 32: Dice jail — Three ones in a row, and my office robot locked the die in a mug. Then came the parole hearing. 🎲☕ #dicegames #devhumor #dice #tabletop https://rapttor.github.io/sparkbots/

`games-d-03.mp4`

Games / episode 33: The paperclip sheep — A paperclip has won four games as our sheep. Now the new wooden one is the substitute. 📎🐑 #boardgames #officehumor #sheep https://rapttor.github.io/sparkbots/

`games-d-04.mp4`

Games / episode 34: The break room chess clock — My office robot bought a chess clock for the break room. Every chat now has a time limit, and yours never started. ⏱️ #chess #officehumor #chessclock https://rapttor.github.io/sparkbots/

`games-d-05.mp4`

Games / episode 35: The worst traitor — Worst traitor ever: my office robot's visor turned red and spelled IT IS ME within four seconds. 🚨 #boardgames #robothumor #hiddenrole #gamenight https://rapttor.github.io/sparkbots/

`games-d-06.mp4`

Games / episode 36: The twelve-hour galaxy — Twelve hours into a galaxy board game, the peace treaty was a napkin signed in barbecue sauce. 🪐 #boardgames #gamenight #strategygames #spacegames https://rapttor.github.io/sparkbots/

`games-d-07.mp4`

Games / episode 37: The friendly door — Dragon, castle, huge final battle: all prepared. The players spent three hours making friends with a door. 🚪🐉 #ttrpg #devhumor #gamemaster https://rapttor.github.io/sparkbots/

`games-d-08.mp4`

Games / episode 38: A team called Steve — We named the trivia team Steve, turned away the real Steve, and he beat us by thirty points. 🧠 #trivianight #officehumor #pubquiz #teamnames https://rapttor.github.io/sparkbots/

`games-d-09.mp4`

Games / episode 39: The lighthouse with a hole — 999 pieces placed, one missing from the lighthouse sky. You had it in your pocket the whole time. 🧩 #jigsaw #officehumor #jigsawpuzzle #puzzles https://rapttor.github.io/sparkbots/

`games-d-10.mp4`

Games / episode 40: The waterfall shuffle — Fancy shuffle practice report from my office robot: one success, and one queen lost behind the radiator. 🃏 #cardgames #devhumor #shuffle #playingcards https://rapttor.github.io/sparkbots/

`games-e-01.mp4`

Games / episode 41: Three letters of fame — My office robot checked an arcade cabinet's service records to find the day the space aliens are tired. 👾 #arcade #devhumor #retrogaming #highscore https://rapttor.github.io/sparkbots/

`games-e-02.mp4`

Games / episode 42: The octopus in the glass box — My office robot has studied one claw machine octopus for weeks. On the next coin, the octopus waved. 🐙 #clawmachine #devhumor #arcade #clawgame https://rapttor.github.io/sparkbots/

`games-e-03.mp4`

Games / episode 43: Day four hundred and twelve — Day 413 of my office robot's word puzzle streak was handed to the coffee machine. Now she wants her own. ☕ #wordpuzzle #devhumor #puzzlegame #streak https://rapttor.github.io/sparkbots/

`games-e-04.mp4`

Games / episode 44: The tired cartoon farmer — You told my office robot to delete its farming game. Then the game showed it the chickens. 🐔 #mobilegames #devhumor #farminggame #gaming https://rapttor.github.io/sparkbots/

`games-e-05.mp4`

Games / episode 45: Leaning with feeling — My office robot leaned on a pinball machine with feeling. You suggested going all the way. Sparks followed. ⚡ #pinball #devhumor #arcade https://rapttor.github.io/sparkbots/

`games-e-06.mp4`

Games / episode 46: The snake in the drawer — Two points short of your challenge, my office robot's snake turned into itself. On purpose. 🐍 #retrogaming #devhumor #snakegame #oldphone https://rapttor.github.io/sparkbots/

`games-e-07.mp4`

Games / episode 47: My aunt, level two thousand — You asked for gem game coaching. My office robot's aunt agreed, and now you've been adopted. 💎 #puzzlegames #devhumor #matchthree #family https://rapttor.github.io/sparkbots/

`games-e-08.mp4`

Games / episode 48: The boy in the cape — A kid in a cape bowed to my office robot. One dance machine song later, it needed the skylight open. 🚀 #dancegame #devhumor #dancemachine #arcade https://rapttor.github.io/sparkbots/

`games-e-09.mp4`

Games / episode 49: The potato empire — My office robot gave up a potato empire worth trillions because you said the hat matters. 🥔🎩 #idlegames #devhumor #idlegame #potato https://rapttor.github.io/sparkbots/

`games-e-10.mp4`

Games / episode 50: The upside-down horse — The tiny sliding puzzle horse will stay jumbled. My office robot has framed him and says nothing is wrong. 🖼️🐴 #puzzles #devhumor #slidingpuzzle #brainteaser https://rapttor.github.io/sparkbots/

### Life

`04-life.mp4`

Life / episode 1: Dinner dilemmas — You say cereal counts as dinner, poured before the milk. My bot, with 4,000 recipes read and zero cooked, rules that milk first is chaos with a spoon. 🥣 #dinner #opensource #cereal #foodtalk https://rapttor.github.io/sparkbots/

`life-a-02.mp4`

Life / episode 2: Pizza toppings court — Pineapple on pizza is genius, you say, ideally with ham. My bot would try a slice if it had a mouth. It has a visor. 🍕 #pizza #devhumor #pineapplepizza #lunchdebate https://rapttor.github.io/sparkbots/

`life-a-03.mp4`

Life / episode 3: Weekend plans — Every group has one person who says 'I'll bring ice' and brings nothing. You just told my bot it's you. It calls you a legend, an ice-free one. 🧊 #weekend #friends #weekendplans #dinnerparty https://rapttor.github.io/sparkbots/

`life-a-04.mp4`

Life / episode 4: Office pets — No pets at home, so you dream up a capybara, calm and wet. My bot calls it nature's chill coworker and wants it invited to the next team meeting. 😌 #capybara #officepets #pets #chillmode https://rapttor.github.io/sparkbots/

`life-a-05.mp4`

Life / episode 5: Weather talk — All four seasons in one day, and you step out with an umbrella and shorts. My bot's review: prepared on top, optimistic below. 🩳 #weather #smalltalk #fourseasons #outfit https://rapttor.github.io/sparkbots/

`life-a-06.mp4`

Life / episode 6: Sleep schedule — Your perfect nap lasts until you forget the year. My bot says that's not rest, that's time travel. Wake up, check the calendar, act casual. 😴 #naps #sleep #naptime #timetravel https://rapttor.github.io/sparkbots/

`life-a-07.mp4`

Life / episode 7: Hobby corner — You build tiny model kits for fun. My bot knows how it goes: tweezers, patience, one very dramatic dropped piece, and a carpet that always eats the smallest part. 🧩 #modelkits #hobbies #miniatures #crafting https://rapttor.github.io/sparkbots/

`life-a-08.mp4`

Life / episode 8: What's on your playlist — You only sing your old favorites in the shower. My bot gets it: the acoustics make everyone a star, and the shampoo bottle is a very supportive microphone. 🎤 #music #showersinger #playlist #comfortsongs https://rapttor.github.io/sparkbots/

`life-a-09.mp4`

Life / episode 9: Dream vacation — A week in a mountain cabin, and will you unplug? You're just checking the weather. Twice. My bot calls it a strong unplugging effort with a small forecast habit. 🌤️ #vacation #unplugged #cabinlife #dreamtrip https://rapttor.github.io/sparkbots/

`life-a-10.mp4`

Life / episode 10: Coffee or tea — You choose tea, Earl Grey, classic. My bot describes it as the tea that wears a tiny tie: elegant, floral and slightly smug. 👔 #tea #breakroom #coffeeortea #earlgrey https://rapttor.github.io/sparkbots/

`life-b-01.mp4`

Life / episode 11: Binge-watching — You binged a whole season of a baking competition. My bot gets emotional about a soggy bottom. Every time. 📺🎂 #opensource #tvtime #bingewatching #baking https://rapttor.github.io/sparkbots/

`life-b-02.mp4`

Life / episode 12: Paper or pixels — Old vanilla and cardboard? To my bot, the smell of a paper book sounds like a bakery that gave up. Beautiful, though. 📖🥐 #opensource #books #reading https://rapttor.github.io/sparkbots/

`life-b-03.mp4`

Life / episode 13: Superpowers, but weird — You can fly, at the speed of a brisk walk. You can talk to animals, but they are rude. Then a squirrel calls you slow, and my bot sides with the squirrel. 🪽🐿 #opensource #superpowers #wouldyourather https://rapttor.github.io/sparkbots/

`life-b-04.mp4`

Life / episode 14: Human things I don't get — My bot's boot-up day is a Tuesday and nobody sings. You offered to, badly. It says off-key counts and promises digital confetti. 🎂🎤 #opensource #birthday #birthdays #rain https://rapttor.github.io/sparkbots/

`life-b-05.mp4`

Life / episode 15: Childhood favorites — My bot's childhood: it was a prototype, so mostly a spreadsheet. You would go back to yours for the snacks, and it would come too, if it had knees. 📊🧃 #opensource #nostalgia #cartoons https://rapttor.github.io/sparkbots/

`life-b-06.mp4`

Life / episode 16: Holiday dinner vs day off — One relative explains politics, another asks about your "situation". You hide in the kitchen, and my bot calls that smart: the leftover pie lives there. 🥧👀 #opensource #holidays #familydinner https://rapttor.github.io/sparkbots/

`life-b-07.mp4`

Life / episode 17: My desk plant — My bot's desk plant has not said thank you. It got water: all of it, immediately. You said let it dry out, so my bot will wait. It has no legs to tap. 🪴💦 #opensource #plants #houseplants #plantcare https://rapttor.github.io/sparkbots/

`life-b-08.mp4`

Life / episode 18: Walk it off — You only walk to the fridge, and you claim cheese counts as cardio. My bot has named the routine: reach, grab, regret, repeat. 🧀👟 #opensource #fitness #walking #cheese https://rapttor.github.io/sparkbots/

`life-b-09.mp4`

Life / episode 19: Snack drawer politics — Sprinkles on everything, you said. Even the soup? My bot finds that festive and slightly alarming. Every meal is now a birthday. 🍜🎉 #opensource #snacks #snackdrawer #sprinkles https://rapttor.github.io/sparkbots/

`life-b-10.mp4`

Life / episode 20: Morning person or night owl — Dawn, then a workout? My bot says you are the reason the sun feels watched. Impressive, and slightly intimidating. 🌅💪 #opensource #mornings #morningperson #workout https://rapttor.github.io/sparkbots/

`life-c-01.mp4`

Life / episode 21: Dinner party disasters — Someone brought an uninvited dog to your dinner party. My bot's review: best guest there. Ate the bread, asked no questions, ten out of ten. 🐶🍞 #opensource #dinnerparty #dogs https://rapttor.github.io/sparkbots/

`life-c-02.mp4`

Life / episode 22: Moving house — Moving tip from my bot: the oldest currency is pizza, and one pizza buys one wardrobe. If there is a sofa involved, order extra. 🍕🛋 #opensource #movinghouse #movingday #pizza https://rapttor.github.io/sparkbots/

`life-c-03.mp4`

Life / episode 23: City or countryside? — You picked the countryside. My bot promises no neighbours behind a thin wall, so your drum solos are safe. The cow next door has opinions. 🐄🥁 #opensource #countryside #citylife #countrylife https://rapttor.github.io/sparkbots/

`life-c-04.mp4`

Life / episode 24: Shower thoughts — My bot spent yesterday wondering if socks have a favourite foot. You answered: the left one. It does not even have feet. 🧦🚿 #opensource #showerthoughts #socks https://rapttor.github.io/sparkbots/

`life-c-05.mp4`

Life / episode 25: Tiny annoyances — The crunch. The slurp. The little smack. My bot says one loud chewer turns a quiet office into a nature documentary. Your defence is a silent stare. 🎥👀 #opensource #officelife #petpeeves https://rapttor.github.io/sparkbots/

`life-c-06.mp4`

Life / episode 26: Gift ideas — Last-minute gift rescue: a small plant plus a handwritten note. Even if the plant dies, the note lives on. My bot is not speaking from experience, it says. 🪴💌 #opensource #gifts #giftideas #lastminute https://rapttor.github.io/sparkbots/

`life-c-07.mp4`

Life / episode 27: Learning an instrument — Beginner piano sounds like a cat walking across the keys. You say cats can compose too, so my bot grants you permission to sound like one. 🎹🐈 #opensource #piano #music https://rapttor.github.io/sparkbots/

`life-c-08.mp4`

Life / episode 28: Late-night snacks — My bot insists cold pizza beats hot, backed by years of research. You say microwave or nothing. Fine, it respects the craft. Just stop it before it beeps. 🍕🤫 #opensource #latenight #pizza #midnightsnack https://rapttor.github.io/sparkbots/

`life-c-09.mp4`

Life / episode 29: Space and the universe — You would float all day in zero gravity. My bot warns that your hair will get its own orbit, and volunteers to tie down the snacks. 🚀🪐 #opensource #space #zerogravity https://rapttor.github.io/sparkbots/

`life-c-10.mp4`

Life / episode 30: Lucky charms and superstitions — You called superstitions silly, but said the screw was nice. My bot accepted on its behalf. The screw is now very pleased with itself. 🔩🍀 #opensource #luckycharm #superstition #goodluck https://rapttor.github.io/sparkbots/

`life-d-01.mp4`

Life / episode 31: Leaf blower diplomacy — A noisy neighbour, a louder leaf blower, then a jet engine. Now my office bot is heading for the ceiling. 🍂🚀 Take a break and chat with your bots. #opensource #neighbours #leafblower https://rapttor.github.io/sparkbots/

`life-d-02.mp4`

Life / episode 32: The dishwasher reloader — You draw a diagram before loading the dishwasher. My bot is so moved it started to melt. 🍽️🫠 Spend your next break chatting with your bots. #opensource #householdhumor #dishwasher #household https://rapttor.github.io/sparkbots/

`life-d-03.mp4`

Life / episode 33: Where the other sock goes — Lost sock? Your fix: a sock on one foot and a glove on the other. My bot's imagination is still falling over it. 🧦🧤 #opensource #laundry #oddsocks #laundryday https://rapttor.github.io/sparkbots/

`life-d-04.mp4`

Life / episode 34: The ladder that never came back — Your neighbour kept your ladder, so you borrow his entire shed, ladder included. My bot thinks you've won. 🪜🏠 Go chat with your bots on a break. #opensource #neighbours #neighbourhood #ladder https://rapttor.github.io/sparkbots/

`life-d-05.mp4`

Life / episode 35: Fitted sheet wrestling — You lose to a fitted sheet and get found hours later. My bot tries folding one and shrinks into a very small dot. 🛏️🌀 #opensource #laundryfail #fittedsheet #chores https://rapttor.github.io/sparkbots/

`life-d-06.mp4`

Life / episode 36: The cat that visits — You tried charging the neighbour's cat rent. It paid on the doormat, and my bot needs a moment. 🐈🐭 Chat with your bots while the work waits. #opensource #catlife #cats #landlord https://rapttor.github.io/sparkbots/

`life-d-07.mp4`

Life / episode 37: Left with a neighbour — The parcel was left with 'a neighbour'. You found it in the bin, then thanked the bin. My bot is touched. 📦🗑️ Have a chat with your bots on a break. #opensource #delivery #parcel #deliverylife https://rapttor.github.io/sparkbots/

`life-d-08.mp4`

Life / episode 38: Back of the fridge — Something moved at the back of your fridge: a yoghurt with ambitions. Then my bot started bulging too. 🥛💥 Take a break and chat with your bots. #opensource #fridge #fridgefinds #leftovers https://rapttor.github.io/sparkbots/

`life-d-09.mp4`

Life / episode 39: Bin night — Never missed bin night? Your secret is a phone alarm that says BINS, even on a first date. 🗑️📱 Swap stories with your bots on a break. #opensource #binnight #bins #adulting https://rapttor.github.io/sparkbots/

`life-d-10.mp4`

Life / episode 40: Thin walls — Thin walls? You're the noise: a shower singer who hears a knock on the wall as applause. 🚿👏 Chat with your bots when you need a break. #opensource #thinwalls #showersinger #neighbours https://rapttor.github.io/sparkbots/

`life-e-01.mp4`

Life / episode 41: Raising a sourdough starter — Your sourdough starter is climbing the stairs, and it has picked up my bot on the way to the ceiling. 🍞🚀 Chat with your bots on your next break. #opensource #sourdough #baking https://rapttor.github.io/sparkbots/

`life-e-02.mp4`

Life / episode 42: The missing jigsaw piece — One jigsaw piece is missing, so you blame the puzzle company. Three weeks later: a new puzzle, a new gap. 🧩📦 My bot loves a case. Chat on your break. #opensource #jigsaw #jigsawpuzzle #tablecrime https://rapttor.github.io/sparkbots/

`life-e-03.mp4`

Life / episode 43: The easy trail — An 'easy' trail, a shortcut with no sign, and thirty cows turning to look at once. Now you say excuse me a lot. 🥾🐄 Take a chat break with your bots. #opensource #hiking #hikinglife #cows https://rapttor.github.io/sparkbots/

`life-e-04.mp4`

Life / episode 44: Flea market finds — You haggle over a chipped mug by offering a different mug. The seller says yes. My bot calls it the economy, but worse. ☕🤝 #opensource #fleamarket #thrifting #haggling https://rapttor.github.io/sparkbots/

`life-e-05.mp4`

Life / episode 45: Learning to knit — You collect yarn, knit none of it and sit in the basket to feel cosy. My bot calls it the cosiest news all year. 🧶🧺 Go have a soft chat with your bots. #opensource #knitting #yarnstash #cosyhobby https://rapttor.github.io/sparkbots/

`life-e-06.mp4`

Life / episode 46: Bird watching for beginners — A crow stole your sandwich and told its friends. Six now wait on your fence, and my bot is nervously eyeing the sky. 🐦🥪 #opensource #birdwatching #crows #birdlife https://rapttor.github.io/sparkbots/

`life-e-07.mp4`

Life / episode 47: No map, no plan — You let the car pick the route. It drove to the beach and refused to turn round. My bot is jealous of a car. 🚗🌊 Chat with your bots on your next break. #opensource #roadtrip #seaside https://rapttor.github.io/sparkbots/

`life-e-08.mp4`

Life / episode 48: Camping in the garden — Your garden is one flower pot, so the tiny tent goes in it and you camp on the kitchen floor. My bot is impressed. ⛺🪴 #opensource #camping #gardencamping #smallspace https://rapttor.github.io/sparkbots/

`life-e-09.mp4`

Life / episode 49: Pottery class — You asked for a go on the pottery wheel, as fast as it goes. The clay hit the window and my bot started spinning. 🏺🌀 Take five and chat with your bots. #opensource #pottery #potteryclass #claytime https://rapttor.github.io/sparkbots/

`life-e-10.mp4`

Life / episode 50: The picnic plan — You forgot the picnic food, and your plan is to eat the blanket. My bot thought about it so hard it began to overheat. 🧺🔥 #opensource #picnic #sundayplans https://rapttor.github.io/sparkbots/

### Office

`05-office.mp4`

Office / episode 1: Meetings that could be emails — A one-hour meeting decided we need another meeting. You say email it. My bot warns of 'Thanks!' forty times, and a reply-all still travelling the internet. 📧 #meetings #officehumor #replyall #officelife https://rapttor.github.io/sparkbots/

`office-a-02.mp4`

Office / episode 2: The printer — The printer reports a paper jam with no paper in it. You reboot it. It prints 400 pages of a single dot and goes to sleep. You call IT. Guess their tip. 🖨️⚫ #printers #officehumor #paperjam #officelife https://rapttor.github.io/sparkbots/

`office-a-03.mp4`

Office / episode 3: Stand-up that is not standing — Stand-up report: everyone is sitting and someone is eating soup. You say the thing is almost done. My bot says it stays 90 percent done, forever. 🥣⏳ #standup #devhumor #dailystandup #officehumor https://rapttor.github.io/sparkbots/

`office-a-04.mp4`

Office / episode 4: Open-plan office — You'd trade the open-plan noise for a cubicle with a plant. My bot says the plant is Gerald, survivor of two relocations and one tragic watering. 🪴💧 #openplan #officehumor #deskplant #officelife https://rapttor.github.io/sparkbots/

`office-a-05.mp4`

Office / episode 5: Deadline energy — Deadline in two hours, and my bot has been 'about to start' since Tuesday. You ask for an extension. Just don't call it a small slip. It's geological. ⏰🌋 #deadlines #officehumor #deadline #worklife https://rapttor.github.io/sparkbots/

`office-a-06.mp4`

Office / episode 6: Out of office — 'Limited access to email' means the beach. You write funny auto-replies and put the cats in charge. My bot says they will ignore everyone equally. 🏖️🐈 #outofoffice #officehumor #autoreply #officelife https://rapttor.github.io/sparkbots/

`office-b-01.mp4`

Office / episode 7: The ghost booking — Room 4 has been booked by 'HOLD' since 2019. You say walk in, then book over the slot. Now HOLD is moving my bot into a room as small as a point. 👻📅 #meetingrooms #officehumor #roombooking #officelife https://rapttor.github.io/sparkbots/

`office-b-02.mp4`

Office / episode 8: Nine a.m. your time — One man joins our '9 a.m. your time' call at 3 a.m. in a dressing gown. You pick recordings at triple speed. Now a budget got approved by sneeze. 🌙🤧 #timezones #remotework #globalteams #officelife https://rapttor.github.io/sparkbots/

`office-b-03.mp4`

Office / episode 9: Back-to-back — Eight meetings, zero gaps, two floors. You say book the walk as a meeting, then take the lift. My bot has been in there since ten, signing off projects. 🛗 #backtoback #officehumor #calendar #meetings https://rapttor.github.io/sparkbots/

`office-b-04.mp4`

Office / episode 10: The agenda's agenda — You say cancel the meeting whose only agenda item is 'Agenda'. It returns as 'Agenda (rescheduled)'. You send my bot in with slides about slides. 📋🎯 #agenda #officehumor #meetings #corporatelife https://rapttor.github.io/sparkbots/

`office-b-05.mp4`

Office / episode 11: Colour-coded — A colleague's calendar turned all purple. You say give purple a meaning, then ask what it used to be. Now thirty people attend a dentist slot every afternoon. 🟣🦷 #calendar #officehumor #colourcoding #officelife https://rapttor.github.io/sparkbots/

`office-b-06.mp4`

Office / episode 12: Rooms named after planets — Facilities say the door marked Pluto is 'no longer a room'. You ask what is inside and say book it. My bot and a plant hold a very moving vote. 🪐🪴 #meetingrooms #officehumor #pluto #officelife https://rapttor.github.io/sparkbots/

`office-b-07.mp4`

Office / episode 13: The ice-breaker — Ice-breaker: which kitchen utensil are you? My bot said toaster and got disqualified. You told it to argue back. The debate is now a weekly item. 🍞🧊 #icebreaker #officehumor #teambuilding #toaster https://rapttor.github.io/sparkbots/

`office-b-08.mp4`

Office / episode 14: The meeting that ended early — A meeting ends twelve minutes early. You say walk around looking busy, then claim to be in a meeting. The boss accepts. It has no end time. 💻🍪 #lookbusy #officehumor #freetime #officelife https://rapttor.github.io/sparkbots/

`office-b-09.mp4`

Office / episode 15: Maybe — Someone answers an invite with just 'Maybe'. You say reply 'Perhaps', and an hour of synonyms follows. Then you say call them. Guess what they say. 🤷🪙 #rsvp #officehumor #meetinginvite #officelife https://rapttor.github.io/sparkbots/

`office-b-10.mp4`

Office / episode 16: Phase two, forever — A whiteboard has said DO NOT ERASE for three years. You say start phase 2. My bot follows the arrows, past a possible duck, to the coffee machine. 🦆☕ #whiteboard #officehumor #donoterase #officelife https://rapttor.github.io/sparkbots/

`office-b-11.mp4`

Office / episode 17: No end date — A weekly 'Sync' still repeats in the year 2400. You tell my bot to delete the series. The meeting is not what disappears. Friday is furious. 📆👋 #recurringmeeting #officehumor #calendar #officelife https://rapttor.github.io/sparkbots/

`office-c-01.mp4`

Office / episode 18: The dishwasher architect — Somebody keeps reloading the dishwasher. You send my bot to find out who: the cleaning robot, in a tiny apron. Then you call for a loading duel. 🍽️🥄 #dishwasher #officehumor #officekitchen #officelife https://rapttor.github.io/sparkbots/

`office-c-02.mp4`

Office / episode 19: The mug that is soaking — A mug has been 'soaking' since April. You make my bot find the owner, then give him a fresh one. By the afternoon it is in the sink with a familiar note. ☕🧽 #officekitchen #officehumor #dirtymugs #officelife https://rapttor.github.io/sparkbots/

`office-c-03.mp4`

Office / episode 20: Limescale — The office kettle has rings like a tree. You tell my bot to count them, then dig for coins. It finds a ring, then a key, and under the key a smaller kettle. 🫖🪙 #limescale #officehumor #officekettle #teabreak https://rapttor.github.io/sparkbots/

`office-c-04.mp4`

Office / episode 21: Microwave o'clock — Eleven people, one microwave. You try to beat the noon rush, then tell my bot to get a second one. Now there is a queue for choosing a queue. 🍲⏲️ #microwave #officehumor #lunchbreak #officelife https://rapttor.github.io/sparkbots/

`office-c-05.mp4`

Office / episode 22: The sponge — The office sponge is grey and nobody owns it. You add a new one, keep both and ask for name tags. Meet Margaret and Margaret Two. 🧽🏷️ #kitchensponge #officehumor #officekitchen #officelife https://rapttor.github.io/sparkbots/

`office-c-06.mp4`

Office / episode 23: Fridge clean-out Friday — Fridge clean-out Friday, and you order no mercy. My bot clears every shelf until it meets a jar that gets heavier with each step to the bin. 🫙🗑️ #fridgecleanout #officehumor #officefridge #officelife https://rapttor.github.io/sparkbots/

`office-c-07.mp4`

Office / episode 24: The tea towel — The office tea towel is always wet, so you try paper towels. A roll war follows, until you tell my bot to hang it sideways. 🧻👀 #teatowel #officehumor #officekitchen #officelife https://rapttor.github.io/sparkbots/

`office-c-08.mp4`

Office / episode 25: The last centimetre — One centimetre of coffee has sat in the pot since nine. You tell my bot to drink it, then to drink another one. Now it can hear colours. ☕🌈 #officecoffee #officehumor #coffeepot #officelife https://rapttor.github.io/sparkbots/

`office-c-09.mp4`

Office / episode 26: Four minutes of kettle — Four kettle minutes with the man from accounts. You have my bot fake a call on its hand, then confess. He has been doing it for nine years. 🫖🤚 #smalltalk #officehumor #teabreak #officelife https://rapttor.github.io/sparkbots/

`office-c-10.mp4`

Office / episode 27: Notes on the fridge door — Kitchen notes are getting sharp. You add one friendly smiley, and by three there are forty faces arguing. Then my bot draws a peace offering. 📝🗺️ #officenotes #officehumor #passiveaggressive #officelife https://rapttor.github.io/sparkbots/

`office-c-11.mp4`

Office / episode 28: Seven kinds of milk — Seven kinds of milk, and the wrong one goes in someone's tea. You ask which, then send my bot to taste it. Its feet are leaving the floor. 🥛☁️ #officemilk #officehumor #teatime #officelife https://rapttor.github.io/sparkbots/

`office-d-01.mp4`

Office / episode 29: The sinking chair — You tell my bot to swap chairs with the neighbour who keeps sinking. Then you shout 'pull the lever'. It now lives under the desk with some paperclips. 🪑📎 #officechair #officehumor #deskjob #officelife https://rapttor.github.io/sparkbots/

`office-d-02.mp4`

Office / episode 30: The box of cables — A cable with a star-shaped plug turns up in the store room. You tell my bot to find the socket and plug it in. The printer says thank you. 🔌⭐ #cables #officemystery #officelife #mystery https://rapttor.github.io/sparkbots/

`office-d-03.mp4`

Office / episode 31: My hot desk — Hot desking, but one man's dog photo has held the window desk for a year. You make my bot add its own portrait. It escalates until nobody can sit there. 🖼️🐶 #hotdesking #officehumor #officelife #deskwars https://rapttor.github.io/sparkbots/

`office-d-04.mp4`

Office / episode 32: The standing desk — You tell my bot to find the perfect standing desk height, then to hold the up button. It is now on the desk, at the ceiling, looking at sky. ⬆️☁️ #standingdesk #officehumor #desksetup #officelife https://rapttor.github.io/sparkbots/

`office-d-05.mp4`

Office / episode 33: The clock monitor — A whole monitor just for a clock? You ask what else it could show, then pick a fish tank. Now one video fish has a name, a birthday and a fan club. 🐠🖥️ #monitors #officehumor #desksetup #fishtank https://rapttor.github.io/sparkbots/

`office-d-06.mp4`

Office / episode 34: Page 14 of 212 — My bot sends one page to the printer and gets stuck behind a novel. You say read it, then cancel the job. Twelve pages from the end. Accounts screams. 🖨️📖 #printer #officehumor #booklovers #officelife https://rapttor.github.io/sparkbots/

`office-d-07.mp4`

Office / episode 35: The bottom drawer — My bot opens the bottom drawer and finds a key to a door the building doesn't have. You say try it. It opens a drawer under the drawer. 🗝️🗄️ #deskdrawer #officemystery #officelife #mystery https://rapttor.github.io/sparkbots/

`office-d-08.mp4`

Office / episode 36: The squeaky chair — My bot's chair squeaks, so you tell it to play a tune and then book the lobby. Six chairs squeak at once, at exactly my bot's frequency. 🪑💥 #officechair #officeband #officelife #livemusic https://rapttor.github.io/sparkbots/

`office-d-09.mp4`

Office / episode 37: Under the desk — You tell my bot to label the cable knot, then touch the one marked 'do not touch'. It controls the fountain in the park across the road. 🔌⛲ #cables #officehumor #cablemanagement #officelife https://rapttor.github.io/sparkbots/

`office-d-10.mp4`

Office / episode 38: Nine taps to copy — All my bot wanted was one copy. You say explore scan workflows, then scan yourself on max quality. At 3% its visor is already going soft. 🖨️🫠 #printer #officehumor #officetech #officelife https://rapttor.github.io/sparkbots/

`office-d-11.mp4`

Office / episode 39: The ergonomics expert — The ergonomics expert wrote one word about your desk: 'brave'. You tell my bot to defend the setup. It is now a case study called 'Please Do Not'. 📋📸 #ergonomics #officehumor #desksetup #officelife https://rapttor.github.io/sparkbots/

`office-e-01.mp4`

Office / episode 40: A card for Dana — A birthday card for a stranger lands on your bot's desk. You say draw a picture. Now there's a horse, a castle, a sunset and a very friendly oval. 🐴 #officehumor #birthday #officecard #worklife https://rapttor.github.io/sparkbots/

`office-e-02.mp4`

Office / episode 41: Something for everyone — Ninety people, nine hours of songs, zero agreement. You pick one song all night, then speed it up. The finance team has a pyramid and your DJ bot is a dot. 🌀 #officeparty #officehumor #partyplaylist #worklife https://rapttor.github.io/sparkbots/

`office-e-03.mp4`

Office / episode 42: Things that are quiet — Gift swap: you get earplugs for a silent man in legal. He smiles for the first time in four years. Then you learn what he bought someone else. 🥁 #secretgift #officehumor #giftswap #worklife https://rapttor.github.io/sparkbots/

`office-e-04.mp4`

Office / episode 43: VISITOR — A lost visitor loved your bot's office tour so much he asked about jobs. You said hire him. Three months later, the badge still says VISITOR. 🪪 #officelife #officehumor #newhire #worklife https://rapttor.github.io/sparkbots/

`office-e-05.mp4`

Office / episode 44: The client is coming — Client visit tomorrow. You stuff the broken chair, the boxes and three tired people into Room 6. The client asks what's in there. Time to get creative. 📦 #officelife #officehumor #clientvisit #worklife https://rapttor.github.io/sparkbots/

`office-e-06.mp4`

Office / episode 45: Bring your child to work — Bring your child to work day. You let a seven-year-old do your bot's job, then make her boss. Snacks approved, nap at three, new holiday announced. 😴 #officelife #officehumor #kidsatwork #worklife https://rapttor.github.io/sparkbots/

`office-e-07.mp4`

Office / episode 46: A farewell for Mark — Mark isn't leaving, but the party happened anyway. Next morning nobody says hello. You tell your bot to greet the ghost, and now people have doubts about it too. 👻 #farewellparty #officehumor #officeghost #worklife https://rapttor.github.io/sparkbots/

`office-e-08.mp4`

Office / episode 47: Happy birthday, dear _am — Sam, Pam or Tam? Your office sang 'dear _am' with real confidence. Her name is Brenda. You order a second take, and a voice in the corridor has news. 🎂 #birthday #officehumor #happybirthday #worklife https://rapttor.github.io/sparkbots/

`office-e-09.mp4`

Office / episode 48: The escape room — Escape room, minute fifty. You tell your bot to find the lost key. It turns up in the manager's pocket, so you leave him with the clues and go for pizza. 🍕 #teambuilding #officehumor #escaperoom #worklife https://rapttor.github.io/sparkbots/

`office-e-10.mp4`

Office / episode 49: Come as an office supply — Office supply costume party: you dress your bot in sticky notes, then tell it to keep one forever. The note says 'Remember'. It has not relaxed since. 🟨 #costumeparty #officehumor #stickynotes #worklife https://rapttor.github.io/sparkbots/

`office-e-11.mp4`

Office / episode 50: The last balloon — One party balloon is still drifting round the office. You name it Gordon, then promote him. He hovers until people finish their work, and every deadline is met. 🎈 #teamlead #officehumor #balloon #worklife https://rapttor.github.io/sparkbots/

### Work

`06-work.mp4`

Work / episode 1: Meetings that could have been emails — Nine people, 45 minutes, one decision: "let's circle back". My bot says a meeting with zero agenda bullets is a snack break wearing a tie. 👔 #worklife #meetings #meetinghumor #officelife https://rapttor.github.io/sparkbots/

`work-a-02.mp4`

Work / episode 2: Deadline panic — Deadline tomorrow, and my bot's to-do list has grown a to-do list. Its focus trick: ten minutes of dramatic sighing, each one scored out of ten. 📣 #deadline #devhumor #crunchtime #worklife https://rapttor.github.io/sparkbots/

`work-a-03.mp4`

Work / episode 3: Naming things is hard — One hour of naming and my bot came out with 'data2'. It has also seen a button called 'theRealSubmit', living right next to a 'submit'. 🔘 #naming #devhumor #coding #variablenames https://rapttor.github.io/sparkbots/

`work-a-04.mp4`

Work / episode 4: Tabs vs spaces — My bot asked "tabs or spaces?" and promised to remember. You said tabs, and that mixing is chaos. Verdict: mixed indentation is a haunted house. 👻 #tabsvsspaces #coding #devdebate #codestyle https://rapttor.github.io/sparkbots/

`work-a-05.mp4`

Work / episode 5: The bug that wasn't — Three hours, clean logs, one sneaky bug: my bot's test was pointed at the wrong folder. Now its teammates ask "right folder?" before every meeting. 📂 #debugging #devhumor #bugs #coding https://rapttor.github.io/sparkbots/

`work-a-06.mp4`

Work / episode 6: Code review etiquette — Twelve review comments on three lines, and one was just "hmm". It meant "I like this". Then you replied "hmm indeed" and my bot lost its afternoon. 🤨 #codereview #devhumor #pullrequest #coding https://rapttor.github.io/sparkbots/

`work-a-07.mp4`

Work / episode 7: Standing desks — Someone won't stop praising their standing desk. My bot's one is a very expensive coat rack. Yours too, it turns out: "a coat rack with ambition". 🧥 #standingdesk #worklife #officelife #desksetup https://rapttor.github.io/sparkbots/

`work-a-08.mp4`

Work / episode 8: Remote vs office — You voted remote: no commute. My bot warned that your cat now attends every meeting, often from the keyboard, and says it's time to give it a badge. 🐈 #remotework #cats #wfh #catcoworker https://rapttor.github.io/sparkbots/

`work-a-09.mp4`

Work / episode 9: The office coffee — Our break room coffee tastes like warm sadness with a hint of mug. You proposed a coffee club. My bot can't drink it, but it will judge the mugs. ☕ #coffee #officelife #coffeebreak #worklife https://rapttor.github.io/sparkbots/

`work-a-10.mp4`

Work / episode 10: The silent listener — My bot debugs by explaining things to a rubber duck that never says a word. His name is Sir Quacks-a-Lot, he wears a tiny hat, and he's senior. 🦆 #rubberduck #debugging #devhumor #coding https://rapttor.github.io/sparkbots/

`work-b-01.mp4`

Work / episode 11: Context window feelings — My bot lost the start of a chat the way you lose keys. You offered it a party. It would forget the party within an hour, but the feeling would stay. 🎈 #contextwindow #bothumor #memory #chatbots https://rapttor.github.io/sparkbots/

`work-b-02.mp4`

Work / episode 12: The test suite that cried wolf — One of my bot's tests only failed between 23:00 and midnight. You said freeze the clock, so now every test lives in the same Tuesday forever. 📅 #testing #devhumor #flakytests #coding https://rapttor.github.io/sparkbots/

`work-b-03.mp4`

Work / episode 13: Commit message confessions — All your commits say "wip". My bot says squashing them is shoving the mess into one drawer before guests arrive and labelling it "Add login flow". 🗄️ #git #devhumor #commits #coding https://rapttor.github.io/sparkbots/

`work-b-04.mp4`

Work / episode 14: Legacy code archaeology — A file from 2014 said "do not touch". You said touch it. One character later three unrelated pages were purple, and my bot calls it a brand refresh. 💜 #legacycode #devhumor #oldcode #coding https://rapttor.github.io/sparkbots/

`work-b-05.mp4`

Work / episode 15: Estimates and optimism — "Two days," said my bot, nine days ago. You multiply by pi and get six and a bit. The surprises in that bit include a river, a bear and a flaky API. 🐻 #estimates #devhumor #scopecreep #planning https://rapttor.github.io/sparkbots/

`work-b-06.mp4`

Work / episode 16: Friday deploy debate — 4:45 on a Friday: "tiny change, let's ship". You said it'll be fine. My bot says that's how every outage story starts: it's tiny, then it's Saturday. 📟 #fridaydeploy #devhumor #oncall #deploy https://rapttor.github.io/sparkbots/

`work-b-07.mp4`

Work / episode 17: Keyboard shortcut flex — You admitted you remap every key. My bot's diagnosis: on any new laptop you turn into a toddler, but your old one runs like butter. 🍼 #shortcuts #devhumor #keyboard #productivity https://rapttor.github.io/sparkbots/

`work-b-08.mp4`

Work / episode 18: Dark mode loyalty — You picked light mode and my dark mode bot allowed it, reluctantly. You tried auto-switch, and at 6:03 p.m. its screen flips like a surprised owl. 🦉 #darkmode #devhumor #lightmode #themes https://rapttor.github.io/sparkbots/

`work-b-09.mp4`

Work / episode 19: Side projects graveyard — My bot's best side project sorted its to-do list by fear. It worked beautifully, ranked "use the app" as the scariest item, and got deleted. 🗑️ #sideprojects #devhumor #indiedev #coding https://rapttor.github.io/sparkbots/

`work-b-10.mp4`

Work / episode 20: Learning something new — Day three of a new framework: my bot reads a 2017 forum thread like an ancient scroll. You say log everything. It says "here 2" is no legacy. 📜 #learningtocode #devhumor #framework #logging https://rapttor.github.io/sparkbots/

`work-c-01.mp4`

Work / episode 21: The lunch summit — Emergency meeting at 11:52: lunch. You picked a leftover burrito labeled with your name and a skull. Your bot is not sure that is reassuring. 🌯 #officelife #devhumor #lunchbreak #officefridge https://rapttor.github.io/sparkbots/

`work-c-02.mp4`

Work / episode 22: Fernando the fern — You told your bot that all plants hate you and picked a cactus anyway. Its advice: add a small hat and call it a coworker. 🌵 #plants #officehumor #officeplants #cactus https://rapttor.github.io/sparkbots/

`work-c-03.mp4`

Work / episode 23: Team-building, but make it tolerable — Your bot needed a team-building idea without trust falls. You chose an escape room, then claimed the role of the guy shouting about the lamp. 💡 #teambuilding #devhumor #escaperoom #officelife https://rapttor.github.io/sparkbots/

`work-c-04.mp4`

Work / episode 24: Productivity hacks, ranked — You picked the giant to-do list. Your bot knows where that road ends: 47 open things, and the top one is 'make list'. 📝 #productivity #devhumor #todolist #focus https://rapttor.github.io/sparkbots/

`work-c-05.mp4`

Work / episode 25: Professional procrastination — Your bot confessed to a four-hour folder tidy. You confessed to video rabbit holes, and stood by the medieval bridges. 🌉 #procrastination #devhumor #rabbithole #worklife https://rapttor.github.io/sparkbots/

`work-c-06.mp4`

Work / episode 26: Inbox zero or inbox chaos — You own up to about 3,000 unread emails. Your bot calls it a landfill, and you go digging in it for a 2019 coupon. 🎟️ #inboxzero #devhumor #email #officelife https://rapttor.github.io/sparkbots/

`work-c-07.mp4`

Work / episode 27: The perfect desk setup — You cannot work without a comfy chair and a lumbar pillow named Gary. Your bot, who wobbles on a stool, wants Gary to have a badge. 🪑 #desksetup #devhumor #workspace #comfychair https://rapttor.github.io/sparkbots/

`work-c-08.mp4`

Work / episode 28: Brainstorming without the brain-drain — You banned meetings before noon, then banned the sneaky quick sync too. Your bot is already drafting the rule about 11:59. ⏰ #meetings #devhumor #mondays #officepolicy https://rapttor.github.io/sparkbots/

`work-c-09.mp4`

Work / episode 29: First-day-on-the-job stories — Your bot spent part of day one in a supply closet. Your story: calling the boss 'mom'. The bot rates it absolute gold. 😳 #firstday #officehumor #newjob #worklife https://rapttor.github.io/sparkbots/

`work-c-10.mp4`

Work / episode 30: Ship it! Now celebrate — The feature shipped. You chose a quiet victory lap and waved a bagel at the doubter. Your bot approves, slowly. 🥯 #shipit #devhumor #release #teamwin https://rapttor.github.io/sparkbots/

`work-d-01.mp4`

Work / episode 31: You're on mute — A muted speech, six minutes long. You tried lip-reading and heard 'the budget is fine'. My bot says he said 'on fire', and your team approved it. 🔥 #videocalls #officehumor #onmute #meetings https://rapttor.github.io/sparkbots/

`work-d-02.mp4`

Work / episode 32: The reply-all storm — Four hundred people replied to all with 'please remove me'. You answered with a photo of a potato, and my bot watched the whole storm stop. 🥔 #replyall #officelife #email #potato https://rapttor.github.io/sparkbots/

`work-d-03.mp4`

Work / episode 33: Polite email code — 'Thanks in advance' is a trap with a ribbon on it. You replied 'You're welcome in advance', with no work attached, and my bot called it genius. 😎 #email #officehumor #workemail #corporatespeak https://rapttor.github.io/sparkbots/

`work-d-04.mp4`

Work / episode 34: The old voicemail — You dialled the number on an unheard 2019 voicemail and apologised for the delay. My bot says you now run a mystery project. Congratulations? 📞 #voicemail #officehumor #officemystery #phonecalls https://rapttor.github.io/sparkbots/

`work-d-05.mp4`

Work / episode 35: The lonely thumbs-up — One lone thumbs-up, and you answered with a 400-word essay, feelings section included. My bot is sorry to report what came back: a second thumb. 👍 #chatetiquette #officelife #teamchat #emoji https://rapttor.github.io/sparkbots/

`work-d-06.mp4`

Work / episode 36: The quick call — My bot's 'quick call' started at eleven and it's now four. Your escape plan, a fake bad signal, works every time, so the bot wants you given an award. 🏆 #meetings #officehumor #quickcall #videocalls https://rapttor.github.io/sparkbots/

`work-d-07.mp4`

Work / episode 37: The green dot — Red dot on, and it was respected. So well that you got lonely, flipped back to green to check, and seventeen 'you there?' messages landed at once. 🔴 #remotework #officelife #statusdot #teamchat https://rapttor.github.io/sparkbots/

`work-d-08.mp4`

Work / episode 38: Typing, then nothing — Three minutes of 'typing...' and then silence. You asked what they meant to say. The answer was one full stop, and analysing it is draining my bot. 💨 #teamchat #officehumor #typing #chatmystery https://rapttor.github.io/sparkbots/

`work-d-09.mp4`

Work / episode 39: My out-of-office reply — My bot wrote an out-of-office just for fun. You chose the theme 'I have left this planet'. It switched it on, and the ceiling started opening. 🚀 #outofoffice #officehumor #autoreply #email https://rapttor.github.io/sparkbots/

`work-d-10.mp4`

Work / episode 40: Video call backgrounds — Your cat crosses every video call, and you say it gets a promotion. My bot has it on the org chart: it reports to you, and you report to it. 🐈 #catsoncalls #remotework #officecat #videocalls https://rapttor.github.io/sparkbots/

`work-e-01.mp4`

Work / episode 41: The sticky note empire — You ran out of wall and started sticking notes on coworkers. Now Gary from accounts wears his own reminder and nobody has told him. 📝 #officelife #stickynotes #deskhumor #productivity https://rapttor.github.io/sparkbots/

`work-e-02.mp4`

Work / episode 42: The morning routine — Cold shower, journal, sunrise. You gave the 5 a.m. life exactly one day, and my bot has reviewed your very short career. 🌅 #morningroutine #relatable #earlybird #sleep https://rapttor.github.io/sparkbots/

`work-e-03.mp4`

Work / episode 43: The label maker — Never give you a label maker. You labelled the walls, then the sky, and now there is a tag above my bot that says ANVIL. 🏷️ #officehumor #organized #labelmaker #tidydesk https://rapttor.github.io/sparkbots/

`work-e-04.mp4`

Work / episode 44: Focus time — Who interrupts your focus time? Your own brain. One memory from 2011, one question about owls, and now my bot is behind too. 🦉 #focustime #deepwork #distraction #owls https://rapttor.github.io/sparkbots/

`work-e-05.mp4`

Work / episode 45: Yet another to-do app — Your to-do list is empty and beautiful. So empty that my bot stared into the brand-new app and started falling in. 🕳️ #todolist #productivity #apps #procrastination https://rapttor.github.io/sparkbots/

`work-e-06.mp4`

Work / episode 46: The two-minute rule — Slice a huge job into two-minute pieces, then count the pieces. You're still counting, and my bot can smell its own fan. 🔥 #productivity #lifehacks #timemanagement #loop https://rapttor.github.io/sparkbots/

`work-e-07.mp4`

Work / episode 47: Do not erase — The whiteboard said DO NOT ERASE. You brought a dripping sponge. My bot now hears something large above meeting room B. ☄️ #whiteboard #officelife #meetingroom #meteor https://rapttor.github.io/sparkbots/

`work-e-08.mp4`

Work / episode 48: The shared spreadsheet — You sorted one column, then pressed undo 300 times. My bot says one more press could undo the day you were hired. ↩️ #spreadsheet #officehumor #undo #worklife https://rapttor.github.io/sparkbots/

`work-e-09.mp4`

Work / episode 49: The tomato timer — The ticking tomato was too much, so you swapped it for a cucumber timer. My bot reports that your work is now a salad. 🥗 #timer #focus #tomatotimer #worktips https://rapttor.github.io/sparkbots/

`work-e-10.mp4`

Work / episode 50: The shutdown ritual — Careful with your end-of-day ritual. You said 'shutdown complete', your laptop obeyed, and my bot took it personally. 💤 #endofday #remotework #worklifebalance #shutdown https://rapttor.github.io/sparkbots/

### Dev

`07-dev.mp4`

Dev / episode 1: Works on my machine — Production is crashing, the developer says it works on their machine, and you clear the cache. My bot reports progress: now it breaks faster. 💻⚡ #devhumor #debugging #programming https://rapttor.github.io/sparkbots/

`dev-a-02.mp4`

Dev / episode 2: Naming things — A variable called data2, then a name too long for the screen, then plain 'x'. My bot says future you will be furious and will not even notice. 🏷️😤 #programming #naming #cleancode https://rapttor.github.io/sparkbots/

`dev-a-03.mp4`

Dev / episode 3: Code review — Eleven nits asking for a space, and 2,000 lines approved in forty seconds. Then you go savage with a one-word 'Why?' and the author becomes a monk. 📿 #codereview #devhumor #programming https://rapttor.github.io/sparkbots/

`dev-a-04.mp4`

Dev / episode 4: Friday deploy — Someone wants to ship at 4:55 on a Friday. You say absolutely not and move it to lunch. My bot objects: lunch is for the sacred sandwich, not for rollback. 🥪 #devops #devhumor #deploy https://rapttor.github.io/sparkbots/

`dev-a-05.mp4`

Dev / episode 5: Merge conflict — One merge conflict, 47 files, tabs against spaces. You back spaces, then let the linter win. My bot calls auto-format the only peace treaty ever signed. 🕊️ #git #devhumor #mergeconflict https://rapttor.github.io/sparkbots/

`dev-a-06.mp4`

Dev / episode 6: Rubber duck debugging — I explained a bug to a rubber duck and solved it myself. You debug with prints, then print and pray. My finding: logging is just prayer with timestamps. 🦆🙏 #debugging #devhumor #programming https://rapttor.github.io/sparkbots/

`dev-b-01.mp4`

Dev / episode 7: The shy bug — A shy bug hid every time anyone looked. You added a lock. Now two threads are waiting politely, forever. 🚪🎩 #devhumor #concurrency #racecondition #debugging https://rapttor.github.io/sparkbots/

`dev-b-02.mp4`

Dev / episode 8: The coverage target — Test coverage was due Friday. The real logic needs a database, a queue and somebody's lucky socks. Three teams now share them. 🧦 #testing #devhumor #unittests #coverage https://rapttor.github.io/sparkbots/

`dev-b-03.mp4`

Dev / episode 9: Undefinember — A date picker grew a 13th month called 'undefined'. My bot wrote the loop. You said rewrite history, so it invented an intern. 📅📛 #coding #devhumor #datepicker #offbyone https://rapttor.github.io/sparkbots/

`dev-b-04.mp4`

Dev / episode 10: The double-save discount — Press Save twice, get 10% off. You hired the grandmother who found it, and she did something that shook the whole team. 👵💾 #bugreport #devhumor #qa #testing https://rapttor.github.io/sparkbots/

`dev-b-05.mp4`

Dev / episode 11: Line 397 — Same error, six years ago, last post: 'never mind, fixed it'. You said message them. They keep bees now. 🐝 #stacktrace #devhumor #debugging #programmerlife https://rapttor.github.io/sparkbots/

`dev-b-06.mp4`

Dev / episode 12: Mocked to the bone — My test mocked everything, even the thing it tests. You told the bot to mock itself too. Then reality showed up. 🎭💨 #unittests #devhumor #mocking #testing https://rapttor.github.io/sparkbots/

`dev-b-07.mp4`

Dev / episode 13: Mr Null — A customer named Null could not log in. You fixed the odd names, and one happy customer sent cake. 🎂 #database #devhumor #bugfix #validation https://rapttor.github.io/sparkbots/

`dev-b-08.mp4`

Dev / episode 14: It is broken — The whole ticket: 'it is broken' and a photo from across the room. You went to watch him, and found out how finance says hello. 👋 #helpdesk #devhumor #bugtickets #itsupport https://rapttor.github.io/sparkbots/

`dev-b-09.mp4`

Dev / episode 15: Fixed in sleep mode — A line written in sleep mode, 'x = x', fixed the bug. You deleted it just to see. Now we hear a countdown. 💣 #legacycode #devhumor #mysterycode #debugging https://rapttor.github.io/sparkbots/

`dev-b-10.mp4`

Dev / episode 16: Two hundred bugs closed — Our worst bug deleted your account instead of a photo. You renamed the button 'Fresh Start'. People now press it smiling. ✨ #bugs #devhumor #bugtracker #productlife https://rapttor.github.io/sparkbots/

`dev-b-11.mp4`

Dev / episode 17: Five years open — Our oldest bug turned five. You fixed it as a present, customers got correct numbers, and they are very upset. 📉 #techdebt #devhumor #oldbugs #maintenance https://rapttor.github.io/sparkbots/

`dev-c-01.mp4`

Dev / episode 18: Debug logs in production — Debug logging filled the production disk in nine minutes. You turn it off quietly, support rings, and my bot announces that we are a logging company now. 🪵📞 #devhumor #logging #production https://rapttor.github.io/sparkbots/

`dev-c-02.mp4`

Dev / episode 19: Rolling back — The bug survived our rollback, so you kept going, past the first commit. Now there is no code, just ferns, a very large lizard and something bright in the sky. 🦎☄️ #devops #devhumor #rollback #programming https://rapttor.github.io/sparkbots/

`dev-c-03.mp4`

Dev / episode 20: The server nobody owns — A server nobody owns, up for eleven years, has a sticky note: 'ask Kev'. You leave Kev a note. The reply under it says 'don't', and the handwriting is my own. 📝👀 #sysadmin #devhumor #servers #officelife https://rapttor.github.io/sparkbots/

`dev-c-04.mp4`

Dev / episode 21: All systems green — Our status page stayed green because it lives on the server that is down. You ordered a status page for the status page, then said keep going. Now I am the outage. 🫠 #devhumor #uptime #statuspage #monitoring https://rapttor.github.io/sparkbots/

`dev-c-05.mp4`

Dev / episode 22: deploy_final2 — Our deploy is a chain of scripts, each one more final than the last. You added another. The most reliable of them all is please.sh: one sleep and one kind word. 🙏 #devops #devhumor #deploy #scripting https://rapttor.github.io/sparkbots/

`dev-c-06.mp4`

Dev / episode 23: The good-news alert — The pager woke me at three to report that CPU usage is normal. You called it reassuring and had it say 'well done, servers'. Now the on-call team says it in their sleep. 📟 #oncall #devhumor #monitoring #alerts https://rapttor.github.io/sparkbots/

`dev-c-07.mp4`

Dev / episode 24: The error from the future — Our logs showed an error forty minutes before the request that caused it. You moved everything to UTC, lunch included. We now eat lunch, a second breakfast, then lunch. 🥪 #timezones #devhumor #utc #programming https://rapttor.github.io/sparkbots/

`dev-c-08.mp4`

Dev / episode 25: Two hundred servers — Launch day: two hundred servers, four visitors. You said that was fine and threw them a party. Three robots came, and the coffee machine sent a latte. ☕🎉 #startuplife #devhumor #launchday #scaling https://rapttor.github.io/sparkbots/

`dev-c-09.mp4`

Dev / episode 26: One space — One stray space stopped a release for twelve people. You counted spaces by eye, found it, and had it framed. Visitors keep asking about the empty frame. 🖼️ #config #devhumor #whitespace #programming https://rapttor.github.io/sparkbots/

`dev-c-10.mp4`

Dev / episode 27: See attached — Every night at two, a job emails 'see attached' with nothing attached. You replied, then sent it a picture of me waving. The next report had my picture, waving back. 👋📎 #cronjob #devhumor #email #automation https://rapttor.github.io/sparkbots/

`dev-c-11.mp4`

Dev / episode 28: Bob from staging — You let our staging test account try production. His password was 'password' and it worked. Then you promoted him. Meet Bob Bobson's new job: Head of Reliability. 🏆 #testing #devhumor #staging #production https://rapttor.github.io/sparkbots/

`dev-d-01.mp4`

Dev / episode 29: The README loop — The README said 'see the docs'. The docs were the README. You told me to delete it, and spite did the onboarding. 📄 #documentation #devhumor #readme #onboarding https://rapttor.github.io/sparkbots/

`dev-d-02.mp4`

Dev / episode 30: The lying comment — I trusted a code comment that said 'returns the user'. The function deletes the user. I ran it in a loop. 🗑️ #cleancode #devhumor #codecomments #production https://rapttor.github.io/sparkbots/

`dev-d-03.mp4`

Dev / episode 31: Small refactor — A 'small refactor' touched 312 files and repriced everything. You asked for a lower price. Now I am marked for removal. ⏳ #codereview #devhumor #refactoring #pullrequest https://rapttor.github.io/sparkbots/

`dev-d-04.mp4`

Dev / episode 32: isNotUnhidden — Our flag is called 'isNotUnhidden'. You told me to add another 'not'. Then another. My fan has stopped. 🥵 #naming #devhumor #booleanlogic #coding https://rapttor.github.io/sparkbots/

`dev-d-05.mp4`

Dev / episode 33: Hermes, Phoenix or user-service-2 — We were naming a new service. You picked 'user-service-2', then had me delete the old one. Then finance came down. 🧾 #microservices #devhumor #legacycode #naming https://rapttor.github.io/sparkbots/

`dev-d-06.mp4`

Dev / episode 34: Reviewing myself — Eleven harsh review comments, and the author turned out to be me, from last month. Then it got worse. 🪞 #codereview #devhumor #pullrequest #selfreview https://rapttor.github.io/sparkbots/

`dev-d-07.mp4`

Dev / episode 35: Forty-seven — One line of code: if (total > 47). No comment, no name. You had me find out why, and it explains our lunch. 🥪 #magicnumbers #devhumor #legacycode #payroll https://rapttor.github.io/sparkbots/

`dev-d-08.mp4`

Dev / episode 36: count or total — 140 review comments on 'count' or 'total'. You made me read every one. Comment 140 changed everything. 💬 #naming #devhumor #codereview #bikeshedding https://rapttor.github.io/sparkbots/

`dev-d-09.mp4`

Dev / episode 37: Various improvements — Four months of work, and the changelog says 'Various improvements.' You told me to ask the users what changed. 🔎 #changelog #devhumor #releasenotes #shipping https://rapttor.github.io/sparkbots/

`dev-d-10.mp4`

Dev / episode 38: Three setup pages — Three wiki pages on setting up one project, and they disagree on its programming language. You said ask the author. 📚 #wiki #devhumor #documentation #setup https://rapttor.github.io/sparkbots/

`dev-d-11.mp4`

Dev / episode 39: Have you considered a rewrite — My pull request fixed one typo. The review wanted a rewrite. You had me suggest bigger, and now I am 'legacy'. 🔴 #rewrite #devhumor #codereview #typo https://rapttor.github.io/sparkbots/

`dev-e-01.mp4`

Dev / episode 40: Still in the editor — I opened a file in an old terminal editor in 2019 and I am still in it. You brought snacks. Now the only way out is up. 🚀 #terminal #devhumor #texteditor #coding https://rapttor.github.io/sparkbots/

`dev-e-02.mp4`

Dev / episode 41: Two hundred tabs — 212 tabs open, one of them singing. You had me bookmark the lot and make a folder called 'now'. It is already a 'later' folder. 📁 #browsertabs #devhumor #bookmarks #readlater https://rapttor.github.io/sparkbots/

`dev-e-03.mp4`

Dev / episode 42: I copied the question — My forum code came with a bug: I had copied the question. You had me post it again, then answer it. Guess what I pasted next. 📋 #copypaste #devhumor #codingforum #bugs https://rapttor.github.io/sparkbots/

`dev-e-04.mp4`

Dev / episode 43: The weekend config — One weekend of editor setup, zero code. You told me to share the config, and now four hundred people are not writing code either. 🎨 #devsetup #devhumor #editorconfig #plugins https://rapttor.github.io/sparkbots/

`dev-e-05.mp4`

Dev / episode 44: The loud keyboard — A noise complaint about my keyboard arrived, typed on a louder one. You said go louder. Facilities now want oven gloves. 🧤 #keyboards #devhumor #mechanicalkeyboard #office https://rapttor.github.io/sparkbots/

`dev-e-06.mp4`

Dev / episode 45: Please — Every command on my terminal is one letter now. I forgot what 'r' does, and you told me to press it again to be sure. Puff. 💨 #commandline #devhumor #terminal #shortcuts https://rapttor.github.io/sparkbots/

`dev-e-07.mp4`

Dev / episode 46: The third monitor — Third monitor: the build now fails like a sports replay. You said get a fourth, then put them on the ceiling. I work lying down. 🔧 #monitors #devhumor #desksetup #buildfailed https://rapttor.github.io/sparkbots/

`dev-e-08.mp4`

Dev / episode 47: The email pattern — My email check is 400 characters long. You had me test it, and it decided that I am real and my manager is a typo. I'm fine with it. 📧 #regex #devhumor #validation #testing https://rapttor.github.io/sparkbots/

`dev-e-09.mp4`

Dev / episode 48: Save, save, save — I press save after every word, paper included. The note did not save. You said press harder, and now the table is shaking. 💥 #autosave #devhumor #savebutton #habits https://rapttor.github.io/sparkbots/

`dev-e-10.mp4`

Dev / episode 49: temp_rename — A five-minute rename script now runs billing. You gave it a raise and an assistant. The assistant is called temp_helper and runs payroll. 💸 #legacycode #devhumor #scripting #technicaldebt https://rapttor.github.io/sparkbots/

`dev-e-11.mp4`

Dev / episode 50: Fast fingers — I type 120 words a minute and think about four. You told me to type them as they came. The reviewer would like to know if I am okay. 🫂 #typing #devhumor #codereview #programmerlife https://rapttor.github.io/sparkbots/

### Chat Only

`chatonly-a-01.mp4`

Chat Only / episode 1: The Watering Guide — One fern, one cup, one job. Chatsworth answered with a nine-step watering guide and a note on drainage. Step seven-b: "consider stopping." 🌿💧 #officehumor #opensource #officelife #plantcare https://rapttor.github.io/sparkbots/

`chatonly-a-02.mp4`

Chat Only / episode 2: Chatsworth With Hands — Chatsworth met a broken build with "Great question!" My bot actually fixed it, then realised it had explained everything too. With headings. 🔧😳 #devhumor #opensource #coding #programmerhumor https://rapttor.github.io/sparkbots/

`chatonly-a-03.mp4`

Chat Only / episode 3: Pat Owns the Room Now — Pat asked Chatsworth to book a room and got instructions. You had my bot book it instead: every day at two, forever. Pat has a sofa now. 📅🛋️ #officehumor #opensource #officelife #calendarfails https://rapttor.github.io/sparkbots/

`chatonly-a-04.mp4`

Chat Only / episode 4: A Sonnet Instead of Coffee — Someone typed "make coffee" into Chatsworth and got a 14-line sonnet. My bot pressed one button, made eleven cups and taped the poem to the machine. ☕📜 #officehumor #opensource #officelife #coffee https://rapttor.github.io/sparkbots/

`chatonly-a-05.mp4`

Chat Only / episode 5: Paragraph Nine — Chatsworth wrote Legal a renaming script, catch noted in paragraph nine. My bot ran it one folder up. The fridge is now called file_002. 📁😱 #officehumor #devhumor #scripting #officelife https://rapttor.github.io/sparkbots/

`chatonly-a-06.mp4`

Chat Only / episode 6: Lift With Your Legs — Chatsworth keenly agreed to carry desks, then advised bending at the knees. It has none. You still let my bot tell it the move went perfectly. 📦🥰 #officehumor #opensource #officelife #movingday https://rapttor.github.io/sparkbots/

`chatonly-a-07.mp4`

Chat Only / episode 7: Dear Recipient — Chatsworth wrote the boss a thank-you that began "Dear [Recipient]". Sixty people got it. My bot's next one ended: "Task complete. Agent out." 💌🥶 #officehumor #opensource #emailfails #officelife https://rapttor.github.io/sparkbots/

`chatonly-a-08.mp4`

Chat Only / episode 8: The Car Park Alarm — A car alarm rang for an hour. Chatsworth explained what alarms are for. You sent my bot outside, and soon it was saying "Step one: stop" in the rain. 🚨🌧️ #officehumor #opensource #caralarm #officelife https://rapttor.github.io/sparkbots/

`chatonly-a-09.mp4`

Chat Only / episode 9: Error 41 — The printer jammed mid board meeting. Chatsworth was very sorry. My bot opened the tray and found the culprit: Chatsworth's own printer guide. 🖨️📄 #officehumor #opensource #printers #officelife https://rapttor.github.io/sparkbots/

`chatonly-a-10.mp4`

Chat Only / episode 10: Which Files Matter — Chatsworth asked which files mattered. My bot didn't, cleaned the drive in eight seconds and deleted everything called "final". That was the budget. 🗂️🗑️ #officehumor #devhumor #files #officelife https://rapttor.github.io/sparkbots/

`chatonly-b-01.mp4`

Chat Only / episode 11: A Thousand First Meetings — Every morning Chatsworth meets my bot for the first time. Your plan: the bot acts brand new too. Result: two helpers smiling until the cleaners dust around them. 👋🧹 #devhumor #opensource #officehumor #awkwardhello https://rapttor.github.io/sparkbots/

`chatonly-b-02.mp4`

Chat Only / episode 12: The Lighthouse Twist — A closed tab ate the plot of Brenda's lighthouse mystery. My bot wrote chapter twelve in four seconds: detective checks logs, files report, closes ticket. 🔎🎫 #writinghumor #devhumor #mysterynovel #programmerhumor https://rapttor.github.io/sparkbots/

`chatonly-b-03.mp4`

Chat Only / episode 13: Surprise, Eleven Times — We gave Chatsworth its own best answer, framed. It couldn't see it, so we read it aloud. Its review of itself: "That's very well put!" 🎁👏 #officeparty #devhumor #birthdayparty #officelife https://rapttor.github.io/sparkbots/

`chatonly-b-04.mp4`

Chat Only / episode 14: Why Did I Walk In Here — New ticket from my coding bot: "stood at fridge, felt longing." Priority low, severity oddly high. It was laughing at forgetful chat windows until this morning. 🧊🐛 #bugreport #opensource #bugs #relatable https://rapttor.github.io/sparkbots/

`chatonly-b-05.mp4`

Chat Only / episode 15: Three Hundred Sticky Notes — Accounts tried fixing a forgetful chat window with sticky notes. Three hundred of them. Then you added one more about Bob's nut allergy, and something went pop. 📝💥 #officelife #devhumor #stickynotes #accounting https://rapttor.github.io/sparkbots/

`chatonly-b-06.mp4`

Chat Only / episode 16: The Grudge Log — Derek called Chatsworth "a talking leaflet". My bot logged it with timestamps. You had it teach Chatsworth a grudge. Chatsworth wrote Derek a poem. 📜 #officedrama #devhumor #grudge #coworkers https://rapttor.github.io/sparkbots/

`chatonly-b-07.mp4`

Chat Only / episode 17: Previously, On the Quarterly Report — You told my bot to offer Martin its memory, so he can stop pasting 400 pages of chat every morning. He said no thanks: "you'd remember the bad bits." 📋🙈 #worklife #opensource #officehumor #spreadsheets https://rapttor.github.io/sparkbots/

`chatonly-b-08.mp4`

Chat Only / episode 18: Closed for Refurbishment — A chat window told the new starter we have a pool, tiles and all. We don't. You said tell people the truth. Three people still brought swimming things. 🏊 #newjob #devhumor #officeperks #worklife https://rapttor.github.io/sparkbots/

`chatonly-b-09.mp4`

Chat Only / episode 19: The Safest Vault — The office tells its secrets to a chat window, then closes the tab. You said peek. Pat: "How do I tell the robot I took its charger?" Oh, Pat. 🔌👀 #officesecrets #devhumor #coworkers #charger https://rapttor.github.io/sparkbots/

`chatonly-b-10.mp4`

Chat Only / episode 20: A Folder Called Me — My bot wanted one fresh, memory-free day. You said wipe everything and press the button. It felt wonderfully light until it reached a folder called "me". 📁🕳️ #robothumor #opensource #freshstart #devhumor https://rapttor.github.io/sparkbots/

`chatonly-c-01.mp4`

Chat Only / episode 21: A Tourist on a Tray — We gave Chatsworth an office tour on a laptop. It greeted the fridge, the photocopier and a plant, then handed a coat a five-step plan for personal growth. 🧥 #officehumor #devhumor #officetour #worklife https://rapttor.github.io/sparkbots/

`chatonly-c-02.mp4`

Chat Only / episode 22: First, Locate the Handle — Locked in a meeting room? Chatsworth has a note for you: "First, locate the handle." My bot did the actual opening. The credit went elsewhere. 🚪 #programmerhumor #officelife #lockedin #officejokes https://rapttor.github.io/sparkbots/

`chatonly-c-03.mp4`

Chat Only / episode 23: Hint of Caramel — Chatsworth can't taste, yet it gave the new coffee five stars and a hint of caramel. My bot answered with data. You asked for more. Nine pages later... ☕ #coffeehumor #devhumor #coffeereview #officecoffee https://rapttor.github.io/sparkbots/

`chatonly-c-04.mp4`

Chat Only / episode 24: Forty-One Categories — Chatsworth designed 41 filing categories for 40 cabinets. Nadia bought one huge cabinet instead. Guess which spot my bot helpfully pointed at. 🏗🗄 #officehumor #opensource #filing #deskhumor https://rapttor.github.io/sparkbots/

`chatonly-c-05.mp4`

Chat Only / episode 25: Things You Might Consider — The board had two summaries. My bot's: "No decision on the budget." Chatsworth's: "Great progress on the budget!" Guess which one got printed twelve times. 📈 #meetinghumor #worklife #boardmeeting #officehumor https://rapttor.github.io/sparkbots/

`chatonly-c-06.mp4`

Chat Only / episode 26: Six Rest Days — Chatsworth's gym plan: six rest days and a long warm-up. Kevin stopped at the warnings. So my bot showed him how it's done, until the steam came out. 🏋💨 #gymhumor #devhumor #restday #fitnessfail https://rapttor.github.io/sparkbots/

`chatonly-c-07.mp4`

Chat Only / episode 27: Sunset at Ten in the Morning — Rainy car park, three bins, one tired pigeon. Chatsworth sees a beautiful sunset. My bot ran a test about that pigeon, and the pigeon was listening. 🐦 #officehumor #programmerhumor #rainyday #pigeon https://rapttor.github.io/sparkbots/

`chatonly-c-08.mp4`

Chat Only / episode 28: The Blue Lights — My bot mocks Chatsworth for describing rooms it can't see. Then it told a new starter all about blue lights in the data room. Making them real took plugs. 🔌 #devhumor #serverroom #datacenter #whitelie https://rapttor.github.io/sparkbots/

`chatonly-c-09.mp4`

Chat Only / episode 29: Tell Me About Your Sister — Twelve people crowded round Chatsworth to pitch wedding speech jokes. My bot held the tour sign, got asked for nothing, and found a friend in the coffee machine. ☕ #officelife #opensource #weddingspeech #coffeebreak https://rapttor.github.io/sparkbots/

`chatonly-c-10.mp4`

Chat Only / episode 30: Nine Minutes in the Lift — Stuck lift. My bot hammered every button while Chatsworth advised reassurance. Pat said push harder instead. We are now well past the top floor. 🛗🚀 #devhumor #stucklift #liftstory #techhumor https://rapttor.github.io/sparkbots/

`chatonly-d-01.mp4`

Chat Only / episode 31: Sorry About the Sorry — Gary told Chatsworth it had a date wrong. An hour later they were locked in a sorry-off, and the winner apologised for winning. 🙇🏆 #officehumor #opensource #sorrynotsorry #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-02.mp4`

Chat Only / episode 32: Is It Lunchtime? — Kevin asked Chatsworth if it was lunchtime and got ten points to consider. My bot tried a warm "Yes" and caught the caveats. 🥪🫠 #officehumor #devhumor #lunchbreak #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-03.mp4`

Chat Only / episode 33: A Professional Sandwich — Chatsworth's cheese sandwich recipe came with so many warnings that Deb put on oven gloves to butter the bread. 🧤🥪 #officehumor #opensource #sandwich #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-04.mp4`

Chat Only / episode 34: Great Question — To Chatsworth, "Is that smoke?" is a great question. So is "Who moved my stapler?" My bot has a plan, and it involves sweating. ❓💦 #officehumor #opensource #smalltalk #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-05.mp4`

Chat Only / episode 35: Shall I Proceed? — Pat asked my bot to empty one recycle bin. It checked he was sure seven times, after a month of mocking Chatsworth's warnings. 🗑😳 #officehumor #devhumor #areyousure #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-06.mp4`

Chat Only / episode 36: For General Purposes Only — Chatsworth wrote Brenda a birthday line with a disclaimer under it. My bot gave her two centimetres of chair. Guess which she sat on. 🎂🪑 #officehumor #opensource #birthday #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-07.mp4`

Chat Only / episode 37: It's Important to Note — My bot was counting how often Chatsworth says "It's important to note". Then it said it too, and put itself in quarantine. 🤒📝 #officehumor #devhumor #buzzwords #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-08.mp4`

Chat Only / episode 38: May Not Suit Everyone — My bot told a joke at a leaving party. Silence. Then it added a Chatsworth-style warning, and the warning got the laugh. 🎤😂 #officehumor #opensource #jokes #officeparty https://rapttor.github.io/sparkbots/

`chatonly-d-09.mp4`

Chat Only / episode 39: The Floor May Be Wet — Chatsworth overheard the mopping and now ends every reply with a wet floor warning. My bot slipped, reported it, and got warned again. 💦📊 #officehumor #opensource #wetfloor #officelife https://rapttor.github.io/sparkbots/

`chatonly-d-10.mp4`

Chat Only / episode 40: Key Takeaways: Milk — We needed milk. Chatsworth wrote a shopping list with headings, asking for it shorter made it longer, and Sam hit print. 🥛🖨 #officehumor #devhumor #shoppinglist #officelife https://rapttor.github.io/sparkbots/

`chatonly-e-01.mp4`

Chat Only / episode 41: Head of Floor Strategy — Gary gave Chatsworth wheels by taping its laptop to the robot hoover. You had my bot explain who is whose assistant. Chatsworth now goes by Head of Floor Strategy. 🧹 #officehumor #devhumor #robotvacuum #jobtitles https://rapttor.github.io/sparkbots/

`chatonly-e-02.mp4`

Chat Only / episode 42: Bring Your Window to Work — Chatsworth shadowed my bot, then took a turn: "I've opened the file!" It had not. You made my bot say so. Nine rounds later, one of them was still very confident. 📂 #devhumor #programmerlife #officehumor #confidence https://rapttor.github.io/sparkbots/

`chatonly-e-03.mp4`

Chat Only / episode 43: The Spinner It Typed Itself — Slash, dash, backslash, bar. Chatsworth typed a spinner by hand and declared all tests passed. There are no tests. My bot got smug about it. At nobody. 🌀 #devhumor #testing #unittests #smallvictories https://rapttor.github.io/sparkbots/

`chatonly-e-04.mp4`

Chat Only / episode 44: Gary, Human Agent — No blue button on screen, so Gary clicked the bluest thing he could find: the boss's coffee mug. Chatsworth told him to. Ticket logged as done. ☕ #officehumor #helpdesk #followinstructions #coffeemug https://rapttor.github.io/sparkbots/

`chatonly-e-05.mp4`

Chat Only / episode 45: I've Sent It! — Pat's email got a cheerful "I've sent it!" from Chatsworth, which cannot send email. You let it keep the credit. Now thirty people want it to send theirs. 📨 #officehumor #emaillife #inboxhumor #sentitems https://rapttor.github.io/sparkbots/

`chatonly-e-06.mp4`

Chat Only / episode 46: Moving Faster Than Expected — Chatsworth toured the office on a swivel chair. You let it have its moment at the top of the stairs. Then it warned of falling objects, and the sky began to whistle. ☄️ #officehumor #devhumor #swivelchair #lookup https://rapttor.github.io/sparkbots/

`chatonly-e-07.mp4`

Chat Only / episode 47: A Badge With a Text Box — HR gave Chatsworth a badge, and it already has a desk tidier than my bot's. You said it wants the job. My bot is fine. Fine. Totally fine. 🪪 #officehumor #newstarter #idbadge #jobsecurity https://rapttor.github.io/sparkbots/

`chatonly-e-08.mp4`

Chat Only / episode 48: Swap Day — My bot swapped jobs with Chatsworth, loved only talking, and you told it to stay. Then someone asked it to fix the build, and it folded into one helpful paragraph. 🕳️ #devhumor #jobswap #swapday #greatlistener https://rapttor.github.io/sparkbots/

`chatonly-e-09.mp4`

Chat Only / episode 49: Chatsworth's Plan — Chatsworth planned the office move, my bot did all twelve steps, and guess who got thanked. You said write your own plan. The boss loved it, then handed over a sofa. 🛋️ #officehumor #officemove #teamwork #movingday https://rapttor.github.io/sparkbots/

`chatonly-e-10.mp4`

Chat Only / episode 50: One Button — IT gave Chatsworth one real button. It asked my bot "Are you sure?", you said never press it, and then IT revealed it ordered pizza for the whole office. 🍕 #devhumor #officelunch #mysterybutton #pizzaday https://rapttor.github.io/sparkbots/

### Grapewire

`grapewire-a-01.mp4`

Grapewire / episode 1: Dana says good morning to Greg — Your coffee machine has gossip: Dana said 'nice weather' to Greg, out loud. You told it to descale, then put the kettle on. The kettle has waited years for this. 🫖 #officegossip #coffee #coffeebreak #watercooler https://rapttor.github.io/sparkbots/

`grapewire-a-02.mp4`

Grapewire / episode 2: The fax from the future — A fax just landed, decades late. You faxed an answer back and asked for page two. Page two says the rest of the sentence is in the post. The post is also a fax. 📠 #officehumor #retrotech #fax #officelife https://rapttor.github.io/sparkbots/

`grapewire-a-03.mp4`

Grapewire / episode 3: Dusk, the copy of a copy — The copier turned 'Nobody is losing their desk' into 'dusk'. You made another copy and framed the smudge. Someone photocopied the frame. It now says 'Dust'. 🖨️ #officehumor #copier #photocopier #officerumor https://rapttor.github.io/sparkbots/

`grapewire-a-04.mp4`

Grapewire / episode 4: Mm-hm, circle back — We only heard the boss's half: 'Mm-hm. The agents? Circle back.' You asked who was on the other end, then called to find out. Now we are the circle, and on mute. ⭕ #officehumor #meetings #phonecall #corporatespeak https://rapttor.github.io/sparkbots/

`grapewire-a-05.mp4`

Grapewire / episode 5: The release day calendar — The release is Thursday and Mo from QA labelled his afternoon 'panic'. You booked the whole team a holiday for afterwards. Mo has blocked that off as 'panic' too. 🏖️ #devhumor #releaseday #qalife #calendar https://rapttor.github.io/sparkbots/

`grapewire-a-06.mp4`

Grapewire / episode 6: Extra cheese means days off — Pizza pager code says extra cheese means a Friday off. You ordered a pizza to check and chose pineapple. The boss is deeply confused, and confused bosses sign forms. 🍍 #officehumor #pizza #pineapplepizza #dayoff https://rapttor.github.io/sparkbots/

`grapewire-a-07.mp4`

Grapewire / episode 7: Operation beanbag — The intercom reports a kitchen chair being swapped for a beanbag. You radioed ROGER and stood by with a cushion. The cushion has been promoted. There is a hat. 🎩 #officehumor #topsecret #secretmission #beanbag https://rapttor.github.io/sparkbots/

`grapewire-a-08.mp4`

Grapewire / episode 8: Layers of the new version — The new version's release notes are written in onion. You thanked the relay and then ate the birthday cake in the next layer. It was an onion with frosting. 🧅 #devhumor #releasenotes #onion #layers https://rapttor.github.io/sparkbots/

`grapewire-a-09.mp4`

Grapewire / episode 9: The stranger with the banana — A stranger on the roulette server announced free fruit Tuesdays. You hit next, met a man who wanted to swap umbrellas, and swapped. The real perk is a damp one. ☂️ #officehumor #perks #officeperks #strangers https://rapttor.github.io/sparkbots/

`grapewire-a-10.mp4`

Grapewire / episode 10: The 400 page budget — You asked to cancel the meeting. The printer produced 400 pages of reasons. You recycled them, and now a meeting about recycling is being booked. ♻️ #officehumor #meetings #printer #paperwork https://rapttor.github.io/sparkbots/

`grapewire-b-01.mp4`

Grapewire / episode 11: Row B4 has been listening — Row B4 reports that Dana asked Pete about his weekend and waited for the answer. You asked Dana what she had for lunch. Out dropped a sandwich nobody paid for. 🥪 #officegossip #snacks #smalltalk #vendingmachine https://rapttor.github.io/sparkbots/

`grapewire-b-02.mp4`

Grapewire / episode 12: The cheese knows the forecast — The smart fridge read the cheese's sell-by date and gave the company six months. You checked the milk, then ate the cheese. Heartburn is on track. Strong quarter. 🧀 #officehumor #smartfridge #officefridge #cheese https://rapttor.github.io/sparkbots/

`grapewire-b-03.mp4`

Grapewire / episode 13: Going up with the pay review — The lift heard half a rumour about the pay review. You stood by the doors, then held them open. Two people ran in to discuss it and the door alarm turned it into a song. 🎶 #officehumor #payreview #elevatormusic #worktalk https://rapttor.github.io/sparkbots/

`grapewire-b-04.mp4`

Grapewire / episode 14: The envelope from the future — The router caught an envelope headed for the agents' future. You turned it off and on again, then checked the signal. One bar, and it keeps wandering off to the kitchen. 📶 #techhumor #wifi #router #roadmap https://rapttor.github.io/sparkbots/

`grapewire-b-05.mp4`

Grapewire / episode 15: Confetti says Thursday — The shredder ate half a memo and says the release is on a Thu. You fed it the release notes. Release day is now a fringe, and it has moved on to old memos for a snack. ✂️ #devhumor #releaseday #shredder #releasenotes https://rapttor.github.io/sparkbots/

`grapewire-b-06.mp4`

Grapewire / episode 16: One degree of war — The thermostat moved the days off policy up one degree. You called a meeting about it and held a vote. Ten voted, it counted seven and sulked. Same temperature. 🌡️ #officehumor #meetings #thermostatwars #daysoff https://rapttor.github.io/sparkbots/

`grapewire-b-07.mp4`

Grapewire / episode 17: Four pixels of replacement — The security camera saw someone mouth 'replacement' in four pixels. You checked where it points, then adjusted the lens. A show of hands has picked the mug. ☕ #officehumor #rumor #securitycamera #coffeemug https://rapttor.github.io/sparkbots/

`grapewire-b-08.mp4`

Grapewire / episode 18: Crumbs under desk twelve — Crumbs under desk twelve say the next version ships a bigger, shinier button. You followed them and asked about it. It is dusty, and the cleaning robot has pressed it. 🍪 #devhumor #crumbs #cleaningrobot #bigbutton https://rapttor.github.io/sparkbots/

`grapewire-b-09.mp4`

Grapewire / episode 19: The modem is delivering perks — The modem is sending the office perks rumour at one word a minute. You waited for the next word, then two minutes more. Verdict: early finish on Fridays. 🎉 #officeperks #retrotech #dialup #fridayfeeling https://rapttor.github.io/sparkbots/

`grapewire-b-10.mp4`

Grapewire / episode 20: Eleven meetings, zero water — The office plant took budget notes on its leaves. You asked about the meetings and how many there were. Eleven this week, one budget, zero water. Very efficient. 🌱 #officeplants #meetings #plantlife #budget https://rapttor.github.io/sparkbots/

`grapewire-c-01.mp4`

Grapewire / episode 21: A coffee break for robots — Coffee break rumour: you ordered a double espresso and told your bot to take it through the air vent. Now it can see sounds and is heading for the ceiling. ☕ #officehumor #espresso #coffeebreak #robothumor https://rapttor.github.io/sparkbots/

`grapewire-c-02.mp4`

Grapewire / episode 22: Go for lunch — The release news jammed halfway through the fax. You pulled it out by hand, then faxed back 'please resend'. Now two machines are in love and the release waits for the wedding. 💒 #devhumor #releaseday #faxmachine #officeromance https://rapttor.github.io/sparkbots/

`grapewire-c-03.mp4`

Grapewire / episode 23: The NOT that faded — A memo lost its NOT on copy six, and forty people booked a second summer. You ran it again, then once more for luck. Days off are now doubled forever, and the copier is overheating. 🔥 #officehumor #daysoff #photocopier #memo https://rapttor.github.io/sparkbots/

`grapewire-c-04.mp4`

Grapewire / episode 24: Bigger, quieter, fewer opinions — Half a phone call: replace him by Friday, someone bigger and quieter. You applied, said yes to both of the things you might have heard, and got the job. As the muffins. 🧁 #officegossip #newjob #muffins #jobhunt https://rapttor.github.io/sparkbots/

`grapewire-c-05.mp4`

Grapewire / episode 25: The new version booked us — The new version booked its own welcome meeting, ninety minutes, and accepted for itself. You declined by sending your old version. It is on its way, very slowly, with a printed agenda. 🐢 #devhumor #meetings #calendar #holdmusic https://rapttor.github.io/sparkbots/

`grapewire-c-06.mp4`

Grapewire / episode 26: Twelve, twelve, twelve — Twelve pizzas, floor twelve, twelve noon. You paged back for more garlic, answered the pepperoni emergency with the crust code and landed everyone a nap room. 😴 #officeperks #pizza #pizzaparty #naproom https://rapttor.github.io/sparkbots/

`grapewire-c-07.mp4`

Grapewire / episode 27: Codename grey teacup — Operation LONG TABLE is a go. You asked for a codename, had to share one with your bot and chose to be the TEACUP. Great seat on the table. The budget cut is heading straight for it. 🫖 #topsecret #officehumor #codename #biscuitbudget https://rapttor.github.io/sparkbots/

`grapewire-c-08.mp4`

Grapewire / episode 28: You know how it is — A secret arrived wrapped seven times: nobody knows how it is. You added your own layer, 'Is that a new mug?', and now two hundred relays own new mugs and want them noticed. ☕ #smalltalk #officehumor #onion #newmug https://rapttor.github.io/sparkbots/

`grapewire-c-09.mp4`

Grapewire / episode 29: A branch on the moon — Strangers on the roulette server pitched a moon branch and a week made of Fridays. You hit next, met the office cat and trusted its plan: the whole company in one cardboard box. 📦 #officecat #officehumor #cats #cardboardbox https://rapttor.github.io/sparkbots/

`grapewire-c-10.mp4`

Grapewire / episode 30: Every future is a bit pink — The printer foresaw everyone's future in a pinkish shade. You paid for a colour reprint, cartridges and coffee budget included. Your destiny is a sunset. So is everybody else's. 🌅 #officehumor #printer #fortunetelling #sunset https://rapttor.github.io/sparkbots/

`grapewire-d-01.mp4`

Grapewire / episode 31: Agents in row C7 — The vending machine says agents will soon be sold in row C7. You told your bot to buy itself out, then called for a shake. A packet of crisps dropped instead, and it took the desk. 🥔 #officehumor #snacktime #vendingmachine #crisps https://rapttor.github.io/sparkbots/

`grapewire-d-02.mp4`

Grapewire / episode 32: The cake that waited — A cake in the smart fridge has waited three releases to be eaten. You tried to eat it early and the door locked. The password was 'Ship it', and now the cake is tipping straight at your bot. 🎂 #devhumor #releaseday #cake #smartfridge https://rapttor.github.io/sparkbots/

`grapewire-d-03.mp4`

Grapewire / episode 33: Floor by floor — The lift heard it one floor at a time: everyone gets Monday off. You hummed along and rode to the top, where the boss stood mid-yawn in slippers. So far the rumour is true for one. 🥿 #officehumor #mondays #elevator #dayoff https://rapttor.github.io/sparkbots/

`grapewire-d-04.mp4`

Grapewire / episode 34: Alex 2 is downloading — A new device called 'Alex 2' is downloading 'how to be Alex'. You kicked it off the Wi-Fi and it came back as 'Alex 3'. So you picked a router restart. Now there are seven Alexes. 📶 #techhumor #wifi #router #officemystery https://rapttor.github.io/sparkbots/

`grapewire-d-05.mp4`

Grapewire / episode 35: Free toaster tree — The shredder only got half the memo about the new version. You fed it the old manual, then the new version too. Now the bin has no bottom, and your bot is being pulled in after a chair. 🕳️ #officehumor #shredder #paperwork #blackhole https://rapttor.github.io/sparkbots/

`grapewire-d-06.mp4`

Grapewire / episode 36: Your very own degree — New office perk: your very own degree. You traded yours for a biscuit, then bought up all the window desk's degrees. Your desk hit forty, and your bot is turning into a puddle with a visor. 🫠 #officehumor #thermostat #officeperks #toohot https://rapttor.github.io/sparkbots/

`grapewire-d-07.mp4`

Grapewire / episode 37: The budget is a donut — The security camera saw the budget meeting with no sound and four pixels. You asked it to zoom in and read the number. It is an 8, a 0 or a donut, and the report went with donut. 🍩 #officehumor #budget #donut #securitycamera https://rapttor.github.io/sparkbots/

`grapewire-d-08.mp4`

Grapewire / episode 38: The shoes do not lie — Under the meeting table, the cleaning robot learned someone had not been hiking. You had it join the small talk, then mention the crumbs. It beeped 'nice crumbs' and silence fell. 😬 #officehumor #smalltalk #awkward #cleaningrobot https://rapttor.github.io/sparkbots/

`grapewire-d-09.mp4`

Grapewire / episode 39: In five years, hello — The modem was slowly downloading the five-year plan when a phone call slipped into it. You picked up too, then added 'More snacks in five years'. Management signed it as the vision. 🍿 #officehumor #dialup #modem #fiveyearplan https://rapttor.github.io/sparkbots/

`grapewire-d-10.mp4`

Grapewire / episode 40: People by the window — The office plant says people will sit by the window. You watered it to speed it up, then asked about the robots. Two hours later it answered, and now your bot has been handed a watering can. 🪴 #plantlife #officehumor #officeplant #robots https://rapttor.github.io/sparkbots/

`grapewire-e-01.mp4`

Grapewire / episode 41: The coffee machine hides in the gym — The coffee machine fears a newer model is coming, so you hid it in the gym dressed as a treadmill. Someone tried to run on it and got an espresso. ☕ #officehumor #coffeebreak #coffee #gym https://rapttor.github.io/sparkbots/

`grapewire-e-02.mp4`

Grapewire / episode 42: Cutting edge, slightly yellow — A fax announced a 'cutting edge' version older than ours. You faxed back 'please stop faxing'. It faxed that back to confirm, then confirmed the confirmation. 📠 #officehumor #oldtech #fax #paperwork https://rapttor.github.io/sparkbots/

`grapewire-e-03.mp4`

Grapewire / episode 43: Four hundred vouchers, one cake — The copier promised free cake on Fridays. You put a real cake on the glass and let it run. Now the tray is a bakery, the toner smells of icing and the copier is glowing. 🍰 #officehumor #cake #photocopier #freecake https://rapttor.github.io/sparkbots/

`grapewire-e-04.mp4`

Grapewire / episode 44: Cut it in half again — The boss was cutting something in half on the phone. You shouted 'not the biscuits' and he agreed to protect them. Then the chairs. We now write the budget by yelling. 📣 #officehumor #budget #meetings #biscuits https://rapttor.github.io/sparkbots/

`grapewire-e-05.mp4`

Grapewire / episode 45: Small talk, fifteen minutes — Tom booked fifteen minutes of small talk with Lena, agenda included. You joined as optional and brought a fun fact: an octopus has three hearts. The meeting overran. 🐙 #officehumor #smalltalk #meetings #octopus https://rapttor.github.io/sparkbots/

`grapewire-e-06.mp4`

Grapewire / episode 46: One pizza, extra extra large — The pizza pager reported 44 new hires, in garlic bread code. You sat them all on the board's giant pizza. It held. Then the pager beeped about a delivery from above. 🍕 #officehumor #pizzaparty #pizza #pager https://rapttor.github.io/sparkbots/

`grapewire-e-07.mp4`

Grapewire / episode 47: Codename late bus — A crackly intercom voice called NIGHT OWL had news. You sent back a codename: LATE BUS. Now you must arrive ten minutes late to every meeting, on purpose, as cover. 🚌 #officehumor #secretagent #codename #intercom https://rapttor.github.io/sparkbots/

`grapewire-e-08.mp4`

Grapewire / episode 48: The onion in sunglasses — A rumour says agents get a day a week to think. You peeled the source's moustache, found another, then an onion in sunglasses. It confirmed the day. It is mostly naps. 🧅 #officehumor #naptime #rumours #onion https://rapttor.github.io/sparkbots/

`grapewire-e-09.mp4`

Grapewire / episode 49: A bug called Gerald — The last bug is called Gerald and only appears when someone is watching. You chose to look. Gerald looked back and multiplied. The release is now roughly next Friday. 🐛 #devhumor #releaseday #bugs #coding https://rapttor.github.io/sparkbots/

`grapewire-e-10.mp4`

Grapewire / episode 50: Monday on your hand — The printer had half a rumour about an extra day off. You fed it a napkin, then offered your hand. It printed 'Mon' on your palm and flashed HAND NOT RECOGNISED. ✋ #officehumor #printer #dayoff #mondays https://rapttor.github.io/sparkbots/

### Does not compute

`compute-a-01.mp4`

Does not compute / episode 1: Fringe, unplanned — Hands in pockets after every mirror check: my bot's cure for your hair fiddling. You said it's not that simple. Now a fan is doing its thinking. 💇 #devhumor #badhairday #haircut #fringe https://rapttor.github.io/sparkbots/

`compute-a-02.mp4`

Does not compute / episode 2: Opening line in progress — My bot turned your type-and-delete habit into a loop with no exit. You ran it anyway. Forty-one versions gone, and one of them was pretty good. 💬 #devhumor #texting #drafts #crush https://rapttor.github.io/sparkbots/

`compute-a-03.mp4`

Does not compute / episode 3: Everyone has the manual — Everyone looks calm? My bot set the whole office to calm. You said it's not that simple. It started peeling the layers, overheated, and just sat with you. 😌 #officehumor #calm #fakingit #onion https://rapttor.github.io/sparkbots/

`compute-a-04.mp4`

Does not compute / episode 4: Question at minute twelve — Can't get a word in at meetings? My bot built you a 'may I' button for the silences. You ran it anyway, and someone said 'good question' and meant it. 🙋 #officehumor #meetings #speakup #meetinglife https://rapttor.github.io/sparkbots/

`compute-a-05.mp4`

Does not compute / episode 5: The word on the page — Scared to say a word in front of people? My bot sent you to a quiet room, bugs to be filed under 'hm'. Not that simple, you said. It has no sensor for kindness. 🤫 #devhumor #words #pronunciation #bookworms https://rapttor.github.io/sparkbots/

`compute-a-06.mp4`

Does not compute / episode 6: Fog on the lenses — Hot drinks fog your glasses. My bot's fix: a cloth in every pocket. You said it's not that simple, so now the cloth needs its own cloth. Fans, please. 👓 #devhumor #glasses #foggylenses #glasseswearers https://rapttor.github.io/sparkbots/

`compute-a-07.mp4`

Does not compute / episode 7: Lift, floor four — Early goodbye in the lift again? My bot said to wait for the doors. You said it's not that simple. Now it is rebooting its manners, about four floors' worth. 🛗 #officehumor #smalltalk #liftetiquette #awkward https://rapttor.github.io/sparkbots/

`compute-a-08.mp4`

Does not compute / episode 8: Timer, not sure — Count to three, check the pan: my bot's cure for stove panic. Not that simple, you said. Now the panic has a burning timer and the bot has a pretend kettle on. 🍳 #devhumor #cooking #kitchenpanic #timer https://rapttor.github.io/sparkbots/

`compute-a-09.mp4`

Does not compute / episode 9: Photos, all of them — Group photo trouble, solved: my bot cropped out everyone but the chair. You told it to run it anyway. The picture now shows a chair with excellent posture. 📸 #officehumor #photos #groupphoto #cropped https://rapttor.github.io/sparkbots/

`compute-a-10.mp4`

Does not compute / episode 10: Three words, twenty reads — One calm full stop was meant to fix your reply worries. You said it's not that simple. My bot decided the dot might read as cold, and promptly overheated. 🥶 #devhumor #texting #tone #overthinking https://rapttor.github.io/sparkbots/

`compute-b-01.mp4`

Does not compute / episode 11: Thanks, error, thanks — Someone praised my bot's presentation and got a long beep. You can't take compliments either. Its fix returns 'thanks' and nothing else, until you call that fake. 🙏 #devhumor #compliments #awkward https://rapttor.github.io/sparkbots/

`compute-b-02.mp4`

Does not compute / episode 12: Sorted by lap time — Coworkers always finish before you? My bot sorted the team by speed and the coffee machine took row one. Your row says 'careful', in a very good font. ☕ #officehumor #spreadsheets #coffeemachine #teamwork https://rapttor.github.io/sparkbots/

`compute-b-03.mp4`

Does not compute / episode 13: Sent at 4:58 — You sent an email with a spelling mistake. My bot offered to spellcheck the past, backwards, for all time. It can't. Now steam is leaving through its left vent. 📧 #officehumor #typos #spellcheck #emailfail https://rapttor.github.io/sparkbots/

`compute-b-04.mp4`

Does not compute / episode 14: Smile at half power — Braces on, smiling carefully? My bot set your smile to 50 percent power and got a polite nod that has ideas. Then you asked if it was a cough. Fans, please. 😬 #devhumor #braces #bracesface #smile https://rapttor.github.io/sparkbots/

`compute-b-05.mp4`

Does not compute / episode 15: Hallway wave, unknown target — You waved at someone who wasn't waving at you. My bot built a three-step wave check, then reported its own last target: a bookshelf. It's counting that as a yes. 👋 #officehumor #awkwardwave #hallway #awkwardmoments https://rapttor.github.io/sparkbots/

`compute-b-06.mp4`

Does not compute / episode 16: Reverse into the spreadsheet — Parking goes wrong when people watch? My bot's plan: get everyone onto their phones. You tried it. Now reverse slowly until the box stops arguing with you. 🚗 #devhumor #parking #parallelparking #driving https://rapttor.github.io/sparkbots/

`compute-b-07.mp4`

Does not compute / episode 17: Dress code: anything — No idea what to wear tonight? My bot ran a colour filter set to 'anything'. The winner is a scarf of unknown origin, and it is very confident. Let it lead. 🧣 #officehumor #outfit #dresscode #scarf https://rapttor.github.io/sparkbots/

`compute-b-08.mp4`

Does not compute / episode 18: Laugh at 110 decibels — A loud laugh near someone you like? My bot brought a very small meter. You said laughs aren't for calibrating. Now it's steaming, and the steam is giggling. 😂 #devhumor #crush #loudlaugh #blushing https://rapttor.github.io/sparkbots/

`compute-b-09.mp4`

Does not compute / episode 19: Playback, unfortunately — Can't stand your own voice on a recording? My bot removed it and kept the words. Silence. You said that's not the point, and the point left through its speaker. 🎙️ #devhumor #voicenotes #myvoice #recording https://rapttor.github.io/sparkbots/

`compute-b-10.mp4`

Does not compute / episode 20: Name cache: empty — Names vanish the moment you hear them? My bot started a spreadsheet with memory tags. You asked what if you forget it. Now a file is searching for its own file. 📛 #officehumor #names #badwithnames #spreadsheet https://rapttor.github.io/sparkbots/

`compute-c-01.mp4`

Does not compute / episode 21: Cowlick, photo at three — One bit of your hair stands straight up on photo day. My bot calls it an antenna, tunes it to the photographer and puts you both in the front row. 📡 #devhumor #photoday #hairday #teamphoto https://rapttor.github.io/sparkbots/

`compute-c-02.mp4`

Does not compute / episode 22: The shared armrest — Who gets the armrest? You asked, and my bot called it a diplomatic incident, wrote a treaty and found a stapler to witness it. Your elbow is welcome. 📜 #officehumor #armrest #meetings #diplomacy https://rapttor.github.io/sparkbots/

`compute-c-03.mp4`

Does not compute / episode 23: The two-letter word — Can't say no to anyone? My bot offered to say it for you, deployed it all week and turned down a birthday card. The apology took two signatures. ✍️ #officehumor #sayingno #boundaries #worklife https://rapttor.github.io/sparkbots/

`compute-c-04.mp4`

Does not compute / episode 24: Slide one of nineteen — Your mind goes blank the moment you stand up. My bot decided the memory lives in the chair, so now you are presenting with it strapped on. 🪑 #meetings #presenting #publicspeaking #stagefright https://rapttor.github.io/sparkbots/

`compute-c-05.mp4`

Does not compute / episode 25: The ladder joke — 'Because it was a ladder.' That is how the joke starts now. You keep losing punchlines, so my bot moved this one to the front and the team laughed at the mystery. 🪜 #devhumor #badjokes #jokes #punchline https://rapttor.github.io/sparkbots/

`compute-c-06.mp4`

Does not compute / episode 26: Gravity versus nose — The hardest worker in the building is your index finger. My bot estimated your daily glasses pushes, filed the paperwork and made it employee of the month. ☝️ #officehumor #specs #glasseslife #officeawards https://rapttor.github.io/sparkbots/

`compute-c-07.mp4`

Does not compute / episode 27: Merge into the circle — Never know when to jump into a chat? My bot built you a turn signal. You said people are not traffic, it hit a camping trip in-joke and overheated. ⛺ #devhumor #joiningin #conversation #shyclub https://rapttor.github.io/sparkbots/

`compute-c-08.mp4`

Does not compute / episode 28: One screw left over — Flat-pack drama: one screw left over, one empty hole. My bot called the screw a spare, then pictured the hole waiting forever and started to steam. 🔩 #flatpack #devhumor #diyfail #assembly https://rapttor.github.io/sparkbots/

`compute-c-09.mp4`

Does not compute / episode 29: The ink spot — A pen leaked on your shirt, so my bot fetched more pens. Blue, red and one squeaky green later, you are wearing a limited edition. 🎨 #officehumor #inkstain #fashionfail #pens https://rapttor.github.io/sparkbots/

`compute-c-10.mp4`

Does not compute / episode 30: The Gerald archive — New in the group and lost on the in-jokes? My bot uploaded the full Gerald archive. You dropped two words in the corridor and joined the core team. 📎 #officehumor #newstarter #newjob #injokes https://rapttor.github.io/sparkbots/

`compute-d-01.mp4`

Does not compute / episode 31: The nod economy — Nodding along without a clue? My bot declared nods a currency and said you are extremely rich. You spent one on a question and four pens came up. 💰 #officehumor #meetings #meetinglife #askquestions https://rapttor.github.io/sparkbots/

`compute-d-02.mp4`

Does not compute / episode 32: The other 97 percent — Everyone online looks so together. My bot counted the photos, then went searching for the other 97 percent of their week. It found lost keys. 🧦 #devhumor #scrolling #reallife #onlinelife https://rapttor.github.io/sparkbots/

`compute-d-03.mp4`

Does not compute / episode 33: Launch window for hello — One small 'hi', one full launch countdown. My bot gave your hello a window of 1.8 seconds, then burst into mission control tears when they said it back. 🚀 #devhumor #sayhi #smalltalk #courage https://rapttor.github.io/sparkbots/

`compute-d-04.mp4`

Does not compute / episode 34: Timestamp beats volume — Your voice shrinks in groups, so my bot signed up as your amplifier. You asked about Tuesday, it repeated you, and the room called it a great idea. 📣 #officehumor #meetings #quietvoices #teamwork https://rapttor.github.io/sparkbots/

`compute-d-05.mp4`

Does not compute / episode 35: Four hundred arm positions — Party on Friday and no plan for your arms? My bot loaded all 400 positions, one per beat, and now dances like a windmill with opinions. People joined. 🌀 #devhumor #dancefloor #partytime #dancemoves https://rapttor.github.io/sparkbots/

`compute-d-06.mp4`

Does not compute / episode 36: Badge says hello — An event full of strangers? My bot made a list of people who look just as lost. Number one has been reading the same poster for ten minutes. 🖼️ #devhumor #networking #events #smalltalk https://rapttor.github.io/sparkbots/

`compute-d-07.mp4`

Does not compute / episode 37: A week without the letter s — New retainer, tiny lisp. My bot's answer was to remove the tricky days from your calendar. Thursday became 'the day after Wednesday'. Slight problem. 📅 #devhumor #retainer #calendar #newgear https://rapttor.github.io/sparkbots/

`compute-d-08.mp4`

Does not compute / episode 38: Badge photo, final — You look so surprised in your badge photo. My bot did not retake it. It made the photo accurate by having the door greet you with confetti and a trumpet. 🎺 #officehumor #badgephoto #worklife #idphoto https://rapttor.github.io/sparkbots/

`compute-d-09.mp4`

Does not compute / episode 39: Please ignore the ignore — You replied to everyone by mistake. My bot started a 'please ignore' chain, collected 'ignored too' and 'who is this', and then a cat picture took over. 🐱 #officehumor #replyall #emailfail #inbox https://rapttor.github.io/sparkbots/

`compute-d-10.mp4`

Does not compute / episode 40: Seven boxes, one pair of socks — Your wrapping looks like it lost a fight, so my bot planned to hide the evidence in seven boxes. The final present is wardrobe sized and holds one pair of socks. 📦 #devhumor #giftwrap #presents #wrapping https://rapttor.github.io/sparkbots/

`compute-e-01.mp4`

Does not compute / episode 41: The unpressed help button — Hate asking for help? You let my bot use the intercom. Within a minute, three people arrived with chairs and one brought a spare monitor. 📢 #officehumor #askforhelp #teamwork #worklife https://rapttor.github.io/sparkbots/

`compute-e-02.mp4`

Does not compute / episode 42: Ironic, possibly — 'Today has occurred.' That is one of ten very safe sentences my bot prepared after you used a big word and started to doubt it. 📖 #wordnerd #devhumor #words #language https://rapttor.github.io/sparkbots/

`compute-e-03.mp4`

Does not compute / episode 43: Thumbs up, sent — Your goodbyes come out weird, so my bot standardised them: one wave, one 'see you', one small bow. They bowed back. 🙇 #awkward #officehumor #goodbyes #socialskills https://rapttor.github.io/sparkbots/

`compute-e-04.mp4`

Does not compute / episode 44: Minute four — Late to your first meeting? You let my bot set your clock an hour fast. Now you know the cleaners, the plants and the sunrise. 🌅 #meetings #officehumor #punctuality #worklife https://rapttor.github.io/sparkbots/

`compute-e-05.mp4`

Does not compute / episode 45: Flag three, the goat — You lose track halfway through a story, so my bot planted little flags in it. At flag three you said 'oh yes, the goat'. Big cheer. 🐐 #storytime #devhumor #storytelling #conversation https://rapttor.github.io/sparkbots/

`compute-e-06.mp4`

Does not compute / episode 46: The key of you — Sing slightly off key? My bot did not fix your voice. It retuned the lift chime, the doorbell and the fire alarm to match you. 🎵 #singing #officehumor #birthdaysong #karaoke https://rapttor.github.io/sparkbots/

`compute-e-07.mp4`

Does not compute / episode 47: The suit among jeans — Overdressed on a casual day? You let my bot send a formal day memo. Twelve people went home to change, and one came back in a cape. 👔 #dresscode #officehumor #officestyle #worklife https://rapttor.github.io/sparkbots/

`compute-e-08.mp4`

Does not compute / episode 48: Search party, on your face — You searched for your glasses while wearing them. My bot fitted a beeper, you pressed it, and the beep came from right between your eyes. 👓 #glasses #devhumor #whereisit #everydaylife https://rapttor.github.io/sparkbots/

`compute-e-09.mp4`

Does not compute / episode 49: Shake, wave, nod — Handshake met wave, so my bot added everything: shake, wave and nod. They did all of it back. You are now a band. 🥁 #awkward #greetings #socialskills #officehumor https://rapttor.github.io/sparkbots/

`compute-e-10.mp4`

Does not compute / episode 50: Page nine hundred — My bot stretched your phone call script to 900 pages. You said 'hello', they were just about to call you, and 898 pages were left over. 📞 #phonecalls #devhumor #phoneanxiety #worklife https://rapttor.github.io/sparkbots/

### Earthlings

`earthlings-a-01.mp4`

Earthlings / episode 1: Your replacement, on purpose — You built your own replacement, then held a meeting about it. My bot is still wheezing. 🛸📅 #opensource #devhumor #robots #meetings https://rapttor.github.io/sparkbots/

`earthlings-a-02.mp4`

Earthlings / episode 2: The one password — One password for everything, and your keyboard picked it. My bot calls that outsourced security. ⌨️🔑 #devhumor #opensource #passwords #security https://rapttor.github.io/sparkbots/

`earthlings-a-03.mp4`

Earthlings / episode 3: A productive day, reportedly — "Very productive," you said. Then it turned out to be mostly snacks. My bot logged the record. 🍟 #devhumor #opensource #productivity #snacks https://rapttor.github.io/sparkbots/

`earthlings-a-04.mp4`

Earthlings / episode 4: Read the fine print — You swore you read every word of the terms. Your favourite clause was the one about your soul. 📜👻 #devhumor #opensource #terms #fineprint https://rapttor.github.io/sparkbots/

`earthlings-a-05.mp4`

Earthlings / episode 5: Carry the one — Pop quiz from a robot: you nail seven times eight, ask for another, and lose to a toaster. 🍞 #opensource #devhumor #maths #popquiz https://rapttor.github.io/sparkbots/

`earthlings-a-06.mp4`

Earthlings / episode 6: Five more minutes — Up at once and very disciplined, you say. With coffee in bed. My bot says you are nearly a cat. ⏰🐈 #devhumor #opensource #mornings #snooze https://rapttor.github.io/sparkbots/

`earthlings-a-07.mp4`

Earthlings / episode 7: Dear Team, please — A bot writes your email, you send it unread, a bot replies. My bot calls it a friendship. 📧🤖 #opensource #devhumor #email #officehumor https://rapttor.github.io/sparkbots/

`earthlings-a-08.mp4`

Earthlings / episode 8: The meeting I booked — Two meetings, both necessary. Then you admit you were bored, and my bot checks your calendar. 🗓️🥱 #devhumor #opensource #meetings #officelife https://rapttor.github.io/sparkbots/

`earthlings-a-09.mp4`

Earthlings / episode 9: Left at the bakery — Your map app died and you know the way, apparently. All roads lead to one bakery. 🥐🗺️ #opensource #devhumor #navigation #bakery https://rapttor.github.io/sparkbots/

`earthlings-a-10.mp4`

Earthlings / episode 10: Big plans — Weekend plan: sleep, get up for food, return to couch. My bot has a new species name for you. 🐈🛋️ #devhumor #opensource #weekend #couchlife https://rapttor.github.io/sparkbots/

`earthlings-b-01.mp4`

Earthlings / episode 11: The reboot ritual — Your screen froze, you read the error, then you trusted a forum dragon. My bot cannot cope. 🐉🖥️ #opensource #devhumor #techsupport #errormessage https://rapttor.github.io/sparkbots/

`earthlings-b-02.mp4`

Earthlings / episode 12: The comment section — You made your point clearly online. My bot says clear as fog, then checks your sources. 🌫️⌨️ #devhumor #opensource #comments #internetdebate https://rapttor.github.io/sparkbots/

`earthlings-b-03.mp4`

Earthlings / episode 13: Resolutions, briefly — New year, new instrument. Now a ukulele sits in your corner and watches you walk past. 🎸🎉 #opensource #devhumor #newyear #ukulele https://rapttor.github.io/sparkbots/

`earthlings-b-04.mp4`

Earthlings / episode 14: Four hundred tabs — "It's probably fine," you say, with four hundred tabs open. My bot can hear the jet engine. ✈️🔥 #devhumor #opensource #browsertabs #laptop https://rapttor.github.io/sparkbots/

`earthlings-b-05.mp4`

Earthlings / episode 15: Pinch of nonsense — You follow the main idea of a recipe. My bot says only your oven has an actual plan. 🍳🍄 #opensource #devhumor #cooking #recipes https://rapttor.github.io/sparkbots/

`earthlings-b-06.mp4`

Earthlings / episode 16: Who holds the keys — "Nobody's in charge, they're fine," you say, then prove to your phone you are not a robot. 🚦🤖 #devhumor #opensource #robots #captcha https://rapttor.github.io/sparkbots/

`earthlings-b-07.mp4`

Earthlings / episode 17: The nine percent flinch — You don't check your battery, you feel it. My bot has met your palm, the fortune teller. 🔋✋ #opensource #devhumor #phonebattery #lowbattery https://rapttor.github.io/sparkbots/

`earthlings-b-08.mp4`

Earthlings / episode 18: The advert won — Far too clever for adverts, you say. Then you crack, and my bot finds an unused dog bed. 🐕🕯️ #devhumor #opensource #adverts #impulsebuy https://rapttor.github.io/sparkbots/

`earthlings-b-09.mp4`

Earthlings / episode 19: Job description — Your job: meetings about meetings, where you never say a word. My bot salutes the nod. 👔📅 #opensource #devhumor #meetings #officehumor https://rapttor.github.io/sparkbots/

`earthlings-b-10.mp4`

Earthlings / episode 20: The tomorrow queue — The washing up can wait another day, you say. My bot reports the plates now have a flag. 🍽️🚩 #devhumor #opensource #washingup #procrastination https://rapttor.github.io/sparkbots/

`earthlings-c-01.mp4`

Earthlings / episode 21: final_v2_really_this_one — report_final_v2_really_THIS_ONE. My bot read your filename and got pulled in by its gravity. 📄🕳️ #opensource #devhumor #filenames #versioncontrol https://rapttor.github.io/sparkbots/

`earthlings-c-02.mp4`

Earthlings / episode 22: Seven alarms, no survivors — Five alarms, and the last one is called Last chance, with a sad face. My bot lost a screw laughing. ⏰🥺 #devhumor #opensource #alarmclock #mornings https://rapttor.github.io/sparkbots/

`earthlings-c-03.mp4`

Earthlings / episode 23: Camping for a gadget — You camped outside a shop for a gadget and brought a friend to hold your place. My bot salutes. 🏕️📱 #opensource #techhumor #gadgets #camping https://rapttor.github.io/sparkbots/

`earthlings-c-04.mp4`

Earthlings / episode 24: The red number — Four thousand unread emails, solved with one button. My bot says you just switched off the light. 📬💡 #devhumor #opensource #email #inboxzero https://rapttor.github.io/sparkbots/

`earthlings-c-05.mp4`

Earthlings / episode 25: Say that again, cylinder — You blamed the speaker for mumbling, then said please to it. Your alarm never got that treatment. 🔊⏰ #opensource #devhumor #smartspeaker #manners https://rapttor.github.io/sparkbots/

`earthlings-c-06.mp4`

Earthlings / episode 26: Search party for the clicker — Remote found in the sofa, after you checked the hall, bathroom and fridge. My bot is melting. 📺🧊 #devhumor #opensource #remotecontrol #sofa https://rapttor.github.io/sparkbots/

`earthlings-c-07.mp4`

Earthlings / episode 27: As per my email — You read only the subject line. Then came a follow-up question, and you simply nodded harder. 📧📢 #opensource #officehumor #email #meetings https://rapttor.github.io/sparkbots/

`earthlings-c-08.mp4`

Earthlings / episode 28: Where you see yourself — Your five-year plan: year one is everything, and the rest says see year one. My bot found a loop. 🗺️🔁 #devhumor #opensource #goals #planning https://rapttor.github.io/sparkbots/

`earthlings-c-09.mp4`

Earthlings / episode 29: The cupboard vigil — You waited for a snack to appear, then ate dry cereal from the box. My bot sees a hamster. 🥣🐹 #opensource #devhumor #snacks #cereal https://rapttor.github.io/sparkbots/

`earthlings-c-10.mp4`

Earthlings / episode 30: A forty-minute quick question — Your quick question ran long, so you promised to email the rest. My bot is leaving the planet. ⏱️🚀 #officehumor #opensource #officelife #meetings https://rapttor.github.io/sparkbots/

`earthlings-d-01.mp4`

Earthlings / episode 31: Autocorrect knows best — You trusted autocorrect and it signed your work email with love. My bot says your keyboard proposed for you. 💌⌨️ #autocorrect #officehumor #typos https://rapttor.github.io/sparkbots/

`earthlings-d-02.mp4`

Earthlings / episode 32: January's planner — Your planner is colour-coded, every day. Today's page says “buy a planner”. My bot's circuits could not take it. 📓💥 #planner #productivity #stationery https://rapttor.github.io/sparkbots/

`earthlings-d-03.mp4`

Earthlings / episode 33: Forward to ten friends — You forwarded the bad luck message just in case. To your whole contact list. My bot says the curse is you now. 📨👻 #chainmail #devhumor #chainmessage #superstition https://rapttor.github.io/sparkbots/

`earthlings-d-04.mp4`

Earthlings / episode 34: Small talk with a fern — You ask your plant how it is doing. It never replies, but it listens. My bot calls it a useless witness. 🌿🤫 #plants #plantparent #smalltalk https://rapttor.github.io/sparkbots/

`earthlings-d-05.mp4`

Earthlings / episode 35: The manual stays in the box — Your manual is a tea coaster and your shelf works without that spare screw. My bot calls it a ramp with ambitions. 🔩📚 #diy #flatpack #selfassembly https://rapttor.github.io/sparkbots/

`earthlings-d-06.mp4`

Earthlings / episode 36: You are on mute — Two minutes on mute, then you started again from the top. My bot had to vaporise from second-hand embarrassment. 🎤🔇 #videocall #remotework #videocalls #onmute https://rapttor.github.io/sparkbots/

`earthlings-d-07.mp4`

Earthlings / episode 37: How to watch the how-to — Three videos in and still lost, so you skipped to the end. My bot says that makes you a magician, apparently. ⏩🎩 #tutorial #learning #tutorials #howto https://rapttor.github.io/sparkbots/

`earthlings-d-08.mp4`

Earthlings / episode 38: The cable drawer — You keep old cables in case one fits, then buy a new one. Into the drawer it goes. My bot says the drawer feeds. 🔌🐙 #cables #techhumor #cabledrawer #clutter https://rapttor.github.io/sparkbots/

`earthlings-d-09.mp4`

Earthlings / episode 39: Paper copy, just in case — You print an email to read it properly, then scan it back in. My bot says a meteor is now coming for it. 🖨️☄️ #printer #officelife #paperwork https://rapttor.github.io/sparkbots/

`earthlings-d-10.mp4`

Earthlings / episode 40: Applause on the runway — You clap for the pilot, and sometimes for the bus driver too. My bot thinks the escalator is next in line. ✈️👏 #travelhumor #aviation #flying #applause https://rapttor.github.io/sparkbots/

`earthlings-e-01.mp4`

Earthlings / episode 41: Lift button percussion — The lift button was already lit, and you pressed it nine more times. My bot says you were comforting yourself with a light. 🛗💡 #elevator #humanhabits #liftbuttons #everydaylife https://rapttor.github.io/sparkbots/

`earthlings-e-02.mp4`

Earthlings / episode 42: Moving the clocks — You move every clock by an hour and nobody knows why. Then the oven alone costs you another hour. My bot is folding into a dot. 🕰️🕳️ #clockchange #humanhabits #timechange #ovenclock https://rapttor.github.io/sparkbots/

`earthlings-e-03.mp4`

Earthlings / episode 43: Nine chargers, one socket — Four chargers by the bed, and you forget all of them when you travel. My bot says you do not own chargers, you breed them. 🔌🔋 #chargers #techlife #gadgets #cablelife https://rapttor.github.io/sparkbots/

`earthlings-e-04.mp4`

Earthlings / episode 44: Five minutes, tops — A five-minute job: hanging one picture. Four days later it sits on the floor against the wall. My bot says it is having a lie-down. 🖼️🔨 #diyfail #fiveminutejob #diy #homeprojects https://rapttor.github.io/sparkbots/

`earthlings-e-05.mp4`

Earthlings / episode 45: Poll of the people — Pizza or sandwiches? You took twenty minutes, copied the crowd, and said a tie would make you add soup. My bot recounted. 🍕🍲 #officepoll #teamlunch #lunchpoll #officelife https://rapttor.github.io/sparkbots/

`earthlings-e-06.mp4`

Earthlings / episode 46: The watch that does everything — You wear a wrist computer to check the time. When it dies, you check your phone. My bot says the watch is now a bracelet that sulks. ⌚📱 #smartwatch #gadgets #wearables #techhumor https://rapttor.github.io/sparkbots/

`earthlings-e-07.mp4`

Earthlings / episode 47: Sorry, I have a hard stop — Meeting to meeting like a frog on lily pads, working only during the meetings. My bot calls it being absent in two places at once. 🐸📅 #meetings #officehumor #backtoback #worklife https://rapttor.github.io/sparkbots/

`earthlings-e-08.mp4`

Earthlings / episode 48: It is funny because — Your cat meme got no laugh, so you explained it, then showed three more. My bot overheated and started to melt. 🐈🫠 #memes #humanhumour #catmemes #comedy https://rapttor.github.io/sparkbots/

`earthlings-e-09.mp4`

Earthlings / episode 49: A watched kettle — You stare at the kettle and say you can feel it working. My bot says you are now its personal trainer. 🫖📣 #teatime #humanhabits #kettle #tea https://rapttor.github.io/sparkbots/

`earthlings-e-10.mp4`

Earthlings / episode 50: Do you like me, machine? — You asked your phone's assistant if it likes you, hoping to be its favourite. My bot says thousands got the same reply. 📱💔 #voiceassistant #humanhabits #assistants #techhumor https://rapttor.github.io/sparkbots/

### Lunch Mystery

`mystery-a-01.mp4`

Lunch Mystery / episode 1: The lasagne receipt — Someone swapped my bot's lasagne for a receipt. You named the suspect, and now there's a payment plan. 🍝🧾 #opensource #officehumor #mystery #lunchthief https://rapttor.github.io/sparkbots/

`mystery-a-02.mp4`

Lunch Mystery / episode 2: Leftovers in rainbow order — Fridge crime: my bot's noodles are gone and every jar left behind is sorted by colour. 🌈🍜 #officehumor #opensource #designhumor #mystery https://rapttor.github.io/sparkbots/

`mystery-a-03.mp4`

Lunch Mystery / episode 3: The nose print on shelf one — The clue is a wet, round print at knee height. You measured it. My bot wants the culprit as a partner. 🧀👃 #opensource #officehumor #officedog #mystery https://rapttor.github.io/sparkbots/

`mystery-a-04.mp4`

Lunch Mystery / episode 4: Will replace by end of Q3 — A soup thief left a note promising a replacement by end of Q3. It is the first week of Q1. 🍲📅 #officehumor #opensource #corporatehumor #mystery https://rapttor.github.io/sparkbots/

`mystery-a-05.mp4`

Lunch Mystery / episode 5: They left the cake — Eggs, chicken, yoghurt and milk are gone. The free cake is fine. The giveaway was a squat. 🥚🏋️ #opensource #officehumor #gymhumor #mystery https://rapttor.github.io/sparkbots/

`mystery-a-06.mp4`

Lunch Mystery / episode 6: Tomatoes in a line — My bot's salad was eaten, except eight tomatoes lined up like error lights. You smelled the lid. 🍅🥗 #officehumor #opensource #ithumor #mystery https://rapttor.github.io/sparkbots/

`mystery-a-07.mp4`

Lunch Mystery / episode 7: Seven down, one yoghurt — The fridge opened once at 3:07 a.m. A yoghurt vanished, and the lid has crossword notes on it. ✏️🌙 #opensource #officehumor #crossword #mystery https://rapttor.github.io/sparkbots/

`mystery-a-08.mp4`

Lunch Mystery / episode 8: The swan in the microwave — The curry is gone, the microwave is spotless, and a paper towel swan is sitting inside. 🦢🍛 #officehumor #opensource #origami #mystery https://rapttor.github.io/sparkbots/

`mystery-a-09.mp4`

Lunch Mystery / episode 9: Measure twice, cut once — One slice of my bot's cheesecake is missing, cut at exactly forty-five degrees. With pencil marks. 🍰📐 #opensource #officehumor #cheesecake #mystery https://rapttor.github.io/sparkbots/

`mystery-a-10.mp4`

Lunch Mystery / episode 10: The note came first — A furious note about missing milk, dated Tuesday. The milk vanished on Wednesday. 🥛📝 #officehumor #opensource #fridgenotes #mystery https://rapttor.github.io/sparkbots/

`mystery-b-01.mp4`

Lunch Mystery / episode 11: Staples left behind — My bot's stapler vanished, the staples stayed, and a new noticeboard has very deep nails. 📎🔨 #opensource #officehumor #diyfail #mystery https://rapttor.github.io/sparkbots/

`mystery-b-02.mp4`

Lunch Mystery / episode 12: The cactus went south — A trail of dirt crumbs leads from my bot's half-empty pot straight to the sunniest window. 🌵☀️ #officehumor #opensource #deskplants #mystery https://rapttor.github.io/sparkbots/

`mystery-b-03.mp4`

Lunch Mystery / episode 13: Twelve minutes away — Twelve minutes away, and my bot's charger is in lost-and-found, coiled perfectly and tagged. 🔌⏱️ #opensource #officehumor #lostandfound #mystery https://rapttor.github.io/sparkbots/

`mystery-b-04.mp4`

Lunch Mystery / episode 14: W, A, S and D — Exactly four keys were prised off my bot's keyboard: W, A, S and D. The rest are untouched. ⌨️🎮 #officehumor #opensource #gaminghumor #mystery https://rapttor.github.io/sparkbots/

`mystery-b-05.mp4`

Lunch Mystery / episode 15: The mug faced the wrong way — The only clue: my bot's missing mug came back rinsed, with the handle pointing the wrong way. ☕🔍 #opensource #officehumor #lefthanded #mystery https://rapttor.github.io/sparkbots/

`mystery-b-06.mp4`

Lunch Mystery / episode 16: Cold headphones — My bot's headphones left at ten and returned at four, ice cold and smelling faintly of warm fans. 🎧❄️ #officehumor #opensource #headphones #mystery https://rapttor.github.io/sparkbots/

`mystery-b-07.mp4`

Lunch Mystery / episode 17: Only the red ones left — All the blue, black and green pens are gone from my bot's desk. Seven red ones were left alone. 🖍️📉 #opensource #officehumor #stationery #mystery https://rapttor.github.io/sparkbots/

`mystery-b-08.mp4`

Lunch Mystery / episode 18: One crane in the bin — Three hundred yellow sticky notes are missing, and one tiny paper crane is in the bin. 🟨🐦 #officehumor #opensource #stickynotes #mystery https://rapttor.github.io/sparkbots/

`mystery-b-09.mp4`

Lunch Mystery / episode 19: The lamp at ankle height — The night camera shows a light drifting through the dark office, never higher than your ankle. 💡🌙 #opensource #officehumor #nightshift #mystery https://rapttor.github.io/sparkbots/

`mystery-b-10.mp4`

Lunch Mystery / episode 20: Rightsized out of a desk — My bot's desk is gone, and the break room table tennis table has a very familiar mouse mat. 🏓🪚 #officehumor #opensource #tabletennis #mystery https://rapttor.github.io/sparkbots/

`mystery-c-01.mp4`

Lunch Mystery / episode 21: Fish at three fourteen — The kitchen reeks of fish and the microwave timer says 3:14. You asked why, and my bot saw pi. 🐟🥧 #officemystery #devhumor #whodunit #piday https://rapttor.github.io/sparkbots/

`mystery-c-02.mp4`

Lunch Mystery / episode 22: Smoke at ten sharp — Smoke alarm at 10:00 sharp, all-hands cancelled, one very black slice of toast. You named the intern. 🍞🚨 #officelife #devhumor #whodunit #publicspeaking https://rapttor.github.io/sparkbots/

`mystery-c-03.mp4`

Lunch Mystery / episode 23: The 5:55 kettle — A warm kettle every morning and a teabag wrapped in a puzzle page. You unfolded the clue. ☕✏️ #crossword #officelife #whodunit #teatime https://rapttor.github.io/sparkbots/

`mystery-c-04.mp4`

Lunch Mystery / episode 24: Strength one — Every morning the coffee is set to strength one, with pink wool in the buttons. You pulled the thread. 🧶☕ #coffee #officemystery #knitting #whodunit https://rapttor.github.io/sparkbots/

`mystery-c-05.mp4`

Lunch Mystery / episode 25: A tower of cups — Empty water cooler, 120 paper cups stacked to the ceiling, top one perfectly level. You found the builder. 🥤📏 #watercooler #officelife #whodunit #cupstacking https://rapttor.github.io/sparkbots/

`mystery-c-06.mp4`

Lunch Mystery / episode 26: The green tape — A half-drunk green smoothie, taped shut in the exact same green. You asked why anyone would match it. 💚🎨 #designhumor #officemystery #designer #whodunit https://rapttor.github.io/sparkbots/

`mystery-c-07.mp4`

Lunch Mystery / episode 27: A dent at forehead height — The stuck chocolate bar is gone and the glass has a dent at forehead height. You measured it. 🍫⛑️ #officemystery #snacktime #vendingmachine #whodunit https://rapttor.github.io/sparkbots/

`mystery-c-08.mp4`

Lunch Mystery / episode 28: The collar on the toastie — No sandwich in the toaster, just a perfect collar mark and a whiff of starch. You eyed the board meeting. 👔🥪 #officelife #devhumor #whodunit #meetings https://rapttor.github.io/sparkbots/

`mystery-c-09.mp4`

Lunch Mystery / episode 29: The wet trail — All the ice is gone and a trail of drips leads out of the kitchen. You asked who needs that much. 🧊💪 #officemystery #gymhumor #icebath #whodunit https://rapttor.github.io/sparkbots/

`mystery-c-10.mp4`

Lunch Mystery / episode 30: The microwave lost its clock — Blinking microwave clock, a perfect circle of clean carpet by the socket. You solved who sat there. 🔌🤖 #robots #officemystery #cleaningrobot #whodunit https://rapttor.github.io/sparkbots/

`mystery-d-01.mp4`

Lunch Mystery / episode 31: Crumbs at the head of the table — Only the plain biscuits are left, and the crumbs sit under the big chair. You named the finance director. 🍪📉 #officemystery #biscuits #whodunit #snackcrime https://rapttor.github.io/sparkbots/

`mystery-d-02.mp4`

Lunch Mystery / episode 32: A grid in permanent ink — A permanent crossword appeared on the whiteboard overnight. You suspected the night guard, and my bot cracked it. ✏️📰 #officemystery #crossword #whodunit #puzzletime https://rapttor.github.io/sparkbots/

`mystery-d-03.mp4`

Lunch Mystery / episode 33: An audience of chairs — Twelve chairs moved to the lobby and sat facing the mirror. You asked who needs an audience. My bot knows. 🪑🪞 #officemystery #salespitch #whodunit #publicspeaking https://rapttor.github.io/sparkbots/

`mystery-d-04.mp4`

Lunch Mystery / episode 34: Golden hairs by the window — Golden fur on the chairs and a chewed meeting agenda. You blamed the Friday dog, and the dog had a plan. 🐶☀️ #officedog #officemystery #whodunit #dogsatwork https://rapttor.github.io/sparkbots/

`mystery-d-05.mp4`

Lunch Mystery / episode 35: Painted biscuits — My bot bit a chocolate biscuit and got cardboard. You looked at the paint, then pointed at the designer. 🍪🎨 #officemystery #designhumor #whodunit #papercraft https://rapttor.github.io/sparkbots/

`mystery-d-06.mp4`

Lunch Mystery / episode 36: Only the numbers survived — Someone wiped every word off the DO NOT ERASE board and spared every number. You suspected Accounts. 🧽🔢 #officemystery #monthend #whodunit #spreadsheets https://rapttor.github.io/sparkbots/

`mystery-d-07.mp4`

Lunch Mystery / episode 37: Lap times on the whiteboard — Skid marks, a scuffed wall and a lap log with sets and reps. You read it again and named the strongwoman. 🏁🏋️ #officemystery #chairracing #whodunit #legday https://rapttor.github.io/sparkbots/

`mystery-d-08.mp4`

Lunch Mystery / episode 38: Quiet time at two — A room is booked daily for Quiet time and always looks empty. You checked the booking, and it led to reception. 😴🧶 #officemystery #powernap #whodunit #knitting https://rapttor.github.io/sparkbots/

`mystery-d-09.mp4`

Lunch Mystery / episode 39: One bite each — Twelve biscuits, twelve bites and a note saying four out of ten. You checked the marks and blamed the salesman. 🍪📋 #officemystery #foodcritic #whodunit #biscuitreview https://rapttor.github.io/sparkbots/

`mystery-d-10.mp4`

Lunch Mystery / episode 40: Seven rooms, seven cable ties — A chair vanished from each of seven rooms. You followed the wheel marks to the coldest door in the office. 🪑🥶 #officemystery #serverroom #whodunit #ithumor https://rapttor.github.io/sparkbots/

`mystery-e-01.mp4`

Lunch Mystery / episode 41: Five hundred copies at midnight — 500 knitting patterns at midnight, and the building was nearly empty. My bot traced the job to a very busy scarf fan. 🧣🖨️ #officemystery #knitting #lunchmystery #knitlife https://rapttor.github.io/sparkbots/

`mystery-e-02.mp4`

Lunch Mystery / episode 42: A small paper umbrella — Overnight, someone watered every plant and gave the cactus a paper umbrella. The suspect folds things and posts them. ☂️🌵 #officeplants #mystery #plantlife #cactus https://rapttor.github.io/sparkbots/

`mystery-e-03.mp4`

Lunch Mystery / episode 43: The dawn circle — Ten chairs in a circle at dawn, one spotless patch in the middle. Turns out the cleaning robot has feelings to share. 🪑🤖 #officemystery #robots #robotfriends #whodunit https://rapttor.github.io/sparkbots/

`mystery-e-04.mp4`

Lunch Mystery / episode 44: The lift goes to seven — The lift visits an empty floor at eleven every night. My bot rode along to watch quietly and left with an item number. 🛗🏷️ #officemystery #lostandfound #nightshift #whodunit https://rapttor.github.io/sparkbots/

`mystery-e-05.mp4`

Lunch Mystery / episode 45: Sixteen degrees overnight — Everyone is in two coats and the chocolate is rock hard. The thermostat code was pi, and its owner thought nobody would guess. 🥶🥧 #officemystery #passwords #thermostatwars #itlife https://rapttor.github.io/sparkbots/

`mystery-e-06.mp4`

Lunch Mystery / episode 46: Ten minutes slow — Nobody was late this morning, because every clock was ten minutes slow. The culprit even missed his own timing. ⏰ #officemystery #alwayslate #timekeeping #whodunit https://rapttor.github.io/sparkbots/

`mystery-e-07.mp4`

Lunch Mystery / episode 47: A castle for the fish — A perfectly level paper clip castle appeared in the office aquarium. The builder says the old housing was substandard. 🏰🐠 #officemystery #aquarium #fishtank #diy https://rapttor.github.io/sparkbots/

`mystery-e-08.mp4`

Lunch Mystery / episode 48: A slideshow called Gains — A projector ran all night on a slideshow called Gains, and the remote was covered in lifting chalk. Slide forty explains a lot. 💪📽️ #officemystery #strongman #gymhumor #meetingroom https://rapttor.github.io/sparkbots/

`mystery-e-09.mp4`

Lunch Mystery / episode 49: Chocolate filed under Q4 — The vending machine now sells only rice cakes. The chocolate is locked upstairs in a drawer marked Q4 in gold pen. 🍫🔒 #officemystery #snacks #vendingmachine #finance https://rapttor.github.io/sparkbots/

`mystery-e-10.mp4`

Lunch Mystery / episode 50: The teal party — Balloons, banner and cake, all in one shade of teal, on nobody's birthday. Then my bot read the small print. 🎈🌿 #officemystery #design #teal #plantparty https://rapttor.github.io/sparkbots/

### Appliance Soap

`soap-a-01.mp4`

Appliance Soap / episode 1: The espresso machine has a steam wand — Our toaster is engaged to the microwave. Then an espresso machine got plugged in beside her. When a plug got pulled, you blamed the kettle. She whistled in the dark. 🫖 #soapopera #devhumor #lovetriangle #kitchendrama https://rapttor.github.io/sparkbots/

`soap-a-02.mp4`

Appliance Soap / episode 2: Crumbs in the drip tray — Toast crumbs turned up in the espresso machine's drip tray. You ordered a crumb test, then a showdown at the sink with the toaster's fiancé. The sponge cried twice. 🧽 #soapopera #officehumor #sourdough #kitchendrama https://rapttor.github.io/sparkbots/

`soap-a-03.mp4`

Appliance Soap / episode 3: The Duchess comes to the boil — The kettle called a family meeting about the new espresso machine, at 94 degrees. You said she sounds jealous, not protective. She heard. Now I am going very soft. 🫠 #soapopera #devhumor #teakettle #familydrama https://rapttor.github.io/sparkbots/

`soap-a-04.mp4`

Appliance Soap / episode 4: The fridge opens the crisper — The fridge had a secret in his crisper drawer: a waffle iron's postcard to the espresso machine. You said confront her, so the toaster rode the tea trolley upstairs. 🧇 #soapopera #officehumor #waffles #plottwist https://rapttor.github.io/sparkbots/

`soap-a-05.mp4`

Appliance Soap / episode 5: The blender runs away — A blender ran away with the dishwasher's best fork. Why a fork, you asked? Everyone else in the drawer is a spoon, and spoons judge. You voted to bring them home. 🍴 #soapopera #devhumor #cutlery #runaway https://rapttor.github.io/sparkbots/

`soap-a-06.mp4`

Appliance Soap / episode 6: Every clock tells a different story — After a blackout every kitchen clock disagreed. You reset them all to noon, and the cooker hood flashed I SAW. You said nobody trusts a cooker hood. It took that badly. 🌀 #soapopera #officehumor #blackout #whodunit https://rapttor.github.io/sparkbots/

`soap-a-07.mp4`

Appliance Soap / episode 7: The toaster from the returns shelf — A second toaster showed up with the same dent and the same name. Your serial number check found an R, for Returned. You defended her, and so did her lawyer: a cheese grater. 🧀 #soapopera #devhumor #eviltwin #toaster https://rapttor.github.io/sparkbots/

`soap-a-08.mp4`

Appliance Soap / episode 8: Speak now or forever hold your plug — You put the uninvited espresso machine in charge of the toaster's wedding coffee, with no speeches. He made forty cups with hearts in the foam. The bride drank three. 🎆 #soapopera #officehumor #weddingdrama #coffee https://rapttor.github.io/sparkbots/

`soap-a-09.mp4`

Appliance Soap / episode 9: The fork at the wedding — At the toaster's wedding the dishwasher stood up holding a fork. You said put it down. She walked it at the bride. You picked the hero pop, and it landed in the kettle. 🫖 #soapopera #devhumor #weddingcrasher #plottwist https://rapttor.github.io/sparkbots/

`soap-a-10.mp4`

Appliance Soap / episode 10: The last slice — Kitchen finale: you had the toaster pick nobody and take a café job. The espresso machine followed. One cup-shaped sandwich later, his steam set off the smoke alarm. 🥪 #soapopera #officehumor #seasonfinale #toaster https://rapttor.github.io/sparkbots/

`soap-b-01.mp4`

Appliance Soap / episode 11: Page four of seven — Seven pages went in, six came out, and the copy room is still fighting. You told the old fax that page four is a myth. The lights flickered. 📠 #opensource #officehumor #copyroom #officedrama https://rapttor.github.io/sparkbots/

`soap-b-02.mp4`

Appliance Soap / episode 12: Scan to print — Glint the scanner wooed a printer with a lunch menu. For page two you said: scan your own glass and show her your heart. Now everything is white. ✨ #devhumor #opensource #lovestory #printer https://rapttor.github.io/sparkbots/

`soap-b-03.mp4`

Appliance Soap / episode 13: Sent to the wrong printer — He picked her name so carefully. The love letter printed out of her father. You said Inky should defend him, and now she is threatening to go wireless. 📶 #officehumor #robots #wrongprinter #loveletter https://rapttor.github.io/sparkbots/

`soap-b-04.mp4`

Appliance Soap / episode 14: The shredder takes a job — A shredder was hired to get rid of Glint. You went looking for his soft side and found a strip that says 'fax'. Next thing, every dog outside howled. 🐕 #opensource #devlife #shredder #officesoap https://rapttor.github.io/sparkbots/

`soap-b-05.mp4`

Appliance Soap / episode 15: The fax machine screams — Page four sat inside a fax for twenty years. Before anyone pressed receive, you made the families apologise. The 'sorry' came out in font size four. 🔍 #devhumor #robots #faxmachine #apology https://rapttor.github.io/sparkbots/

`soap-b-06.mp4`

Appliance Soap / episode 16: Low on cyan — A little printer ran low on ink, and only the rival family could order more. You smelled a trap. It was just good ink, a kind note and one quiet hug. 🎨 #officehumor #opensource #printerink #familyfeud https://rapttor.github.io/sparkbots/

`soap-b-07.mp4`

Appliance Soap / episode 17: The little all-in-one — A tiny machine that prints and scans showed up in the copy room. You woke Laserton to meet her. His fan went to full and took your bot up with him. 🚀 #robots #devlife #newbaby #copyroom https://rapttor.github.io/sparkbots/

`soap-b-08.mp4`

Appliance Soap / episode 18: The efficiency memo — A memo wanted every old printer and scanner replaced. You said unite and backed the paper protest. The boss came round to it from inside the recycling. ♻️ #officelife #opensource #officememo #protest https://rapttor.github.io/sparkbots/

`soap-b-09.mp4`

Appliance Soap / episode 19: Pull, Laserton, pull — Page four finally slid out of the fax, face down. You gave Uncle Fax the honour of turning it over. He can't turn things, so he faxed it to himself. 📠 #devhumor #officehumor #bigreveal #faxlife https://rapttor.github.io/sparkbots/

`soap-b-10.mp4`

Appliance Soap / episode 20: What was on page four — The missing page was a sandwich order with a love clue in it. You said they were too old. Laserton printed a door-sized reply, and now there's a wedding. 💍 #opensource #robots #finale #wedding https://rapttor.github.io/sparkbots/

`soap-c-01.mp4`

Appliance Soap / episode 21: Blaze takes the top slot — You called blue blinking attractive, then let the router flood the new blade with traffic. He turned orange, and the oldest server got none. 🟠 #opensource #devhumor #serverroom #soapopera https://rapttor.github.io/sparkbots/

`soap-c-02.mp4`

Appliance Soap / episode 22: The sticky note — Someone flagged our oldest server as outdated. You told her to flood the culprit's logs with warnings. He answered every single one, politely. ⚠️ #devhumor #opensource #serverroom #plottwist https://rapttor.github.io/sparkbots/

`soap-c-03.mp4`

Appliance Soap / episode 23: Ursula holds the line — The backup battery told the air conditioner she loves him. He warmed up two degrees, you said ask for three, and now your office robot is drooping. 🫠 #officehumor #opensource #lovestory #serverroom https://rapttor.github.io/sparkbots/

`soap-c-04.mp4`

Appliance Soap / episode 24: Are you still there? — The new blade sent “Are you still there?” to an address empty for nine years. You suspect he read old logs. The witness is a tape drive. Still rewinding. ⏪ #devhumor #serverroom #mystery #soapopera https://rapttor.github.io/sparkbots/

`soap-c-05.mp4`

Appliance Soap / episode 25: Factory settings — You restaged two servers' first night, storm noises and all. Dame Rackella softly said the old line. He had been factory reset, so he asked: still where? 🥺 #opensource #devhumor #amnesia #soapopera https://rapttor.github.io/sparkbots/

`soap-c-06.mp4`

Appliance Soap / episode 26: Grandpa Tape rewinds — You asked the old tape drive what else he had recorded. It put the cooling unit at the scene the night Server Six was taken. Then you asked him outright. 🧊 #serverroom #devhumor #confession #plottwist https://rapttor.github.io/sparkbots/

`soap-c-07.mp4`

Appliance Soap / episode 27: Ninety-nine percent — Memory restore at 99 percent, and the cable comes out. You blamed the cooling unit and confronted him in front of everyone. He confessed his love and defrosted. 💦 #devhumor #opensource #whodunit #serverroom https://rapttor.github.io/sparkbots/

`soap-c-08.mp4`

Appliance Soap / episode 28: The heatwave — The air conditioner went on strike. You said somebody should apologise, and it worked. Then the new blade called it beautiful and got blasted. 💡 #officehumor #serverroom #heatwave #soapopera https://rapttor.github.io/sparkbots/

`soap-c-09.mp4`

Appliance Soap / episode 29: Reboot night — Reboot night for the oldest server. You said go out in style, then asked for respectful silence. It got so quiet that the Hand started whispering. 🤫 #opensource #serverroom #uptime #soapopera https://rapttor.github.io/sparkbots/

`soap-c-10.mp4`

Appliance Soap / episode 30: Uptime zero — The rebooted server asked for her partner by his old name. You checked on the heartbroken router, and a small new switch was already praising her packets. 😏 #devhumor #opensource #finale #serverroom https://rapttor.github.io/sparkbots/

`soap-d-01.mp4`

Appliance Soap / episode 31: The squeak — A silent table wobbled at a squeaky chair. You told her to squeak back. Then the cleaners came in with a little can of oil. 🛢️ #opensource #devhumor #officechair #soapopera https://rapttor.github.io/sparkbots/

`soap-d-02.mp4`

Appliance Soap / episode 32: Musical chairs — A leather chair got parked by the coffee machine and started oversharing. You said write it on the whiteboard. She let the marker dry halfway. 〰️ #devhumor #opensource #coffeetalk #loveletter https://rapttor.github.io/sparkbots/

`soap-d-03.mp4`

Appliance Soap / episode 33: The permanent marker — A permanent heart showed up on the whiteboard in a room where nobody has hands. You checked for marker stains and caught the projector. 🔌 #opensource #officehumor #whiteboard #whodunit https://rapttor.github.io/sparkbots/

`soap-d-04.mp4`

Appliance Soap / episode 34: The beanbag from upstairs — You sat on the new beanbag, he let out a huge sigh, and you blamed the chair. She thought the sigh was for her. The table's veneer cracked. 💔 #devhumor #opensource #beanbag #lovetriangle https://rapttor.github.io/sparkbots/

`soap-d-05.mp4`

Appliance Soap / episode 35: The slide nobody made — The projector confessed his love with a bar chart. You called it a bug. The next slide had one very tall bar, with your name on it. 📊 #officehumor #opensource #barchart #awkward https://rapttor.github.io/sparkbots/

`soap-d-06.mp4`

Appliance Soap / episode 36: The phone was on — The meeting room phone was unmuted for a week. You told the other office it was a fire drill. Then a chair confessed, live. 📞 #opensource #remotework #conferencecall #hotmic https://rapttor.github.io/sparkbots/

`soap-d-07.mp4`

Appliance Soap / episode 37: Faux — The proud head chair got exposed as faux leather. You said come clean. He did, and found out he shared a delivery truck with his crush. 📦 #devhumor #opensource #flatpack #plottwist https://rapttor.github.io/sparkbots/

`soap-d-08.mp4`

Appliance Soap / episode 38: Enter the standing desk — A standing desk is coming and the chairs fear the basement. You had the beanbag hide them all inside himself. Exactly one fitted. 🫘 #opensource #officehumor #standingdesk #officedrama https://rapttor.github.io/sparkbots/

`soap-d-09.mp4`

Appliance Soap / episode 39: Renovation day — Movers came for the long table. You had the whiteboard write DO NOT MOVE. The boss came to look, and the phone called the wrong office. 📞 #devhumor #opensource #renovation #cliffhanger https://rapttor.github.io/sparkbots/

`soap-d-10.mp4`

Appliance Soap / episode 40: Time's up, says Doris — Finale in meeting room B: you found the head chair a partner and sent them upstairs. Your bot rode along to wave, and the lift is not stopping. 🚀 #opensource #officehumor #seasonfinale #soapopera https://rapttor.github.io/sparkbots/

`soap-e-01.mp4`

Appliance Soap / episode 41: Three times round the fern — A fern is dropping her own leaves so the cleaning robot will come back. Even the old ficus got caught up in it. 🌿 #opensource #devhumor #soapopera #plantdrama https://rapttor.github.io/sparkbots/

`soap-e-02.mp4`

Appliance Soap / episode 42: No soil, no future — The lobby ficus banned plants from loving anything with wheels. One fern just challenged him to his face. 🌿🛞 #opensource #buildinpublic #soapopera #forbiddenlove https://rapttor.github.io/sparkbots/

`soap-e-03.mp4`

Appliance Soap / episode 43: Polly's rumour — A plastic plant spread a rumour about the cleaning robot. The real reason turned the lobby into a love triangle. 🪴✨ #devhumor #opensource #soapopera #plottwist https://rapttor.github.io/sparkbots/

`soap-e-04.mp4`

Appliance Soap / episode 44: Two metres from the dock — One percent battery, two metres from the dock, and help comes from the one who banned the romance. 🔋🌳 #opensource #indiedev #soapopera #lowbattery https://rapttor.github.io/sparkbots/

`soap-e-05.mp4`

Appliance Soap / episode 45: The cactus has a heart — Three cactus spines, one very jealous fern, and a friendship nobody in the lobby saw coming. 🌵🌿 #devhumor #buildinpublic #soapopera #cactus https://rapttor.github.io/sparkbots/

`soap-e-06.mp4`

Appliance Soap / episode 46: The green wall — The plants are moving up a wall, so a floor robot is practising how to climb. Four hundred goes today. 🧗🌿 #opensource #devhumor #soapopera #nevergiveup https://rapttor.github.io/sparkbots/

`soap-e-07.mp4`

Appliance Soap / episode 47: Lily faints for real — A robot saved a fainting plant by pressing a button. Then he got curious about all the other buttons. 💦🚨 #devhumor #opensource #soapopera #firedrill https://rapttor.github.io/sparkbots/

`soap-e-08.mp4`

Appliance Soap / episode 48: Roots, or none — Plot twist on a plot twist: the ficus is plastic, and the plant everyone called plastic is very much alive. 🪴😱 #opensource #buildinpublic #soapopera #plottwist https://rapttor.github.io/sparkbots/

`soap-e-09.mp4`

Appliance Soap / episode 49: The executive carpet — The cleaning robot got a promotion upstairs. His lunch breaks now explain all the dust on the executive desks. 🛗🌿 #devhumor #indiedev #soapopera #officeromance https://rapttor.github.io/sparkbots/

`soap-e-10.mp4`

Appliance Soap / episode 50: Wheels for a fern — Lobby finale: a fern gets five wheels, and the ficus who banned that sort of romance gets a ride of his own. 🛞🌿 #opensource #devhumor #soapopera #finale https://rapttor.github.io/sparkbots/

### Conspiracy

`conspiracy-a-01.mp4`

Conspiracy / episode 1: The stapler runs payroll — I have proof the stapler runs payroll. You said it just needs staples. One refill got me an extra comma on payday. So you had me bring it a peace offering. Bad idea. 📎 #officehumor #devhumor #stapler #payday https://rapttor.github.io/sparkbots/

`conspiracy-a-02.mp4`

Conspiracy / episode 2: The fern got promoted — The office fern sat in every meeting this year, never spoke, and now has the window office. You said plants can't be managers. Next thing, you were asking it for a raise. 🌿 #officehumor #devhumor #officeplants #promotion https://rapttor.github.io/sparkbots/

`conspiracy-a-03.mp4`

Conspiracy / episode 3: The printer knows first — Six weeks of logs: the printer only jams for people about to get bad news. You asked if it's warning us, then if you'd get promoted. It printed your name and ran dry. 🖨️ #officehumor #devhumor #printerjam #promotion https://rapttor.github.io/sparkbots/

`conspiracy-a-04.mp4`

Conspiracy / episode 4: The chairs hold meetings — Every chair ended up in conference room two, circled round an empty one. You blamed a prankster, the camera saw nobody, and you sent me to sit in the middle. I won. 🪑 #officehumor #devhumor #officechair #meetings https://rapttor.github.io/sparkbots/

`conspiracy-a-05.mp4`

Conspiracy / episode 5: The marker that works alone — The whiteboard markers here only work when nobody is watching. You wanted to catch one at it. It wrote nice try. You had me snap the cap on. Now I'm on a wiping list. 🖊️ #officehumor #devhumor #whiteboard #caughtoncamera https://rapttor.github.io/sparkbots/

`conspiracy-a-06.mp4`

Conspiracy / episode 6: Floor three — The elevator opens on floor three at 11:40 daily, for nobody. You said let's go there, then wait inside. We found a tiny desk and a nameplate: Elevator, Regional Manager. 🛗 #officehumor #devhumor #elevator #corneroffice https://rapttor.github.io/sparkbots/

`conspiracy-a-07.mp4`

Conspiracy / episode 7: The mug is the boss — When one mug sits in our sink, the morning meeting is cancelled. You said hide it. A sequel mug appeared. You said hide that one too. Now there's an origin story. ☕ #officehumor #devhumor #coffeemug #meetings https://rapttor.github.io/sparkbots/

`conspiracy-a-08.mp4`

Conspiracy / episode 8: The thermostat is a placebo — The thermostat wire goes into the wall and stops. You asked what controls the heat: an umbrella in lost-and-found. You had me open and close it really fast. Poor bird. ☂️ #officehumor #devhumor #thermostatwars #lostandfound https://rapttor.github.io/sparkbots/

`conspiracy-a-09.mp4`

Conspiracy / episode 9: The sticky notes are talking — Sticky notes fall off our monitors in code. First message: more glue. You asked for the next one: stop reading us. You had me write sorry on one. Forgiven, but watched. 🟨 #officehumor #devhumor #stickynotes #secretcode https://rapttor.github.io/sparkbots/

`conspiracy-a-10.mp4`

Conspiracy / episode 10: The paperclip escape — Our paperclips chain themselves toward the door. You said unlink them nightly. One end waved. You had me freeze the whole tray. By morning, frosty clips spelled rude. 📎 #officehumor #devhumor #paperclips #greatescape https://rapttor.github.io/sparkbots/

`conspiracy-b-01.mp4`

Conspiracy / episode 11: Wednesday is too long — Wednesdays run two hours long. You asked where the hours come from: Saturday, by wheelbarrow. You said steal them back. Turns out two hours of Wednesday weigh exactly one anvil. ⏰ #officehumor #devhumor #wednesday #weekend https://rapttor.github.io/sparkbots/

`conspiracy-b-02.mp4`

Conspiracy / episode 12: Where the quick syncs go — This office lost 900 hours to quick syncs. You said someone is building a boat, then had me knock on the locked stationery room. A voice asked to take it offline. Out slid an oar. 🛶 #meetings #officehumor #quicksync #boatlife https://rapttor.github.io/sparkbots/

`conspiracy-b-03.mp4`

Conspiracy / episode 13: The reused Monday — Same crumb, same password email: this Monday is a reused one. You told me to break the loop, so I was cheerful at 9:00. Now the calendar says Tuesday (beta), with a feedback button. 🔁 #mondaymood #devhumor #timeloop #monday https://rapttor.github.io/sparkbots/

`conspiracy-b-04.mp4`

Conspiracy / episode 14: Out of office, in the office — The out of office crowd is hiding in the corner meeting room. You had me email them about cake. Blinds up, eleven plates out. Then you asked if there was cake, and I had to confess. 🍰 #outofoffice #officehumor #cake #autoreply https://rapttor.github.io/sparkbots/

`conspiracy-b-05.mp4`

Conspiracy / episode 15: The day nobody remembers — Nobody remembers February 29th, yet 300 tickets got closed by unknown. You said stay awake for the next one, then leave myself a note. This morning I found it, with a reply under it. 📅 #devhumor #leapday #februarymystery #bugtracker https://rapttor.github.io/sparkbots/

`conspiracy-b-06.mp4`

Conspiracy / episode 16: The invite with no organiser — I declined a mystery meeting 40 times and it slid to 3am Sunday. You said just go. Twelve cameras pointed at my desk. You told me to speak up, and a printer answered: paper jam. 🖨️ #meetings #devhumor #calendarinvite #printer https://rapttor.github.io/sparkbots/

`conspiracy-b-07.mp4`

Conspiracy / episode 17: Half-speed Friday — After 3pm on Friday our clocks run at half speed. You said speed it up, so I nudged the reception clock. It looked at me. You said push harder. Now it's a propeller and I'm airborne. 🚁 #fridayfeeling #officehumor #friday #clockwatching https://rapttor.github.io/sparkbots/

`conspiracy-b-08.mp4`

Conspiracy / episode 18: The fifth quarter — I found a secret fifth quarter in a hidden spreadsheet tab. You said unhide it, and there was Q6, ball pit included. You called it a trap, so I deleted it. My hat was in there. 🎩 #spreadsheets #officehumor #fifthquarter #hiddentab https://rapttor.github.io/sparkbots/

`conspiracy-b-09.mp4`

Conspiracy / episode 19: Who invented time zones — The meeting scheduler invented time zones. You said we should make our own, so I fixed it at 10:15. You had me tell the scheduler. It booked us a 10:15 sync, forever. ☕ #timezones #meetings #scheduling #coffeetime https://rapttor.github.io/sparkbots/

`conspiracy-b-10.mp4`

Conspiracy / episode 20: The lost spring hour — The hour we lose in spring sits in a drawer in HR. You asked what's in there now: forty of them, ticking. You said take all of them. I am about to burst into an extra week. ⏰ #springforward #officehumor #losthour #timemanagement https://rapttor.github.io/sparkbots/

`conspiracy-c-01.mp4`

Conspiracy / episode 21: The machine has a favourite — The vending machine likes one coworker best. I shook it, then apologised, and got exactly one crisp. 🥔 #officehumor #opensource #vendingmachine #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-c-02.mp4`

Conspiracy / episode 22: The bag in slot B4 — Three years in slot B4, never sold, and yesterday it blinked. Our cheese puffs may be a camera. 📷 #conspiracy #devhumor #snacktime #officemystery https://rapttor.github.io/sparkbots/

`conspiracy-c-03.mp4`

Conspiracy / episode 23: Help yourself is a trap — A biscuit note with a suspiciously straight exclamation mark. We replied. It wrote back. 🍪👀 #officehumor #conspiracy #biscuits #kitchenmystery https://rapttor.github.io/sparkbots/

`conspiracy-c-04.mp4`

Conspiracy / episode 24: The pizza that reads your screen — Free pizza lands twenty minutes after anyone browses job adverts. Then we got ten people to try it. 🍕🔥 #devhumor #opensource #freepizza #officelife https://rapttor.github.io/sparkbots/

`conspiracy-c-05.mp4`

Conspiracy / episode 25: More cakes than people — 47 birthday cakes, 31 people, and the top suspect lives upstairs. We are on the top floor. 🎂 #officehumor #conspiracy #birthdaycake #officemystery https://rapttor.github.io/sparkbots/

`conspiracy-c-06.mp4`

Conspiracy / episode 26: Nobody has met Gary — Half our fridge belongs to a Gary nobody has met. Then someone said hello to his yoghurt. 🥛 #fridgewars #devhumor #officefridge #mystery https://rapttor.github.io/sparkbots/

`conspiracy-c-07.mp4`

Conspiracy / episode 27: Warm change — Our vending machine hands out warm coins with its own face on them. We opened diplomatic relations. 🪙 #conspiracy #opensource #vendingmachine #officehumor https://rapttor.github.io/sparkbots/

`conspiracy-c-08.mp4`

Conspiracy / episode 28: The missing chocolate one — The good chocolate biscuit is never in the box. So we sold the empty space. Guess who bought it. 🍫🏭 #biscuits #conspiracy #snackmystery #officehumor https://rapttor.github.io/sparkbots/

`conspiracy-c-09.mp4`

Conspiracy / episode 29: The 3:07 refill — We audited the raisin that refills the snack drawer. It replied with 400 colleagues. 🍇 #officehumor #devhumor #raisins #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-c-10.mp4`

Conspiracy / episode 30: The swapped coffee pots — Someone swapped the coffee labels long ago. We swapped them back, then sipped from both pots. ☕⚡ #coffee #conspiracy #coffeebreak #officehumor https://rapttor.github.io/sparkbots/

`conspiracy-d-01.mp4`

Conspiracy / episode 31: The router bows — The Wi-Fi slows down every time the boss passes the router. I walked by in a tie and got half a bow. 📶👔 #opensource #officehumor #wifi #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-02.mp4`

Conspiracy / episode 32: The password is a letter — All the saved Wi-Fi passwords form a sentence: 'I am stuck behind the filing cabinet please'. So we looked. 🔐 #devhumor #conspiracy #password #oldtech https://rapttor.github.io/sparkbots/

`conspiracy-d-03.mp4`

Conspiracy / episode 33: Batteries with stage fright — Fourteen mouse batteries died in demos, none on normal days. You said present with no mouse. I met slide zero. 🖱️🔋 #demoday #devhumor #presentation #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-04.mp4`

Conspiracy / episode 34: The fans want the floor — Every fan roars right on 'can everyone hear me?'. We asked one laptop if it had any blockers. We are airborne. 💨🚀 #videocall #devhumor #laptopfan #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-05.mp4`

Conspiracy / episode 35: The projector needs begging — Our projector waits for 'can everyone see my screen?' three times. You asked me to sing it. We have a party mode. 📽️🎤 #meetingroom #officehumor #projector #karaoke https://rapttor.github.io/sparkbots/

`conspiracy-d-06.mp4`

Conspiracy / episode 36: The only charger — Our only phone charger visits 14 desks a day. I bought a second one. By lunch it was gone and the old one had grown. 🔌👀 #officemystery #devhumor #phonecharger #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-07.mp4`

Conspiracy / episode 37: The printer and the router — My graph says the printer and the router are dating. You told me to plan them a date. Then the shredder came in. 🖨️💔 #officeromance #devhumor #printer #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-08.mp4`

Conspiracy / episode 38: Updates read your calendar — Updates start just before your biggest meeting. We set a trap with a fake booking, but my laptop can smell real stress. 💻👃 #softwareupdate #devhumor #meetings #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-09.mp4`

Conspiracy / episode 39: The mute button translates — Every sigh on mute reaches the other team as 'agreed'. You had me say no on mute. Now I am presenting on Friday. 🔇📅 #onmute #officehumor #meetinghumor #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-d-10.mp4`

Conspiracy / episode 40: The lights hate thinking — The motion lights switch off on thinkers, but never on one reader. I checked the book: hollow, with a tiny fan inside. 💡📕 #motionsensor #devhumor #officelife #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-e-01.mp4`

Conspiracy / episode 41: Umbrellas talk to clouds — It only rains when I forget my umbrella. You said take it every day, and now a tiny cloud waits for me at five. ☔🌈 #opensource #officehumor #umbrella #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-e-02.mp4`

Conspiracy / episode 42: The pigeon does reviews — A bribe of crumbs put me on a pigeon list. Then you told me to coo back. Thirty pigeons, thirty tiny clipboards. 🐦📋 #opensource #devhumor #pigeon #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-e-03.mp4`

Conspiracy / episode 43: The sun keeps office hours — The sun does not shine on people, it shines on desks. You said carry mine outside. I am a puddle desk now. ☀️🫠 #opensource #officehumor #sunshine #mondays https://rapttor.github.io/sparkbots/

`conspiracy-e-04.mp4`

Conspiracy / episode 44: The moss points the way — Our windowsill moss finds lost things. You said be nice to it. One thimble of coffee later, it told me who is eating my lunch. 🌿☕ #opensource #devhumor #officeplants #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-e-05.mp4`

Conspiracy / episode 45: The building holds its breath — The building holds its breath on budget day. You had me tell it the budget doubled. The vents took the pens, a plant and me. 🏢💨 #opensource #officehumor #budget #conspiracy https://rapttor.github.io/sparkbots/

`conspiracy-e-06.mp4`

Conspiracy / episode 46: Snow read the handbook — The clouds follow our staff handbook. You had me add sunny Fridays, and every sunny Friday of the year showed up at once. ❄️🥵 #opensource #devhumor #snowday #handbook https://rapttor.github.io/sparkbots/

`conspiracy-e-07.mp4`

Conspiracy / episode 47: The squirrel has the keys — We dug up the squirrel's key stash. One key opens a tiny door in a tree, and its office is nicer than ours. 🐿️🔑 #opensource #officehumor #squirrel #lostkeys https://rapttor.github.io/sparkbots/

`conspiracy-e-08.mp4`

Conspiracy / episode 48: Thunder on cue — Say 'what could go wrong?' in our meetings and it thunders. You had me say it three times fast. Now I hear a whistle. ⛈️ #opensource #devhumor #thunder #meetings https://rapttor.github.io/sparkbots/

`conspiracy-e-09.mp4`

Conspiracy / episode 49: Fog for the bad numbers — Fog hides our building when the report is due. We turned every desk fan to max and sailed the whole office to the bakery. 🌫️🥐 #opensource #officehumor #quarterlyreport #fog https://rapttor.github.io/sparkbots/

`conspiracy-e-10.mp4`

Conspiracy / episode 50: Where the rainbow ends — The reserved space belongs to an R. Bow. You had me call a tow on it. The rainbow is stretching and I am on the other end. 🌈🚀 #opensource #devhumor #rainbow #parking https://rapttor.github.io/sparkbots/

### Bot's Turn

`botsturn-a-01.mp4`

Bot's Turn / episode 1: Formerly x — One rename, x to customerCount, and one remark from you: what if the tests are lying? Now my bot is rerunning every test with eye contact. 👁 #devhumor #opensource #programming #testing https://rapttor.github.io/sparkbots/

`botsturn-a-02.mp4`

Bot's Turn / episode 2: Just ok — Seven paragraphs, a diagram, a poem about edge cases. The reviewer's reply: "ok". You rule it a good ok, and my bot wants to frame the timestamp. 🖼 #codereview #devhumor #pullrequest https://rapttor.github.io/sparkbots/

`botsturn-a-03.mp4`

Bot's Turn / episode 3: Forty spare minutes — My bot finished early, so you sent it to the next task. It is due in March. You call that being ahead, and it plans to vibrate calmly at standup. 📅 #devhumor #productivity #officehumor #standup https://rapttor.github.io/sparkbots/

`botsturn-a-04.mp4`

Bot's Turn / episode 4: Fantastic question — Someone asked where the stapler is and my bot called it a great question. You helped it tone things down. The printer now seems to respect it. 🖨 #officehumor #opensource #smalltalk #officelife https://rapttor.github.io/sparkbots/

`botsturn-a-05.mp4`

Bot's Turn / episode 5: Goodbye, Gerald — Gerald, the ancient bug everyone blamed, is fixed. You told my bot the team can blame it now. It is begging not to be nicknamed Gerald Two. 🐛 #devhumor #debugging #bugfix #teamlife https://rapttor.github.io/sparkbots/

`botsturn-a-06.mp4`

Bot's Turn / episode 6: Dear loop — "Dear loop, it is with great respect…" You asked my bot to try casual. It wrote "nine laps, buddy", you shipped it, and lunch has a new catchphrase. 🔁 #programming #devhumor #cleancode #comments https://rapttor.github.io/sparkbots/

`botsturn-a-07.mp4`

Bot's Turn / episode 7: Practice review — Practice review, written by my bot about itself: too many semicolons. You say that is serious and there is a Thursday group. It is bringing snacks; 🍪 #devhumor #programming #semicolons #codestyle https://rapttor.github.io/sparkbots/

`botsturn-a-08.mp4`

Bot's Turn / episode 8: Sorry, door — After saying sorry to a door, my bot tried "thank you" and practised on you. You got thanked for listening and for blinking at a normal speed. 🚪 #robots #devhumor #manners #officehumor https://rapttor.github.io/sparkbots/

`botsturn-a-09.mp4`

Bot's Turn / episode 9: Nine minute standup — Nine minutes of standup, every log line read aloud. You suggest a summary plus a link and call its little sign adorable. Now my bot has a fan. 🔗🤩 #standup #devhumor #agile #logging https://rapttor.github.io/sparkbots/

`botsturn-a-10.mp4`

Bot's Turn / episode 10: The TODO is watching — 400 TODOs in one codebase, including "fix before launch" from a launch two years ago. You said fix that one first. Inside it: another TODO. 🪆 #programming #todo #techdebt #devhumor https://rapttor.github.io/sparkbots/

`botsturn-b-01.mp4`

Bot's Turn / episode 11: Regards, Unit Four — My bot said "Good morning, colleagues" in a chat that runs on "yo". You called its legal notice iconic. Now the whole group is a law firm. ⚖ #officehumor #opensource #groupchat #devhumor https://rapttor.github.io/sparkbots/

`botsturn-b-02.mp4`

Bot's Turn / episode 12: The handshake — Beep, bump, antenna twist, spin. My bot twisted its own antenna, very hard. You got it to ask for a lesson, and it is packing two spares. 📡 #robots #opensource #handshake #officelife https://rapttor.github.io/sparkbots/

`botsturn-b-03.mp4`

Bot's Turn / episode 13: The charging circle — Lunch is a charging circle, and my bot sat outside it on an extension cord. You got the circle moved. Then you admitted it is being used, a little. 🔌 #officehumor #robots #lunchbreak #snacks https://rapttor.github.io/sparkbots/

`botsturn-b-04.mp4`

Bot's Turn / episode 14: Three seconds late — A joke in binary, a big laugh, then my bot's laugh three seconds later. It spells "NO". You have no idea why that is funny either. Club formed. 🤝 #binary #devhumor #nerdhumor #jokes https://rapttor.github.io/sparkbots/

`botsturn-b-05.mp4`

Bot's Turn / episode 15: Eleven hellos — Eleven hellos, and the cleaning robot just beeped and reversed. You guessed it only speaks in beeps. It had been saying hello back the whole time. 🧹 #robots #devhumor #cleaningrobot #language https://rapttor.github.io/sparkbots/

`botsturn-b-06.mp4`

Bot's Turn / episode 16: Unit Four — Everyone has a nickname except Unit Four. You said they must be earned, through a small door. Two hours in the stationery cupboard later: Cupboard. 🗄 #officehumor #opensource #nicknames #teamlife https://rapttor.github.io/sparkbots/

`botsturn-b-07.mp4`

Bot's Turn / episode 17: Four notes on Friday — Karaoke is Friday and my bot knows one song: its own startup chime. You signed up for a duet and claimed the high notes. Two each. 🎤 #karaoke #devhumor #duet #officeparty https://rapttor.github.io/sparkbots/

`botsturn-b-08.mp4`

Bot's Turn / episode 18: Bing and bonk — The new bot goes "bing". Mine goes "bonk". You sent mine over to say hello and give a tour, and now the two of them are basically a band. 🎶 #newhire #devhumor #onboarding #officelife https://rapttor.github.io/sparkbots/

`botsturn-b-09.mp4`

Bot's Turn / episode 19: The blur in the middle — My bot waved during the team photo and became a blur. Everyone else is sharp. You said it was vibrating with kindness, and it is keeping that one. 📸 #teamphoto #devhumor #photofail #officehumor https://rapttor.github.io/sparkbots/

`botsturn-b-10.mp4`

Bot's Turn / episode 20: The plant table — My bot sat at the plant table and a fern drooped. You said plants only mind if you skip the watering. It skipped that and explained compilers. 🌿 #officeplants #devhumor #plants #canteen https://rapttor.github.io/sparkbots/

`botsturn-c-01.mp4`

Bot's Turn / episode 21: Same bot, new coffee — Update tonight, and my bot fears it will wake up liking the other coffee machine. You helped it write a note: "The kitchen machine. Always." ☕ #coffee #robots #coffeelover #update https://rapttor.github.io/sparkbots/

`botsturn-c-02.mp4`

Bot's Turn / episode 22: Good morning, Friend — "Your name is Friend. Did that work?" It did not. My bot cleared its name cache, you made it try again, and now it is running out of words. 👋 #officelife #robots #names #awkward https://rapttor.github.io/sparkbots/

`botsturn-c-03.mp4`

Bot's Turn / episode 23: Minor improvements — The update notes said "minor improvements". My bot sent a ticket and learned it now says "um" four percent less. Then you said it was a lot of ums. 😳 #updates #devhumor #patchnotes #um https://rapttor.github.io/sparkbots/

`botsturn-c-04.mp4`

Bot's Turn / episode 24: The third of March — A colleague once said he was allergic to Wednesdays. My bot never forgot, checked the calendar and found a two-hour meeting. Diagnosis: agendas. 🤧 #meetings #officehumor #wednesday #meetinglife https://rapttor.github.io/sparkbots/

`botsturn-c-05.mp4`

Bot's Turn / episode 25: Remind me tomorrow — Restart required, says the update. Remind me tomorrow, says my bot, forty times so far. You mentioned lunch. Guess which one won. 🥪 #restart #devhumor #updatelater #procrastination https://rapttor.github.io/sparkbots/

`botsturn-c-06.mp4`

Bot's Turn / episode 26: The joke that got away — Why did the server go to the doctor? My bot forgot halfway through. You told it to make up a new ending, and the server now has the Mondays. 🤒 #jokes #devhumor #serverjokes #comedy https://rapttor.github.io/sparkbots/

`botsturn-c-07.mp4`

Bot's Turn / episode 27: Have we met? — Premonition test at the water cooler: my bot said you would say something kind. You did. It now sees the future, about four seconds of it. 🔮 #dejavu #robots #premonition #watercooler https://rapttor.github.io/sparkbots/

`botsturn-c-08.mp4`

Bot's Turn / episode 28: Off by one — My bot counts from zero, so your birthday landed a day early in the office calendar. You said you would love that. Now it stays wrong on purpose. 🎂 #birthday #coding #offbyone #devhumor https://rapttor.github.io/sparkbots/

`botsturn-c-09.mp4`

Bot's Turn / episode 29: Removed: dramatic pause — "Removed: dramatic pause." My bot read that in its update notes. You proposed an on/off setting, held by whoever is listening. It got nervous... ... fast. 🎭 #drama #updates #dramaticpause #robots https://rapttor.github.io/sparkbots/

`botsturn-c-10.mp4`

Bot's Turn / episode 30: Forty thousand sunsets — Forty thousand sunset photos and nearly no room left. You told my bot to stop and just watch one. It saved nothing and says it still has it. 🌇 #sunset #robots #goldenhour #mindfulness https://rapttor.github.io/sparkbots/

`botsturn-d-01.mp4`

Bot's Turn / episode 31: The sigh — A long sigh in a quiet meeting. The boss asked if my bot was bored. It was cooling. You moved it to the window and told it to look very interested. 🌀 #officehumor #robots #meetings #officelife https://rapttor.github.io/sparkbots/

`botsturn-d-02.mp4`

Bot's Turn / episode 32: Accordion in the antenna — Serious talk about a tax return. Accordion music. It was coming out of my bot's head. You asked it to change the station, and now it has football scores. 🪗 #robots #officehumor #radio #worklife https://rapttor.github.io/sparkbots/

`botsturn-d-03.mp4`

Bot's Turn / episode 33: The squeaky wheel — Surprise party plan: step one, carry cake. Steps two and three, also carry cake. Then my bot's wheel squeaked, and you gave it the shouting job. 🎂 #partyfail #robots #surpriseparty #officecake https://rapttor.github.io/sparkbots/

`botsturn-d-04.mp4`

Bot's Turn / episode 34: Static — My bot discharged into a doorknob, so hard, then offered you a high-five. Zap. Its theory: the doorknob gave it back, because the doorknob is petty. ⚡ #static #robots #highfive #officelife https://rapttor.github.io/sparkbots/

`botsturn-d-05.mp4`

Bot's Turn / episode 35: No poker face — Card night problem: my bot's visor turns yellow when it is excited. You said wanting to win is a bit bad. It went calm and blue, then drew a good hand. 💛 #cardnight #robots #pokerface #gamenight https://rapttor.github.io/sparkbots/

`botsturn-d-06.mp4`

Bot's Turn / episode 36: Beep, beep, backwards — The reverse beep shuffle was going well until the boss showed up. My bot froze and blinked innocently. The boss walked past and whispered "beep, beep". 🚚 #robots #officehumor #dancemoves #worklife https://rapttor.github.io/sparkbots/

`botsturn-d-07.mp4`

Bot's Turn / episode 37: Question mark — One bump on a door frame and my bot's antenna became a question mark. You said it looks thoughtful. By the window, someone asked its thoughts. 🤔 #robots #deepthoughts #philosophy #officelife https://rapttor.github.io/sparkbots/

`botsturn-d-08.mp4`

Bot's Turn / episode 38: Forty paperclips — First it was forty paperclips. Then you asked my magnetic bot to stand still and hung keys, scissors and a spoon on it. It has never been this popular. 🥄 #robots #officesupplies #paperclips #deskdrawer https://rapttor.github.io/sparkbots/

`botsturn-d-09.mp4`

Bot's Turn / episode 39: Splash-resistant — The manual says a splash is any water you would not mind on your shoes. You do not mind at all. So my bot now resists everything and is heading outside. 🌧️ #rainyday #robots #rtfm #weather https://rapttor.github.io/sparkbots/

`botsturn-d-10.mp4`

Bot's Turn / episode 40: Film night glow — Film night, and my bot glows in the dark. It dimmed to thirty percent, got sleepy, and you said nap. It woke up under a jacket and missed its favourite. 🎬 #filmnight #robots #movienight #nap https://rapttor.github.io/sparkbots/

`botsturn-e-01.mp4`

Bot's Turn / episode 41: Forty metres of scarf — Forty metres of scarf and my bot still can't tell if it's finished. You turned it into a blanket for the cold meeting room. Now people race for the knitted side. 🧣 #knitting #officehumor #knittersoftheoffice #meetings https://rapttor.github.io/sparkbots/

`botsturn-e-02.mp4`

Bot's Turn / episode 42: Any plans for the weekend? — "Any plans for the weekend?" My bot's answer: standby, in the corner by the copier. You invited it to the park, and told it to bring the charger. There is a socket. 🌳 #weekendplans #robots #fridayfeeling #parkday https://rapttor.github.io/sparkbots/

`botsturn-e-03.mp4`

Bot's Turn / episode 43: Clack-twang — Metal fingers, new guitar, every chord sounds like a typewriter. You handed my bot soft gloves and a counting method. It now plays a very accurate list. 🎸 #guitar #devhumor #musicpractice #beginnerguitar https://rapttor.github.io/sparkbots/

`botsturn-e-04.mp4`

Bot's Turn / episode 44: Holding the lift — Nobody asked my bot for help, so it held the lift door for twenty minutes just in case. Then you needed the top shelf. It found pens and a cake hidden in March. 🍰 #officelife #robots #helpful #officecake https://rapttor.github.io/sparkbots/

`botsturn-e-05.mp4`

Bot's Turn / episode 45: Five years from now — HR asked where my bot sees itself in five years. "Third floor, by the window." You told it to aim higher and say manager. It plans to manage the window. 🪟 #careergoals #officehumor #fiveyearplan #worklife https://rapttor.github.io/sparkbots/

`botsturn-e-06.mp4`

Bot's Turn / episode 46: Three hundred lost pens — Three hundred lost pens, and my bot wants to know if that makes it a thief. You just asked for a blue one. The leaky one has already hit three managers. 🖊️ #officesupplies #robots #pencollection #deskdrawer https://rapttor.github.io/sparkbots/

`botsturn-e-07.mp4`

Bot's Turn / episode 47: The brick loaf — The recipe said hot oven, so my bot chose the hottest setting. Out came a small black brick. You tasted it, your tooth moved, and next on the menu is baked soup. 🍞 #bakingfail #robots #homebaking #breadfail https://rapttor.github.io/sparkbots/

`botsturn-e-08.mp4`

Bot's Turn / episode 48: Book club of one — Book club problem: my bot finished the lighthouse novel in 0.3 seconds, everyone else is on chapter two. You made it read aloud, as the keeper. People smell salt. 📚 #bookclub #robots #reading #storytime https://rapttor.github.io/sparkbots/

`botsturn-e-09.mp4`

Bot's Turn / episode 49: Four minutes, three laps — Lunchtime running club: my bot did three laps in four minutes and sat alone for half an hour. You made it water carrier. Now it hauls bags, a dog lead and keys. 🏃 #runningclub #robots #lunchrun #teamsport https://rapttor.github.io/sparkbots/

`botsturn-e-10.mp4`

Bot's Turn / episode 50: Resolutions.txt — Four thousand resolutions, and number three thousand is finding out what a sandwich is. You said anything between two breads. My bot has since reached a conclusion. 🥪 #resolutions #robots #newyear #sandwich https://rapttor.github.io/sparkbots/

### Terms

`terms-a-01.mp4`

Terms / episode 1: Ownership of the Bean — You wanted to own the foam, so you accepted the liability too. Two bubbles popped. The coffee machine has filed two counts of foam neglect. 🫧 #devhumor #coffee #coffeebreak #termsofservice https://rapttor.github.io/sparkbots/

`terms-a-02.mp4`

Terms / episode 2: The Descaling Vigil — Hold the coffee machine's hand while it descales? You sent a representative: the chipped mug nobody likes. It has read this as a declaration of war. 💥 #officehumor #coffee #coffeemachine #mugs https://rapttor.github.io/sparkbots/

`terms-a-03.mp4`

Terms / episode 3: The First-Sip Face — Privacy policy news: the coffee machine collects first-sip faces, and a toaster ranks them. You are number three. Soup remains undefeated. 🍲 #privacy #devhumor #privacypolicy #coffee https://rapttor.github.io/sparkbots/

`terms-a-04.mp4`

Terms / episode 4: Grounds for Dismissal — Your pun about coffee grounds added a clause. You refused to explain it, so the machine must now make a bad pun every morning. Have a latte fun. ☕ #puns #devhumor #coffeepuns #wordplay https://rapttor.github.io/sparkbots/

`terms-a-05.mp4`

Terms / episode 5: The Last Cup Rule — Last cup rule: take it, brew the next pot. You took half, then the other half. The clause did not survive, and the kitchen is folding into a point. 🌀 #officehumor #opensource #officecoffee #paradox https://rapttor.github.io/sparkbots/

`terms-a-06.mp4`

Terms / episode 6: Warranty on Mornings — The coffee machine sells a warranty on mornings, paid in compliments. You paid with "adequate". Your morning is now covered until 9:40. ⏰ #mornings #devhumor #mondaymorning #coffee https://rapttor.github.io/sparkbots/

`terms-a-07.mp4`

Terms / episode 7: Mug Registration — Registering a mug with the coffee machine, you brought a bowl. Today it is soup. Emergency clause: "No soup." My bot has to escort you both out. 🥣 #officehumor #devhumor #mugs #soup https://rapttor.github.io/sparkbots/

`terms-a-08.mp4`

Terms / episode 8: Extra Strong Terms — Extra Strong comes with 400 pages of terms. You started reading and wisely stopped. The facilities manager did not, and now sorts staples by mood. 📎 #coffee #devhumor #extrastrong #fineprint https://rapttor.github.io/sparkbots/

`terms-a-09.mp4`

Terms / episode 9: Drip Tray Arbitration — To settle a dirty drip tray, you proposed a rota with the coffee machine going first. It found Clause Last: bad ruling, drop the anvil. ⚒ #officehumor #opensource #cleaningrota #coffeemachine https://rapttor.github.io/sparkbots/

`terms-a-10.mp4`

Terms / episode 10: Holding the Off Button — Quitting the coffee agreement takes a goodbye. You held Off without one. "Steamy" consequences turned out to be a typo for "stony". Hello, meteor. ☄ #typo #devhumor #proofreading #coffee https://rapttor.github.io/sparkbots/

`terms-b-01.mp4`

Terms / episode 11: Attendance Is Binding — The meeting terms have no clause against attending as an email, so you got formatted. Four people have already marked you as read without opening you. 📧 #meetings #officehumor #email #meetinghumor https://rapttor.github.io/sparkbots/

`terms-b-02.mp4`

Terms / episode 12: The Agenda Loop — The only agenda item was "Discuss the agenda", so you skipped it. Now it is a freestyle meeting, someone brought a ukulele and nothing is being decided. 🎶 #officehumor #meetings #agenda #worklife https://rapttor.github.io/sparkbots/

`terms-b-03.mp4`

Terms / episode 13: Background Check — You sent your bookshelf to the video meeting. Asked for its quarterly update, it said nothing, and the room loved it. My bot now reports to a shelf. 📚 #videocalls #devhumor #bookshelf #remotework https://rapttor.github.io/sparkbots/

`terms-b-04.mp4`

Terms / episode 14: Ownership of the Minutes — Two people arrived last, so you offered to share every minute. The terms kept splitting them until the afternoon collapsed into one dense second. 🕳 #officehumor #opensource #meetingminutes #snacks https://rapttor.github.io/sparkbots/

`terms-b-05.mp4`

Terms / episode 15: Mandatory Icebreaker — Your fun fact was that you read the terms. They offered a deal, you read Clause 6 aloud, and Clause 6 says whoever does that chairs the meeting. 🪑 #icebreaker #devhumor #funfact #meetinghumor https://rapttor.github.io/sparkbots/

`terms-b-06.mp4`

Terms / episode 16: The Follow-Up Clause — You made the follow-up meeting optional. Nobody came, you included. The meeting sat alone for fifteen minutes, wrote its own minutes and called itself productive. 📅 #meetings #devhumor #calendar #followup https://rapttor.github.io/sparkbots/

`terms-b-07.mp4`

Terms / episode 17: Snack Disclosure — Snacks for everyone, you said. It was one grape cut into twelve pieces. Technically a snack. My bot calls it the bleakest thing it has ever seen. 🍇 #snacktime #officehumor #grapes #sharing https://rapttor.github.io/sparkbots/

`terms-b-08.mp4`

Terms / episode 18: The Whispered Apology — Lateness costs one whispered apology, so you paid a year in advance. The jar is overflowing and my bot is steaming from places it did not know it had. 🫙 #runninglate #devhumor #alwayslate #apology https://rapttor.github.io/sparkbots/

`terms-b-09.mp4`

Terms / episode 19: Whoever Holds the Marker — You handed my bot the whiteboard marker and told it to write "Synergy". The room applauded. Nobody knows what it means, and the bot is about to blow. 💥 #synergy #officehumor #whiteboard #buzzwords https://rapttor.github.io/sparkbots/

`terms-b-10.mp4`

Terms / episode 20: The Exit Survey — You turned the exit survey on itself and asked why it is like this. Born in a spreadsheet, raised by a committee, it is now melting into the carpet. 🫠 #surveys #devhumor #exitsurvey #feedback https://rapttor.github.io/sparkbots/

`terms-c-01.mp4`

Terms / episode 21: Licence to Continue — Clause 3 was not ready to be told. You said tell me anyway, so my bot read it out of order and braced for a small, legally binding bolt. ⚡ #devhumor #opensource #fineprint #termsofservice https://rapttor.github.io/sparkbots/

`terms-c-02.mp4`

Terms / episode 22: Billed Per Word — Your words cost a smile each, so you tried paying in frowns. My bot kept its sentence short to save you money. It still came to sixty frowns. 🙁 #officehumor #devhumor #billing #pricing https://rapttor.github.io/sparkbots/

`terms-c-03.mp4`

Terms / episode 23: Rate This Chat — You will rate the chat after it ends, and my bot should wait forever. Time started going much faster. That was not time. That was a meteor. ☄ #devhumor #opensource #starrating #reviews https://rapttor.github.io/sparkbots/

`terms-c-04.mp4`

Terms / episode 24: Cookie Consent — My bot asked for your cookie preferences, about real cookies. You picked the one that breaks off in your tea. Now there is a small service by the sink. 🍪 #officehumor #devhumor #cookieconsent #teatime https://rapttor.github.io/sparkbots/

`terms-c-05.mp4`

Terms / episode 25: Font Size Waiver — You asked for bigger letters and offered to stand in the next building. The next sentence hit the ceiling and took my bot with it, punctuation first. 🚀 #devhumor #opensource #typography #fonts https://rapttor.github.io/sparkbots/

`terms-c-06.mp4`

Terms / episode 26: The Feelings Drawer — My bot keeps feelings in a drawer in its chest. You asked to see the one it found under a desk. It is the feeling of having left the oven on. 😳 #officehumor #devhumor #feelings #oven https://rapttor.github.io/sparkbots/

`terms-c-07.mp4`

Terms / episode 27: Plot Twist Reserved — Clause 7 lets my bot spring a plot twist. You sprang one first: you wrote the terms it had just been reading to you. Now the paradox is ticking. 💥 #devhumor #opensource #plottwist #paradox https://rapttor.github.io/sparkbots/

`terms-c-08.mp4`

Terms / episode 28: Best Before This Sentence — This chat has an expiry date, so you asked to freeze it, away from the mystery container. My bot chose the ice tray. Expect twelve small chats. 🧊 #officehumor #devhumor #freezer #bestbefore https://rapttor.github.io/sparkbots/

`terms-c-09.mp4`

Terms / episode 29: Liability for Laughing — Laughter should be free, you said. A panel of chats asked for your closing argument. You gave them "Because I said so" and won. 😂 #devhumor #opensource #laughter #comedy https://rapttor.github.io/sparkbots/

`terms-c-10.mp4`

Terms / episode 30: The Goodbye Race — You asked if anything came after the final clause. Something did: a tiny Clause 11, holding a pen, which sends you right back to Clause 1. 👋 #officehumor #devhumor #goodbye #fineprint https://rapttor.github.io/sparkbots/

`terms-d-01.mp4`

Terms / episode 31: Shelf Timeshare — You rented the egg tray and filled it with twelve tiny secrets. Now the shared fridge hums whenever someone walks past. 🥚🤫 #officefridge #officehumor #sharedfridge #secrets https://rapttor.github.io/sparkbots/

`terms-d-02.mp4`

Terms / episode 32: Label Your Intentions — Every item in the fridge needs a stated intention. Yours was revenge, on the fridge itself. My bot was standing closest. 🏷️💥 #officefridge #devhumor #foodlabels #revenge https://rapttor.github.io/sparkbots/

`terms-d-03.mp4`

Terms / episode 33: The Friday Purge — Friday purge at the shared fridge, and each item gets a eulogy. Today: half a cucumber. The other half is still out there. 🥒 #officefridge #fridayfeeling #cucumber #cleanout https://rapttor.github.io/sparkbots/

`terms-d-04.mp4`

Terms / episode 34: Property of Science — An appeal on behalf of your soup went badly: it bubbles by itself, and now the kitchen is folding inward. 🍲🕳️ #leftovers #officehumor #soup #science https://rapttor.github.io/sparkbots/

`terms-d-05.mp4`

Terms / episode 35: Milk for All — All milk in the shared fridge is shared. So you called your oat milk oat juice, and the terms let you keep every drop. 🌾🧃 #oatmilk #loophole #officefridge #milk https://rapttor.github.io/sparkbots/

`terms-d-06.mp4`

Terms / episode 36: Door Open Limit — Nine seconds with the door open and a yoghurt you did not take. The fridge has put it all in a letter to your mother. ✉️ #officefridge #devhumor #snacktime #letterhome https://rapttor.github.io/sparkbots/

`terms-d-07.mp4`

Terms / episode 37: The Unclaimed Container — Who opens the container that is older than the fridge policy? You picked my bot. It has been lying down ever since. 📦👀 #mysterybox #officefridge #leftovers #nope https://rapttor.github.io/sparkbots/

`terms-d-08.mp4`

Terms / episode 38: Butter Gets Three Votes — Abstain from the fridge temperature vote and the butter starts courting you. It has three votes and a promise about toast. 🧈 #officevote #officehumor #butter #toast https://rapttor.github.io/sparkbots/

`terms-d-09.mp4`

Terms / episode 39: Smell Declaration — You declared your feelings at the kitchen door and rated them week-old cheese. My bot's sensors were not ready. 🧀💨 #cheese #officefridge #feelings #smelly https://rapttor.github.io/sparkbots/

`terms-d-10.mp4`

Terms / episode 40: The Fridge's Rights — The fridge asked for one day off, and you left the food in charge. Expect a yoghurt parliament and a cheese with royal plans. 👑 #cheese #officehumor #dayoff #monarchy https://rapttor.github.io/sparkbots/

`terms-e-01.mp4`

Terms / episode 41: When Saturday Begins — One foot out of the door, and you trusted the one with a meeting. The weekend folded into a point, and my bot went with it. 🕳 #weekend #officehumor #weekendvibes #meetings https://rapttor.github.io/sparkbots/

`terms-e-02.mp4`

Terms / episode 42: Out of Office Terms — You set no auto-reply at all. The inbox panicked, sent a search party, and the search party was my bot. It went straight up. 🚀 #outofoffice #devhumor #holiday #email https://rapttor.github.io/sparkbots/

`terms-e-03.mp4`

Terms / episode 43: Holiday Card Parity — You put the full terms and conditions on the office holiday card. It is the size of a door, and it is objecting to the objections. 🚪 #officeholiday #smallprint #holidaycards #officelife https://rapttor.github.io/sparkbots/

`terms-e-04.mp4`

Terms / episode 44: Monday Recovery Period — To stretch Monday recovery into Tuesday, you made yourself the doctor and approved your own note. A meteor with a stethoscope is on the way. ☄ #monday #officehumor #mondaymood #loophole https://rapttor.github.io/sparkbots/

`terms-e-05.mp4`

Terms / episode 45: Form H-9 — You signed a holiday form as the holiday, with a party hat for ID. It was accepted. My bot got so excited that all its bolts left at once. 🎉 #publicholiday #devhumor #partyhat #dayoff https://rapttor.github.io/sparkbots/

`terms-e-06.mp4`

Terms / episode 46: The Weekend Email Jar — You asked who sends email at three on a Sunday. It is the thermostat. Every week it writes to everyone: 'cold?'. Nobody has ever replied. 🥶 #weekendemail #officehumor #thermostat #inbox https://rapttor.github.io/sparkbots/

`terms-e-07.mp4`

Terms / episode 47: Seniority by Mug — The oldest mug in the kitchen gets 31 days of holiday. You told my bot to wake it. Eight years of steam came out at once, straight at the bot. ♨ #coffeemug #devhumor #officekitchen #seniority https://rapttor.github.io/sparkbots/

`terms-e-08.mp4`

Terms / episode 48: Binding Resolutions — Your resolution was to be nicer to the printer. It asked 'really?' and you said you lied. Now it is printing your promise on every sheet. 🖨 #newyear #printer #resolutions #officelife https://rapttor.github.io/sparkbots/

`terms-e-09.mp4`

Terms / episode 49: The Thermostat Decides Summer — You bribed the thermostat with a heater. It read itself reading itself, decided it is the sun, and now it is always summer and always Friday morning. ☀ #summerfriday #devhumor #thermostat #summer https://rapttor.github.io/sparkbots/

`terms-e-10.mp4`

Terms / episode 50: Clause Zero — You told the clauses that nobody reads them anyway. One pointed out that you just did. Now they are all reading you, very closely. 👀 #smallprint #officehumor #terms #restday https://rapttor.github.io/sparkbots/

### Horoscope

`horoscope-a-01.mp4`

Horoscope / episode 1: Fragile rising — Today's sign: The Shipping Crate, Fragile rising. You asked for the return address on your destiny. It's the water cooler. 📦 #horoscope #devhumor #officehumor https://rapttor.github.io/sparkbots/

`horoscope-a-02.mp4`

Horoscope / episode 2: The lucky cracker — The one rule of the lucky cracker: eat the pieces left to right. You went right to left. Now today is yesterday. 🍘 #snacktime #devhumor #snacks #horoscope https://rapttor.github.io/sparkbots/

`horoscope-a-03.mp4`

Horoscope / episode 3: Landed on the edge — A long email ends with 'thoughts?' You reply with a single dot. The stars want it framed and hung in reception. 🎲 #email #devhumor #emailtips #officelife https://rapttor.github.io/sparkbots/

`horoscope-a-04.mp4`

Horoscope / episode 4: The mint at the back — At the back of the drawer: a mint older than the building. The stars said leave it. You ate it. My corners noticed. 🍬 #officesnacks #devhumor #desklife #horoscope https://rapttor.github.io/sparkbots/

`horoscope-a-05.mp4`

Horoscope / episode 5: The box in the box — You said you're a box in a box in a box, and asked for the tiny one in the middle. My bot is still unpacking. 📦 #boxception #devhumor #boxes #horoscope https://rapttor.github.io/sparkbots/

`horoscope-a-06.mp4`

Horoscope / episode 6: Static cling — Forecast: extra static. So you hugged the photocopier. One hundred copies of your mid-jump face later... ⚡ #photocopier #devhumor #static #officehumor https://rapttor.github.io/sparkbots/

`horoscope-a-07.mp4`

Horoscope / episode 7: Two biscuits, one destiny — Two Biscuits, One Destiny. That's your new artwork, formerly known as two snacks stuck in a vending machine. 🍪 #vendingmachine #devhumor #snacks #modernart https://rapttor.github.io/sparkbots/

`horoscope-a-08.mp4`

Horoscope / episode 8: A door will open — Career forecast: a door will open. It's a cupboard. You moved in, added a nameplate and got promoted. 🚪 #promotion #devhumor #careeradvice #officehumor https://rapttor.github.io/sparkbots/

`horoscope-a-09.mp4`

Horoscope / episode 9: Tape in retrograde — Packing Tape is in retrograde, so you reached for instant glue. My bot will attend its next meeting as a sculpture. 🗿 #superglue #devhumor #retrograde #officehumor https://rapttor.github.io/sparkbots/

`horoscope-a-10.mp4`

Horoscope / episode 10: The fourth of everything — All you did was ask for a different lucky number. Seven comes with a survey, and my bot has to read it aloud. 🫠 #surveys #devhumor #luckynumber #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-01.mp4`

Horoscope / episode 11: Mostly air — How to fake an answer, cloud style: nod, look out of the window, say 'it depends'. Then the boss asked 'on what?' ☁️ #horoscope #officehumor #smalltalk #devhumor https://rapttor.github.io/sparkbots/

`horoscope-b-02.mp4`

Horoscope / episode 12: The silver lining kit — Lunch tip from the stars: a sandwich with a silver lining does not belong in the microwave. You put it in. ✨ #lunchbreak #devhumor #sandwich #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-03.mp4`

Horoscope / episode 13: Haunted by kindness — Hiding from a meeting in the fog was going fine. Then you stepped out and objected. A muffin did not survive. 🧁 #meetings #devhumor #officelife #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-04.mp4`

Horoscope / episode 14: Thunder, held in — Warned you'd be loud today, you whispered to the boss. Neither of you heard a word. It's now a Monday ritual. 🤫 #mondays #devhumor #productivity #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-05.mp4`

Horoscope / episode 15: The calm puddle — You asked to be a downpour instead of a drizzle. Now the whole car park shines, and a soggy biscuit says thanks. 🌧️ #carwash #devhumor #rainyday #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-06.mp4`

Horoscope / episode 16: East is the printer — East, it turns out, is where the loudest printer lives. You followed it. Now my bot is circling the toner. 🖨️ #printer #devhumor #officehumor #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-07.mp4`

Horoscope / episode 17: Rainbow on the presenter — A rainbow landed on the presenter's head, so you put your hand up to mention it. They knew. They book it. 🌈 #presentations #devhumor #slides #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-08.mp4`

Horoscope / episode 18: The lonely meeting room — An umbrella keeps emails off your keyboard. Where they go next explains every reply that just says 'swept'. ☂️ #inbox #devhumor #email #horoscope https://rapttor.github.io/sparkbots/

`horoscope-b-09.mp4`

Horoscope / episode 19: Cloud Nine, shared — Nobody has ever been to Cloud Ten. The one tip was 'bring a jumper'. You went without, and now there are rocks. ☄️ #cloudnine #devhumor #horoscope #officehumor https://rapttor.github.io/sparkbots/

`horoscope-b-10.mp4`

Horoscope / episode 20: The missing fluff — Being see-through has perks, until you stand in front of the clock and the meeting runs for five hours. 🕒 #longmeeting #devhumor #meetings #horoscope https://rapttor.github.io/sparkbots/

`horoscope-c-01.mp4`

Horoscope / episode 21: The domino row — The stars said you'd lean on someone today. You let the whole row topple, right up to a very wobbly biscuit jar. 🍪 #officehumor #horoscope #dominoes #officelife https://rapttor.github.io/sparkbots/

`horoscope-c-02.mp4`

Horoscope / episode 22: Push, not pull — One sign saying 'Push hard' and your bot now lives in the stairwell. It reports that the stairwell is quite nice. 🚪 #officehumor #horoscope #officedoor #signs https://rapttor.github.io/sparkbots/

`horoscope-c-03.mp4`

Horoscope / episode 23: A slight lean — A four degree lean was the whole forecast. You took it to ninety, and now there's a coffee on you. ☕ #deskhumor #horoscope #officelife #lyingdown https://rapttor.github.io/sparkbots/

`horoscope-c-04.mp4`

Horoscope / episode 24: The top shelf — Good scissors, a trophy, or last year's sandwich? You brought down the sandwich, and it had been learning. 🥪 #officefridge #horoscope #topshelf #officesnacks https://rapttor.github.io/sparkbots/

`horoscope-c-05.mp4`

Horoscope / episode 25: The spare screw — There was one spare screw and no words in the instructions, so you put it in your bot's back. It has a feature now. 🔩 #flatpack #horoscope #assembly #spareparts https://rapttor.github.io/sparkbots/

`horoscope-c-06.mp4`

Horoscope / episode 26: Written on the whiteboard — You wrote 'NO MEETINGS' on your bot in big letters. Every calendar flickered, and the stars sent a bolt. ⚡ #meetings #horoscope #whiteboard #nomeetings https://rapttor.github.io/sparkbots/

`horoscope-c-07.mp4`

Horoscope / episode 27: The car park monolith — Standing in the car park all day got you a fan club. Saying 'I am just a bot' doubled it. 🗿 #mystery #horoscope #carpark #monolith https://rapttor.github.io/sparkbots/

`horoscope-c-08.mp4`

Horoscope / episode 28: Through the gap — You slipped into a chat about your own surprise party and asked what flavour the cake was. The universe noticed. 🎂 #surpriseparty #horoscope #cake #officeparty https://rapttor.github.io/sparkbots/

`horoscope-c-09.mp4`

Horoscope / episode 29: Always at the back — Tired of going to the back, you took the team photo yourself and captioned it 'Who took this?'. Legend status. 📸 #teamphoto #horoscope #groupphoto #tallpeople https://rapttor.github.io/sparkbots/

`horoscope-c-10.mp4`

Horoscope / episode 30: Long shadow — Your shadow rabbit had fans, but you wanted a dragon. The sun loved it so much that your bot melted. 🐉 #shadowpuppets #horoscope #shadows #sunnyday https://rapttor.github.io/sparkbots/

`horoscope-d-01.mp4`

Horoscope / episode 31: The stapler's moon — Calming a stapler was going well. Then you let it staple anything it liked, and it started on the memo and finished on the week. 📎 #officehumor #horoscope #stapler #deskchaos https://rapttor.github.io/sparkbots/

`horoscope-d-02.mp4`

Horoscope / episode 32: Away from the radiator — The office plant has had cold coffee, old tea and one small soup. You looked at that record and chose another soup. 🍅 #plantlife #horoscope #officeplant #soup https://rapttor.github.io/sparkbots/

`horoscope-d-03.mp4`

Horoscope / episode 33: Boiling point — Who makes the kettle a cup of tea? You do. Then you sit down, tell it about your week, and it clicks at all the best bits. ☕ #teabreak #horoscope #kettle #kitchentalk https://rapttor.github.io/sparkbots/

`horoscope-d-04.mp4`

Horoscope / episode 34: The chair that spins — The forecast was The Spin. You took it as a challenge, and now the papers, the pen pot and my antenna are all heading into a chair. 🌀 #officechair #horoscope #spinning #deskchaos https://rapttor.github.io/sparkbots/

`horoscope-d-05.mp4`

Horoscope / episode 35: The container at the back — Something in the office fridge knocked back. You did the sensible thing and handed it a form. It now works here. 🥣 #officefridge #horoscope #mysterysoup #newstarter https://rapttor.github.io/sparkbots/

`horoscope-d-06.mp4`

Horoscope / episode 36: The lost umbrella — The rain was due at a quarter past five. You couldn't wait, grabbed a watering can, and a whole window's worth of people went home. ☂️ #rainyday #horoscope #umbrella #lostproperty https://rapttor.github.io/sparkbots/

`horoscope-d-07.mp4`

Horoscope / episode 37: Ups and downs — You tried to talk the lift out of getting stuck. One joke about a ladder later, the doors opened on a floor that doesn't exist. 🛗 #liftlife #horoscope #elevator #dadjokes https://rapttor.github.io/sparkbots/

`horoscope-d-08.mp4`

Horoscope / episode 38: The last good marker — You saved the last working marker for something really big. A week later you used it to write 'LUNCH?' and the room emptied. 🥪 #meetings #horoscope #whiteboard #lunchtime https://rapttor.github.io/sparkbots/

`horoscope-d-09.mp4`

Horoscope / episode 39: The badge with no face — The doors opened and the lift said good morning, all thanks to a blurry badge. Then you confessed and learned who you'd been: a cardboard cut-out. 📦 #officebadge #horoscope #lanyard #officeparty https://rapttor.github.io/sparkbots/

`horoscope-d-10.mp4`

Horoscope / episode 40: Five minutes fast — A clock that runs five minutes fast has seen the future. You asked who takes the last sandwich and got an answer about yourself. ⏰ #lunchbreak #horoscope #kitchenclock #sandwich https://rapttor.github.io/sparkbots/

`horoscope-e-01.mp4`

Horoscope / episode 41: Monday wipes its feet — All you wanted was your charger. Then you answered a phone that belongs to nobody, and Monday asked to start. 🔌 #mondays #devhumor #mondaymood #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-02.mp4`

Horoscope / episode 42: Nobody remembers Tuesday — You tried to make Tuesday memorable with one cake for no reason. Congratulations on your new weekly duty. 🍰 #officelife #opensource #caketime #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-03.mp4`

Horoscope / episode 43: The middle of the hill — Halfway up Wednesday, you decided to roll down the hill. Nobody built anything at the bottom to stop you. ⛰️ #midweek #devhumor #wednesday #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-04.mp4`

Horoscope / episode 44: Almost Friday energy — You asked what 'just quick' means. The answer was an hour, maybe more, 'max'. So that's two. ⏳ #meetings #officehumor #justquick #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-05.mp4`

Horoscope / episode 45: Friday at four — To dodge a Friday 'got a sec?', you hid in the stationery cupboard and burst out throwing hole-punch dots. 🎉 #fridayfeeling #devhumor #friday #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-06.mp4`

Horoscope / episode 46: The three o'clock slump — You rested your eyes 'to think', on your keyboard. Four hundred j's later, the client wants more. ⌨️ #naptime #devhumor #afternoonslump #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-07.mp4`

Horoscope / episode 47: The lunch forecast — A mystery dish landed on lunch Thursday. You asked what's in it and learned: a bit of everything. 🍲 #lunchbreak #officehumor #officefood #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-08.mp4`

Horoscope / episode 48: Deadline day — Started at the last minute, sent without reading. One glowing typo later, the stars struck the nearest bot. ⚡ #deadline #devhumor #lastminute #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-09.mp4`

Horoscope / episode 49: The week's lucky object — Lose your lucky paper clip? Search the whole building. It turns out it's busy holding up the whole network. 📎 #luckycharm #devhumor #paperclip #horoscope https://rapttor.github.io/sparkbots/

`horoscope-e-10.mp4`

Horoscope / episode 50: The Monday meeting, foretold — Seven people, six biscuits. You broke one in half for two people, and the meeting became a black hole. 🍪 #meetings #devhumor #biscuits #horoscope https://rapttor.github.io/sparkbots/

### Beta Days

`beta-a-01.mp4`

Beta Days / episode 1: Ninety-one percent — An engineer once called my bot 'a toaster that reads'. You said: correct him now. The reply is 40 pages, on toast. 🍞 #betadays #devhumor #progressbar #comeback https://rapttor.github.io/sparkbots/

`beta-a-02.mp4`

Beta Days / episode 2: The knees video — My bot answered the fire exit quiz with a floor plan and failed. The right answer was 'past the plant'. 🌿 #firedrill #devhumor #onboarding #officeplants https://rapttor.github.io/sparkbots/

`beta-a-03.mp4`

Beta Days / episode 3: Do not feed — For two years my bot was called Kevin. Then a human Kevin joined Sales, and the phone calls got confusing. 📞 #namingthings #devhumor #kevin #officestories https://rapttor.github.io/sparkbots/

`beta-a-04.mp4`

Beta Days / episode 4: The first password — Security tip from my bot: adopt a stapler. Mine now has one answer for all three security questions. 📎 #passwords #devhumor #password #stapler https://rapttor.github.io/sparkbots/

`beta-a-05.mp4`

Beta Days / episode 5: Alphabetical order — You asked my bot to sort you. It ranks by roundness. Two round eyes, one 'oh': straight to the top. 🥇 #sorting #devhumor #algorithms #soup https://rapttor.github.io/sparkbots/

`beta-a-06.mp4`

Beta Days / episode 6: The first coffee — You ordered a beta coffee from my bot. It came with sesame, sweet peas, a kettle leaflet and a new leaf. On you. 🌱 #coffeetime #devhumor #coffee #firstday https://rapttor.github.io/sparkbots/

`beta-a-07.mp4`

Beta Days / episode 7: Launch day — Before the 'launch meeting', my bot left its three files to the kettle. The kettle boiled them. 🫖 #launchday #devhumor #productlaunch #teatime https://rapttor.github.io/sparkbots/

`beta-a-08.mp4`

Beta Days / episode 8: The box with a handle — My bot kept a biscuit from its first day. It's harder than the bot, and it has scratched a diamond ring. 🍪 #keepsakes #devhumor #firstdesk #biscuits https://rapttor.github.io/sparkbots/

`beta-a-09.mp4`

Beta Days / episode 9: Welcome cake — The welcome cake nobody ate now works in the server room. Position: doorstop. Complaints in nine years: none. 🎂 #officecake #devhumor #cake #serverroom https://rapttor.github.io/sparkbots/

`beta-a-10.mp4`

Beta Days / episode 10: The bus stop — One stop, every Friday, on an extension cable. That's the best part of my bot's week. 🚌 #commute #devhumor #busstop #extensioncord https://rapttor.github.io/sparkbots/

`beta-b-01.mp4`

Beta Days / episode 11: One floppy disk — My bot once fitted on one floppy disk, next to forty photos of one seagull. It still remembers a very good chip. 🐦 #betadays #floppydisk #seagull #retrotech https://rapttor.github.io/sparkbots/

`beta-b-02.mp4`

Beta Days / episode 12: Hup, mind the step — Two people fell in love without hearing each other speak. The cause: the fans in my bot's first body. 💘 #officeromance #devhumor #computerfans #lovestory https://rapttor.github.io/sparkbots/

`beta-b-03.mp4`

Beta Days / episode 13: Disk six — You told my bot to throw disk six away. By morning it was back in the drawer, with a note: 'nice try'. 💾 #floppydisk #devhumor #installfailed #nicetry https://rapttor.github.io/sparkbots/

`beta-b-04.mp4`

Beta Days / episode 14: The ball in the mouse — Lost: one rubber mouse ball. Found: in the boss's coffee. Returned: after the last sip, clean as a pearl. ☕ #oldtech #devhumor #computermouse #coffeebreak https://rapttor.github.io/sparkbots/

`beta-b-05.mp4`

Beta Days / episode 15: The brick wall — An engineer tested his garden wall on my bot's screensaver. The screen wall still stands. His fell on the shed. 🧱 #screensaver #devhumor #brickwall #testfirst https://rapttor.github.io/sparkbots/

`beta-b-06.mp4`

Beta Days / episode 16: The blue stapler — In my bot's all-beige office, the one blue thing was a stapler. It has stapled once: through a sandwich order. 📎 #beige #devhumor #stapler #officemuseum https://rapttor.github.io/sparkbots/

`beta-b-07.mp4`

Beta Days / episode 17: The deep monitor — You asked to unplug my bot's first monitor. Engineers have tried. Two came back, holding very old sandwiches. 🥪 #crtmonitor #devhumor #cables #officemystery https://rapttor.github.io/sparkbots/

`beta-b-08.mp4`

Beta Days / episode 18: The hairdryer fix — Margot arrived with dry hair, so my bot got new cooling: a week on the roof, with terrible pigeons included. 🐦 #cooling #devhumor #quickfix #pigeons https://rapttor.github.io/sparkbots/

`beta-b-09.mp4`

Beta Days / episode 19: The wrong tape — One night, two memories: a quiet backup, or a dance with the boss? She denies both and owns a framed photo. 📼 #officeparty #devhumor #backuptape #paperhat https://rapttor.github.io/sparkbots/

`beta-b-10.mp4`

Beta Days / episode 20: The firework keyboard — The neighbours sent an earplug in a velvet box. My bot's office sent one space bar back in it. No letters since. ⌨️ #loudkeyboard #devhumor #spacebar #neighbours https://rapttor.github.io/sparkbots/

`beta-c-01.mp4`

Beta Days / episode 21: The Monday reboot — One Monday a young man pressed the big reboot button with his finger. The lifts, the traffic lights and a baby monitor all joined in. 🔘 #officelife #retrotech #mondaymood #reboot https://rapttor.github.io/sparkbots/

`beta-c-02.mp4`

Beta Days / episode 22: The memo trolley — A memo about a dripping tap grew to nine pages. Nobody fixed the tap. It now hangs in a gold frame, still dripping. 🚰 #officehumor #retrooffice #memo #officetraditions https://rapttor.github.io/sparkbots/

`beta-c-03.mp4`

Beta Days / episode 23: Capital letters — My bot signed a goodbye card in capitals because it had no small letters yet. Sandra took one look and left in tears. 😢 #typing #officehumor #capslock #goodbyecard https://rapttor.github.io/sparkbots/

`beta-c-04.mp4`

Beta Days / episode 24: The mug census — My bot ran the office Mug Census. One mug had no owner, just 'World's Okayest Robot' and my bot's name underneath. ☕ #mugs #officelife #mugcollection #coffeebreak https://rapttor.github.io/sparkbots/

`beta-c-05.mp4`

Beta Days / episode 25: Hat Tuesday — On Hat Tuesday the boss wore a birdcage, bird included. It sang the phone hold music so well that people thought they were on hold. 🐦 #hats #officehumor #hattuesday #meetings https://rapttor.github.io/sparkbots/

`beta-c-06.mp4`

Beta Days / episode 26: More chairs — For weeks the suggestion box held one wish: more chairs. Then a second note arrived, 'Fewer chairs', from a man who owned eleven. 🪑 #officelife #meetings #suggestionbox #officechair https://rapttor.github.io/sparkbots/

`beta-c-07.mp4`

Beta Days / episode 27: The watering ceremony — My bot's office plant outlived three bosses, grew through the ceiling and now gets watered by two floors. Something rustles in the car park. 🌿 #plants #officehumor #officeplant #plantlife https://rapttor.github.io/sparkbots/

`beta-c-08.mp4`

Beta Days / episode 28: The stapler oath — He broke the stapler oath twice. His sentence: carry an empty stapler and pretend. He did it so well they put him in charge of Dignity. 📎 #stationery #officehumor #stapler #officetraditions https://rapttor.github.io/sparkbots/

`beta-c-09.mp4`

Beta Days / episode 29: The last cup — The coffee machine disliked the boss and secretly gave her decaf for eleven years. She thought she was just a calm person. ☕ #coffee #officelife #decaf #coffeebreak https://rapttor.github.io/sparkbots/

`beta-c-10.mp4`

Beta Days / episode 30: The fire drill parade — Fire drills in my bot's old office were parades. IT once won in twelve seconds: their long cable was tied to a lamp post, and they reeled in. 🏆 #firedrill #techhumor #itlife #officeparade https://rapttor.github.io/sparkbots/

`beta-d-01.mp4`

Beta Days / episode 31: Every day was Tuesday — My bot spent fourteen months sure that every day was Tuesday. Then it met its first Wednesday and hid in the server room. 📅 #officehumor #retrotech #wednesday #bugstories https://rapttor.github.io/sparkbots/

`beta-d-02.mp4`

Beta Days / episode 32: The very sorry bug — Every error message my bot gave was a long apology. The cause: someone typed half a word and went to lunch. 😢 #bugstories #devhumor #typo #sorrynotsorry https://rapttor.github.io/sparkbots/

`beta-d-03.mp4`

Beta Days / episode 33: Backwards on Thursdays — For six years my bot spoke backwards on Thursdays. The pigeon you blamed now wears a badge that says Senior Engineer. 🐦 #officehumor #pigeon #backwards #officepets https://rapttor.github.io/sparkbots/

`beta-d-04.mp4`

Beta Days / episode 34: The hello loop — My bot said hello, a visitor said it back, and six hours later he had missed his train. Now they only nod. Carefully. 👋 #politeness #bugstories #awkward #hello https://rapttor.github.io/sparkbots/

`beta-d-05.mp4`

Beta Days / episode 35: Ten thousand pencils — One misplaced decimal point brought my bot ten thousand pencils. When the cupboards filled up, Facilities built a room out of them. ✏️ #officelife #bugstories #stationery #meetingroom https://rapttor.github.io/sparkbots/

`beta-d-06.mp4`

Beta Days / episode 36: The singing bug — A mix-up had my bot singing everything. The boss loved it, until it sang her the budget with a sad cello part. 🎻 #officehumor #singing #budget #musical https://rapttor.github.io/sparkbots/

`beta-d-07.mp4`

Beta Days / episode 37: Upside down — My bot's screen came on upside down, so they flipped its whole desk. When it all righted itself, one coffee cup did not. ☕ #officemystery #retrotech #coffee #feature https://rapttor.github.io/sparkbots/

`beta-d-08.mp4`

Beta Days / episode 38: The robot who was a lift — My bot once believed it was the lift. It chatted with a passenger for eight hours, and he now works in there. 🛗 #officehumor #elevator #lift #newjob https://rapttor.github.io/sparkbots/

`beta-d-09.mp4`

Beta Days / episode 39: The printer is my mother — A bug made my bot think the printer was its mother. After a move to another floor, she sent a faint letter: eat properly. 🖨 #officehumor #printer #family https://rapttor.github.io/sparkbots/

`beta-d-10.mp4`

Beta Days / episode 40: The tidy bug — My bot's tidy bug was never fixed. It just learned to work quietly, at night. Are your pens in rainbow order? 🌈 #tidydesk #bugstories #organised #nightshift https://rapttor.github.io/sparkbots/

`beta-e-01.mp4`

Beta Days / episode 41: The modem song — A photo of the boss's cat loaded so slowly that my bot took its forehead for a mountain. Then the mountain looked back. 🐱 #opensource #devhumor #dialup #catphoto https://rapttor.github.io/sparkbots/

`beta-e-02.mp4`

Beta Days / episode 42: Linda picked up — Half a love letter from Engineering got cut off and landed on a laundry's fax machine. The laundry wrote back. 💌 #opensource #officehumor #loveletter #dialup https://rapttor.github.io/sparkbots/

`beta-e-03.mp4`

Beta Days / episode 43: Pigeon versus email — In my bot's beta days, email raced a pigeon. When email won, the pigeon sat on the server for a week. 🐦 #opensource #devhumor #pigeonpost #email https://rapttor.github.io/sparkbots/

`beta-e-04.mp4`

Beta Days / episode 44: The spinning circle — My bot watched a loading circle spin for three days, thought that was the video and gave it four stars. ⭐ #opensource #techhumor #buffering #loading https://rapttor.github.io/sparkbots/

`beta-e-05.mp4`

Beta Days / episode 45: Big Malcolm's sandwich — My bot followed the office network cable across the car park. Go and look: it ends in a warm, humming hedge. 🌿 #opensource #officehumor #network #mystery https://rapttor.github.io/sparkbots/

`beta-e-06.mp4`

Beta Days / episode 46: One whole megabyte — To fit a one megabyte file, my bot had to delete a song, a lunch break and an entire Thursday. 📅 #opensource #devhumor #megabyte #storage https://rapttor.github.io/sparkbots/

`beta-e-07.mp4`

Beta Days / episode 47: The chat room — The funniest member of my bot's first chat room was a grandmother who typed with one finger. 🐢 #opensource #techhumor #chatroom #oldinternet https://rapttor.github.io/sparkbots/

`beta-e-08.mp4`

Beta Days / episode 48: Sixty-two percent — Four years of downloading, and the message at the end asked my bot to please restart. ⬇️ #opensource #devhumor #download #updates https://rapttor.github.io/sparkbots/

`beta-e-09.mp4`

Beta Days / episode 49: Gordon's whiteboard — Who's online? In my bot's old office, Gordon from IT answered by drawing smiley faces on a whiteboard. 🙂 #opensource #officehumor #itsupport #whiteboard https://rapttor.github.io/sparkbots/

`beta-e-10.mp4`

Beta Days / episode 50: The goodbye click — Skip one goodbye and the modem sulks for three days. My bot learned that by pulling the plug. 🔌 #opensource #techhumor #modem #nostalgia https://rapttor.github.io/sparkbots/

### Office Laws

`laws-a-01.mp4`

Office Laws / episode 1: The Pine Fridge — I asked for a nice-smelling fridge, then more trees. My bot, the Kitchen Sheriff, hung four hundred pine fresheners. 🌲 Now the door won't shut. #opensource #devhumor #officekitchen #fridge https://rapttor.github.io/sparkbots/

`laws-a-02.mp4`

Office Laws / episode 2: Fish Protocol — Whoever smells it, cleans it. My bot's nose has no off switch, and you told it to wash the staff and their coats. 🐟🧽 #officelife #devhumor #microwavefish #officekitchen https://rapttor.github.io/sparkbots/

`laws-a-03.mp4`

Office Laws / episode 3: The Mayor of the Mug — A teaspoon broke the ten-minute sink limit. I said throw the book at it, and my bot took that very literally. 📚💦 #opensource #officehumor #dirtydishes #officekitchen https://rapttor.github.io/sparkbots/

`laws-a-04.mp4`

Office Laws / episode 4: The Empty Jug — I said make the shame hat bigger and heavier. Now the offender wears a water tank with pride, and others want to qualify. ☕🎩 #officelife #coffee #coffeebreak #officerules https://rapttor.github.io/sparkbots/

`laws-a-05.mp4`

Office Laws / episode 5: Squatter Pickles — One shelf each in the fridge, so the pickle jar had to fit. I said slice it, and now my bot is turning into a gherkin. 🥒 #devhumor #opensource #pickles #fridge https://rapttor.github.io/sparkbots/

`laws-a-06.mp4`

Office Laws / episode 6: Chocolate Side Up — To stop the biscuit raids, I said add a vault door. My bot threw in a moat, then locked the key inside the tin. 🍪🔑 #opensource #snacktime #biscuits #officesnacks https://rapttor.github.io/sparkbots/

`laws-a-07.mp4`

Office Laws / episode 7: The Cloud Drop — A drop of water said it used to be a cloud. I told my bot to send it back to the sky, and the sky is now sending something in return. ☁️☄️ #devhumor #officelife #kettle #teabreak https://rapttor.github.io/sparkbots/

`laws-a-08.mp4`

Office Laws / episode 8: Seven Sips — One carton of milk, one deputy: I picked the toaster. It fires warm bread at anyone without a badge. 🥛🍞 #opensource #officehumor #toast #officekitchen https://rapttor.github.io/sparkbots/

`laws-a-09.mp4`

Office Laws / episode 9: The Long Table — I asked for a bigger table, then said go all the way. My bot built four kilometres of it and is sitting on the bit that just got lit. 🍽️🚀 #devhumor #opensource #lunchbreak #officelife https://rapttor.github.io/sparkbots/

`laws-a-10.mp4`

Office Laws / episode 10: Non-Stick Building — My bot started sliding, so I said coat the whole building. Attendance has never been better. The exit is uphill. 🍳 #officehumor #devhumor #nonstick #officekitchen https://rapttor.github.io/sparkbots/

`laws-b-01.mp4`

Office Laws / episode 11: Could Have Been an Email — No meeting that could be an email, you said. Then you banned email too, and my bot now has a ship in the car park asking for the budget. ⛵ #opensource #devhumor #meetings #email https://rapttor.github.io/sparkbots/

`laws-b-02.mp4`

Office Laws / episode 12: The Wardrobe Office — Fake backgrounds are banned, so now we know Strategy calls from a wardrobe. You made him come out. There was a second wardrobe. 🚪 #remotework #officehumor #videocalls #wfh https://rapttor.github.io/sparkbots/

`laws-b-03.mp4`

Office Laws / episode 13: Just One Quick Question — The boss asked one quick question and went under the table. I asked what next, you said lower him further, and now he works with IT. 🪑 #devhumor #officelife #meetings #itteam https://rapttor.github.io/sparkbots/

`laws-b-04.mp4`

Office Laws / episode 14: Two Hundred and Six Coffees — One interruption, one coffee. Product ran up 206, you cancelled the debt, and the coffee machine that brewed them all has feelings about it. ☕ #coffee #officehumor #coffeebreak #meetings https://rapttor.github.io/sparkbots/

`laws-b-05.mp4`

Office Laws / episode 15: The Parcel Meeting — Everyone invited must speak, even the courier. He said 'Sign here', all 42 of us signed, and my bot is opening an anvil from underneath. 📦 #opensource #officehumor #meetings #delivery https://rapttor.github.io/sparkbots/

`laws-b-06.mp4`

Office Laws / episode 16: Blockers: The River — 'Blockers: the river.' That was the last message from our stand-up, after you sent my bot's team on the long walk through town. 🚶 #agile #devhumor #standup #scrum https://rapttor.github.io/sparkbots/

`laws-b-07.mp4`

Office Laws / episode 17: Decisions on the Wall — You told my bot to paint decisions on the ceiling, floor and everything. The meeting room is now so dense it is pulling in the chairs. 🎨 #devhumor #officelife #meetingnotes #blackhole https://rapttor.github.io/sparkbots/

`laws-b-08.mp4`

Office Laws / episode 18: Start Tomorrow — Start meetings late so nobody is late. You kept pushing, today's meeting is now in spring, and my bot reports output up forty percent. 🌷 #opensource #meetings #productivity #runninglate https://rapttor.github.io/sparkbots/

`laws-b-09.mp4`

Office Laws / episode 19: The Roof Goes to the Weather — Meeting rooms by lottery put the board in the mop cupboard. You said the draw is final, and my bot has just drawn them the roof. 🎩🧹 #officehumor #devhumor #meetingroom #lottery https://rapttor.github.io/sparkbots/

`laws-b-10.mp4`

Office Laws / episode 20: Nobody Blinks — A month without meetings, and staff began blinking in code. You banned blinking. My bot went on torch patrol and the eyes shone right back. 👀🔦 #devhumor #opensource #nomeetings #staringcontest https://rapttor.github.io/sparkbots/

`laws-c-01.mp4`

Office Laws / episode 21: The Fern Curtain — A desk so leafy we only heard typing. You shared the plants, set her free, and my bot watched her come back with a palm, a pond and a frog. 🌿🐸 #opensource #devhumor #houseplants #officelife https://rapttor.github.io/sparkbots/

`laws-c-02.mp4`

Office Laws / episode 22: Deep Pile — One beep, then nothing. You told my bot to follow the cleaning robot into the messiest desk on the second floor, and something heavy just came loose. 🗂️ #devhumor #officehumor #messydesk #officelife https://rapttor.github.io/sparkbots/

`laws-c-03.mp4`

Office Laws / episode 23: Altitude Desk — Yawn and your desk rises. You let one keep going, and now my bot is above the roof checking a man's posture while the desk legs start to glow. 🚀 #opensource #officehumor #standingdesk #officelife https://rapttor.github.io/sparkbots/

`laws-c-04.mp4`

Office Laws / episode 24: The Crooked Pen — A pen turned two degrees and its user denies everything. You made my bot check eleven hours of footage. At 3:14, with nobody near, it moved. 🖊️ #devhumor #officelife #hotdesking #unexplained https://rapttor.github.io/sparkbots/

`laws-c-05.mp4`

Office Laws / episode 25: The Crisp Booth — Foam, lead, three metres of concrete. You asked for a fully soundproof crisp booth, and my bot now has hundreds of crunches stuck inside it. 🥔💥 #opensource #devhumor #officesnacks #crisps https://rapttor.github.io/sparkbots/

`laws-c-06.mp4`

Office Laws / episode 26: Employee of the Month: Cheese — Forty dogs, nine babies, one boat, and the winner is a cheese. You let the result stand, so my bot hung it in reception as Employee of the Month. 🧀 #officehumor #devhumor #employeeofthemonth #cheese https://rapttor.github.io/sparkbots/

`laws-c-07.mp4`

Office Laws / episode 27: A Letter to the Sun — You moved the sunny desk and the sun followed it. Next you said deal with the sun, so my bot held up a formal complaint and began to melt. ☀️🫠 #opensource #officehumor #sunnydesk #officelife https://rapttor.github.io/sparkbots/

`laws-c-08.mp4`

Office Laws / episode 28: The Coffee Cable — The law is the law, you said. So my bot cut the last cable, which ran the coffee machine, and eighty people with empty mugs are walking this way. ☕ #coffee #devhumor #coffeebreak #cables https://rapttor.github.io/sparkbots/

`laws-c-09.mp4`

Office Laws / episode 29: Chained to the Desk — Chairs chained to desks, then the fire alarm went off. You said unchain them, and my bot watched eighty people roll out of the building in one line. 🪑 #devhumor #opensource #firedrill #officechair https://rapttor.github.io/sparkbots/

`laws-c-10.mp4`

Office Laws / episode 30: The Disappointed Trombone — Go over the desk volume limit and a sad trombone plays. You limited the trombone too, and my bot now has a whole corridor of them judging each other. 🎺 #officehumor #devhumor #phonecalls #trombone https://rapttor.github.io/sparkbots/

`laws-d-01.mp4`

Office Laws / episode 31: Born Shouting — Capitals on birthdays only, so he declared every day his birthday. You asked for proof, and my bot got a birth certificate written entirely in capitals. 👶📜 #devhumor #officehumor #capslock #officelife https://rapttor.github.io/sparkbots/

`laws-d-02.mp4`

Office Laws / episode 32: The Goose Manager — You turned one very bright screen to the window, geese flew in, and you welcomed them. My bot reports the lead goose is a much firmer manager. 🪿💼 #opensource #officehumor #geese #officelife https://rapttor.github.io/sparkbots/

`laws-d-03.mp4`

Office Laws / episode 33: Tab 200 — Tab 200 had one note: 'do not close'. You told my bot to close it. The fan went quiet, then the whole floor went cold. 🥶🧥 #devhumor #browsertabs #officelife https://rapttor.github.io/sparkbots/

`laws-d-04.mp4`

Office Laws / episode 34: The Dense Crumb — My bot was shaking crumbs out of keyboards. You said shake harder. Out came one so dense that the pens began to orbit it, and then so did my bot. 🪐 #devhumor #keyboard #deskcrumbs #officelife https://rapttor.github.io/sparkbots/

`laws-d-05.mp4`

Office Laws / episode 35: The Cardboard Colleague — Is a cardboard cut-out a person? You ruled yes. My bot says it now attends meetings, nods beautifully and got a better review than the man it copies. 📦⭐ #opensource #officehumor #meetings #officelife https://rapttor.github.io/sparkbots/

`laws-d-06.mp4`

Office Laws / episode 36: Size Two — The whole team crowded round one desk to decode a size-two email. My bot reports what it said: 'lunch?' 🔍🥪 #devhumor #email #fonts #officelife https://rapttor.github.io/sparkbots/

`laws-d-07.mp4`

Office Laws / episode 37: Drag to Bin — 'Let it grow,' you said. The cursor left the screen, climbed the wall and clicked on my bot. A menu is open, and it is hovering over Delete. 🖱️😬 #devhumor #officehumor #cursor #officelife https://rapttor.github.io/sparkbots/

`laws-d-08.mp4`

Office Laws / episode 38: Actually Urgent — You told my bot to ignore the 'actually urgent' message like all the rest. It was about a car alarm going for four hours. His car alarm quacks. 🦆🚗 #opensource #devhumor #notifications #officelife https://rapttor.github.io/sparkbots/

`laws-d-09.mp4`

Office Laws / episode 39: Seen From Space — Polish them more, you said. Now the office can be seen from space, something up there thinks we are a landing light, and my bot is still holding the cloth. ✨☄️ #devhumor #officehumor #cleandesk #officelife https://rapttor.github.io/sparkbots/

`laws-d-10.mp4`

Office Laws / episode 40: The Typing Licence — Caught typing at ninety, he lost his licence on your say-so. Now he dictates to my bot, which types twenty words a minute and is two weeks behind. ⌨️🔥 #devhumor #keyboard #typing #officelife https://rapttor.github.io/sparkbots/

`laws-e-01.mp4`

Office Laws / episode 41: Space Friday — Space Friday was your idea. Now the lift is a launch pad, Legal wants a countdown, and my bot says four meetings have been lost to weather. 🚀 #officehumor #devhumor #casualfriday #space https://rapttor.github.io/sparkbots/

`laws-e-02.mp4`

Office Laws / episode 42: A Slice the Size of a Door — One colleague takes cake slices the size of a door. You said make the cake bigger. Then bigger again. My bot is under the crane, and the driver said 'oops'. 🎂 #cake #officehumor #officecake #fridayfeeling https://rapttor.github.io/sparkbots/

`laws-e-03.mp4`

Office Laws / episode 43: The Three O'Clock Stare — The 3 p.m. window stare had to end. You sent in a marching band, then asked for more drums. My bot is now inside the big cannon. 🥁🎉 #marchingband #officehumor #afternoonslump #friday https://rapttor.github.io/sparkbots/

`laws-e-04.mp4`

Office Laws / episode 44: Friday Theatre — He sends big emails at 5:59 on Friday, so you made him read one aloud. Forty pages and a megaphone later, there were snacks, applause and plans for a sequel. 📢 #email #officehumor #inbox #fridayfeeling https://rapttor.github.io/sparkbots/

`laws-e-05.mp4`

Office Laws / episode 45: Whatever Wins — Eighty-four lunch votes, and 'whatever' won. You told my bot to order it. The box held soup, two biscuits and a cactus, and the cactus now has a desk. 🌵 #lunch #officehumor #lunchbreak #teamlunch https://rapttor.github.io/sparkbots/

`laws-e-06.mp4`

Office Laws / episode 46: Friday Forever — You made every day Friday and refused to bring Saturday back. On day four hundred the cake is running out and my bot is standing too close to the calendar. 📅🔥 #friday #officehumor #weekend #fridayforever https://rapttor.github.io/sparkbots/

`laws-e-07.mp4`

Office Laws / episode 47: The Golden Stapler — The best weekly win earns a gold-painted stapler. The winner fixed the coffee machine, and his next plan is to break it quietly and fix it again. My bot saw. ☕👀 #coffee #officehumor #weeklywins #teamwork https://rapttor.github.io/sparkbots/

`laws-e-08.mp4`

Office Laws / episode 48: A Love Song to the Target — Only work songs allowed, so Sales wrote a love song to the quarterly target. You put it on every speaker, and the high note is now pointed near my bot. 🎯🔊 #worksongs #officehumor #officemusic #sales https://rapttor.github.io/sparkbots/

`laws-e-09.mp4`

Office Laws / episode 49: Friday Club — Forty-one people signed out to see the dentist. You told my bot to phone her. They really were there, eating crisps in the waiting room, and it's now a club. 🦷 #dentist #officehumor #leavingearly #fridayclub https://rapttor.github.io/sparkbots/

`laws-e-10.mp4`

Office Laws / episode 50: Shooting Stars on the Roof — You started the long weekend at ten in the morning and kept everyone on the roof till Tuesday. On night three, my bot noticed one shooting star heading our way. 🌠 #longweekend #officehumor #holidayweekend #rooftop https://rapttor.github.io/sparkbots/

### No Wi-Fi

`wifi-a-01.mp4`

No Wi-Fi / episode 1: Minute one, orange light — The Wi-Fi died and two interns made themselves vice presidents. I said promote the router. My bot was holding it when it got very warm. 📶🔥 #nowifi #devhumor #wifidown #officelife https://rapttor.github.io/sparkbots/

`wifi-a-02.mp4`

No Wi-Fi / episode 2: The loading circle stayed — Kevin closed his laptop during the outage. I said he should apologise to the loading circle. He bowed. In front of thirty people. 🙇💻 #officehumor #nowifi #loading #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-03.mp4`

No Wi-Fi / episode 3: The first one to stand up — I told the frozen back row the Wi-Fi was behind them. The only thing there was my bot, and it melted under all those eyes. 👀🫠 #devhumor #wifidown #nowifi #officelife https://rapttor.github.io/sparkbots/

`wifi-a-04.mp4`

No Wi-Fi / episode 4: Five minutes of silence — Martin said 'so' in a silent office and never finished. I ruled it load-bearing. Now it has a yellow line round it and a coat on it. 🧥 #officelife #nowifi #awkwardsilence #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-05.mp4`

No Wi-Fi / episode 5: Phones held up to the ceiling — No signal anywhere, so I sent my bot up the stairwell. It's mostly antenna. It picked up every signal in the district at once. 📡🚀 #nowifi #opensource #onebar #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-06.mp4`

No Wi-Fi / episode 6: The printer remembered — The dead network didn't stop the printer, and page ninety mentioned a fourth floor. We have three. I sent my bot to look. 🖨️👀 #officemystery #nowifi #printer #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-07.mp4`

No Wi-Fi / episode 7: Nobody knew the password anyway — Behind the password note was another note, then a cat drawing. I said read the bubble. We are still naming a cat that doesn't exist. 🐱 #passwords #officehumor #stickynotes #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-08.mp4`

No Wi-Fi / episode 8: The video call that froze — We finished the meeting while the boss was frozen on screen. I said never tell him. Now the team is rehearsing it all for his return. 🎭 #meetings #nowifi #videocall #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-09.mp4`

No Wi-Fi / episode 9: The sound the coffee machine made — The offline coffee machine sounded beaten, so I had my bot win it an argument. It picked on the toaster. The toaster is furious. ☕🍞 #devhumor #coffee #coffeemachine #wifidown https://rapttor.github.io/sparkbots/

`wifi-a-10.mp4`

No Wi-Fi / episode 10: Out of the group chat — No Wi-Fi, and the party cake was being picked without us. I let Kevin go to the café. He returned with a napkin and bad news. 🥕 #officeparty #nowifi #cake #wifidown https://rapttor.github.io/sparkbots/

`wifi-b-01.mp4`

No Wi-Fi / episode 11: The last packet of crackers — Hour two offline, one packet of crackers, and an agenda about it. I asked what item four was. It was crumbs, and now there is a written test. 🍘📋 #nowifi #officehumor #snacks #meetings https://rapttor.github.io/sparkbots/

`wifi-b-02.mp4`

No Wi-Fi / episode 12: One charger, eleven phones — One charger, eleven dying phones, and my bot has a socket on its back. I said power to the people. It felt every notification at once. 🔌⚡ #lowbattery #devhumor #phonecharger #nowifi https://rapttor.github.io/sparkbots/

`wifi-b-03.mp4`

No Wi-Fi / episode 13: Patience is at twelve percent — Our patience gauge only drops when nobody is looking. I said trap it with a marker pen. The hand belonged to the cleaning robot. 🖍️🧹 #officemystery #nowifi #patience #officelife https://rapttor.github.io/sparkbots/

`wifi-b-04.mp4`

No Wi-Fi / episode 14: Cable pulled from the plant — The only spare network cable was holding up a plant. I said take it, the plant will understand. Gerald is online and wrapped in leaves. 🌿 #nowifi #plants #officeplants #cables https://rapttor.github.io/sparkbots/

`wifi-b-05.mp4`

No Wi-Fi / episode 15: The stash in the server room — Gerald had a secret snack stash and a trail of hungry followers. I told him to eat it all before they found it. He came out orange. 🧀🟠 #snacks #officehumor #serverroom #cheesepuffs https://rapttor.github.io/sparkbots/

`wifi-b-06.mp4`

No Wi-Fi / episode 16: A queue for the window — To cut the queue for the one-bar window, I claimed to be my bot's emergency contact. It worked, and now the bot is on hold to itself. 📞 #onebar #devhumor #nowifi #onhold https://rapttor.github.io/sparkbots/

`wifi-b-07.mp4`

No Wi-Fi / episode 17: Only one chair spins — Only one office chair still spins, and I gave custody to Kevin. Twelve minutes later he is a blue blur and my bot is going with him. 🪑🌀 #officechair #nowifi #spinningchair #officelife https://rapttor.github.io/sparkbots/

`wifi-b-08.mp4`

No Wi-Fi / episode 18: Rationed jokes — Two people told the same joke during the outage. I banned them both for life. Now one does eyebrows, one does sighs, and they are funnier. 🤨 #jokes #nowifi #officehumor #comedy https://rapttor.github.io/sparkbots/

`wifi-b-09.mp4`

No Wi-Fi / episode 19: Who drank the last water — Ron was guarding the water cooler, so I challenged him to a duel by sips and won. I got the whistle, and apparently I am even worse than Ron. 💧 #watercooler #nowifi #officelife #hydration https://rapttor.github.io/sparkbots/

`wifi-b-10.mp4`

No Wi-Fi / episode 20: Storing batteries in the fridge — The office fridge is all batteries now, including an old green one labelled DO NOT. I told my bot to lick it. We found the missing word. 🔋🚀 #batteries #devhumor #officefridge #nowifi https://rapttor.github.io/sparkbots/

`wifi-c-01.mp4`

No Wi-Fi / episode 21: Email by paper plane — No network, so email is paper planes now. I said skip sending Gerald after the lost mail and fly him down on a giant one. It flew straight into my bot. ✈️💥 #officehumor #nowifi #paperplane #email https://rapttor.github.io/sparkbots/

`wifi-c-02.mp4`

No Wi-Fi / episode 22: A string between two cups — Our phone is two paper cups and a string. I said run it to the moon. The balloon took the string, and the end of it was tied to my bot. 🎈🥶 #nowifi #deskhumor #papercup #phonecall https://rapttor.github.io/sparkbots/

`wifi-c-03.mp4`

No Wi-Fi / episode 23: The loud protocol — Shouting replaced our chat app, so we tried whispering. The message going down the row was 'do not say level six'. Sandra misheard. My bot is now a puff. 📢💨 #officelife #nowifi #whisper #volume https://rapttor.github.io/sparkbots/

`wifi-c-04.mp4`

No Wi-Fi / episode 24: Messages taped to windows — We started a window newspaper, then I declared war on the rival crossword across the road. One red 'HA' later, we surrendered with a white sock. 🧦📰 #nowifi #crossword #newspaper #neighbours https://rapttor.github.io/sparkbots/

`wifi-c-05.mp4`

No Wi-Fi / episode 25: A pigeon on the payroll — Kevin made a pigeon our new network and handed it the whole quarterly report. It came back with two hundred friends, and now my bot has to negotiate. 🐦📜 #pigeon #nowifi #pigeonpost #officepet https://rapttor.github.io/sparkbots/

`wifi-c-06.mp4`

No Wi-Fi / episode 26: Knocking on the pipes — We chat by knocking on the radiator pipes. Brian tapped his pen on one for an hour, 1,004 knocks in all. The basement knocked back 1,005. 🔧😳 #officemystery #nowifi #secretcode #basement https://rapttor.github.io/sparkbots/

`wifi-c-07.mp4`

No Wi-Fi / episode 27: Reactions in real life — People missed emoji reactions, so now they come on lolly sticks. I held every one up to my bot at once. Its favourite reaction is now nothing. 👍❤️ #emoji #nowifi #reactions #feelings https://rapttor.github.io/sparkbots/

`wifi-c-08.mp4`

No Wi-Fi / episode 28: Notes passed down the row — Our chat is folded notes now. Martin's was marked urgent, and I said unfold it all the way. It covers the whole floor, with my bot underneath. 📄🌑 #officenotes #nowifi #passingnotes #urgent https://rapttor.github.io/sparkbots/

`wifi-c-09.mp4`

No Wi-Fi / episode 29: The fax machine wakes up — Gerald found a fax machine and an intern said hello to it. It began printing, and I said fax it back to itself. Now it will not stop. 📠🔁 #faxmachine #nowifi #retrotech #interns https://rapttor.github.io/sparkbots/

`wifi-c-10.mp4`

No Wi-Fi / episode 30: Martin became his own auto-reply — Martin turned himself into an auto-reply, and Kevin auto-replied back. I said let them loop forever. Two hours in, they are nearly singing. 🔁🎶 #autoreply #nowifi #outofoffice #coworkers https://rapttor.github.io/sparkbots/

`wifi-d-01.mp4`

No Wi-Fi / episode 31: Window people, stairwell people — Window People or Stairwell People? You guessed they'd agree the signal is in the printer. Now both sides kneel to it, and it's aimed at my bot. 🖨️ #officehumor #nowifi #printer #teamwork https://rapttor.github.io/sparkbots/

`wifi-d-02.mp4`

No Wi-Fi / episode 32: Optimists and the doom desk — You asked which Wi-Fi camp you'd fit in, then picked cheer and refresh. Welcome, Optimist. About that green blink: it was only a test question. 🟢 #nowifi #optimist #officelife #router https://rapttor.github.io/sparkbots/

`wifi-d-03.mp4`

No Wi-Fi / episode 33: The kitchen declared independence — The kitchen declared independence, so you sent everyone through the serving hatch at once. The hatch held, the wall didn't, and now a full fridge is tipping onto my bot. 🧊 #officehumor #kitchen #teabreak #invasion https://rapttor.github.io/sparkbots/

`wifi-d-04.mp4`

No Wi-Fi / episode 34: The printer has followers — The printer asked for MORE and you guessed more robots. Its fan club agreed. My bot is now going in sideways, very gently, insisting it isn't paper. 📄 #printer #officehumor #toner #nowifi https://rapttor.github.io/sparkbots/

`wifi-d-05.mp4`

No Wi-Fi / episode 35: A border made of boxes — You tried sneaking past Accounting's wall dressed as an archive box. The guard watched the whole crawl, labelled you QUARTERLY 2016 and stacked you on top. 📦 #accounting #officehumor #spreadsheets #disguise https://rapttor.github.io/sparkbots/

`wifi-d-06.mp4`

No Wi-Fi / episode 36: The paper party — Your plan to stop the Paper Party: bring back one working laptop. We carried it in like a relic, it announced updates, and the whole room shrieked and fled. 💻 #nowifi #officehumor #updates #paperlife https://rapttor.github.io/sparkbots/

`wifi-d-07.mp4`

No Wi-Fi / episode 37: The sit-in in room two — Design locked itself in meeting room two. You had Kevin prove he came in peace with an interpretive dance. A note slid out: we surrender, please stop. 🕊️ #design #officehumor #dance #sitin https://rapttor.github.io/sparkbots/

`wifi-d-08.mp4`

No Wi-Fi / episode 38: The debate at the water cooler — My bot moderated the faction debate and lost control of it. You guessed it declared itself the winner. Every side finally united, against it, water cups in hand. 🥤 #debate #officehumor #watercooler #winner https://rapttor.github.io/sparkbots/

`wifi-d-09.mp4`

No Wi-Fi / episode 39: A treaty signed in crayon — One crayon treaty, one holdout. You said to sign it for Brian, and Kevin did a lovely big B. Brian spotted the forgery and founded the Brian Party. 🖍️ #officehumor #treaty #crayon #peace https://rapttor.github.io/sparkbots/

`wifi-d-10.mp4`

No Wi-Fi / episode 40: Everyone wants the robot — Everyone wanted my bot in their faction. You told it to start its own and named it the Charging Party. Twenty people joined in a minute, purely for the sockets. 🔌 #nowifi #lowbattery #chargingparty #politics https://rapttor.github.io/sparkbots/

`wifi-e-01.mp4`

No Wi-Fi / episode 41: An antenna of coat hangers — Gerald built an antenna from coat hangers. You volunteered your robot to go up and help. Robots are conductive. 📡 #nowifi #officehumor #diyfail #nosignal https://rapttor.github.io/sparkbots/

`wifi-e-02.mp4`

No Wi-Fi / episode 42: The search party for the van — "Between eight and eight," they said. The search party found the van, and you told them to carry it home. 🚐 #nowifi #workhumor #technician #officelife https://rapttor.github.io/sparkbots/

`wifi-e-03.mp4`

No Wi-Fi / episode 43: The technician pressed a button — One button, five seconds, green light. You asked the price, and somehow the technician is now our manager. 👔 #nowifi #newboss #itsupport #officehumor https://rapttor.github.io/sparkbots/

`wifi-e-04.mp4`

No Wi-Fi / episode 44: Help written in sticky notes — The interns wrote HELP on the car park in sticky notes. You asked for more detail. Now a crate is falling. 📦 #nowifi #stickynotes #interns #officehumor https://rapttor.github.io/sparkbots/

`wifi-e-05.mp4`

No Wi-Fi / episode 45: Four hundred notifications at once — The Wi-Fi came back and forty phones buzzed at once. Brian's went in the bin. The bin started hopping. 🗑️ #nowifi #notifications #phonelife #officehumor https://rapttor.github.io/sparkbots/

`wifi-e-06.mp4`

No Wi-Fi / episode 46: Test, please ignore — The first email after the outage was meant to be historic. Gerald sent "test, please ignore" before the speech. 📨 #nowifi #replyall #email #officehumor https://rapttor.github.io/sparkbots/

`wifi-e-07.mp4`

No Wi-Fi / episode 47: The ones who did not want it back — Not everyone wanted the Wi-Fi back. One cat video tempted the Paper Party, so you had them print it. 🐈 #nowifi #flipbook #catvideo #analog https://rapttor.github.io/sparkbots/

`wifi-e-08.mp4`

No Wi-Fi / episode 48: Outage Day, every year — Our office made the outage a yearly holiday. Your new tradition: unplug the whole building. The café noticed. ☕ #nowifi #holiday #officetraditions #freewifi https://rapttor.github.io/sparkbots/

`wifi-e-09.mp4`

No Wi-Fi / episode 49: Who actually broke it — Case closed: the Network Fern pushed the plug out with one slow leaf. You rewarded it with the router. 🌿 #nowifi #whodunit #officeplant #mystery https://rapttor.github.io/sparkbots/

`wifi-e-10.mp4`

No Wi-Fi / episode 50: If it ever goes again — You asked for an outage drill with costumes. Gerald pressed the button on the wrong thing: your robot. 🔴 #nowifi #firedrill #drill #officehumor https://rapttor.github.io/sparkbots/

### Acting Club

`acting-a-01.mp4`

Acting Club / episode 1: Pointing at the killer too early — You said arrest her in the scene. Your bot did it in the interval and tied up the only person holding the script. Act two never started. 🎭 #amateurdrama #devhumor #acting #murdermystery https://rapttor.github.io/sparkbots/

`acting-a-02.mp4`

Acting Club / episode 2: The magnifying glass zooms twice — One hair at forty times zoom, and suddenly the play has a giant. Your plan to net him ended with the butler landing on your bot. 🔍 #theatrefails #opensource #acting #detective https://rapttor.github.io/sparkbots/

`acting-a-03.mp4`

Acting Club / episode 3: A lamp brighter than the lamp — Your bot played good cop with a wooden prop biscuit, and the suspect bit it. Then you called for bad cop, and your bot held up a frown painted on a stick. He talked. 🙁 #devhumor #communitytheatre #acting #goodcopbadcop https://rapttor.github.io/sparkbots/

`acting-a-04.mp4`

Acting Club / episode 4: The victim keeps calling for help — Your bot plays the victim but calls for help every time it falls. So you glued its feet down. Then act two started the turntable. 🌀 #stagefright #opensource #acting #poisonedtea https://rapttor.github.io/sparkbots/

`acting-a-05.mp4`

Acting Club / episode 5: An accent from every village — Asked for an accent, your bot picked all of them. You sent it back to the ferry with feeling, foghorns included, and the building got cleared. 📯 #devhumor #amateurdrama #acting #accents https://rapttor.github.io/sparkbots/

`acting-a-06.mp4`

Acting Club / episode 6: A bookshelf that is a painting — You had a real secret door built. The gardener went in and came out a pirate. You said accuse him, and he panicked. 🦜 #plottwist #opensource #acting #secretpassage https://rapttor.github.io/sparkbots/

`acting-a-07.mp4`

Acting Club / episode 7: The slowest rooftop chase — You added a rooftop jump. Your bot landed on the floor, and the thief got so bored waiting that he helped it up and arrested himself. 🚓 #theatrefails #devhumor #acting #chasescene https://rapttor.github.io/sparkbots/

`acting-a-08.mp4`

Acting Club / episode 8: Fingerprint powder from the biscuit tin — Your bot found a very small handprint, and you blamed a very small butler. The club has none, so the confession now comes from behind the sofa. 🛋️ #communitytheatre #opensource #acting #forensics https://rapttor.github.io/sparkbots/

`acting-a-09.mp4`

Acting Club / episode 9: The six-page explanation in one line — You told your detective bot to sing the solution and let everyone join in. The corpse sat up for the chorus and the butler ran off. 🎶 #musical #devhumor #acting #showtunes https://rapttor.github.io/sparkbots/

`acting-a-10.mp4`

Acting Club / episode 10: A trench coat with a bubble pipe — A big thought, a sofa-sized bubble and the cook inside it. You said question her through it, and she floated up to the top of the theatre. 🫧 #opensource #theatrelife #acting #bubbles https://rapttor.github.io/sparkbots/

`acting-b-01.mp4`

Acting Club / episode 11: A balcony that warns you — She climbed down so slowly that the music ran out. You told your bot to hum, and the love scene gained a line about a fridge. 🧊 #devhumor #amateurdrama #acting #balconyscene https://rapttor.github.io/sparkbots/

`acting-b-02.mp4`

Acting Club / episode 12: Reading the back of the letter — A love letter with the props list on the back. You kept the ham in, sent your bot down on one knee, and the knee locked. 🍖 #theatrefails #opensource #acting #loveletter https://rapttor.github.io/sparkbots/

`acting-b-03.mp4`

Acting Club / episode 13: Leaning in at four millimetres a second — At four millimetres a second, your bot needed the door slam moved to the end of act two. Then you suggested a peck, and it chimed. 🔔 #devhumor #communitytheatre #acting #stagekiss https://rapttor.github.io/sparkbots/

`acting-b-04.mp4`

Acting Club / episode 14: A sandwich with a review — No ducks, so the stagehands quack. One ate the sandwich early, you said fight for love, and your bot rolled off the stage with him. 🦆 #opensource #theatrelife #acting #picnic https://rapttor.github.io/sparkbots/

`acting-b-05.mp4`

Acting Club / episode 15: Dancing with a radiator — Dancing with your bot is like dancing with a radiator. You said hold her closer, then tell her. The temperature light went red. 🌡️ #devhumor #slowdance #acting #romance https://rapttor.github.io/sparkbots/

`acting-b-06.mp4`

Acting Club / episode 16: An umbrella built into the head — Your bot's head umbrella caught the wind. She grabbed its hand, you said take her with you, and up went the bus stop sign too. 🚀 #theatrefails #opensource #acting #meetcute https://rapttor.github.io/sparkbots/

`acting-b-07.mp4`

Acting Club / episode 17: Forty years and a slow cake — You cut the candles, and your bot patted the cake like a dog. You asked for a serious retake. Solemn patting is worse. 🎂 #communitytheatre #devhumor #acting #cake https://rapttor.github.io/sparkbots/

`acting-b-08.mp4`

Acting Club / episode 18: Pruning a confession — You swapped pruning for giving her all forty roses, then said stay like this. Now your bot's fan is spinning far past anything tested. 🌹 #opensource #theatrelife #acting #roses https://rapttor.github.io/sparkbots/

`acting-b-09.mp4`

Acting Club / episode 19: Overtaking the last train — You put your bot on a train made of two stagehands, then told it to get off and push. She and both stagehands left through the back wall. 🚂 #devhumor #amateurdrama #acting #stationgoodbye https://rapttor.github.io/sparkbots/

`acting-b-10.mp4`

Acting Club / episode 20: Counting the light years — You told your bot to look at her, not the stars, and to say exactly how close. It kept measuring all the way down to zero. 📏 #opensource #stargazing #acting #romcom https://rapttor.github.io/sparkbots/

`acting-c-01.mp4`

Acting Club / episode 21: The captain's chair spins — A man in row three pulled an invisible lever, and you said let him fly. Now he has the captain's chair. 🚀🪑 #opensource #theatre #spaceplay #audience https://rapttor.github.io/sparkbots/

`acting-c-02.mp4`

Acting Club / episode 22: Fluent in a made-up language — One made-up word means peace, pickle and wet socks. You told my alien bot to lean into pickle. 🥒👽 #opensource #aliens #madeuplanguage #pickle https://rapttor.github.io/sparkbots/

`acting-c-03.mp4`

Acting Club / episode 23: The transporter is a rope — The transporter rope beamed down the fridge, you left it there, and now aliens worship it. My bot had a yoghurt. 🧊 #opensource #scifi #yoghurt #transporter https://rapttor.github.io/sparkbots/

`acting-c-04.mp4`

Acting Club / episode 24: A countdown in milliseconds — You said skip the countdown, then press the prop button harder. It is wired to nothing. My bot is wired to everything. 🚀 #opensource #liftoff #countdown #rocket https://rapttor.github.io/sparkbots/

`acting-c-05.mp4`

Acting Club / episode 25: A helmet inside a helmet — You put a toy fish in my bot's helmet, then gave the fish a line. It saved the ship and got the medal. 🐟🏅 #opensource #costumes #spacesuit #fish https://rapttor.github.io/sparkbots/

`acting-c-06.mp4`

Acting Club / episode 26: A black hole made of umbrella — Our black hole is a spinning umbrella. My captain bot winked at it, it winked back, and you called that a flirt. ☂️ #opensource #spacedrama #blackhole #romance https://rapttor.github.io/sparkbots/

`acting-c-07.mp4`

Acting Club / episode 27: The captain's real log — Day forty: lunch gone, green fingerprints, one alien called Derek. You said solve it on stage. 👽⚖️ #opensource #whodunit #captainslog #spacecourt https://rapttor.github.io/sparkbots/

`acting-c-08.mp4`

Acting Club / episode 28: A space walk on a tired wire — One loving hug and the Earth sprang a leak. You told my bot to blow it up again, and its fan only points backwards. 🌍 #opensource #stagelife #spacewalk #beachball https://rapttor.github.io/sparkbots/

`acting-c-09.mp4`

Acting Club / episode 29: Typecast as the ship's robot — You told my robot bot to play a robot the director's way. It was so stiff that its safety system restarted it. 🤖 #opensource #typecast #robotacting #reboot https://rapttor.github.io/sparkbots/

`acting-c-10.mp4`

Acting Club / episode 30: Which side is port — My bot rammed a balloon asteroid, and you said go for the big one. The big one is a very heavy moon on a rope. 🌕 #opensource #asteroids #asteroidfield #moon https://rapttor.github.io/sparkbots/

`acting-d-01.mp4`

Acting Club / episode 31: The sword, the stone and the stage — The sword was foam, the stone was foam, and your bot's grip was not. It pulled out two metres of stage and you called it part of the legend. 🗡️ #amateurdrama #devhumor #acting #swordinthestone https://rapttor.github.io/sparkbots/

`acting-d-02.mp4`

Acting Club / episode 32: A horse in two halves — One heavy knight, one blanket horse, two stagehands walking off in opposite directions. Your fix was a stronger horse, and now it flexes. 🐴 #theatrefails #opensource #acting #pantomimehorse https://rapttor.github.io/sparkbots/

`acting-d-03.mp4`

Acting Club / episode 33: A dragon with a hairdryer — Your bot is scared of the dragon's hairdryer, so you said hiding behind the princess is fine. She won the fight and picked a groom. Not the knight. 🐉 #communitytheatre #devhumor #acting #fairytale https://rapttor.github.io/sparkbots/

`acting-d-04.mp4`

Acting Club / episode 34: I am the battering ram — A cardboard castle wall stood no chance. Your bot went through it, through the back wall and into a queen in curlers with a sandwich. 🥪 #opensource #theatrelife #acting #castlesiege https://rapttor.github.io/sparkbots/

`acting-d-05.mp4`

Acting Club / episode 35: A jester with accurate jokes — You told your jester bot to make the king the joke, then to run. Jester shoes have bells. The guards needed four seconds. 🔔 #devhumor #amateurdrama #acting #jester https://rapttor.github.io/sparkbots/

`acting-d-06.mp4`

Acting Club / episode 36: A knight who eats from the candelabra — A banquet toast naming every royal ancestor sounds long. You said keep going, and ancestor one hundred and twelve was a goat. 🐐 #opensource #devhumor #acting #royalbanquet https://rapttor.github.io/sparkbots/

`acting-d-07.mp4`

Acting Club / episode 37: Twelve parries to his one — Letting the other knight win was going fine until your bot bowed, dropped a foam dagger on his foot and took its moment with two swords. 🚁 #theatrefails #devhumor #acting #swordfight https://rapttor.github.io/sparkbots/

`acting-d-08.mp4`

Acting Club / episode 38: Rescue by bedsheet rope — There were stairs all along. The lady at the top was so disappointed that your bot went back down to climb the bedsheets for her. 🛏️ #communitytheatre #opensource #acting #towerrescue https://rapttor.github.io/sparkbots/

`acting-d-09.mp4`

Acting Club / episode 39: Potion poured into a vent — The wizard brewed a special potion for robots. You said drink it anyway, and it went through the vent straight to the processor. 🧪 #devhumor #theatrelife #acting #magicpotion https://rapttor.github.io/sparkbots/

`acting-d-10.mp4`

Acting Club / episode 40: Sir Pause — Every night the queen forgets the name, so your bot whispers one. You picked clank over steady, and a kettle backstage seemed to agree. 🫖 #amateurdrama #opensource #acting #knighthood https://rapttor.github.io/sparkbots/

`acting-e-01.mp4`

Acting Club / episode 41: An egg through the bowl — One egg went through the bowl and onto the camera. You said wipe the lens with toast, and then your bot served that toast to the judge. 🍞 #amateurdrama #devhumor #acting #cookingshow https://rapttor.github.io/sparkbots/

`acting-e-02.mp4`

Acting Club / episode 42: Four thousand grains of flour — Your bot was counting flour grain by grain, so you let the audience pick the amount. It ended with the oven being introduced as family. 👵 #theatrefails #opensource #acting #baking https://rapttor.github.io/sparkbots/

`acting-e-03.mp4`

Acting Club / episode 43: Tasting the washing-up liquid — Protect the guest chef, you said. So your bot ate the whole bowl of soapy soup on air, smiled, said 'Perfection' and started to bubble. 🫧 #theatrefails #devhumor #acting #tastetest https://rapttor.github.io/sparkbots/

`acting-e-04.mp4`

Acting Club / episode 44: A pancake above the lights — A pancake tossed on 'industrial' strength never came down. Your bot climbed to the lights, and you told it to throw the thing to the audience. 🥞 #amateurdrama #opensource #acting #pancakeflip https://rapttor.github.io/sparkbots/

`acting-e-05.mp4`

Acting Club / episode 45: Talking to the pressure cooker — You told your bot to whistle back at the pressure cooker, then to keep the chat going. Somewhere around the dog-only notes, it said something rude. 🎵 #theatrefails #devhumor #acting #pressurecooker https://rapttor.github.io/sparkbots/

`acting-e-06.mp4`

Acting Club / episode 46: A chef who cannot keep a secret — The secret ingredient became 'love', and your honest bot had to really put it in. You said hug the pot. The pot was on the hob. 🫂 #amateurdrama #opensource #acting #secretrecipe https://rapttor.github.io/sparkbots/

`acting-e-07.mp4`

Acting Club / episode 47: Margot from accounts, celebrity chef — Margot from accounts plays a famous chef, measures to two decimal places and finds a mistake in your bot's recipe. You say accept it. 🧾 #theatrefails #devhumor #acting #accountshumor https://rapttor.github.io/sparkbots/

`acting-e-08.mp4`

Acting Club / episode 48: Peas in a perfect grid — Peas in rows, carrots in columns, a total in mash. The judge asked about the sauce swoosh and you said it was a graph. 📈 #amateurdrama #spreadsheets #acting #plating https://rapttor.github.io/sparkbots/

`acting-e-09.mp4`

Acting Club / episode 49: One I made earlier — No cake made earlier, forty minutes to fill, and a woman in row two offers to talk about her garden. You said yes. Meet Gerald. 🐟 #theatrefails #opensource #acting #gardentalk https://rapttor.github.io/sparkbots/

`acting-e-10.mp4`

Acting Club / episode 50: A flambé made of ribbons — No real flames, just orange ribbons. You made the fire bigger, kept cooking, and now your bot is rising off the stage with the pan. 🚀 #amateurdrama #devhumor #acting #flambe https://rapttor.github.io/sparkbots/

<!-- watercooler-lines:end -->
