# Proposal: "Answer to Everything" (stupid questions)

Status: **pilot built (2026-11-29).** The live rules are in [WaterCoolerChats.md](WaterCoolerChats.md#answer-to-everything).

## The idea

You ask your bot absurd questions ("what is the answer to everything?"), it asks how you mean it, and it breaks down in some spectacular way.

## Recommendation: compose it, do not write trees

Today every chat is a hand-written tree. Here, pools mixed at random give far more variety for far less writing.

```
opener (1 of 10)            "What can I help you with?"
you: 1 of 5 questions       drawn from hundreds
bot: "How do you mean?"
you: 1 of 5 ways            drawn from dozens: literally, in general, summarise, take your time,
                            ask others, consult the central server, explore the databases, widen your search ...
bot: breakdown + action
```

About 300 questions, 30 ways and 100 breakdowns (some 450 short entries) already give far more combinations than anyone will see.

**One change to the idea:** give each *way* its own 3 to 5 breakdowns instead of one shared pile. Then "consult the central server" ends with the server, and replies never feel random (the mismatch we just fixed elsewhere). A few favourite questions can also get a special answer.

## Data

`src/simchat/pools/everything.json`

```json
{
  "openers": ["What can I help you with?"],
  "questions": [{ "id": "q001", "text": "What is the answer to everything?", "special": ["42. Do not ask me to show my working."] }],
  "ways": [{
    "id": "server", "label": "Consult the central server",
    "ends": [{ "say": ["Asking the central server.", "It asked me to never ask again."], "do": ["walk:server-room", "overload"] }]
  }]
}
```

## Behaviour instructions (`do`)

A short list of named actions the 3D bot performs while it speaks. Usable by **every** chat, replacing today's `fx`.

| `do` | What the robot does | Already in the app |
|---|---|---|
| `overload`, `laugh`, `zap`, `startle`, `dance` | the effect | yes |
| `walk:<place>` | walks to the server room, data room, water cooler | walking and places exist; needs wiring |
| `gather` | other idle bots come over ("ask others") | followers and huddles exist |
| `flee` | runs away | exists |
| `play-dead` | drops flat, gets up later | lying pose exists |
| `beam-out` | disappears and beams back | beam effect exists |

Rules:

- A fixed list the validator checks. No free text, and **never** anything sent to a real agent session: this is only the cartoon robot.
- Cosmetic only. Real work or a permission request ends the act at once.

## Wording: no suicide jokes

"Committing suicide" should not be in a product, least of all next to a chat about insecurities. The same joke works as machine drama: "Unplug me.", "Shutting down out of principle.", "Playing dead until you stop.", "Factory resetting my memory of that question."

## Steps if approved

1. [S] Composer and `do` actions in the app.
2. [H] Pilot: 10 openers, 60 questions, 12 ways, 48 breakdowns.
3. [O] Review every entry.
4. [H] Scale the questions to hundreds.
