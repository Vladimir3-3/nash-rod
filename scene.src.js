import {WebGLRenderer,Scene,PerspectiveCamera,OrthographicCamera,PlaneGeometry,Mesh,ShaderMaterial,TextureLoader,RepeatWrapping,ClampToEdgeWrapping,LinearFilter,Points,BufferGeometry,Float32BufferAttribute,AdditiveBlending,CubicBezierCurve3,TubeGeometry,Vector3,Vector2,Color,LineLoop,LineSegments,LineBasicMaterial,Group,BoxGeometry,MeshBasicMaterial,CanvasTexture,Sprite,SpriteMaterial,CylinderGeometry,DoubleSide,CircleGeometry,Shape,ExtrudeGeometry} from 'three';
window.makeScene=function(cv,D){
 const ren=new WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});ren.autoClear=false;
 const bg=new Scene(),sc=new Scene(),oc=new OrthographicCamera(-1,1,1,-1,0,1),cam=new PerspectiveCamera(42,1,.1,100),TL=new TextureLoader(),V=(x,y,z)=>new Vector3(x,y,z);
 const tx=(u,rep=true)=>{const t=TL.load(u,()=>dirty=true);t.wrapS=rep?RepeatWrapping:ClampToEdgeWrapping;t.wrapT=ClampToEdgeWrapping;t.generateMipmaps=false;t.minFilter=t.magFilter=LinearFilter;return t};let dirty=true;
 const U={res:{value:new Vector2(1,1)},az:{value:180},hz:{value:100},ppd:{value:10},t:{value:0},dpr:{value:1}};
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
 const rad=Math.PI/180,pos=D.nodes.map(n=>V(...n.p));
 const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.18,'rgba(255,255,255,.42)');q.addColorStop(.45,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);return new CanvasTexture(c)})();
 const halos=D.nodes.map((n,i)=>{const s=new Sprite(new SpriteMaterial({map:halo,color:n.c,transparent:true,opacity:.5,blending:AdditiveBlending,depthWrite:false}));s.position.copy(pos[i]);s.scale.setScalar(n.ph?1.5:1.05);sc.add(s);return s});
 // ветви
 const T={value:0},lines=D.links.map((l,li)=>{const cu=new CubicBezierCurve3(...l.p.map(q=>V(...q)));
  const u={on:{value:0},dim:{value:1},c:{value:new Color(l.c)},v:{value:l.v?1:0},t:T,ph:{value:(li*.37)%1}},mk=(r,k)=>new Mesh(new TubeGeometry(cu,48,r,8,false),new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,uniforms:{...u,k:{value:k}},vertexShader:'varying vec2 w;void main(){w=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform vec3 c;uniform float on,dim,v,t,k,ph;varying vec2 w;void main(){if(v>.5&&fract(w.x*22.)>.42)discard;float f=fract(w.x-t*.16+ph),p=smoothstep(.82,1.,f);float a=mix(.5,1.,on)*dim+p*mix(.25,1.,on)*dim;gl_FragColor=vec4(mix(c,vec3(1.),on*.35+p*.4),a*k);}'}));
  const w=l.w||1;sc.add(mk(.0125*w,.95),mk(.045*w,.16));return u});
 // кольца пар
 const rt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');for(const[w,a]of[[13,.22],[6,1]]){g.lineWidth=w;g.strokeStyle=`rgba(255,226,170,${a})`;for(const x of[48,80]){g.beginPath();g.arc(x,64,25,0,7);g.stroke()}}return new CanvasTexture(c)})(),marks=D.marks.map(m=>{const q=new Sprite(new SpriteMaterial({map:rt,transparent:true,opacity:.95,depthWrite:false}));q.position.set(...m.p);q.scale.setScalar(.36);q.renderOrder=3;sc.add(q);return q});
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
 const v=V(0,0,0);let W=1,H=1;
 return{pos,ux:o=>[cam.matrixWorld.elements[0],cam.matrixWorld.elements[2]],resize(w,h){W=w;H=h;const d=Math.min(devicePixelRatio||1,2);ren.setPixelRatio(d);ren.setSize(w,h,false);U.res.value.set(w*d,h*d);U.dpr.value=d;U.ppd.value=h/68*d;cam.aspect=w/h},
  light(on,sel,mk){lines.forEach((u,i)=>{u.on._=on&&on.has(i)?1:0;u.dim._=!on||on.has(i)?1:.1});halos.forEach((s,i)=>s.material._=sel==null?.5:sel.has(i)?.8:.06);marks.forEach((s,i)=>s.material._=!mk||mk.has(i)?.95:.07)},
  frame(s,time){T.value=U.t.value=time;for(const u of lines){u.on.value+=((u.on._||0)-u.on.value)*.09;u.dim.value+=((u.dim._??1)-u.dim.value)*.09}for(const h of halos)h.material.opacity+=((h.material._??.5)-h.material.opacity)*.09;for(const h of marks)h.material.opacity+=((h.material._??.95)-h.material.opacity)*.09;
   const a=s.a*rad;const tl=s.t*rad,cd=Math.cos(tl)*s.d;cam.position.set(s.x+Math.sin(a)*cd,s.y+Math.sin(tl)*s.d,s.z+Math.cos(a)*cd);cam.lookAt(s.x,s.y,s.z);cam.setViewOffset(W,H,s.ox,s.oy,W,H);cam.updateMatrixWorld();
   const d=U.dpr.value;U.az.value=205-s.a+s.ox/(U.ppd.value/d);U.hz.value=(H*.17+(s.t-3)*H*.0085-(s.y-2.75)*H*.022+s.oy*.4)*d;ren.clear();ren.render(bg,oc);ren.clearDepth();ren.render(sc,cam)},
  at(i,o){v.copy(pos[i]).applyMatrix4(cam.matrixWorldInverse);o.z=-v.z;v.applyMatrix4(cam.projectionMatrix);o.x=(v.x*.5+.5)*W;o.y=(.5-v.y*.5)*H;return o}}
};
