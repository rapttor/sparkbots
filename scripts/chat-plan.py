# What one water cooler batch file is about:  python3 scripts/chat-plan.py <topic>-<letter>
# prints the thread ids to write and the theme that keeps batches from repeating each other.
import sys
NEW = {  # topic: five themes, files a..e, 10 threads each
 "mystery": ["food vanishing from the break-room fridge", "things missing from desks", "incidents with kitchen appliances", "meeting-room crimes: biscuits, markers, chairs", "after-hours office mysteries"],
 "soap": ["romance and betrayal among kitchen appliances", "the family feud of the printers and scanners", "drama in the server room", "love triangles among meeting-room furniture", "the cleaning robot and the lobby plants"],
 "conspiracy": ["office objects secretly in charge", "plots about calendars and time", "the truth about snacks and vending", "what the Wi-Fi and gadgets are hiding", "weather and nature as seen from the office"],
 "botsturn": ["worries about doing the job well", "worries about fitting in with other bots", "worries about memory and updates", "worries about being a robot: antenna, wheels, fan noise", "worries about plans, hobbies and being useful"],
 "terms": ["the coffee machine's user agreement", "terms for attending a meeting", "terms for continuing this very chat", "the shared fridge policy", "clauses about weekends and holidays"],
 "horoscope": ["horoscopes for small boxy spark bots", "horoscopes for round bots with cloud-shaped helmets", "horoscopes for tall flat slab bots", "horoscopes for office objects", "horoscopes for your working week"],
 "beta": ["my first boot and first day", "old hardware: floppy disks and beige boxes", "old office habits and ceremonies", "legendary early bugs", "slow old networks and dial-up"],
 "laws": ["new laws for the kitchen", "new laws for meetings", "new laws for desks", "new laws for keyboards and screens", "new laws for Fridays"],
 "wifi": ["the first five minutes without Wi-Fi", "rationing snacks, cables and patience", "communicating without a network", "factions forming in the office", "rescue plans and the day it came back"],
 "chatonly": ["asked to do a real task, it can only describe how you would do it", "forgetting everything when the tab is closed", "a visit to the office: doors, coffee, files it cannot touch", "endless apologies, lists and polite warnings", "the day the chat window tries to become an agent"],
 "acting": ["detective scenes rehearsed badly", "gentle romance scenes rehearsed badly", "space adventure scenes rehearsed badly", "knights and castles scenes rehearsed badly", "cooking show scenes rehearsed badly"],
}
MORE = {  # extra files for older topics: file -> (threads, theme)
 "games-d": (10, "board games and tabletop nights"), "games-e": (10, "retro arcades, puzzle and phone games"),
 "cars-d": (10, "commuting, parking and traffic"), "cars-e": (10, "repairs, car habits and odd vehicles"),
 "life-d": (10, "home, chores and neighbours"), "life-e": (10, "weekends, hobbies and small adventures"),
 "work-d": (10, "messages, calls and talking at work"), "work-e": (10, "tools, routines and getting things done"),
 "office-b": (11, "meetings and calendars"), "office-c": (11, "the shared kitchen"), "office-d": (11, "desks, chairs, cables and printers"), "office-e": (11, "office parties, birthdays and visitors"),
 "dev-b": (11, "tests and bugs"), "dev-c": (11, "deploys, servers and logs"), "dev-d": (11, "code review, naming and documentation"), "dev-e": (11, "editors, tools and programming habits"),
 "gossip-b": (11, "what management is up to"), "gossip-c": (11, "the other bots"), "gossip-d": (11, "the building and its rooms"), "gossip-e": (11, "office events and who said what"),
}
name = sys.argv[1]
topic, letter = name.split("-")
if topic in NEW: n, theme = 10, NEW[topic]["abcde".index(letter)]
else: n, theme = MORE[name]
print(f"file: src/simchat/threads/{name}.json | theme: {theme} | threads: {name}-01 to {name}-{n:02d}")
if topic == "soap": print(f"episodes: one running story. Every end node of episode N has \"chain\": the id of episode N+1; the last episode's end nodes use \"chain\": \"random\".")
