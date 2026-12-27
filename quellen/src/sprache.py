# Übersetzt die Bausteine beim Zusammenbauen. Die Wörter stehen in en.txt: deutsche Zeile, darunter die englische.
# Code, der von der Sprache abhängt (Uhrzeiten, Suche, Satzbau), steht in en-code.txt.
# Fehlt eine Übersetzung, bricht der Bau ab. So kann nie halb Deutsch, halb Englisch online gehen.
import pathlib, re

# ---- JavaScript in Teile zerlegen und wieder zusammensetzen
def js_lesen(s):
    """Zerlegt JavaScript in ['code', Text], ['str', Anführung, Inhalt], ['tpl', [Text, [Teile], Text, …]]"""
    i = 0; n = len(s)
    def lauf(ende):
        nonlocal i
        T = []; a = i; tief = 0; letzt = ''      # letzt: letztes Zeichen vor einem Schrägstrich, für Regex oder Geteilt
        def raus():
            if i > a: T.append(['code', s[a:i]])
        while i < n:
            c = s[i]
            if ende and c == '}' and tief == 0: raus(); return T
            if c == '{': tief += 1
            elif c == '}': tief -= 1
            if c in '\'"':
                raus(); j = i + 1
                while s[j] != c: j += 2 if s[j] == '\\' else 1
                T.append(['str', c, s[i+1:j]]); i = a = j + 1; letzt = c; continue
            if c == '`':
                raus(); i += 1; P = []; t = i
                while s[i] != '`':
                    if s[i] == '\\': i += 2; continue
                    if s.startswith('${', i):
                        P.append(s[t:i]); i += 2; P.append(lauf(True)); i += 1; t = i; continue
                    i += 1
                P.append(s[t:i]); i += 1; T.append(['tpl', P]); a = i; letzt = '`'; continue
            if s.startswith('//', i) and letzt != ':' :
                j = s.find('\n', i); i = n if j < 0 else j; continue
            if s.startswith('/*', i): i = s.index('*/', i) + 2; continue
            if c == '/' and (letzt in '(,=:[!&|?{};+-*%<>~^' or letzt == '' or re.search(r'\b(return|typeof|case)\s*$', s[max(0, i-10):i])):
                j = i + 1; kl = False
                while s[j] != '/' or kl:
                    if s[j] == '\\': j += 1
                    elif s[j] == '[': kl = True
                    elif s[j] == ']': kl = False
                    j += 1
                i = j + 1; letzt = '/'; continue
            if not c.isspace(): letzt = c
            i += 1
        raus(); return T
    return lauf(False)

def roh(x, q): return x.replace('\\' + q, q)          # \' wird ', alles andere bleibt, wie es dasteht
def zu(x, q): return re.sub(r'(?<!\\)' + re.escape(q), lambda m: '\\' + q, x)

