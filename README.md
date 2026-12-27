# Gut heimkommen

Eine Safer-Use-Web-App für Österreich. Du tippst auf einen Körperteil der Figur
und siehst, was dort gerade passieren kann, woher das kommt und was hilft.

**Auf Deutsch:** https://baluu0815.github.io/gut-heimkommen/

**In English:** https://baluu0815.github.io/gut-heimkommen/en.html
("Get home safe": tap a body part and see what is going on there and what
helps. Anonymous, no login, made for Austria.)

## Worum es geht

Die meisten Seiten zum Thema lesen sich wie ein Lexikon. Diese hier soll
auf Augenhöhe reden: kurz, ruhig, ohne erhobenen Zeigefinger, und ohne dass
man erst zwanzig Minuten lesen muss, bevor man weiß, ob man sich Sorgen
machen soll.

Drin ist:

- die animierte Figur, bei der man 16 Körperstellen antippen kann
- Wirkung und Nebenwirkungen von 29 Substanzen
- ein Rechner für Mischkonsum, bis zu drei Stoffe gleichzeitig
- "Wann ist es vorbei?" mit echten Uhrzeiten
- Erste Hilfe und was bei einer Überhitzung oder einem Krampf zu tun ist
- die Rechtslage in Österreich, inklusive § 35 SMG
- wo es Drug Checking gibt (derzeit fünf Bundesländer) und wer anonym zuhört
- die aktuellen Warnungen von checkit!
- alles auf Deutsch und auf Englisch

## Wichtig

Das ist ein **Entwurf** und wurde **noch von keiner Fachstelle geprüft**.
Allgemeine Information, ersetzt keine ärztliche Hilfe. Die Inhalte stammen
aus öffentlichen Quellen, unter anderem checkit! Wien, Suchthilfe Wien,
drugchecking Innsbruck, dem Suchtmittelgesetz im RIS und veröffentlichter
Forschung. Es stehen bewusst **keine Mengenangaben zu illegalen Substanzen**
drin.

Warnungen und Öffnungszeiten veralten. Der Stand steht in der App.

## Rückmeldung

Fehler gefunden, oder fehlt etwas? Schreib an
[gutheimkommen@proton.me](mailto:gutheimkommen@proton.me).
Besonders wichtig sind Hinweise auf Dinge, die nicht mehr stimmen.

## Technik

Jede Sprache ist **eine einzige HTML-Datei** ohne Abhängigkeiten, `index.html`
auf Deutsch und `en.html` auf Englisch. Kein Login, keine Werbung, keine
Tracker, keine fremden Server. Was jemand antippt oder eintippt,
wird weder gespeichert noch verschickt: kein localStorage, keine Cookies.

Auf dem Webspace legt der Service Worker (`sw.js`) die Seite selbst am Gerät ab,
damit sie ohne Empfang läuft. Mit Netz kommt immer zuerst die aktuelle Fassung.
Wie bei jeder Webseite sieht der Anbieter, hier GitHub, die IP-Adresse.

Bearbeitet werden nicht die fertigen Dateien, sondern die Bausteine unter
`quellen/src`. Zusammengebaut wird so:

```
python3 quellen/paket.py
```

Das baut aus den Teilen beide Fassungen und schreibt sie als `index.html` und
`en.html` in den Hauptordner, mit den Zeilen für App-Symbol, Offline-Betrieb und
Vorschaubild. Nur `quellen/src/bau.py` allein baut die nackten Seiten nach
`quellen/app/neu.html` und `quellen/app/en.html`.

### Ältere Handys und schwacher Empfang

Geprüft ist die Seite mit der Safari-Technik von 2022 (wie iOS 15.4), 2023
(wie iOS 16.4) und heute, mit Chrome von Anfang 2023 und heute und mit Firefox.
Auf echten iPhones hat sie noch niemand durchgeprüft. Damit es so bleibt:

- Farben im Aussehen ruhig mit `light-dark()` schreiben. `altgeraete.py` macht
  beim Bauen eine Fassung daraus, die auch ältere iPhones verstehen.
- Im Programm keine `function name() {}` verwenden, sondern
  `const name = () => {}`. Sonst bleibt auf älteren iPhones die halbe Seite
  stehen. Der Bau bricht ab, wenn so etwas vorkommt.
