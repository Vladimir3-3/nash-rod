import re,shutil,os,subprocess
R='/home/claude/nash-rod/';O='/home/claude/demo/out/'
rd=lambda f:open(R+f).read()
def sub(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]);return s.replace(a,b)
for f in['sky.js','heaven.js','layout.js','view.js','voice.js','door.js','ref.js','rules.js','games.js','chat.js','dm.js','shelf.js','edit.js','nodes.js']:
    s=rd(f)
    if f=='shelf.js':s=sub(s,"if(!('serviceWorker'in navigator))return;","return;")
    if f=='nodes.js':
        s=sub(s,"const spark=(c,x,y,r,f)","let FR='circle',RG='kin';const shp=(x,cx,cy,r)=>{x.beginPath();if(FR=='soft'){const k=r*.9,q=r*.36;x.roundRect(cx-k,cy-k,2*k,2*k,q)}else if(FR=='hex'){const k=r*1.07;for(let z=0;z<6;z++){const a=(z*60-90)*Math.PI/180,b=((z+1)*60-90)*Math.PI/180,m=(u,t)=>[cx+k*(Math.cos(a)*(1-u)+Math.cos(b)*u),cy+k*(Math.sin(a)*(1-u)+Math.sin(b)*u)];const p=m(.16),e=m(.84),c=[cx+k*Math.cos(b),cy+k*Math.sin(b)],c2=(30+z*60)*0;z?x.lineTo(...p):x.moveTo(...p);x.lineTo(...e);const a2=((z+2)*60-90)*Math.PI/180;x.quadraticCurveTo(...c,cx+k*(Math.cos(b)*.84+Math.cos(a2)*.16),cy+k*(Math.sin(b)*.84+Math.sin(a2)*.16))}x.closePath()}else x.arc(cx,cy,r,0,7)},rcol=a=>RG=='gold'?'#ffd98a':RG=='white'?'#ffffff':a.h;const spark=(c,x,y,r,f)")
        s=sub(s,"x.beginPath();x.arc(0,0,34.5,0,7);x.fillStyle='#0a0f1e'","shp(x,0,0,34.5);x.fillStyle='#0a0f1e'")
        s=sub(s,"x.beginPath();x.arc(0,0,31,0,7);x.clip()","shp(x,0,0,31);x.clip()")
        s=sub(s,"x.strokeStyle=a.h;x.beginPath();x.arc(0,0,32,0,7);x.stroke();x.lineWidth=.8;x.strokeStyle=rgba(a.h,.45);x.beginPath();x.arc(0,0,35,0,7);x.stroke()","x.strokeStyle=rcol(a);shp(x,0,0,32);x.stroke();x.lineWidth=.8;x.strokeStyle=rgba(rcol(a),.45);shp(x,0,0,35);x.stroke()")
        s=sub(s,"g.beginPath();g.arc(n.x,n.y,33*s,0,7);g.fill()","shp(g,n.x,n.y,33*s);g.fill()")
        s=sub(s,"g.beginPath();g.arc(n.x,n.y,32.4*s,0,7);g.stroke()","shp(g,n.x,n.y,32.4*s);g.stroke()")
        s=sub(s,"const api={dirty:true,","const api={dirty:true,frames(f,r){FR=f;RG=r;NO.forEach((n,i)=>S[i]=sprite(i));api.dirty=true},")
    open(O+f,'w').write(s)
