'use strict';
// Раскладка по родству: поколения стоят ровными рядами, порядок в ряду подобран так, чтобы линии меньше пересекались,
// супруги рядом, дети под своей парой.
function kinLayout(P,mates){const n=P.length,U=[],key=new Map(),adj=P.map(()=>[]),add=(a,b,d)=>{adj[a].push([b,d]);adj[b].push([a,-d])};
 const uni=a=>{const s=[...a].sort((x,y)=>x-y),k=s.join();if(!key.has(k)){key.set(k,U.length);U.push({p:s,k:[]})}return U[key.get(k)]};
 mates.forEach(m=>uni(m));P.forEach((x,i)=>{if(x.pa.length)uni(x.pa).k.push(i)});
 U.forEach(u=>{if(u.p[1]!=null)add(u.p[0],u.p[1],0);u.k.forEach(c=>u.p.forEach(p=>add(c,p,1)))});
 const G=Array(n).fill(null),grp=[];for(let s=0;s<n;s++){if(G[s]!=null)continue;const c=[s];G[s]=s?Math.max(0,Math.round((P[s].y||0)/1.3)):0;for(const a of c)for(const[b,d]of adj[a])if(G[b]==null){G[b]=G[a]+d;c.push(b)}grp.push(c)}
 const lo=Math.min(...G),g=G.map(v=>v-lo),NL=Math.max(...g)+1,len=i=>Math.max(3,(P[i].n||'').length),gap=(a,b,m)=>Math.max(m?1.5:1.25,(len(a)+len(b))*.056+.3);
 // цепочки супругов на одном этаже
 const mt=P.map(()=>[]);U.forEach(u=>{if(u.p[1]!=null&&g[u.p[0]]==g[u.p[1]]){mt[u.p[0]].push(u.p[1]);mt[u.p[1]].push(u.p[0])}});
 const comp=Array(n),CH=[];for(let s=0;s<n;s++){if(comp[s])continue;const c=[],q=[s],seen=new Set([s]);for(const a of q){c.push(a);for(const b of mt[a])if(!seen.has(b)){seen.add(b);q.push(b)}}
  let m;const end=c.filter(i=>mt[i].length<2);if(c.length<3||c.every(i=>mt[i].length<3)){m=[];let a=end.length?end[0]:c[0],pr=-1;while(a!=null){m.push(a);const nx=mt[a].find(b=>b!=pr&&!m.includes(b));pr=a;a=nx}}else{const h=c.reduce((x,y)=>mt[y].length>mt[x].length?y:x),o=c.filter(i=>i!=h),k=o.length>>1;m=[...o.slice(0,k),h,...o.slice(k)]}
  const o={m,g:g[s]};m.forEach(i=>comp[i]=o);CH.push(o)}
 const offs=c=>{let x=0;c.o=[0];for(let i=1;i<c.m.length;i++){x+=gap(c.m[i-1],c.m[i],1);c.o.push(x)}c.w=x};CH.forEach(offs);
 const X=Array(n).fill(0),mid=u=>u.p[1]!=null?(X[u.p[0]]+X[u.p[1]])/2:X[u.p[0]],par=P.map(()=>null),kid=P.map(()=>[]);U.forEach(u=>{u.k.forEach(k=>par[k]=u);if(u.k.length)u.p.forEach(p=>kid[p].push(u))});
 // этаж: желаемые места с учётом порядка и минимальных промежутков
 const place=(L,want)=>{const B=[];let s=0;L.forEach((c,i)=>{if(i){const p=L[i-1],un=par[p.m[p.m.length-1]]&&par[p.m[p.m.length-1]]==par[c.m[0]];s+=p.w+gap(p.m[p.m.length-1],c.m[0],0)+(un?0:.75)}c.s=s;const[v,w]=want(c);let b={v:v-s,w,c:[c]};while(B.length&&B[B.length-1].v>b.v){const q=B.pop();b={v:(q.v*q.w+b.v*b.w)/(q.w+b.w),w:q.w+b.w,c:[...q.c,...b.c]}}B.push(b)});B.forEach(b=>b.c.forEach(c=>c.m.forEach((i,k)=>X[i]=b.v+c.s+c.o[k])))};
 const up=c=>{let s=0,w=0;c.m.forEach((i,k)=>{const u=par[i];if(u){s+=mid(u)-c.o[k];w++}});return[s,w]},dn=c=>{let s=0,w=0;new Set(c.m.flatMap(i=>kid[i])).forEach(u=>{const a=u.k.reduce((q,k)=>q+X[k],0)/u.k.length,o=u.p.reduce((q,p)=>q+c.o[c.m.indexOf(p)],0)/u.p.length;s+=(a-o)*1.4;w+=1.4});return[s,w]};
 const solve=(O,T)=>{for(let t=0;t<T;t++){const f=l=>place(O[l],c=>{const[a,b]=up(c),[d,e]=dn(c),w=b+e;return w?[(a+d)/w,w]:[X[c.m[0]],.05]});for(let l=0;l<NL;l++)f(l);for(let l=NL-1;l>=0;l--)f(l)}};
 const cost=()=>{let s=0,E=[];U.forEach(u=>{if(!u.k.length)return;const m=mid(u),xs=u.k.map(k=>X[k]);xs.forEach(x=>s+=Math.min(9,Math.max(0,Math.abs(x-m)-.62*(u.k.length-1)))*.8);E.push([g[u.k[0]],m,Math.min(m,...xs),Math.max(m,...xs),xs])});
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(a[0]!=b[0])continue;for(const x of a[4])for(const y of b[4])if((x-y)*(a[1]-b[1])<0)s+=5;const o=Math.min(a[3],b[3])-Math.max(a[2],b[2]);if(o>0)s+=1.2+o*.5}return s+(Math.max(...X)-Math.min(...X))*.12};
 // начальный порядок: обход семьи от корня; отец и его род слева, мать справа
 let O=Array.from({length:NL},()=>[]);const done=new Set(),visit=c=>{if(done.has(c))return;done.add(c);const h=c.m.length/2;c.m.forEach((i,k)=>{if(k<h&&par[i])visit(comp[par[i].p[0]])});O[c.g].push(c);new Set(c.m.flatMap(i=>kid[i])).forEach(u=>u.k.forEach(k=>visit(comp[k])));c.m.forEach((i,k)=>{if(k>=h&&par[i])visit(comp[par[i].p[0]])})};CH.forEach(visit);
 const init=o=>{o.forEach(L=>{let x=0;L.forEach(c=>{c.m.forEach((i,k)=>X[i]=x+c.o[k]);x+=c.w+1.6})})};init(O);solve(O,14);
 const bary=(o,dir)=>{for(let q=0;q<3;q++){const ls=[...Array(NL).keys()];if(dir)ls.reverse();ls.forEach(l=>{const v=new Map(o[l].map(c=>{const[a,b]=up(c),[d,e]=dn(c),w=b+e;return[c,w?(a+d)/w+c.w/2:X[c.m[0]]+c.w/2]}));o[l].sort((a,b)=>v.get(a)-v.get(b));place(o[l],c=>[v.get(c)-c.w/2,1])})}};
 const snap=()=>({O:O.map(l=>l.slice()),m:CH.map(c=>c.m.slice())}),back=s=>{O=s.O.map(l=>l.slice());CH.forEach((c,i)=>{c.m=s.m[i].slice();offs(c)})};
 let best=cost(),bs=snap(),bx=X.slice(),sd=11;const rn=()=>(sd=sd*16807%2147483647)/2147483647;const take=()=>{const c=cost();if(c<best-1e-6){best=c;bs=snap();bx=X.slice();return 1}return 0},undo=()=>{back(bs);bx.forEach((v,i)=>X[i]=v)};
 for(const d of[0,1]){bary(O,d);solve(O,10);take()||undo()}
 let idle=0;for(let t=0;t<900&&idle<190;t++){const l=Math.floor(rn()*NL),L=O[l],r=rn();if(r<.34){const c=L[Math.floor(rn()*L.length)];if(c.m.length<2){continue}c.m.reverse();offs(c)}else if(L.length>1){const a=Math.floor(rn()*L.length),c=L.splice(a,1)[0],st=r<.7?a+(rn()<.5?-1:1):Math.floor(rn()*(L.length+1));L.splice(Math.max(0,Math.min(L.length,st)),0,c)}else continue;
  if(rn()<.45)bary(O,rn()<.5);solve(O,4);if(take())idle=0;else{undo();idle++}}
 solve(O,30);take()||undo();
 // спокойное дерево: ряды поколений на равном шаге, у каждой семьи своя полка для линии
 const E=U.map((u,i)=>({u,i,x:mid(u)})).filter(e=>e.u.k.length).map(e=>{const xs=e.u.k.map(k=>X[k]);return{...e,xs,g:g[e.u.k[0]],a:Math.min(e.x,...xs),b:Math.max(e.x,...xs)}}),bus=U.map(()=>0),hitc=(p,q)=>{let c=0;if(q.x>p.a+.01&&q.x<p.b-.01)c++;p.xs.forEach(x=>{if(x>q.a+.01&&x<q.b-.01)c++});return c};
 for(let l=0;l<NL;l++){let L=E.filter(e=>e.g==l).sort((p,q)=>p.a-q.a),c=[],m=-1e9;const fin=()=>{if(!c.length)return;// порядок полок с наименьшим числом пересечений
   let ch=1;while(ch){ch=0;for(let i=0;i+1<c.length;i++)if(hitc(c[i+1],c[i])<hitc(c[i],c[i+1])){[c[i],c[i+1]]=[c[i+1],c[i]];ch=1;if(++fin.n>400)ch=0}}
   const tr=[];c.forEach(e=>{let t=0;c.forEach(o=>{if(o.t!=null&&o!=e&&o.a<e.b+.2&&e.a<o.b+.2&&c.indexOf(o)<c.indexOf(e))t=Math.max(t,o.t+1)});e.t=t;tr.push(t)});const n=Math.max(...tr);c.forEach(e=>bus[e.i]=e.t-n/2)};fin.n=0;
  L.forEach(e=>{if(e.a>m+.2){fin();c=[]}c.push(e);m=Math.max(m,e.b)});fin()}
 return{x:X.slice(),gen:g,uni:U,bus,cost:best}}
if(typeof module!='undefined')module.exports=kinLayout;
