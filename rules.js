// Правила шахмат и русских шашек. Один и тот же файл проверяет ходы и на странице, и на сервере
globalThis.Rules=(()=>{'use strict';
const F='abcdefgh',nm=i=>F[i&7]+((i>>3)+1),sq=s=>F.indexOf(s[0])+(s.charCodeAt(1)-49)*8,go=(i,dx,dy)=>{const x=(i&7)+dx,y=(i>>3)+dy;return x>=0&&x<8&&y>=0&&y<8?y*8+x:-1};
const DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]],KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],AL=[...DG,...OR];
const wh=p=>p!=''&&p==p.toUpperCase(),mine=(p,t)=>p!=''&&wh(p)==(t=='w'),no=t=>t=='w'?'b':'w';
// шахматы
const c0=()=>({b:[...'RNBQKBNR',...'PPPPPPPP',...Array(32).fill(''),...'pppppppp',...'rnbqkbnr'],t:'w',c:'KQkq',ep:-1,h:0});
function hit(b,i,by){const w=by=='w',P=w?s=>s:s=>s.toLowerCase(),d=w?-1:1;for(const x of[-1,1]){const k=go(i,x,d);if(k>=0&&b[k]==P('P'))return true}for(const[x,y]of KN){const k=go(i,x,y);if(k>=0&&b[k]==P('N'))return true}
 for(const[x,y]of AL){let k=go(i,x,y);if(k>=0&&b[k]==P('K'))return true;while(k>=0&&!b[k])k=go(k,x,y);if(k>=0&&(b[k]==P('Q')||b[k]==P(x&&y?'B':'R')))return true}return false}
const check=(s,t=s.t)=>hit(s.b,s.b.indexOf(t=='w'?'K':'k'),no(t));
function cMake(s,f,t,pr){const b=s.b.slice(),p=b[f],P=p.toUpperCase();let ep=-1,c=s.c;const cap=b[t]!=''||P=='P'&&t==s.ep;b[t]=p;b[f]='';
 if(P=='P'){if(t==s.ep)b[t+(s.t=='w'?-8:8)]='';if(Math.abs(t-f)==16)for(const x of[-1,1]){const k=go(t,x,0);if(k>=0&&b[k]==(s.t=='w'?'p':'P'))ep=(f+t)/2}if(pr)b[t]=s.t=='w'?pr.toUpperCase():pr}
 if(P=='K'&&Math.abs(t-f)==2){const r=t>f?f+3:f-4;b[(f+t)/2]=b[r];b[r]=''}
 for(const[i,q]of[[0,'Q'],[7,'K'],[56,'q'],[63,'k']])if(f==i||t==i)c=c.replace(q,'');if(P=='K')c=c.replace(s.t=='w'?/[KQ]/g:/[kq]/g,'');
 return{b,t:no(s.t),c,ep,h:P=='P'||cap?0:s.h+1}}
function cMoves(s){const{b,t}=s,o=[],w=t=='w',add=(f,k)=>{const n=cMake(s,f,k);if(check(n,t))return;const m=nm(f)+nm(k),cap=b[k]!=''||b[f].toUpperCase()=='P'&&k==s.ep;if(b[f].toUpperCase()=='P'&&(k>55||k<8))for(const q of'qrbn')o.push({m:m+q,cap});else o.push({m,cap})};
 for(let i=0;i<64;i++){const p=b[i];if(!mine(p,t))continue;const P=p.toUpperCase();
  if(P=='P'){const d=w?1:-1,a=go(i,0,d);if(a>=0&&!b[a]){add(i,a);if(i>>3==(w?1:6)&&!b[i+16*d])add(i,i+16*d)}for(const x of[-1,1]){const k=go(i,x,d);if(k>=0&&(b[k]&&!mine(b[k],t)||k==s.ep))add(i,k)}}
  else if(P=='N'||P=='K'){for(const[x,y]of P=='N'?KN:AL){const k=go(i,x,y);if(k>=0&&!mine(b[k],t))add(i,k)}
   if(P=='K'&&!check(s)){const e=no(t);if(s.c.includes(w?'K':'k')&&!b[i+1]&&!b[i+2]&&!hit(b,i+1,e))add(i,i+2);if(s.c.includes(w?'Q':'q')&&!b[i-1]&&!b[i-2]&&!b[i-3]&&!hit(b,i-1,e))add(i,i-2)}}
  else for(const[x,y]of P=='B'?DG:P=='R'?OR:AL)for(let k=go(i,x,y);k>=0;k=go(k,x,y)){if(mine(b[k],t))break;add(i,k);if(b[k])break}}return o}
