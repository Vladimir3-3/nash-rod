from film import *
import json,math,shutil
F='film/';E=lambda u:u*u*u*(u*(6*u-15)+10);lerp=lambda a,b,u:a+(b-a)*u
def dirn(n):shutil.rmtree(F+n,ignore_errors=True);os.makedirs(F+n);return F+n
HIDE="#ov,.zm,.ui,#ch,#sh,#gms,#sty,#look,#now,.leg,#hint,#toast,.stage::after,.ttl{display:none!important}"
LK=[dict(bg='aurora',pal='ice',fr='circle',rg='kin',se='winter'),dict(bg='nebula',pal='neon',fr='hex',rg='kin',se='summer'),dict(bg='sunset',pal='gem',fr='circle',rg='white',se='autumn'),dict(bg='graph',pal='gold',fr='soft',rg='gold',se='summer'),dict(bg='dawn',pal='past',fr='soft',rg='white',se='spring'),dict(bg='rose',pal='past',fr='circle',rg='white',se='winter')]
async def full(p,only):
    c=Cam(p);g=await c.open(540,960,2);await g.add_style_tag(content=HIDE)
    cam=lambda o:g.evaluate("o=>{Object.assign(Live.cam.goal,o);Object.assign(Live.cam.cur,o)}",o)
    await g.evaluate("Live.home(0);Live.spin(false)");await c.step(20);tree=await g.evaluate("({...Live.cam.goal})")
    await g.evaluate("Live.vil();Live.spin(false)");await c.step(30);vil=await g.evaluate("({...Live.cam.goal})")
    if 's1' in only:
        d=dirn('s1');N=150
        for i in range(N):
            u=E(min(1,max(0,(i-22)/108)));o={k:lerp(vil[k],tree[k],u) for k in tree};o['a']=lerp(tree['a']-95,tree['a']-8,E(i/N)*.75+.25*i/N);o['d']=lerp(vil['d']*.92,tree['d'],u)
            if i==58:await g.evaluate("Live.home(0);Live.spin(false)")
            await cam(o);await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    if 's4' in only:
        d=dirn('s4');await g.evaluate("Live.home(0);Live.spin(false)");n=0
        for k,l in enumerate(LK):
            await g.evaluate("o=>Look.set(o)",l);a0=tree['a']+[0,60,-62,28,-30,12][k];await cam({**tree,'a':a0});await c.step(45)
            for i in range(37):
                u=i/36;await cam({**tree,'a':a0+u*9,'d':tree['d']*(1.0-.06*u),'t':tree['t']+2*u});await c.step();await c.shot(f'{d}/{n:04d}.jpg');n+=1
    if 's9' in only:
        d=dirn('s9');await g.evaluate("Look.set({bg:'aurora',pal:'ice',se:'winter'});Live.vil();Live.spin(false)");await c.step(60)
        for i in range(190):
            u=i/190;await cam({**vil,'a':-30+u*46,'d':lerp(vil['d']*.86,vil['d']*1.12,E(u)),'t':lerp(24,14,E(u)),'y':vil['y']+.5*E(u)});await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    await c.b.close()
