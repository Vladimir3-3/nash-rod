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
 // узлы
 const rad=Math.PI/180;
 const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.18,'rgba(255,255,255,.42)');q.addColorStop(.45,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new CanvasTexture(c)})();
 // все ветви одним объектом: лента постоянной экранной ширины, концы следуют за раздвинутыми людьми
 const T={value:0},NL=Math.max(1,D.links.length),NN=Math.max(1,D.nodes.length),mkT=n=>{const t=new DataTexture(new Float32Array(n*4),n,1,RGBAFormat,FloatType);t.minFilter=t.magFilter=NearestFilter;t.needsUpdate=true;return t},LT=mkT(NL),OT=mkT(NN),Lg=D.links.map(()=>[0,1]);D.links.forEach((l,i)=>LT.image.data.set([0,1,0,0],i*4));
 {const M=40,p=[],n=[],u=[],e=[],c=[],m=[],ix=[],q=V(0,0,0);D.links.forEach((l,li)=>{const cu=new CubicBezierCurve3(...l.p.map(q=>V(...q))),k=new Color(l.c),b=p.length/3;for(let i=0;i<=M;i++){const t=i/M;cu.getPoint(t,q);const w=cu.getTangent(t);for(const z of[-1,1]){p.push(q.x,q.y,q.z);n.push(w.x,w.y,w.z);u.push(t,z);e.push(...l.e,li);c.push(k.r,k.g,k.b);m.push(l.w||1,l.v?1:0,(li*.37)%1)}if(i<M){const o=b+i*2;ix.push(o,o+1,o+2,o+1,o+3,o+2)}}});
  const g=new BufferGeometry(),A=(k,a,z)=>g.setAttribute(k,new Float32BufferAttribute(a,z));A('position',p,3);A('tg',n,3);A('us',u,2);A('e',e,4);A('lc',c,3);A('lm',m,3);g.setIndex(ix);
  sc.add(Object.assign(new Mesh(g,new ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,side:DoubleSide,blending:AdditiveBlending,uniforms:{t:T,res:U.res,dpr:U.dpr,cd:U.cd,LT:{value:LT},OT:{value:OT}},
   vertexShader:`attribute vec3 tg,lc,lm;attribute vec2 us;attribute vec4 e;uniform sampler2D LT,OT;uniform vec2 res;uniform float dpr,cd;varying vec3 c,m;varying vec2 w;varying float d,h,core,al;varying vec2 st;
   vec2 O(float i){return texelFetch(OT,ivec2(int(i+.5),0),0).xy;}
   void main(){vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+tg*.03,1.);float z=max(a.w,.05);vec2 r=res*.5,s=a.xy/z*r,q=b.xy/max(b.w,.05)*r-s;float l=length(q);q=l>1e-4?q/l:vec2(1.,0.);
    core=dpr*lm.x*clamp(13./z,.5,1.5)*.8;h=core+7.*dpr;vec2 o=mix((O(e.x)+O(e.y))*.5,O(e.z),us.x)*vec2(1.,-1.)*dpr;s+=o+vec2(-q.y,q.x)*us.y*h;d=us.y;w=us;c=lc;m=lm;st=texelFetch(LT,ivec2(int(e.w+.5),0),0).xy;al=smoothstep(.4,1.6,a.w)*mix(1.,.3,smoothstep(cd-.5,cd+4.5,a.w));gl_Position=vec4(s/r,0.,1.);}`,
   fragmentShader:`uniform float t,dpr;varying vec3 c,m;varying vec2 w,st;varying float d,h,core,al;void main(){if(m.y>.5&&fract(w.x*22.)>.42)discard;float q=abs(d)*h,f=fract(w.x-t*.16+m.z),p=smoothstep(.82,1.,f);
    float a=(mix(.6,1.,st.x)+p*mix(.25,.9,st.x))*st.y*al,k=(1.-smoothstep(core-.8,core+.8,q))*.95+exp(-q/(2.4*dpr))*(1.-abs(d))*.3;gl_FragColor=vec4(mix(c,vec3(1.),st.x*.3+p*.4),a*k);}`})),{frustumCulled:false}))}
 // кольца поколений
 D.rings.forEach(([y,r],k)=>{const a=[],b=[];for(let i=0;i<180;i++){const t=i*2*rad;a.push(r*Math.sin(t),y,r*Math.cos(t))}for(let i=0;i<72;i++){const t=i*5*rad,q=i%6?.045:.12;b.push(r*Math.sin(t),y,r*Math.cos(t),(r+q)*Math.sin(t),y,(r+q)*Math.cos(t))}
  const m=new LineBasicMaterial({color:'#f0cf98',transparent:true,opacity:.2,depthWrite:false}),g=new BufferGeometry(),h=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(a,3));h.setAttribute('position',new Float32BufferAttribute(b,3));sc.add(new LineLoop(g,m),new LineSegments(h,m))});
 // золотая пыль
 {const p=[];for(let i=0;i<420;i++){const t=Math.random()*6.28,y=-1+Math.random()*9,r=.4+Math.pow(Math.random(),.6)*(1.6+y*.45);p.push(r*Math.sin(t),y,r*Math.cos(t))}const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));
 sc.add(new Points(g,new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms:{t:T,dpr:U.dpr},vertexShader:'uniform float t,dpr;varying float a;void main(){vec3 p=position;p.y+=sin(t*.3+p.x*9.)*.12;p.x+=cos(t*.22+p.z*7.)*.1;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(17./-m.z,1.,4.)*dpr;a=.35+.35*sin(t*.9+p.z*20.);}',fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.84,.6,smoothstep(1.,0.,d)*a);}'})))}
 // дом
 const hs=new Group();{const M=(c,o)=>new MeshBasicMaterial({color:c,...o}),box=(w,h,d,x,y,z,c)=>{const m=new Mesh(new BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);hs.add(m);return m};
  const gc=document.createElement('canvas');gc.width=gc.height=256;{const g=gc.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(9,13,23,1)');q.addColorStop(.62,'rgba(9,13,23,1)');q.addColorStop(1,'rgba(9,13,23,0)');g.fillStyle=q;g.fillRect(0,0,256,256)}
  const gd=new Mesh(new CircleGeometry(4.6,48),new MeshBasicMaterial({map:new CanvasTexture(gc),transparent:true,depthWrite:false}));gd.rotation.x=-Math.PI/2;gd.position.y=-.01;gd.renderOrder=-2;hs.add(gd);
  for(let i=0;i<7;i++){const c=['#2a2119','#241c16'][i%2];box(1.3,.075,.92,0,.04+i*.077,0,c)}
  const sh=new Shape();sh.moveTo(-.6,0);sh.lineTo(0,.52);sh.lineTo(.6,0);sh.closePath();const gb=new Mesh(new ExtrudeGeometry(sh,{depth:1.3,bevelEnabled:false}),M('#1e1813'));gb.rotation.y=Math.PI/2;gb.position.set(-.65,.56,0);hs.add(gb);
  for(const s of[1,-1]){const m=new Mesh(new BoxGeometry(1.56,.035,.86),M(s>0?'#2b3346':'#1a2030'));m.position.set(0,.81,s*.33);m.rotation.x=s*.715;hs.add(m)}
  box(.17,.42,.17,.32,1.12,-.06,'#2a2f3d');box(.21,.05,.21,.32,1.34,-.06,'#39415a');
  const wt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#ffe6a6');q.addColorStop(1,'#ffb04e');g.fillStyle=q;g.fillRect(0,0,64,64);g.fillStyle='#4a2f18';g.fillRect(29,0,6,64);g.fillRect(0,22,64,5);return new CanvasTexture(c)})();
  const win=(x,y,z,ry)=>{const f=new Mesh(new PlaneGeometry(.29,.33),M('#c9b48c',{side:DoubleSide})),m=new Mesh(new PlaneGeometry(.22,.26),new MeshBasicMaterial({map:wt,side:DoubleSide}));const n=V(Math.sin(ry),0,Math.cos(ry));f.position.set(x,y,z).addScaledVector(n,.012);m.position.set(x,y,z).addScaledVector(n,.018);f.rotation.y=m.rotation.y=ry;hs.add(f,m);const s=new Sprite(new SpriteMaterial({map:halo,color:'#ffa64a',transparent:true,opacity:.42,blending:AdditiveBlending,depthWrite:false}));s.position.copy(m.position).addScaledVector(n,.1);s.scale.setScalar(.95);hs.add(s)};
  for(const x of[-.4,0,.4])win(x,.33,.46,0);for(const x of[-.4,.4])win(x,.33,-.46,Math.PI);win(.65,.33,.16,Math.PI/2);win(-.65,.33,0,-Math.PI/2);
  box(.24,.42,.02,0,.21,-.47,'#3b2a1c');
  for(let i=0;i<26;i++){const t=(i/26)*360*rad;if(Math.abs(((t/rad+180)%360)-180)<16)continue;const m=box(.025,.17,.025,1.45*Math.sin(t),.08,1.25*Math.cos(t),'#2c2a2c')}
  const pl=new Sprite(new SpriteMaterial({map:halo,color:'#ff9a3c',transparent:true,opacity:.26,blending:AdditiveBlending,depthWrite:false}));pl.position.y=.2;pl.scale.set(4.4,1.7,1);hs.add(pl);
  hs.position.y=-1.72;hs.rotation.y=.35;hs.scale.setScalar(.86);sc.add(hs)}
 const v=V(0,0,0);let W=1,H=1,q=1;
 const api={off:OT.image.data,resize(w,h){W=w;H=h;const d=Math.max(1,Math.min(devicePixelRatio||1,w*h>1.4e6?1.5:2)*q);ren.setPixelRatio(d);ren.setSize(w,h,false);U.res.value.set(w*d,h*d);U.dpr.value=d;U.ppd.value=h/68*d;cam.aspect=w/h},
  quality(k){q=k;api.resize(W,H)},
  light(on){Lg.forEach((l,i)=>{l[0]=on&&on.has(i)?1:0;l[1]=!on||on.has(i)?1:.1})},
  cam(s){const a=s.a*rad,tl=s.t*rad,cd=Math.cos(tl)*s.d;cam.position.set(s.x+Math.sin(a)*cd,s.y+Math.sin(tl)*s.d,s.z+Math.cos(a)*cd);cam.lookAt(s.x,s.y,s.z);cam.setViewOffset(W,H,s.ox,s.oy,W,H);cam.updateMatrixWorld()},
  at(p,o){v.set(p[0],p[1],p[2]).applyMatrix4(cam.matrixWorldInverse);o.z=-v.z;v.applyMatrix4(cam.projectionMatrix);o.x=(v.x*.5+.5)*W;o.y=(.5-v.y*.5)*H;return o},
  frame(s,time,dt){T.value=U.t.value=time;const k=1-Math.exp(-dt*7),L=LT.image.data;Lg.forEach((l,i)=>{L[i*4]+=(l[0]-L[i*4])*k;L[i*4+1]+=(l[1]-L[i*4+1])*k});LT.needsUpdate=OT.needsUpdate=true;U.cd.value=s.d;
   const d=U.dpr.value;U.az.value=205-s.a+s.ox/(U.ppd.value/d);U.hz.value=(H*.17+(s.t-3)*H*.0085-(s.y-2.75)*H*.022+s.oy*.4)*d;ren.clear();ren.render(bg,oc);ren.clearDepth();ren.render(sc,cam)}};return api
};