s=rd('app.js')
s=sub(s,"if(top!==self){document.documentElement.hidden=true;throw Error('frame')}\n","")
i=s.index("const API=");j=s.index("const C={g:");s=s[:i]+"const KEY='rod-demo-in';\n"+s[j:]
i=s.index("// Посредник");j=s.index("const spark=(x,y,r,c)");s=s[:i]+"const api=(a,d)=>Fake.call(a,d);\n"+s[j:]
i=s.index("async function stale()");j=s.index("{let off=0;document",i);k=s.index("\n",j);s=s[:i]+"async function stale(){return false}"+s[k:]
s=sub(s,"if(await Door.boot())return;if(mem.get())return await enter();const s=await api('status');gate(!s.ready?'none':s.lock?'lock':'login')","return await enter()")
s=sub(s,"pickS=(()=>{try{const v=localStorage.getItem('rod-season');return SEA.some(x=>x[0]==v)?v:''}catch{return''}})()","pickS=Look.season()")
s=sub(s,"lit=()=>S3?.mood(Heaven.light(pl()))","lit=()=>{}")
s=sub(s,"localStorage.getItem('rod-lay')||'null'","localStorage.getItem('rod-dlay')||'null'");s=sub(s,"localStorage.setItem('rod-lay'","localStorage.setItem('rod-dlay'")
# линии: форма, рисунок, толщина
s=sub(s,"w=clamp(26/((p0.z+p3.z)/2),1,3.2);g.beginPath();g.moveTo(p0.x,p0.y);g.bezierCurveTo(p1.x,p1.y,p2.x,p2.y,p3.x,p3.y);g.strokeStyle=l.c;if(l.v)g.setLineDash([2,5]);","w=clamp(26/((p0.z+p3.z)/2),1,3.2)*LK.w;if(c&&LK.sh=='line'){p1.x=p0.x+(p3.x-p0.x)/3;p1.y=p0.y+(p3.y-p0.y)/3;p2.x=p0.x+(p3.x-p0.x)*2/3;p2.y=p0.y+(p3.y-p0.y)*2/3}g.beginPath();g.moveTo(p0.x,p0.y);if(c&&LK.sh=='step'){const y=p0.y+(p3.y-p0.y)*.46,r=Math.min(12,Math.abs(p3.x-p0.x)/2,Math.abs(p3.y-p0.y)*.3);g.arcTo(p0.x,y,p3.x,y,r);g.arcTo(p3.x,y,p3.x,p3.y,r);g.lineTo(p3.x,p3.y)}else g.bezierCurveTo(p1.x,p1.y,p2.x,p2.y,p3.x,p3.y);g.strokeStyle=l.c;if(l.v)g.setLineDash([2,5]);else if(c&&LK.ds!='solid')g.setLineDash(LK.ds=='dots'?[.1,w*2.9]:[w*4,w*3.4]);")
s=sub(s,"g.globalAlpha=al*.95;g.lineWidth=w;g.stroke();if(l.v)g.setLineDash([]);","g.globalAlpha=al*.95;g.lineWidth=c&&LK.ds=='dots'?w*1.7:w;g.stroke();g.setLineDash([]);")
s=sub(s,"if(c&&al>.5&&!calm){","if(c&&al>.5&&!calm&&LK.sp&&LK.sh!='step'){")
s=sub(s,"mq.length=0;const A=vg*(1-fs);","mq.length=0;const LK=Look.S(),A=vg*(1-fs);")
s=sub(s,"if(location.hostname=='localhost')window.__dbg","""Object.assign(Live,{S3,wake:()=>{moveT=performance.now()},shut,frames:(f,r)=>ND?.frames(f,r),season:k=>{S3?.season(k,nowS.f&&k=='winter');stage.dataset.season=k;moveT=performance.now()},lift:on=>{if(sel==null){spin=on||spin;goal.oy=on&&!wide?H*.2:VC.w==1e9?(wide?H*.02:H*.03):(wide?H*.05:H*.03);goal.ox=on&&wide?200:0;moveT=performance.now()}},
 paint(p,line){Object.assign(C,p.c);NO.forEach(n=>n.h=C[n.c]);const cnt={};UN.map((u,i)=>[u,i]).filter(x=>x[0].k.length).sort((a,b)=>FU.gen[b[0].p[0]]-FU.gen[a[0].p[0]]||FU.x[a[0].p[0]]-FU.x[b[0].p[0]]).forEach(([u,i])=>{const c=NO[u.k[0]].c,q=cnt[c]=(cnt[c]||0)+1;UC[i]=line(p,c,q)});LN.forEach(l=>{if(l.k!=null)l.c=UC[l.u]});NO.forEach((n,i)=>ND?.fresh(i));CN.forEach(n=>n.b.style.setProperty('--c',n.c=C[NO[n.m[0]].c]));document.querySelectorAll('#fam button').forEach((b,i)=>b.style.setProperty('--c',C[FA[i][1]]));for(const k in p.c)document.documentElement.style.setProperty('--'+k,p.c[k]);people();lower(LOW);if(sel!=null)pick(sel)},cam:{cur,goal},pick:id=>pick(ix.get(id)),home,vil:()=>$('vl').click(),spin:v=>spin=v});
if(location.hostname=='localhost')window.__dbg""")
# порядок: lower(LOW) должен уже существовать
s=sub(s,"Voice.start();\n","Voice.start();Look.init();\n")
s=sub(s,"$('low').innerHTML=`<section","$('low').innerHTML=INFO+`<section")
s=s+"\n"+open('src/info.js').read()
open(O+'app.js','w').write(s)
# сцена
sc=rd('scene.src.js')
sc=sub(sc,"for(const k of['lo','mi','hi','hl','ms','is'])U[k]=","for(const k of['lo','mi','hi','hl','ms','is','a1','a2'])U[k]=")
sc=sub(sc,"kk:{value:1}};","kk:{value:1},au:{value:0},nb:{value:0},st:{value:1}};")
sc=sub(sc,"wn:{value:D.season=='winter'?1:0}}","wn:WN}")
sc=sub(sc,"const bg=new Scene()","const WN={value:D.season=='winter'?1:0};const bg=new Scene()")
sc=sub(sc,"fragmentShader:`uniform vec2 res;uniform float az,hz,ppd,wn,kk;uniform vec3 lo,mi,hi,hl,ms;uniform sampler2D p,a,b,c;","""fragmentShader:`uniform vec2 res;uniform float az,hz,ppd,wn,kk,au,nb,st,t;uniform vec3 lo,mi,hi,hl,ms,a1,a2;uniform sampler2D p,a,b,c;
  float H(vec3 q){q=fract(q*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float N(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(H(i),H(i+vec3(1,0,0)),f.x),mix(H(i+vec3(0,1,0)),H(i+vec3(1,1,0)),f.x),f.y),mix(mix(H(i+vec3(0,0,1)),H(i+vec3(1,0,1)),f.x),mix(H(i+vec3(0,1,1)),H(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float B(vec3 q){return N(q)*.5+N(q*2.03+7.)*.27+N(q*4.1+3.)*.15+N(q*8.3+1.)*.08;}""")
