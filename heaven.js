'use strict';
// Небо над Киевом в эту минуту: звёзды, Луна с её фазой и планеты; и свет на острове по часам
const Heaven=(()=>{const R=Math.PI/180,LAT=50.45,LON=30.52,s=x=>Math.sin(x*R),c=x=>Math.cos(x*R),at=(y,x)=>Math.atan2(y,x)/R,n=x=>((x%360)+360)%360;
// элементы орбит на 2000 год и их изменение за сутки, точности хватает на доли градуса
const EL={sun:[0,0,0,0,282.9404,4.70935e-5,1,0,.016709,-1.151e-9,356.047,.9856002585],moon:[125.1228,-.0529538083,5.1454,0,318.0634,.1643573223,60.2666,0,.0549,0,115.3654,13.0649929509],
 mercury:[48.3313,3.24587e-5,7.0047,5e-8,29.1241,1.01444e-5,.387098,0,.205635,5.59e-10,168.6562,4.0923344368],venus:[76.6799,2.4659e-5,3.3946,2.75e-8,54.891,1.38374e-5,.72333,0,.006773,-1.302e-9,48.0052,1.6021302244],mars:[49.5574,2.11081e-5,1.8497,-1.78e-8,286.5016,2.92961e-5,1.523688,0,.093405,2.516e-9,18.6021,.5240207766],
 jupiter:[100.4542,2.76854e-5,1.303,-1.557e-7,273.8777,1.64505e-5,5.20256,0,.048498,4.469e-9,19.895,.0830853001],saturn:[113.6634,2.3898e-5,2.4886,-1.081e-7,339.3939,2.97661e-5,9.55475,0,.055546,-9.499e-9,316.967,.0334442282]};
const NAME={moon:'Луна',mercury:'Меркурий',venus:'Венера',mars:'Марс',jupiter:'Юпитер',saturn:'Сатурн'},COL={mercury:'#d9cfc0',venus:'#fff6dc',mars:'#ff9d6e',jupiter:'#ffe6bd',saturn:'#f3d9a0'},SIZE={mercury:.5,venus:1.25,mars:.75,jupiter:1.05,saturn:.7};
const day=t=>(t-Date.UTC(1999,11,31))/864e5,orb=(k,d)=>{const e=EL[k],N=e[0]+e[1]*d,i=e[2]+e[3]*d,w=e[4]+e[5]*d,a=e[6],x=e[8]+e[9]*d,M=n(e[10]+e[11]*d);let E=M+x/R*s(M)*(1+x*c(M));for(let z=0;z<8;z++)E-=(E-x/R*s(E)-M)/(1-x*c(E));const X=a*(c(E)-x),Y=a*Math.sqrt(1-x*x)*s(E),r=Math.hypot(X,Y),l=at(Y,X)+w;return{r,M,w,N,l,x:r*(c(N)*c(l)-s(N)*s(l)*c(i)),y:r*(s(N)*c(l)+c(N)*s(l)*c(i)),z:r*s(l)*s(i)}};
const lst=t=>{const d=day(t),e=EL.sun;return n(n(e[10]+e[11]*d)+e[4]+e[5]*d+180+((t/36e5)%24)*15+LON)};
const hor=(ra,de,L)=>{const h=L-ra,x=c(h)*c(de)*s(LAT)-s(de)*c(LAT),y=s(h)*c(de),z=c(h)*c(de)*c(LAT)+s(de)*s(LAT);return[n(at(y,x)+180),at(z,Math.hypot(x,y))]};
const eq=(x,y,z,d)=>{const o=23.4393-3.563e-7*d,Y=y*c(o)-z*s(o),Z=y*s(o)+z*c(o);return[n(at(Y,x)),at(Z,Math.hypot(x,Y))]};
function bodies(t){const d=day(t),L=lst(t),S=orb('sun',d),o=[],sl=n(S.l),sx=S.r*c(sl),sy=S.r*s(sl);const sun=hor(...eq(sx,sy,0,d),L);
 {const m=orb('moon',d),Lm=m.N+m.w+m.M,D=Lm-sl,F=Lm-m.N,Ms=S.M,Mm=m.M;let lo=at(m.y,m.x),la=at(m.z,Math.hypot(m.x,m.y));lo+=-1.274*s(Mm-2*D)+.658*s(2*D)-.186*s(Ms)-.059*s(2*Mm-2*D)-.057*s(Mm-2*D+Ms)+.053*s(Mm+2*D)+.046*s(2*D-Ms)+.041*s(Mm-Ms)-.035*s(D)-.031*s(Mm+Ms);la+=-.173*s(F-2*D)-.055*s(Mm-F-2*D)-.046*s(Mm+F-2*D)+.033*s(F+2*D)+.017*s(2*Mm+F);
  const q=hor(...eq(c(lo)*c(la),s(lo)*c(la),s(la),d),L);q[1]-=.95*c(q[1]);o.push({k:'moon',az:q[0],alt:q[1],age:n(lo-sl)})}
 for(const k of['mercury','venus','mars','jupiter','saturn']){const p=orb(k,d),q=hor(...eq(p.x+sx,p.y+sy,p.z,d),L);o.push({k,az:q[0],alt:q[1]})}
 return{sun,list:o.map(b=>({...b,n:NAME[b.k],c:COL[b.k],s:SIZE[b.k]}))}}
// яркие звёзды из каталога ставим на их места, слабую россыпь поворачиваем вместе с ними
function stars(t){const L=lst(t),o=[];for(const[ra,de,m]of SKY.s){const[a,h]=hor(ra,de,L);if(h>0)o.push([a,h,m])}for(const q of STARS)if(q[2]>5.3)o.push(q);return o}
// свет: час → цвет у горизонта, выше, ещё выше, ореол за островом, дымка на холмах, свет на самом острове, общая сила
const T=[[0,[.62,.44,.42],[.34,.27,.5],[.16,.2,.46],[1,.68,.38],[.36,.33,.52],[.86,.84,1],.62],[4.5,[.7,.46,.42],[.42,.3,.5],[.2,.22,.48],[1,.68,.38],[.42,.36,.52],[.88,.84,.98],.68],[6.5,[1,.66,.46],[.95,.46,.48],[.34,.27,.56],[1,.72,.46],[1,.66,.54],[1.02,.84,.78],1],[9,[1,.76,.5],[.95,.56,.44],[.34,.34,.62],[1,.78,.5],[1,.74,.56],[1.06,.93,.84],1.02],[15,[1,.78,.48],[.92,.56,.4],[.32,.34,.62],[1,.78,.46],[1,.74,.52],[1.08,.94,.82],1],[18,[1,.62,.3],[.98,.44,.32],[.36,.24,.52],[1,.64,.3],[1,.6,.4],[1.06,.84,.7],1],[21,[.86,.5,.4],[.6,.34,.48],[.24,.22,.5],[1,.66,.36],[.66,.46,.52],[.94,.84,.9],.8],[24,[.62,.44,.42],[.34,.27,.5],[.16,.2,.46],[1,.68,.38],[.36,.33,.52],[.86,.84,1],.62]];
const HR={dawn:7.5,eve:18.2,night:1};
function light(k,d=new Date()){const h=HR[k]??d.getHours()+d.getMinutes()/60,i=Math.max(1,T.findIndex(q=>q[0]>=h)),a=T[i-1],b=T[i],u=(h-a[0])/(b[0]-a[0]),m=(x,y)=>x+(y-x)*u;const v=j=>a[j].map((x,z)=>m(x,b[j][z]));return{lo:v(1),mi:v(2),hi:v(3),ha:v(4),ms:v(5),is:v(6),k:m(a[7],b[7])}}
return{bodies,stars,light,hor,lst}})();
