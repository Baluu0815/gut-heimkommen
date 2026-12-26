# Gut heimkommen

Eine Safer-Use-Web-App für Österreich. Du tippst auf einen Körperteil der Figur
und siehst, was dort gerade passieren kann, woher das kommt und was hilft.

**Die App ansehen:** nach dem Einschalten von GitHub Pages unter der Adresse,
die unter Settings → Pages steht.

## Worum es geht

Die meisten Seiten zum Thema lesen sich wie ein Lexikon. Diese hier soll
auf Augenhöhe reden: kurz, ruhig, ohne erhobenen Zeigefinger, und ohne dass
man erst zwanzig Minuten lesen muss, bevor man weiß, ob man sich Sorgen
machen soll.

Drin ist:

- die animierte Figur mit über 60 antippbaren Stellen
- Wirkung und Nebenwirkungen der gängigen Substanzen
- ein Rechner für Mischkonsum, bis zu drei Stoffe gleichzeitig
- "Wann ist es vorbei?" mit echten Uhrzeiten
- Erste Hilfe und was bei einer Überhitzung oder einem Krampf zu tun ist
- die Rechtslage in Österreich, inklusive § 35 SMG
- wo man in jedem Bundesland testen lassen und anonym reden kann
- die aktuellen Warnungen von checkit!

## Wichtig

Das ist ein **Entwurf** und wurde **noch von keiner Fachstelle geprüft**.
Allgemeine Information, ersetzt keine ärztliche Hilfe. Die Inhalte stammen
aus öffentlichen Quellen, unter anderem checkit! Wien, Suchthilfe Wien,
drugchecking Innsbruck, dem Suchtmittelgesetz im RIS und veröffentlichter
Forschung. Es stehen bewusst **keine Mengenangaben zu illegalen Substanzen**
drin.

Warnungen und Öffnungszeiten veralten. Der Stand steht in der App.

## Technik

Die fertige App ist **eine einzige HTML-Datei** ohne Abhängigkeiten. Kein
Login, keine Werbung, keine Tracker. Nichts wird gespeichert oder verschickt,
auch nicht lokal: kein localStorage, keine Cookies, keine Netzwerkanfragen
nach dem Laden. Mit dem Service Worker läuft sie offline weiter.

Bearbeitet wird nicht die fertige Datei, sondern die Bausteine unter
`quellen/src`. Zusammengebaut wird so:

```
python3 quellen/paket.py
```

Das baut aus den Teilen die App und schreibt sie als `index.html` in den
Hauptordner, mit den Zeilen für App-Symbol, Offline-Betrieb und Vorschaubild.
Nur `quellen/src/bau.py` allein baut die nackte App nach `quellen/app/neu.html`.

Geprüft wird aus dem Ordner `quellen` heraus, also `cd quellen && node
tests/test.js`. Es sind 19 Skripte (Node und Playwright), die
unter anderem Kontraste, Antippflächen, Querformat, tote Verweise, doppelte
Texte und die Figur in allen drei Varianten durchgehen.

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
