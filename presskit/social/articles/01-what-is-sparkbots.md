---
title: "SparkBots: a tiny 3D office where your AI agents sit at desks"
slug: what-is-sparkbots
summary: "SparkBots turns every AI coding session into a little robot at a desk, so you see who is working, who is waiting for you and who is asleep. Free, open source, runs on your machine."
language: en
translation_of:
tags: [sparkbots, ai coding agents, claude code, open source, developer tools]
category: sparkbots
keyword: "AI coding agents dashboard"
cover:
video: 01-tabs-vs-office.mp4
cta: "Free and open source, take a look at https://rapttor.github.io/sparkbots/"
status: review
claims_checked: ["robot per session, project = team area, states working/waiting/asleep: README 'What you get'", "Claude Code, Codex, OpenCode supported: README 'Supported agents'", "local, 127.0.0.1, no telemetry: README 'Privacy'", "MIT licence: README 'Support the project'", "video 01 is illustrative motion graphics: PROMO.md section 5"]
---

Picture twelve terminal tabs. In each one, an AI coding agent is doing something: refactoring, running tests, asking a question. One of them stopped twenty minutes ago because it needs your permission to do something. Which one?

You don't know. Nobody does. You click through the tabs like a manager walking the floor with his eyes closed.

SparkBots is the fix, and it is a slightly silly one on purpose: **it turns your agents into a small 3D office.**

## One session, one robot

If you use Claude Code, Codex or OpenCode, every session you run becomes a robot sitting at a desk. Every project becomes a team area, so the robots working on your web shop sit together, away from the ones working on your API.

You read the room the way you would read a real one:

- **Teal glow:** it is working.
- **Amber beacon pulsing above the desk:** it needs you. Go.
- **Eyes closed, little Zzz:** asleep. Nothing running.
- **A wave:** it just finished a turn.

That is the whole core idea. Everything else is built around it.

## It is a window, not a leash

SparkBots reads the history your agents already keep on your computer. It does not edit or delete it. It runs on your own machine, listens only on `127.0.0.1`, has no telemetry, and makes no outside connections in its normal mode. It is free and open source under the MIT licence.

You can also talk to a robot: walk up to its desk (or open its chat panel) and send that session a message. If the session is already open in your terminal, SparkBots refuses to write to it, because two writers on one transcript is how conversations get corrupted. It offers to fork a new worker instead.

## "Do I have to walk around in 3D?"

No. Every room is also a plain 2D panel: teams, control room, stats, task board, server room, settings. The 3D office is there when you want it, and out of the way when you don't.

## And then there are the silly parts

It is a personal tool that grew a personality. There is a coffee factory with a barista robot. Idle agents pair up in a game room to play pong. There is a race track around the campus with a monster truck. None of this touches your agents' real work, and none of it pretends to.

The point is simple: if you run many agents, a terminal gives you tabs and scrollback, but no *awareness*. SparkBots gives you awareness, and makes it nice to look at.

No agents yet, or don't want to show real projects? Add `&fixture=40` to the address and the office fills with demo robots.

SparkBots is independent and is not affiliated with Anthropic, OpenAI or the OpenCode project. Their tools are just things it can read.

Take a look, and tell us which robot you would name first: https://rapttor.github.io/sparkbots/

## Share text

**LinkedIn:** Twelve AI agents, twelve terminal tabs: which one needs you? SparkBots turns every coding session into a robot at a desk (teal = working, amber = needs you). Free, open source, runs only on your machine. https://rapttor.github.io/sparkbots/

**X:** 12 AI agents, 12 terminal tabs. Which one needs you? SparkBots turns each session into a robot at a desk: amber beacon = it's waiting for you. Free, open source, local. https://rapttor.github.io/sparkbots/
