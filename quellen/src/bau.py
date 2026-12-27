# Setzt die Teile zu lesbaren Dateien zusammen: app/neu.html auf Deutsch, app/en.html auf Englisch
import os, sys
sys.dont_write_bytecode = True
from sprache import Woerterbuch
from altgeraete import fuer_alle, pruefe
b = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'

KOPF = """{
// Alles läuft nur in diesem Tab. Nichts wird gespeichert oder verschickt
const $=i=>document.getElementById(i),Q=s=>[...document.querySelectorAll(s)];
// ---- Drogen: Kürzel, Name, Art, Suchwörter, Herkunft, Wirkung, akut, auf Dauer, Achtung
"""
MIX = """// ---- Was passiert beim Mischen: 0 unberechenbar, 1 hohes Risiko, 2 lebensgefährlich
const OP=['opi','nita','tram'],all=[...S.map(s=>[s[0],s[1]]),...M],G={dep:['alk','ghb','benzo','opi','nita','tram','prega','keta'],stim:['mdma','speed','meth','koka','crack','mmc4','mmc','cmc','pvp','pmma'],psy:['lsd','pilz','cb','nbom','dmt'],med:['ssri','mao','lit','pot','adhs'],op:OP,coke:['koka','crack'],sero:['mdma','mmc4','mmc','cmc','pmma','meth']};
"""

def seite(D=None):
    """D: Wörterbuch. Ohne bleibt alles, wie es dasteht"""
    def R(n):
        s = open(b + 'src/' + n, encoding='utf8').read().strip() + '\n'
        return D.seite(n, s) if D and not n.endswith('.css') else s
    h = R('kopf.html').replace('/*FIG*/', R('fig.css')) + R('rumpf.html').replace('<!--SVG-->', R('fig.svg')).replace('<!--KARTE-->', R('karte.svg'))
    js = KOPF + R('_alt.js') + R('daten.js') + R('daten2.js') + 'Object.assign(W,W2);\n' + R('rig.js') + MIX + ''.join(R(n) for n in ('_mix.txt', 'app.js', 'uhr.js', 'wer.js', 'misch.js', 'karte.js', 'app2.js')) + '}'
    pruefe(js)
    # Das zweite Stück merkt, wenn das erste auf einem sehr alten Handy nicht gelaufen ist
    return fuer_alle(h) + '<script>' + js + '</script><script>document.body.classList.contains("bereit")||document.body.classList.add("ohne")</script></body></html>\n'

os.makedirs(b + 'app', exist_ok=True)
D = Woerterbuch(b + 'src')
de, en = seite(), seite(D); D.fertig()
for n, h in (('neu', de), ('en', en)):
    open(b + 'app/' + n + '.html', 'w', encoding='utf8').write(h); print(n + '.html', len(h.encode()))
