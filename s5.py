from film import *
async def main():
    async with async_playwright() as p:
        c=Cam(p);g=await c.open(1280,800,1.25);await g.add_style_tag(content="#nd,#ov,.ttl,.zm,.ui,#ch,#sh,#gms,#sty,#look,#now,.leg,#hint,#toast,.stage::after{display:none!important}")
        await g.evaluate("Live.vil();Live.spin(false)");await c.step(40,33);v=await g.evaluate("({...Live.cam.goal})")
        for i,(se,bg,a) in enumerate([('winter','aurora',20),('spring','dawn',100),('summer','night',200),('autumn','sunset',290)]):
            await g.evaluate(f"Look.set({{se:'{se}',bg:'{bg}'}})");await c.step(40,33);await g.evaluate("o=>{Object.assign(Live.cam.goal,o);Object.assign(Live.cam.cur,o)}",{**v,'a':a,'t':17,'d':8.6});await c.step(3);await c.shot(f'out/img/v{i+1}.jpg')
        await c.b.close()
asyncio.run(main())
