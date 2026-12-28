// просмотр фото: листается пальцем в обе стороны и вниз, после закрытия возвращает ровно туда, где были
const View=(()=>{let D,T,C,LS=[],i=0,on=false,S=new Map(),g=null,busy=null,back=null,pushed=false,skip=false,wt=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>D.querySelector(s),zoomed=()=>(window.visualViewport?.scale||1)>1.02;
const place=(k,d,ax,an)=>{const m=S.get(k);if(!m)return;const n=k-i;m.style.transition=an?'transform .28s cubic-bezier(.22,.7,.25,1)':'none';const v=`calc(${n*100}% + ${n*24+d}px)`;m.style.transform=ax=='y'?`translate3d(0,${v},0)`:`translate3d(${v},0,0)`};
const all=(d,ax,an)=>S.forEach((_,k)=>place(k,d,ax,an));
function render(){for(const[k,m]of S)if(Math.abs(k-i)>1){m.remove();S.delete(k)}
 for(const k of[i,i+1,i-1])if(LS[k]&&!S.has(k)){const b=document.createElement('div'),m=new Image();b.className='vi';m.alt=LS[k].t||'Семейное фото';m.draggable=false;{const L=LS[k];if(L.s&&L.s!=L.u&&innerWidth<720){m.src=L.s;const F=new Image();F.onload=()=>{if(S.get(k)==b)m.src=L.u};F.src=L.u}else m.src=L.u}b.append(m);S.set(k,b);T.append(b)}
 all(0,'x');S.forEach((m,k)=>m.setAttribute('aria-hidden',k!=i));C.textContent=LS[i].t||'';q('.vn').textContent=LS.length>1?`${i+1} из ${LS.length}`:'';q('.vp').hidden=!i;const a=LS[i].act,z=q('.va');z.hidden=!a;z.disabled=false;z.textContent=a?.label||'';delete z.dataset.ok;q('.vx').hidden=i>=LS.length-1}
const settle=()=>{if(busy){clearTimeout(busy.t);const f=busy.f;busy=null;f()}};
function go(n,ax='x'){settle();if(!LS[i+n]){all(0,ax,true);return}
 const f=()=>{i+=n;render()};if(calm)return f();
 S.forEach((m,k)=>{const z=k-i-n,v=`calc(${z*100}% + ${z*24}px)`;m.style.transition='transform .28s cubic-bezier(.22,.7,.25,1)';m.style.transform=ax=='y'?`translate3d(0,${v},0)`:`translate3d(${v},0,0)`});busy={f,t:setTimeout(()=>{busy=null;f()},290)}}
// кнопка под своим снимком: сменить портрет или удалить фото
async function act(){const z=q('.va'),x=LS[i],a=x?.act;if(!a||z.disabled)return;if(a.ask&&!z.dataset.ok){z.dataset.ok=1;z.textContent=a.ask;return}
 if(!a.drop){close();return a.run()}
 z.disabled=true;z.textContent='Удаляем…';try{await a.run()}catch(e){z.disabled=false;delete z.dataset.ok;z.textContent=a.label;C.textContent=e.message;return}
 if(!on)return;settle();const k=LS.indexOf(x);if(k<0)return;LS.splice(k,1);if(!LS.length)return close();if(i>k||i>=LS.length)i--;S.forEach(m=>m.remove());S.clear();render()}
const restore=()=>{if(!back)return;back.els.forEach(([e,y])=>{if(e.scrollTop!=y)e.scrollTop=y});if(Math.abs(scrollY-back.y)>1)scrollTo({top:back.y,behavior:'instant'})};
function hide(){if(!on)return;on=false;settle();g=null;D.close();if(!back.nos)document.documentElement.classList.remove('nos');restore();requestAnimationFrame(()=>{restore();requestAnimationFrame(restore)});S.forEach(m=>m.remove());S.clear()}
function close(){if(!on)return;hide();if(pushed){pushed=false;skip=true;history.back()}}
function build(){D=document.createElement('dialog');D.id='vw';D.setAttribute('aria-label','Просмотр фото');D.innerHTML='<div class="vt"></div><p class="vc"><b></b><span class="vn"></span></p><button class="vp" aria-label="Предыдущее фото"><svg viewBox="0 0 20 20"><path d="M12.500 4l-6 6 6 6"/></svg></button><button class="vx" aria-label="Следующее фото"><svg viewBox="0 0 20 20"><path d="M7.500 4l6 6-6 6"/></svg></button><button class="va"></button><button class="vz">Закрыть</button>';document.body.append(D);T=q('.vt');C=q('.vc b');q('.va').addEventListener('click',act);
 q('.vz').addEventListener('click',close);q('.vz').addEventListener('touchend',e=>{const t=e.changedTouches[0],r=e.currentTarget.getBoundingClientRect();if(t.clientX<r.left-12||t.clientX>r.right+12||t.clientY<r.top-12||t.clientY>r.bottom+12)return;e.preventDefault();close()});q('.vp').addEventListener('click',()=>go(-1));q('.vx').addEventListener('click',()=>go(1));D.addEventListener('cancel',e=>{e.preventDefault();close()});
 D.addEventListener('keydown',e=>{const n={ArrowRight:1,ArrowDown:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}[e.key];if(n){e.preventDefault();go(n,/Up|Down/.test(e.key)?'y':'x')}});
 D.addEventListener('wheel',e=>{if(e.ctrlKey||zoomed())return;e.preventDefault();const d=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(d)<8||e.timeStamp-wt<480)return;wt=e.timeStamp;go(d>0?1:-1,Math.abs(e.deltaY)>Math.abs(e.deltaX)?'y':'x')},{passive:false});
 const ids=new Set();
 T.addEventListener('pointerdown',e=>{ids.add(e.pointerId);if(ids.size>1||zoomed()){if(g){all(0,g.ax||'x',true);g=null}return}settle();g={id:e.pointerId,x:e.clientX,y:e.clientY,ax:'',d:0,tr:[]};try{T.setPointerCapture(e.pointerId)}catch{}});
 T.addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.ax){if(Math.hypot(dx,dy)<8)return;g.ax=Math.abs(dy)>Math.abs(dx)?'y':'x'}let d=g.ax=='y'?dy:dx;if(!LS[i+(d<0?1:-1)])d*=.28;g.d=d;g.tr.push([e.timeStamp,d]);if(g.tr.length>8)g.tr.shift();all(d,g.ax)});
 const end=e=>{ids.delete(e.pointerId);if(!g||e.pointerId!=g.id)return;const{ax,d,tr}=g;g=null;if(!ax)return;const a=tr.find(p=>e.timeStamp-p[0]<120),v=a?(d-a[1])/Math.max(16,e.timeStamp-a[0]):0,sz=ax=='y'?T.clientHeight:T.clientWidth,n=d<0?1:-1;
  if(e.type=='pointerup'&&LS[i+n]&&(Math.abs(d)>Math.min(110,sz*.2)||Math.abs(d)>18&&v*d>0&&Math.abs(v)>.35))go(n,ax);else all(0,ax,true)};
 T.addEventListener('pointerup',end);T.addEventListener('pointercancel',end);window.visualViewport?.addEventListener('resize',()=>D.classList.toggle('zo',zoomed()));
 addEventListener('popstate',()=>{if(skip){skip=false;restore();setTimeout(()=>{restore();history.scrollRestoration='auto'},60);return}if(on){pushed=false;hide();setTimeout(()=>{restore();history.scrollRestoration='auto'},60)}})}