const few=b=>{const L=b.map((p,i)=>[p.toUpperCase(),i]).filter(x=>x[0]&&x[0]!='K');return!L.length||L.length==1&&/[BN]/.test(L[0][0])||L.every(x=>x[0]=='B'&&((x[1]&7)+(x[1]>>3))%2==((L[0][1]&7)+(L[0][1]>>3))%2)};
// русские шашки: простая W/b, дамка K/k. Бить обязательно, побитые снимаются после хода
const d0=()=>({b:Array.from({length:64},(_,i)=>((i&7)+(i>>3))%2?'':i<24?'W':i>39?'w':''),t:'w',h:0});
const crown=(p,i)=>p=='W'&&i>55?'K':p=='w'&&i<8?'k':p;
function jumps(b,i,p,t,got){const o=[];for(const[x,y]of DG){let k=go(i,x,y);if(p.toUpperCase()=='K')while(k>=0&&!b[k])k=go(k,x,y);if(k<0||!b[k]||mine(b[k],t)||got.includes(k))continue;const L=[];let z=go(k,x,y);while(z>=0&&!b[z]){L.push(z);if(p.toUpperCase()!='K')break;z=go(z,x,y)}
  const on=L.filter(z=>more(b,z,p,t,[...got,k]));for(const z of on.length?on:L)o.push([z,k])}return o}
const more=(b,z,p,t,got)=>{const q=crown(p,z);return DG.some(([x,y])=>{let k=go(z,x,y);if(q.toUpperCase()=='K')while(k>=0&&!b[k])k=go(k,x,y);if(k<0||!b[k]||mine(b[k],t)||got.includes(k))return false;const n=go(k,x,y);return n>=0&&!b[n]})};
function dMoves(s){const{b,t}=s,o=[],q=[];for(let i=0;i<64;i++){const p=b[i];if(!mine(p,t))continue;const e=b.slice();e[i]='';
  const run=(at,p,path,got)=>{const J=jumps(e,at,p,t,got);if(!J.length){if(got.length)o.push({m:path,cap:true,got,p});return}for(const[z,k]of J)run(z,crown(p,z),path+nm(z),[...got,k])};run(i,p,nm(i),[]);
  if(p.toUpperCase()=='K'){for(const[x,y]of DG)for(let k=go(i,x,y);k>=0&&!b[k];k=go(k,x,y))q.push({m:nm(i)+nm(k),got:[],p})}else for(const x of[-1,1]){const k=go(i,x,t=='w'?1:-1);if(k>=0&&!b[k])q.push({m:nm(i)+nm(k),got:[],p:crown(p,k)})}}return o.length?o:q}
function dMake(s,x){const b=s.b.slice(),f=sq(x.m),k=sq(x.m.slice(-2)),man=b[f].toUpperCase()!='K';b[f]='';x.got.forEach(g=>b[g]='');b[k]=x.p;return{b,t:no(s.t),h:man||x.got.length?0:s.h+1}}
const moves=(k,s)=>k=='c'?cMoves(s):dMoves(s),make=(k,s,x)=>k=='c'?cMake(s,sq(x.m),sq(x.m.slice(2)),x.m[4]):dMake(s,x),key=s=>s.b.map(p=>p||'.').join('')+s.t+(s.c||'')+(s.ep??'');
// партия по списку ходов: положение, допустимые ходы, итог. На неверном ходе ошибка
function play(k,mv){let s=k=='c'?c0():d0();const seen={[key(s)]:1},S=[s];let rep=1;for(const m of mv){const x=moves(k,s).find(x=>x.m==m);if(!x)throw Error('Так ходить нельзя');s=make(k,s,x);S.push(s);rep=seen[key(s)]=(seen[key(s)]||0)+1}
 const L=moves(k,s),chk=k=='c'&&check(s);let end=null;if(!L.length)end=k=='d'?{res:no(s.t),why:'none'}:chk?{res:no(s.t),why:'mate'}:{res:'d',why:'stale'};else if(rep>2)end={res:'d',why:'rep'};else if(k=='c'&&s.h>=100)end={res:'d',why:'fifty'};else if(k=='c'&&few(s.b))end={res:'d',why:'few'};else if(k=='d'&&s.h>=30)end={res:'d',why:'kings'};
 return{s,S,moves:end?[]:L,end,check:chk}}
return{play,nm,sq,wh,_:{moves,make,c0,d0}}})();
