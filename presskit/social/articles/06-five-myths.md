---
title: "Five myths about a 3D office for AI agents (and what is true)"
slug: five-myths
summary: "It's not a toy, it doesn't phone home, you don't have to walk around, it won't take over your agents, and it can't show your quota. Five myths about SparkBots, checked against the docs."
language: en
translation_of:
tags: [sparkbots, myths, privacy, ai coding agents, open source]
category: sparkbots
keyword: "is SparkBots safe"
cover:
video: 05-real-footage-every-room-is-a-panel.mp4
cta: "Check it yourself, the code is open: https://github.com/rapttor/sparkbots"
status: review
claims_checked: ["2D panels for every room: README and FAQ #2", "127.0.0.1, token, no telemetry, read-only: README 'Privacy' and presskit/articles/privacy-and-safety.md", "no --dangerously-skip-permissions: README 'Safety'", "fork instead of writing to terminal session: FAQ #6", "no subscription quota: FAQ #9, CLAUDE.md 4.5", "cost = estimate: FAQ #8", "format changes can break it: FAQ #7", "no independent security audit: privacy-and-safety.md 'Known limits'", "Unity opt-in: README"]
---

When you say "a 3D office for your AI agents", people reasonably assume a gimmick. Fair. Here are five assumptions we hear, and what the project's own docs say.

## Myth 1: "It's a toy"

Half true, and we won't hide it. There is a coffee factory, a race track with a monster truck, and idle agents who play pong. All of it is cosmetic, labelled as such, and never touches agent work.

But the core is plain: a status board. Which session is working, which is waiting for you, which is asleep. Stats by project, model and service. A kanban board that sends cards to agents. The jokes sit on top of a tool that is meant to be used.

## Myth 2: "It sends my code somewhere"

No. SparkBots runs on your own machine, listens only on `127.0.0.1`, needs a random token on every request, rejects requests from other websites, has no telemetry and makes no outside requests. It reads the folders your agents already write to and shows them in your browser.

One honest caveat: the agents themselves still talk to their own services, as they always did. SparkBots does not change that.

The single opt-in exception is Unity, a public lobby. It is off by default. If you switch it on, it shares only a display name, a character, your position and short chat bubbles, never agents, projects, paths or prompts.

## Myth 3: "I have to run around in 3D"

You don't. Every room is also a normal 2D panel: Teams, Control room, Stats, Board, Server room, Settings. Whatever you can do in 3D, you can reach from the menu.

## Myth 4: "A dashboard that talks to agents will wreck my sessions"

That is exactly the worry the rules were written for. A session open in your terminal is never written to; you get a fork. One run per session at a time, extra messages queue. Prompts are passed as arguments, never through a shell, so shell syntax in a message is just text. `--dangerously-skip-permissions` is never used, and per-project overrides can only be stricter. Stop only stops processes SparkBots itself started. It is read-only on your agents' folders and writes only to its own.

## Myth 5: "It shows my plan limits and real bills"

It doesn't, and we won't pretend. The numbers come from token counts in local transcripts, multiplied by a price table that shows its "last checked" date. They are estimates. Your subscription quota isn't in local files, so SparkBots can't show it.

## One more thing that is true

It can break. The tools' file formats are not public APIs. SparkBots skips what it can't parse and counts it, but an update to Claude Code, Codex or OpenCode can still need a fix. It has also not had an independent security audit. It is a personal tool, shared in case it helps someone else.

The code is open, so you don't have to take our word for any of this: https://github.com/rapttor/sparkbots

## Share text

**LinkedIn:** Five myths about SparkBots, our 3D office for AI agents: it's only a toy, it sends your code away, you must walk in 3D, it will wreck your sessions, it shows your quota. What the docs say about each. https://github.com/rapttor/sparkbots

**X:** "A 3D office for AI agents? Must be a toy that phones home." SparkBots: local only, 2D panels for everything, never writes into your open terminal session. Five myths checked. https://github.com/rapttor/sparkbots
