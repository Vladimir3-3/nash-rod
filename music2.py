import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
R=48000;B=.75;L=66.0;N=int(R*(L+.2));rng=np.random.default_rng(5);mix=np.zeros((N,2));wet=np.zeros((N,2))
f=lambda m:440*2**((m-69)/12)
def lp(x,c,o=2):return sosfilt(butter(o,c,'low',fs=R,output='sos'),x)
def hp(x,c,o=2):return sosfilt(butter(o,c,'high',fs=R,output='sos'),x)
def add(x,t,g=1,p=0,w=.3):
    i=int(t*R);x=x[:max(0,N-i)];s=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*g*1.3;mix[i:i+len(x)]+=s;wet[i:i+len(x)]+=s*w
def piano(m,v=1,d=2.6):
    t=np.arange(int(d*R))/R;y=0
    for k,a in enumerate([1,.42,.2,.1,.05]):y=y+a*np.sin(2*np.pi*f(m)*(k+1)*np.sqrt(1+.0004*(k+1)**2)*t)*np.exp(-t*(1.5+k*1.3+(m-60)*.02))
    y+=.05*lp(rng.normal(0,1,len(t)),1800)*np.exp(-t*60);return lp(y*np.minimum(1,t/.004),2600+1800*v)*v
def bell(m,d=2.4):
    t=np.arange(int(d*R))/R;return(np.sin(2*np.pi*f(m)*t+1.6*np.exp(-t*5)*np.sin(2*np.pi*f(m)*3.01*t))*np.exp(-t*2.6)+.3*np.sin(2*np.pi*f(m)*2*t)*np.exp(-t*4))*np.minimum(1,t/.002)
def pad(ms,d,c=900):
    t=np.arange(int((d+.9)*R))/R;y=0
    for m in ms:
        for de in(-.07,.0,.06):y=y+((t*f(m+de)+rng.random())%1*2-1)
    e=np.minimum(1,t/.55)*np.clip((d+.9-t)/.9,0,1);return lp(y/len(ms)/3,c)*e
def kick():
    t=np.arange(int(.34*R))/R;return np.sin(2*np.pi*(46*t+20*(1-np.exp(-t*32))/ 5))*np.exp(-t*11)*np.minimum(1,t/.001)
def clap():
    t=np.arange(int(.22*R))/R;return hp(lp(rng.normal(0,1,len(t)),7000),1100)*np.exp(-t*24)
def shk():
    t=np.arange(int(.07*R))/R;return hp(rng.normal(0,1,len(t)),6500)*np.exp(-t*60)
CH=[([50,57,62,66,69,76],38),([47,54,59,62,66,73],35),([43,55,59,62,66,69],31),([45,52,57,62,64,71],33)]
duck=np.ones(N)
for b in range(22):
    c,bs=CH[b%4] if b<19 else CH[[2,3,0][b-19]];t=b*4*B;mid=7<=b<19;s9=57.0
    add(pad([m+12 for m in c[1:5]],4*B,700 if b<3 else 1400 if mid else 1050),t,.15,0,.6)
    ar=[0,2,3,4,5,4,3,2]
    for k,q in enumerate(ar):
        tt=t+k*B/2
        if tt>62.9 or(b<3 and k%2)or(b>=19 and k%2):continue
        add(piano(c[q]+12,.55+.25*(k%4==0)+.1*rng.random()),tt+rng.random()*.006,.2,(-.4,.4)[k%2]*.7,.5)
    if b>=3 and t<s9:
        for k in(0,1.5,2.5):
            if t+k*B<s9:
                n=np.arange(int(.8*R))/R;add(lp(np.sin(2*np.pi*f(bs)*n)+.35*np.sin(4*np.pi*f(bs)*n),420)*np.exp(-n*2.6)*np.minimum(1,n/.006),t+k*B,.3,0,0)
        for k in range(8):add(shk(),t+k*B/2,.035+.03*(k%2),.3,.1)
    if mid:
        for k in range(4):
            tt=t+k*B
            if tt<s9:
                add(kick(),tt,.36,0,0);i=int(tt*R);n=np.arange(int(.3*R))/R;duck[i:i+len(n)]=np.minimum(duck[i:i+len(n)],1-.26*np.exp(-n*11))
                if k%2:add(clap(),tt,.05,0,.6)
