import asyncio,sys,time,base64,os
from playwright.async_api import async_playwright
from sh import ARG
INIT="""(()=>{const RP=performance.now.bind(performance),RR=requestAnimationFrame.bind(window),RS=setTimeout.bind(window),RC=clearTimeout.bind(window);let on=false,T=0,Q=[],TM=[],id=1e6;
performance.now=()=>on?T:RP();window.requestAnimationFrame=f=>{if(!on)return RR(f);Q.push(f);return ++id};
window.setTimeout=(f,d=0,...a)=>{if(!on)return RS(f,d,...a);TM.push({i:++id,t:T+Math.max(1,d),f,a});return id};window.clearTimeout=i=>{if(i>1e6)TM=TM.filter(x=>x.i!=i);else RC(i)};
window.__film=()=>{T=RP();on=true};window.__step=dt=>{const E=T+dt;for(;;){TM.sort((a,b)=>a.t-b.t);const x=TM[0];if(!x||x.t>E)break;TM.shift();T=x.t;typeof x.f=='function'&&x.f(...x.a)}T=E;const q=Q;Q=[];for(const f of q)f(T);
for(const a of document.getAnimations()){try{if(!a.__k){a.pause();a.__k=1}const e=a.effect.getComputedTiming().endTime,c=(a.currentTime||0)+dt;if(c>=e)a.finish();else a.currentTime=c}catch{}}};
localStorage.setItem('rod-q3','1.00')})()"""
class Cam:
    def __init__(s,p):s.p=p
    async def open(s,w,h,dsf,style='',q=None):
        s.d=dsf;s.b=await s.p.chromium.launch(args=ARG);x=await s.b.new_context(viewport=dict(width=w,height=h),device_scale_factor=dsf,has_touch=True,is_mobile=w<800,timezone_id='Asia/Nicosia',locale='ru-RU');g=s.g=await x.new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
        await g.add_init_script(INIT)
        if style:await g.add_init_script(f"localStorage.setItem('rod-style','{style}')")
        async def rt(r):
            t=open('app.film.js').read();await r.fulfill(body=t.replace('function pace(raw,act){','function pace(raw,act){return;'),content_type='text/javascript')
        await g.route('**/app.js',rt)
        async def ra(r):
            import re;t=open('scene.film.js').read();t,n=re.subn(r'antialias:\(devicePixelRatio.{0,70}?\.matches','antialias:!0',t);assert n==1;await r.fulfill(body=t,content_type='text/javascript')
        await g.route('**/scene.js',ra)
        await g.goto('http://localhost:8200/');await g.wait_for_selector('#sty:visible',timeout=60000);await g.wait_for_timeout(5000)
        await g.evaluate("Live.spin(false);window.qsLock=1");
        if q:await g.evaluate(f"Live.S3.quality({q})")
        await g.evaluate("__film()");s.c=await x.new_cdp_session(g);return g
    async def step(s,n=1,dt=1000/60):
        for _ in range(n):await s.g.evaluate(f"Live.wake();__step({dt})")
    async def shot(s,path):
        v=s.g.viewport_size;y=await s.g.evaluate('scrollY');r=await s.c.send('Page.captureScreenshot',dict(format='jpeg',quality=93,clip=dict(x=0,y=y,width=v['width'],height=v['height'],scale=s.d)));open(path,'wb').write(base64.b64decode(r['data']))