// list: [{u:адрес, t:подпись}], from: нажатая кнопка
function open(list,k,from){if(!D)build();if(on||!list.length)return;const els=[];for(let e=from?.parentElement;e;e=e.parentElement)if(e.scrollTop&&e!=document.documentElement&&e!=document.body)els.push([e,e.scrollTop]);
 const H=document.documentElement;back={y:scrollY,els,nos:H.classList.contains('nos')};LS=list;i=Math.max(0,Math.min(k,list.length-1));on=true;H.classList.add('nos');D.classList.remove('zo');D.showModal();render();
 history.scrollRestoration='manual';history.pushState({ph:1},'');pushed=true}
return{open,close,get on(){return on}}})();

// Снимок показываем только целиком загруженным: при слабой связи вместо обрезанной верхушки видна мягкая заглушка, оборванная загрузка повторяется сама
{const Q='.dc img,.pt img,.alb img,.vi img',A=new Map(),url=(s,k)=>s.replace(/&r=\d+$/,'')+'&r='+k,again=(m,a)=>{a.k++;a.t=performance.now();m.src=url(m.src,a.k)},box=m=>m.closest('button,.vi')||m.parentElement,
 see=m=>{if(A.has(m)||m.classList.contains('ok')||!m.getAttribute('src'))return;if(m.complete&&m.naturalWidth)return done(m);box(m).classList.add('ld');A.set(m,{k:0,t:0,e:0})},
 done=m=>{A.delete(m);m.classList.add('ok');box(m).classList.remove('ld')};
 new MutationObserver(L=>{for(const l of L)for(const n of l.addedNodes)if(n.nodeType==1){if(n.matches(Q))see(n);n.querySelectorAll(Q).forEach(see)}}).observe(document.documentElement,{childList:true,subtree:true});
 addEventListener('load',e=>{const m=e.target;if(m.matches?.(Q))done(m)},true);
 addEventListener('error',e=>{const a=A.get(e.target);if(a)a.e=performance.now()},true);
 setInterval(()=>{if(document.hidden||!A.size)return;const now=performance.now();A.forEach((a,m)=>{if(!m.isConnected)return A.delete(m);if(m.complete&&m.naturalWidth&&!a.e)return done(m);const r=m.getBoundingClientRect();if(!a.e&&(m.loading=='lazy'&&(r.top>innerHeight*1.5||r.bottom<-innerHeight*.5))){a.t=0;return}if(!a.t)a.t=now;
  if(a.e?now-a.e>Math.min(15e3,1500*2**a.k):now-a.t>Math.min(9e4,25e3*(a.k+1))){a.e=0;again(m,a)}})},700);
 for(const t of['online','visibilitychange'])addEventListener(t,()=>{if(!document.hidden)A.forEach((a,m)=>{if(a.e){a.e=0;a.k=0;again(m,a)}})},true)}
