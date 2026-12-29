import cv2,numpy as np,json,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont
W,H=1080,1920;F='film/n/';TP=json.load(open(F+'taps.json'));E=lambda u:(lambda u:1-(1-u)**3)(min(1,max(0,u)));S=lambda u:(lambda u:u*u*(3-2*u))(min(1,max(0,u)))
rd=lambda s,i:cv2.imread(f'{F}{s}/{int(i):04d}.jpg')
def font(n,s):return ImageFont.truetype({'F':'ff/Forum-Regular.ttf','O':'ff/Onest.ttf'}[n],s)
def word(t,s,n='F',col=(255,255,255)):
    f=font(n,s);b=f.getbbox(t);p=26;im=Image.new('RGBA',(b[2]+2*p,int(s*1.35)+2*p),(0,0,0,0));d=ImageDraw.Draw(im);d.text((p,p),t,(4,6,16,255),f);sh=cv2.GaussianBlur(np.asarray(im)[...,3].astype(np.float32),(0,0),9);im=Image.new('RGBA',im.size,(0,0,0,0));ImageDraw.Draw(im).text((p,p),t,col+(255,),f)
    a=np.asarray(im).astype(np.float32);A=a[...,3]/255;B=np.clip(sh/255*.85,0,1);al=A+B*(1-A);rgb=np.stack([(a[...,2-k]*A+np.array([14,7,5])[k]*B*(1-A))/np.maximum(al,1e-3) for k in range(3)],2);return rgb,al,b[2]
class Cap:
    def __init__(s,lines,size=92,n='F',y=170,lh=1.12,step=4,col=(255,255,255)):
        s.w=[];k=0;f=font(n,size);sp=f.getlength(' ')
        for r,l in enumerate(lines):
            ws=[word(t,size,n,col) for t in l.split()];tw=sum(z[2] for z in ws)+sp*(len(ws)-1);x=(W-tw)/2
            for z in ws:s.w.append((z,x,y+r*size*lh,k*step));x+=z[2]+sp;k+=1
    def put(s,o,i,out=None):
        for(rgb,al,_),x,y,d in s.w:
            u=E((i-d)/22);v=1 if out is None else 1-S((i-out)/16)
            if u*v<=.004:continue
            yy=int(round(y-26+26*(1-u)-10*(1-v)));xx=int(round(x-26));h,w=al.shape;x0,y0=max(0,xx),max(0,yy);x1,y1=min(W,xx+w),min(H,yy+h);a=(al[y0-yy:y1-yy,x0-xx:x1-xx]*u*v)[...,None];g=o[y0:y1,x0:x1];g[:]=(g*(1-a)+rgb[y0-yy:y1-yy,x0-xx:x1-xx]*a).astype(np.uint8)
yy=np.arange(H,dtype=np.float32)[:,None,None]
def scrim(o,k=.6,h=520):o[:h]=(o[:h]*(1-k*(1-yy[:h]/h)**1.2)).astype(np.uint8)
# телефон
PW,PH=780,1688;BZ=20;BW,BH=PW+2*BZ,PH+2*BZ
def rr(w,h,r,p=0):
    k=2;m=Image.new('L',((w+2*p)*k,(h+2*p)*k),0);ImageDraw.Draw(m).rounded_rectangle((p*k,p*k,(w+p)*k-1,(h+p)*k-1),r*k,fill=255);return np.asarray(m.resize((w+2*p,h+2*p),Image.LANCZOS))
