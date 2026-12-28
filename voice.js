'use strict';
// Голос: чтение карточек вслух, крупный режим для старших и рассказ голосом вместо набора
const Voice=(()=>{const S=window.speechSynthesis,IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,/* на айфоне запись со значка подвешивает страницу, там надёжнее микрофон на клавиатуре */SR=IOS?null:window.SpeechRecognition||window.webkitSpeechRecognition,can=!!S&&!!window.SpeechSynthesisUtterance;
let run=0,tour=false,cur=null,keep=[],next=null;
const on=()=>{try{const v=localStorage.getItem('rod-ear');if(v!=null)return v=='1'}catch{}return can&&!!ME?.p&&(PG?.ear||[]).includes(ME.p)};
const voice=()=>{const L=S.getVoices().filter(v=>/^ru/i.test(v.lang));return L.find(v=>/google|enhanced|premium|natural/i.test(v.name))||L.find(v=>v.localService)||L[0]};
// как это звучит, а не как пишется
const say=t=>t.replace(/<[^>]+>/g,' ').replace(/[«»„“"]/g,'').replace(/(^|\s)[Рр]од\.\s*(около\s*)?/g,(_,a,b)=>a+'дата рождения: '+(b||'')).replace(/(\d)\s*[–—-]\s*(?=\d)/g,'$1 по ').replace(/\s[–—]\s/g,', ').replace(/\s+/g,' ').trim();
const parts=t=>{const o=[];for(const s of say(t).match(/[^.!?…]+[.!?…]*\s*/g)||[]){if(o.length&&(o[o.length-1]+s).length<170&&!/[.!?…]\s*$/.test(o[o.length-1])||o.length&&/(^|\s)\S{1,2}\.\s*$/.test(o[o.length-1]))o[o.length-1]+=s;else if(s.length<=200)o.push(s);else{let b='';for(const w of s.split(/(?<=[,;:])\s/)){if((b+w).length>190&&b){o.push(b);b=''}b+=w+' '}o.push(b)}}return o.map(s=>s.trim()).filter(s=>/[\p{L}\d]/u.test(s))};
function paint(){document.querySelectorAll('[data-say]').forEach(b=>{const a=b==cur;b.classList.toggle('talk',a);b.setAttribute('aria-pressed',a);b.lastElementChild.textContent=a?'Остановить':b.dataset.t||'Слушать'})}
function stop(end){run++;if(!end){tour=false;last=null}cur=null;if(can&&(S.speaking||S.pending))S.cancel();paint()}
function read(texts,btn,done){if(!can)return;const busy=S.speaking||S.pending,q=texts.flatMap(parts);run++;const my=run;if(busy)S.cancel();cur=btn||null;paint();let i=0;keep=[];
 const go=()=>{if(my!=run)return;if(i>=q.length){cur=null;paint();done?.();return}const u=new SpeechSynthesisUtterance(q[i++]);u.lang='ru-RU';const v=voice();if(v)u.voice=v;u.rate=.92;keep=[u];u.onend=go;u.onerror=e=>{if(my!=run||/interrupted|canceled/.test(e.error))return;if(/not-allowed/.test(e.error)){stop();return}if(/language|voice/.test(e.error)){stop();Live?.say?.('В телефоне нет русского голоса');return}go()};S.speak(u)};
 busy?setTimeout(go,90):go()}
// текст открытой карточки: имя, годы, рассказ, награды, истории и воспоминания
function card(){const w=$('wb'),o=[],a=(s,f)=>w.querySelectorAll(s).forEach(e=>{const t=f?f(e):e.textContent.trim();if(t)o.push(/[.!?…:]$/.test(t)?t:t+'.')});a('.hd h3');a('.bd>.lf>*');a('.bd>p:not(.many):not(.sr)');const aw=w.querySelectorAll('.aw li');if(aw.length){o.push('Награды.');a('.aw li',e=>[...e.children].map(x=>x.textContent).join(', '))}a('.bd .rd',e=>e.querySelector('b').textContent+'. '+e.querySelector('p').textContent);const m=w.querySelectorAll('blockquote');if(m.length)a('blockquote',e=>{const f=e.querySelector('footer').firstChild?.textContent.trim(),c=e.cloneNode(true);c.querySelector('footer').remove();return'Вспоминает '+f+'. '+c.innerText});return o}
const ic='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/></svg>',mc='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>';
const bar=()=>can||SR||IOS?`<div class="ears">${can?`<button class="b" data-say="card" aria-pressed="false">${ic}<span>Слушать</span></button>`:''}${SR||IOS?`<button class="b" data-tell>${mc}<span>Рассказать</span></button>`:''}</div>`:'';
const small=()=>can?`<button class="lsn" data-say="rd" aria-pressed="false">${ic}<span>Слушать</span></button>`:'';
const readCard=()=>read(card(),$('wb').querySelector('[data-say=card]'),()=>{if(tour&&on()&&$('who').classList.contains('open'))setTimeout(()=>tour&&next?.(),900)});
let last=null;
// если карточка перерисовалась из-за чужой правки, чтение не сбиваем
function opened(n,id){next=n;if(id===last){if(cur){cur=$('wb').querySelector('[data-say=card]');paint()}return}last=id;if(on())readCard();else if(cur||can&&S.speaking)stop()}
function mode(v,quiet){try{localStorage.setItem('rod-ear',v?1:0)}catch{}look();if(!v)stop();else if(!quiet&&$('who').classList.contains('open'))readCard();else if(!quiet)read(['Крупный режим включён. Нажмите на любое фото, и я прочитаю рассказ.'])}
function look(){const v=on();document.body.classList.toggle('ear',v);const b=$('ear');if(b){b.hidden=!can;b.textContent=v?'Обычный вид':'Крупно и вслух'}$('go').textContent=v?'Слушать рассказ':'Начать рассказ'}
function start(){look();$('ear').addEventListener('click',()=>{const v=!on();mode(v);if(v)scrollTo({top:0,behavior:'smooth'})});if(can)S.getVoices();
 $('app').addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;e.stopPropagation();if(b==cur)return stop();if(b.dataset.say=='card')return readCard();const r=b.closest('.rd');read([r.querySelector('h3').textContent+'.',r.querySelector('p').textContent],b)});
 addEventListener('pagehide',()=>stop());document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})}