// Safari на айфоне иногда перерисовывает только место прежней надписи или картинки, и новая видна обрезанной.
// После смены содержимого окна просим перерисовать его целиком: прозрачность меняется незаметно для глаза и сразу возвращается
{const R=new Map(),go=b=>{if(!b.isConnected)return;b.style.opacity='.999';requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.opacity=''}))},ask=n=>{const b=(n.nodeType==1?n:n.parentElement)?.closest('dialog,#who');if(!b||b.id=='vw')return;clearTimeout(R.get(b));if(!R.has(b))requestAnimationFrame(()=>go(b));R.set(b,setTimeout(()=>{R.delete(b);go(b)},260))};
 new MutationObserver(L=>{for(const l of L)ask(l.target)}).observe(document.documentElement,{childList:true,characterData:true,subtree:true});
 addEventListener('load',e=>{if(e.target.tagName=='IMG')ask(e.target)},true)}
// Кнопка «Назад» на телефоне закрывает открытое окно или карточку, а не уводит с сайта
const Nav=(()=>{let own=false,q=0;const who=()=>document.getElementById('who'),top=()=>[...document.querySelectorAll('dialog[open]')].filter(d=>d.id!='vw').pop(),any=()=>!!top()||!!who()?.classList.contains('open');
if(history.state?.nav)history.replaceState(null,'');
const sync=()=>{q=0;if(View.on)return;const h=history.state?.nav;if(any()&&!h){history.scrollRestoration='manual';history.pushState({nav:1},'')}else if(!any()&&h){own=true;history.back()}},ask=()=>{q||=setTimeout(sync,80)};
addEventListener('popstate',()=>{if(own){own=false;return ask()}if(View.on||history.state)return ask();const d=top();if(d){const b=d.querySelector('[data-bk]');if(b)b.click();else if(d.dispatchEvent(new Event('cancel',{cancelable:true})))d.close()}else if(who()?.classList.contains('open'))document.getElementById('x').click();ask()});
document.addEventListener('DOMContentLoaded',()=>{new MutationObserver(ask).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});new MutationObserver(ask).observe(who(),{attributes:true,attributeFilter:['class']})});return{}})();
