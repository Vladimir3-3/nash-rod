from film import *
import json,math,shutil
F='film/n/';os.makedirs(F,exist_ok=True);E=lambda u:(lambda u:u*u*u*(u*(6*u-15)+10))(min(1,max(0,u)));lerp=lambda a,b,u:a+(b-a)*u
def dirn(n):shutil.rmtree(F+n,ignore_errors=True);os.makedirs(F+n);return F+n
HIDE="#ov,.zm,.ui,#ch,#sh,#gms,#sty,#look,#now,.leg,#hint,#toast,.stage::after,.ttl{display:none!important}"
LK=[dict(bg='aurora',pal='ice',fr='circle',rg='kin',se='winter'),dict(bg='nebula',pal='neon',fr='hex',rg='kin',se='summer'),dict(bg='sunset',pal='gem',fr='circle',rg='white',se='autumn'),dict(bg='graph',pal='gold',fr='soft',rg='gold',se='summer'),dict(bg='dawn',pal='past',fr='soft',rg='white',se='spring')]
async def big(c,n=3):
    for _ in range(n):await c.step(10,33)
async def full(p,only):
    c=Cam(p);g=await c.open(540,960,2);await g.add_style_tag(content=HIDE)
    cam=lambda o:g.evaluate("o=>{Object.assign(Live.cam.goal,o);Object.assign(Live.cam.cur,o)}",o)
    await g.evaluate("Live.home(0);Live.spin(false)");await big(c);tree=await g.evaluate("({...Live.cam.goal})");await g.evaluate("Live.vil();Live.spin(false)");await big(c);vil=await g.evaluate("({...Live.cam.goal})")
    if 's1' in only:
        d=dirn('s1');N=570
        for i in range(N):
            t=i/60;u=E((t-3.3)/5.2);o={k:lerp(vil[k],tree[k],u) for k in tree};o['a']=tree['a']-52+t*5.6;o['d']=lerp(vil['d']*(.74+.05*t),tree['d'],u);o['t']=lerp(19,tree['t'],u)
            if i==int(60*4.6):await g.evaluate("Live.home(0);Live.spin(false)")
            await cam(o);await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    if 's4' in only:
        await g.evaluate("Live.home(0);Live.spin(false)")
        for k,l in enumerate(LK):
            d=dirn(f's4{k}');await g.evaluate("o=>Look.set(o)",l);a0=tree['a']+[0,60,-62,28,-30][k];await cam({**tree,'a':a0});await big(c,5)
            for i in range(172):
                u=i/172;await cam({**tree,'a':a0+u*8,'d':tree['d']*(1-.05*u),'t':tree['t']+1.5*u});await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    if 's9' in only:
        d=dirn('s9');await g.evaluate("Look.set({bg:'aurora',pal:'ice',se:'winter'});Live.vil();Live.spin(false)");await big(c,6)
        for i in range(560):
            u=i/560;await cam({**vil,'a':-26+u*40,'d':lerp(vil['d']*.78,vil['d']*1.16,E(u)*.6+u*.4),'t':lerp(21,13,u),'y':vil['y']+.5*u});await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    await c.b.close()