sc=sub(sc,"col=1.-(1.-col)*(1.-clamp(dw,0.,.94));","""col=mix(vec3(dot(col,vec3(.3,.55,.15))),col,st);col=1.-(1.-col)*(1.-clamp(dw,0.,.94));
  float an=(az+sx)*.017453;vec2 cs=vec2(cos(an),sin(an));
  if(nb>.01){vec3 q=vec3(cs*2.6,ha*.042);float w=B(q+t*.004),n=B(q*1.5+vec3(w*1.9,w*1.2,-t*.006)),m=B(q*.9+vec3(5.,w,2.));float d=smoothstep(.42,.78,n)*smoothstep(0.,14.,ha),r=smoothstep(.5,.62,n)*(1.-smoothstep(.62,.74,n));vec3 cc=mix(a2,a1,smoothstep(.36,.62,m));col+=nb*(cc*d*.62+mix(a1,vec3(1.,.9,.95),.5)*r*d*.34);}
  if(au>.01){vec3 g=vec3(0.);for(int i=0;i<3;i++){float f=float(i),w=N(vec3(cs*(2.2+f*.9),t*.05+f*9.))-.5,b0=16.+f*8.+w*22.+4.*sin(an*3.+f*2.+t*.07),v=ha-b0,ry=.45+.55*N(vec3(cs*(46.+f*17.),t*.16+f*5.)),e=smoothstep(-1.6,1.2,v)*exp(-max(v,0.)/(9.+f*4.+7.*ry));g+=mix(a1,a2,clamp(v/24.,0.,1.))*e*ry*(1.05-f*.24)*(.55+.9*N(vec3(cs*3.2,t*.09+f*3.)));}col+=au*g*.62;}
  """)
