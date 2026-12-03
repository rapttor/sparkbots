---
title: "Tabovi naspram kancelarije: šta je zaista novo u SparkBotsu"
slug: tabs-vs-office-bhs
summary: "Većina alata za agente daje ti zapise. SparkBots ti daje pregled: poređenje uobičajenog rada i male 3D kancelarije te pet stvari koje radi drugačije."
language: bhs
translation_of: 04-tabs-vs-office
tags: [sparkbots, ai agenti, alati za programere, poređenje, otvoreni kod]
category: sparkbots
keyword: "claude code codex opencode na jednom mjestu"
cover:
video: 08-real-footage-holodeck-beam-to-the-agent.mp4
cta: "Uvjeri se sam: https://rapttor.github.io/sparkbots/"
status: review
claims_checked: ["one view for Claude Code, Codex, OpenCode: README 'Supported agents'", "states and beacon, fork-instead-of-write, one run per session, argv spawn: README 'Safety'", "history kept in SQLite: README 'Understand usage'", "2D panels for every room: README", "Unity opt-in off by default: README", "nothing leaves the machine apart from opt-in Unity: README 'Privacy'"]
---

Većina alata za AI agente pokazuje ti šta je agent *rekao*. Zapis, transkript, niz poziva alata. To je korisno kad gledaš jednog agenta. Kad ih voziš šest, slab je odgovor.

Evo istog jutra, dvaput.

| | Uobičajeno | SparkBots |
|---|---|---|
| Šest agenata radi | Šest tabova | Šest robota za stolovima |
| Jedan čeka dozvolu | Saznaš kad pogledaš | Ćilibarski far, vidljiv preko cijele sobe |
| Koji alat? | Poseban prozor za svakog | Claude Code, Codex i OpenCode na jednom mjestu |
| Jučerašnja sesija | Odmotala se iz vida | Usnuli robot za svojim stolom |
| Odgovor agentu | Traži tab | Klikni robota |
| Kamo su otišli tokeni? | Nagađaj | Statistika po danu, projektu, modelu i servisu |

Ta tabela je tvrdnja. A ovo je pet odluka iza nje.

## 1. Projekti su timovi

Projekat nije folder, nego grupa radnika. Sesije iz istog radnog direktorija sjede zajedno, pa opterećenje čitaš kao kancelariju: ko je gdje, ko je zauzet, ko besposlen.

## 2. Stanje je sučelje

Ne čitaš ekran ispisa da bi shvatio šta se događa. Tirkizno znači radi, ćilibarski treba tebe, zatvorene oči spava. SparkBots stanje određuje iz živog procesa i zapisa sesija, a po želji i iz hookova.

## 3. Zna reći ne, namjerno

Razgovor s agentima iz kontrolne table je rizičan, pa tabla ima pravila. U sesiju otvorenu u tvom terminalu se nikad ne piše: dobiješ kopiju. Jedno izvršavanje po sesiji. Upiti idu kao argumenti, nikad kroz shell. `--dangerously-skip-permissions` se nikad ne koristi. Stop zaustavlja samo ono što je SparkBots sam pokrenuo. To je suprotno od dugmeta „pokreni sve“, i u tome je poenta.

## 4. Historija nadživi alate

Alati za agente čiste svoje stare zapise. SparkBots čuva vlastitu historiju potrošnje u maloj lokalnoj bazi, pa tuđe čišćenje ne nagriza tvoju analitiku. Iznosi troška označeni su kao procjene, a on se ne pravi da prikazuje ograničenja tvoje pretplate, jer tih podataka nema na tvom disku.

## 5. 3D dio je opcionalan, a tako i internet

Kancelarija je pravi 3D svijet, ali je svaka prostorija i običan 2D panel. I cijela stvar radi na tvom računaru: vezana na `127.0.0.1`, bez telemetrije, bez vanjskih zahtjeva. Postoji jedan izuzetak po tvom izboru, Unity, javni lobi koji je isključen dok ga ne uključiš, a onda dijeli samo prikazano ime, lik, poziciju i kratke oblačiće s porukama.

## Šta nije novo

Mnogo toga. Nije agent i ne čini tvoje agente pametnijim. Tvoji upiti i dalje idu tamo kamo ih šalju Claude Code, Codex ili OpenCode. To je način da vidiš, odgovoriš i organizuješ posao koji već radiš. Skromna je to tvrdnja, a mi mislimo da je upravo korisna.

Besplatan je, pod MIT licencom, a isprobavanje traje oko deset minuta: https://rapttor.github.io/sparkbots/

## Share text

**LinkedIn:** Većina alata za AI agente pokazuje zapise. SparkBots pokazuje pregled: projekti kao timovi, stanje čitljivo na prvi pogled, bezbjedni odgovori koji nikad ne pišu u terminalsku sesiju i historija potrošnje koja nadživi alate. Besplatan, otvorenog koda, lokalan. https://rapttor.github.io/sparkbots/

**X:** Zapisi kažu šta je agent rekao. SparkBots kaže koji treba tebe: mala 3D kancelarija za sesije Claude Codea, Codexa i OpenCodea. Besplatan, otvorenog koda, lokalan. https://rapttor.github.io/sparkbots/
