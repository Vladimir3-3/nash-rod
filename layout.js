'use strict';
// Объёмная раскладка по родству: поколение задаёт высоту, супруги стоят рядом, дети под серединой своей пары.
function kinFlat(P,mates,deep,seed,opt){const n=P.length,U=[],key=new Map(),adj=P.map(()=>[]),add=(a,b,d)=>{adj[a].push([b,d]);adj[b].push([a,-d])};
 const uni=a=>{const s=[...a].sort((x,y)=>x-y),k=s.join();if(!key.has(k)){key.set(k,U.length);U.push({p:s,k:[]})}return U[key.get(k)]};
 mates.forEach(m=>uni(m));P.forEach((x,i)=>{if(x.pa.length)uni(x.pa).k.push(i)});
 // братья и сёстры по старшинству, старшие слева: сначала то, что сказали родные (so), потом год рождения; если старшинство неизвестно, порядок свободный
 const yr=i=>+(/\d{4}/.exec(P[i].yr||'')||[])[0]||0,old=(a,b)=>{for(const[g,r]of P[a].so||[])for(const[h,q]of P[b].so||[])if(g==h)return r-q;return yr(a)&&yr(b)?yr(a)-yr(b):0},OD=[];for(let a=0;a<n;a++)for(let b=0;b<n;b++){const w=P[a].pa.filter(p=>P[b].pa.includes(p)).length;if(a!=b&&w&&old(a,b)<0)OD.push([a,b,w>1||P[a].pa.length<2?300:.5])}
 U.forEach(u=>{if(u.p[1]!=null)add(u.p[0],u.p[1],0);u.k.forEach(c=>u.p.forEach(p=>add(c,p,1)))});
 const G=Array(n).fill(null),grp=[];for(let s=0;s<n;s++){if(G[s]!=null)continue;const c=[s];G[s]=s?Math.max(0,Math.round((P[s].y||0)/1.3)):0;for(const a of c)for(const[b,d]of adj[a])if(G[b]==null){G[b]=G[a]+d;c.push(b)}grp.push(c)}
 const lo=Math.min(...G),g=G.map(v=>v-lo),NL=Math.max(...g)+1,len=i=>Math.max(3,(P[i].n||'').length),gap=(a,b,m)=>Math.max(m?1.5:1.25,(len(a)+len(b))*.056+.3);
 // цепочки супругов на одном этаже
 const mt=P.map(()=>[]);U.forEach(u=>{if(u.p[1]!=null&&g[u.p[0]]==g[u.p[1]]){mt[u.p[0]].push(u.p[1]);mt[u.p[1]].push(u.p[0])}});
 const comp=Array(n),CH=[];for(let s=0;s<n;s++){if(comp[s])continue;const c=[],q=[s],seen=new Set([s]);for(const a of q){c.push(a);for(const b of mt[a])if(!seen.has(b)){seen.add(b);q.push(b)}}
  let m;const end=c.filter(i=>mt[i].length<2);if(c.length<3||c.every(i=>mt[i].length<3)){m=[];let a=end.length?end[0]:c[0],pr=-1;while(a!=null){m.push(a);const nx=mt[a].find(b=>b!=pr&&!m.includes(b));pr=a;a=nx}}else{// несколько браков: длиннейшая цепочка супругов подряд, остальные рядом со своей половиной
   const kc=(x,y)=>U[key.get([x,y].sort((d,e)=>d-e).join())].k.length,far=a=>{const pv=new Map([[a,null]]),q=[a];for(const x of q)for(const y of [...mt[x]].sort((d,e)=>kc(x,d)-kc(x,e)))if(!pv.has(y)){pv.set(y,x);q.push(y)}const r=[];for(let x=q[q.length-1];x!=null;x=pv.get(x))r.push(x);return r};m=far(far(c[0])[0]);c.forEach(i=>{if(m.includes(i))return;const h=mt[i].find(x=>m.includes(x)),k=m.indexOf(h);h==null?m.push(i):m.splice(k<m.length/2?k:k+1,0,i)})}
  const o={m,g:g[s]};m.forEach(i=>comp[i]=o);CH.push(o)}
 const offs=c=>{let x=0;c.o=[0];for(let i=1;i<c.m.length;i++){x+=gap(c.m[i-1],c.m[i],1);c.o.push(x)}c.w=x};CH.forEach(offs);
 // соседние пары и одиночки стоят чуть выше и чуть ниже: ряды плотнее, линии короче
 const ZG=.64,GP=.55,X=Array(n).fill(0),mid=u=>u.p[1]!=null?(X[u.p[0]]+X[u.p[1]])/2:X[u.p[0]],par=P.map(()=>null),kid=P.map(()=>[]);U.forEach(u=>{u.k.forEach(k=>par[k]=u);if(u.k.length)u.p.forEach(p=>kid[p].push(u))});
 // этаж: желаемые места с учётом порядка и минимальных промежутков
 const place=(L,want)=>{const B=[];let s=0;L.forEach((c,i)=>{if(i){const p=L[i-1],un=par[p.m[p.m.length-1]]&&par[p.m[p.m.length-1]]==par[c.m[0]];s+=p.w+Math.max(.8,gap(p.m[p.m.length-1],c.m[0],0)*ZG)+(un?0:GP)}c.s=s;const[v,w]=want(c);let b={v:v-s,w,c:[c]};while(B.length&&B[B.length-1].v>b.v){const q=B.pop();b={v:(q.v*q.w+b.v*b.w)/(q.w+b.w),w:q.w+b.w,c:[...q.c,...b.c]}}B.push(b)});B.forEach(b=>b.c.forEach(c=>c.m.forEach((i,k)=>X[i]=b.v+c.s+c.o[k])))};
 const up=c=>{let s=0,w=0;c.m.forEach((i,k)=>{const u=par[i];if(u){s+=mid(u)-c.o[k];w++}});return[s,w]},dn=c=>{let s=0,w=0;new Set(c.m.flatMap(i=>kid[i])).forEach(u=>{const a=u.k.reduce((q,k)=>q+X[k],0)/u.k.length,o=u.p.reduce((q,p)=>q+c.o[c.m.indexOf(p)],0)/u.p.length;s+=(a-o)*1.4;w+=1.4});return[s,w]};
 const solve=(O,T)=>{for(let t=0;t<T;t++){const f=l=>place(O[l],c=>{const[a,b]=up(c),[d,e]=dn(c),w=b+e;return w?[(a+d)/w,w]:[X[c.m[0]],.05]});for(let l=0;l<NL;l++)f(l);for(let l=NL-1;l>=0;l--)f(l)}};
 const LQ=opt?.lq??.3,cost=()=>{let s=0,E=[];OD.forEach(([a,b,w])=>{if(X[a]>X[b])s+=w});U.forEach(u=>{if(!u.k.length)return;const m=mid(u),xs=u.k.map(k=>X[k]);xs.forEach(x=>{const d=Math.max(0,Math.abs(x-m)-.62*(u.k.length-1));s+=d*.8+(d>3?(d-3)*.7+(d-3)*(d-3)*LQ:0)});E.push([g[u.k[0]],m,Math.min(m,...xs),Math.max(m,...xs),xs])});
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(a[0]!=b[0])continue;for(const x of a[4])for(const y of b[4])if((x-y)*(a[1]-b[1])<0)s+=5;const o=Math.min(a[3],b[3])-Math.max(a[2],b[2]);if(o>0)s+=1.2+o*.5}return s+(Math.max(...X)-Math.min(...X))*.12};
 // начальный порядок: обход семьи от корня; отец и его род слева, мать справа
 let O=Array.from({length:NL},()=>[]);const done=new Set(),visit=c=>{if(done.has(c))return;done.add(c);const h=c.m.length/2;c.m.forEach((i,k)=>{if(k<h&&par[i])visit(comp[par[i].p[0]])});O[c.g].push(c);new Set(c.m.flatMap(i=>kid[i])).forEach(u=>u.k.forEach(k=>visit(comp[k])));c.m.forEach((i,k)=>{if(k>=h&&par[i])visit(comp[par[i].p[0]])})};CH.forEach(visit);
 const known=seed&&seed.some(v=>v!=null);if(known){// готовая расстановка: сохраняем её порядок, новых людей ставим рядом с роднёй
  const V=seed.slice();for(let t=0;t<9&&V.some(v=>v==null);t++)for(let i=0;i<n;i++)if(V[i]==null){const q=adj[i].map(a=>V[a[0]]).filter(v=>v!=null);if(q.length)V[i]=q.reduce((a,b)=>a+b,0)/q.length+.01*(i%7)}V.forEach((v,i)=>{if(v==null)V[i]=1e6+i});CH.forEach(c=>{if(c.m.length>1){let z=0;c.m.forEach((i,k)=>z+=(k-(c.m.length-1)/2)*V[i]);if(z<0){c.m.reverse();offs(c)}}c.v=c.m.reduce((a,i)=>a+V[i],0)/c.m.length});O.forEach(l=>l.sort((a,b)=>a.v-b.v))}
 const init=o=>{o.forEach(L=>{let x=0;L.forEach(c=>{c.m.forEach((i,k)=>X[i]=x+c.o[k]);x+=c.w+1.6})})};init(O);solve(O,14);
 const bary=(o,dir)=>{for(let q=0;q<3;q++){const ls=[...Array(NL).keys()];if(dir)ls.reverse();ls.forEach(l=>{const v=new Map(o[l].map(c=>{const[a,b]=up(c),[d,e]=dn(c),w=b+e;return[c,w?(a+d)/w+c.w/2:X[c.m[0]]+c.w/2]}));o[l].sort((a,b)=>v.get(a)-v.get(b));place(o[l],c=>[v.get(c)-c.w/2,1])})}};
 const snap=()=>({O:O.map(l=>l.slice()),m:CH.map(c=>c.m.slice())}),back=s=>{O=s.O.map(l=>l.slice());CH.forEach((c,i)=>{c.m=s.m[i].slice();offs(c)})};
 let best=cost(),bs=snap(),bx=X.slice(),sd=11+(deep>1?deep*7919:0)+(opt?.sd||0)*104729;const rn=()=>(sd=sd*16807%2147483647)/2147483647;let TT=0,GB=null;const take=()=>{const c=cost();if(c<best-1e-6||TT&&rn()<Math.exp((best-c)/TT)){best=c;bs=snap();bx=X.slice();if(!GB||c<GB.c-1e-6){GB={c,s:bs,x:bx};return 1}return TT?2:1}return 0},undo=()=>{back(bs);bx.forEach((v,i)=>X[i]=v)};
 if(!known)for(const d of[0,1]){bary(O,d);solve(O,10);take()||undo()}
 if(!known&&deep&&rn()<.5){// половина попыток начинается с зеркала
  O.forEach(L=>{L.reverse();L.forEach(c=>{c.m.reverse();offs(c)})});init(O);solve(O,14);best=cost();bs=snap();bx=X.slice()}
 // связи цепочек: целую ветвь можно перенести или отразить одним ходом
 const LK=[];U.forEach(u=>u.k.forEach(k=>{const a=comp[u.p[0]],b=comp[k];if(a!=b&&!LK.some(e=>e[0]==a&&e[1]==b))LK.push([a,b])}));
 const branch=()=>{let e=LK[Math.floor(rn()*LK.length)],tx=null,sw=rn()<.5;if(!e)return 0;
  // младший оказался левее старшего: переносим его ветвь на нужную сторону
  if(rn()<.5){const bad=OD.filter(([p,q])=>X[p]>X[q]);if(bad.length){const[p,q]=bad[Math.floor(rn()*bad.length)],z=rn()<.5,m=z?p:q,o=z?q:p,f=LK.find(l=>l[1]==comp[m]&&l[0].m.includes(P[m].pa[0]));if(f){e=f;sw=true;tx=X[o]+(z?-.3:.3)}}}
  const[a,b]=sw?e:[e[1],e[0]],S=new Set([b]);for(const c of S)for(const f of LK){if(f==e)continue;if(f[0]==c)S.add(f[1]);if(f[1]==c)S.add(f[0])}if(S.has(a)||S.size<2)return 0;const fl=rn()<.4,x0=tx??[-1e9,1e9,X[a.m[0]],X[a.m[0]]+(rn()-.5)*16][Math.floor(rn()*4)];if(fl)S.forEach(c=>{c.m.reverse();offs(c)});for(let l=0;l<NL;l++){const R=O[l].filter(c=>!S.has(c)),B=O[l].filter(c=>S.has(c));if(fl)B.reverse();const k=R.filter(c=>X[c.m[0]]+c.w/2<x0).length;R.splice(k,0,...B);O[l]=R}{let q=0;O.forEach(L=>{q=0;L.forEach(c=>{c.m.forEach((i,k)=>X[i]=q+c.o[k]);q+=c.w+1.6})})}solve(O,8);return 1};
 const T0=opt?.T||0;let idle=0;const TM=opt?.tm||(known?260:deep?2600:900),TI=opt?.ti||(known?90:deep?700:190);for(let t=0;t<TM&&idle<TI;t++){if(T0)TT=T0*Math.pow(.01,t/TM);if(deep&&rn()<.4){if(branch()){{const k=take();if(k==1)idle=0;else{if(!k)undo();idle++}}}continue}const l=Math.floor(rn()*NL),L=O[l],r=rn();if(r<.34){const c=L[Math.floor(rn()*L.length)];if(c.m.length<2){continue}c.m.reverse();offs(c)}else if(L.length>1){const a=Math.floor(rn()*L.length),c=L.splice(a,1)[0],st=r<.7?a+(rn()<.5?-1:1):Math.floor(rn()*(L.length+1));L.splice(Math.max(0,Math.min(L.length,st)),0,c)}else continue;
  if(rn()<.45)bary(O,rn()<.5);solve(O,4);{const k=take();if(k==1)idle=0;else{if(!k)undo();idle++}}}
 TT=0;if(T0&&GB){best=GB.c;bs=GB.s;bx=GB.x;undo()}solve(O,30);take()||undo();
 // спокойное дерево: ряды поколений на равном шаге, у каждой семьи своя полка для линии
 const E=U.map((u,i)=>({u,i,x:mid(u)})).filter(e=>e.u.k.length).map(e=>{const xs=e.u.k.map(k=>X[k]);return{...e,xs,g:g[e.u.k[0]],a:Math.min(e.x,...xs),b:Math.max(e.x,...xs)}}),bus=U.map(()=>0),hitc=(p,q)=>{let c=0;if(q.x>p.a+.01&&q.x<p.b-.01)c++;p.xs.forEach(x=>{if(x>q.a+.01&&x<q.b-.01)c++});return c};
 for(let l=0;l<NL;l++){let L=E.filter(e=>e.g==l).sort((p,q)=>p.a-q.a),c=[],m=-1e9;const fin=()=>{if(!c.length)return;// порядок полок с наименьшим числом пересечений
   let ch=1;while(ch){ch=0;for(let i=0;i+1<c.length;i++)if(hitc(c[i+1],c[i])<hitc(c[i],c[i+1])){[c[i],c[i+1]]=[c[i+1],c[i]];ch=1;if(++fin.n>400)ch=0}}
   const tr=[];c.forEach(e=>{let t=0;c.forEach(o=>{if(o.t!=null&&o!=e&&o.a<e.b+.2&&e.a<o.b+.2&&c.indexOf(o)<c.indexOf(e))t=Math.max(t,o.t+1)});e.t=t;tr.push(t)});const n=Math.max(...tr);c.forEach(e=>bus[e.i]=e.t-n/2)};fin.n=0;
  L.forEach(e=>{if(e.a>m+.2){fin();c=[]}c.push(e);m=Math.max(m,e.b)});fin()}
 const lf=Array(n).fill(0);O.forEach(L=>L.forEach((c,k)=>c.m.forEach(i=>lf[i]=L.length>1?(k%2?-1:1):0)));
 return{x:X.slice(),gen:g,lf,uni:U,bus,cost:best,bad:OD.filter(([a,b])=>X[a]>X[b])}}
