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
