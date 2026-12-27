# Damit die Seite auch auf älteren Handys stimmt. Geschrieben wird das CSS mit den bequemen neuen Bausteinen,
# beim Bauen wird daraus eine Fassung, die auch ein iPhone vor iOS 17.5 versteht:
#   light-dark(hell,dunkel)  wird je Farbpaar zu einer Variable, einmal hell und einmal dunkel gesetzt
#   10svh                    bekommt dieselbe Höhe in vh davor, falls svh unbekannt ist
#   color-mix(...)           bekommt fest ausgerechnete Hauttöne dazu, die nur ohne color-mix gelten
import re, sys

# Was ältere iPhones im Programm nicht verstehen. Ein einziges davon, und die halbe Seite steht still
ZU_NEU = {
 r'\bfunction\s+\w+\s*\(': 'function name() im Block. Stattdessen const name=()=>{}',
 r'\(\?<[=!]': 'Rückblick im Suchmuster, (?<=…) oder (?<!…)',
 r'\.(?:toSorted|toReversed|toSpliced|isSubsetOf|union|intersection|symmetricDifference)\(|\bgroupBy\(|withResolvers': 'eine Funktion, die es erst ab iOS 16 oder 17 gibt',
}
def pruefe(js):
    for m, was in ZU_NEU.items():
        f = re.search(m, js)
        if f: sys.exit(f'Das läuft auf älteren iPhones nicht: {was}\n   …{js[max(0, f.start() - 60):f.end() + 60]}…')

PAAR = re.compile(r'light-dark\(([^,()]+),([^,()]+)\)')
MIX = re.compile(r'color-mix\(in srgb,([^,()]+|var\(--\w+\)),([^,()]+|var\(--\w+\)) (\d+)%\)')

def rgb(f):
    f = f.strip().lstrip('#'); f = ''.join(c * 2 for c in f) if len(f) == 3 else f
    return [int(f[i:i + 2], 16) for i in (0, 2, 4)]

def misch(a, b, p):
    return '#' + ''.join('%02x' % round(x + (y - x) * p / 100) for x, y in zip(rgb(a), rgb(b)))

def haut(css):
    """Alle Regeln, die --body oder --shade setzen, mit fertig gemischten Tönen"""
    G, aus = {}, []
    for sel, inh in re.findall(r'([^{}]*)\{([^{}]*)\}', css):
        sel = re.sub(r'/\*.*?\*/', '', sel, flags=re.S).strip()
        W = dict(re.findall(r'(--\w+):([^;]+)', inh))
        if sel == '#fig': G = W
        if not G or not ({'--body', '--shade'} & W.keys()): continue
        wichtig = '!important' if '!important' in inh else ''
        V = {**G, **{k: v.replace('!important', '') for k, v in W.items()}}
        def wert(x):
            x = x.strip()
            if x.startswith('var('): x = wert(V[x[4:-1]])
            m = MIX.fullmatch(x)
            return misch(wert(m[1]), wert(m[2]), int(m[3])) if m else x
        # Bei Hitze und Co. bleiben die Lippen, wie sie sind: Trocken und Blau setzen ihre eigene Farbe
        N = [k for k, v in V.items() if MIX.fullmatch(v) and not (wichtig and k == '--lipp')]
        aus.append(sel + '{' + ';'.join(f'{k}:{wert(V[k])}{wichtig}' for k in N) + '}')
        if sel == '#fig':
            for s, x in re.findall(r'([.#][^{}]+)\{fill:(color-mix\([^;{}]+\))\}', css): aus.append(f'{s.strip()}{{fill:{wert(x)}}}')
    return '@supports not (color:color-mix(in srgb,red,red)){' + ''.join(aus) + '}' if aus else ''

def fuer_alle(h):
    a, rest = h.split('<style>', 1); css, z = rest.split('</style>', 1)
    P = []
    def var(m):
        if m[0] not in P: P.append(m[0])
        return 'var(--hd%d)' % P.index(m[0])
    ersatz = haut(css)
    css = re.sub(r'(?<=[;{])([a-z-]+):([^;{}]*\dsvh[^;{}]*)', lambda m: f'{m[1]}:{m[2].replace("svh", "vh")};{m[0]}', css)
    css = PAAR.sub(var, css)
    if 'light-dark(' in css + z: sys.exit('light-dark() steht wo, wo es beim Bauen nicht ersetzt wird. Bitte nur im <style> und nur mit zwei festen Farben.')
    satz = lambda i: ';'.join(f'--hd{n}:{PAAR.fullmatch(p)[i]}' for n, p in enumerate(P))
    farben = f':root{{{satz(1)}}}@media(prefers-color-scheme:dark){{:root:not([data-theme=light]){{{satz(2)}}}}}:root[data-theme=dark]{{{satz(2)}}}'
    return f'{a}<style>\n{farben}\n{css.rstrip()}\n{ersatz}\n</style>{z}'