SM=(rr(PW,PH,92)/255.)[...,None].astype(np.float32);BM=rr(BW,BH,110);PD=90
body=np.zeros((BH,BW,3),np.float32);g=np.linspace(0,1,BW)[None,:,None];body[:]=np.array([58,50,46]);body+=np.abs(np.sin(g*3.1))*-22+18;inn=rr(BW-8,BH-8,106,4)/255.;body=body*(1-inn[...,None])+np.array([12,9,8])*inn[...,None]
shd=cv2.GaussianBlur(cv2.copyMakeBorder(BM,PD,PD,PD,PD,cv2.BORDER_CONSTANT),(0,0),34).astype(np.float32)/255
def phone(o,scr,cx,cy,sc,yaw,pit=0,al=1):
    b=body.copy();b[BZ:BZ+PH,BZ:BZ+PW]=b[BZ:BZ+PH,BZ:BZ+PW]*(1-SM)+scr*SM
    a,c=math.radians(yaw),math.radians(pit);D=3400
    def pr(x,y,z=0):
        X=x*math.cos(a)+z*math.sin(a);Z=-x*math.sin(a)+z*math.cos(a);Y=y*math.cos(c)-Z*math.sin(c);Z=y*math.sin(c)+Z*math.cos(c);k=D/(D+Z);return[cx+X*k*sc,cy+Y*k*sc]
    hw,hh=BW/2,BH/2;d=np.float32([pr(-hw,-hh),pr(hw,-hh),pr(hw,hh),pr(-hw,hh)]);M=cv2.getPerspectiveTransform(np.float32([[0,0],[BW,0],[BW,BH],[0,BH]]),d)
    Q=M@np.array([[1,0,-PD],[0,1,-PD],[0,0,1]],float);s=cv2.warpPerspective(shd,Q,(W,H),flags=cv2.INTER_LINEAR);s=np.roll(s,46,0);s[:46]=0
    p=cv2.warpPerspective(b.astype(np.uint8),M,(W,H),flags=cv2.INTER_LINEAR);m=cv2.warpPerspective(BM,M,(W,H),flags=cv2.INTER_LINEAR).astype(np.float32)/255*al
    f=o.astype(np.float32)*(1-.62*al*s[...,None])*(1-m[...,None])+p*m[...,None];o[:]=f.astype(np.uint8)
def tapd(sc,x,y,k):
    if k<-5 or k>16:return
    x,y=int(x*2),int(y*2);q=sc.copy()
    if k<=6:
        a=.5*S((k+5)/5);cv2.circle(q,(x,y),int(46-8*S((k+5)/6)),(255,255,255),-1,cv2.LINE_AA);sc[:]=cv2.addWeighted(q,a,sc,1-a,0)
    if k>=0:
        q=sc.copy();u=E(k/16);cv2.circle(q,(x,y),int(40+80*u),(255,255,255),5,cv2.LINE_AA);a=.75*(1-u);sc[:]=cv2.addWeighted(q,a,sc,1-a,0)
def bgk(s,i,k=.62):
    a=cv2.resize(rd(s,i),(135,240),interpolation=cv2.INTER_AREA);a=cv2.GaussianBlur(a,(0,0),7).astype(np.float32);m=a.mean(2,keepdims=True);a=np.clip((m+(a-m)*1.5)*k,0,255);return a.astype(np.uint8)