sc=sub(sc,"{const K={winter:","let SN=null;const mkS=se=>{if(SN){sc.remove(SN);SN=null}const K={winter:")
sc=sub(sc,"}[D.season];if(K){","}[se];if(K){")
i=sc.index("const g=new BufferGeometry();",sc.index("let SN=null"));k=sc.index("sc.add(Object.assign(new Points(g",i);sc=sc[:k]+"sc.add(SN=Object.assign(new Points(g"+sc[k+len("sc.add(Object.assign(new Points(g"):]
print(sc[sc.index("let SN=null"):][:60]);e=sc.index("\n const v=V(0,0,0);");print(repr(sc[e-60:e]))
sc=sc[:e]+"\n mkS(D.season);"+sc[e:]
sc=sub(sc,"const land=makeLand(T,U,D.season,D.fest)","let land=makeLand(T,U,D.season,D.fest)")
sc=sub(sc,"mood(o){","season(k,f){WN.value=k=='winter'?1:0;sc.remove(land);land.traverse?.(x=>x.geometry?.dispose());land=makeLand(T,U,k,f);sc.add(land);mkS(k)},\n  mood(o){for(const k of['a1','a2'])if(o[k])U[k].value.set(...o[k]);for(const k of['au','nb','st'])if(o[k]!=null)U[k].value=o[k];")
open('/home/claude/w/v3/dscene.js','w').write(sc);shutil.copy(R+'land.src.js','/home/claude/w/v3/land.js')
r=subprocess.run('npx esbuild dscene.js --bundle --minify --format=iife --outfile='+O+'scene.js',shell=True,cwd='/home/claude/w/v3',capture_output=True,text=True);print(r.stderr[-900:])
c=rd('style.css')+open('src/demo.css').read();open(O+'style.css','w').write(c)
h=rd('index.html')
h=re.sub(r'<link rel="preconnect"[^>]*>','',h);h=re.sub(r'<link rel="manifest"[^>]*>','',h);h=re.sub(r'\?v=\d+','',h);h=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>','',h)
h=sub(h,'<title>Наш род</title>','<title>Наш род: образец семейного древа</title><meta name="claude:search" content="Interactive sample of a private family tree app in Russian: an invented family of five generations shown as 3D constellations over an island village. Visitors open cards with portraits and stories, change the sky, line colours, frames, seasons and family name, try a family chat, chess and checkers, a recipe shelf, an album and a timeline. Portraits are AI-generated and all people are fictional.">')
h=sub(h,'<script src="sky.js" defer></script>','<script src="data.js" defer></script><script src="rules.js" defer></script><script src="fake.js" defer></script><script src="style.js" defer></script><script src="sky.js" defer></script>')
h=h.replace('<script src="ref.js" defer></script>','<script src="ref.js" defer></script>',1);k=h.rindex('<script src="rules.js" defer></script>');h=h[:k]+h[k+len('<script src="rules.js" defer></script>'):]
h=sub(h,'<div id="low"></div>','<button id="sty" hidden aria-label="Оформление" aria-expanded="false"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4.500c-5.800 0-10 4-10 9.200 0 5.400 4.200 9.800 9.300 9.800 2 0 2.700-1.300 2.100-2.900-.6-1.700.3-3.100 2.200-3.100h2.600c2.300 0 3.800-1.600 3.800-4 0-5.100-4.300-9-10-9z"/><circle cx="9.200" cy="13.500" r="1.300"/><circle cx="12.300" cy="9.300" r="1.300"/><circle cx="17.300" cy="9.500" r="1.300"/></svg></button><div id="low"></div>')
open(O+'index.html','w').write(h)
for f in['style.js','fake.js']:shutil.copy('src/'+f,O+f)
for f in['land1.webp','land2.webp','land3.webp','pano.webp','sky-tall.webp','sky-wide.webp','icon.svg','icon-180.png']:shutil.copy(R+f,O+f)
for f in os.listdir(R+'fonts'):shutil.copy(R+'fonts/'+f,O+'fonts/'+f)
print(re.findall(r'https?://[\w./-]+',h)[:9])

import base64,glob
T={'img/'+os.path.basename(f):'data:image/jpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode() for f in sorted(glob.glob('/home/claude/demo/out/img/*-t.jpg')+glob.glob('/home/claude/demo/th/*-t.jpg'))}
os.makedirs('/home/claude/demo/th',exist_ok=True)
for f in glob.glob('/home/claude/demo/out/img/*-t.jpg'):shutil.move(f,'/home/claude/demo/th/'+os.path.basename(f))
import json
open(O+'thumbs.js','w').write('// маленькие портреты одним файлом: древо появляется сразу\nObject.assign(DEMO.urls,'+json.dumps(T,indent=0)+');\n')
h=open(O+'index.html').read();h=sub(h,'<script src="data.js" defer></script>','<script src="data.js" defer></script><script src="thumbs.js" defer></script>');open(O+'index.html','w').write(h)