function kinLayout(P,mates){const n=P.length,U=[],key=new Map(),adj=P.map(()=>[]),add=(a,b,d)=>{adj[a].push([b,d]);adj[b].push([a,-d])};
 const uni=a=>{const s=[...a].sort((x,y)=>x-y),k=s.join();if(!key.has(k)){key.set(k,U.length);U.push({p:s,k:[]})}return U[key.get(k)]};
 mates.forEach(m=>uni(m));P.forEach((x,i)=>{if(x.pa.length)uni(x.pa).k.push(i)});
 U.forEach(u=>{if(u.p[1]!=null)add(u.p[0],u.p[1],0);u.k.forEach(c=>u.p.forEach(p=>add(c,p,1)))});
 // поколения
 const G=Array(n).fill(null);for(let s=0;s<n;s++){if(G[s]!=null)continue;G[s]=s?Math.max(0,Math.round(P[s].y/1.3)):0;const q=[s];while(q.length){const a=q.shift();for(const[b,d]of adj[a])if(G[b]==null){G[b]=G[a]+d;q.push(b)}}}
 const lo=Math.min(...G),R0=[0,.8,1.9,2.9,3.6,4.1,4.5,4.8,5],X0=P.map((x,i)=>{const g=G[i]-lo,r=i?R0[Math.min(8,g)]:0,t=x.th*Math.PI/180;return[r*Math.sin(t)+.01*Math.sin(i*7.3),r*Math.cos(t)+.01*Math.cos(i*5.1)]});
 const lev=new Map();G.forEach((g,i)=>lev.has(g)?lev.get(g).push(i):lev.set(g,[i]));const pair=new Set(U.filter(u=>u.p[1]!=null).map(u=>u.p.join()));
 const cl=new Map();P.forEach((p,i)=>{if(p.c&&p.c!='w')cl.has(p.c)?cl.get(p.c).push(i):cl.set(p.c,[i])});const CL=[...cl.values()],sib=(a,b)=>P[a].pa.length&&P[a].pa.join()==P[b].pa.join(),same=(a,b)=>P[a].c==P[b].c||P[a].c=='w'&&sib(a,b),DD=P.map((_,a)=>P.map((_,b)=>pair.has((a<b?[a,b]:[b,a]).join())?1.12:same(a,b)?1.38:2.3));
 const TX=CL.map(m=>{if(m.length<6)return null;const q=new Map(m.map((i,k)=>[i,k])),L=kinFlat(m.map(i=>({...P[i],pa:P[i].pa.every(p=>q.has(p))?P[i].pa.map(p=>q.get(p)):P[i].pa.filter(p=>q.has(p)).map(p=>q.get(p))})),mates.filter(p=>p.every(i=>q.has(i))).map(p=>p.map(i=>q.get(i)))),c=L.x.reduce((a,b)=>a+b,0)/m.length;return{x:L.x.map(v=>(v-c)*.9),s:0}});
 // несколько попыток с разным начальным порядком ветвей; берём ту, где пары ближе всего, а дети под родителями
 let best=null;const sh=k=>{let q=k*7919+1;return()=>(q=q*16807%2147483647)/2147483647},yg=i=>G[i]-lo;
 for(let tr=0;tr<4;tr++){const rn=sh(tr+1),X=X0.map(p=>p.slice());if(tr){const br=new Map(),root=i=>{const r=P[i].pa[0];return r==null?i:root(r)};X.forEach((p,i)=>{if(!i)return;const r=root(i);if(!br.has(r))br.set(r,(rn()-.5)*(tr>3?5:2.2));const t=br.get(r),c=Math.cos(t),n=Math.sin(t);[p[0],p[1]]=[p[0]*c-p[1]*n+(rn()-.5)*.6,p[0]*n+p[1]*c+(rn()-.5)*.6]})}
 mates.forEach(([a,b])=>{const[f,o]=P[b].pa.length?[b,a]:[a,b];if(!P[o].pa.length&&o){const z=Math.hypot(...X[f])||1;X[o]=[X[f][0]*(1+.5/z)+.3*(rn()-.5),X[f][1]*(1+.5/z)+.3*(rn()-.5)]}});
 const I=X.map(p=>[...p]);
 const N=420;for(let s=0;s<N;s++){const h=1-s/N,rp=Math.min(1,.25+1.5*s/N),F=X.map(()=>[0,0]),W=X.map(()=>0),push=(i,x,z,w)=>{F[i][0]+=x*w;F[i][1]+=z*w;W[i]+=w};
  for(const u of U){const[a,b]=u.p,two=b!=null,m=two?[(X[a][0]+X[b][0])/2,(X[a][1]+X[b][1])/2]:X[a];
   if(two){const dx=X[b][0]-X[a][0],dz=X[b][1]-X[a][1],d=Math.hypot(dx,dz)||.01,e=(d-1.3)/d/2,cw=1.3+2.2*(1-h);push(a,dx*e,dz*e,cw);push(b,-dx*e,-dz*e,cw)}
   if(u.k.length){const c=[0,0];u.k.forEach(k=>{c[0]+=X[k][0]/u.k.length;c[1]+=X[k][1]/u.k.length});const ex=c[0]-m[0],ez=c[1]-m[1];u.p.forEach(p=>push(p,ex*.5,ez*.5,.9));u.k.forEach(k=>{push(k,-ex*.5,-ez*.5,.9);push(k,(m[0]-X[k][0])*.35,(m[1]-X[k][1])*.35,.5)})}}
  X.forEach((p,i)=>push(i,I[i][0]-p[0],I[i][1]-p[1],.02+.05*h));
  X.forEach((p,i)=>{if(W[i]){p[0]+=F[i][0]/W[i]*.55;p[1]+=F[i][1]/W[i]*.55}});
  for(const l of lev.values())for(let k=0;k<2;k++)for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j],D=DD[a][b]*rp;let dx=X[b][0]-X[a][0],dz=X[b][1]-X[a][1],d=Math.hypot(dx,dz);if(d<D){if(d<.001){dx=.01;dz=.007;d=.0122}const e=(D-d)/d/2;X[a][0]-=dx*e;X[a][1]-=dz*e;X[b][0]+=dx*e;X[b][1]+=dz*e}}
  if(CL.length>1){const Q=CL.map(m=>{let x=0,z=0;m.forEach(i=>{x+=X[i][0]/m.length;z+=X[i][1]/m.length});const t=TX[CL.indexOf(m)];return[x,z,t?Math.max(...t.x.map(Math.abs))*.8+.6:.62*Math.sqrt(m.length)+.9]});for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const a=Q[i],b=Q[j];let dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)||.01;const D=(a[2]+b[2])*rp;if(d<D){const e=(D-d)/d*.12;CL[i].forEach(k=>{X[k][0]-=dx*e;X[k][1]-=dz*e});CL[j].forEach(k=>{X[k][0]+=dx*e;X[k][1]+=dz*e})}}}
  // созвездие рода разворачивается плоскостью наружу; порядок веток взят из ровной схемы, чтобы линии не путались
  if(s>N*.2){const v=Math.min(1,(s/N-.2)*2);let ox=0,oz=0;X.forEach(p=>{ox+=p[0]/n;oz+=p[1]/n});CL.forEach((m,ci)=>{const T=TX[ci];if(!T)return;let x=0,z=0;m.forEach(i=>{x+=X[i][0]/m.length;z+=X[i][1]/m.length});const d=Math.hypot(x-ox,z-oz)||1,rx=(x-ox)/d,rz=(z-oz)/d;
   if(!T.s||s%60==0&&s<N*.5){let c=0;m.forEach((i,k)=>c+=((X[i][0]-x)*rz-(X[i][1]-z)*rx)*T.x[k]);T.s=c<0?-1:1}
   m.forEach((i,k)=>{const a=X[i][0]-x,b=X[i][1]-z,r=a*rx+b*rz,t=a*rz-b*rx,e=r*.12*v,q=(t-T.x[k]*T.s)*.3*v;X[i][0]-=rx*e+rz*q;X[i][1]-=rz*e-rx*q})})}
  // чужой человек не стоит на линии пары
  for(const u of U)if(u.p[1]!=null){const[a,b]=u.p;for(const c of lev.get(G[a])){if(c==a||c==b)continue;const mx=(X[a][0]+X[b][0])/2,mz=(X[a][1]+X[b][1])/2;let dx=X[c][0]-mx,dz=X[c][1]-mz,d=Math.hypot(dx,dz)||.01;const q=1.05*rp;if(d<q){X[c][0]+=dx/d*(q-d)*.6;X[c][1]+=dz/d*(q-d)*.6}}}
  if(P.length){const o=X[0].slice();if(s%20==0)X.forEach(p=>{p[0]-=o[0];p[1]-=o[1]})}}
 let co=0;for(const u of U){const[a,b]=u.p,two=b!=null,m=two?[(X[a][0]+X[b][0])/2,(X[a][1]+X[b][1])/2]:X[a];if(two){const d=Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1]);co+=6*Math.max(0,d-1.45)**2}u.k.forEach(k=>{co+=Math.max(0,Math.hypot(X[k][0]-m[0],X[k][1]-m[1])-.7*Math.sqrt(u.k.length))**2})}
 co+=.02*Math.max(...X.map(p=>Math.hypot(...p)))**2;if(!best||co<best.co)best={co,X,tr};if(co<4.5)break}
 const X=best.X;
 const Y=G.map(g=>(g-lo)*1.38+(g-lo?.04:0));
 return{pos:X.map((p,i)=>[p[0],Y[i],p[1]]),gen:G.map(g=>g-lo),uni:U}}
if(typeof module!='undefined')module.exports=kinLayout,module.exports.flat=kinFlat;
