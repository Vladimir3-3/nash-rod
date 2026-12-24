'use strict';
// Объёмная раскладка по родству: поколение задаёт высоту, супруги стоят рядом, дети под серединой своей пары.
function kinLayout(P,mates){const n=P.length,U=[],key=new Map(),adj=P.map(()=>[]),add=(a,b,d)=>{adj[a].push([b,d]);adj[b].push([a,-d])};
 const uni=a=>{const s=[...a].sort((x,y)=>x-y),k=s.join();if(!key.has(k)){key.set(k,U.length);U.push({p:s,k:[]})}return U[key.get(k)]};
 mates.forEach(m=>uni(m));P.forEach((x,i)=>{if(x.pa.length)uni(x.pa).k.push(i)});
 U.forEach(u=>{if(u.p[1]!=null)add(u.p[0],u.p[1],0);u.k.forEach(c=>u.p.forEach(p=>add(c,p,1)))});
 // поколения
 const G=Array(n).fill(null);for(let s=0;s<n;s++){if(G[s]!=null)continue;G[s]=s?Math.max(0,Math.round(P[s].y/1.3)):0;const q=[s];while(q.length){const a=q.shift();for(const[b,d]of adj[a])if(G[b]==null){G[b]=G[a]+d;q.push(b)}}}
 const lo=Math.min(...G),R0=[0,.8,1.9,2.9,3.6,4.1,4.5,4.8,5],X=P.map((x,i)=>{const g=G[i]-lo,r=i?R0[Math.min(8,g)]:0,t=x.th*Math.PI/180;return[r*Math.sin(t)+.01*Math.sin(i*7.3),r*Math.cos(t)+.01*Math.cos(i*5.1)]}),I=X.map(p=>[...p]);
 const lev=new Map();G.forEach((g,i)=>lev.has(g)?lev.get(g).push(i):lev.set(g,[i]));const pair=new Set(U.filter(u=>u.p[1]!=null).map(u=>u.p.join()));
 const N=900;for(let s=0;s<N;s++){const h=1-s/N,F=X.map(()=>[0,0]),W=X.map(()=>0),push=(i,x,z,w)=>{F[i][0]+=x*w;F[i][1]+=z*w;W[i]+=w};
  for(const u of U){const[a,b]=u.p,two=b!=null,m=two?[(X[a][0]+X[b][0])/2,(X[a][1]+X[b][1])/2]:X[a];
   if(two){const dx=X[b][0]-X[a][0],dz=X[b][1]-X[a][1],d=Math.hypot(dx,dz)||.01,e=(d-1.3)/d/2;push(a,dx*e,dz*e,1.3);push(b,-dx*e,-dz*e,1.3)}
   if(u.k.length){const c=[0,0];u.k.forEach(k=>{c[0]+=X[k][0]/u.k.length;c[1]+=X[k][1]/u.k.length});const ex=c[0]-m[0],ez=c[1]-m[1];u.p.forEach(p=>push(p,ex*.5,ez*.5,.9));u.k.forEach(k=>{push(k,-ex*.5,-ez*.5,.9);push(k,(m[0]-X[k][0])*.35,(m[1]-X[k][1])*.35,.5)})}}
  X.forEach((p,i)=>push(i,I[i][0]-p[0],I[i][1]-p[1],.02+.05*h));
  X.forEach((p,i)=>{if(W[i]){p[0]+=F[i][0]/W[i]*.55;p[1]+=F[i][1]/W[i]*.55}});
  for(const l of lev.values())for(let k=0;k<2;k++)for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const a=l[i],b=l[j],D=pair.has([a,b].sort((x,y)=>x-y).join())?1.12:1.3;let dx=X[b][0]-X[a][0],dz=X[b][1]-X[a][1],d=Math.hypot(dx,dz);if(d<D){if(d<.001){dx=.01;dz=.007;d=.0122}const e=(D-d)/d/2;X[a][0]-=dx*e;X[a][1]-=dz*e;X[b][0]+=dx*e;X[b][1]+=dz*e}}
  // чужой человек не стоит на линии пары
  for(const u of U)if(u.p[1]!=null){const[a,b]=u.p;for(const c of lev.get(G[a])){if(c==a||c==b)continue;const mx=(X[a][0]+X[b][0])/2,mz=(X[a][1]+X[b][1])/2;let dx=X[c][0]-mx,dz=X[c][1]-mz,d=Math.hypot(dx,dz)||.01;if(d<1.05){X[c][0]+=dx/d*(1.05-d)*.6;X[c][1]+=dz/d*(1.05-d)*.6}}}
  if(P.length){const o=X[0].slice();if(s%20==0)X.forEach(p=>{p[0]-=o[0];p[1]-=o[1]})}}
 const Y=G.map(g=>(g-lo)*1.38+(g-lo?.04:0));
 return{pos:X.map((p,i)=>[p[0],Y[i],p[1]]),gen:G.map(g=>g-lo),uni:U}}
if(typeof module!='undefined')module.exports=kinLayout;
