# Baut die App und legt sie als index.html im Hauptordner ab.
# Dazu kommen die Zeilen, die es nur auf dem Webspace braucht:
# App-Symbol am Startbildschirm, Offline-Betrieb, Vorschaubild beim Verschicken.
#
#   python3 quellen/paket.py
#
import hashlib, re, sys, subprocess, pathlib

B = pathlib.Path(__file__).resolve().parent      # quellen/
W = B.parent                                     # Hauptordner

subprocess.run([sys.executable, str(B / 'src' / 'bau.py')], check=True)
s = (B / 'app' / 'neu.html').read_text(encoding='utf8')

# Wie viele Drogen drin sind, steht im Vorschautext. Gezählt wird in der Liste, damit die Zahl nie veraltet
GR = re.search(r"const GR=\[(.*?)\];", (B / 'src' / 'daten.js').read_text(encoding='utf8'), re.S)
N = sum(len(k.split()) for k in re.findall(r"\['[^']*','([^']*)'\]", GR.group(1))) if GR else 0
if not 20 < N < 100:
    sys.exit('Die Drogenliste lässt sich nicht mehr zählen. Bitte nachschauen.')

# Neues Bild, neue Adresse: sonst zeigen WhatsApp und Co. noch wochenlang das alte
BILD = hashlib.sha256((W / 'vorschau.jpg').read_bytes()).hexdigest()[:8]

KOPF = (
 '<link rel="manifest" href="manifest.webmanifest">\n'
 '<meta name="theme-color" content="#2a1a4a">\n'
 '<link rel="apple-touch-icon" href="icon-192.png">\n'
 '<link rel="icon" href="icon-192.png">\n'
 '<meta name="apple-mobile-web-app-capable" content="yes">\n'
 '<meta name="apple-mobile-web-app-title" content="Heimkommen">\n'
 '<meta property="og:type" content="website">\n'
 '<meta property="og:title" content="Gut heimkommen">\n'
 # WhatsApp zeigt oft nur zwei Zeilen, darum das Wichtigste zuerst
 '<meta property="og:description" content="Was Drogen beim Feiern machen und was hilft. '
 f'{N} Substanzen, Mischkonsum, Tipps. Anonym, ohne Login.">\n'
 '<meta property="og:url" content="https://baluu0815.github.io/gut-heimkommen/">\n'
 # WhatsApp und Co. brauchen beim Bild die volle Adresse
 f'<meta property="og:image" content="https://baluu0815.github.io/gut-heimkommen/vorschau.jpg?v={BILD}">\n'
 '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
 '<meta name="twitter:card" content="summary_large_image">\n')
ANKER = '<meta name="referrer" content="no-referrer">'
SW = ("<script>if('serviceWorker' in navigator)addEventListener('load',"
      "()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n</body>")

if s.count(ANKER) != 1 or s.count('</body>') != 1:
    sys.exit('Die Ankerzeilen stehen nicht mehr so da. Bitte nachschauen.')
s = s.replace(ANKER, KOPF + ANKER, 1).replace('</body>', SW, 1)

(W / 'index.html').write_text(s, encoding='utf8')
print('index.html geschrieben:', len(s.encode()), 'Zeichen')