def bgd(b,i):z=1.25+.0012*i;w,h=int(W*z),int(H*z);q=cv2.resize(b,(w,h),interpolation=cv2.INTER_CUBIC);x=(w-W)//2+int(26*math.sin(i/60));y=(h-H)//2;return q[y:y+H,x:x+W].copy()
C=dict(a=Cap(['У каждой семьи','своё небо'],108,y=250),t=Cap(['Наш род'],190,y=165),s2=Cap(['Пять поколений','на одном острове']),s3=Cap(['За каждым лицом','живая история']),s8=Cap(['Ваша фамилия','и ваш почерк']),s5=Cap(['Свой чат','только для родных']),s6=Cap(['Шахматы с дедушкой','через моря']),s7=Cap(['Письма и рецепты','не потеряются']),s4=Cap(['Ваш стиль','в один тап'],104,y=105),e=Cap(['Наш род'],210,y=330,step=6),e2=Cap(['Семейное древо, в котором живут'],58,'F',y=575,step=3),d=Cap(['Семья в ролике выдумана,','портреты созданы искусственным интеллектом'],32,'O',y=1775,step=0,lh=1.35,col=(214,222,236)))
LN=[Cap([t],70,y=1640,step=4) for t in('Северное сияние','Туманность','Закат','Графит и золото','Весенний рассвет')]
PHN={'s2':(270,135,('s1',540,.55),1),'s3':(405,225,('s1',400,.6),-1),'s8':(967.5,180,('s44',60,.62),1),'s5':(1147.5,180,('s40',60,.5),-1),'s6':(1327.5,180,('s43',60,.9),1),'s7':(1507.5,202.5,('s41',60,.5),-1)}
PHN={k:(a,l,bgk(*b),g) for k,(a,l,b,g) in PHN.items()}
S4=630;S9=1710;END=1980
def raw(x):# x: время в долях 1/30 с, снято 60 кадров в секунду
    if x<270:
        o=rd('s1',min(569,x*2));scrim(o,.6*max(S(x/30)*(1-S((x-118)/26)),S((x-196)/26)),760);C['a'].put(o,x-16,100);C['t'].put(o,x-204)
        return (o*S(x/24)).astype(np.uint8) if x<24 else o
    if S4<=x<967.5:
        i=x-S4;k,j=divmod(i,67.5);k=int(k);o=rd(f's4{k}',min(171,j*2+(24 if k else 0)));scrim(o,.55)
        if k and j<12:q=rd(f's4{k-1}',min(171,(67.5+j)*2+(24 if k>1 else 0)));scrim(q,.55);o=cv2.addWeighted(q,1-S(j/12),o,S(j/12),0)
        b=o[1420:];b[:]=(b*(1-.5*np.clip(yy[:500]/260,0,1))).astype(np.uint8);C['s4'].put(o,i-10);LN[k].put(o,j-8,48 if k<4 else None);return o
    if x>=S9:
        i=x-S9;o=rd('s9',min(559,i*2));scrim(o,.62*S((i-26)/40),1000);C['e'].put(o,i-36);C['e2'].put(o,i-74);b=o[1620:];b[:]=(b*(1-.6*S((i-90)/30)*np.clip(yy[:300]/160,0,1))).astype(np.uint8);C['d'].put(o,i-98);f=1-S((i-240)/28);return (o*f).astype(np.uint8) if f<1 else o
    for s,(a,l,bg,sg) in PHN.items():
        if a<=x<a+l:
            i=x-a;o=bgd(bg,i);sc=rd(s,i*2).copy()
            for t,X,Y in TP.get(s,[]):tapd(sc,X,Y,(i-t)*.8)
            z=.835+.008*i/l;cy=1165
            if s=='s7':q=S((i-120)/40);z+=.10*q;cy+=92*q
            if s=='s6':q=S(i/70);z+=.05*q;cy+=48*q
            u=E(i/46);phone(o,sc.astype(np.float32),W/2,cy+46*(1-u),z,sg*(-9*(1-u)+3*math.sin(i/62)),1.8*math.sin(i/80));scrim(o,.35,430);C[s].put(o,i-10);return o
CUT=[270,405,630,967.5,1147.5,1327.5,1507.5,1710];_c={}
def frame(n):
    x=n/2;o=raw(x)
    for c in CUT:
        if c<=x<c+13:
            if c not in _c:_c.clear();_c[c]=raw(c-.5)
            q=S((x-c)/13);return cv2.addWeighted(_c[c],1-q,o,q,0)
    return o
if __name__=='__main__':
    if len(sys.argv)>1:
        L=[cv2.resize(frame(int(float(x)*2)),(270,480),interpolation=cv2.INTER_AREA) for x in sys.argv[1].split(',')]
        while len(L)%7:L.append(L[0]*0)
        cv2.imwrite('m.png',np.vstack([np.hstack(L[k:k+7]) for k in range(0,len(L),7)]))
    else:
        p=subprocess.Popen('ffmpeg -y -loglevel error -f rawvideo -pix_fmt bgr24 -s 1080x1920 -r 60 -i - -i film/m2.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -vf scale=out_color_matrix=bt709:out_range=tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -pix_fmt yuv420p -c:a aac -b:a 224k -movflags +faststart film/tmp2.mp4'.split(),stdin=subprocess.PIPE)
        for n in range(3960):p.stdin.write(frame(n).tobytes())
        p.stdin.close();print(p.wait())
