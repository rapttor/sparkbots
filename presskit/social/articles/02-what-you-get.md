---
title: "What SparkBots does for you: eight things you can ask for"
slug: what-you-get
summary: "Know which agent needs you, talk to it safely, track token use, send tasks from a board, and have some fun. SparkBots features grouped by what you want, with what is still coming."
language: en
translation_of:
tags: [sparkbots, ai coding agents, token usage, kanban, developer tools]
category: sparkbots
keyword: "monitor AI coding agents"
cover:
video: 04-real-footage-the-office.mp4
cta: "Try it, it is free and open source: https://github.com/rapttor/sparkbots"
status: review
claims_checked: ["states, 2D panels, server room: README 'What you get'", "chat/fork/hire, safety rails, kanban cards, Backlog.md lane: README 'Talk to your agents, carefully'", "stats, SQLite history, estimate label, data center search: README 'Understand usage'", "Unity opt-in: README 'Unity'", "water cooler: over a thousand chats, 21 topics: README", "live permission approval, slash commands, cubicles, opt-in sync, Unity voice chat and invite-only rooms on roadmap: README 'Roadmap'", "no subscription limits: FAQ #9"]
---

Features lists are boring, so here is SparkBots sorted by what you actually want when you run a lot of AI agents. Real clip of the app above, demo projects only.

## "I want to know which agent needs me"

Every Claude Code, Codex or OpenCode session is a robot at a desk. Working glows, an amber beacon pulses when it waits for you, a wave means it finished, closed eyes mean asleep. You also get a control room panel that lists everything that is working or waiting, grouped by project. Hooks are optional: without them the state is accurate within about 15 seconds, with them within a few.

## "I want to get somewhere fast"

Press `Space` for a map and click anywhere to fly there. Double-click a project to go to it. Don't like walking? Every room is also a plain 2D panel, so you never have to.

## "I want to answer an agent without opening a terminal"

Click a robot and chat with its session from a side panel; replies stream in live. You can continue the session, fork it, or hire a new robot in a project. A denied tool can be allowed for one retry with a click.

The careful part: a session that is open in your terminal is never written to (fork it instead), only one run per session happens at a time, extra messages queue up, and `--dangerously-skip-permissions` is never used.

## "I want to hand out tasks"

A kanban board sends a card to an agent, to a fork, or to a brand-new robot. When the run ends the card moves to Review. It never moves itself to Done: that stays your decision. A read-only lane shows your project's Backlog.md next to the cards.

## "I want to know where the tokens went"

Stats by day, project, model and service, over 7, 30 or 90 days, with a cost figure that is labelled as an *estimate* (a price table with a "last checked" date, not your invoice). History lives in SparkBots' own small database, so it survives when a tool cleans up its old transcripts. It cannot show your subscription limits: that information is not in local files, and we won't fake it.

## "I want to find something an agent said last month"

The data center has one rack per project, with lights that blink faster the busier the project is. Click the console and search everything your agents ever said.

## "I want to meet other people" (optional)

Unity is a small public lobby for everyone who runs SparkBots: a floating platform, a phone booth, speech bubbles and sixteen little amenities, like a fax that feeds a shredder. It is off by default and shares only a display name, character, position and short messages. Never your agents, projects or prompts.

## "I want a break"

Coffee factory, game room (pong, air hockey, rock-paper-scissors, dice, billiards, basketball), a race track, a gym. Idle agents chat at the water cooler: over a thousand short, pre-written chats in twenty-one topics, so they cost zero tokens.

## Coming

On our roadmap: approving permission requests live from the chat, slash commands, project cubicles, and optional opt-in sync. For Unity: voice chat with people nearby and invite-only rooms. Open items, not promises of a date.

SparkBots is MIT licensed, runs on your machine, and starts with `./install.sh`. The code and the roadmap are here: https://github.com/rapttor/sparkbots

## Share text

**LinkedIn:** Which of my AI agents needs me? How many tokens did that project burn? Can I answer without opening a terminal? SparkBots answers all three, in a tiny 3D office. Free, open source, local. Features by what you want: https://github.com/rapttor/sparkbots

**X:** Which agent needs me? Where did the tokens go? Can I reply without a terminal? SparkBots: AI sessions as robots in a tiny 3D office. Free, open source, runs locally. https://github.com/rapttor/sparkbots
