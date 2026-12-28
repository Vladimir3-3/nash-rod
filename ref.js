'use strict';
// Имена, даты и места живут только в карточке человека. Остальной сайт хранит его номер:
// {p19:nof} имя отчество фамилия, {p19:no} имя отчество, {p19:nf} имя фамилия, {p19:n} имя.
const Ref=(()=>{const MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],W='[а-яёa-z]';
const P=id=>{const x=IT.get(id);return x&&x.kind=='person'?x.d:null},say=(d,v)=>[...v].map(k=>d[k]).filter(Boolean).join(' ');
const text=t=>String(t||'').replace(/\{(\w+):([nof]+)\}/g,(m,id,v)=>{const d=P(id);return d?say(d,v)||d.n:'…'});
const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// обратно: имена отмеченных людей в именительном падеже снова становятся номерами
const link=(t,ids)=>{const L=[];(ids||[]).forEach(id=>{const d=P(id);if(d)['nof','nf','no','n'].forEach(v=>{const s=say(d,v);if(s&&[...v].every(k=>d[k]))L.push([s,`{${id}:${v}}`,id])})});
 const M=L.filter(a=>!L.some(b=>b[2]!=a[2]&&b[0]==a[0])).sort((a,b)=>b[0].length-a[0].length);if(!M.length)return t;const m=new Map(M.map(a=>[a[0],a[1]]));
 return t.replace(new RegExp(`(^|[^а-яёa-z-])(${M.map(a=>rx(a[0])).join('|')})(?!${W}|-)`,'gi'),(s,q,x)=>m.has(x)?q+m.get(x):s)};
const one=s=>{const m=/(\d{1,2})\s+([а-я]+)/.exec(s||''),y=/\d{4}/.exec(s||'');return{d:m&&MN.includes(m[2])?+m[1]:0,m:m?MN.indexOf(m[2])+1:0,y:y?+y[0]:0,ca:/около/.test(s||'')}};
// «род. 1 августа 1901», «около 1842 – 3 мая 1902»
const life=yr=>{const p=String(yr||'').split(/\s*[–—]\s*/);return{b:one(p[0]),d:p.length>1?one(p[1]):null}};
const fem=d=>/на$/.test(d.o||'')?true:/ич$/.test(d.o||'')?false:/[ая]$/.test(d.n||''),cap=t=>t&&t[0].toUpperCase()+t.slice(1);
// строка хроники; события рождения и смерти целиком собираются из карточки
function event(d){if(!d.b)return{y:d.y,t:text(d.t)};const q=P(d.p?.[0]);if(!q)return null;const z=life(q.yr)[d.b];if(!z?.y)return null;const f=fem(q),nm=say(q,'nof'),day=z.d?`${z.d} ${MN[z.m-1]} `:'',v=d.b=='b'?(f?'родилась':'родился'):(f?'умерла':'умер'),pl=d.b=='b'?q.pl:text(d.t);
 return{y:String(z.y),t:cap(`${day||(z.ca?'около этого года ':'')}${v} ${nm}.`)+(pl?` ${cap(pl.replace(/\.$/,''))}.`:'')}}
// ночь рождения: дата, имя и место из карточки; n.os: дата в карточке по старому стилю
function night(n){const q=P(n.id);if(!q)return null;const z=life(q.yr).b;if(!z.d||!z.m||!z.y)return null;const T=new Date(Date.UTC(z.y,z.m-1,z.d+(n.os||0))),S=new Date(+T+(n.sh||0)*864e5),at=[S.getUTCFullYear(),S.getUTCMonth()+1,S.getUTCDate(),n.la,n.lo];
 return{c:q.c,n:q.n,f:say(q,'nof'),p:[q.pl,`${T.getUTCDate()} ${MN[T.getUTCMonth()]} ${T.getUTCFullYear()}`].filter(Boolean).join(', '),t:n.on==at.slice(0,3).join('-')?n.t:'',at}}
// Рассказы написаны живым языком, имя там в разных падежах. Такие места находим и показываем после правки карточки
const stem=s=>{s=String(s||'').toLowerCase();if(s=='пётр')return'п[её]тр';if(s=='павел')return'пав[е]?л';if(s=='лев')return'льв';const r=s.replace(/(ия|ий|ая|ой|ый|ья)$/,'').replace(/[аяйьеоы]$/,'');return r.length>1?rx(r):rx(s)};
const near=id=>{const L=RAW.filter(x=>x.kind=='person'),o=new Set([id]);for(let k=0;k<2;k++){const c=[...o];c.forEach(i=>{const d=P(i);if(!d)return;[...(d.pa||[]),...(d.mt||[])].forEach(q=>o.add(q));L.forEach(x=>{if(x.d.pa?.includes(i)||x.d.mt?.includes(i))o.add(x.id)})})}return o};
function where(id,a,b){const T=[],w=(s,e='')=>new RegExp(`(?:^|[^а-яёa-z])${s}${e}(?!${W})`,'i');
 for(const k of'nof')if(a[k]&&a[k]!=b[k])T.push([w(stem(a[k]),W+'{0,4}'),k]);
 const A=life(a.yr),B=life(b.yr);for(const k of'bd'){const p=A[k],q=B[k];if(!p)continue;if(p.y&&p.y!=q?.y)T.push([new RegExp(`(?:^|\\D)${p.y}(?!\\d)`),'y']);if(p.d&&(p.d!=q?.d||p.m!=q?.m))T.push([new RegExp(`(?:^|\\D)${p.d} ${MN[p.m-1]}`,'i'),'y'])}
 if(a.pl&&a.pl!=b.pl)(a.pl.match(/[А-ЯЁ][а-яё]{3,}/g)||[]).filter(s=>!/^(Село|Город|Деревня)$/.test(s)&&!b.pl.includes(s)).forEach(s=>T.push([w(stem(s),W+'{0,4}'),'pl']));
 if(!T.length)return[];const N=near(id),sf=a.f?w(stem(a.f),W+'{0,4}'):null,sn=a.n?w(stem(a.n),W+'{0,4}'):null,R=[];
 const see=(x,t)=>{const own=x.id==id||x.d.p==id||Array.isArray(x.d.p)&&x.d.p.includes(id),kin=x.kind=='person'?N.has(x.id):own;for(const s of (String(t||'').match(/[^.!?…]+[.!?…]*/g)||[]).map(q=>q.trim()))for(const[r,k]of T){if(!r.test(s))continue;if(!(own||kin&&(k=='n'||k=='o'||k=='f'||sn?.test(s))||sf&&sn&&sf.test(s)&&sn.test(s)))continue;R.push({id:x.id,kind:x.kind,s});return}};
 RAW.forEach(x=>{if(x.kind=='person')(x.id==id?b:x.d).st.forEach(t=>see(x,t));else if(x.kind=='photo'){see(x,x.d.t);see(x,x.d.c)}else if(x.kind=='event'&&!x.d.b)see(x,x.d.t)});return R}
return{one,text,link,event,night,where,life}})();
