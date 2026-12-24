import {makeLand} from './land.js';
import {WebGLRenderer,Scene,PerspectiveCamera,OrthographicCamera,PlaneGeometry,Mesh,ShaderMaterial,TextureLoader,RepeatWrapping,ClampToEdgeWrapping,LinearFilter,Points,BufferGeometry,Float32BufferAttribute,AdditiveBlending,CubicBezierCurve3,DataTexture,RGBAFormat,FloatType,NearestFilter,Vector3,Vector2,Color,LineLoop,LineSegments,LineBasicMaterial,Group,BoxGeometry,MeshBasicMaterial,CanvasTexture,Sprite,SpriteMaterial,CylinderGeometry,DoubleSide,CircleGeometry,Shape,ExtrudeGeometry} from 'three';
window.makeScene=function(cv,D){
 const ren=new WebGLRenderer({canvas:cv,antialias:(devicePixelRatio||1)<1.6,powerPreference:'high-performance'});ren.autoClear=false;
 const bg=new Scene(),sc=new Scene(),oc=new OrthographicCamera(-1,1,1,-1,0,1),cam=new PerspectiveCamera(42,1,.1,100),TL=new TextureLoader(),V=(x,y,z)=>new Vector3(x,y,z);
 const tx=(u,rep=true)=>{const t=TL.load(u,()=>dirty=true);t.wrapS=rep?RepeatWrapping:ClampToEdgeWrapping;t.wrapT=ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=t.magFilter=LinearFilter;return t};let dirty=true;
 const U={res:{value:new Vector2(1,1)},az:{value:180},hz:{value:100},ppd:{value:10},t:{value:0},dpr:{value:1},cd:{value:20}};
 bg.add(Object.assign(new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{...U,p:{value:tx('pano.webp')},a:{value:tx('land1.webp')},b:{value:tx('land2.webp')},c:{value:tx('land3.webp')}},
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform vec2 res;uniform float az,hz,ppd;uniform sampler2D p,a,b,c;
  vec4 L(sampler2D s,float x,float y,float h,float base,float par,float w){vec2 u=vec2((x/ppd+az*par)/w,(y-base)/(h*ppd/11.));vec4 q=texture2D(s,vec2(u.x,clamp(u.y,0.,1.)));return u.y>1.?vec4(0.):u.y<0.?vec4(q.rgb,1.):q;}
  void main(){float x=gl_FragCoord.x-res.x*.5,y=gl_FragCoord.y-hz,al=y/ppd,q=res.x/res.y;vec3 col=texture2D(p,vec2((az+x/ppd)/360.,clamp(al/85.,0.,1.))).rgb;col=mix(col,vec3(.018,.022,.056),smoothstep(62.,85.,al));
  float k=ppd/11.;vec4 l=L(a,x,y,46.,-22.*k,1.,120.);col=mix(col,l.rgb,l.a);l=L(b,x,y,74.,-58.*k,1.25,120.);col=mix(col,l.rgb,l.a);l=L(c,x,y,150.,-132.*k,1.7,120.);col=mix(col,l.rgb,l.a);
  float v=length((gl_FragCoord.xy/res-.5)*vec2(min(q,1.2),1.));col*=1.-.28*smoothstep(.35,.95,v);gl_FragColor=vec4(col,1.);
  }`})),{frustumCulled:false}));
 {const n=D.stars.length,p=new Float32Array(n*3),s=new Float32Array(n);D.stars.forEach((q,i)=>{p.set(q,i*3);s[i]=(i*7.13)%1});const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('s',new Float32BufferAttribute(s,1));
 bg.add(Object.assign(new Points(g,new ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:AdditiveBlending,uniforms:U,
  vertexShader:`attribute float s;uniform vec2 res;uniform float az,hz,ppd,t,dpr;varying vec3 c;varying float a,big;void main(){float x=mod(position.x-az+540.,360.)-180.,m=position.z;vec2 q=vec2(x*ppd,hz+position.y*ppd);gl_Position=vec4(q.x/(res.x*.5),q.y/(res.y*.5)-1.,0.,1.);
  big=step(m,2.6);float r=(1.1+max(0.,5.2-m)*.52)*dpr;gl_PointSize=mix(r*1.6,r*5.,big);a=clamp(.24+(6.4-m)*.2,.12,1.)*(.78+.22*sin(t*(1.+s*2.)+s*40.))*smoothstep(1.,14.,position.y);c=s<.3?vec3(.72,.82,1.):s<.75?vec3(.94,.96,1.):s<.9?vec3(1.,.92,.78):vec3(1.,.78,.58);}`,
  fragmentShader:'varying vec3 c;varying float a,big;void main(){float d=length(gl_PointCoord-.5)*2.;float g=mix(smoothstep(1.,.35,d),smoothstep(.3,.12,d)+pow(max(0.,1.-d),3.)*.55,big);gl_FragColor=vec4(c,g*a);}'})),{frustumCulled:false}));}
 const T={value:0};
 // золотая пыль
 {const p=[];for(let i=0;i<420;i++){const t=Math.random()*6.28,y=-1+Math.random()*9,r=.4+Math.random()*5;p.push(r*Math.sin(t),y,r*Math.cos(t))}const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));
 sc.add(new Points(g,new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms:{t:T,dpr:U.dpr},vertexShader:'uniform float t,dpr;varying float a;void main(){vec3 p=position;p.y+=sin(t*.3+p.x*9.)*.12;p.x+=cos(t*.22+p.z*7.)*.1;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(17./-m.z,1.,4.)*dpr;a=.35+.35*sin(t*.9+p.z*20.);}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.84,.6,smoothstep(1.,0.,d)*a);}'})))}
 const land=makeLand(T,U);sc.add(land);
 const v=V(0,0,0);let W=1,H=1,q=1;
 const api={resize(w,h){W=w;H=h;const d=Math.max(1,Math.min(devicePixelRatio||1,w*h>1.4e6?1.5:2)*q);ren.setPixelRatio(d);ren.setSize(w,h,false);U.res.value.set(w*d,h*d);U.dpr.value=d;U.ppd.value=h/68*d;cam.aspect=w/h},
  quality(k){q=k;api.resize(W,H)},
  cam(s){const a=s.a*rad,tl=s.t*rad,cd=Math.cos(tl)*s.d;cam.position.set(s.x+Math.sin(a)*cd,s.y+Math.sin(tl)*s.d,s.z+Math.cos(a)*cd);cam.lookAt(s.x,s.y,s.z);cam.setViewOffset(W,H,s.ox,s.oy,W,H);cam.updateMatrixWorld()},
  frame(s,time,dt){T.value=U.t.value=time;land.tick(time);
   const d=U.dpr.value;U.az.value=205-s.a+s.ox/(U.ppd.value/d);U.hz.value=(H*.17+(s.t-3)*H*.0085-(s.y-2.75)*H*.022+s.oy*.4)*d;ren.clear();ren.render(bg,oc);ren.clearDepth();ren.render(sc,cam)}};return api
};
