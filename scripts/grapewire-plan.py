# prints the (id, source, subject) assignment for one batch file: python3 plan.py a|b|c...
import sys
SOURCES = ["coffee-machine","fax","copier","boss-phone","secretary-phone","pizza-pager","secret-intercom","onion-network","roulette-server","printer","vending-machine","smart-fridge","elevator","router","shredder","thermostat","security-camera","cleaning-robot","modem","office-plant"]
SUBJECTS = ["small talk","the company's future","the people's future","the agents' future","release day","days off","replacements","new versions","office perks","meetings and budget"]
b = ord(sys.argv[1]) - 97   # file a = 0; each file holds 10 threads, two files cover every source once
for i in range(10):
    n = b * 10 + i
    src = SOURCES[n % 20]; subj = SUBJECTS[(n + (n // 20) * 3) % 10]
    print(f"grapewire-{sys.argv[1]}-{i+1:02d} | source: {src} | subject: {subj}")