ME=[(3,[(0,78),(2,76)]),(5,[(0,74),(2,78)]),(7,[(0,78),(1.5,76),(2,74),(3,69)]),(8,[(0,74),(1.5,73),(2,71),(3,66)]),(9,[(0,71),(1,74),(2,78),(3,81)]),(10,[(0,76),(2,73)]),(12,[(0,81),(2,78)]),(13,[(0,76),(2,74)]),(15,[(0,78),(1.5,76),(2,74)]),(16,[(0,74),(1,78),(2,83),(3,81)]),(17,[(0,78),(2,74)]),(18,[(0,76),(2,81)])]
for b,sq in ME:
    for k,m in sq:add(bell(m),(b*4+k)*B,.085,.2,.7)
n=np.arange(int(3*R))/R;rs=rng.normal(0,1,len(n));o=np.zeros_like(rs)
for z in range(24):# подъём перед сменой образов
    a,b=z*len(n)//24,(z+1)*len(n)//24;o[a:b]=lp(hp(rs,200),500+z*z*14)[a:b]
add(o*(n/3)**2.4,18.0,.08,0,.5)
def boom():
    t=np.arange(int(1.8*R))/R;return np.sin(2*np.pi*(34*t+3.2*(1-np.exp(-t*9))))*np.exp(-t*2.4)+.25*lp(rng.normal(0,1,len(t)),900)*np.exp(-t*7)
add(boom(),21.0,.4,0,.5);add(boom(),57.0,.36,0,.5);add(boom(),.02,.18,0,.5)
def whoosh():
    t=np.arange(int(.5*R))/R;return lp(hp(rng.normal(0,1,len(t)),500),4200)*np.sin(np.pi*t/.5)**2
fr=lambda k:k/30
for k in(270,405,967.5,1147.5,1327.5,1507.5):add(whoosh(),fr(k)-.2,.03,0,.4)
for z in range(1,5):add(bell([86,81,83,88,90][z-1],1.4),21.0+z*2.25,.07,(-.5,.5)[z%2],.8)
def tick(h=1):
    t=np.arange(int(.05*R))/R;return np.sin(2*np.pi*1900*h*t)*np.exp(-t*110)
S2,S3,S8,S5,S6,S7=270,405,967.5,1147.5,1327.5,1507.5
for k in(S3+26,S8+97,S8+119,S8+141,S5+94,S7+116):add(tick(),fr(k),.13,0,.2)
for k in np.arange(15,80,2.5):add(tick(1.3)*rng.uniform(.5,1),fr(S5+k),.035,.1,.05)
def pop(a,b):
    t=np.arange(int(.13*R))/R;return np.sin(2*np.pi*(a*t+(b-a)*t*t/.26))*np.exp(-t*24)*np.minimum(1,t/.003)
add(pop(420,900),fr(S5+98),.16,.3,.3);add(pop(700,460),fr(S5+133),.16,-.3,.3)
def knock():
    t=np.arange(int(.09*R))/R;return(np.sin(2*np.pi*310*t)+.5*lp(rng.normal(0,1,len(t)),2500))*np.exp(-t*70)
for k in(S6+80,S6+126):add(knock(),fr(k),.3,0,.25)
for k,m in enumerate([62,69,74,78,81,86]):add(bell(m,4.5),60.0+k*.11,.075,(-.5,.5)[k%2]*.6,.9)
add(piano(50,1,4),60.0,.35,0,.5);add(piano(38,.9,4),60.0,.3,0,.4)
t=np.arange(int(2.6*R))/R;ir=np.stack([lp(rng.normal(0,1,len(t)),5200)*np.exp(-t*2.5) for _ in(0,1)],1)*np.minimum(1,t/.012)[:,None];ir/=np.sqrt((ir**2).sum(0))
rv=np.stack([fftconvolve(wet[:,k],ir[:,k])[:N] for k in(0,1)],1);out=(mix+rv*.55)*duck[:,None]
out=np.stack([hp(out[:,k],28) for k in(0,1)],1);e=np.ones(N);tt=np.arange(N)/R;e*=np.clip((L-tt)/3,0,1)**1.3;out*=e[:,None];out/=np.percentile(np.abs(out),99.9);out=np.tanh(out*1.15)*.82
wavfile.write('film/m2.wav',R,(out[:int(R*L)]*32767).astype(np.int16));print(np.abs(out).max(),[round(float(np.sqrt((out[int(a*R):int((a+2)*R)]**2).mean())),3) for a in range(0,64,4)])
