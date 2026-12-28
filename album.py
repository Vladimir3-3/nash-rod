import cv2,numpy as np,json,pickle
from PIL import Image,ImageDraw,ImageFont,ImageFilter
F=pickle.load(open('fce.pkl','rb'));OUT='out/img/';rng=np.random.default_rng(3)
def fnt(n,s,w=None):
    f=ImageFont.truetype(f'ff/{n}.ttf',s)
    if w:
        try:f.set_variation_by_axes([w])
        except Exception:pass
    return f
P=lambda a:Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB))
def noise(w,h,s,a):return cv2.resize(rng.normal(0,1,(max(2,h//s),max(2,w//s))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)*a
def tex(w,h,c,a=6):
    b=np.full((h,w,3),c,np.float32);n=noise(w,h,1,a*.5)+noise(w,h,6,a*.6)+noise(w,h,90,a);return Image.fromarray(np.clip(b+n[...,None],0,255).astype(np.uint8))
def wood(w,h):
    y,x=np.mgrid[0:h,0:w].astype(np.float32);n=cv2.GaussianBlur(noise(w,h,40,1),(0,0),30)*26;g=np.sin((y+n*3+np.sin(x/190)*7)/7.5)*5+noise(w,h,1,2.5)+np.sin((y+n*5)/53)*9;g-=((y%168)<3)*46
    return Image.fromarray(np.clip(np.stack([92+g,62+g*.85,42+g*.7],2),0,255).astype(np.uint8))
def crop(k,w,h,z=1.):# лицо держим в верхней трети
    im=P(F[k]);W,H=im.size;r=w/h;cw=min(W,H*r)*z;ch=cw/r;x=(W-cw)/2;y=max(0,(H-ch)*.18) if H>=ch else 0;return im.crop((int(x),int(y),int(x+cw),int(y+ch))).resize((w,h),Image.LANCZOS)
def shadow(bg,im,x,y,ang=0,bl=16,op=150):
    im=im.convert('RGBA').rotate(ang,expand=True,resample=Image.BICUBIC);s=Image.new('RGBA',(im.width+120,im.height+120));a=im.split()[3].point(lambda v:v*op//255);s.paste((8,5,3,255),(60,72),a);s=s.filter(ImageFilter.GaussianBlur(bl));bg.paste(s,(int(x-60),int(y-60)),s);bg.paste(im,(int(x),int(y)),im)
def polar(k,w,cap,f=None,sep=0):
    h=int(w*1.02);o=tex(w+36,h+100,(247,243,234),3);o.paste(crop(k,w,h) if isinstance(k,str) else k.resize((w,h),Image.LANCZOS),(18,18));d=ImageDraw.Draw(o);d.text((o.width/2,h+58),cap,(52,48,58),f or fnt('Caveat',44,600),anchor='mm');return o
def corners(o,s=34):
    d=ImageDraw.Draw(o);w,h=o.size;c=(30,24,20)
    for q in([(0,0),(s,0),(0,s)],[(w,0),(w-s,0),(w,s)],[(0,h),(s,h),(0,h-s)],[(w,h),(w-s,h),(w,h-s)]):d.polygon(q,c)
    return o
def pair(a,b,cap,fn,col=(47,30,28)):
    W,H=1500,1080;g=tex(W,H,col,7);A,B=[corners(im) for im in(crop(a,560,720),crop(b,560,720))]
    for im,x in((A,150),(B,790)):
        z=tex(im.width+44,im.height+44,(238,228,206),4);z.paste(im,(22,22));shadow(g,z,x-22,88,0,20)
    ImageDraw.Draw(g).text((W/2,968),cap,(230,206,160),fnt('MarckScript-Regular',62),anchor='mm');g.save(OUT+fn+'.jpg',quality=88)
pair('a1','a2','Игнат и Марфа, село Култук','f1');pair('b1','b2','Николай и Анна, серебряная свадьба','f2',(30,38,48));pair('b4','b3','Павел и Вера, кедровая аллея','f3',(34,42,34));pair('e2','e1','Марк и Полина, два билета в соседние вагоны','f4',(40,30,52))
# стол с карточками
def table(ks,fn,seed,title,W=1800,H=1240):
    g=wood(W,H);r=np.random.default_rng(seed);n=len(ks);cols=5 if n>8 else 4;rows=-(-n//cols);cw,ch=W/cols,(H-70)/rows
    for z,(k,c) in enumerate(ks):
        w=int(min(cw*.82,ch*.66));p=polar(k,w,c,fnt('Caveat',int(w*.17),600));q=z//cols;m=min(cols,n-q*cols);x=(W-m*cw)/2+(z%cols+.5)*cw;y=35+(q+.5)*ch;a=float(r.uniform(-9,9));e=p.convert('RGBA').rotate(a,expand=True);shadow(g,p,x-e.width/2+r.uniform(-14,14),y-e.height/2+r.uniform(-10,10),a,18)
    g.save(OUT+fn+'.jpg',quality=87)
table([('c1','дедушка'),('c2','бабушка Лена'),('d1','папа'),('d2','мама'),('e1','Полина'),('e2','Марк'),('d3','тётя Наташа'),('d4','Эрик'),('e4','София'),('e3','Илья')],'f5',4,'')
table([('c3','Тамара'),('c4','Борис'),('d5','Дима'),('d6','Марина'),('e8','Ева'),('e6','Артём'),('e7','Даша'),('d7','Аня'),('d8','Гриша'),('e9','Варя')],'f6',8,'')
table([('c10','Юрий'),('c11','Светлана'),('d14','Максим'),('d15','Вероника'),('e14','Рома'),('d16','Кирилл')],'f7',11,'',1600,1180)
# письмо и рецепт
def sheet(fn,lines,title=None,W=1200,H=1500,c=(238,222,190),ink=(44,46,88),rule=True,sz=52):
    g=wood(W+260,H+220);o=tex(W,H,c,8);d=ImageDraw.Draw(o,'RGBA')
    if rule:
        for y in range(190,H-60,74):d.line((60,y,W-60,y),(110,120,160,46),2)
        d.line((130,40,130,H-40),(190,80,70,70),2)
    for x in(W//2,):
        d.line((x,0,x,H),(120,95,60,40),3)
    d.line((0,H//2,W,H//2),(120,95,60,44),4);y=172
    y=250 if title else y
    if title:d.text((W/2,112),title,ink+(255,),fnt('MarckScript-Regular',72),anchor='mm')
    f=fnt('Caveat',sz+8,500)
    for l in lines:d.text((160,y),l,ink+(232,),f,anchor='ls');y+=74
    b=np.asarray(o).astype(np.float32);yy,xx=np.mgrid[0:H,0:W];e=np.minimum(np.minimum(xx,W-xx),np.minimum(yy,H-yy));b*=(1-.2*np.exp(-e/46))[...,None];shadow(g,Image.fromarray(b.astype(np.uint8)),130,90,-1.6,26);g.save(OUT+fn+'.jpg',quality=87)
sheet('f8',['Здравствуй, Аннушка!','','Пишу тебе с разъезда у самой воды.','Ночью шли вдоль озера, луна такая,','что фонарь не нужен. Считал тоннели','и на каждый загадывал желание.','Все они про тебя, так что выбирать','не пришлось.','','Песню твою пою в кабине. Помощник','уже знает слова и подпевает мимо.','','Буду в субботу с утренним. Поставь','самовар, я привезу омуля и новости.','','','                             Твой Николай'],'')
sheet('f9',['Тесто: муки 3 стакана, масла 200 г,','сметаны стакан, сахару две ложки,','соли щепоть. Вымесить и на холод.','','Начинка: брусники 4 стакана, сахару','стакан, ложка крахмала.','','Печь, пока не зарумянится и не станет','пахнуть на весь двор. Это минут сорок.','','Первый кусок тому, кто приехал','издалека.'],'Брусничный пирог',1200,1080,(244,232,206),(92,44,40))