async def phone(p,only):
    c=Cam(p);g=await c.open(390,844,2);M={};await g.add_style_tag(content='#toast{display:none!important}')
    rect=lambda sel:g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}",sel);S=lambda f:int(f*2)
    async def run(n,N,f):
        d=dirn(n)
        for i in range(N):await f(i);await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    if set(only)&{'s2','s3'}:
        ix=await g.evaluate("DEMO.items.filter(x=>x.kind=='person').findIndex(x=>x.id=='c1')");A=72
        async def f2(i):await g.evaluate("o=>{Object.assign(Live.cam.goal,o);Object.assign(Live.cam.cur,o)}",dict(a=A+58-58*(1-(1-min(1,i/300))**2),t=7))
        await f2(0);await big(c);await run('s2',306,f2)
        n=await g.evaluate("i=>__dbg()[i]",ix);M['s3']=[[24,n['x'],n['y']]]
        async def f3(i):
            if i==S(28):await g.evaluate("Live.pick('c1')")
            if i==S(108):await g.evaluate("$('who').classList.add('full')")
            if i>S(132):await g.evaluate("y=>$('who').scrollTop=y",E((i-S(132))/S(88))*430)
        await run('s3',486,f3);await g.evaluate("$('who').scrollTop=0;$('x').click();Live.home(0);Live.spin(false)");await big(c,5)
    if 's8' in only:
        await g.evaluate("Look.set({bg:'dawn',pal:'past',se:'spring',fr:'soft',rg:'white'});Look.tab('nm');Look.open(true);Live.spin(false)");await big(c,5);W='Ивановы';M['s8']=[]
        js="t=>{const n=document.querySelector('#look [data-nm]');n.value=t;n.dispatchEvent(new Event('input',{bubbles:true}))}"
        async def f8(i):
            if 40<=i<82 and i%6==4:await g.evaluate(js,'Ветровы'[:7-(i-40)//6-1])
            if 96<=i<=150 and (i-96)%9==0:await g.evaluate(js,W[:(i-96)//9+1])
            for z,fn in((196,'Playfair'),(240,'Marck'),(284,'Forum')):
                if i==z:await g.evaluate("k=>document.querySelector(`#look [data-fn=${k}]`).click()",fn)
        await run('s8',396,f8)
        for z,fn in((95,'Playfair'),(117,'Marck'),(139,'Forum')):M['s8'].append([z,*await rect(f'#look [data-fn={fn}]')])
        await g.evaluate("Look.open(false);Look.set({bg:'night',pal:'kin',se:'winter',fr:'circle',rg:'kin',nm:'Ветровы'})");await big(c,4)
    if 's5' in only:
        await g.evaluate("$('ch').click()");await big(c);T='Привет всем! Пирог удался';M['s5']=[[92,*await rect('#chat .snd')]]
        async def f5(i):
            if 30<=i<=160 and (i-30)%5==0:await g.evaluate("t=>{const n=document.querySelector('#chat textarea');n.value=t;n.dispatchEvent(new Event('input'))}",T[:(i-30)//5+1])
            if i==192:await g.evaluate("document.querySelector('#chat form').requestSubmit()")
            if i==262:
                for _ in range(60):
                    await c.step(4,33);await g.wait_for_timeout(8)
                    if await g.evaluate("/Как хорошо сказано/.test(document.querySelector('#chat').textContent)"):break
        await run('s5',396,f5);await g.evaluate("document.querySelector('#chat [data-x]').click()");await big(c,1)
    if 's6' in only:
        await g.evaluate("$('gms').click()");await c.step(5);await g.wait_for_timeout(200);await c.step(5);await g.evaluate("document.querySelector('#game [data-g=\"1\"]').click()");await c.step(5);await g.wait_for_timeout(200);await big(c,4)
        sq=lambda s:(ord(s[0])-97)+(int(s[1])-1)*8;M['s6']=[[34,*await rect(f'#game [data-q="{sq("c1")}"]')],[70,*await rect(f'#game [data-q="{sq("g5")}"]')]]
        async def f6(i):
            if i==72:await g.evaluate("q=>document.querySelector(`#game [data-q=\"${q}\"]`).click()",sq('c1'))
            if i==144:await g.evaluate("q=>document.querySelector(`#game [data-q=\"${q}\"]`).click()",sq('g5'));await g.wait_for_timeout(120)
            if i==246:
                for _ in range(90):
                    await c.step(3,33);await g.wait_for_timeout(8)
                    if await g.evaluate("document.querySelector('#game .stt').textContent.includes('Ваш ход')"):break
        await run('s6',396,f6);await g.evaluate("document.querySelector('#game [data-x]').click()");await big(c,1)
    if 's7' in only:
        await g.evaluate("document.querySelectorAll('.alb img').forEach(i=>i.loading='eager')");y=await g.evaluate("(()=>{const r=document.querySelector('.alb').getBoundingClientRect();return r.top+scrollY})()");await g.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y-130);await g.wait_for_timeout(1500);await big(c,1)
        async def f7(i):
            await g.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y-130+E((i-20)/190)*400)
            if i==222:M['s7']=[[114,*await rect('.alb figure [data-i=\"img/f8\"]')]]
            if i==236:await g.evaluate("document.querySelector('.alb [data-i=\"img/f8\"]').click()");await g.wait_for_timeout(300)
        await run('s7',440,f7)
    try:o=json.load(open(F+'taps.json'))
    except Exception:o={}
    o.update(M);json.dump(o,open(F+'taps.json','w'));await c.b.close()
async def main():
    only=sys.argv[1].split(',')
    async with async_playwright() as p:
        if set(only)&{'s1','s4','s9'}:await full(p,only)
        if set(only)-{'s1','s4','s9'}:await phone(p,only)
asyncio.run(main())