NAME = re.compile(r"(?:^|[{,\s])([A-Za-z_$][\w$]*)\s*:\s*\[*$")
def js_schreiben(T, f, st=None):
    """f(Text, Stelle) gibt die Übersetzung zurück. Stelle: Name davor (k:, w:, …) und Platz in der Liste"""
    st = st or {'name': '', 'platz': 0}; o = []
    for t in T:
        if t[0] == 'code':
            c = t[1]; o.append(c); m = NAME.search(c)
            if m: st['name'] = m.group(1)
            elif c.strip() != ',': st['name'] = ''
            st['platz'] = 0 if c.rstrip().endswith('[') else st['platz'] + c.count(',')
        elif t[0] == 'str':
            v = f(roh(t[2], t[1]), dict(st)); o.append(t[1] + zu(v, t[1]) + t[1])
        else:
            P = t[1]; L = [js_schreiben(p, f) for p in P[1::2]]
            u = ''.join(roh(p, '`') if k % 2 == 0 else '{%d}' % (k // 2) for k, p in enumerate(P)); v = f(u, dict(st))
            assert sorted(re.findall(r'\{\d+\}', v)) == sorted(re.findall(r'\{\d+\}', u)), ('Lücken passen nicht', u, v)
            o.append('`' + ''.join(('${' + L[int(x[1:-1])] + '}') if re.fullmatch(r'\{\d+\}', x) else zu(x, '`') for x in re.split(r'(\{\d+\})', v)) + '`')
    return ''.join(o)

# ---- HTML: Text zwischen den Kästen ist eine Einheit, <a>, <b> und <span> darin bleiben als <1>…</1> stehen
INNEN = {'a', 'b', 'i', 'em', 'strong', 'span', 'small', 'br'}
ATTR = re.compile(r'(\s(?:aria-label|title|alt|placeholder|label)=")([^"]*)(")')
def leer(x): return not re.search(r'[A-Za-zÄÖÜäöüß]', re.sub(r'</?\d+>|\{\d+\}', '', x))
def html(u, f):
    if '<' not in u: return u if leer(u) else f(u)
    T = re.split(r'(<style.*?</style>|<script.*?</script>|<!--.*?-->|<[^<>]*(?:<[^<>]*>[^<>]*)*?>)', u, flags=re.S); o = []; G = []
    def tag(x):
        x = ATTR.sub(lambda m: m[1] + (m[2] if leer(m[2]) else f(m[2]).replace('"', '&quot;')) + m[3], x)
        if re.match(r'<meta name="(description|claude:search)"', x): x = re.sub(r'(content=")([^"]*)(")', lambda m: m[1] + f(m[2]) + m[3], x)
        return x
    def gruppe():
        """Ein <a> oder <span>, das Kästen umschließt, geht hier nicht wieder zu. Dort wird geteilt"""
        g = G[:]; G.clear(); auf = []; paar = set()
        for k, x in enumerate(g):
            m = re.match(r'<(/?)(\w+)', x)
            if not m or m[2] == 'br': continue
            if not m[1]: auf.append(k)
            elif auf and re.match(r'<%s\b' % m[2], g[auf[-1]]): paar |= {auf.pop(), k}
        r = []; t = []
        for k, x in enumerate(g):
            if x.startswith('<') and x != '<br>' and k not in paar: r += [einheit(t), tag(x)]; t = []
            else: t.append(x)
        return ''.join(r + [einheit(t)])
    def einheit(g):
        """Randleerzeichen und umschließende Hüllen bleiben draußen, der Rest geht an f"""
        v = []; h = []
        while g:
            if g[0] == '' or g[0].isspace(): v.append(g.pop(0)); continue
            if g[-1] == '' or g[-1].isspace(): h.insert(0, g.pop()); continue
            m = re.match(r'<(\w+)', g[0])
            if m and m[1] in INNEN and m[1] != 'br' and re.fullmatch(r'</%s>' % m[1], g[-1]):
                tief = 0
                for k, x in enumerate(g):
                    if re.match(r'<%s\b' % m[1], x): tief += 1
                    elif x == '</%s>' % m[1]: tief -= 1
                    if tief == 0: break
                if k == len(g) - 1: v.append(tag(g.pop(0))); h.insert(0, g.pop()); continue
            break
        if not g: return ''.join(v + h)
        if not g[0].startswith('<'): r = g[0].lstrip(); v.append(g[0][:len(g[0]) - len(r)]); g[0] = r
        if not g[-1].startswith('<'): r = g[-1].rstrip(); h.insert(0, g[-1][len(r):]); g[-1] = r
        N = []; offen = []; s = ''
        for x in g:
            if x.startswith('</'): s += '</%d>' % offen.pop()
            elif x.startswith('<') and x != '<br>':
                N.append(x); n = len(N); s += '<%d>' % n; offen.append(n)
            else: s += x
        if leer(s): return ''.join(v) + ''.join(tag(x) if x.startswith('<') else x for x in g) + ''.join(h)
        w = f(s); assert sorted(re.findall(r'</?\d+>', w)) == sorted(re.findall(r'</?\d+>', s)), ('Klammern passen nicht', s, w)
        w = re.sub(r'<(/?)(\d+)>', lambda m: '</%s>' % re.match(r'<(\w+)', N[int(m[2]) - 1])[1] if m[1] else tag(N[int(m[2]) - 1]), w)
        return ''.join(v) + w + ''.join(h)
    for k, x in enumerate(T):
        m = k % 2 and re.match(r'</?(\w+)', x)
        if k % 2 == 0 or (m and m[1] in INNEN): G.append(x); continue
        o.append(gruppe()); o.append(x if x.startswith(('<style', '<script', '<!--')) else tag(x))
    o.append(gruppe()); return ''.join(o)

def nummern(u, f):
    """Lücken je Einheit von {0} an zählen, damit eine Änderung weiter vorn nichts verschiebt"""
    N = list(dict.fromkeys(re.findall(r'\{(\d+)\}', u)))
    v = f(re.sub(r'\{(\d+)\}', lambda m: '{%d}' % N.index(m[1]), u))
    return re.sub(r'\{(\d+)\}', lambda m: '{%s}' % N[int(m[1])], v)

# ---- Das Wörterbuch
def istcode(u):
    """Kürzel, Adressen, Zeichenwege: nichts, was jemand liest"""
    if leer(re.sub(r'_EN\d+_', '', u)) or re.fullmatch(r'(https?://|tel:|mailto:)\S*', u): return True
    if re.search('[äöüßÄÖÜ„“]', u): return False
    return bool(re.fullmatch(r'[a-z0-9_#.\-/]+', u) or (re.fullmatch(r'[MmLlHhVvCcSsQqTtAaZz0-9 ,.\-{}]+', u) and re.search(r'\d', u)))

class Woerterbuch:
    """T: deutscher Text → {Datei: englischer Text}. Gibt es ihn in einer Datei eigens, gilt der, sonst der allgemeine"""
    def __init__(s, ordner):
        o = pathlib.Path(ordner); s.T = {}; s.links = {}; s.code = {}; s.fehlt = {}; s.da = set(); s.offen = set()
        d = ''; de = None
        for z in (o / 'en.txt').read_text(encoding='utf8').split('\n'):
            if z.startswith('### '): d = z[4:].strip(); de = None
            elif not z.strip() or z.startswith('# '): continue
            elif d == 'bleibt gleich': s.neu(z, d, z.removeprefix('§ '))
            elif d == 'Links': a, b = z.split(' → '); s.links[a.strip()] = b.strip(); s.offen.add(('link', a.strip()))
            elif z.startswith('→ '): s.neu(de, d, z[2:]); de = None
            else:
                assert de is None, ('Übersetzung fehlt', de); de = z
        for t in re.split(r'^### ', (o / 'en-code.txt').read_text(encoding='utf8'), flags=re.M)[1:]:
            d, t = t.split('\n', 1); s.code[d.strip()] = [(a, b) for a, b in re.findall(r'^<<<\n(.*?)\n===\n(.*?)\n?>>>$', t, re.S | re.M)]
    def neu(s, de, d, en):
        e = s.T.setdefault(de, {}); assert d not in e, ('steht doppelt', d, de); e[d] = en; s.offen.add((d, de))
    def wort(s, datei, u, art=''):
        """Ein Text. Leerzeichen am Rand bleiben, wie sie im Deutschen sind"""
        k = art + u.strip().replace('\n', '⏎'); e = s.T.get(k)
        if e is None: s.fehlt.setdefault(k, datei); return u
        d = datei if datei in e else next(iter(e)); assert datei in e or len(e) == 1, ('mehrdeutig, bitte für diese Datei eintragen', datei, k)
        s.offen.discard((d, k)); v = e[d].replace('⏎', '\n')
        return u[:len(u) - len(u.lstrip())] + v + u[len(u.rstrip()):]
    def link(s, u):
        if u in s.links: s.offen.discard(('link', u)); return s.links[u]
        return u
    def seite(s, datei, t):
        """Übersetzt eine Datei. Die Stellen aus en-code.txt kommen als Platzhalter hinein und zum Schluss auf Englisch heraus"""
        H = datei.endswith(('.html', '.svg')); C = s.code.get(datei, []); M = lambda i: ('<!--_EN%d_-->' if H else '_EN%d_') % i
        for i, (a, b) in enumerate(C):
            assert t.count(a) == 1, ('Codestelle steht nicht genau einmal da', datei, t.count(a), a); t = t.replace(a, M(i))
        def satz(x, art=''): return nummern(x, lambda y: y.replace('“', '”').replace('„', '“') if leer(y) else y if not art and istcode(y) else s.wort(datei, y, art))
        def f(u, st):
            n = st['name']
            if liste and n == '':
                if st['platz'] in (2, 8): return ''            # Art und Achtung zeigt die Seite nirgends
                if st['platz'] == 3: return satz(u, '§ ')
            if kurz and n in 'z d a p c v q s auch g'.split(): return u
            if datei == 'daten.js' and n in ('a', 'p'): return u    # was die Figur zeigt
            if n == 'k' and datei in ('daten.js', 'app2.js'): return satz(u, '§ ')
            if re.fullmatch(r'https?://\S*', u): return s.link(u)
            return html(u, satz)
        def js(x): return js_schreiben(js_lesen(x), f)
        liste = kurz = False
        if H: t = re.sub(r'(href=")(https?://[^"]*)(")', lambda m: m[1] + s.link(m[2]) + m[3], html(t, satz))
        elif datei == '_alt.js':                                # vorne die Drogenliste mit festen Spalten, dahinter die Quellen
            k = t.index('\nconst Q0='); liste = True; v = js(t[:k]); liste = False; t = v + js(t[k:])
        elif datei == 'daten.js':                               # vorne die Beschwerden mit Kürzeln, ab W2 stehen unter denselben Namen Sätze
            k = t.index('\nconst W2='); kurz = True; v = js(t[:k]); kurz = False; t = v + js(t[k:])
        else: t = js(t)
        t = re.sub('„([^„“]*)“', r'“\1”', t)                      # Anführungszeichen um Lücken herum
        for i, (a, b) in enumerate(C): assert t.count(M(i)) == 1, (datei, i); t = t.replace(M(i), b)
        return t
    def fertig(s):
        if s.fehlt: raise SystemExit('Englisch fehlt für %d Texte:\n' % len(s.fehlt) + '\n'.join(d + ' | ' + k for k, d in list(s.fehlt.items())[:60]))
        for d, k in sorted(s.offen): print('nicht mehr gebraucht:', d, '|', k[:90])