- Solange das Programm noch lädt, ist die Figur unsichtbar, weil ihr Arme und
  Beine fehlen. Läuft es auf einem sehr alten Handy gar nicht, bleiben Tipps,
  Telefonnummern und Erste Hilfe lesbar. Das prüft `tests/laden.js`.

### Zwei Sprachen

Geschrieben wird auf Deutsch. Die englische Seite entsteht beim Bauen aus
denselben Bausteinen:

- `en.txt` ist das Wörterbuch. Unter jeder deutschen Zeile steht mit einem Pfeil
  davor die englische.
- `en-code.txt` enthält die wenigen Stellen im Code, die von der Sprache
  abhängen, zum Beispiel Uhrzeiten und die Muster der Suche.

Wer einen deutschen Text ändert, ändert auch das Zeilenpaar in `en.txt`. Fehlt
eine Übersetzung, bricht der Bau ab und sagt, welche. So kann nie eine halb
deutsche, halb englische Seite online gehen. Übersetzt wird nicht Wort für Wort,
aber bei allem, was mit Gesundheit und Erster Hilfe zu tun hat, muss der Sinn
genau derselbe bleiben.

Geprüft wird aus dem Ordner `quellen` heraus, mit Node und Playwright:

```
cd quellen && node tests/lauf.js
```

Das lässt alle Skripte unter `quellen/tests` laufen und meldet, was durchfällt:
Kontraste, Antippflächen, Querformat, tote Verweise, doppelte Texte, die Suche,
der Offline-Teil und die Figur in allen drei Varianten. Was mit `@en` endet,
prüft die englische Seite, `deutsch` sucht dort nach übrig gebliebenem Deutsch.
Sechs Skripte zeigen nur etwas zum Durchlesen an und urteilen nicht selber.
Einzeln und auf Englisch geht es so: `SEITE=en.html node tests/test.js`.

Nach dem Hochladen geht `node tests/live.js` die veröffentlichte Seite durch wie
jemand am Handy, auch ohne Netz.

### Warnungen aktualisieren

checkit! bringt ungefähr alle zwei Wochen neue Warnungen heraus, meist von
Mittwoch bis Freitag: https://checkit.wien/warnungen/

Zuletzt eingearbeitet: **KW 51, 2026** (erschienen am 18. Dezember 2026)

1. In `quellen/src/rumpf.html` den Block „Warnungen von checkit!“ anpassen, auch
   das „Stand …“ in seiner Überschrift und den Stand der App in der Fußzeile.
   Dann in `quellen/src/en.txt` dieselben Zeilenpaare: oben der neue deutsche
   Text, darunter der englische. Namen, Zahlen und Farben genau übernehmen.
2. Höchstens sechs Punkte mit je ein bis drei kurzen Sätzen. Neues kommt hinein,
   Überholtes hinaus. Älteres bleibt nur, wenn es weiter wichtig ist, und dann
   mit dem Monat dabei.
3. Nur hineinschreiben, was checkit! schreibt. Keine Mengenangaben, und nie so,
   dass etwas anderes dadurch sicher wirkt.
4. Bauen, prüfen, hochladen und oben die Zeile „Zuletzt eingearbeitet“ anpassen.
   Meldet der Bau „nicht mehr gebraucht“, können diese Zeilen aus `en.txt` weg.

### Was wo steht

| Datei | Inhalt |
|---|---|
| `kopf.html` | Seitenkopf und das ganze Aussehen |
| `rumpf.html` | der Seiteninhalt |
| `fig.svg`, `fig.css` | die Figur und ihre Animationen |
| `rig.js` | das Skelett: wie sich die Figur bewegt |
| `daten.js`, `daten2.js`, `_alt.js` | Substanzen, Wirkungen, Nebenwirkungen |
| `_mix.txt` | die Regeln für den Mischkonsum |
| `app.js`, `app2.js` | Bedienung, Suche, Ansichten |
| `uhr.js` | "Wann ist es vorbei?" |
| `wer.js` | Frau, Mann, Divers |
| `misch.js` | der Mischkonsum-Rechner |
| `karte.js`, `karte.svg` | die Österreichkarte |
| `en.txt`, `en-code.txt` | die englischen Texte |
| `sprache.py` | setzt sie beim Bauen ein |
| `altgeraete.py` | macht die Farben für ältere iPhones verständlich |
| `bau.py` | setzt daraus beide Fassungen zusammen |
