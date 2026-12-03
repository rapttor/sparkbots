---
title: "Tvojih prvih deset minuta sa SparkBotsom, korak po korak"
slug: first-ten-minutes-bhs
summary: "Instaliraj, otvori kancelariju, nađi robota koji treba tebe, pošalji mu poruku, daj mu zadatak. Vodič kroz prvu sesiju, s bezbjednim načinom da probaš i prije nego imaš agente."
language: bhs
translation_of: 03-first-ten-minutes
tags: [sparkbots, vodič, ai agenti, instalacija, tutorijal]
category: sparkbots
keyword: "kako pratiti claude code sesije"
cover:
video: 06-real-footage-fly-to-any-room.mp4
cta: "Preuzmi i probaj prvi minut: https://github.com/rapttor/sparkbots"
status: review
claims_checked: ["install.sh / install.ps1, Node check, opens browser: README 'Quick start'", "&fixture=40: README and FAQ #12", "Space quick map, double-click project: README", "chat, fork, hire, queue, live-in-terminal guard: README", "kanban card to agent, Review not Done: README", "hooks optional with diff and backup: presskit/articles/privacy-and-safety.md"]
---

Ovo je vodič za nekoga ko ima instaliran bar jednog AI agenta za programiranje (Claude Code, Codex ili OpenCode), a SparkBots još nije otvarao. Ukupno vrijeme: oko deset minuta, a većinu toga uzme instalacija.

## Minut 0 do 4: pokreni ga

Treba ti Node (22.13 ili noviji; preporučen je 24) i pnpm. Ne moraš ništa provjeravati: instalaciona skripta to radi umjesto tebe.

```bash
git clone https://github.com/rapttor/sparkbots.git
cd sparkbots
./install.sh
```

Na Windowsu koristi `powershell -ExecutionPolicy Bypass -File .\install.ps1`. Skripta provjeri Node i pnpm, ponudi da instalira šta nedostaje (prvo pita), instalira zavisnosti, izgradi projekat, pokrene SparkBots i otvori preglednik. Sve ostaje u folderu repozitorija. Fajlove tvojih agenata ne dira.

## Minut 4: prvo samo pogledaj, bez stvarnih podataka

Ne želiš još da se tvoji pravi projekti vide na ekranu? Dodaj `&fixture=40` na kraj adrese u pregledniku. Kancelarija se napuni sa 40 probnih radnika. Ništa privatno se ne vidi. Tako se prave i snimci ekrana za razgovor u timu.

Skini taj dodatak i vidiš svoju stvarnu historiju: svaki projekat u kojem si koristio agenta, po jedno područje tima, sa usnulim robotima za stare sesije.

## Minut 5: snađi se

- Pritisni `Space`: otvara se karta. Klikni prostoriju i poletiš do nje.
- Dvoklik na projekat te vodi do njegovih stolova.
- Više voliš menije? Svaka prostorija je i 2D panel: Teams, Control room, Stats, Board, Server room, Settings.

## Minut 6: pokreni nešto u terminalu

Otvori terminal i pokreni agenta kao i obično. Nekoliko sekundi kasnije (oko 15 bez hookova) robot te sesije se probudi i zasvijetli tirkizno. Zatraži od njega nešto što traži dozvolu i far iznad njegovog stola postaje ćilibarski. Zbog tog trenutka SparkBots i postoji.

Hookovi su opcionalan dodatak zbog kojeg je stanje tačno u roku od nekoliko sekundi. Pri instalaciji ti pokažu razliku u fajlu, prvo naprave sigurnosnu kopiju postavki i mogu se ukloniti.

## Minut 7: razgovaraj s robotom

Klikni robota i otvori njegov chat. Dvije stvari su važne.

Ako je ta sesija trenutno otvorena u terminalu, unos je isključen i nudi ti se kopija. SparkBots namjerno nikad ne piše u sesiju koju ti koristiš.

Ako sesija nije otvorena nigdje, ukucaj poruku i odgovor stiže uživo. Pošalješ li drugu poruku dok radi, čeka u redu.

## Minut 9: podijeli zadatak

Otvori Board, dodaj karticu i pošalji je radniku, njegovoj kopiji ili sasvim novom robotu. Kad izvršavanje završi, kartica prelazi u Review. Done klikćeš ti.

## Minut 10: provjeri račun

Otvori Stats. Tokeni po danu, projektu, modelu i servisu, uz procijenjeni trošak. To je procjena iz tabele cijena s datumom zadnje provjere, a ne račun.

To je petlja: pogledaj, primijeti, odgovori, delegiraj, provjeri. Sve ostalo, od fabrike kafe do trkačke staze, nije obavezno.

Počni ovdje: https://github.com/rapttor/sparkbots

## Share text

**LinkedIn:** Nisi nikad otvorio SparkBots? Deset minuta: instaliraj (skripta provjeri Node umjesto tebe), probaj s probnim podacima, nađi robota s ćilibarskim farom, odgovori njegovoj sesiji, pošalji zadatak, provjeri tokene. Besplatan i lokalan. https://github.com/rapttor/sparkbots

**X:** SparkBots za deset minuta: ./install.sh, dodaj &fixture=40 za probne robote, nađi ćilibarski far, odgovori toj sesiji, pošalji karticu, provjeri tokene. Besplatan, otvorenog koda, lokalan. https://github.com/rapttor/sparkbots
