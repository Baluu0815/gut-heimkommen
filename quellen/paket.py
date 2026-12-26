# Baut die App und legt sie als index.html im Hauptordner ab.
# Dazu kommen die Zeilen, die es nur auf dem Webspace braucht:
# App-Symbol am Startbildschirm, Offline-Betrieb, Vorschaubild beim Verschicken.
#
#   python3 quellen/paket.py
#
import os, sys, subprocess, pathlib

B = pathlib.Path(__file__).resolve().parent      # quellen/
W = B.parent                                     # Hauptordner

subprocess.run([sys.executable, str(B / 'src' / 'bau.py')], check=True)
s = (B / 'app' / 'neu.html').read_text(encoding='utf8')

KOPF = (
 '<link rel="manifest" href="manifest.webmanifest">\n'
 '<meta name="theme-color" content="#2a1a4a">\n'
 '<link rel="apple-touch-icon" href="icon-192.png">\n'
 '<link rel="icon" href="icon-192.png">\n'
 '<meta name="apple-mobile-web-app-capable" content="yes">\n'
 '<meta name="apple-mobile-web-app-title" content="Heimkommen">\n'
 '<meta property="og:type" content="website">\n'
 '<meta property="og:title" content="Gut heimkommen">\n'
 '<meta property="og:description" content="Was im K\u00f6rper passiert, und was hilft. '
 'Anonym, ohne Login. Was du antippst, bleibt bei dir.">\n'
 '<meta property="og:url" content="https://baluu0815.github.io/gut-heimkommen/">\n'
 # WhatsApp und Co. brauchen beim Bild die volle Adresse
 '<meta property="og:image" content="https://baluu0815.github.io/gut-heimkommen/vorschau.jpg">\n'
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
