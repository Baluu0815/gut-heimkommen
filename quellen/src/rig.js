// ---- Bewegte Figur: Gelenke werden pro Bild berechnet, der Rest läuft über CSS
const ruhe=matchMedia('(prefers-reduced-motion:reduce)');
const Fig=(()=>{
const g=$('fig'),q=s=>g.querySelector(s),S=Math.sin,PI2=Math.PI*2,r=n=>Math.round(n*10)/10;
// Arme und Beine: eine Achse mit rundem Gelenk, links und rechts davon je eine Muskelkurve. Punkt: [x,y,Normale x,y,Breite links,Breite rechts]
const SU=[0,.07,.15,.24,.34,.43,.5,.57,.66,.76,.87,1],WEICH=[.1,.45,.8,1,1,1,1,1,1,.9,.6,.2],FEST=[0,.35,.85,1,1],LX=-.8,LY=-.6;
const PR={b:[[25.5,25.5,24.8,23.2,20.8,18.6,17.6,16.6,17.8,16,12.2,10.6],[24,24,23.5,22.2,20,18.2,17.2,16.6,18.8,16.8,12.2,10.6]],a:[[17,17.6,16.4,15,13.8,12.4,12,12.8,13.2,11.4,9.4,8.6],[16,16,15.2,14.6,13.8,12.2,11.6,12,12.4,10.8,9.2,8.6]]};
const achse=(ax,ay,kx,ky,bx,by,R,[P,Q],f)=>{const la=Math.hypot(kx-ax,ky-ay)||1,lb=Math.hypot(bx-kx,by-ky)||1,ux=(kx-ax)/la,uy=(ky-ay)/la,vx=(bx-kx)/lb,vy=(by-ky)/lb,kn=.25*R*Math.hypot(ux-vx,uy-vy),aus=ux*vy-uy*vx<0;
 return SU.map((u,i)=>{const s=u*(la+lb),w=(s-la+R)/(2*R),z=1-w;let x,y,tx,ty;if(w<=0){x=ax+ux*s;y=ay+uy*s;tx=ux;ty=uy}else if(w>=1){x=kx+vx*(s-la);y=ky+vy*(s-la);tx=vx;ty=vy}else{x=kx-z*z*ux*R+w*w*vx*R;y=ky-z*z*uy*R+w*w*vy*R;tx=ux*z+vx*w;ty=uy*z+vy*w;const d=Math.hypot(tx,ty)||1;tx/=d;ty/=d}
  const b=i===6?kn:i===5||i===7?kn*.35:0;return[x,y,-ty,tx,P[i]*f+(aus?b:0),Q[i]*f+(aus?0:b)]})};
const an=(o,u)=>{let i=0;while(i<SU.length-2&&SU[i+1]<u)i++;const t=(u-SU[i])/(SU[i+1]-SU[i]),b=o[i+1];return o[i].map((v,j)=>v+(b[j]-v)*t)};
// Ein Stück davon, um e breiter: Hosenbein, Ärmel, Socke, Band
const stk=(o,u0,u1,e0,e1)=>[0,.25,.5,.75,1].map(t=>{const p=an(o,u0+(u1-u0)*t),e=e0+(e1-e0)*t;p[4]+=e;p[5]+=e;return p});
const rand=(o,q)=>{const a=[];for(const p of o){const w=q>0?p[4]:-p[5];a.push(r(p[0]+p[2]*w),r(p[1]+p[3]*w))}return a};
// Weiche Kurve durch die Punkte [x,y,x,y ...], hin (d=2) oder zurück (d=-2)
const kurve=(a,d)=>{let s='',i=d>0?2:a.length-4;const e=d>0?a.length-2:0;for(;i!==e;i+=d)s+=`Q${a[i]},${a[i+1]} ${r((a[i]+a[i+d])/2)},${r((a[i+1]+a[i+d+1])/2)}`;return s+`L${a[e]},${a[e+1]}`};
// k0, k1: 0 ist ein rundes Ende, sonst so weit wölbt sich der Saum
const ende=(p,x,y,k)=>k?`Q${r(p[0]+p[3]*2*k)},${r(p[1]-p[2]*2*k)} ${x},${y}`:`A${r((p[4]+p[5])/2)},${r((p[4]+p[5])/2)} 0 0 0 ${x},${y}`;
const umriss=(o,k0,k1)=>{const a=rand(o,1),b=rand(o,-1),n=b.length;return`M${a[0]},${a[1]}${kurve(a,2)}${ende(o[o.length-1],b[n-2],b[n-1],k1)}${kurve(b,-2)}${ende(o[0],a[0],a[1],k0)}Z`};
// Licht kommt von links oben. h=-1 der Schatten auf der anderen Seite, h=1 der Glanz auf dieser
const licht=(o,T,k,h,f=1)=>{let s='';for(const q of[1,-1]){const a=[],b=[];let da=0;for(let i=0;i<o.length;i++){const[x,y,nx,ny,p,m]=o[i],R=(q>0?p:m)*f,w=Math.max(0,h*q*(nx*LX+ny*LY))*T[i]*k*(p+m),v=q*(R-w);if(w>.6)da=1;a.push(r(x+q*nx*R),r(y+q*ny*R));b.push(r(x+nx*v),r(y+ny*v))}if(da){const n=b.length;s+=`M${a[0]},${a[1]}${kurve(a,2)}L${b[n-2]},${b[n-1]}${kurve(b,-2)}Z`}}return s};
const gelenk=(ax,ay,bx,by,l,m,k)=>{const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1,e=Math.min(d,l+m-.2),a=(l*l-m*m+e*e)/(2*e),h=Math.sqrt(Math.max(0,l*l-a*a))*k,f=d>e?a*d/e:a;return[ax+dx/d*f-dy/d*h,ay+dy/d*f+dx/d*h]};
const mix2=(a,b,t)=>a+(b-a)*t,sp=(p,s,w)=>{const [ax,ay,bx,by]=p,d=Math.hypot(bx-ax,by-ay)||1,x=(ay-by)/d*w,y=(bx-ax)/d*w,P=t=>[mix2(ax,bx,t),mix2(ay,by,t)],[a,b]=[P(s[0]),P(s[1])],m=P((s[0]+s[1])/2);return`M${r(a[0])},${r(a[1])}Q${r(m[0]+x)},${r(m[1]+y)} ${r(b[0])},${r(b[1])}Q${r(m[0]-x)},${r(m[1]-y)} ${r(a[0])},${r(a[1])}Z`};
const E=(id,k)=>Object.fromEntries([...k.split(' ').map(c=>[c,q(`#${id}>.${c},#${id}>.ka>.${c}`)]),['s1',q(`#${id}>.sh`)],['s2',q(`#${id}>.sh.s2`)]]);
const BT='bd gz mu ve so sos st sts stm foot',AT='bd gz ve aer aers aerh band bandl hand',lL=E('legL',BT),lR=E('legR',BT),aL=E('armL',AT),aR=E('armR',AT);
const tor=q('#torso'),to2=q('#tor2'),kop=q('#head'),gsi=q('#gsi'),nas=q('#nase'),fxH=q('#fxH'),ohr=q('.ohr'),dut=q('#dutt'),str=q('.stra'),all=q('#all'),flr=q('.floor'),orb=[...g.querySelectorAll('.orb use')];
const B={px:0,py:4,ln:0,tl:0,nd:0,lx:127,ly:84,lk:-1,rx:306,ry:316,rk:-1,la:0,ra:0,fx:180,fy:604,fa:0,gx:250,gy:604,ga:0,kl:.5,kr:-.5,rot:0,sx:0,j:0,hj:0,kx:0,ky:0};
const M={
tanz:t=>{const W=PI2*.9,a=S(t*W),ab=S(t*W-.4),b=S(t*W*.5),bl=S(t*W*.5-.5),bh=S(t*W*.5-.9),L=Math.max(0,b),R=Math.max(0,-b);return{px:4*b,py:6+4.400*a+1.200*S(t*W*2-.6),ln:1.800*bl,tl:-2.400*bh,nd:1.400*ab,lx:127+4.500*bh,ly:84+6*ab,la:12*bl,rx:306+5*bh,ry:316+4*ab,ra:9*ab,fy:604-3.500*L,fa:-5*L,gy:604-3.500*R,ga:5*R,kx:.8*S(t*W*.25),ky:.35*ab}},
ruhig:t=>{const a=S(t*PI2*.4),ab=S(t*PI2*.4-.5),b=S(t*PI2*.2),bl=S(t*PI2*.2-.6);return{px:1.200*b,py:4+1.600*a,ln:.5*bl,tl:-.6*bl,nd:.4*ab,lx:127+3*bl,ly:84+3*ab,la:8*bl,rx:306+2*bl,ry:316+2*ab,kx:.42*S(t*.73)+.16*S(t*1.900),ky:.25*S(t*.51)}},
still:t=>({...M.ruhig(t),lx:126,ly:334,lk:1,la:0,rx:302,ry:334}),
griff:t=>({...M.ruhig(t),py:12,nd:7,lx:126,ly:332,lk:1,la:0,rx:212,ry:266,rk:-1,kl:.35,kr:-.35}),
starr:t=>({py:3+.7*S(t*2)}),
party:t=>{const W=PI2*2.050,a=S(t*W),ab=S(t*W-.45),b=S(t*W*.5),bl=S(t*W*.5-.45),bh=S(t*W*.5-.85);return{px:6*b,py:8+5*a,ln:2.500*bl,tl:-3*bh,nd:2.500*ab,lx:126+5*bh,ly:84+7*ab,la:15*bl,rx:324+9*bh,ry:98-9*ab,rk:1,ra:15*bl,fy:604-7*Math.max(0,b),fa:-6*Math.max(0,b),gy:604-7*Math.max(0,-b),ga:6*Math.max(0,-b),kx:.9*S(t*W*.25),ky:.4*ab}},
rave:t=>{const s=S(t*PI2*2.700),sa=Math.abs(S(t*PI2*2.700-.5)),b=S(t*PI2*.7),bl=S(t*PI2*.7-.5);return{px:5*s,py:11+3*Math.abs(s),ln:1.500*bl,tl:-2*S(t*PI2*.7-.9),lx:127+4*bl,ly:91+7*sa,rx:312+4*bl,ry:296+6*sa,fx:178,gx:252,fy:604-24*Math.max(0,s),gy:604-24*Math.max(0,-s),fa:9*Math.max(0,s),ga:-9*Math.max(0,-s),kl:.9,kr:-.9,kx:.7*S(t*PI2*.35),ky:.5}},
weich:t=>{const d=Math.max(0,S(t*.75-1.200)),e=d*d;return{px:11*S(t*1.700),py:19+9*S(t*2.100)+4*S(t*4.700)+13*e,ln:3.500*S(t*1.700+.6),tl:-6*S(t*1.500-.5),nd:3+3*e,lx:88+5*S(t*2.300-.4),ly:262+14*S(t*1.900-.4)-6*e,lk:-.8,rx:344-5*S(t*2.100-.4),ry:260-14*S(t*1.700-.4)-6*e,rk:.8,fx:172,gx:258,kl:.95*S(t*2.700),kr:.95*S(t*2.200+1.300),kx:.7*S(t*.9),ky:.3+.4*e}},
zitt:t=>({...M.ruhig(t),py:9,j:1.900,hj:3.200,kl:.4,kr:-.4,lx:112,ly:300,rx:314,ry:300,lk:1}),
hand:t=>({...M.ruhig(t),hj:3.400}),
frost:t=>{const w=Math.max(0,S(t*.55));return{px:2*S(t*.9),py:12+1.200*S(t*1.600),nd:7,tl:1.200*S(t*.9-.6),lx:238,ly:268,lk:1,rx:190,ry:256,rk:-1,kl:-.35,kr:.35,fx:190,gx:240,j:1+1.600*w,hj:.8+1.100*w}},
wank:t=>{const s=S(t*1.150),sl=S(t*1.150-.55),L=Math.max(0,s),R=Math.max(0,-s);return{px:15*s,ln:7*S(t*1.150+.2),tl:8*S(t*1.150-.9),nd:1.500+1.200*S(t*2.300-.4),py:8+3*S(t*2.300),lx:82+6*S(t*1.500-.5),ly:250+22*sl,rx:348+6*S(t*1.500-.5),ry:250-22*sl,rk:.9,kl:.5,kr:-.5,fy:604-7*L,fa:-7*L,gy:604-7*R,ga:7*R,kx:.8*S(t*1.150-1.300),ky:.3}},
fall:t=>{const p=Math.min(1,t/1.100),e=p*p*(3-2*p);return{rot:-88*e,sx:262*e,py:6,lx:mix2(96,118,e),ly:mix2(150,296,e),lk:-1,rx:mix2(330,322,e),ry:mix2(180,290,e),rk:-1,kl:.9,kr:-.3,fx:176,fa:-14*e,gx:256,ga:16*e,tl:-8*e+(p===1?.6*S(t*1.300):0)}},
krampf:t=>({...M.fall(t),j:t>1?2.600:.6,hj:t>1?4:0,lx:122,ly:300,rx:306,ry:300,lk:1}),
steif:t=>({py:0,lx:140,ly:342,lk:1,rx:288,ry:342,kl:.1,kr:-.1,j:.35}),
muede:t=>{const w=S(t*.42),L=Math.max(0,w),R=Math.max(0,-w);return{px:2.500*w,py:12+1.500*S(t*1.200),nd:13+.9*S(t*1.200-.6),tl:8+2*S(t*.8-.5),ln:1.500*S(t*.6-.4),lx:132+2*w,ly:334+2*S(t*1.200-.4),lk:1,rx:296+2*w,ry:334+2*S(t*1.200-.4),kl:.45,kr:-.45,fy:604-2.500*L,gy:604-2.500*R,kx:.35*w,ky:.7}},
buck:t=>({py:16+2*S(t*2.400),nd:12+2*S(t*2.400),tl:5,ln:4,lx:196,ly:318,lk:1,rx:236,ry:324,rk:-1,kl:.3,kr:-.3}),
speib:t=>{const p=Math.max(0,S(t*2.200));return{py:18+5*p,nd:14+9*p,tl:-7,ln:-5,lx:192,ly:318,lk:1,rx:262,ry:392,rk:-1,kl:.5,kr:-.5}},
panik:t=>({py:9+2*S(t*7),nd:4+.8*S(t*7-.5),tl:2*S(t*2.300-.5),lx:160,ly:112,lk:-1,rx:268,ry:112,rk:1,j:.8,hj:1.300,kl:.3,kr:-.3,kx:.8*S(t*1.900)+.2*S(t*5)}),
schlag:t=>{const u=(t%6)/6,p=u<.25?0:u<.7?(u-.25)/.45:1,e=p*p*(3-2*p);const w=mix2(.06,1.42,e);return{lx:27,ly:204,lk:1,rx:268+134*Math.cos(w),ry:210+134*S(w),rk:-1,tl:3*e,py:5}},
seite:t=>({rot:-88,sx:262,py:4,tl:-14,nd:2+.6*S(t*1.300),lx:150,ly:96,lk:1,la:70,rx:196,ry:128,rk:-1,ra:0,fx:168,fy:600,kl:.12,gx:196,gy:560,kr:-1,ga:60}),
ruecken:t=>({rot:-88,sx:262,py:4,lx:86,ly:286,lk:1,rx:342,ry:286,rk:-1,kl:.15,kr:-.15}),
kratz:t=>({...M.ruhig(t),lx:222,ly:306,lk:1,rx:178+7*S(t*11)+9*S(t*.6),ry:268+3*S(t*11)+14*S(t*.43),rk:-1}),
};
// Maße: Schultern, Höhe, Arme, Armschatten, Beine, Hand
const KM={a:{s:[160,268],y:212,ar:1,b:1,h:1},f:{s:[167,261],y:212.5,ar:.86,b:.965,h:.92},m:{s:[155,273],y:211.5,ar:1.140,b:1.050,h:1.070}};let K=KM.a;
let mode='tanz',t0=0,from=null,cur={...B},blend=1,cam=[0,0,420,640],cA=cam,cB=cam,cT=1,raf=0,last=0,sicht=true,extra=new Set();
let anker=[],nah=false,vorn=false,zw=false,vorh=0,takt=16,eng=15,dt=0,hs=0,hv=0;const nz=(t,i)=>S(t*57+i*1.900)*.6+S(t*83+i*2.700)*.4;
const zeichne=(p,t)=>{const J=i=>p.j?nz(t,i)*p.j:0,H=i=>p.hj?nz(t,i+9)*p.hj:0,luft=p.rot?0:.007*S(t*1.500);
 const px=p.px+J(1),py=p.py+J(2),a=p.ln*Math.PI/180,rotP=(x,y)=>{const dx=x-214,dy=(y<372?1+luft:1)*(y-372);return[214+dx*Math.cos(a)-dy*S(a)+px,372+dx*S(a)+dy*Math.cos(a)+py]};
 const tt=`translate(${r(px)} ${r(py)}) rotate(${r(p.ln)} 214 372)`;tor.setAttribute('transform',tt+(luft?` translate(0 372) scale(1 ${(1+luft).toFixed(4)}) translate(0 -372)`:''));to2.setAttribute('transform',tt);
 const [hax,hay]=rotP(214,160),kt=p.tl+J(3)*.6;
 kop.setAttribute('transform',`translate(${r(hax-214)} ${r(hay-160+p.nd+9)}) rotate(${r(kt)} 214 160)`);
 // Das Gesicht wandert auf dem Kopf, die Nase etwas weiter, die Ohren dagegen: so dreht er sich
 const gt=`translate(${r(4.500*p.kx)} ${r(3*p.ky)})`;gsi.setAttribute('transform',gt);fxH.setAttribute('transform',gt);nas.setAttribute('transform',`translate(${r(1.600*p.kx)} ${r(.8*p.ky)})`);ohr.setAttribute('transform',`translate(${r(-2.200*p.kx)} ${r(-1.500*p.ky)})`);
 // Zöpfe und Strähnen schwingen nach
 if(K===KM.f){const z=kt+p.ln+px*1.300;if(dt){hv+=((z-hs)*130-hv*8)*dt;hs+=hv*dt}else{hs=z;hv=0}const w=Math.max(-13,Math.min(13,hs-z));dut.setAttribute('transform',`rotate(${r(w)} 214 62)`);str.setAttribute('transform',`rotate(${r(-w*.8)} 214 70)`)}
 all.setAttribute('transform',p.rot?`translate(${r(p.sx)} 0) rotate(${r(p.rot)} 214 612)`:'');flr.setAttribute('rx',r(150-1.700*p.rot));flr.setAttribute('cy',r(620-.42*p.rot));
 const bein=(o,h,f,k,w)=>{const [hx,hy]=rotP(...h),[fx,fy]=f,[kx,ky]=gelenk(hx,hy,fx,fy,112,110,k),L=achse(hx,hy,kx,ky,fx,fy,17,PR.b,K.b);
  o.bd.setAttribute('d',umriss(L,0,0));o.s1.setAttribute('d',licht(L,WEICH,.40,-1));o.s2.setAttribute('d',licht(L,WEICH,.2,-1));o.gz.setAttribute('d',licht(L,WEICH,.1,1,.8));
  const st=stk(L,0,.265,2.500,6.500),so=stk(L,.84,1,1,2.600);
  o.st.setAttribute('d',umriss(st,0,3.500));o.sts.setAttribute('d',licht(st,FEST,.34,-1));o.stm.setAttribute('d',umriss(stk(L,.24,.265,6.200,6.500),3.500,3.500));
  o.so.setAttribute('d',umriss(so,2.500,0));o.sos.setAttribute('d',umriss(stk(L,.862,.876,1.200,1.300),2.500,2.500)+umriss(stk(L,.889,.903,1.400,1.500),2.500,2.500));
  if(extra.has('mus')||extra.has('wade'))o.mu.setAttribute('d',(extra.has('wade')?'':sp([hx,hy,kx,ky],[.48,.95],22))+sp([kx,ky,fx,fy],[.06,.68],19));
  if(extra.has('ves'))o.ve.setAttribute('d',`M${r(hx)},${r(hy)}L${r(kx)},${r(ky)}L${r(fx)},${r(fy)}`);
  o.foot.setAttribute('transform',`translate(${r(fx)} ${r(fy)}) rotate(${r(w)})`)};
 bein(lL,[188,382],[p.fx+J(4),p.fy],p.kl,p.fa);bein(lR,[240,382],[p.gx+J(5),p.gy],p.kr,p.ga);
 const arm=(o,sx,sy,hx,hy,k,w)=>{const [ex,ey]=gelenk(sx,sy,hx,hy,68,70,k),L=achse(sx,sy,ex,ey,hx,hy,13,PR.a,K.ar);
  // Unterm Ärmel fängt die Haut erst ein Stück weiter unten an, sonst blitzt sie an der Schulter durch
  o.bd.setAttribute('d',umriss(K===KM.a?L.slice(2):L,0,0));o.s1.setAttribute('d',licht(L,WEICH,.40,-1));o.s2.setAttribute('d',licht(L,WEICH,.2,-1));o.gz.setAttribute('d',licht(L,WEICH,.1,1,.8));
  if(K===KM.a){const e=stk(L,0,.31,1,5);o.aer.setAttribute('d',umriss(e,0,3));o.aers.setAttribute('d',licht(e,FEST,.32,-1));o.aerh.setAttribute('d',umriss(stk(L,.284,.31,4.700,5),3,3))}
  if(extra.has('ves'))o.ve.setAttribute('d',`M${r(sx)},${r(sy)}L${r(ex)},${r(ey)}L${r(hx)},${r(hy)}`);
  if(o.band){o.band.setAttribute('d',umriss(stk(L,.885,.955,1.500,1.700),1.800,1.800));o.bandl.setAttribute('d',umriss(stk(L,.914,.926,1.600,1.700),1.800,1.800))}
  o.hand.setAttribute('transform',`translate(${r(hx)} ${r(hy)}) rotate(${r(Math.atan2(hy-ey,hx-ex)*180/Math.PI-90+w)}) scale(${K.h})`)};
 const [slx,sly]=rotP(K.s[0],K.y),[srx,sry]=rotP(K.s[1],K.y);
 arm(aL,slx,sly,p.lx+J(6)+H(1),p.ly+J(7)+H(2),p.lk,p.la);arm(aR,srx,sry,p.rx+J(8)+H(3),p.ry+J(9)+H(4),p.rk,p.ra);
 if(!nah){const w=(p.tl)*Math.PI/180;for(const k of anker){let x=k.x,y=k.y;if(k.o==='k'){const dx=x-214+(y>80?4.500*p.kx:0),dy=y-160;x=214+dx*Math.cos(w)-dy*S(w);y=160+dx*S(w)+dy*Math.cos(w)+p.nd+9}
  if(k.o==='h'){x=p.rx;y=p.ry+18}else if(k.o==='b'){const q=gelenk(px+240,py+382,p.gx,p.gy,112,110,p.kr);x=q[0];y=q[1]+30}else if(k.o==='o'){x=p.fx+4;y=p.fy-120}else if(k.o==='f'){x=p.fx;y=p.fy}else[x,y]=rotP(x,y);
  k.l.setAttribute('x2',r(x));k.l.setAttribute('y2',r(y));k.c.setAttribute('cx',r(x));k.c.setAttribute('cy',r(y))}}
 if(extra.has('stars'))orb.forEach((e,i)=>{const w=t*2.600+i*PI2/4;e.setAttribute('x',r(214+74*Math.cos(w)));e.setAttribute('y',r(6+17*S(w)));e.setAttribute('opacity',S(w)<-.1?.45:1)})};
const bild=n=>{const t=(n-t0)/1000,m={...B,...M[mode](t)};let p=m;
 if(from&&blend<1){blend=Math.max(0,Math.min(1,(n-t0)/550));const u=blend,e=1+1.650*(u-1)**3+.650*(u-1)**2;p={};for(const k in m)p[k]=mix2(from[k],m[k],e)}
 const z=n/1000%(extra.has('wide')?9:5.2)<.13;if(z!==zw)g.classList.toggle('zw',zw=z);
 cur=p;dt=last&&n>last?Math.min(.034,(n-last)/1000):0;zeichne(p,n/1000);
 if(cT<1){cT=Math.min(1,cT+(Math.min(60,n-last)||16)/520);const e=cT*cT*(3-2*cT);cam=cA.map((v,i)=>mix2(v,cB[i],e));g.setAttribute('viewBox',cam.map(r).join(' '))}
 last=n};
// Kommt ein Handy nicht nach, zeichnet es nur jedes zweite Bild. Gleichmäßig schaut besser aus als ruckelig
const lauf=n=>{raf=0;if(!sicht||document.hidden||ruhe.matches)return;const d=n-vorh;vorh=n;if(d<70){takt+=(d-takt)*.02;if(takt>25)eng=29}if(n-last>eng)bild(n);raf=requestAnimationFrame(lauf)};
const steh=()=>{const h=/fall|krampf/.test(mode)?3000:900;t0=0;blend=1;cT=1;cam=cB;last=0;g.setAttribute('viewBox',cam.join(' '));bild(h)};
const los=()=>{if(ruhe.matches||document.hidden||!sicht){steh();return}if(!raf)raf=requestAnimationFrame(lauf)};
new IntersectionObserver(e=>{sicht=e[e.length-1].isIntersecting;los()}).observe(g);
document.addEventListener('visibilitychange',los);ruhe.addEventListener('change',los);
const fxs=[...g.querySelectorAll('.fx')];let dz=0;
return{
 // fx: Wörter für Gesicht, Organe und Zusätze; m: Haltung; c: Ausschnitt
 anker(a){anker=a},nah(b){nah=b;g.classList.toggle('nah',b)},
 set(fx,m,c){const s=new Set(fx.split(' ').filter(Boolean));extra=s;g.dataset.fx=fx;fxs.forEach(e=>e.classList.toggle('on',s.has(e.dataset.k)));
  if(m!==mode||/fall|krampf/.test(m)){from={...cur};if(/fall|krampf/.test(m))from.rot=from.sx=0;mode=m;t0=performance.now();blend=0;const v=m==='panik';if(v!==vorn){vorn=v;const A=[q('#armR'),q('#armL')];v?kop.after(...A):to2.before(...A)}}
  if(c&&c.join()!==cB.join()){cA=cam;cB=c;cT=0}los()},
 // Wer: a neutral, f Frau, m Mann
 koerper(k){K=KM[k];g.dataset.wer=k;g.querySelectorAll('[data-f]').forEach(e=>{e.dataset.a=e.dataset.a||e.getAttribute('d');e.setAttribute('d',e.dataset[k])});los()},
 // Eine schnelle Drehung, und auf halbem Weg ist es die andere Figur
 dreh(k){const n=++dz,w=q('#dreh'),um=()=>{if(n===dz&&g.dataset.wer!==k)this.koerper(k)};if(ruhe.matches||document.hidden||!sicht||!w.animate)return um();
  w.getAnimations().forEach(a=>a.cancel());const a=w.animate([{transform:'scaleX(1)'},{transform:'scaleX(.03)'}],{duration:170,easing:'ease-in',fill:'forwards'});setTimeout(um,600);
  a.onfinish=()=>{if(n!==dz)return;um();a.cancel();w.animate([{transform:'scaleX(.03)'},{transform:'scaleX(1)'}],{duration:330,easing:'cubic-bezier(.2,1.4,.4,1)'})}},
 weg(w){w?g.dataset.w=w:delete g.dataset.w},el:g}
})();
