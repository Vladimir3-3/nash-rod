'use strict';
// Объёмная раскладка по родству: поколение задаёт высоту, супруги стоят рядом, дети под серединой своей пары.
function kinLayout(P,mates){const n=P.length,U=[],key=new Map(),adj=P.map(()=>[]),add=(a,b,d)=>{adj[a].push([b,d]);adj[b].push([a,-d])};
 const uni=a=>{const s=[...a].sort((x,y)=>x-y),k=s.join();if(!key.has(k)){key.set(k,U.length);U.push({p:s,k:[]})}return U[key.get(k)]};
 mates.forEach(m=>uni(m));P.forEach((x,i)=>{if(x.pa.length)uni(x.pa).k.push(i)});
 U.forEach(u=>{if(u.p[1]!=null)add(u.p[0],u.p[1],0);u.k.forEach(c=>u.p.forEach(p=>add(c,p,1)))});
 // поколения
 const G=Array(n).fill(null);for(let s=0;s<n;s++){if(G[s]!=null)continue;G[s]=s?Math.max(0,Math.round(P[s].y/1.3)):0;const q=[s];while(q.length){const a=q.shift();for(const[b,d]of adj[a])if(G[b]==null){G[b]=G[a]+d;q.push(b)}}}
 const lo=Math.min(...G),R0=[0,.8,1.9,2.9,3.6,4.1,4.5,4.8,5],X0=P.map((x,i)=>{const g=G[i]-lo,r=i?R0[Math.min(8,g)]:0,t=x.th*Math.PI/180;return[r*Math.sin(t)+.01*Math.sin(i*7.3),r*Math.cos(t)+.01*Math.cos(i*5.1)]});
 const lev=new Map();G.forEach((g,i)=>lev.has(g)?lev.get(g).push(i):lev.set(g,[i]));const pair=new Set(U.filter(u=>u.p[1]!=null).map(u=>u.p.join()));
 const cl=new Map();P.forEach((p,i)=>{if(p.c&&p.c!='w')cl.has(p.c)?cl.get(p.c).push(i):cl.set(p.c,[i])});const CL=[...cl.values()],sib=(a,b)=>P[a].pa.length&&P[a].pa.join()==P[b].pa.join(),same=(a,b)=>P[a].c==P[b].c||P[a].c=='w'&&sib(a,b),DD=P.map((_,a)=>P.map((_,b)=>pair.has((a<b?[a,b]:[b,a]).join())?1.12:same(a,b)?1.38:2.3));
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
  if(CL.length>1){const Q=CL.map(m=>{let x=0,z=0;m.forEach(i=>{x+=X[i][0]/m.length;z+=X[i][1]/m.length});return[x,z,.62*Math.sqrt(m.length)+.9]});for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const a=Q[i],b=Q[j];let dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)||.01;const D=(a[2]+b[2])*rp;if(d<D){const e=(D-d)/d*.12;CL[i].forEach(k=>{X[k][0]-=dx*e;X[k][1]-=dz*e});CL[j].forEach(k=>{X[k][0]+=dx*e;X[k][1]+=dz*e})}}}
  // созвездие рода разворачивается плоскостью наружу, чтобы люди не стояли друг за другом
  if(s>N*.25){const q=.2*Math.min(1,(s/N-.25)*2.2);let ox=0,oz=0;X.forEach(p=>{ox+=p[0]/n;oz+=p[1]/n});CL.forEach(m=>{if(m.length<6)return;let x=0,z=0;m.forEach(i=>{x+=X[i][0]/m.length;z+=X[i][1]/m.length});const d=Math.hypot(x-ox,z-oz)||1,rx=(x-ox)/d,rz=(z-oz)/d;m.forEach(i=>{const e=((X[i][0]-x)*rx+(X[i][1]-z)*rz)*q;X[i][0]-=rx*e;X[i][1]-=rz*e})})}
  // чужой человек не стоит на линии пары
  for(const u of U)if(u.p[1]!=null){const[a,b]=u.p;for(const c of lev.get(G[a])){if(c==a||c==b)continue;const mx=(X[a][0]+X[b][0])/2,mz=(X[a][1]+X[b][1])/2;let dx=X[c][0]-mx,dz=X[c][1]-mz,d=Math.hypot(dx,dz)||.01;const q=1.05*rp;if(d<q){X[c][0]+=dx/d*(q-d)*.6;X[c][1]+=dz/d*(q-d)*.6}}}
  if(P.length){const o=X[0].slice();if(s%20==0)X.forEach(p=>{p[0]-=o[0];p[1]-=o[1]})}}
 let co=0;for(const u of U){const[a,b]=u.p,two=b!=null,m=two?[(X[a][0]+X[b][0])/2,(X[a][1]+X[b][1])/2]:X[a];if(two){const d=Math.hypot(X[a][0]-X[b][0],X[a][1]-X[b][1]);co+=6*Math.max(0,d-1.45)**2}u.k.forEach(k=>{co+=Math.max(0,Math.hypot(X[k][0]-m[0],X[k][1]-m[1])-.7*Math.sqrt(u.k.length))**2})}
 co+=.02*Math.max(...X.map(p=>Math.hypot(...p)))**2;if(!best||co<best.co)best={co,X,tr};if(co<4.5)break}
 const X=best.X;
 const Y=G.map(g=>(g-lo)*1.38+(g-lo?.04:0));
 return{pos:X.map((p,i)=>[p[0],Y[i],p[1]]),gen:G.map(g=>g-lo),uni:U}}
if(typeof module!='undefined')module.exports=kinLayout;
