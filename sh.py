import asyncio,sys
from playwright.async_api import async_playwright
ARG=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
async def page(p,w,h,s=1,style=None):
    b=await p.chromium.launch(args=ARG);x=await b.new_context(viewport=dict(width=w,height=h),device_scale_factor=s,has_touch=w<700,is_mobile=w<700,timezone_id='Asia/Nicosia',locale='ru-RU');g=await x.new_page()
    g.on('pageerror',lambda e:print('ERR',str(e)[:400],(e.stack or '')[:300]));g.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and 'swiftshader' not in m.text.lower() and print('CON',m.text[:200]))
    if style:await g.add_init_script(f"localStorage.getItem('rod-style')||localStorage.setItem('rod-style','{style}')")
    await g.add_init_script("localStorage.setItem('rod-q2','1.00')")
    await g.goto('http://localhost:8200/');await g.wait_for_selector('#sty:visible',timeout=60000);return b,g