// диктовка: слова появляются в поле, паузы не обрывают рассказ. Звук сайт не сохраняет
function dictate(box,area,auto){if(!SR){if(IOS){if(auto)area.focus()}else box.hidden=true;return()=>{}}const b=box.querySelector('button'),n=box.querySelector('p');let r=null,live=false,base='',quiet=0,heard=false;
 const put=t=>{const p=base.replace(/\s+$/,''),s=t.trim();area.value=p+(p&&s?(/[.!?…\n]$/.test(p)||!p?' ':' '):'')+s;area.scrollTop=area.scrollHeight;area.dispatchEvent(new Event('input'))};
 const cap=s=>s.replace(/^\s*\p{Ll}/u,c=>c.toUpperCase());
 const draw=(t)=>{b.classList.toggle('rec',live);b.lastElementChild.textContent=live?'Закончить рассказ':area.value.trim()?'Продолжить голосом':'Рассказать голосом';n.textContent=t||(live?'Говорите, я записываю. Можно делать паузы.':area.value.trim()?'Проверьте и нажмите «Сохранить».':'Нажмите и говорите. Слова сами станут текстом.')};
 // на Android один и тот же кусок приходит несколько раз, каждый раз длиннее: оставляем последний
 const join=R=>{const o=[];for(const x of R){const t=x[0].transcript.trim();if(!t)continue;const l=o[o.length-1];if(l&&t.toLowerCase().startsWith(l.toLowerCase()))o[o.length-1]=t;else if(!l||!l.toLowerCase().startsWith(t.toLowerCase()))o.push(t)}return o.join(' ')};
 let wd=0;const halt=(t,cut)=>{live=false;clearTimeout(wd);const q=r;r=null;try{cut?q?.abort():q?.stop()}catch{}draw(t)};
 const listen=()=>{r=new SR;r.lang='ru-RU';r.continuous=true;r.interimResults=true;heard=false;const me=r;base=area.value;
  r.onresult=e=>{if(r&&r!==me)return;heard=true;quiet=0;put(cap(join([...e.results])))};
  r.onerror=e=>{if(/not-allowed|service-not-allowed/.test(e.error))halt('Телефон не дал включить микрофон. Разрешите его для этого сайта или нажмите микрофон на клавиатуре.');else if(e.error=='network')halt('Для записи нужен интернет. То, что уже сказано, сохранилось в поле.');else if(e.error=='audio-capture')halt('Микрофон не найден.')};
  r.onstart=()=>clearTimeout(wd);r.onend=()=>{if(!live||r!==me)return;if(!heard&&++quiet>3)return halt('Вы замолчали, и я остановил запись. Можно продолжить.');if(heard){const v=area.value.trimEnd();if(v&&!/[.!?…]$/.test(v))area.value=v+'.'}setTimeout(()=>{if(live&&r===me)try{listen()}catch{halt()}},120)};
  r.start()};
 const bad='Не получилось включить запись. Нажмите микрофон на клавиатуре и говорите.',begin=()=>{stop();live=true;quiet=0;draw();wd=setTimeout(()=>live&&halt(bad,1),20000);try{listen()}catch{halt(bad)}};
 b.addEventListener('click',()=>{if(live){halt();const v=area.value.trimEnd();if(v&&!/[.!?…]$/.test(v))area.value=v+'.';if(on())setTimeout(()=>read(['Записано. Нажмите жёлтую кнопку Сохранить.']),400)}else begin()});draw();if(auto)begin();return()=>{if(live)halt('',1)}}
const box=()=>SR?`<div class="mic"><button type="button" class="b big">${mc}<span></span></button><p class="sub" role="status"></p></div>`:IOS?`<div class="mic"><p class="kb">${mc}<span>Нажмите на поле, потом на микрофон внизу клавиатуры, и говорите. Слова сами станут текстом.</span></p></div>`:'';
return{start,say:t=>read(t),bar,small,opened,stop,dictate,box,on,mode,tour:()=>{tour=on()},sr:!!SR,_:{parts,card}}})();
