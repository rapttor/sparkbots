# Changelog

Every change is also a task in `docs/TASKS.md` (the id is in brackets). Newest first.

## Unreleased

- **Marketing:** sharing the project page on social networks now shows a preview image with the logo, title, tagline and address (`og:`/`twitter:` tags and `og-image-1200x630.png`) [13.9.41].
- **Marketing:** `docs/schedule_plan.md` lists what is scheduled and published on Facebook and Instagram; `presskit/social/schedule-plan.mjs` writes it [13.9.39].
- **Marketing:** `presskit/social/ig-publish.mjs` publishes one video as an Instagram Reel; it sends nothing without `--send` (not yet run for real) [13.9.38].
- **Fixed:** a video render no longer stops when the headless browser dies; the video is tried again, up to three times [13.9.37].
- **Marketing:** `presskit/social/fb-schedule.mjs` schedules the water cooler videos, or any one video with its own text and time, as Facebook Reels; it sends nothing without `--send` [13.9.36].
- **Marketing:** every water cooler topic now has video scripts and its own opening scene (318 videos); the older scripts were written again.
- **Marketing:** video scripts, post texts and one-line descriptions for all 1050 water cooler chats [13.9.32, 13.9.34].
- **Marketing:** a one-line description with hashtags and the project page for every water cooler video, in `presskit/social/PROMO.md` [13.9.31].
- **Fixed:** the video renderer left a Chrome profile folder behind for every video and could fill the disk; it now cleans up, also after a failure [13.9.30].
- **Marketing:** videos for the Chat Only topic: its own opening scene and a script and post for all 50 chats [13.9.27].
- **Water cooler chats, new topic "Chat Only":** your agent gossips about Chatsworth, the assistant down the hall that can explain everything and do nothing. 50 chats [13.5.27].

## 1.2.0 (2026-11-29)

**A thousand water cooler chats, and robots that react to them.** Your agents now act out their replies in the 3D office, and the silliest answers earn you a spectacular (and harmless) destruction. Also in this release: "We need to talk about work", walking through furniture, and being shown as away in Unity.

