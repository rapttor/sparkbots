---
title: "Your first ten minutes with SparkBots, step by step"
slug: first-ten-minutes
summary: "Install it, open the office, find the robot that needs you, send it a message, hand it a task. A walk-through of a first session, with a safe way to try it before you have any agents."
language: en
translation_of:
tags: [sparkbots, how to, ai coding agents, install, tutorial]
category: sparkbots
keyword: "how to monitor claude code sessions"
cover:
video: 06-real-footage-fly-to-any-room.mp4
cta: "Grab it and try minute one: https://github.com/rapttor/sparkbots"
status: review
claims_checked: ["install.sh / install.ps1, Node check, opens browser: README 'Quick start'", "&fixture=40: README 'Quick start' and FAQ #12", "Space quick map, double-click project, Map tab: README 'What you get' and 'Controls'", "chat, fork, hire, queue, live-in-terminal guard: README", "kanban card to agent, Review not Done: README", "hooks optional with diff and backup: presskit/articles/privacy-and-safety.md"]
---

This is a walk-through for someone who has at least one AI coding agent installed (Claude Code, Codex or OpenCode) and has never opened SparkBots. Total time: about ten minutes, most of it the install.

## Minute 0 to 4: get it running

You need Node (22.13 or newer; 24 is recommended) and pnpm. You don't have to check: the install script does.

```bash
git clone https://github.com/rapttor/sparkbots.git
cd sparkbots
./install.sh
```

On Windows, use `powershell -ExecutionPolicy Bypass -File .\install.ps1`. The script checks Node and pnpm, offers to install what is missing (it asks first), installs the dependencies, builds, starts SparkBots and opens your browser. Everything stays inside the repository folder. It does not touch your agents' files.

## Minute 4: look first, with no real data

Not ready to see your real projects on screen? Add `&fixture=40` to the end of the address in your browser. The office fills with 40 demo workers. Nothing private appears. This is also how you take screenshots for a team chat.

Remove it again, and you see your own history: every project you have used an agent in, one team area each, with sleeping robots for old sessions.

## Minute 5: find your way around

- Press `Space`: a map opens. Click a room and you fly there.
- Double-click a project to go to its desks.
- Prefer menus? Every room is also a 2D panel: Teams, Control room, Stats, Board, Server room, Settings.

## Minute 6: start something in your terminal

Open a terminal and start an agent as you usually do. A few seconds later (about 15 without hooks) the robot for that session wakes up and glows teal. Ask it to do something that needs a permission, and the beacon above its desk turns amber. That is the moment SparkBots is for.

Hooks are an optional extra that make the state exact within seconds. Installing them shows you a diff, backs up your settings file first, and can be undone.

## Minute 7: talk to a robot

Click a robot and open its chat. Two details matter here.

If that session is open in a terminal right now, the input is disabled and you are offered a fork instead. SparkBots never writes into a session you are using, on purpose.

If the session is not open anywhere, type a message and it streams back live. Send a second message while it works and it waits in a queue.

## Minute 9: hand out a task

Open the Board, add a card, and send it to a worker, to a fork, or to a brand-new robot. When the run finishes, the card moves to Review. Done is yours to click.

## Minute 10: check the bill

Open Stats. Tokens by day, project, model and service, with an estimated cost. It is an estimate from a price table with a "last checked" date, not an invoice.

That is the loop: look, notice, answer, delegate, check. Everything else, from the coffee factory to the race track, is optional.

Start here: https://github.com/rapttor/sparkbots

## Share text

**LinkedIn:** Never opened SparkBots? Ten minutes: install (the script checks Node for you), try it with demo data, spot the robot with the amber beacon, reply to its session, send it a task, check the tokens. Free and local. https://github.com/rapttor/sparkbots

**X:** SparkBots in ten minutes: run ./install.sh, add &fixture=40 for demo robots, find the amber beacon, reply to that session, send a card, check tokens. Free, open source, local. https://github.com/rapttor/sparkbots
