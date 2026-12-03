---
title: "Tabs vs. an office: what is actually new in SparkBots"
slug: tabs-vs-office
summary: "Most agent tools give you logs. SparkBots gives you awareness: a side-by-side of how the usual setup and a tiny 3D office differ, and the five things it does differently."
language: en
translation_of:
tags: [sparkbots, ai coding agents, developer tools, comparison, open source]
category: sparkbots
keyword: "claude code codex opencode in one place"
cover:
video: 08-real-footage-holodeck-beam-to-the-agent.mp4
cta: "See the difference yourself: https://rapttor.github.io/sparkbots/"
status: review
claims_checked: ["one view for Claude Code, Codex, OpenCode: README 'Supported agents'", "states and beacon, fork-instead-of-write, one run per session, argv spawn: README 'Safety'", "history kept in SQLite after tools delete transcripts: README 'Understand usage'", "2D panels for every room: README", "Unity opt-in off by default: README 'Unity'", "nothing leaves the machine apart from opt-in Unity: README 'Privacy'"]
---

Most tools for AI coding agents show you what an agent *said*. A log, a transcript, a stream of tool calls. That is useful when you are watching one agent. It is a poor answer when you are running six.

Here is the same morning, twice.

| | The usual setup | SparkBots |
|---|---|---|
| Six agents running | Six tabs | Six robots at desks |
| One is blocked on a permission | You find out when you look | Amber beacon, visible from across the room |
| Which tool? | Different window for each | Claude Code, Codex and OpenCode in one place |
| Yesterday's session | Scrolled away | A sleeping robot at its desk |
| Reply to an agent | Find the tab | Click the robot |
| Where did the tokens go? | Guess | Stats by day, project, model and service |

That table is the claim. These are the five choices behind it.

## 1. Projects are teams

A project is not a folder, it is a group of workers. Sessions from the same working directory sit together, so you read your workload the way you would read an office: who is where, who is busy, who is idle.

## 2. State is the interface

You don't read a screen of output to learn what is going on. Teal means working, amber means it needs you, closed eyes mean asleep. SparkBots works the state out from the live process and the transcripts, and optionally from hooks.

## 3. It says no, on purpose

Talking to agents from a dashboard is risky, so the dashboard has rules. A session open in your terminal is never written to: you get a fork. One run per session at a time. Prompts go in as arguments, never through a shell. `--dangerously-skip-permissions` is never used. Stop only stops what SparkBots itself started. It is the opposite of a "run everything" button, and that is the point.

## 4. The history outlives the tools

Agent tools clean up their old transcripts. SparkBots keeps its own usage history in a small local database, so your analytics are not eroded by someone else's clean-up. The cost figures are labelled as estimates, and it will not pretend to show your subscription limits, because that data is not on your disk.

## 5. The 3D part is optional, and so is the internet

The office is a real 3D world, but every room is also a plain 2D panel. And the whole thing runs on your machine: bound to `127.0.0.1`, no telemetry, no outside requests. There is one opt-in exception, Unity, a public lobby that is off until you switch it on and then shares only a display name, a character, a position and short chat bubbles.

## What is not new

Plenty. It is not an agent, and it does not make your agents smarter. Your prompts still go wherever Claude Code, Codex or OpenCode send them. It is a way to see, answer and organise the work you already do. That is a modest claim, and we think it is the useful one.

It is free, MIT licensed and takes about ten minutes to try: https://rapttor.github.io/sparkbots/

## Share text

**LinkedIn:** Most AI agent tools show logs. SparkBots shows awareness: projects as teams, state you read at a glance, safe replies that never write into a terminal session, and usage history that outlives the tools. Free, open source, local. https://rapttor.github.io/sparkbots/

**X:** Logs tell you what an agent said. SparkBots tells you which one needs you: a tiny 3D office for Claude Code, Codex and OpenCode sessions. Free, open source, local. https://rapttor.github.io/sparkbots/