- **Water cooler chats: a thousand of them.** Five more topics (Horoscope, Beta Days, Office Laws, No Wi-Fi, Acting Club) and every topic now has 50 chats, with reactions in the older ones too [13.5.25].
- **Fix, walking:** you no longer get stuck on furniture. You walk through everything except the robots [13.1.58].
- **We need to talk about work:** "Talk" has a new name. You beam to your agent's desk and a far-away agent is flown in by drone [13.1.57].
- **Water cooler chats:** five new topics with 50 chats each (Lunch Mystery, Appliance Soap, Conspiracy, Bot's Turn, Terms). Your bot now reacts in 3D, and the silliest answers can earn you one of seven spectacular (and harmless) destructions [13.5.23, 13.5.24].
- **Water cooler chat:** it now flows like a conversation. When one chat ends your bot carries on with the next one on the same topic, without repeating the last twenty; the answer box only holds answers [13.5.22].
- **Water cooler chats, Everything:** ask your bot a silly question, tell it how you mean it, and watch it walk to the server room, call the others over, steam or play dead. Questions and answers are mixed at random [13.5.20].
- **Water cooler chats, two new topics:** **Does not compute** (tell your bot a small insecurity and watch it overheat) and **Earthlings**, an opt-in roast where it laughs at every answer. The robot acts it out in 3D [13.5.18, 13.5.19].
- **Water cooler chats, new topic "Through the grapewire":** your agents pass on rumours they overheard, from the coffee machine to a dial-up modem. 20 rumours to start [13.5.13, 13.5.14].
- **Marketing:** a video script and post for every water cooler chat, with a guide, a checker and a renderer that reads them [13.9.24, 13.9.25].
- **Marketing:** the water cooler videos start with a cover picture, also saved as a PNG per topic, and end on a question that loops back to it [13.9.22, 13.9.23].
- **Water cooler chats:** replies now fit the answer you picked. 139 answers that shared an ill-fitting reply got their own, and 27 shared replies were reworded [13.9.21].
- **Fix, water cooler chat:** answering "Cereal first" in the dinner chat no longer gets a reply about jarred sauce [13.9.20].
- **Marketing:** water cooler chat videos for TikTok / Reels / Shorts, one per chat topic, with all three robots and post texts for X and other networks: `presskit/social/watercooler.mjs` [13.9.18, 13.9.19].
- **Unity, inactivity:** a forgotten avatar no longer stays in the room for hours. After about 2.5 minutes without keyboard or mouse a gentle "Still there?" appears; at 3 minutes you are shown as **away** to everyone (dimmed, asleep, 💤, counted as away in the list and on the pod); any keyboard or mouse use brings you back; after 30 minutes away you are moved out of Unity and leave a plain ghost, with a note in the Unity panel. The relay enforces it too (silence for 4 minutes means away, 30 minutes away means removed), so a frozen tab or a laptop asleep cannot stay in either, and older clients are removed the same way. Only whether you are active is sent, never what you do. `?unityidle=0.05` shrinks the times for testing; the relay times are `AWAY_AFTER_MIN` / `AWAY_KICK_MIN`; `pnpm idle` in `relay/` tests it on a short clock [15.23].
- **Unity:** the pod's head count now also says how many are away ("Unity · 3 here", or "· 2 away" when everybody is asleep).

## 1.1.1 (2026-11-25)

Unity polish and a README that finally shows what SparkBots looks like. `v1.1.0` introduced Unity; this is the first release with the finished README and screenshots.

- **Unity:** `[` and `]` turn the view (like in the office) and the walking keys follow the camera, so the amenities on every side can be seen from the front [15.22].
- **Unity:** the list of visitors and the list of ghosts scroll inside their own cards instead of being cut off at the edge of the screen when a room is busy [15.22].
- **README:** a titled **Unity: the public lobby** section (how to turn it on, what is in there, ghosts and the goodbye menu, controls, what is shared and what the relay sees, running your own relay, the demo crowd); a "New in 1.1" note; a screenshots section; the keys and features that were missing (quick map, follow / fork / nudge, the Server room's MCP list, how the three tools look) [15.22].
- **Screenshots:** new Unity and pod pictures, all from demo data. `presskit/screenshots/capture-unity.mjs` takes them from an isolated sandbox (empty home folder, `?fixture=40` and the client-only `?unitycrowd=N`), so no real session, project or chat can appear [15.22].

## 1.1.0 (2026-11-25)

**Unity**, an optional public lobby for everyone who uses SparkBots, and the small relay behind it (`relay/`, a Cloudflare Worker). Off by default: while it is off, SparkBots makes no connection to anything. Switching it on is explained in the Unity panel (what is shared, what the relay sees).

- **Unity:** a glowing pod in the office opens a separate 3D space (the office pauses underneath) where everybody who is in Unity meets, drawn as the owner character they chose in Settings (avatar, look, colour), walking, never the hand [15.4-15.6, 15.11, 15.12].
- **Phone booth:** everybody arrives through a phone booth in the middle; leaving opens a goodbye menu (leave a message, just go, or stay) [15.15].
- **Ghosts:** when you leave, a faint figure stays behind until you come back: with your message if you left one, without it if you just went, and in broken pieces if the window was simply closed [15.9, 15.14, 15.16].
- **Amenities:** a town of 16 original, mostly animated things on a spiral around the booth (water cooler, a fax and a big copier that feed shredders, a gold statue of the maker at twice your size, a boxing ring where agent types throw bytes, a plant, a stapler monument, coffee, vending, a duck shrine, a commit whiteboard, ping-pong, arcade, campfire, jukebox, a giant keyboard floor), nine more when a room is busy. The ring around each one turns gold when two or more people stand and talk in it [15.17-15.20].
- **Pod head count:** the pod in the office shows "Unity · N here" while Unity is on [15.10].
- **Safety for a public room:** per-IP limits, flood cutoff, plain-text bubbles without links, reserved names, mute and report in the client, bans and an admin tool for the relay owner [15.13].
- **Identity:** a random secret in `~/.agent-office/unity.json` (never in a URL); the relay stores only its hash. No accounts.
- **Performance:** far-away characters are drawn as cheap instanced stand-ins, name tags only for the nearest people; `?unitycrowd=N` shows a made-up crowd for testing (no network) [15.21].
- **Docs and tests:** README and `CLAUDE.md` privacy notes updated; layout, parser, server-settings and relay tests added.

## 1.0.0 (2026-11-24)

The first public release. Everything below was built before it; the entries are in the order they happened (newest first).

- **landing.sh:** the same one-script setup as install.sh, but it shows the landing page with an "Open SparkBots" button for your running session instead of the 3D office [13.9.12].
- **Camera:** hold `[` `]` to turn the view and `-` `=` to zoom (Shift = faster); zoom and turn buttons in the corner of the 3D view [13.1.56].
- **Hand mode:** the hand no longer pushes robots; its ring turns amber while a robot is under it, and a click opens that robot's dialog [13.1.55].
- **Docs:** `docs/PAGES.md` explains how to publish the landing page and why the workflow fails on a private repository; a new water cooler + race screenshot in the README, landing page and press kit [13.9.11].
- **Fresh install:** with no agent sessions yet the office is no longer an empty void: the plaza and all rooms are built anyway [13.9.15].
- **Setup:** `install.sh` / `install.ps1` / `landing.sh` can also install the agent CLIs (Claude Code, Codex, OpenCode, Ollama, llama.cpp): offered on a terminal, asked first, or `--tools` / `-Tools`; `--no-tools` skips [13.9.14].
- **Setup:** `install.sh` / `install.ps1`: clone the repo, run one script, and SparkBots is installed, built, started and open in the browser [13.9.10].
- **Race:** a race the agents start on their own no longer moves your camera or character [13.7.25].
- **Hand mode:** the owner's avatar is hidden, only the hand shows [13.1.54].

- **Hand mode:** the hand's ring pushes robots out of its way; a click or action with a robot in the circle opens its dialog [13.1.53].
- **Dialogs:** the sidebar closes when an agent's central dialog opens [13.1.53].
- **pnpm monitor:** press `o` in the terminal to open the page again [13.9.9].

- **Games:** agents far from a table are beamed there or carried by a drone instead of walking for minutes [13.7.24].
- **rapttor:** the header starts with the rapttor raptor logo and opens an About page (no icon on the right); a "made by" mark in the footer; the logo and logotype on the sponsor room wall [13.9.8].
- **Keymap:** keys with alternatives are stacked one below the other [13.1.51].
- **Keymap:** tabs for Basics, Games, Race and Popups (numbers explained); the keymap shows during the opening shot [13.1.50].
- **Intro:** the camera opens on the top view and sinks slowly to your character; skip it with a scroll, key or click, or switch it off in Settings [13.1.49].
- **Support:** the support card closes (× and Esc) and the Ethereum card shows a QR code [13.9.7].
- **Labels:** room bubbles no longer cover your character [13.1.47].
- **Owner:** the default outfit is a white t-shirt with a dino and blue denim jeans [13.1.48].
- **Camera:** starting a race from the top view no longer leaves the screen black; going to a game table or any spot from the top view dives back into the office [13.7.23].
- **Monster truck:** the somersault now moves it forward at double speed [13.7.22].
- **Race:** nitro for every car (charges in 9 s, Shift = 3x speed for a moment; the monster truck rears up on it); the monster truck's crash is now a forward somersault [13.7.21].
- **Monster truck:** wheelies on a hard start, rolls over 2-3 times if you brake on its back wheels, smoke from the chimneys, fire from the back, and its wheels run agents over [13.7.20].
- **Race:** running over agents now screams, thumps and screeches, and splashes green coolant on the windshield; tyres screech in drifts; sound can be switched off in Settings [13.7.19].
- **Race:** the driver view (C) puts the camera on the front of the vehicle, so the monster truck's body no longer blocks the road [13.7.18].
- **Games:** Play vs agent now works for every game: billiards (aim with the arrows, power, Space shoots) and basketball (stop the meter with Space) join pong, hockey, rock-paper-scissors and dice [13.7.17].
- **Support:** an Ethereum (mainnet) tip address in the sponsor room, the landing page and the README; clicking copies it [13.9.6].
- **Games you can play:** Play vs agent seats you at the table for pong, air hockey, rock-paper-scissors and dice, with your own controls and results saved as "You" [13.7.16].
- **Keys:** Z near an agent opens a numbered Perform picker; popups (weapon pick, reception menu, games) answer to number keys; the weapon pick closes when you leave the anger room [13.1.46].
- **Water cooler chat:** earlier lines float above the newest bubble like a stack of balloons [13.5.12].
- **Bubbles:** the coffee bubble disappears after a few seconds, and room bubbles no longer float above the sidebar or dialogs [13.4.9].
- **Support links:** Patreon and Buy me a coffee are live in the sponsor room, the landing page, the README and the press kit; the repository gets a Sponsor button via `.github/FUNDING.yml` [13.9.5].
- **Water cooler chat:** choosing it from an agent's menu beams the agent and takes you to the water cooler, instead of flying you to his empty desk [13.5.11].
- **Agent dialog:** new Status tab (numbers, caffeine, trophies, Show as…); Actions is shorter and no longer has Fork; Send to… offers Home, Game room and "out of my sight" first [13.1.45].
- **Water cooler chat:** Bye and Topic buttons on the agent's bubble, a topic picker (icon buttons) and 18 new threads in three new topics: Office, Dev and Gossip [13.5.10].
- **Water cooler chat:** your own answer bubble disappears after 5 seconds [13.5.9].
- **Water cooler chat:** the answer buttons in the bubbles can be clicked again; the agent you chat with wakes up and comes to you like a follower [13.5.8].
- **Games:** New game is now two buttons, Autoplay (agent vs agent) and Play vs agent; it calls free agents itself, says so when everyone is busy, and a guest bot fills a seat when only one agent is free [13.7.15]. Rankings tabs are compact icon buttons in one row [13.7.15].
- **Games:** starting a game with no idle agent now wakes a random sleeping one instead of saying nobody is free [13.7.14].
- **Coffee:** the drone brings your cup to wherever you are (also in hand mode); the caffeine level rises when the cup lands and the meter in the agent menu animates up to it [13.1.44].

## 2026-11-22
- **Adapters:** one registry of agent sources (Claude, Codex, OpenCode) drives discovery, liveness, parsing, tool activity and chat history; no more per-source branches in the model [12.1].
- **Desks:** new Settings switch "Desks", off by default: agents sit in a cubicle with a floating laptop instead of a desk [13.1.43].
- **Race:** results go into the Rankings (Race tab, winner vs lower finisher) [13.7.10d]; drivers' bots stand at the track side and watch, and drifting cars leave tyre marks [13.7.10e].
- **Database:** docs mention rewards; tests for schema version, in-memory DB and reopening a file [13.0.5, 13.0.6].
- **Walking:** a robot seated at its desk (or asleep) no longer pushes you out, so you can walk across desks and laptops [13.1.42].
- **Laptop screens:** the nearby open laptop shows the project, model and the agent's latest message, and refreshes every 5 s [13.1.41].
- **Board:** picking a project auto-loads its task list [13.3.7]; redesigned kanban (toned columns, hover cards, drop highlight, compose form) [13.3.1-2]; read-only Backlog.md lane with "Create from template" [13.3.3-5].
- **Hand mode:** click the floor and the camera glides there [13.1.30]; hold and drag to move the camera, grab-the-ground style [13.1.29].
- **Data center:** one rack per project with blinking LEDs, spinning tape reels, hydra cables, data packets, force field and inspector robots [13.2.1-2, 13.2.4].
- **Player/camera:** first visit starts near the plaza, start mode in Settings, E uses the nearest live robot, zoom readout, team name and expanded Perform actions in the agent menu [13.1.3, 13.1.4 (partly), 13.1.6, 13.1.7, 13.1.9 (partly)].
- **Stats:** stacked per-service chart (Claude / Codex / OpenCode) with service toggles, 7/30/90 d range and a "By service" table [13.3.9]; stats now refresh every 30 s and keep history of deleted transcripts [13.3.10].
- **Analytics forever:** usage history now lives in SparkBots' own SQLite file (`~/.agent-office/app.db`, hourly rows), so it outlives deleted transcripts [13.3.11].
- **Data console:** click the computer in the Data center, or press E near it, to open the Data room panel [13.2.7].
- **Merged from parallel sessions:** live reply streaming + "Allow this tool & retry" [7.41 a/b]; OpenCode Stop, run registry and board cards [14.3]; Data center rack aliases, click-a-rack search and renamed strings [13.2.3/5/6]; cubicles, caffeine, rate limit and nervous mode [13.4]; simulated water-cooler chat with 120 threads [13.5]; restaurant, gym extras, anger room and sponsor room [13.6, 13.8]; Codex liveness, stats/search and archived sessions [12.3/5/7]; MCP servers in the Server room [10.6].
- **Games:** framework with table instances and seats, per-agent rankings in SQLite, idle agents pair up and play pong, rock-paper-scissors, dice and air hockey, plus a scoreboard [13.7.1-6, 13.7.11].
- **Launch material:** new README, single-file `landing.html` with a sponsor section, and a `presskit/` with articles and SVG artwork [13.9].
- **Landing page v2:** floating Claude / Codex / OpenCode bots, an animated office with a coffee robot and data-center inspectors, "Supporting", real screenshots, project story, big GitHub button, sponsor last [13.9.5]; screenshot capture script and nicer `?fixture=N` demo data [13.9.6].
- **Press kit:** artwork now stars the logo with the Claude, Codex and OpenCode robots (generated by `presskit/artwork/generate.mjs`); the earlier invented mascot is gone [13.9.8].
- **Landing screenshots:** your hand-taken stats and map shots (map cropped to the sidebar).
- **Teams tab:** redesigned as a ledger with status lights per agent, plain-language flags, a state summary and keyboard-operable rows [13.9.7].
- **Perform menu:** one joined row of seven grey-until-hover icon tiles with a click-to-open explanation; every Perform action wakes a sleeping agent first.
- **Stats:** Refresh button (`POST /api/stats/refresh`).
- **Call to desk / send home:** click a desk to call its agent back, "Call to the desk" in the agent menu, clickable project badge and 🏠 in the menu header [13.1.31].
- **Restaurant:** glass in front of the chef and a kitchen that transforms with the cuisine [13.6.8]; **Fix:** games chips no longer cover the hand buttons, close-up shows Back in hand and walk mode [13.1.32].
- **Cafe and restaurant:** visible glass panes, a cafe barista that brews coffee (steam, stream, filling cup), chef arms and a prep table with flipping food and steam while cooking [13.6.9].
- **Stats ranges:** a "Today" view (hourly) and a month dropdown for every month in the database; the By service table follows the range [13.3.12].
- **Coffee by drone:** ordered coffee brews in 2.5 s at the cafe and a drone flies it to you or the agent [13.6.10].
- **Floating dock:** the side dock now floats over the 3D scene as a translucent force field and the camera re-centres instead of the view being pushed [13.1.33]; restaurant meals arrive by drone carrying the dish icon [13.6.11].
- **Claw machine:** over a prize icon = you get it (no dice, no slipping); clicks in the claw window no longer walk the character [13.7.9b].
- **Go there:** walk when near, beam (dematerialize / materialize) when far, to the centre of the room (not into the data center racks) [13.1.34].
- **Games popover:** two tabs, Rankings and New game [13.7.12]; **Anger room v2** merged (you hold the weapon, more debris, faster waves, exit from reception) [13.8.2c].
- **Stop button:** one big red Stop in the header ends games, smashing (and the race, soon) and flies the camera back to normal [13.7.13]; drone icons and labels no longer draw over the sidebar [13.1.35].
- **Sidebar colours:** each tab tints the sidebar in its own colour, configurable in Settings [13.1.36].
- **Race and Stop:** the race is a special mode ended by the header Stop, its setup lives in Games > New game, missiles fly straight and expire, the rocket kart is much faster; Stop (and Exit at reception) now ends the whole smashing session including its timer [13.7.10g, 13.8.2d].
- **Water cooler chat as bubbles:** the simulated chat now plays as slow typed 3D bubbles above you and the agent, auto-advance or a continue button, replies chosen from an option list, ended by Stop or by walking away [13.5.7].
- **Agent chat tab:** clicking a bot shows Actions and Chat & history tabs; the chat tab is the full live chat, and the dialog is resizable and remembers its size [13.1.37].
- **Desks walk-through:** agent desks no longer block you or the robots [13.1.38].
- **Compact chat composer:** one row, message box up to 15 lines, icon buttons with labels, Archive last and red, Attach as an icon in the box [13.1.39].
- **Chat composer v2:** model and new-worker are buttons in the same one-line button row; errors and notices are toasts; 401s explain where the run is sent [13.1.40].
- **Fix:** API calls with a query string no longer produce a bad token [13.3.8].
- **Tasks:** 13.0 reduced to a small `app.db` for new data; sync, card links and other tasks simplified or deferred; 7.41 split.
