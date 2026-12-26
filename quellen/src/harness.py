import sys
s='src/'
R=lambda n:open(s+n).read()
html='''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>:root{color-scheme:light dark;--bg:light-dark(#d8c9ff,#1d1133);--ink:light-dark(#22103d,#efe7ff);--card:light-dark(#f3edff,#2d1d4c);--body:#ff8a5c}body{margin:0;background:light-dark(#c4afff,#2b1a4d);color:var(--ink)}#w{width:100vw;height:100vh}
'''+R('fig.css')+'</style></head><body><div id="w">'+R('fig.svg')+'</div><script>const $=i=>document.getElementById(i);\n'+R('rig.js')+'</script></body></html>'
open('/tmp/claude-0/s/503680307349/scratchpad/harness.html','w').write(html)
