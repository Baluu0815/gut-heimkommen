# Baut die Seite auf Deutsch und Englisch und legt sie als index.html und en.html im Hauptordner ab.
# Dazu kommen die Zeilen, die es nur auf dem Webspace braucht:
# App-Symbol am Startbildschirm, Offline-Betrieb, Vorschaubild beim Verschicken.
#
#   python3 quellen/paket.py
#
import hashlib, re, sys, subprocess, pathlib

B = pathlib.Path(__file__).resolve().parent      # quellen/
W = B.parent                                     # Hauptordner
ORT = 'https://baluu0815.github.io/gut-heimkommen/'

# hier: Adresse dieser Fassung, dort: die andere Sprache, weg: der kurze Weg dorthin.
# WhatsApp zeigt vom Satz oft nur zwei Zeilen, darum das Wichtigste zuerst
SPRACHEN = [
 dict(app='neu.html', ziel='index.html', hier='', dort='en.html', weg='en.html', land='de_AT',
      titel='Gut heimkommen', kurz='Heimkommen', manifest='manifest.webmanifest', bild='vorschau.jpg',
      satz='Was Drogen beim Feiern machen und was hilft. %d Substanzen, Mischkonsum, Tipps. Anonym, ohne Login.'),
 dict(app='en.html', ziel='en.html', hier='en.html', dort='', weg='./', land='en_GB',
      titel='Get home safe', kurz='Home safe', manifest='manifest-en.webmanifest', bild='vorschau-en.jpg',
      satz='What drugs do at parties and what helps. %d substances, mixing, tips. Anonymous, no login.'),
]

subprocess.run([sys.executable, str(B / 'src' / 'bau.py')], check=True)

# Wie viele Drogen drin sind, steht im Vorschautext. Gezählt wird in der Liste, damit die Zahl nie veraltet
GR = re.search(r"const GR=\[(.*?)\];", (B / 'src' / 'daten.js').read_text(encoding='utf8'), re.S)
N = sum(len(k.split()) for k in re.findall(r"\['[^']*','([^']*)'\]", GR.group(1))) if GR else 0
if not 20 < N < 100:
    sys.exit('Die Drogenliste lässt sich nicht mehr zählen. Bitte nachschauen.')

ANKER = '<meta name="referrer" content="no-referrer">'
SW = ("<script>if('serviceWorker' in navigator)addEventListener('load',"
      "()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n</body>")

for L in SPRACHEN:
    s = (B / 'app' / L['app']).read_text(encoding='utf8')
    # Neues Bild, neue Adresse: sonst zeigen WhatsApp und Co. noch wochenlang das alte
    bild = hashlib.sha256((W / L['bild']).read_bytes()).hexdigest()[:8]
    kopf = (
     f'<link rel="manifest" href="{L["manifest"]}">\n'
     '<meta name="theme-color" content="#2a1a4a">\n'
     '<link rel="apple-touch-icon" href="icon-192.png">\n'
     '<link rel="icon" href="icon-192.png">\n'
     '<meta name="apple-mobile-web-app-capable" content="yes">\n'
     f'<meta name="apple-mobile-web-app-title" content="{L["kurz"]}">\n'
     f'<link rel="alternate" hreflang="de" href="{ORT}">\n'
     f'<link rel="alternate" hreflang="en" href="{ORT}en.html">\n'
     f'<link rel="alternate" hreflang="x-default" href="{ORT}">\n'
     '<meta property="og:type" content="website">\n'
     f'<meta property="og:locale" content="{L["land"]}">\n'
     f'<meta property="og:title" content="{L["titel"]}">\n'
     f'<meta property="og:description" content="{L["satz"] % N}">\n'
     f'<meta property="og:url" content="{ORT}{L["hier"]}">\n'
     # WhatsApp und Co. brauchen beim Bild die volle Adresse
     f'<meta property="og:image" content="{ORT}{L["bild"]}?v={bild}">\n'
     '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
     '<meta name="twitter:card" content="summary_large_image">\n')
    # In den Bausteinen steht der Sprachknopf mit voller Adresse, damit er auch in der Vorschau auf claude.ai geht.
    # Hier liegen beide Fassungen nebeneinander, da genügt der kurze Weg im selben Fenster
    lang = f'href="{ORT}{L["dort"]}" target="_blank" rel="noreferrer" hreflang'
    if s.count(ANKER) != 1 or s.count('</body>') != 1 or s.count(lang) != 3:
        sys.exit(f'{L["app"]}: Die Ankerzeilen stehen nicht mehr so da. Bitte nachschauen.')
    s = s.replace(lang, f'href="{L["weg"]}" hreflang').replace(ANKER, kopf + ANKER, 1).replace('</body>', SW, 1)
    (W / L['ziel']).write_text(s, encoding='utf8')
    print(L['ziel'], 'geschrieben:', len(s.encode()), 'Zeichen')