async def phone(p,only):
    c=Cam(p);g=await c.open(390,844,2);await g.add_style_tag(content='#toast{display:none!important}');M={}
    rect=lambda sel:g.evaluate("s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}",sel)
    async def run(n,N,f):
        d=dirn(n)
        for i in range(N):
            r=await f(i)
            await c.step();await c.shot(f'{d}/{i:04d}.jpg')
    tree=await g.evaluate("({...Live.cam.goal})");best=None
    if 's2' in only or 's3' in only:
        ix=await g.evaluate("DEMO.items.filter(x=>x.kind=='person').findIndex(x=>x.id=='c1')")
        for a in range(-180,180,12):
            await g.evaluate("a=>{__dbg(a,8);Live.cam.cur.a=a}",a);await c.step(10);n=await g.evaluate("i=>__dbg()[i]",ix);sc=n['f']*2-abs(n['x']-215)/160
            if best is None or sc>best[0]:best=(sc,a)
        A=best[1];print('угол',best)
        async def f2(i):
            u=E(min(1,i/100));await g.evaluate("o=>{Object.assign(Live.cam.goal,o);Object.assign(Live.cam.cur,o)}",dict(a=A+92-92*u,t=6+3*math.sin(u*3.14)))
        await f2(0);await c.step(30);await run('s2',112,f2);await c.step(1)
        n=await g.evaluate("i=>__dbg()[i]",ix);M['s3']=[[14,n['x'],n['y']]]
        async def f3(i):
            if i==18:await g.evaluate("Live.pick('c1')")
            if i==92:await g.evaluate("$('who').classList.add('full')")
            if i>112:await g.evaluate("y=>$('who').scrollTop=y",E(min(1,(i-112)/66))*430)
        await run('s3',184,f3);await g.evaluate("$('who').scrollTop=0;$('x').click();Live.home(0);Live.spin(false)");await c.step(60)
    if 's8' in only:
        await g.evaluate("Look.set({bg:'dawn',pal:'past',se:'spring',fr:'soft',rg:'white'});Look.tab('nm');Look.open(true);Live.spin(false)");await c.step(60)
        W='Ивановы';M['s8']=[]
        async def f8(i):
            js="t=>{const n=document.querySelector('#look [data-nm]');n.value=t;n.dispatchEvent(new Event('input',{bubbles:true}))}"
            if 8<=i<22 and i%2==0:await g.evaluate(js,'Ветровы'[:7-(i-8)//2])
            if 26<=i<=50 and (i-26)%4==0:await g.evaluate(js,W[:(i-26)//4+1])
            for z,fn in((66,'Playfair'),(80,'Marck'),(94,'Forum')):
                if i==z:await g.evaluate("k=>document.querySelector(`#look [data-fn=${k}]`).click()",fn)
        await run('s8',112,f8)
        for z,fn in((62,'Playfair'),(76,'Marck'),(90,'Forum')):M['s8'].append([z,*await rect(f'#look [data-fn={fn}]')])
        await g.evaluate("Look.open(false);Look.set({bg:'night',pal:'kin',se:'winter',fr:'circle',rg:'kin',nm:'Ветровы'})");await c.step(40)
    if 's5' in only:
        await g.evaluate("$('ch').click()");await c.step(30);T='Привет всем! Пирог удался 🥧'.replace(' 🥧','');M['s5']=[[62,*await rect('#chat .snd')]]
        async def f5(i):
            if 8<=i<60:
                k=min(len(T),int((i-8)/2)+1);await g.evaluate("t=>{const n=document.querySelector('#chat textarea');n.value=t;n.dispatchEvent(new Event('input'))}",T[:k])
            if i==66:await g.evaluate("document.querySelector('#chat form').requestSubmit()")
            if i==94:
                for _ in range(14):await c.step(8);await g.wait_for_timeout(15)
        await run('s5',148,f5);await g.evaluate("document.querySelector('#chat [data-x]').click()");await c.step(10)
    if 's6' in only:
        await g.evaluate("$('gms').click()");await c.step(5);await g.wait_for_timeout(200);await c.step(5);await g.evaluate("document.querySelector('#game [data-g=\"1\"]').click()");await c.step(5);await g.wait_for_timeout(200);await c.step(30)
        sq=lambda s:(ord(s[0])-97)+(int(s[1])-1)*8
        M['s6']=[[24,*await rect(f'#game [data-q="{sq("c1")}"]')],[46,*await rect(f'#game [data-q="{sq("g5")}"]')]]
        async def f6(i):
            if i==28:await g.evaluate("q=>document.querySelector(`#game [data-q=\"${q}\"]`).click()",sq('c1'))
            if i==50:await g.evaluate("q=>document.querySelector(`#game [data-q=\"${q}\"]`).click()",sq('g5'));await g.wait_for_timeout(120)
            if i==84:
                for _ in range(60):
                    await c.step(3);await g.wait_for_timeout(8)
                    if await g.evaluate("document.querySelector('#game .stt').textContent.includes('Ваш ход')"):break
        await run('s6',148,f6);await g.evaluate("document.querySelector('#game [data-x]').click()");await c.step(10)
    if 's7' in only:
        await g.evaluate("document.querySelectorAll('.alb img').forEach(i=>i.loading='eager')");y=await g.evaluate("(()=>{const r=document.querySelector('.alb').getBoundingClientRect();return r.top+scrollY})()");await g.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y-130);await g.wait_for_timeout(1500);await c.step(10)
        async def f7(i):
            u=E(min(1,i/76));await g.evaluate("y=>scrollTo({top:y,behavior:'instant'})",y-130+u*430)
            if i==84:M['s7']=[[82,*await rect('.alb figure [data-i=\"img/f8\"]')]]
            if i==88:await g.evaluate("document.querySelector('.alb [data-i=\"img/f8\"]').click()");await g.wait_for_timeout(300)
        await run('s7',148,f7)
    try:o=json.load(open(F+'taps.json'))
    except Exception:o={}
    o.update(M);json.dump(o,open(F+'taps.json','w'));await c.b.close()
async def main():
    only=sys.argv[1].split(',')
    async with async_playwright() as p:
        if set(only)&{'s1','s4','s9'}:await full(p,only)
        if set(only)-{'s1','s4','s9'}:await phone(p,only)
asyncio.run(main())
