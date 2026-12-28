'use strict';
// Шахматы и шашки с родными. Ходить можно в разное время: партия ждёт на сервере, правила в rules.js
const Games=(()=>{let D,L=[],G=null,R=null,view='',sel='',at=null,busy=false,tm=0,hot=0,first=true,told=new Map(),want=null;
const q=s=>D.querySelector(s),P=id=>IT.get(id)?.d,nm=id=>P(id)?.n||'Родственник',full=id=>{const d=P(id);return d?[d.n,d.f].filter(Boolean).join(' '):'Родственник'},T={c:'Шахматы',d:'Шашки'},INV={c:'в шахматы',d:'в шашки'};
const av=id=>{const d=P(id);return `<span class="av">${d?.ph?`<img src="${im(d.ph+'-t')}" alt="">`:`<svg viewBox="0 0 44 44" aria-hidden="true">${spark(22,22,20,C[d?.c]||'#fff')}</svg>`}</span>`};
const opp=g=>g.w==ME.p?g.b:g.w,my=g=>g.w==ME.p?'w':'b',cnt=g=>g.n??g.mv.length,turn=g=>cnt(g)%2?'b':'w',call=g=>g.st=='wait'?g.by!=ME.p:g.st=='on'&&turn(g)==my(g);
const mineL=()=>ME?.p?L.filter(call):[],on=()=>D?.open,here=id=>(Live.on||[]).includes(id);
// фигуры нарисованы здесь же, без картинок
const BASE='<path d="M11 39.500h23v-3c0-1.700-1.300-3-3-3H14c-1.700 0-3 1.300-3 3z"/>',FIG={
P:'<path d="M18 18h9c1.200 0 1.700 1.300.8 2.100-1.300 1.200-1.600 2-1.300 4.100.5 3.700 2 6.800 4.500 9.300H14c2.500-2.500 4-5.600 4.500-9.300.3-2.100 0-2.900-1.300-4.100-.9-.8-.4-2.100.8-2.100z"/><circle cx="22.500" cy="12.500" r="5.800"/>',
R:'<path d="M12.500 7.500h4.700V11h3V7.500h4.600V11h3V7.500h4.700v7.300l-3.300 3.200v11.500l2.300 4h-18l2.300-4V18l-3.300-3.200z"/><path class="ln" d="M16 18h13M16 29.500h13"/>',
N:'<path d="M14.500 33.500c0-6.500 5.300-8.500 6-13.700-1.800 1.500-4.100 1.900-5.600 3.400-1.300 1.300-2.400 2.500-4.100 2-1.900-.6-2.500-2.400-1.800-4.100 1.200-3 3.400-5.700 4.900-9.100.5-1.700 1.400-2.900 2.500-3.700l.4-4 4 3.200C28.500 8 34.200 14.300 33.700 24.500c-.2 3.500-1.200 6-1.200 9z"/><circle class="dt" cx="18" cy="13.800" r="1.500"/>',
B:'<circle cx="22.500" cy="6.800" r="2.600"/><path d="M22.500 9.300c-5.200 4-8.300 8.500-8.300 12.700 0 2.600 1.200 4.700 3.200 5.700l-1.700 5.800h13.600l-1.700-5.800c2-1 3.200-3.100 3.200-5.700 0-4.200-3.100-8.700-8.300-12.700z"/><path class="ln" d="M22.500 15v8M18.800 18.700h7.400M17.600 27.700h9.800"/>',
Q:'<path d="M8.500 14.500 13 27l1.700 6.500h15.600L32 27l4.500-12.500-7.200 7.300L28 11l-5.500 9.800L17 11l-1.300 10.800z"/><circle cx="8.300" cy="12.300" r="2.500"/><circle cx="16.800" cy="8.800" r="2.500"/><circle cx="28.200" cy="8.800" r="2.500"/><circle cx="36.700" cy="12.300" r="2.500"/><path class="ln" d="M14 28.500h17"/>',
K:'<path class="cr" d="M22.500 3.500v9M18.700 6.800h7.600"/><path d="M22.500 11.500c-2.600 2-3.700 4.200-3.300 6.900-5.200-3.100-11-.8-11 4.700 0 4.200 3.300 6.800 6.300 10.400h16c3-3.600 6.300-6.200 6.300-10.400 0-5.500-5.800-7.800-11-4.700.4-2.700-.7-4.900-3.300-6.900z"/><path class="ln" d="M14.500 28.300h16"/>'},NAME={P:'пешка',R:'ладья',N:'конь',B:'слон',Q:'ферзь',K:'король'};
const fig=(k,p)=>{const c=Rules.wh(p)?'fw':'fb',U=p.toUpperCase();if(k=='c')return `<svg class="pc ${c}" viewBox="0 0 45 45" aria-hidden="true">${FIG[U]}${BASE}</svg>`;return `<svg class="pc ck ${c}" viewBox="0 0 45 45" aria-hidden="true"><ellipse class="sd" cx="22.500" cy="25.500" rx="17.500" ry="16.500"/><circle cx="22.500" cy="21.500" r="17"/><circle class="ln" cx="22.500" cy="21.500" r="11.500"/>${U=='K'?'<path class="kg" d="M13.800 16.500l4.200 4 4.500-6.500 4.500 6.500 4.200-4-1.700 11h-14z"/>':''}</svg>`};
const colr=(k,p)=>Rules.wh(p)?(k=='c'?'белый ':'белая '):(k=='c'?'чёрный ':'чёрная '),pn=(k,p)=>k=='d'?(p.toUpperCase()=='K'?'дамка':'шашка'):NAME[p.toUpperCase()];
// как ход звучит вслух
const LT={a:'а',b:'бэ',c:'цэ',d:'дэ',e:'е',f:'эф',g:'жэ',h:'аш'},sqs=s=>LT[s[0]]+' '+s[1];
function told1(g,r){const n=g.mv.length;if(!n)return'';const m=g.mv[n-1],a=r.S[n-1],p=a.b[Rules.sq(m)],w=(n%2?g.w:g.b)==ME.p?'Вы':nm(n%2?g.w:g.b),to=g.kind=='c'?m.slice(2,4):m.slice(-2);
 if(g.kind=='c'&&p.toUpperCase()=='K'&&Math.abs(Rules.sq(m)-Rules.sq(to))==2)return `${w}: рокировка.${r.check?' Шах.':''}`;
 const men=b=>b.filter(Boolean).length,x=men(a.b)-men(r.s.b);return `${w}: ${pn(g.kind,p)}, ${sqs(m)}, на ${sqs(to)}.${x?g.kind=='c'?' Взятие.':` Побито: ${x}.`:''}${m[4]&&g.kind=='c'?' Превращение: '+NAME[m[4].toUpperCase()]+'.':''}${r.check?r.end?'':' Шах.':''}`}
const WHY={mate:'Мат',quit:'Сдача',stale:'Пат',rep:'Положение повторилось трижды',fifty:'50 ходов без взятий и пешек',few:'Фигур не хватает для мата',agree:'Согласились на ничью',none:'Ходов не осталось',kings:'15 ходов только дамками'};
const endT=g=>g.why=='no'?'Игра не состоялась':`${g.res=='d'?'Ничья':g.res==my(g)?'Вы победили':'Победа: '+nm(opp(g))}${WHY[g.why]?'. '+WHY[g.why]:''}`;
const state=(g,r)=>{const o=nm(opp(g));if(g.st=='end')return endT(g);if(g.st=='wait')return g.by==ME.p?`Ждём ответа: ${o}`:`${o}: приглашение ${INV[g.kind]}`;const t=turn(g)==my(g);return(t?'Ваш ход':'Ходит '+o)+(r?.check?'. Шах!':t&&r&&g.kind=='d'&&r.moves[0]?.cap?', нужно бить':'')};
const head=(t,b)=>`<header>${b?'<button class="b bkk" data-bk aria-label="К списку игр"><svg viewBox="0 0 20 20"><path d="M12.500 4l-6 6 6 6"/></svg></button>':''}<h2>${t}</h2><button class="b" data-x>Закрыть</button></header>`;
const err=t=>{const e=D&&q('.err');if(e)e.textContent=t};
// список партий
function list(){view='list';G=R=null;const A=L.filter(g=>g.st!='end'&&call(g)),B=L.filter(g=>g.st!='end'&&!call(g)),E=L.filter(g=>g.st=='end'&&g.why!='no').slice(0,20);
 const row=g=>`<button class="gr${call(g)&&g.st!='end'?' my':''}" data-g="${g.id}">${av(opp(g))}<span>${esc(full(opp(g)))}<small>${T[g.kind]}. ${esc(state(g))}</small></span></button>`,sec=(t,X)=>X.length?`<h3>${t}</h3>${X.map(row).join('')}`:'';
 D.innerHTML=`<div class="cw">${head('Игры')}<div class="cl2 gl"><button class="b gold wh" data-new>Новая игра</button>${sec('Ждут вас',A)}${sec('Ждём соперника',B)}${sec('Сыграно',E)}${first?'<p class="em">Открываем…</p>':L.length?'':'<p class="em">Позовите родных в шахматы или шашки.<br>Ходить можно в разное время: партия подождёт.</p>'}</div><p class="err" role="alert"></p></div>`}
// новая игра: во что, с кем, каким цветом
let nk='c',ns='',np='';
function fresh(p){view='new';G=R=null;np=p||np;const A=RAW.filter(x=>x.kind=='person'&&x.id!=ME.p&&(ME.lk||[]).includes(x.id)&&!isPast(x.id,x.d)).sort((a,b)=>here(b.id)-here(a.id)||full(a.id).localeCompare(full(b.id),'ru'));if(!A.some(x=>x.id==np))np='';if(np)A.sort((a,b)=>(b.id==np)-(a.id==np));
 const seg=(k,v,O)=>`<div class="sg" role="group">${O.map(([a,t])=>`<button data-${k}="${a}" aria-pressed="${a==v}">${t}</button>`).join('')}</div>`;
 D.innerHTML=`<div class="cw">${head('Новая игра',1)}<div class="cl2 gl">${seg('kd',nk,[['c','Шахматы'],['d','Шашки']])}<h3>С кем</h3>${A.map(x=>`<button class="gr" data-op="${x.id}" aria-pressed="${x.id==np}">${av(x.id)}<span>${esc(full(x.id))}<small>${here(x.id)?'<i class="hr"></i>Сейчас на сайте':'Ответит, когда зайдёт'}</small></span></button>`).join('')||'<p class="em">Пока никто из родных не заходил по личной ссылке.</p>'}<h3>Чем играете</h3>${seg('sd',ns,[['','По жребию'],['w','Белыми'],['b','Чёрными']])}</div><p class="err" role="alert"></p><footer><button class="b gold wh" data-go ${np?'':'disabled'}>${np?'Позвать: '+esc(nm(np)):'Выберите соперника'}</button></footer></div>`}
// доска
function board(){view='game';sel='';at=null;const g=G,f=my(g)=='b',o=opp(g),strip=(id,c)=>`<div class="pl" data-s="${c}">${av(id)}<span>${esc(full(id))}<small></small></span><i class="clr c${c}"></i></div>`;
 const Q=Array.from({length:64},(_,z)=>f?((z>>3)*8+7-(z&7)):((7-(z>>3))*8+(z&7)));
 D.innerHTML=`<div class="cw gb">${head(T[g.kind],1)}<div class="gm">${strip(o,f?'w':'b')}<div class="bdw"><div class="bd8" role="group" aria-label="Доска">${Q.map((k,z)=>`<button data-q="${k}" class="${((k&7)+(k>>3))%2?'lt':'dk'}">${z%8==0?`<i class="yy">${(k>>3)+1}</i>`:''}${z>55?`<i class="xx">${'abcdefgh'[k&7]}</i>`:''}<span></span></button>`).join('')}</div><div class="pro" hidden></div></div>${strip(ME.p,f?'b':'w')}<p class="stt" role="status"></p><p class="err" role="alert"></p><div class="ga"></div></div></div>`;draw()}
const S=()=>R.S[at??R.S.length-1],live=()=>at==null||at==R.S.length-1;
function draw(slide){if(view!='game')return;const g=G,k=g.kind,s=S(),n=at??g.mv.length,lm=n?g.mv[n-1]:'',can=live()&&g.st=='on'&&turn(g)==my(g)&&!busy,M=can?R.moves:[],b=s.b.slice();
 let run=[];if(sel){const f=Rules.sq(sel),t=Rules.sq(sel.slice(-2));if(t!=f){b[t]=b[f];b[f]=''}run=M.filter(x=>x.m.startsWith(sel)).map(x=>Rules.sq(x.m.slice(sel.length,sel.length+2)))}
 const must=k=='d'&&M[0]?.cap&&!sel?new Set(M.map(x=>Rules.sq(x.m))):null,path=lm?(k=='c'?[lm.slice(0,2),lm.slice(2,4)]:lm.match(/../g)).map(Rules.sq):[],king=k=='c'&&R.check&&live()?s.b.indexOf(s.t=='w'?'K':'k'):-1;
 D.querySelectorAll('[data-q]').forEach(e=>{const i=+e.dataset.q,p=b[i],c=e.lastElementChild,key=p||'';if(c.dataset.p!==key){c.dataset.p=key;c.innerHTML=p?fig(k,p):''}e.classList.toggle('lm',path.includes(i));e.classList.toggle('se',!!sel&&i==Rules.sq(sel.slice(-2)));e.classList.toggle('to',run.includes(i));e.classList.toggle('cp',run.includes(i)&&!!p);e.classList.toggle('mu',!!must?.has(i));e.classList.toggle('ch',i==king);e.setAttribute('aria-label',Rules.nm(i)+(p?', '+colr(k,k=='c'?p:p)+pn(k,p):'')+(run.includes(i)?', сюда можно':''))});
 if(slide&&path.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const a=q(`[data-q="${path[0]}"]`).getBoundingClientRect(),z=q(`[data-q="${path[path.length-1]}"]`),r=z.getBoundingClientRect(),W=path.map(i=>{const t=q(`[data-q="${i}"]`).getBoundingClientRect();return{transform:`translate(${t.left-r.left}px,${t.top-r.top}px)`}});z.style.zIndex=3;z.lastElementChild.animate(W,{duration:230*(path.length-1),easing:'ease-out'}).onfinish=()=>z.style.zIndex=''}
 const t=q('.stt');t.textContent=state(g,R);t.classList.toggle('you',g.st!='end'&&call(g));
 D.querySelectorAll('.pl').forEach(e=>{const c=e.dataset.s,id=c=='w'?g.w:g.b;e.classList.toggle('tn',g.st=='on'&&turn(g)==c);e.querySelector('small').innerHTML=(id!=ME.p&&here(id)?'<i class="hr"></i>на сайте&ensp;':'')+took(s.b,k,c)});
 const me=my(g),B=[],ad=(x,l,c='')=>B.push(`<button class="b ${c}" data-act="${x}">${l}</button>`);
 if(g.st=='wait'){if(g.by==ME.p)ad('quit','Отменить приглашение');else{ad('yes','Принять','gold');ad('no','Отказаться')}}
 else if(g.st=='on'){if(sel&&sel.length>2)ad('drop','Сбросить ход');if(g.dr&&g.dr!=ME.p){ad('draw','Согласиться на ничью','gold');ad('nodraw','Играть дальше')}else{if(g.mv.length&&turn(g)!=me)ad('back','Вернуть ход');if(!g.dr&&g.mv.length>3)ad('draw','Ничья?');else if(g.dr)B.push('<span class="sub">Вы предложили ничью</span>')}ad('quit','Сдаться')}
 else{if(g.mv.length){B.push(`<button class="b sq" data-st="-1" aria-label="Ход назад" ${n?'':'disabled'}><svg viewBox="0 0 20 20"><path d="M12.500 4l-6 6 6 6"/></svg></button><span class="sub">Ход ${n} из ${g.mv.length}</span><button class="b sq" data-st="1" aria-label="Ход вперёд" ${n<g.mv.length?'':'disabled'}><svg viewBox="0 0 20 20"><path d="M7.500 4l6 6-6 6"/></svg></button>`)}ad('again','Ещё партию','gold')}
 if(g.mv.length&&Voice.on())ad('voice','Повторить ход вслух');q('.ga').innerHTML=B.join('')}
// что уже снято с доски
const took=(b,k,c)=>{const F=k=='c'?{Q:1,R:2,B:2,N:2,P:8}:null,cn=p=>b.filter(x=>x==p).length,lo=p=>c=='w'?p.toLowerCase():p;if(!F){const n=12-b.filter(x=>x&&Rules.wh(x)!=(c=='w')).length;return n?'Побито: '+n:''}const o=[];for(const p in F)for(let i=cn(lo(p));i<F[p];i++)o.push(`<b class="mi">${fig('c',lo(p))}</b>`);return o.join('')};
const say=t=>{if(Voice.on()&&t)Voice.say([t].flat())};
const same=(a,b)=>a&&b&&a.id==b.id&&a.st==b.st&&a.dr==b.dr&&a.mv.join()==b.mv.join();
function put(g,quiet){const o=G;if(same(o,g)){G=g;return}const more=o&&o.id==g.id&&g.mv.length>o.mv.length;G=g;R=Rules.play(g.kind,g.mv);sel='';at=null;hot=Date.now();const i=L.findIndex(x=>x.id==g.id);if(i<0)L.unshift(g);else L[i]=g;tell();if(view=='game'&&o?.id==g.id){q('.pro').hidden=true;err('');draw(more&&!quiet)}else board();
 if(!quiet&&(more||g.st!=o?.st)){const s=[];if(more&&g.mv.length%2==(my(g)=='b'?1:0))s.push(told1(g,R));if(g.st=='end')s.push(endT(g)+'.');else if(call(g)&&g.st=='on')s.push('Ваш ход.');say(s)}}
async function pull(){clearTimeout(tm);if(!on()||document.hidden)return;const v=view,id=G?.id;try{if(v=='game'&&!busy&&!sel){const{g}=await api('game',{id});if(on()&&view=='game'&&G?.id==id&&!busy&&!sel)put(g)}else if(v=='list'){const{m}=await api('games');const ch=first||JSON.stringify(m)!=JSON.stringify(L);L=m;first=false;tell();if(on()&&view=='list'&&ch)list()}if(view==v)err('')}catch(e){if(on()&&view==v)err(e.message)}plan()}
const plan=()=>{clearTimeout(tm);if(on()&&!document.hidden)tm=setTimeout(pull,view=='game'?Date.now()-hot<18e4?3000:8000:10000)};
async function act(a,d={}){if(busy)return;busy=true;clearTimeout(tm);const id=G.id,old=G,oR=R;err('');
 // ход виден сразу, сервер подтверждает следом
 if(a=='move'){G={...G,mv:[...G.mv,d.m]};R=Rules.play(G.kind,G.mv);if(R.end)G={...G,st:'end',...R.end};sel='';draw(true)}
 try{const{g}=await api('gact',{id,act:a,...d});busy=false;if(G?.id==id&&view=='game'){if(a=='move'){const e=g.st=='end';G=old;put(g,1);if(e)say([endT(g)+'.'])}else put(g)}}
 catch(e){busy=false;if(G?.id==id&&view=='game'){G=old;R=oR;sel='';draw();err(e.message)}}
 if(view=='game'&&G?.id==id)draw();plan()}
function tap(i){if(!live()||G.st!='on'||turn(G)!=my(G)||busy)return;const s=Rules.nm(i),M=R.moves;err('');
 if(sel){let c=M.filter(x=>x.m.startsWith(sel+s));if(!c.length&&G.kind=='d'){const e=M.filter(x=>x.m.startsWith(sel)&&x.m.endsWith(s)&&x.m!=sel);if(e.length==1)return act('move',{n:G.mv.length,m:e[0].m})}
  if(c.length){if(G.kind=='c'&&c[0].m.length==5){const w=my(G)=='w',e=q('.pro');e.innerHTML='<p>Кем станет пешка?</p>'+c.map(x=>`<button data-pr="${x.m}" aria-label="${NAME[x.m[4].toUpperCase()]}">${fig('c',w?x.m[4].toUpperCase():x.m[4])}</button>`).join('');e.hidden=false;return}
   const f=c.find(x=>x.m==sel+s);if(f)return act('move',{n:G.mv.length,m:f.m});sel+=s;return draw()}
  if(sel.length>2)return}
 if(sel==s){sel='';return draw()}
 if(M.some(x=>x.m.startsWith(s))){sel=s;return draw()}
 const p=S().b[i];sel='';draw();if(p&&Rules.wh(p)==(my(G)=='w'))err(G.kind=='d'&&M[0]?.cap?'Сначала нужно бить. Подсвечено, чем.':R.check?'Вам шах, этой фигурой не защититься.':'Этой фигуре сейчас некуда ходить.')}
async function open(id){if(!ME?.p)return Chat.pick();document.querySelectorAll('dialog[open]').forEach(d=>d!=D&&d.close());Voice.stop();if(!D.open)D.showModal();document.documentElement.classList.add('nos');if(id){const g=L.find(x=>x.id==id&&x.mv);G=null;view='';if(g)put(g,1);else{list();busy=false}try{const r=await api('game',{id});if(on())put(r.g,!!g);if(!g&&call(r.g)&&r.g.st=='on')say([told1(r.g,R),'Ваш ход.'])}catch(e){list();err(e.message)}return plan()}list();pull()}
const play=p=>{open0();fresh(p)},open0=()=>{document.querySelectorAll('dialog[open]').forEach(d=>d!=D&&d.close());Voice.stop();if(!D.open)D.showModal();document.documentElement.classList.add('nos')};
// у кого сейчас мой ход: строка под названием, значок чата и короткое сообщение
const tell=()=>{Live.strip?.();Chat.badge()};
function sync(gm){if(!gm)return;const o=JSON.stringify(L.filter(g=>g.st!='end').map(g=>[g.id,g.st,cnt(g)]));const keep=new Map(L.map(g=>[g.id,g]));L=[...gm.map(g=>{const k=keep.get(g.id);return k?.mv&&k.mv.length==g.n&&k.st==g.st?k:g}),...L.filter(g=>g.st=='end'&&!gm.some(x=>x.id==g.id))];
 if(o!=JSON.stringify(L.filter(g=>g.st!='end').map(g=>[g.id,g.st,cnt(g)])))tell();for(const g of L)if(call(g)&&g.st!='end'){const k=g.st+cnt(g);if(told.get(g.id)!==k){const f=!told.size&&!told.f;told.set(g.id,k);if(!document.querySelector('dialog[open]')&&!f)Live.say(g.st=='wait'?`${nm(opp(g))} зовёт ${INV[g.kind]}`:`Ваш ход: играет ${nm(opp(g))}`)}}told.f=1}
const wait=()=>mineL().filter(g=>g.st!='end').map(g=>({id:g.id,o:opp(g)}));
const bar=()=>{const n=mineL().filter(g=>g.st!='end').length;return `<button class="gmb" data-gm><svg viewBox="0 0 45 45" aria-hidden="true">${FIG.N}${BASE}</svg><span>Шахматы и шашки</span>${n?`<b>Ваш ход: ${n}</b>`:''}</button>`};
function init(){D=$('game');D.addEventListener('close',()=>{clearTimeout(tm);view='';G=R=null;sel='';Voice.stop();document.documentElement.classList.remove('nos')});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-game]');if(b){e.stopPropagation();open(+b.dataset.game)}});
 D.addEventListener('click',async e=>{const c=s=>e.target.closest(s);let b;if(e.target==D||c('[data-x]'))return D.close();if(c('[data-bk]')){if(busy)return;list();return pull()}if(b=c('[data-g]'))return open(+b.dataset.g);if(c('[data-new]'))return fresh();
  if(b=c('[data-kd]')){nk=b.dataset.kd;const y=q('.cl2').scrollTop;fresh();q('.cl2').scrollTop=y;return}if(b=c('[data-sd]')){ns=b.dataset.sd;D.querySelectorAll('[data-sd]').forEach(x=>x.setAttribute('aria-pressed',x==b));return}
  if(b=c('[data-op]')){np=b.dataset.op;D.querySelectorAll('[data-op]').forEach(x=>x.setAttribute('aria-pressed',x==b));const g=q('[data-go]');g.disabled=false;g.textContent='Позвать: '+nm(np);want=null;return}
  if(b=c('[data-go]')){b.disabled=true;err('');want??=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('');try{const r=await api('gnew',{kind:nk,p:np,side:ns,k:want});want=null;G=null;put(r.g,1);if(r.old)err('Эта партия у вас уже идёт.');plan()}catch(x){b.disabled=false;err(x.message)}return}
  if(b=c('[data-pr]')){q('.pro').hidden=true;return act('move',{n:G.mv.length,m:b.dataset.pr})}
  if(b=c('[data-q]')){if(!q('.pro').hidden){q('.pro').hidden=true;sel='';return draw()}return tap(+b.dataset.q)}
  if(b=c('[data-st]')){at=Math.max(0,Math.min(G.mv.length,(at??G.mv.length)+ +b.dataset.st));const f=+b.dataset.st>0;draw(f);return}
  if(b=c('[data-act]')){const a=b.dataset.act;if(a=='drop'){sel='';return draw()}if(a=='voice')return Voice.say([told1(G,R)||'Ходов ещё не было.']);if(a=='again'){nk=G.kind;ns=my(G)=='w'?'b':'w';return fresh(opp(G))}
   if(a=='quit'&&G.st=='on'&&!b.dataset.y||a=='draw'&&!G.dr&&!b.dataset.y){b.dataset.y=1;b.textContent=a=='quit'?'Точно сдаться?':'Предложить ничью?';return}
   if((a=='no'||a=='quit'&&G.st=='wait')){await act(a);if(G?.st=='end'){list();pull()}return}return act(a)}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(tm);else if(on())pull()})}
return{init,open,play,sync,wait,bar,n:()=>mineL().filter(g=>g.st!='end').length,can:id=>!!ME?.p&&id!=ME.p&&(ME.lk||[]).includes(id)}})();
