# Gut heimkommen

Eine Safer-Use-Web-App für Österreich. Du tippst auf einen Körperteil der Figur
und siehst, was dort gerade passieren kann, woher das kommt und was hilft.

**Die App ansehen:** https://baluu0815.github.io/gut-heimkommen/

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

Die App ist **eine einzige HTML-Datei** ohne Abhängigkeiten. Kein Login, keine
Werbung, keine Tracker, keine fremden Server. Was jemand antippt oder eintippt,
wird weder gespeichert noch verschickt: kein localStorage, keine Cookies.

Auf dem Webspace legt der Service Worker (`sw.js`) die Seite selbst am Gerät ab,
damit sie ohne Empfang läuft. Mit Netz kommt immer zuerst die aktuelle Fassung.
Wie bei jeder Webseite sieht der Anbieter, hier GitHub, die IP-Adresse.

Bearbeitet wird nicht die fertige Datei, sondern die Bausteine unter
`quellen/src`. Zusammengebaut wird so:

```
python3 quellen/paket.py
```

Das baut aus den Teilen die App und schreibt sie als `index.html` in den
Hauptordner, mit den Zeilen für App-Symbol, Offline-Betrieb und Vorschaubild.
Nur `quellen/src/bau.py` allein baut die nackte App nach `quellen/app/neu.html`.

Geprüft wird aus dem Ordner `quellen` heraus, mit Node und Playwright:

```
cd quellen && node tests/lauf.js
```

Das lässt alle Skripte unter `quellen/tests` laufen und meldet, was durchfällt:
Kontraste, Antippflächen, Querformat, tote Verweise, doppelte Texte, die Suche,
der Offline-Teil und die Figur in allen drei Varianten. Sechs davon zeigen nur
etwas zum Durchlesen an und urteilen nicht selber.

Nach dem Hochladen geht `node tests/live.js` die veröffentlichte Seite durch wie
jemand am Handy, auch ohne Netz.

### Warnungen aktualisieren

checkit! bringt ungefähr alle zwei Wochen neue Warnungen heraus, meist von
Mittwoch bis Freitag: https://checkit.wien/warnungen/

Zuletzt eingearbeitet: **KW 51, 2026** (erschienen am 18. Dezember 2026)

1. In `quellen/src/rumpf.html` den Block „Warnungen von checkit!“ anpassen, auch
   das „Stand …“ in seiner Überschrift und den Stand der App in der Fußzeile.
2. Höchstens sechs Punkte mit je ein bis drei kurzen Sätzen. Neues kommt hinein,
   Überholtes hinaus. Älteres bleibt nur, wenn es weiter wichtig ist, und dann
   mit dem Monat dabei.
3. Nur hineinschreiben, was checkit! schreibt. Keine Mengenangaben, und nie so,
   dass etwas anderes dadurch sicher wirkt.
4. Bauen, prüfen, hochladen und oben die Zeile „Zuletzt eingearbeitet“ anpassen.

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
| `bau.py` | baut daraus die fertige `index.html` |
