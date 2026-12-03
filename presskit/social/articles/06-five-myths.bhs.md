---
title: "Pet mitova o 3D kancelariji za AI agente (i šta je istina)"
slug: five-myths-bhs
summary: "Nije igračka, ne javlja se nikome, ne moraš hodati po 3D svijetu, neće preuzeti tvoje agente i ne prikazuje tvoju kvotu. Pet mitova o SparkBotsu, provjerenih u dokumentaciji."
language: bhs
translation_of: 06-five-myths
tags: [sparkbots, mitovi, privatnost, ai agenti, otvoreni kod]
category: sparkbots
keyword: "da li je SparkBots bezbjedan"
cover:
video: 05-real-footage-every-room-is-a-panel.mp4
cta: "Provjeri sam, kod je otvoren: https://github.com/rapttor/sparkbots"
status: review
claims_checked: ["2D panels for every room: README and FAQ #2", "127.0.0.1, token, no telemetry, read-only: README 'Privacy' and privacy-and-safety.md", "no --dangerously-skip-permissions: README 'Safety'", "fork instead of writing to terminal session: FAQ #6", "no subscription quota: FAQ #9", "cost = estimate: FAQ #8", "format changes can break it: FAQ #7", "no independent security audit: privacy-and-safety.md", "Unity opt-in: README"]
---

Kad kažeš „3D kancelarija za tvoje AI agente“, ljudi s pravom pomisle na foru. U redu. Evo pet pretpostavki koje čujemo i šta o njima kaže dokumentacija samog projekta.

## Mit 1: „To je igračka“

Napola tačno, i to ne krijemo. Postoje fabrika kafe, trkačka staza s monster truckom i agenti koji u dokolici igraju pong. Sve je ukrasno, tako i označeno, i nikad ne dira posao agenata.

Ali jezgro je jednostavno: tabla sa stanjima. Koja sesija radi, koja čeka tebe, koja spava. Statistika po projektu, modelu i servisu. Kanban ploča koja šalje kartice agentima. Šale sjede na alatu koji je zamišljen da se koristi.

## Mit 2: „Šalje moj kod negdje“

Ne. SparkBots radi na tvom računaru, sluša samo na `127.0.0.1`, traži nasumični token uz svaki zahtjev, odbija zahtjeve s drugih web stranica, nema telemetrije i ne pravi vanjske zahtjeve. Čita foldere u koje tvoji agenti već pišu i prikazuje ih u tvom pregledniku.

Jedna poštena napomena: agenti i dalje sami razgovaraju sa svojim servisima, kao i oduvijek. SparkBots to ne mijenja.

Jedini izuzetak po izboru je Unity, javni lobi. Isključen je dok ga ne uključiš. Kad ga uključiš, dijeli samo prikazano ime, lik, tvoju poziciju i kratke oblačiće s porukama, nikad agente, projekte, putanje ni upite.

## Mit 3: „Moram trčati po 3D svijetu“

Ne moraš. Svaka prostorija je i običan 2D panel: Teams, Control room, Stats, Board, Server room, Settings. Sve što možeš u 3D, dostupno ti je iz menija.

## Mit 4: „Tabla koja razgovara s agentima upropastit će mi sesije“

Upravo zbog te brige su napisana pravila. U sesiju otvorenu u tvom terminalu se nikad ne piše; dobiješ kopiju. Jedno izvršavanje po sesiji, ostale poruke čekaju u redu. Upiti idu kao argumenti, nikad kroz shell, pa je shell sintaksa u poruci samo tekst. `--dangerously-skip-permissions` se nikad ne koristi, a izuzeci po projektu mogu biti samo stroži. Stop zaustavlja samo procese koje je SparkBots sam pokrenuo. Folderi tvojih agenata su samo za čitanje, a piše samo u svoje.

## Mit 5: „Prikazuje moja ograničenja i stvarne račune“

Ne prikazuje, i ne pravimo se da je drugačije. Brojke dolaze iz broja tokena u lokalnim zapisima, pomnoženog tabelom cijena koja pokazuje datum zadnje provjere. To su procjene. Kvota tvoje pretplate nije u lokalnim fajlovima, pa je SparkBots ne može prikazati.

## Još jedna stvar koja je istina

Može se pokvariti. Formati fajlova tih alata nisu javni API. SparkBots preskače što ne može pročitati i to broji, ali nakon ažuriranja Claude Codea, Codexa ili OpenCodea ipak može zatrebati popravka. Nije prošao ni nezavisnu sigurnosnu reviziju. To je lični alat, podijeljen za slučaj da nekome koristi.

Kod je otvoren, pa ne moraš vjerovati nama na riječ: https://github.com/rapttor/sparkbots

## Share text

**LinkedIn:** Pet mitova o SparkBotsu, našoj 3D kancelariji za AI agente: samo je igračka, šalje tvoj kod, moraš hodati u 3D-u, upropastit će sesije, prikazuje tvoju kvotu. Šta o svakom kaže dokumentacija. https://github.com/rapttor/sparkbots

**X:** „3D kancelarija za AI agente? Sigurno igračka koja se javlja kući.“ SparkBots: samo lokalno, 2D paneli za sve, nikad ne piše u tvoju otvorenu terminalsku sesiju. Pet mitova provjereno. https://github.com/rapttor/sparkbots
