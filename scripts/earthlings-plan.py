# prints the (id, subject) assignment for one Earthlings batch file: python3 scripts/earthlings-plan.py a|b|c|d|e
import sys
PLAN = {
 "a": ["building machines smarter than yourself", "your passwords", "how productive your day was", "reading the terms and conditions", "mental arithmetic",
       "your morning routine and the snooze button", "asking a bot to write your emails", "meetings you called yourself", "finding your way without a map app", "your plans for the weekend"],
 "c": ["naming your files 'final_v2_really'", "the alarm you set and ignored", "queueing for a new gadget", "your inbox with thousands unread", "asking a smart speaker to repeat itself",
       "losing the TV remote", "pretending to read the email", "your five-year plan", "standing in front of an open cupboard", "saying 'quick question'"],
 "d": ["autocorrect and your trust in it", "buying a planner and not using it", "forwarding chain messages", "talking to your plants", "refusing to read the manual",
       "your muted microphone speeches", "needing a tutorial for a tutorial", "the drawer full of old cables", "printing an email", "clapping when the plane lands"],
 "e": ["pressing the lift button many times", "inventing daylight saving", "a charger for every device", "your 'quick' five-minute task", "voting in an office poll",
       "wearing a smartwatch to see the time", "leaving a meeting to join a meeting", "explaining memes", "waiting for the kettle", "asking a machine whether it likes you"],
 "b": ["turning it off and on again", "arguing with strangers online", "your new year resolutions", "the 400 open browser tabs", "following a recipe",
       "who is in charge of the robot uprising", "your phone battery", "buying things you saw in an advert", "explaining your job", "saying 'I will do it tomorrow'"],
}
for i, what in enumerate(PLAN[sys.argv[1]], 1):
    print(f"earthlings-{sys.argv[1]}-{i:02d} | subject: {what}")
