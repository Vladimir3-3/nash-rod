(()=>{var jr="180";var Bc=0,Io=1,zc=2;var Po=1,kc=2,Mn=3,Dn=0,Je=1,$e=2,Bn=0,di=1,zn=2,Lo=3,Do=4,Vc=5,Kn=100,Hc=101,Gc=102,Wc=103,Xc=104,qc=200,Yc=201,Zc=202,Jc=203,Tr=204,Er=205,$c=206,Kc=207,Qc=208,jc=209,tl=210,el=211,nl=212,il=213,sl=214,ta=0,ea=1,na=2,fi=3,ia=4,sa=5,ra=6,aa=7,Uo=0,rl=1,al=2,kn=0,ol=1,cl=2,ll=3,hl=4,ul=5,dl=6,fl=7;var No=300,_i=301,xi=302,oa=303,ca=304,Hs=306,Xi=1e3,dn=1001,Ar=1002,Ge=1003,pl=1004;var Gs=1005;var en=1006,la=1007;var ii=1008;var Sn=1009,Fo=1010,Oo=1011,ss=1012,ha=1013,si=1014,on=1015,rs=1016,ua=1017,da=1018,as=1020,Bo=35902,zo=35899,ko=1021,Vo=1022,Ke=1023,qi=1026,os=1027,Ho=1028,fa=1029,Go=1030,pa=1031;var ma=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,ga=35840,_a=35841,xa=35842,va=35843,ya=36196,Ma=37492,Sa=37496,ba=37808,wa=37809,Ta=37810,Ea=37811,Aa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,La=37817,Da=37818,Ua=37819,Na=37820,Fa=37821,Oa=36492,Ba=36494,za=36495,ka=36283,Va=36284,Ha=36285,Ga=36286;var ys=2300,Cr=2301,br=2302,wo=2400,To=2401,Eo=2402;var ml=3200,gl=3201;var _l=0,xl=1,Vn="",tn="srgb",pi="srgb-linear",Ms="linear",me="srgb";var ui=7680;var Ao=519,vl=512,yl=513,Ml=514,Wo=515,Sl=516,bl=517,wl=518,Tl=519,Rr=35044;var Xo="300 es",fn=2e3,Ss=2001;var Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ka=Math.PI/180,Ir=180/Math.PI;function $n(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function Qa(i,t,e){return(1-e)*i+e*t}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],m=r[a+0],h=r[a+1],x=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=m,t[e+1]=h,t[e+2]=x,t[e+3]=M;return}if(f!==M||l!==m||c!==h||u!==x){let g=1-o,p=l*m+c*h+u*x+f*M,B=p>=0?1:-1,N=1-p*p;if(N>Number.EPSILON){let X=Math.sqrt(N),V=Math.atan2(X,p*B);g=Math.sin(g*V)/X,o=Math.sin(o*V)/X}let C=o*B;if(l=l*g+m*C,c=c*g+h*C,u=u*g+x*C,f=f*g+M*C,g===1-o){let X=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=X,c*=X,u*=X,f*=X}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],m=r[a+1],h=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*h-c*m,t[e+1]=l*x+u*m+c*f-o*h,t[e+2]=c*x+u*h+o*m-l*f,t[e+3]=u*x-o*f-l*m-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),m=l(n/2),h=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=m*u*f+c*h*x,this._y=c*h*f-m*u*x,this._z=c*u*x+m*h*f,this._w=c*u*f-m*h*x;break;case"YXZ":this._x=m*u*f+c*h*x,this._y=c*h*f-m*u*x,this._z=c*u*x-m*h*f,this._w=c*u*f+m*h*x;break;case"ZXY":this._x=m*u*f-c*h*x,this._y=c*h*f+m*u*x,this._z=c*u*x+m*h*f,this._w=c*u*f-m*h*x;break;case"ZYX":this._x=m*u*f-c*h*x,this._y=c*h*f+m*u*x,this._z=c*u*x-m*h*f,this._w=c*u*f+m*h*x;break;case"YZX":this._x=m*u*f+c*h*x,this._y=c*h*f+m*u*x,this._z=c*u*x-m*h*f,this._w=c*u*f-m*h*x;break;case"XZY":this._x=m*u*f-c*h*x,this._y=c*h*f-m*u*x,this._z=c*u*x+m*h*f,this._w=c*u*f+m*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],m=n+o+f;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=a*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new $,fc=new Nn,te=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],h=n[5],x=n[8],M=s[0],g=s[3],p=s[6],B=s[1],N=s[4],C=s[7],X=s[2],V=s[5],q=s[8];return r[0]=a*M+o*B+l*X,r[3]=a*g+o*N+l*V,r[6]=a*p+o*C+l*q,r[1]=c*M+u*B+f*X,r[4]=c*g+u*N+f*V,r[7]=c*p+u*C+f*q,r[2]=m*M+h*B+x*X,r[5]=m*g+h*N+x*V,r[8]=m*p+h*C+x*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,m=o*l-u*r,h=c*r-a*l,x=e*f+n*m+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=f*M,t[1]=(s*c-u*n)*M,t[2]=(o*n-s*a)*M,t[3]=m*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=h*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},to=new te;function qo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function El(){let i=Yi("canvas");return i.style.display="block",i}var pc={};function Zi(i){i in pc||(pc[i]=!0,console.warn(i))}function Al(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ch(){let i={enabled:!0,workingColorSpace:pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Ln(s.r),s.g=Ln(s.g),s.b=Ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pi]:{primaries:t,whitePoint:n,transfer:Ms,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var le=ch();function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,Pr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=Yi("canvas")),Ai.width=t.width,Ai.height=t.height;let s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ln(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lh=0,Ji=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eo(s[a].image)):r.push(eo(s[a]))}else r=eo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hh=0,no=new $,We=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=en,a=ii,o=Ke,l=Sn,c=i.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=$n(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==No)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case Ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case Ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=No;We.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],m=l[1],h=l[5],x=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+M)<.1&&Math.abs(x+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,C=(h+1)/2,X=(p+1)/2,V=(u+m)/4,q=(f+M)/4,tt=(x+g)/4;return N>C&&N>X?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=V/n,r=q/n):C>X?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=V/s,r=tt/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=q/r,s=tt/r),this.set(n,s,r,e),this}let B=Math.sqrt((g-x)*(g-x)+(f-M)*(f-M)+(m-u)*(m-u));return Math.abs(B)<.001&&(B=1),this.x=(g-x)/B,this.y=(f-M)/B,this.z=(m-u)/B,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new We(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Lr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bs=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),js.subVectors(this.max,ds),Ci.subVectors(t.a,ds),Ri.subVectors(t.b,ds),Ii.subVectors(t.c,ds),Wn.subVectors(Ri,Ci),Xn.subVectors(Ii,Ri),oi.subVectors(Ci,Ii);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-oi.z,oi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,oi.z,0,-oi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-oi.y,oi.x,0];return!io(e,Ci,Ri,Ii,js)||(e=[1,0,0,0,1,0,0,0,1],!io(e,Ci,Ri,Ii,js))?!1:(tr.crossVectors(Wn,Xn),e=[tr.x,tr.y,tr.z],io(e,Ci,Ri,Ii,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new $,new $,new $,new $,new $,new $,new $,new $],ln=new $,Qs=new Qn,Ci=new $,Ri=new $,Ii=new $,Wn=new $,Xn=new $,oi=new $,ds=new $,js=new $,tr=new $,ci=new $;function io(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ci.fromArray(i,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),u=n.dot(ci);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var uh=new Qn,fs=new $,so=new $,jn=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(so)),this.expandByPoint(fs.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},An=new $,ro=new $,er=new $,qn=new $,ao=new $,nr=new $,oo=new $,$i=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ro.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=qn.dot(this.direction),l=-qn.dot(er),c=qn.lengthSq(),u=Math.abs(1-a*a),f,m,h,x;if(u>0)if(f=a*l-o,m=a*o-l,x=r*u,f>=0)if(m>=-x)if(m<=x){let M=1/u;f*=M,m*=M,h=f*(f+a*m+2*o)+m*(a*f+m+2*l)+c}else m=r,f=Math.max(0,-(a*m+o)),h=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(a*m+o)),h=-f*f+m*(m+2*l)+c;else m<=-x?(f=Math.max(0,-(-a*r+o)),m=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+m*(m+2*l)+c):m<=x?(f=0,m=Math.min(Math.max(-r,-l),r),h=m*(m+2*l)+c):(f=Math.max(0,-(a*r+o)),m=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+m*(m+2*l)+c);else m=a>0?-r:r,f=Math.max(0,-(a*m+o)),h=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ro).addScaledVector(er,m),h}intersectSphere(t,e){An.subVectors(t.center,this.origin);let n=An.dot(this.direction),s=An.dot(An)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(o=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,s,r){ao.subVectors(e,t),nr.subVectors(n,t),oo.crossVectors(ao,nr);let a=this.direction.dot(oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,t);let l=o*this.direction.dot(nr.crossVectors(qn,nr));if(l<0)return null;let c=o*this.direction.dot(ao.cross(qn));if(c<0||l+c>a)return null;let u=-o*qn.dot(oo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,s,r,a,o,l,c,u,f,m,h,x,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,m,h,x,M,g)}set(t,e,n,s,r,a,o,l,c,u,f,m,h,x,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=m,p[3]=h,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=a*u,h=a*f,x=o*u,M=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+x*c,e[5]=m-M*c,e[9]=-o*l,e[2]=M-m*c,e[6]=x+h*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*u,h=l*f,x=c*u,M=c*f;e[0]=m+M*o,e[4]=x*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-x,e[6]=M+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*u,h=l*f,x=c*u,M=c*f;e[0]=m-M*o,e[4]=-a*f,e[8]=x+h*o,e[1]=h+x*o,e[5]=a*u,e[9]=M-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*u,h=a*f,x=o*u,M=o*f;e[0]=l*u,e[4]=x*c-h,e[8]=m*c+M,e[1]=l*f,e[5]=M*c+m,e[9]=h*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,h=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=M-m*f,e[8]=x*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+x,e[10]=m-M*f}else if(t.order==="XZY"){let m=a*l,h=a*c,x=o*l,M=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=m*f+M,e[5]=a*u,e[9]=h*f-x,e[2]=x*f-h,e[6]=o*u,e[10]=M*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dh,t,fh)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Yn.crossVectors(n,Qe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Yn.crossVectors(n,Qe)),Yn.normalize(),ir.crossVectors(Qe,Yn),s[0]=Yn.x,s[4]=ir.x,s[8]=Qe.x,s[1]=Yn.y,s[5]=ir.y,s[9]=Qe.y,s[2]=Yn.z,s[6]=ir.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],h=n[13],x=n[2],M=n[6],g=n[10],p=n[14],B=n[3],N=n[7],C=n[11],X=n[15],V=s[0],q=s[4],tt=s[8],E=s[12],T=s[1],G=s[5],U=s[9],Y=s[13],k=s[2],et=s[6],it=s[10],ht=s[14],J=s[3],ct=s[7],dt=s[11],lt=s[15];return r[0]=a*V+o*T+l*k+c*J,r[4]=a*q+o*G+l*et+c*ct,r[8]=a*tt+o*U+l*it+c*dt,r[12]=a*E+o*Y+l*ht+c*lt,r[1]=u*V+f*T+m*k+h*J,r[5]=u*q+f*G+m*et+h*ct,r[9]=u*tt+f*U+m*it+h*dt,r[13]=u*E+f*Y+m*ht+h*lt,r[2]=x*V+M*T+g*k+p*J,r[6]=x*q+M*G+g*et+p*ct,r[10]=x*tt+M*U+g*it+p*dt,r[14]=x*E+M*Y+g*ht+p*lt,r[3]=B*V+N*T+C*k+X*J,r[7]=B*q+N*G+C*et+X*ct,r[11]=B*tt+N*U+C*it+X*dt,r[15]=B*E+N*Y+C*ht+X*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],m=t[10],h=t[14],x=t[3],M=t[7],g=t[11],p=t[15];return x*(+r*l*f-s*c*f-r*o*m+n*c*m+s*o*h-n*l*h)+M*(+e*l*h-e*c*m+r*a*m-s*a*h+s*c*u-r*l*u)+g*(+e*c*f-e*o*h-r*a*f+n*a*h+r*o*u-n*c*u)+p*(-s*o*u-e*l*f+e*o*m+s*a*f-n*a*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],m=t[10],h=t[11],x=t[12],M=t[13],g=t[14],p=t[15],B=f*g*c-M*m*c+M*l*h-o*g*h-f*l*p+o*m*p,N=x*m*c-u*g*c-x*l*h+a*g*h+u*l*p-a*m*p,C=u*M*c-x*f*c+x*o*h-a*M*h-u*o*p+a*f*p,X=x*f*l-u*M*l-x*o*m+a*M*m+u*o*g-a*f*g,V=e*B+n*N+s*C+r*X;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return t[0]=B*q,t[1]=(M*m*r-f*g*r-M*s*h+n*g*h+f*s*p-n*m*p)*q,t[2]=(o*g*r-M*l*r+M*s*c-n*g*c-o*s*p+n*l*p)*q,t[3]=(f*l*r-o*m*r-f*s*c+n*m*c+o*s*h-n*l*h)*q,t[4]=N*q,t[5]=(u*g*r-x*m*r+x*s*h-e*g*h-u*s*p+e*m*p)*q,t[6]=(x*l*r-a*g*r-x*s*c+e*g*c+a*s*p-e*l*p)*q,t[7]=(a*m*r-u*l*r+u*s*c-e*m*c-a*s*h+e*l*h)*q,t[8]=C*q,t[9]=(x*f*r-u*M*r-x*n*h+e*M*h+u*n*p-e*f*p)*q,t[10]=(a*M*r-x*o*r+x*n*c-e*M*c-a*n*p+e*o*p)*q,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*h-e*o*h)*q,t[12]=X*q,t[13]=(u*M*s-x*f*s+x*n*m-e*M*m-u*n*g+e*f*g)*q,t[14]=(x*o*s-a*M*s-x*n*l+e*M*l+a*n*g-e*o*g)*q,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*m+e*o*m)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,m=r*c,h=r*u,x=r*f,M=a*u,g=a*f,p=o*f,B=l*c,N=l*u,C=l*f,X=n.x,V=n.y,q=n.z;return s[0]=(1-(M+p))*X,s[1]=(h+C)*X,s[2]=(x-N)*X,s[3]=0,s[4]=(h-C)*V,s[5]=(1-(m+p))*V,s[6]=(g+B)*V,s[7]=0,s[8]=(x+N)*q,s[9]=(g-B)*q,s[10]=(1-(m+M))*q,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Pi.set(s[0],s[1],s[2]).length(),a=Pi.set(s[4],s[5],s[6]).length(),o=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,u=1/a,f=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=f,hn.elements[9]*=f,hn.elements[10]*=f,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),h=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===fn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ss)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),m=-(e+t)/(e-t),h=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===fn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ss)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pi=new $,hn=new we,dh=new $(0,0,0),fh=new $(1,1,1),Yn=new $,ir=new $,Qe=new $,_c=new we,xc=new Nn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],m=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ph=0,vc=new $,Li=new Nn,Cn=new we,sr=new $,ps=new $,mh=new $,gh=new Nn,yc=new $(1,0,0),Mc=new $(0,1,0),Sc=new $(0,0,1),bc={type:"added"},_h={type:"removed"},Di={type:"childadded",child:null},co={type:"childremoved",child:null},Ze=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new vn,n=new Nn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new te}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ps,sr,this.up):Cn.lookAt(sr,ps,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Cn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_h),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,gh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),m=a(t.skeletons),h=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new $(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new $,Rn=new $,lo=new $,In=new $,Ui=new $,Ni=new $,wc=new $,ho=new $,uo=new $,fo=new $,po=new Ee,mo=new Ee,go=new Ee,Pn=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Rn.subVectors(n,e),lo.subVectors(t,e);let a=un.dot(un),o=un.dot(Rn),l=un.dot(lo),c=Rn.dot(Rn),u=Rn.dot(lo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let m=1/f,h=(c*l-o*u)*m,x=(a*u-o*l)*m;return r.set(1-h-x,x,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Rn.subVectors(t,e),un.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ui.subVectors(s,n),Ni.subVectors(r,n),ho.subVectors(t,n);let l=Ui.dot(ho),c=Ni.dot(ho);if(l<=0&&c<=0)return e.copy(n);uo.subVectors(t,s);let u=Ui.dot(uo),f=Ni.dot(uo);if(u>=0&&f<=u)return e.copy(s);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Ui,a);fo.subVectors(t,r);let h=Ui.dot(fo),x=Ni.dot(fo);if(x>=0&&h<=x)return e.copy(r);let M=h*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ni,o);let g=u*x-h*f;if(g<=0&&f-u>=0&&h-x>=0)return wc.subVectors(r,s),o=(f-u)/(f-u+(h-x)),e.copy(s).addScaledVector(wc,o);let p=1/(g+M+m);return a=M*p,o=m*p,e.copy(n).addScaledVector(Ui,a).addScaledVector(Ni,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function _o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=oh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Cl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return le.workingToColorSpace(Ve.copy(this),t),Math.round(re(Ve.r*255,0,255))*65536+Math.round(re(Ve.g*255,0,255))*256+Math.round(re(Ve.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=tn){le.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(rr);let n=Qa(Zn.h,rr.h,e),s=Qa(Zn.s,rr.s,e),r=Qa(Zn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new oe;oe.NAMES=Cl;var xh=0,yn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=di,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Er,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==Er&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mi=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new $,ar=new ie,vh=0,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rr,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rr&&(t.usage=this.usage),t}};var Ts=class extends Ye{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Es=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},yh=0,an=new we,xo=new Ze,Fi=new $,je=new Qn,ms=new Qn,Fe=new $,be=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qo(t)?As:Es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(je.min,ms.min),je.expandByPoint(Fe),Fe.addVectors(je.max,ms.max),je.expandByPoint(Fe)):(je.expandByPoint(ms.min),je.expandByPoint(ms.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fe.fromBufferAttribute(o,c),l&&(Fi.fromBufferAttribute(t,c),Fe.add(Fi)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let tt=0;tt<n.count;tt++)o[tt]=new $,l[tt]=new $;let c=new $,u=new $,f=new $,m=new ie,h=new ie,x=new ie,M=new $,g=new $;function p(tt,E,T){c.fromBufferAttribute(n,tt),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,T),m.fromBufferAttribute(r,tt),h.fromBufferAttribute(r,E),x.fromBufferAttribute(r,T),u.sub(c),f.sub(c),h.sub(m),x.sub(m);let G=1/(h.x*x.y-x.x*h.y);isFinite(G)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(G),g.copy(f).multiplyScalar(h.x).addScaledVector(u,-x.x).multiplyScalar(G),o[tt].add(M),o[E].add(M),o[T].add(M),l[tt].add(g),l[E].add(g),l[T].add(g))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let tt=0,E=B.length;tt<E;++tt){let T=B[tt],G=T.start,U=T.count;for(let Y=G,k=G+U;Y<k;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let N=new $,C=new $,X=new $,V=new $;function q(tt){X.fromBufferAttribute(s,tt),V.copy(X);let E=o[tt];N.copy(E),N.sub(X.multiplyScalar(X.dot(E))).normalize(),C.crossVectors(V,E);let G=C.dot(l[tt])<0?-1:1;a.setXYZW(tt,N.x,N.y,N.z,G)}for(let tt=0,E=B.length;tt<E;++tt){let T=B[tt],G=T.start,U=T.count;for(let Y=G,k=G+U;Y<k;Y+=3)q(t.getX(Y+0)),q(t.getX(Y+1)),q(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,u=new $,f=new $;if(t)for(let m=0,h=t.count;m<h;m+=3){let x=t.getX(m+0),M=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,h=e.count;m<h;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,m=new c.constructor(l.length*u),h=0,x=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?h=l[M]*o.data.stride+o.offset:h=l[M]*u;for(let p=0;p<u;p++)m[x++]=c[h++]}return new Ye(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let m=c[u],h=t(m,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let m=0,h=f.length;m<h;m++)u.push(f[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=new we,li=new $i,or=new jn,Ec=new $,cr=new $,lr=new $,hr=new $,vo=new $,ur=new $,Ac=new $,dr=new $,Le=class extends Ze{constructor(t=new be,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],f=r[l];u!==0&&(vo.fromBufferAttribute(f,t),a?ur.addScaledVector(vo,u):ur.addScaledVector(vo.sub(e),u))}e.add(ur)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(or.containsPoint(li.origin)===!1&&(li.intersectSphere(or,Ec)===null||li.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),li.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let g=m[x],p=a[g.materialIndex],B=Math.max(g.start,h.start),N=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let C=B,X=N;C<X;C+=3){let V=o.getX(C),q=o.getX(C+1),tt=o.getX(C+2);s=fr(this,p,t,n,c,u,f,V,q,tt),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),M=Math.min(o.count,h.start+h.count);for(let g=x,p=M;g<p;g+=3){let B=o.getX(g),N=o.getX(g+1),C=o.getX(g+2);s=fr(this,a,t,n,c,u,f,B,N,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=m.length;x<M;x++){let g=m[x],p=a[g.materialIndex],B=Math.max(g.start,h.start),N=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let C=B,X=N;C<X;C+=3){let V=C,q=C+1,tt=C+2;s=fr(this,p,t,n,c,u,f,V,q,tt),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let g=x,p=M;g<p;g+=3){let B=g,N=g+1,C=g+2;s=fr(this,a,t,n,c,u,f,B,N,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mh(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Dn,o),l===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:i}}function fr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,cr),i.getVertexPosition(l,lr),i.getVertexPosition(c,hr);let u=Mh(i,t,e,n,cr,lr,hr,Ac);if(u){let f=new $;Pn.getBarycoord(Ac,cr,lr,hr,f),s&&(u.uv=Pn.getInterpolatedAttribute(s,o,l,c,f,new ie)),r&&(u.uv1=Pn.getInterpolatedAttribute(r,o,l,c,f,new ie)),a&&(u.normal=Pn.getInterpolatedAttribute(a,o,l,c,f,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new $,materialIndex:0};Pn.getNormal(cr,lr,hr,m.normal),u.face=m,u.barycoord=f}return u}var Ki=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],m=0,h=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function x(M,g,p,B,N,C,X,V,q,tt,E){let T=C/q,G=X/tt,U=C/2,Y=X/2,k=V/2,et=q+1,it=tt+1,ht=0,J=0,ct=new $;for(let dt=0;dt<it;dt++){let lt=dt*G-Y;for(let xt=0;xt<et;xt++){let Jt=xt*T-U;ct[M]=Jt*B,ct[g]=lt*N,ct[p]=k,c.push(ct.x,ct.y,ct.z),ct[M]=0,ct[g]=0,ct[p]=V>0?1:-1,u.push(ct.x,ct.y,ct.z),f.push(xt/q),f.push(1-dt/tt),ht+=1}}for(let dt=0;dt<tt;dt++)for(let lt=0;lt<q;lt++){let xt=m+lt+et*dt,Jt=m+lt+et*(dt+1),vt=m+(lt+1)+et*(dt+1),$t=m+(lt+1)+et*dt;l.push(xt,Jt,$t),l.push(Jt,vt,$t),J+=6}o.addGroup(h,J,E),h+=J,m+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Sh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Rl={clone:vi,merge:Xe},bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vi(t.uniforms),this.uniformsGroups=Sh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Cs=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new $,Cc=new ie,Rc=new ie,He=class extends Cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Rc),e.subVectors(Rc,Cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oi=-90,Bi=1,Ur=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Oi,Bi,t,e);s.layers=this.layers,this.add(s);let r=new He(Oi,Bi,t,e);r.layers=this.layers,this.add(r);let a=new He(Oi,Bi,t,e);a.layers=this.layers,this.add(a);let o=new He(Oi,Bi,t,e);o.layers=this.layers,this.add(o);let l=new He(Oi,Bi,t,e);l.layers=this.layers,this.add(l);let c=new He(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,m,h),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Rs=class extends We{constructor(t=[],e=_i,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ki(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Bn});r.uniforms.tEquirect.value=e;let a=new Le(s,r),o=e.minFilter;return e.minFilter===ii&&(e.minFilter=en),new Ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_n=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Th={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),h=.02,x=.005;c.inputState.pinching&&m>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Th)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ji=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rr,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new $,Is=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ts=class extends yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zi,gs=new $,ki=new $,Vi=new $,Hi=new ie,_s=new ie,Il=new we,pr=new $,xs=new $,mr=new $,Ic=new ie,yo=new ie,Pc=new ie,Ps=class extends Ze{constructor(t=new ts){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new Is(n,3,0,!1)),zi.setAttribute("uv",new Is(n,2,3,!1))}this.geometry=zi,this.material=t,this.center=new ie(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),Il.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Vi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;gr(pr.set(-.5,-.5,0),Vi,a,ki,s,r),gr(xs.set(.5,-.5,0),Vi,a,ki,s,r),gr(mr.set(.5,.5,0),Vi,a,ki,s,r),Ic.set(0,0),yo.set(1,0),Pc.set(1,1);let o=t.ray.intersectTriangle(pr,xs,mr,!1,gs);if(o===null&&(gr(xs.set(-.5,.5,0),Vi,a,ki,s,r),yo.set(0,1),o=t.ray.intersectTriangle(pr,mr,xs,!1,gs),o===null))return;let l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:Pn.getInterpolation(gs,pr,xs,mr,Ic,yo,Pc,new ie),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function gr(i,t,e,n,s,r){Hi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_s.x=r*Hi.x-s*Hi.y,_s.y=s*Hi.x+r*Hi.y):_s.copy(Hi),i.copy(t),i.x+=_s.x,i.y+=_s.y,i.applyMatrix4(Il)}var Ls=class extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,u=Ge,f,m){super(null,a,o,l,c,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mo=new $,Eh=new $,Ah=new te,mn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mo.subVectors(n,e).cross(Eh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ah.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hi=new jn,Ch=new ie(.5,.5),_r=new $,Ds=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],m=r[6],h=r[7],x=r[8],M=r[9],g=r[10],p=r[11],B=r[12],N=r[13],C=r[14],X=r[15];if(s[0].setComponents(c-a,h-u,p-x,X-B).normalize(),s[1].setComponents(c+a,h+u,p+x,X+B).normalize(),s[2].setComponents(c+o,h+f,p+M,X+N).normalize(),s[3].setComponents(c-o,h-f,p-M,X-N).normalize(),n)s[4].setComponents(l,m,g,C).normalize(),s[5].setComponents(c-l,h-m,p-g,X-C).normalize();else if(s[4].setComponents(c-l,h-m,p-g,X-C).normalize(),e===fn)s[5].setComponents(c+l,h+m,p+g,X+C).normalize();else if(e===Ss)s[5].setComponents(l,m,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=Ch.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Or=new $,Br=new $,Lc=new we,vs=new $i,xr=new jn,So=new $,Dc=new $,Us=class extends Ze{constructor(t=new be,e=new es){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Or.fromBufferAttribute(e,s-1),Br.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Or.distanceTo(Br);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,t.ray.intersectsSphere(xr)===!1)return;Lc.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Lc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let M=h,g=x-1;M<g;M+=c){let p=u.getX(M),B=u.getX(M+1),N=vr(this,t,vs,l,p,B,M);N&&e.push(N)}if(this.isLineLoop){let M=u.getX(x-1),g=u.getX(h),p=vr(this,t,vs,l,M,g,x-1);p&&e.push(p)}}else{let h=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let M=h,g=x-1;M<g;M+=c){let p=vr(this,t,vs,l,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){let M=vr(this,t,vs,l,x-1,h,x-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Or.fromBufferAttribute(o,s),Br.fromBufferAttribute(o,r),e.distanceSqToSegment(Or,Br,So,Dc)>n)return;So.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(So);if(!(c<t.near||c>t.far))return{distance:c,point:Dc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Uc=new $,Nc=new $,Ns=class extends Us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uc.fromBufferAttribute(e,s),Nc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uc.distanceTo(Nc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fs=class extends Us{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},zr=class extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fc=new we,Co=new $i,yr=new jn,Mr=new $,Fn=class extends Ze{constructor(t=new be,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,t.ray.intersectsSphere(yr)===!1)return;Fc.copy(s).invert(),Co.copy(t.ray).applyMatrix4(Fc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let x=m,M=h;x<M;x++){let g=c.getX(x);Mr.fromBufferAttribute(f,g),Oc(Mr,g,l,s,t,e,this)}}else{let m=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let x=m,M=h;x<M;x++)Mr.fromBufferAttribute(f,x),Oc(Mr,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oc(i,t,e,n,s,r,a){let o=Co.distanceSqToPoint(i);if(o<e){let l=new $;Co.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var On=class extends We{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends We{constructor(t,e,n=si,s,r,a,o=Ge,l=Ge,c,u=qi,f=1){if(u!==qi&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bs=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var kr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],m=n[s+1]-u,h=(a-u)/m;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ie:new $);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],a=[],o=new $,l=new we;for(let h=0;h<=t;h++){let x=h/t;s[h]=this.getTangentAt(x,new $)}r[0]=new $,a[0]=new $;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(re(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,x))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(re(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],h*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Rh(i,t){let e=1-i;return e*e*e*t}function Ih(i,t){let e=1-i;return 3*e*e*i*t}function Ph(i,t){return 3*(1-i)*i*i*t}function Lh(i,t){return i*i*i*t}function bo(i,t,e,n,s){return Rh(i,t)+Ih(i,e)+Ph(i,n)+Lh(i,s)}var zs=class extends kr{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bo(t,s.x,r.x,a.x,o.x),bo(t,s.y,r.y,a.y,o.y),bo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};var ti=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,m=e/l,h=[],x=[],M=[],g=[];for(let p=0;p<u;p++){let B=p*m-a;for(let N=0;N<c;N++){let C=N*f-r;x.push(C,-B,0),M.push(0,0,1),g.push(N/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let B=0;B<o;B++){let N=B+c*p,C=B+c*(p+1),X=B+1+c*(p+1),V=B+1+c*p;h.push(N,C,V),h.push(C,X,V)}this.setIndex(h),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(M,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vr=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ml,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hr=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gr=class extends gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wo,endingEnd:wo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case To:r=t,o=2*e-n;break;case Eo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case To:a=t,l=2*n-e;break;case Eo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,h=this._weightNext,x=(n-e)/(s-e),M=x*x,g=M*x,p=-m*g+2*m*M-m*x,B=(1+m)*g+(-1.5-2*m)*M+(-.5+m)*x+1,N=(-1-h)*g+(1.5+h)*M+.5*x,C=h*g-h*M;for(let X=0;X!==o;++X)r[X]=p*a[u+X]+B*a[c+X]+N*a[l+X]+C*a[f+X];return r}},Wr=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*f+a[l+m]*u;return r}},Xr=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ys:e=this.InterpolantFactoryMethodDiscrete;break;case Cr:e=this.InterpolantFactoryMethodLinear;break;case br:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return br}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===br,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,m=f-n,h=f+n;for(let x=0;x!==n;++x){let M=e[f+x];if(M!==e[m+x]||M!==e[h+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,m=a*n;for(let h=0;h!==n;++h)e[m+h]=e[f+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Cr;var ei=class extends nn{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=ys;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="color";var Yr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Yr.prototype.ValueTypeName="number";var Zr=class extends gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ks=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zr(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends nn{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=ys;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Jr.prototype.ValueTypeName="vector";var wr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$r=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let h=c[f],x=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pl=new $r,ns=class{constructor(t){this.manager=t!==void 0?t:Pl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi=new WeakMap,Kr=class extends ns{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Gi.get(a);f===void 0&&(f=[],Gi.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Yi("img");function l(){u(),e&&e(this);let f=Gi.get(this)||[];for(let m=0;m<f.length;m++){let h=f[m];h.onLoad&&h.onLoad(this)}Gi.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),wr.remove(`image:${t}`);let m=Gi.get(this)||[];for(let h=0;h<m.length;h++){let x=m[h];x.onError&&x.onError(f)}Gi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wr.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Vs=class extends ns{constructor(t){super(t)}load(t,e,n,s){let r=new We,a=new Kr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var is=class extends Cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qr=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zo="\\[\\]\\.:\\/",Uh=new RegExp("["+Zo+"]","g"),Jo="[^"+Zo+"]",Nh="[^"+Zo.replace("\\.","")+"]",Fh=/((?:WC+[\/:])*)/.source.replace("WC",Jo),Oh=/(WCOD+)?/.source.replace("WCOD",Nh),Bh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),zh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),kh=new RegExp("^"+Fh+Oh+Bh+zh+"$"),Vh=["material","materials","bones","map"],Ro=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uh,"")}static parseTrackName(t){let e=kh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ro;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xm=new Float32Array(1);function $o(i,t,e,n){let s=Hh(n);switch(e){case ko:return i*t;case Ho:return i*t/s.components*s.byteLength;case fa:return i*t/s.components*s.byteLength;case Go:return i*t*2/s.components*s.byteLength;case pa:return i*t*2/s.components*s.byteLength;case Vo:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case ma:return i*t*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Ba:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ka:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hh(i){switch(i){case Sn:case Fo:return{byteLength:1,components:1};case ss:case Oo:case rs:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case si:case ha:case on:return{byteLength:4,components:1};case Bo:case zo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jr);function eh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gh(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,x)=>h.start-x.start);let m=0;for(let h=1;h<f.length;h++){let x=f[m],M=f[h];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++m,f[m]=M)}f.length=m+1;for(let h=0,x=f.length;h<x;h++){let M=f[h];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$h=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,su=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ru=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Su=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ru=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Fu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$u=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ku=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ju=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ad=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Td=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ld=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Od=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$d=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Kd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,af=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,of=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,df=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ff=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_f=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:Zh,alphatest_pars_fragment:Jh,aomap_fragment:$h,aomap_pars_fragment:Kh,batching_pars_vertex:Qh,batching_vertex:jh,begin_vertex:tu,beginnormal_vertex:eu,bsdfs:nu,iridescence_fragment:iu,bumpmap_pars_fragment:su,clipping_planes_fragment:ru,clipping_planes_pars_fragment:au,clipping_planes_pars_vertex:ou,clipping_planes_vertex:cu,color_fragment:lu,color_pars_fragment:hu,color_pars_vertex:uu,color_vertex:du,common:fu,cube_uv_reflection_fragment:pu,defaultnormal_vertex:mu,displacementmap_pars_vertex:gu,displacementmap_vertex:_u,emissivemap_fragment:xu,emissivemap_pars_fragment:vu,colorspace_fragment:yu,colorspace_pars_fragment:Mu,envmap_fragment:Su,envmap_common_pars_fragment:bu,envmap_pars_fragment:wu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Fu,envmap_vertex:Eu,fog_vertex:Au,fog_pars_vertex:Cu,fog_fragment:Ru,fog_pars_fragment:Iu,gradientmap_pars_fragment:Pu,lightmap_pars_fragment:Lu,lights_lambert_fragment:Du,lights_lambert_pars_fragment:Uu,lights_pars_begin:Nu,lights_toon_fragment:Ou,lights_toon_pars_fragment:Bu,lights_phong_fragment:zu,lights_phong_pars_fragment:ku,lights_physical_fragment:Vu,lights_physical_pars_fragment:Hu,lights_fragment_begin:Gu,lights_fragment_maps:Wu,lights_fragment_end:Xu,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Yu,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:Ju,map_fragment:$u,map_pars_fragment:Ku,map_particle_fragment:Qu,map_particle_pars_fragment:ju,metalnessmap_fragment:td,metalnessmap_pars_fragment:ed,morphinstance_vertex:nd,morphcolor_vertex:id,morphnormal_vertex:sd,morphtarget_pars_vertex:rd,morphtarget_vertex:ad,normal_fragment_begin:od,normal_fragment_maps:cd,normal_pars_fragment:ld,normal_pars_vertex:hd,normal_vertex:ud,normalmap_pars_fragment:dd,clearcoat_normal_fragment_begin:fd,clearcoat_normal_fragment_maps:pd,clearcoat_pars_fragment:md,iridescence_pars_fragment:gd,opaque_fragment:_d,packing:xd,premultiplied_alpha_fragment:vd,project_vertex:yd,dithering_fragment:Md,dithering_pars_fragment:Sd,roughnessmap_fragment:bd,roughnessmap_pars_fragment:wd,shadowmap_pars_fragment:Td,shadowmap_pars_vertex:Ed,shadowmap_vertex:Ad,shadowmask_pars_fragment:Cd,skinbase_vertex:Rd,skinning_pars_vertex:Id,skinning_vertex:Pd,skinnormal_vertex:Ld,specularmap_fragment:Dd,specularmap_pars_fragment:Ud,tonemapping_fragment:Nd,tonemapping_pars_fragment:Fd,transmission_fragment:Od,transmission_pars_fragment:Bd,uv_pars_fragment:zd,uv_pars_vertex:kd,uv_vertex:Vd,worldpos_vertex:Hd,background_vert:Gd,background_frag:Wd,backgroundCube_vert:Xd,backgroundCube_frag:qd,cube_vert:Yd,cube_frag:Zd,depth_vert:Jd,depth_frag:$d,distanceRGBA_vert:Kd,distanceRGBA_frag:Qd,equirect_vert:jd,equirect_frag:tf,linedashed_vert:ef,linedashed_frag:nf,meshbasic_vert:sf,meshbasic_frag:rf,meshlambert_vert:af,meshlambert_frag:of,meshmatcap_vert:cf,meshmatcap_frag:lf,meshnormal_vert:hf,meshnormal_frag:uf,meshphong_vert:df,meshphong_frag:ff,meshphysical_vert:pf,meshphysical_frag:mf,meshtoon_vert:gf,meshtoon_frag:_f,points_vert:xf,points_frag:vf,shadow_vert:yf,shadow_frag:Mf,sprite_vert:Sf,sprite_frag:bf},Rt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},bn={basic:{uniforms:Xe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Xe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Xe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Xe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Xe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Xe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Xe([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Xe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Xe([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Xe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Xe([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Xe([Rt.common,Rt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Xe([Rt.lights,Rt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};bn.physical={uniforms:Xe([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Wa={r:0,b:0,g:0},yi=new vn,wf=new we;function Tf(i,t,e,n,s,r,a){let o=new oe(0),l=r===!0?0:1,c,u,f=null,m=0,h=null;function x(N){let C=N.isScene===!0?N.background:null;return C&&C.isTexture&&(C=(N.backgroundBlurriness>0?e:t).get(C)),C}function M(N){let C=!1,X=x(N);X===null?p(o,l):X&&X.isColor&&(p(X,1),C=!0);let V=i.xr.getEnvironmentBlendMode();V==="additive"?n.buffers.color.setClear(0,0,0,1,a):V==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(N,C){let X=x(C);X&&(X.isCubeTexture||X.mapping===Hs)?(u===void 0&&(u=new Le(new Ki(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:vi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(V,q,tt){this.matrixWorld.copyPosition(tt.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),yi.copy(C.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),u.material.uniforms.envMap.value=X,u.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wf.makeRotationFromEuler(yi)),u.material.toneMapped=le.getTransfer(X.colorSpace)!==me,(f!==X||m!==X.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=X,m=X.version,h=i.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null)):X&&X.isTexture&&(c===void 0&&(c=new Le(new ti(2,2),new Ae({name:"BackgroundMaterial",uniforms:vi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=X,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=le.getTransfer(X.colorSpace)!==me,X.matrixAutoUpdate===!0&&X.updateMatrix(),c.material.uniforms.uvTransform.value.copy(X.matrix),(f!==X||m!==X.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=X,m=X.version,h=i.toneMapping),c.layers.enableAll(),N.unshift(c,c.geometry,c.material,0,0,null))}function p(N,C){N.getRGB(Wa,Yo(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,C,a)}function B(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(N,C=1){o.set(N),l=C,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(N){l=N,p(o,l)},render:M,addToRenderList:g,dispose:B}}function Ef(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(T,G,U,Y,k){let et=!1,it=f(Y,U,G);r!==it&&(r=it,c(r.object)),et=h(T,Y,U,k),et&&x(T,Y,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,C(T,G,U,Y),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,G,U){let Y=U.wireframe===!0,k=n[T.id];k===void 0&&(k={},n[T.id]=k);let et=k[G.id];et===void 0&&(et={},k[G.id]=et);let it=et[Y];return it===void 0&&(it=m(l()),et[Y]=it),it}function m(T){let G=[],U=[],Y=[];for(let k=0;k<e;k++)G[k]=0,U[k]=0,Y[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:U,attributeDivisors:Y,object:T,attributes:{},index:null}}function h(T,G,U,Y){let k=r.attributes,et=G.attributes,it=0,ht=U.getAttributes();for(let J in ht)if(ht[J].location>=0){let dt=k[J],lt=et[J];if(lt===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(lt=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(lt=T.instanceColor)),dt===void 0||dt.attribute!==lt||lt&&dt.data!==lt.data)return!0;it++}return r.attributesNum!==it||r.index!==Y}function x(T,G,U,Y){let k={},et=G.attributes,it=0,ht=U.getAttributes();for(let J in ht)if(ht[J].location>=0){let dt=et[J];dt===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(dt=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(dt=T.instanceColor));let lt={};lt.attribute=dt,dt&&dt.data&&(lt.data=dt.data),k[J]=lt,it++}r.attributes=k,r.attributesNum=it,r.index=Y}function M(){let T=r.newAttributes;for(let G=0,U=T.length;G<U;G++)T[G]=0}function g(T){p(T,0)}function p(T,G){let U=r.newAttributes,Y=r.enabledAttributes,k=r.attributeDivisors;U[T]=1,Y[T]===0&&(i.enableVertexAttribArray(T),Y[T]=1),k[T]!==G&&(i.vertexAttribDivisor(T,G),k[T]=G)}function B(){let T=r.newAttributes,G=r.enabledAttributes;for(let U=0,Y=G.length;U<Y;U++)G[U]!==T[U]&&(i.disableVertexAttribArray(U),G[U]=0)}function N(T,G,U,Y,k,et,it){it===!0?i.vertexAttribIPointer(T,G,U,k,et):i.vertexAttribPointer(T,G,U,Y,k,et)}function C(T,G,U,Y){M();let k=Y.attributes,et=U.getAttributes(),it=G.defaultAttributeValues;for(let ht in et){let J=et[ht];if(J.location>=0){let ct=k[ht];if(ct===void 0&&(ht==="instanceMatrix"&&T.instanceMatrix&&(ct=T.instanceMatrix),ht==="instanceColor"&&T.instanceColor&&(ct=T.instanceColor)),ct!==void 0){let dt=ct.normalized,lt=ct.itemSize,xt=t.get(ct);if(xt===void 0)continue;let Jt=xt.buffer,vt=xt.type,$t=xt.bytesPerElement,st=vt===i.INT||vt===i.UNSIGNED_INT||ct.gpuType===ha;if(ct.isInterleavedBufferAttribute){let mt=ct.data,Mt=mt.stride,Ht=ct.offset;if(mt.isInstancedInterleavedBuffer){for(let It=0;It<J.locationSize;It++)p(J.location+It,mt.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let It=0;It<J.locationSize;It++)g(J.location+It);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let It=0;It<J.locationSize;It++)N(J.location+It,lt/J.locationSize,vt,dt,Mt*$t,(Ht+lt/J.locationSize*It)*$t,st)}else{if(ct.isInstancedBufferAttribute){for(let mt=0;mt<J.locationSize;mt++)p(J.location+mt,ct.meshPerAttribute);T.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let mt=0;mt<J.locationSize;mt++)g(J.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let mt=0;mt<J.locationSize;mt++)N(J.location+mt,lt/J.locationSize,vt,dt,lt*$t,lt/J.locationSize*mt*$t,st)}}else if(it!==void 0){let dt=it[ht];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(J.location,dt);break;case 3:i.vertexAttrib3fv(J.location,dt);break;case 4:i.vertexAttrib4fv(J.location,dt);break;default:i.vertexAttrib1fv(J.location,dt)}}}}B()}function X(){tt();for(let T in n){let G=n[T];for(let U in G){let Y=G[U];for(let k in Y)u(Y[k].object),delete Y[k];delete G[U]}delete n[T]}}function V(T){if(n[T.id]===void 0)return;let G=n[T.id];for(let U in G){let Y=G[U];for(let k in Y)u(Y[k].object),delete Y[k];delete G[U]}delete n[T.id]}function q(T){for(let G in n){let U=n[G];if(U[T.id]===void 0)continue;let Y=U[T.id];for(let k in Y)u(Y[k].object),delete Y[k];delete U[T.id]}}function tt(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:tt,resetDefaultState:E,dispose:X,releaseStatesOfGeometry:V,releaseStatesOfProgram:q,initAttributes:M,enableAttribute:g,disableUnusedAttributes:B}}function Af(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let x=0;x<f;x++)h+=u[x];e.update(h,n,1)}function l(c,u,f,m){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<c.length;x++)a(c[x],u[x],m[x]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let x=0;for(let M=0;M<f;M++)x+=u[M]*m[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let q=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(q){return!(q!==Ke&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(q){let tt=q===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(q!==Sn&&n.convert(q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==on&&!tt)}function l(q){if(q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),B=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=x>0,V=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:B,maxVaryings:N,maxFragmentUniforms:C,vertexTextures:X,maxSamples:V}}function Rf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let h=f.length!==0||m||n!==0||s;return s=m,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,h){let x=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):c();else{let B=r?0:n,N=B*4,C=p.clippingState||null;l.value=C,C=u(x,m,N,h);for(let X=0;X!==N;++X)C[X]=e[X];p.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=B}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,m,h,x){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,x!==!0||g===null){let p=h+M*4,B=m.matrixWorldInverse;o.getNormalMatrix(B),(g===null||g.length<p)&&(g=new Float32Array(p));for(let N=0,C=h;N!==M;++N,C+=4)a.copy(f[N]).applyMatrix4(B,o),a.normal.toArray(g,C),g[C+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function If(i){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=_i:o===ca&&(a.mapping=xi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===ca)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ls=4,Ll=[.125,.215,.35,.446,.526,.582],bi=20,Ko=new is,Dl=new oe,Qo=null,jo=0,tc=0,ec=!1,Si=(1+Math.sqrt(5))/2,cs=1/Si,Ul=[new $(-Si,cs,0),new $(Si,cs,0),new $(-cs,0,Si),new $(cs,0,Si),new $(0,Si,-cs),new $(0,Si,cs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Pf=new $,Ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pf}=r;Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,jo,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_i||t.mapping===xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:rs,format:Ke,colorSpace:pi,depthBuffer:!1},s=Nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lf(r)),this._blurMaterial=Df(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Ko)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,h=f.toneMapping;f.getClearColor(Dl),f.toneMapping=kn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let M=new mi({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Le(new Ki,M),p=!1,B=t.background;B?B.isColor&&(M.color.copy(B),t.background=null,p=!0):(M.color.copy(Dl),p=!0);for(let N=0;N<6;N++){let C=N%3;C===0?(l.up.set(0,c[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[N],r.y,r.z)):C===1?(l.up.set(0,0,c[N]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[N],r.z)):(l.up.set(0,c[N],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[N]));let X=this._cubeSize;Xa(s,C*X,N>2?X:0,X,X),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=m,t.background=B}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_i||t.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ko)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ul[(s-r-1)%Ul.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Le(this._lodPlanes[s],c),m=c.uniforms,h=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*bi-1),M=r/x,g=isFinite(r)?1+Math.floor(u*M):bi;g>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bi}`);let p=[],B=0;for(let q=0;q<bi;++q){let tt=q/M,E=Math.exp(-tt*tt/2);p.push(E),q===0?B+=E:q<g&&(B+=2*E)}for(let q=0;q<p.length;q++)p[q]=p[q]/B;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=p,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:N}=this;m.dTheta.value=x,m.mipInt.value=N-n;let C=this._sizeLods[s],X=3*C*(s>N-ls?s-N+ls:0),V=4*(this._cubeSize-C);Xa(e,X,V,3*C,2*C),l.setRenderTarget(e),l.render(f,Ko)}};function Lf(i){let t=[],e=[],n=[],s=i,r=i-ls+1+Ll.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=Ll[a-i+ls-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,x=6,M=3,g=2,p=1,B=new Float32Array(M*x*h),N=new Float32Array(g*x*h),C=new Float32Array(p*x*h);for(let V=0;V<h;V++){let q=V%3*2/3-1,tt=V>2?0:-1,E=[q,tt,0,q+2/3,tt,0,q+2/3,tt+1,0,q,tt,0,q+2/3,tt+1,0,q,tt+1,0];B.set(E,M*x*V),N.set(m,g*x*V);let T=[V,V,V,V,V,V];C.set(T,p*x*V)}let X=new be;X.setAttribute("position",new Ye(B,M)),X.setAttribute("uv",new Ye(N,g)),X.setAttribute("faceIndex",new Ye(C,p)),t.push(X),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nl(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=Hs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Df(i,t,e){let n=new Float32Array(bi),s=new $(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Fl(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Ol(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function uc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Uf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===oa||l===ca,u=l===_i||l===xi;if(c||u){let f=t.get(o),m=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new Ya(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return c&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new Ya(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Nf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ff(i,t,e,n){let s={},r=new WeakMap;function a(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete s[m.id];let h=r.get(m);h&&(t.remove(h),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(f,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let h in m)t.update(m[h],i.ARRAY_BUFFER)}function c(f){let m=[],h=f.index,x=f.attributes.position,M=0;if(h!==null){let B=h.array;M=h.version;for(let N=0,C=B.length;N<C;N+=3){let X=B[N+0],V=B[N+1],q=B[N+2];m.push(X,V,V,q,q,X)}}else if(x!==void 0){let B=x.array;M=x.version;for(let N=0,C=B.length/3-1;N<C;N+=3){let X=N+0,V=N+1,q=N+2;m.push(X,V,V,q,q,X)}}else return;let g=new(qo(m)?As:Es)(m,1);g.version=M;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function u(f){let m=r.get(f);if(m){let h=f.index;h!==null&&m.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function Of(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,h){i.drawElements(n,h,r,m*a),e.update(h,n,1)}function c(m,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,m*a,x),e.update(h,n,x))}function u(m,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,m,0,x);let g=0;for(let p=0;p<x;p++)g+=h[p];e.update(g,n,1)}function f(m,h,x,M){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<m.length;p++)c(m[p]/a,h[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,m,0,M,0,x);let p=0;for(let B=0;B<x;B++)p+=h[B]*M[B];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Bf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zf(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(o);if(m===void 0||m.count!==f){let E=function(){q.dispose(),n.delete(o),o.removeEventListener("dispose",E)};m!==void 0&&m.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],B=o.morphAttributes.color||[],N=0;h===!0&&(N=1),x===!0&&(N=2),M===!0&&(N=3);let C=o.attributes.position.count*N,X=1;C>t.maxTextureSize&&(X=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let V=new Float32Array(C*X*4*f),q=new bs(V,C,X,f);q.type=on,q.needsUpdate=!0;let tt=N*4;for(let T=0;T<f;T++){let G=g[T],U=p[T],Y=B[T],k=C*X*4*T;for(let et=0;et<G.count;et++){let it=et*tt;h===!0&&(s.fromBufferAttribute(G,et),V[k+it+0]=s.x,V[k+it+1]=s.y,V[k+it+2]=s.z,V[k+it+3]=0),x===!0&&(s.fromBufferAttribute(U,et),V[k+it+4]=s.x,V[k+it+5]=s.y,V[k+it+6]=s.z,V[k+it+7]=0),M===!0&&(s.fromBufferAttribute(Y,et),V[k+it+8]=s.x,V[k+it+9]=s.y,V[k+it+10]=s.z,V[k+it+11]=Y.itemSize===4?s.w:1)}}m={count:f,texture:q,size:new ie(C,X)},n.set(o,m),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let h=0;for(let M=0;M<c.length;M++)h+=c[M];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function kf(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var nh=new We,Bl=new Os(1,1),ih=new bs,sh=new Dr,rh=new Rs,zl=[],kl=[],Vl=new Float32Array(16),Hl=new Float32Array(9),Gl=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ja(i,t){let e=kl[t];e===void 0&&(e=new Int32Array(t),kl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Gf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Wf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Xf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Gl.set(n),i.uniformMatrix2fv(this.addr,!1,Gl),Ue(e,n)}}function qf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Hl.set(n),i.uniformMatrix3fv(this.addr,!1,Hl),Ue(e,n)}}function Yf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Ue(e,n)}}function Zf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function $f(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Qf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=Wo,r=Bl):r=nh,e.setTexture2D(t||r,s)}function ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sh,s)}function sp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rh,s)}function rp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ih,s)}function ap(i){switch(i){case 5126:return Vf;case 35664:return Hf;case 35665:return Gf;case 35666:return Wf;case 35674:return Xf;case 35675:return qf;case 35676:return Yf;case 5124:case 35670:return Zf;case 35667:case 35671:return Jf;case 35668:case 35672:return $f;case 35669:case 35673:return Kf;case 5125:return Qf;case 36294:return jf;case 36295:return tp;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return rp}}function op(i,t){i.uniform1fv(this.addr,t)}function cp(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function lp(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function hp(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function up(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dp(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fp(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pp(i,t){i.uniform1iv(this.addr,t)}function mp(i,t){i.uniform2iv(this.addr,t)}function gp(i,t){i.uniform3iv(this.addr,t)}function _p(i,t){i.uniform4iv(this.addr,t)}function xp(i,t){i.uniform1uiv(this.addr,t)}function vp(i,t){i.uniform2uiv(this.addr,t)}function yp(i,t){i.uniform3uiv(this.addr,t)}function Mp(i,t){i.uniform4uiv(this.addr,t)}function Sp(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nh,r[a])}function bp(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sh,r[a])}function wp(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||rh,r[a])}function Tp(i,t,e){let n=this.cache,s=t.length,r=Ja(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ih,r[a])}function Ep(i){switch(i){case 5126:return op;case 35664:return cp;case 35665:return lp;case 35666:return hp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return _p;case 5125:return xp;case 36294:return vp;case 36295:return yp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}var ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ap(e.type)}},sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ep(e.type)}},rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Wl(i,t){i.seq.push(t),i.map[t.id]=t}function Ap(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),a=nc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wl(e,c===void 0?new ic(o,i,t):new sc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new rc(o),Wl(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Ap(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cp=37297,Rp=0;function Ip(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ql=new te;function Pp(i){le._getMatrix(ql,le.workingColorSpace,i);let t=`mat3( ${ql.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Ms:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ip(i.getShaderSource(t),o)}else return r}function Lp(i,t){let e=Pp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dp(i,t){let e;switch(t){case ol:e="Linear";break;case cl:e="Reinhard";break;case ll:e="Cineon";break;case hl:e="ACESFilmic";break;case dl:e="AgX";break;case fl:e="Neutral";break;case ul:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qa=new $;function Up(){le.getLuminanceCoefficients(qa);let i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Fp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Op(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Zl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(i){return i.replace(Bp,kp)}var zp=new Map;function kp(i,t){let e=se[t];if(e===void 0){let n=zp.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}var Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(i){return i.replace(Vp,Hp)}function Hp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Po?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _i:case xi:t="ENVMAP_TYPE_CUBE";break;case Hs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xi:t="ENVMAP_MODE_REFRACTION";break}return t}function qp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uo:t="ENVMAP_BLENDING_MULTIPLY";break;case rl:t="ENVMAP_BLENDING_MIX";break;case al:t="ENVMAP_BLENDING_ADD";break}return t}function Yp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Zp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gp(e),c=Wp(e),u=Xp(e),f=qp(e),m=Yp(e),h=Np(e),x=Fp(r),M=s.createProgram(),g,p,B=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(g=[Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?se.tonemapping_pars_fragment:"",e.toneMapping!==kn?Dp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Lp("linearToOutputTexel",e.outputColorSpace),Up(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=ac(a),a=Zl(a,e),a=Jl(a,e),o=ac(o),o=Zl(o,e),o=Jl(o,e),a=$l(a),o=$l(o),e.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let N=B+g+a,C=B+p+o,X=Xl(s,s.VERTEX_SHADER,N),V=Xl(s,s.FRAGMENT_SHADER,C);s.attachShader(M,X),s.attachShader(M,V),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function q(G){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(M)||"",Y=s.getShaderInfoLog(X)||"",k=s.getShaderInfoLog(V)||"",et=U.trim(),it=Y.trim(),ht=k.trim(),J=!0,ct=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,X,V);else{let dt=Yl(s,X,"vertex"),lt=Yl(s,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+et+`
`+dt+`
`+lt)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(it===""||ht==="")&&(ct=!1);ct&&(G.diagnostics={runnable:J,programLog:et,vertexShader:{log:it,prefix:g},fragmentShader:{log:ht,prefix:p}})}s.deleteShader(X),s.deleteShader(V),tt=new hs(s,M),E=Op(s,M)}let tt;this.getUniforms=function(){return tt===void 0&&q(this),tt};let E;this.getAttributes=function(){return E===void 0&&q(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,Cp)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=X,this.fragmentShader=V,this}var Jp=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cc(t),e.set(t,n)),n}},cc=class{constructor(t){this.id=Jp++,this.code=t,this.usedTimes=0}};function $p(i,t,e,n,s,r,a){let o=new ws,l=new oc,c=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,h=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,T,G,U,Y){let k=U.fog,et=Y.geometry,it=E.isMeshStandardMaterial?U.environment:null,ht=(E.isMeshStandardMaterial?e:t).get(E.envMap||it),J=ht&&ht.mapping===Hs?ht.image.height:null,ct=x[E.type];E.precision!==null&&(h=s.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));let dt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,lt=dt!==void 0?dt.length:0,xt=0;et.morphAttributes.position!==void 0&&(xt=1),et.morphAttributes.normal!==void 0&&(xt=2),et.morphAttributes.color!==void 0&&(xt=3);let Jt,vt,$t,st;if(ct){let ce=bn[ct];Jt=ce.vertexShader,vt=ce.fragmentShader}else Jt=E.vertexShader,vt=E.fragmentShader,l.update(E),$t=l.getVertexShaderID(E),st=l.getFragmentShaderID(E);let mt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ht=Y.isInstancedMesh===!0,It=Y.isBatchedMesh===!0,Zt=!!E.map,Ce=!!E.matcap,F=!!ht,ae=!!E.aoMap,Gt=!!E.lightMap,Wt=!!E.bumpMap,Nt=!!E.normalMap,de=!!E.displacementMap,Ft=!!E.emissiveMap,jt=!!E.metalnessMap,Te=!!E.roughnessMap,pe=E.anisotropy>0,R=E.clearcoat>0,v=E.dispersion>0,j=E.iridescence>0,rt=E.sheen>0,gt=E.transmission>0,at=pe&&!!E.anisotropyMap,Dt=R&&!!E.clearcoatMap,wt=R&&!!E.clearcoatNormalMap,Ot=R&&!!E.clearcoatRoughnessMap,Bt=j&&!!E.iridescenceMap,St=j&&!!E.iridescenceThicknessMap,Ct=rt&&!!E.sheenColorMap,Vt=rt&&!!E.sheenRoughnessMap,zt=!!E.specularMap,At=!!E.specularColorMap,Kt=!!E.specularIntensityMap,W=gt&&!!E.transmissionMap,bt=gt&&!!E.thicknessMap,Et=!!E.gradientMap,Pt=!!E.alphaMap,pt=E.alphaTest>0,ut=!!E.alphaHash,Ut=!!E.extensions,Yt=kn;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let ge={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:Jt,fragmentShader:vt,defines:E.defines,customVertexShaderID:$t,customFragmentShaderID:st,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:It,batchingColor:It&&Y._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&Y.instanceColor!==null,instancingMorph:Ht&&Y.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:pi,alphaToCoverage:!!E.alphaToCoverage,map:Zt,matcap:Ce,envMap:F,envMapMode:F&&ht.mapping,envMapCubeUVHeight:J,aoMap:ae,lightMap:Gt,bumpMap:Wt,normalMap:Nt,displacementMap:m&&de,emissiveMap:Ft,normalMapObjectSpace:Nt&&E.normalMapType===xl,normalMapTangentSpace:Nt&&E.normalMapType===_l,metalnessMap:jt,roughnessMap:Te,anisotropy:pe,anisotropyMap:at,clearcoat:R,clearcoatMap:Dt,clearcoatNormalMap:wt,clearcoatRoughnessMap:Ot,dispersion:v,iridescence:j,iridescenceMap:Bt,iridescenceThicknessMap:St,sheen:rt,sheenColorMap:Ct,sheenRoughnessMap:Vt,specularMap:zt,specularColorMap:At,specularIntensityMap:Kt,transmission:gt,transmissionMap:W,thicknessMap:bt,gradientMap:Et,opaque:E.transparent===!1&&E.blending===di&&E.alphaToCoverage===!1,alphaMap:Pt,alphaTest:pt,alphaHash:ut,combine:E.combine,mapUv:Zt&&M(E.map.channel),aoMapUv:ae&&M(E.aoMap.channel),lightMapUv:Gt&&M(E.lightMap.channel),bumpMapUv:Wt&&M(E.bumpMap.channel),normalMapUv:Nt&&M(E.normalMap.channel),displacementMapUv:de&&M(E.displacementMap.channel),emissiveMapUv:Ft&&M(E.emissiveMap.channel),metalnessMapUv:jt&&M(E.metalnessMap.channel),roughnessMapUv:Te&&M(E.roughnessMap.channel),anisotropyMapUv:at&&M(E.anisotropyMap.channel),clearcoatMapUv:Dt&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:wt&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:St&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&M(E.sheenRoughnessMap.channel),specularMapUv:zt&&M(E.specularMap.channel),specularColorMapUv:At&&M(E.specularColorMap.channel),specularIntensityMapUv:Kt&&M(E.specularIntensityMap.channel),transmissionMapUv:W&&M(E.transmissionMap.channel),thicknessMapUv:bt&&M(E.thicknessMap.channel),alphaMapUv:Pt&&M(E.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Nt||pe),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!et.attributes.uv&&(Zt||Pt),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:Y.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:xt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Zt&&E.map.isVideoTexture===!0&&le.getTransfer(E.map.colorSpace)===me,decodeVideoTextureEmissive:Ft&&E.emissiveMap.isVideoTexture===!0&&le.getTransfer(E.emissiveMap.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===$e,flipSided:E.side===Je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ut&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&E.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function p(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let G in E.defines)T.push(G),T.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(B(T,E),N(T,E),T.push(i.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function B(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function N(E,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),E.push(o.mask)}function C(E){let T=x[E.type],G;if(T){let U=bn[T];G=Rl.clone(U.uniforms)}else G=E.uniforms;return G}function X(E,T){let G;for(let U=0,Y=u.length;U<Y;U++){let k=u[U];if(k.cacheKey===T){G=k,++G.usedTimes;break}}return G===void 0&&(G=new Zp(i,T,E,r),u.push(G)),G}function V(E){if(--E.usedTimes===0){let T=u.indexOf(E);u[T]=u[u.length-1],u.pop(),E.destroy()}}function q(E){l.remove(E)}function tt(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:C,acquireProgram:X,releaseProgram:V,releaseShaderCache:q,programs:u,dispose:tt}}function Kp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ql(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,m,h,x,M,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:m,material:h,groupOrder:x,renderOrder:f.renderOrder,z:M,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=h,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=M,p.group=g),t++,p}function o(f,m,h,x,M,g){let p=a(f,m,h,x,M,g);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function l(f,m,h,x,M,g){let p=a(f,m,h,x,M,g);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,m){e.length>1&&e.sort(f||Qp),n.length>1&&n.sort(m||Ql),s.length>1&&s.sort(m||Ql)}function u(){for(let f=t,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function jp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jl,i.set(n,[a])):s>=r.length?(a=new jl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new oe};break;case"SpotLight":e={position:new $,direction:new $,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nm=0;function im(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sm(i){let t=new tm,e=em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new $);let s=new $,r=new we,a=new we;function o(c){let u=0,f=0,m=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let h=0,x=0,M=0,g=0,p=0,B=0,N=0,C=0,X=0,V=0,q=0;c.sort(im);for(let E=0,T=c.length;E<T;E++){let G=c[E],U=G.color,Y=G.intensity,k=G.distance,et=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=U.r*Y,f+=U.g*Y,m+=U.b*Y;else if(G.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(G.sh.coefficients[it],Y);q++}else if(G.isDirectionalLight){let it=t.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ht=G.shadow,J=e.get(G);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=et,n.directionalShadowMatrix[h]=G.shadow.matrix,B++}n.directional[h]=it,h++}else if(G.isSpotLight){let it=t.get(G);it.position.setFromMatrixPosition(G.matrixWorld),it.color.copy(U).multiplyScalar(Y),it.distance=k,it.coneCos=Math.cos(G.angle),it.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),it.decay=G.decay,n.spot[M]=it;let ht=G.shadow;if(G.map&&(n.spotLightMap[X]=G.map,X++,ht.updateMatrices(G),G.castShadow&&V++),n.spotLightMatrix[M]=ht.matrix,G.castShadow){let J=e.get(G);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=et,C++}M++}else if(G.isRectAreaLight){let it=t.get(G);it.color.copy(U).multiplyScalar(Y),it.halfWidth.set(G.width*.5,0,0),it.halfHeight.set(0,G.height*.5,0),n.rectArea[g]=it,g++}else if(G.isPointLight){let it=t.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),it.distance=G.distance,it.decay=G.decay,G.castShadow){let ht=G.shadow,J=e.get(G);J.shadowIntensity=ht.intensity,J.shadowBias=ht.bias,J.shadowNormalBias=ht.normalBias,J.shadowRadius=ht.radius,J.shadowMapSize=ht.mapSize,J.shadowCameraNear=ht.camera.near,J.shadowCameraFar=ht.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=et,n.pointShadowMatrix[x]=G.shadow.matrix,N++}n.point[x]=it,x++}else if(G.isHemisphereLight){let it=t.get(G);it.skyColor.copy(G.color).multiplyScalar(Y),it.groundColor.copy(G.groundColor).multiplyScalar(Y),n.hemi[p]=it,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let tt=n.hash;(tt.directionalLength!==h||tt.pointLength!==x||tt.spotLength!==M||tt.rectAreaLength!==g||tt.hemiLength!==p||tt.numDirectionalShadows!==B||tt.numPointShadows!==N||tt.numSpotShadows!==C||tt.numSpotMaps!==X||tt.numLightProbes!==q)&&(n.directional.length=h,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=B,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=C+X-V,n.spotLightMap.length=X,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=q,tt.directionalLength=h,tt.pointLength=x,tt.spotLength=M,tt.rectAreaLength=g,tt.hemiLength=p,tt.numDirectionalShadows=B,tt.numPointShadows=N,tt.numSpotShadows=C,tt.numSpotMaps=X,tt.numLightProbes=q,n.version=nm++)}function l(c,u){let f=0,m=0,h=0,x=0,M=0,g=u.matrixWorldInverse;for(let p=0,B=c.length;p<B;p++){let N=c[p];if(N.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(N.isSpotLight){let C=n.spot[h];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(N.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(N.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(N.width*.5,0,0),C.halfHeight.set(0,N.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(N.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(N.matrixWorld),C.position.applyMatrix4(g),m++}else if(N.isHemisphereLight){let C=n.hemi[M];C.direction.setFromMatrixPosition(N.matrixWorld),C.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:n}}function th(i){let t=new sm(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function rm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new th(i),t.set(s,[o])):r>=a.length?(o=new th(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,om=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cm(i,t,e){let n=new Ds,s=new ie,r=new ie,a=new Ee,o=new Vr({depthPacking:gl}),l=new Hr,c={},u=e.maxTextureSize,f={[Dn]:Je,[Je]:Dn,[$e]:$e},m=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:am,fragmentShader:om}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let x=new be;x.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Le(x,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let p=this.type;this.render=function(V,q,tt){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||V.length===0)return;let E=i.getRenderTarget(),T=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Bn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Y=p!==Mn&&this.type===Mn,k=p===Mn&&this.type!==Mn;for(let et=0,it=V.length;et<it;et++){let ht=V[et],J=ht.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ct=J.getFrameExtents();if(s.multiply(ct),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,J.mapSize.y=r.y)),J.map===null||Y===!0||k===!0){let lt=this.type!==Mn?{minFilter:Ge,magFilter:Ge}:{};J.map!==null&&J.map.dispose(),J.map=new xn(s.x,s.y,lt),J.map.texture.name=ht.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let dt=J.getViewportCount();for(let lt=0;lt<dt;lt++){let xt=J.getViewport(lt);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),U.viewport(a),J.updateMatrices(ht,lt),n=J.getFrustum(),C(q,tt,J.camera,ht,this.type)}J.isPointLightShadow!==!0&&this.type===Mn&&B(J,tt),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,T,G)};function B(V,q){let tt=t.update(M);m.defines.VSM_SAMPLES!==V.blurSamples&&(m.defines.VSM_SAMPLES=V.blurSamples,h.defines.VSM_SAMPLES=V.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new xn(s.x,s.y)),m.uniforms.shadow_pass.value=V.map.texture,m.uniforms.resolution.value=V.mapSize,m.uniforms.radius.value=V.radius,i.setRenderTarget(V.mapPass),i.clear(),i.renderBufferDirect(q,null,tt,m,M,null),h.uniforms.shadow_pass.value=V.mapPass.texture,h.uniforms.resolution.value=V.mapSize,h.uniforms.radius.value=V.radius,i.setRenderTarget(V.map),i.clear(),i.renderBufferDirect(q,null,tt,h,M,null)}function N(V,q,tt,E){let T=null,G=tt.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(G!==void 0)T=G;else if(T=tt.isPointLight===!0?l:o,i.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0||q.alphaToCoverage===!0){let U=T.uuid,Y=q.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let et=k[Y];et===void 0&&(et=T.clone(),k[Y]=et,q.addEventListener("dispose",X)),T=et}if(T.visible=q.visible,T.wireframe=q.wireframe,E===Mn?T.side=q.shadowSide!==null?q.shadowSide:q.side:T.side=q.shadowSide!==null?q.shadowSide:f[q.side],T.alphaMap=q.alphaMap,T.alphaTest=q.alphaToCoverage===!0?.5:q.alphaTest,T.map=q.map,T.clipShadows=q.clipShadows,T.clippingPlanes=q.clippingPlanes,T.clipIntersection=q.clipIntersection,T.displacementMap=q.displacementMap,T.displacementScale=q.displacementScale,T.displacementBias=q.displacementBias,T.wireframeLinewidth=q.wireframeLinewidth,T.linewidth=q.linewidth,tt.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=tt}return T}function C(V,q,tt,E,T){if(V.visible===!1)return;if(V.layers.test(q.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&T===Mn)&&(!V.frustumCulled||n.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,V.matrixWorld);let Y=t.update(V),k=V.material;if(Array.isArray(k)){let et=Y.groups;for(let it=0,ht=et.length;it<ht;it++){let J=et[it],ct=k[J.materialIndex];if(ct&&ct.visible){let dt=N(V,ct,E,T);V.onBeforeShadow(i,V,q,tt,Y,dt,J),i.renderBufferDirect(tt,null,Y,dt,V,J),V.onAfterShadow(i,V,q,tt,Y,dt,J)}}}else if(k.visible){let et=N(V,k,E,T);V.onBeforeShadow(i,V,q,tt,Y,et,null),i.renderBufferDirect(tt,null,Y,et,V,null),V.onAfterShadow(i,V,q,tt,Y,et,null)}}let U=V.children;for(let Y=0,k=U.length;Y<k;Y++)C(U[Y],q,tt,E,T)}function X(V){V.target.removeEventListener("dispose",X);for(let tt in c){let E=c[tt],T=V.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var lm={[ta]:ea,[na]:ra,[ia]:aa,[fi]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:fi};function hm(i,t){function e(){let W=!1,bt=new Ee,Et=null,Pt=new Ee(0,0,0,0);return{setMask:function(pt){Et!==pt&&!W&&(i.colorMask(pt,pt,pt,pt),Et=pt)},setLocked:function(pt){W=pt},setClear:function(pt,ut,Ut,Yt,ge){ge===!0&&(pt*=Yt,ut*=Yt,Ut*=Yt),bt.set(pt,ut,Ut,Yt),Pt.equals(bt)===!1&&(i.clearColor(pt,ut,Ut,Yt),Pt.copy(bt))},reset:function(){W=!1,Et=null,Pt.set(-1,0,0,0)}}}function n(){let W=!1,bt=!1,Et=null,Pt=null,pt=null;return{setReversed:function(ut){if(bt!==ut){let Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),bt=ut;let Yt=pt;pt=null,this.setClear(Yt)}},getReversed:function(){return bt},setTest:function(ut){ut?mt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(ut){Et!==ut&&!W&&(i.depthMask(ut),Et=ut)},setFunc:function(ut){if(bt&&(ut=lm[ut]),Pt!==ut){switch(ut){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case fi:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=ut}},setLocked:function(ut){W=ut},setClear:function(ut){pt!==ut&&(bt&&(ut=1-ut),i.clearDepth(ut),pt=ut)},reset:function(){W=!1,Et=null,Pt=null,pt=null,bt=!1}}}function s(){let W=!1,bt=null,Et=null,Pt=null,pt=null,ut=null,Ut=null,Yt=null,ge=null;return{setTest:function(ce){W||(ce?mt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(ce){bt!==ce&&!W&&(i.stencilMask(ce),bt=ce)},setFunc:function(ce,sn,Oe){(Et!==ce||Pt!==sn||pt!==Oe)&&(i.stencilFunc(ce,sn,Oe),Et=ce,Pt=sn,pt=Oe)},setOp:function(ce,sn,Oe){(ut!==ce||Ut!==sn||Yt!==Oe)&&(i.stencilOp(ce,sn,Oe),ut=ce,Ut=sn,Yt=Oe)},setLocked:function(ce){W=ce},setClear:function(ce){ge!==ce&&(i.clearStencil(ce),ge=ce)},reset:function(){W=!1,bt=null,Et=null,Pt=null,pt=null,ut=null,Ut=null,Yt=null,ge=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,h=[],x=null,M=!1,g=null,p=null,B=null,N=null,C=null,X=null,V=null,q=new oe(0,0,0),tt=0,E=!1,T=null,G=null,U=null,Y=null,k=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,ht=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(J)[1]),it=ht>=1):J.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),it=ht>=2);let ct=null,dt={},lt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Jt=new Ee().fromArray(lt),vt=new Ee().fromArray(xt);function $t(W,bt,Et,Pt){let pt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(W,ut),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Et;Ut++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(bt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ut}let st={};st[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(fi),Wt(!1),Nt(Io),mt(i.CULL_FACE),ae(Bn);function mt(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function Mt(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Ht(W,bt){return f[W]!==bt?(i.bindFramebuffer(W,bt),f[W]=bt,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function It(W,bt){let Et=h,Pt=!1;if(W){Et=m.get(bt),Et===void 0&&(Et=[],m.set(bt,Et));let pt=W.textures;if(Et.length!==pt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ut=pt.length;ut<Ut;ut++)Et[ut]=i.COLOR_ATTACHMENT0+ut;Et.length=pt.length,Pt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Et)}function Zt(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let Ce={[Kn]:i.FUNC_ADD,[Hc]:i.FUNC_SUBTRACT,[Gc]:i.FUNC_REVERSE_SUBTRACT};Ce[Wc]=i.MIN,Ce[Xc]=i.MAX;let F={[qc]:i.ZERO,[Yc]:i.ONE,[Zc]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[tl]:i.SRC_ALPHA_SATURATE,[Qc]:i.DST_COLOR,[$c]:i.DST_ALPHA,[Jc]:i.ONE_MINUS_SRC_COLOR,[Er]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[el]:i.CONSTANT_COLOR,[nl]:i.ONE_MINUS_CONSTANT_COLOR,[il]:i.CONSTANT_ALPHA,[sl]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(W,bt,Et,Pt,pt,ut,Ut,Yt,ge,ce){if(W===Bn){M===!0&&(Mt(i.BLEND),M=!1);return}if(M===!1&&(mt(i.BLEND),M=!0),W!==Vc){if(W!==g||ce!==E){if((p!==Kn||C!==Kn)&&(i.blendEquation(i.FUNC_ADD),p=Kn,C=Kn),ce)switch(W){case di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFunc(i.ONE,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Do:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}B=null,N=null,X=null,V=null,q.set(0,0,0),tt=0,g=W,E=ce}return}pt=pt||bt,ut=ut||Et,Ut=Ut||Pt,(bt!==p||pt!==C)&&(i.blendEquationSeparate(Ce[bt],Ce[pt]),p=bt,C=pt),(Et!==B||Pt!==N||ut!==X||Ut!==V)&&(i.blendFuncSeparate(F[Et],F[Pt],F[ut],F[Ut]),B=Et,N=Pt,X=ut,V=Ut),(Yt.equals(q)===!1||ge!==tt)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ge),q.copy(Yt),tt=ge),g=W,E=!1}function Gt(W,bt){W.side===$e?Mt(i.CULL_FACE):mt(i.CULL_FACE);let Et=W.side===Je;bt&&(Et=!Et),Wt(Et),W.blending===di&&W.transparent===!1?ae(Bn):ae(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Pt=W.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ft(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(W){T!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),T=W)}function Nt(W){W!==Bc?(mt(i.CULL_FACE),W!==G&&(W===Io?i.cullFace(i.BACK):W===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),G=W}function de(W){W!==U&&(it&&i.lineWidth(W),U=W)}function Ft(W,bt,Et){W?(mt(i.POLYGON_OFFSET_FILL),(Y!==bt||k!==Et)&&(i.polygonOffset(bt,Et),Y=bt,k=Et)):Mt(i.POLYGON_OFFSET_FILL)}function jt(W){W?mt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Te(W){W===void 0&&(W=i.TEXTURE0+et-1),ct!==W&&(i.activeTexture(W),ct=W)}function pe(W,bt,Et){Et===void 0&&(ct===null?Et=i.TEXTURE0+et-1:Et=ct);let Pt=dt[Et];Pt===void 0&&(Pt={type:void 0,texture:void 0},dt[Et]=Pt),(Pt.type!==W||Pt.texture!==bt)&&(ct!==Et&&(i.activeTexture(Et),ct=Et),i.bindTexture(W,bt||st[W]),Pt.type=W,Pt.texture=bt)}function R(){let W=dt[ct];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ot(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Bt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(W){Jt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Jt.copy(W))}function Vt(W){vt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),vt.copy(W))}function zt(W,bt){let Et=c.get(bt);Et===void 0&&(Et=new WeakMap,c.set(bt,Et));let Pt=Et.get(W);Pt===void 0&&(Pt=i.getUniformBlockIndex(bt,W.name),Et.set(W,Pt))}function At(W,bt){let Pt=c.get(bt).get(W);l.get(bt)!==Pt&&(i.uniformBlockBinding(bt,Pt,W.__bindingPointIndex),l.set(bt,Pt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ct=null,dt={},f={},m=new WeakMap,h=[],x=null,M=!1,g=null,p=null,B=null,N=null,C=null,X=null,V=null,q=new oe(0,0,0),tt=0,E=!1,T=null,G=null,U=null,Y=null,k=null,Jt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Mt,bindFramebuffer:Ht,drawBuffers:It,useProgram:Zt,setBlending:ae,setMaterial:Gt,setFlipSided:Wt,setCullFace:Nt,setLineWidth:de,setPolygonOffset:Ft,setScissorTest:jt,activeTexture:Te,bindTexture:pe,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:j,texImage2D:Bt,texImage3D:St,updateUBOMapping:zt,uniformBlockBinding:At,texStorage2D:wt,texStorage3D:Ot,texSubImage2D:rt,texSubImage3D:gt,compressedTexSubImage2D:at,compressedTexSubImage3D:Dt,scissor:Ct,viewport:Vt,reset:Kt}}function um(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap,f,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,v){return h?new OffscreenCanvas(R,v):Yi("canvas")}function M(R,v,j){let rt=1,gt=pe(R);if((gt.width>j||gt.height>j)&&(rt=j/Math.max(gt.width,gt.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(rt*gt.width),Dt=Math.floor(rt*gt.height);f===void 0&&(f=x(at,Dt));let wt=v?x(at,Dt):f;return wt.width=at,wt.height=Dt,wt.getContext("2d").drawImage(R,0,0,at,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+at+"x"+Dt+")."),wt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function B(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(R,v,j,rt,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at=v;if(v===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),v===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),v===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),v===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),v===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),v===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),v===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),v===i.RGBA){let Dt=gt?Ms:le.getTransfer(rt);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Dt===me?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function C(R,v){let j;return R?v===null||v===si||v===as?j=i.DEPTH24_STENCIL8:v===on?j=i.DEPTH32F_STENCIL8:v===ss&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===as?j=i.DEPTH_COMPONENT24:v===on?j=i.DEPTH_COMPONENT32F:v===ss&&(j=i.DEPTH_COMPONENT16),j}function X(R,v){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ge&&R.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function V(R){let v=R.target;v.removeEventListener("dispose",V),tt(v),v.isVideoTexture&&u.delete(v)}function q(R){let v=R.target;v.removeEventListener("dispose",q),T(v)}function tt(R){let v=n.get(R);if(v.__webglInit===void 0)return;let j=R.source,rt=m.get(j);if(rt){let gt=rt[v.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&E(R),Object.keys(rt).length===0&&m.delete(j)}n.remove(R)}function E(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let j=R.source,rt=m.get(j);delete rt[v.__cacheKey],a.memory.textures--}function T(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(v.__webglFramebuffer[rt]))for(let gt=0;gt<v.__webglFramebuffer[rt].length;gt++)i.deleteFramebuffer(v.__webglFramebuffer[rt][gt]);else i.deleteFramebuffer(v.__webglFramebuffer[rt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[rt])}else{if(Array.isArray(v.__webglFramebuffer))for(let rt=0;rt<v.__webglFramebuffer.length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[rt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let rt=0;rt<v.__webglColorRenderbuffer.length;rt++)v.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[rt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let j=R.textures;for(let rt=0,gt=j.length;rt<gt;rt++){let at=n.get(j[rt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[rt])}n.remove(R)}let G=0;function U(){G=0}function Y(){let R=G;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function k(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function et(R,v){let j=n.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&j.__version!==R.version){let rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(j,R,v);return}}else R.isExternalTexture&&(j.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+v)}function it(R,v){let j=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){st(j,R,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+v)}function ht(R,v){let j=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&j.__version!==R.version){st(j,R,v);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+v)}function J(R,v){let j=n.get(R);if(R.version>0&&j.__version!==R.version){mt(j,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+v)}let ct={[Xi]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[Ar]:i.MIRRORED_REPEAT},dt={[Ge]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},lt={[vl]:i.NEVER,[Tl]:i.ALWAYS,[yl]:i.LESS,[Wo]:i.LEQUAL,[Ml]:i.EQUAL,[wl]:i.GEQUAL,[Sl]:i.GREATER,[bl]:i.NOTEQUAL};function xt(R,v){if(v.type===on&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===la||v.magFilter===Gs||v.magFilter===ii||v.minFilter===en||v.minFilter===la||v.minFilter===Gs||v.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ct[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ct[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ct[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,lt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ge||v.minFilter!==Gs&&v.minFilter!==ii||v.type===on&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(R,v){let j=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",V));let rt=v.source,gt=m.get(rt);gt===void 0&&(gt={},m.set(rt,gt));let at=k(v);if(at!==R.__cacheKey){gt[at]===void 0&&(gt[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),gt[at].usedTimes++;let Dt=gt[R.__cacheKey];Dt!==void 0&&(gt[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(v)),R.__cacheKey=at,R.__webglTexture=gt[at].texture}return j}function vt(R,v,j){return Math.floor(Math.floor(R/j)/v)}function $t(R,v,j,rt){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,j,rt,v.data);else{at.sort((St,Ct)=>St.start-Ct.start);let Dt=0;for(let St=1;St<at.length;St++){let Ct=at[Dt],Vt=at[St],zt=Ct.start+Ct.count,At=vt(Vt.start,v.width,4),Kt=vt(Ct.start,v.width,4);Vt.start<=zt+1&&At===Kt&&vt(Vt.start+Vt.count-1,v.width,4)===At?Ct.count=Math.max(Ct.count,Vt.start+Vt.count-Ct.start):(++Dt,at[Dt]=Vt)}at.length=Dt+1;let wt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let St=0,Ct=at.length;St<Ct;St++){let Vt=at[St],zt=Math.floor(Vt.start/4),At=Math.ceil(Vt.count/4),Kt=zt%v.width,W=Math.floor(zt/v.width),bt=At,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Kt,W,bt,Et,j,rt,v.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,wt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function st(R,v,j){let rt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(rt=i.TEXTURE_3D);let gt=Jt(R,v),at=v.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+j);let Dt=n.get(at);if(at.version!==Dt.__version||gt===!0){e.activeTexture(i.TEXTURE0+j);let wt=le.getPrimaries(le.workingColorSpace),Ot=v.colorSpace===Vn?null:le.getPrimaries(v.colorSpace),Bt=v.colorSpace===Vn||wt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let St=M(v.image,!1,s.maxTextureSize);St=Te(v,St);let Ct=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),zt=N(v.internalFormat,Ct,Vt,v.colorSpace,v.isVideoTexture);xt(rt,v);let At,Kt=v.mipmaps,W=v.isVideoTexture!==!0,bt=Dt.__version===void 0||gt===!0,Et=at.dataReady,Pt=X(v,St);if(v.isDepthTexture)zt=C(v.format===os,v.type),bt&&(W?e.texStorage2D(i.TEXTURE_2D,1,zt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,zt,St.width,St.height,0,Ct,Vt,null));else if(v.isDataTexture)if(Kt.length>0){W&&bt&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,Kt[0].width,Kt[0].height);for(let pt=0,ut=Kt.length;pt<ut;pt++)At=Kt[pt],W?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At.width,At.height,Ct,Vt,At.data):e.texImage2D(i.TEXTURE_2D,pt,zt,At.width,At.height,0,Ct,Vt,At.data);v.generateMipmaps=!1}else W?(bt&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,St.width,St.height),Et&&$t(v,St,Ct,Vt)):e.texImage2D(i.TEXTURE_2D,0,zt,St.width,St.height,0,Ct,Vt,St.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){W&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,zt,Kt[0].width,Kt[0].height,St.depth);for(let pt=0,ut=Kt.length;pt<ut;pt++)if(At=Kt[pt],v.format!==Ke)if(Ct!==null)if(W){if(Et)if(v.layerUpdates.size>0){let Ut=$o(At.width,At.height,v.format,v.type);for(let Yt of v.layerUpdates){let ge=At.data.subarray(Yt*Ut/At.data.BYTES_PER_ELEMENT,(Yt+1)*Ut/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Yt,At.width,At.height,1,Ct,ge)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,At.width,At.height,St.depth,Ct,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,zt,At.width,At.height,St.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,At.width,At.height,St.depth,Ct,Vt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,zt,At.width,At.height,St.depth,0,Ct,Vt,At.data)}else{W&&bt&&e.texStorage2D(i.TEXTURE_2D,Pt,zt,Kt[0].width,Kt[0].height);for(let pt=0,ut=Kt.length;pt<ut;pt++)At=Kt[pt],v.format!==Ke?Ct!==null?W?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At.width,At.height,Ct,Vt,At.data):e.texImage2D(i.TEXTURE_2D,pt,zt,At.width,At.height,0,Ct,Vt,At.data)}else if(v.isDataArrayTexture)if(W){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,zt,St.width,St.height,St.depth),Et)if(v.layerUpdates.size>0){let pt=$o(St.width,St.height,v.format,v.type);for(let ut of v.layerUpdates){let Ut=St.data.subarray(ut*pt/St.data.BYTES_PER_ELEMENT,(ut+1)*pt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,St.width,St.height,1,Ct,Vt,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ct,Vt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,St.width,St.height,St.depth,0,Ct,Vt,St.data);else if(v.isData3DTexture)W?(bt&&e.texStorage3D(i.TEXTURE_3D,Pt,zt,St.width,St.height,St.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ct,Vt,St.data)):e.texImage3D(i.TEXTURE_3D,0,zt,St.width,St.height,St.depth,0,Ct,Vt,St.data);else if(v.isFramebufferTexture){if(bt)if(W)e.texStorage2D(i.TEXTURE_2D,Pt,zt,St.width,St.height);else{let pt=St.width,ut=St.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,zt,pt,ut,0,Ct,Vt,null),pt>>=1,ut>>=1}}else if(Kt.length>0){if(W&&bt){let pt=pe(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,zt,pt.width,pt.height)}for(let pt=0,ut=Kt.length;pt<ut;pt++)At=Kt[pt],W?Et&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct,Vt,At):e.texImage2D(i.TEXTURE_2D,pt,zt,Ct,Vt,At);v.generateMipmaps=!1}else if(W){if(bt){let pt=pe(St);e.texStorage2D(i.TEXTURE_2D,Pt,zt,pt.width,pt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Vt,St)}else e.texImage2D(i.TEXTURE_2D,0,zt,Ct,Vt,St);g(v)&&p(rt),Dt.__version=at.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function mt(R,v,j){if(v.image.length!==6)return;let rt=Jt(R,v),gt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+j);let at=n.get(gt);if(gt.version!==at.__version||rt===!0){e.activeTexture(i.TEXTURE0+j);let Dt=le.getPrimaries(le.workingColorSpace),wt=v.colorSpace===Vn?null:le.getPrimaries(v.colorSpace),Ot=v.colorSpace===Vn||Dt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Bt=v.isCompressedTexture||v.image[0].isCompressedTexture,St=v.image[0]&&v.image[0].isDataTexture,Ct=[];for(let ut=0;ut<6;ut++)!Bt&&!St?Ct[ut]=M(v.image[ut],!0,s.maxCubemapSize):Ct[ut]=St?v.image[ut].image:v.image[ut],Ct[ut]=Te(v,Ct[ut]);let Vt=Ct[0],zt=r.convert(v.format,v.colorSpace),At=r.convert(v.type),Kt=N(v.internalFormat,zt,At,v.colorSpace),W=v.isVideoTexture!==!0,bt=at.__version===void 0||rt===!0,Et=gt.dataReady,Pt=X(v,Vt);xt(i.TEXTURE_CUBE_MAP,v);let pt;if(Bt){W&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,Vt.width,Vt.height);for(let ut=0;ut<6;ut++){pt=Ct[ut].mipmaps;for(let Ut=0;Ut<pt.length;Ut++){let Yt=pt[Ut];v.format!==Ke?zt!==null?W?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,0,0,Yt.width,Yt.height,zt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,Kt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,0,0,Yt.width,Yt.height,zt,At,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut,Kt,Yt.width,Yt.height,0,zt,At,Yt.data)}}}else{if(pt=v.mipmaps,W&&bt){pt.length>0&&Pt++;let ut=pe(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(St){W?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Ct[ut].width,Ct[ut].height,zt,At,Ct[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,Ct[ut].width,Ct[ut].height,0,zt,At,Ct[ut].data);for(let Ut=0;Ut<pt.length;Ut++){let ge=pt[Ut].image[ut].image;W?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,0,0,ge.width,ge.height,zt,At,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,Kt,ge.width,ge.height,0,zt,At,ge.data)}}else{W?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,zt,At,Ct[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Kt,zt,At,Ct[ut]);for(let Ut=0;Ut<pt.length;Ut++){let Yt=pt[Ut];W?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,0,0,zt,At,Yt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ut+1,Kt,zt,At,Yt.image[ut])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),at.__version=gt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Mt(R,v,j,rt,gt,at){let Dt=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),Ot=N(j.internalFormat,Dt,wt,j.colorSpace),Bt=n.get(v),St=n.get(j);if(St.__renderTarget=v,!Bt.__hasExternalTextures){let Ct=Math.max(1,v.width>>at),Vt=Math.max(1,v.height>>at);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,at,Ot,Ct,Vt,v.depth,0,Dt,wt,null):e.texImage2D(gt,at,Ot,Ct,Vt,0,Dt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,gt,St.__webglTexture,0,de(v)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,gt,St.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,v,j){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let rt=v.depthTexture,gt=rt&&rt.isDepthTexture?rt.type:null,at=C(v.stencilBuffer,gt),Dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=de(v);Ft(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,at,v.width,v.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,R)}else{let rt=v.textures;for(let gt=0;gt<rt.length;gt++){let at=rt[gt],Dt=r.convert(at.format,at.colorSpace),wt=r.convert(at.type),Ot=N(at.internalFormat,Dt,wt,at.colorSpace),Bt=de(v);j&&Ft(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ot,v.width,v.height):Ft(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(v.depthTexture);rt.__renderTarget=v,(!rt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),et(v.depthTexture,0);let gt=rt.__webglTexture,at=de(v);if(v.depthTexture.format===qi)Ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(v.depthTexture.format===os)Ft(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Zt(R){let v=n.get(R),j=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),rt){let gt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,rt.removeEventListener("dispose",gt)};rt.addEventListener("dispose",gt),v.__depthDisposeCallback=gt}v.__boundDepthTexture=rt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let rt=R.texture.mipmaps;rt&&rt.length>0?It(v.__webglFramebuffer[0],R):It(v.__webglFramebuffer,R)}else if(j){v.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[rt]),v.__webglDepthbuffer[rt]===void 0)v.__webglDepthbuffer[rt]=i.createRenderbuffer(),Ht(v.__webglDepthbuffer[rt],R,!1);else{let gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,at)}}else{let rt=R.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ht(v.__webglDepthbuffer,R,!1);else{let gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,v,j){let rt=n.get(R);v!==void 0&&Mt(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Zt(R)}function F(R){let v=R.texture,j=n.get(R),rt=n.get(v);R.addEventListener("dispose",q);let gt=R.textures,at=R.isWebGLCubeRenderTarget===!0,Dt=gt.length>1;if(Dt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=v.version,a.memory.textures++),at){j.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(v.mipmaps&&v.mipmaps.length>0){j.__webglFramebuffer[wt]=[];for(let Ot=0;Ot<v.mipmaps.length;Ot++)j.__webglFramebuffer[wt][Ot]=i.createFramebuffer()}else j.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){j.__webglFramebuffer=[];for(let wt=0;wt<v.mipmaps.length;wt++)j.__webglFramebuffer[wt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let wt=0,Ot=gt.length;wt<Ot;wt++){let Bt=n.get(gt[wt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ft(R)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let wt=0;wt<gt.length;wt++){let Ot=gt[wt];j.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[wt]);let Bt=r.convert(Ot.format,Ot.colorSpace),St=r.convert(Ot.type),Ct=N(Ot.internalFormat,Bt,St,Ot.colorSpace,R.isXRRenderTarget===!0),Vt=de(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Ct,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,j.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(j.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,v);for(let wt=0;wt<6;wt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Mt(j.__webglFramebuffer[wt][Ot],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ot);else Mt(j.__webglFramebuffer[wt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let wt=0,Ot=gt.length;wt<Ot;wt++){let Bt=gt[wt],St=n.get(Bt),Ct=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,St.__webglTexture),xt(Ct,Bt),Mt(j.__webglFramebuffer,R,Bt,i.COLOR_ATTACHMENT0+wt,Ct,0),g(Bt)&&p(Ct)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(wt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,rt.__webglTexture),xt(wt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ot=0;Ot<v.mipmaps.length;Ot++)Mt(j.__webglFramebuffer[Ot],R,v,i.COLOR_ATTACHMENT0,wt,Ot);else Mt(j.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,wt,0);g(v)&&p(wt),e.unbindTexture()}R.depthBuffer&&Zt(R)}function ae(R){let v=R.textures;for(let j=0,rt=v.length;j<rt;j++){let gt=v[j];if(g(gt)){let at=B(R),Dt=n.get(gt).__webglTexture;e.bindTexture(at,Dt),p(at),e.unbindTexture()}}}let Gt=[],Wt=[];function Nt(R){if(R.samples>0){if(Ft(R)===!1){let v=R.textures,j=R.width,rt=R.height,gt=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(R),wt=v.length>1;if(wt)for(let Bt=0;Bt<v.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ot=R.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Bt=0;Bt<v.length;Bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);let St=n.get(v[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,j,rt,0,0,j,rt,gt,i.NEAREST),l===!0&&(Gt.length=0,Wt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(at),Wt.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Bt=0;Bt<v.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Bt]);let St=n.get(v[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function de(R){return Math.min(s.maxSamples,R.samples)}function Ft(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function jt(R){let v=a.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function Te(R,v){let j=R.colorSpace,rt=R.format,gt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||j!==pi&&j!==Vn&&(le.getTransfer(j)===me?(rt!==Ke||gt!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),v}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.setTexture2D=et,this.setTexture2DArray=it,this.setTexture3D=ht,this.setTextureCube=J,this.rebindTextures=Ce,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ft}function dm(i,t){function e(n,s=Vn){let r,a=le.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fo)return i.BYTE;if(n===Oo)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===ko)return i.ALPHA;if(n===Vo)return i.RGB;if(n===Ke)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===Go)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===qs||n===Ys)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===Ma)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Va||n===Ha||n===Ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:fm,fragmentShader:pm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,m=null,h=null,x=null,M=typeof XRWebGLBinding<"u",g=new lc,p={},B=e.getContextAttributes(),N=null,C=null,X=[],V=[],q=new ie,tt=null,E=new He;E.viewport=new Ee;let T=new He;T.viewport=new Ee;let G=[E,T],U=new Qr,Y=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let mt=X[st];return mt===void 0&&(mt=new Qi,X[st]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(st){let mt=X[st];return mt===void 0&&(mt=new Qi,X[st]=mt),mt.getGripSpace()},this.getHand=function(st){let mt=X[st];return mt===void 0&&(mt=new Qi,X[st]=mt),mt.getHandSpace()};function et(st){let mt=V.indexOf(st.inputSource);if(mt===-1)return;let Mt=X[mt];Mt!==void 0&&(Mt.update(st.inputSource,st.frame,c||a),Mt.dispatchEvent({type:st.type,data:st.inputSource}))}function it(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",ht);for(let st=0;st<X.length;st++){let mt=V[st];mt!==null&&(V[st]=null,X[st].disconnect(mt))}Y=null,k=null,g.reset();for(let st in p)delete p[st];t.setRenderTarget(N),h=null,m=null,f=null,s=null,C=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(tt),t.setSize(q.width,q.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",it),s.addEventListener("inputsourceschange",ht),B.xrCompatible!==!0&&await e.makeXRCompatible(),tt=t.getPixelRatio(),t.getSize(q),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ht=null,It=null;B.depth&&(It=B.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=B.stencil?os:qi,Ht=B.stencil?as:si);let Zt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer(Zt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new xn(m.textureWidth,m.textureHeight,{format:Ke,type:Sn,depthTexture:new Os(m.textureWidth,m.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:B.stencil,colorSpace:t.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Mt={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new xn(h.framebufferWidth,h.framebufferHeight,{format:Ke,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(st){for(let mt=0;mt<st.removed.length;mt++){let Mt=st.removed[mt],Ht=V.indexOf(Mt);Ht>=0&&(V[Ht]=null,X[Ht].disconnect(Mt))}for(let mt=0;mt<st.added.length;mt++){let Mt=st.added[mt],Ht=V.indexOf(Mt);if(Ht===-1){for(let Zt=0;Zt<X.length;Zt++)if(Zt>=V.length){V.push(Mt),Ht=Zt;break}else if(V[Zt]===null){V[Zt]=Mt,Ht=Zt;break}if(Ht===-1)break}let It=X[Ht];It&&It.connect(Mt)}}let J=new $,ct=new $;function dt(st,mt,Mt){J.setFromMatrixPosition(mt.matrixWorld),ct.setFromMatrixPosition(Mt.matrixWorld);let Ht=J.distanceTo(ct),It=mt.projectionMatrix.elements,Zt=Mt.projectionMatrix.elements,Ce=It[14]/(It[10]-1),F=It[14]/(It[10]+1),ae=(It[9]+1)/It[5],Gt=(It[9]-1)/It[5],Wt=(It[8]-1)/It[0],Nt=(Zt[8]+1)/Zt[0],de=Ce*Wt,Ft=Ce*Nt,jt=Ht/(-Wt+Nt),Te=jt*-Wt;if(mt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Te),st.translateZ(jt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),It[10]===-1)st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let pe=Ce+jt,R=F+jt,v=de-Te,j=Ft+(Ht-Te),rt=ae*F/R*pe,gt=Gt*F/R*pe;st.projectionMatrix.makePerspective(v,j,rt,gt,pe,R),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function lt(st,mt){mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let mt=st.near,Mt=st.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Mt=g.depthFar)),U.near=T.near=E.near=mt,U.far=T.far=E.far=Mt,(Y!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),Y=U.near,k=U.far),U.layers.mask=st.layers.mask|6,E.layers.mask=U.layers.mask&3,T.layers.mask=U.layers.mask&5;let Ht=st.parent,It=U.cameras;lt(U,Ht);for(let Zt=0;Zt<It.length;Zt++)lt(It[Zt],Ht);It.length===2?dt(U,E,T):U.projectionMatrix.copy(E.projectionMatrix),xt(st,U,Ht)};function xt(st,mt,Mt){Mt===null?st.matrix.copy(mt.matrixWorld):(st.matrix.copy(Mt.matrixWorld),st.matrix.invert(),st.matrix.multiply(mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(mt.projectionMatrix),st.projectionMatrixInverse.copy(mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ir*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(st){l=st,m!==null&&(m.fixedFoveation=st),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=st)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(st){return p[st]};let Jt=null;function vt(st,mt){if(u=mt.getViewerPose(c||a),x=mt,u!==null){let Mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(C,h.framebuffer),t.setRenderTarget(C));let Ht=!1;Mt.length!==U.cameras.length&&(U.cameras.length=0,Ht=!0);for(let F=0;F<Mt.length;F++){let ae=Mt[F],Gt=null;if(h!==null)Gt=h.getViewport(ae);else{let Nt=f.getViewSubImage(m,ae);Gt=Nt.viewport,F===0&&(t.setRenderTargetTextures(C,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(C))}let Wt=G[F];Wt===void 0&&(Wt=new He,Wt.layers.enable(F),Wt.viewport=new Ee,G[F]=Wt),Wt.matrix.fromArray(ae.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(ae.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),F===0&&(U.matrix.copy(Wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ht===!0&&U.cameras.push(Wt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let F=f.getDepthInformation(Mt[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(It&&It.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let F=0;F<Mt.length;F++){let ae=Mt[F].camera;if(ae){let Gt=p[ae];Gt||(Gt=new Bs,p[ae]=Gt);let Wt=f.getCameraImage(ae);Gt.sourceTexture=Wt}}}}for(let Mt=0;Mt<X.length;Mt++){let Ht=V[Mt],It=X[Mt];Ht!==null&&It!==void 0&&It.update(Ht,mt,c||a)}Jt&&Jt(st,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),x=null}let $t=new eh;$t.setAnimationLoop(vt),this.setAnimationLoop=function(st){Jt=st},this.dispose=function(){}}},Mi=new vn,mm=new we;function gm(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Yo(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,B,N,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),m(g,p),p.isMeshPhysicalMaterial&&h(g,p,C)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,B,N):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let B=t.get(p),N=B.envMap,C=B.envMapRotation;N&&(g.envMap.value=N,Mi.copy(C),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),g.envMapRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Mi)),g.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,B,N){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*B,g.scale.value=N*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function m(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,B){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=B.texture,g.transmissionSamplerSize.value.set(B.width,B.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let B=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(B.matrixWorld),g.nearDistance.value=B.shadow.camera.near,g.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _m(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(B,N){let C=N.program;n.uniformBlockBinding(B,C)}function c(B,N){let C=s[B.id];C===void 0&&(x(B),C=u(B),s[B.id]=C,B.addEventListener("dispose",g));let X=N.program;n.updateUBOMapping(B,X);let V=t.render.frame;r[B.id]!==V&&(m(B),r[B.id]=V)}function u(B){let N=f();B.__bindingPointIndex=N;let C=i.createBuffer(),X=B.__size,V=B.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,X,V),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,N,C),C}function f(){for(let B=0;B<o;B++)if(a.indexOf(B)===-1)return a.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(B){let N=s[B.id],C=B.uniforms,X=B.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let V=0,q=C.length;V<q;V++){let tt=Array.isArray(C[V])?C[V]:[C[V]];for(let E=0,T=tt.length;E<T;E++){let G=tt[E];if(h(G,V,E,X)===!0){let U=G.__offset,Y=Array.isArray(G.value)?G.value:[G.value],k=0;for(let et=0;et<Y.length;et++){let it=Y[et],ht=M(it);typeof it=="number"||typeof it=="boolean"?(G.__data[0]=it,i.bufferSubData(i.UNIFORM_BUFFER,U+k,G.__data)):it.isMatrix3?(G.__data[0]=it.elements[0],G.__data[1]=it.elements[1],G.__data[2]=it.elements[2],G.__data[3]=0,G.__data[4]=it.elements[3],G.__data[5]=it.elements[4],G.__data[6]=it.elements[5],G.__data[7]=0,G.__data[8]=it.elements[6],G.__data[9]=it.elements[7],G.__data[10]=it.elements[8],G.__data[11]=0):(it.toArray(G.__data,k),k+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(B,N,C,X){let V=B.value,q=N+"_"+C;if(X[q]===void 0)return typeof V=="number"||typeof V=="boolean"?X[q]=V:X[q]=V.clone(),!0;{let tt=X[q];if(typeof V=="number"||typeof V=="boolean"){if(tt!==V)return X[q]=V,!0}else if(tt.equals(V)===!1)return tt.copy(V),!0}return!1}function x(B){let N=B.uniforms,C=0,X=16;for(let q=0,tt=N.length;q<tt;q++){let E=Array.isArray(N[q])?N[q]:[N[q]];for(let T=0,G=E.length;T<G;T++){let U=E[T],Y=Array.isArray(U.value)?U.value:[U.value];for(let k=0,et=Y.length;k<et;k++){let it=Y[k],ht=M(it),J=C%X,ct=J%ht.boundary,dt=J+ct;C+=ct,dt!==0&&X-dt<ht.storage&&(C+=X-dt),U.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=C,C+=ht.storage}}}let V=C%X;return V>0&&(C+=X-V),B.__size=C,B.__cache={},this}function M(B){let N={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(N.boundary=4,N.storage=4):B.isVector2?(N.boundary=8,N.storage=8):B.isVector3||B.isColor?(N.boundary=16,N.storage=12):B.isVector4?(N.boundary=16,N.storage=16):B.isMatrix3?(N.boundary=48,N.storage=48):B.isMatrix4?(N.boundary=64,N.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),N}function g(B){let N=B.target;N.removeEventListener("dispose",g);let C=a.indexOf(N.__bindingPointIndex);a.splice(C,1),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function p(){for(let B in s)i.deleteBuffer(s[B]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Za=class{constructor(t={}){let{canvas:e=El(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let x=new Uint32Array(4),M=new Int32Array(4),g=null,p=null,B=[],N=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,X=!1;this._outputColorSpace=tn;let V=0,q=0,tt=null,E=-1,T=null,G=new Ee,U=new Ee,Y=null,k=new oe(0),et=0,it=e.width,ht=e.height,J=1,ct=null,dt=null,lt=new Ee(0,0,it,ht),xt=new Ee(0,0,it,ht),Jt=!1,vt=new Ds,$t=!1,st=!1,mt=new we,Mt=new $,Ht=new Ee,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ce(){return tt===null?J:1}let F=n;function ae(d,_){return e.getContext(d,_)}try{let d={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jr}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let _="webgl2";if(F=ae(_,d),F===null)throw ae(_)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(d){throw console.error("THREE.WebGLRenderer: "+d.message),d}let Gt,Wt,Nt,de,Ft,jt,Te,pe,R,v,j,rt,gt,at,Dt,wt,Ot,Bt,St,Ct,Vt,zt,At,Kt;function W(){Gt=new Nf(F),Gt.init(),zt=new dm(F,Gt),Wt=new Cf(F,Gt,t,zt),Nt=new hm(F,Gt),Wt.reversedDepthBuffer&&m&&Nt.buffers.depth.setReversed(!0),de=new Bf(F),Ft=new Kp,jt=new um(F,Gt,Nt,Ft,Wt,zt,de),Te=new If(C),pe=new Uf(C),R=new Gh(F),At=new Ef(F,R),v=new Ff(F,R,de,At),j=new kf(F,v,R,de),St=new zf(F,Wt,jt),wt=new Rf(Ft),rt=new $p(C,Te,pe,Gt,Wt,At,wt),gt=new gm(C,Ft),at=new jp,Dt=new rm(Gt),Bt=new Tf(C,Te,pe,Nt,j,h,l),Ot=new cm(C,j,Wt),Kt=new _m(F,de,Wt,Nt),Ct=new Af(F,Gt,de),Vt=new Of(F,Gt,de),de.programs=rt.programs,C.capabilities=Wt,C.extensions=Gt,C.properties=Ft,C.renderLists=at,C.shadowMap=Ot,C.state=Nt,C.info=de}W();let bt=new hc(C,F);this.xr=bt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let d=Gt.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=Gt.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(d){d!==void 0&&(J=d,this.setSize(it,ht,!1))},this.getSize=function(d){return d.set(it,ht)},this.setSize=function(d,_,y=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=d,ht=_,e.width=Math.floor(d*J),e.height=Math.floor(_*J),y===!0&&(e.style.width=d+"px",e.style.height=_+"px"),this.setViewport(0,0,d,_)},this.getDrawingBufferSize=function(d){return d.set(it*J,ht*J).floor()},this.setDrawingBufferSize=function(d,_,y){it=d,ht=_,J=y,e.width=Math.floor(d*y),e.height=Math.floor(_*y),this.setViewport(0,0,d,_)},this.getCurrentViewport=function(d){return d.copy(G)},this.getViewport=function(d){return d.copy(lt)},this.setViewport=function(d,_,y,S){d.isVector4?lt.set(d.x,d.y,d.z,d.w):lt.set(d,_,y,S),Nt.viewport(G.copy(lt).multiplyScalar(J).round())},this.getScissor=function(d){return d.copy(xt)},this.setScissor=function(d,_,y,S){d.isVector4?xt.set(d.x,d.y,d.z,d.w):xt.set(d,_,y,S),Nt.scissor(U.copy(xt).multiplyScalar(J).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(d){Nt.setScissorTest(Jt=d)},this.setOpaqueSort=function(d){ct=d},this.setTransparentSort=function(d){dt=d},this.getClearColor=function(d){return d.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(d=!0,_=!0,y=!0){let S=0;if(d){let b=!1;if(tt!==null){let O=tt.texture.format;b=O===ma||O===pa||O===fa}if(b){let O=tt.texture.type,z=O===Sn||O===si||O===ss||O===as||O===ua||O===da,Q=Bt.getClearColor(),nt=Bt.getClearAlpha(),ft=Q.r,yt=Q.g,Tt=Q.b;z?(x[0]=ft,x[1]=yt,x[2]=Tt,x[3]=nt,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=ft,M[1]=yt,M[2]=Tt,M[3]=nt,F.clearBufferiv(F.COLOR,0,M))}else S|=F.COLOR_BUFFER_BIT}_&&(S|=F.DEPTH_BUFFER_BIT),y&&(S|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(S)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Bt.dispose(),at.dispose(),Dt.dispose(),Ft.dispose(),Te.dispose(),pe.dispose(),j.dispose(),At.dispose(),Kt.dispose(),rt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Oe),bt.removeEventListener("sessionend",wi),wn.stop()};function Et(d){d.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;let d=de.autoReset,_=Ot.enabled,y=Ot.autoUpdate,S=Ot.needsUpdate,b=Ot.type;W(),de.autoReset=d,Ot.enabled=_,Ot.autoUpdate=y,Ot.needsUpdate=S,Ot.type=b}function pt(d){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function ut(d){let _=d.target;_.removeEventListener("dispose",ut),Ut(_)}function Ut(d){Yt(d),Ft.remove(d)}function Yt(d){let _=Ft.get(d).programs;_!==void 0&&(_.forEach(function(y){rt.releaseProgram(y)}),d.isShaderMaterial&&rt.releaseShaderCache(d))}this.renderBufferDirect=function(d,_,y,S,b,O){_===null&&(_=It);let z=b.isMesh&&b.matrixWorld.determinant()<0,Q=L(d,_,y,S,b);Nt.setMaterial(S,z);let nt=y.index,ft=1;if(S.wireframe===!0){if(nt=v.getWireframeAttribute(y),nt===void 0)return;ft=2}let yt=y.drawRange,Tt=y.attributes.position,_t=yt.start*ft,Lt=(yt.start+yt.count)*ft;O!==null&&(_t=Math.max(_t,O.start*ft),Lt=Math.min(Lt,(O.start+O.count)*ft)),nt!==null?(_t=Math.max(_t,0),Lt=Math.min(Lt,nt.count)):Tt!=null&&(_t=Math.max(_t,0),Lt=Math.min(Lt,Tt.count));let Xt=Lt-_t;if(Xt<0||Xt===1/0)return;At.setup(b,S,Q,y,nt);let qt,ee=Ct;if(nt!==null&&(qt=R.get(nt),ee=Vt,ee.setIndex(qt)),b.isMesh)S.wireframe===!0?(Nt.setLineWidth(S.wireframeLinewidth*Ce()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(b.isLine){let kt=S.linewidth;kt===void 0&&(kt=1),Nt.setLineWidth(kt*Ce()),b.isLineSegments?ee.setMode(F.LINES):b.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else b.isPoints?ee.setMode(F.POINTS):b.isSprite&&ee.setMode(F.TRIANGLES);if(b.isBatchedMesh)if(b._multiDrawInstances!==null)Zi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ee.renderMultiDrawInstances(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount,b._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ee.renderMultiDraw(b._multiDrawStarts,b._multiDrawCounts,b._multiDrawCount);else{let kt=b._multiDrawStarts,Qt=b._multiDrawCounts,ne=b._multiDrawCount,ye=nt?R.get(nt).bytesPerElement:1,Me=Ft.get(S).currentProgram.getUniforms();for(let fe=0;fe<ne;fe++)Me.setValue(F,"_gl_DrawID",fe),ee.render(kt[fe]/ye,Qt[fe])}else if(b.isInstancedMesh)ee.renderInstances(_t,Xt,b.count);else if(y.isInstancedBufferGeometry){let kt=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,Qt=Math.min(y.instanceCount,kt);ee.renderInstances(_t,Xt,Qt)}else ee.render(_t,Xt)};function ge(d,_,y){d.transparent===!0&&d.side===$e&&d.forceSinglePass===!1?(d.side=Je,d.needsUpdate=!0,I(d,_,y),d.side=Dn,d.needsUpdate=!0,I(d,_,y),d.side=$e):I(d,_,y)}this.compile=function(d,_,y=null){y===null&&(y=d),p=Dt.get(y),p.init(_),N.push(p),y.traverseVisible(function(b){b.isLight&&b.layers.test(_.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),d!==y&&d.traverseVisible(function(b){b.isLight&&b.layers.test(_.layers)&&(p.pushLight(b),b.castShadow&&p.pushShadow(b))}),p.setupLights();let S=new Set;return d.traverse(function(b){if(!(b.isMesh||b.isPoints||b.isLine||b.isSprite))return;let O=b.material;if(O)if(Array.isArray(O))for(let z=0;z<O.length;z++){let Q=O[z];ge(Q,y,b),S.add(Q)}else ge(O,y,b),S.add(O)}),p=N.pop(),S},this.compileAsync=function(d,_,y=null){let S=this.compile(d,_,y);return new Promise(b=>{function O(){if(S.forEach(function(z){Ft.get(z).currentProgram.isReady()&&S.delete(z)}),S.size===0){b(d);return}setTimeout(O,10)}Gt.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let ce=null;function sn(d){ce&&ce(d)}function Oe(){wn.stop()}function wi(){wn.start()}let wn=new eh;wn.setAnimationLoop(sn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(d){ce=d,bt.setAnimationLoop(d),d===null?wn.stop():wn.start()},bt.addEventListener("sessionstart",Oe),bt.addEventListener("sessionend",wi),this.render=function(d,_){if(_!==void 0&&_.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(_),_=bt.getCamera()),d.isScene===!0&&d.onBeforeRender(C,d,_,tt),p=Dt.get(d,N.length),p.init(_),N.push(p),mt.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),vt.setFromProjectionMatrix(mt,fn,_.reversedDepth),st=this.localClippingEnabled,$t=wt.init(this.clippingPlanes,st),g=at.get(d,B.length),g.init(),B.push(g),bt.enabled===!0&&bt.isPresenting===!0){let O=C.xr.getDepthSensingMesh();O!==null&&ri(O,_,-1/0,C.sortObjects)}ri(d,_,0,C.sortObjects),g.finish(),C.sortObjects===!0&&g.sort(ct,dt),Zt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Zt&&Bt.addToRenderList(g,d),this.info.render.frame++,$t===!0&&wt.beginShadows();let y=p.state.shadowsArray;Ot.render(y,d,_),$t===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let S=g.opaque,b=g.transmissive;if(p.setupLights(),_.isArrayCamera){let O=_.cameras;if(b.length>0)for(let z=0,Q=O.length;z<Q;z++){let nt=O[z];Js(S,b,d,nt)}Zt&&Bt.render(d);for(let z=0,Q=O.length;z<Q;z++){let nt=O[z];Ti(g,d,nt,nt.viewport)}}else b.length>0&&Js(S,b,d,_),Zt&&Bt.render(d),Ti(g,d,_);tt!==null&&q===0&&(jt.updateMultisampleRenderTarget(tt),jt.updateRenderTargetMipmap(tt)),d.isScene===!0&&d.onAfterRender(C,d,_),At.resetDefaultState(),E=-1,T=null,N.pop(),N.length>0?(p=N[N.length-1],$t===!0&&wt.setGlobalState(C.clippingPlanes,p.state.camera)):p=null,B.pop(),B.length>0?g=B[B.length-1]:g=null};function ri(d,_,y,S){if(d.visible===!1)return;if(d.layers.test(_.layers)){if(d.isGroup)y=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(_);else if(d.isLight)p.pushLight(d),d.castShadow&&p.pushShadow(d);else if(d.isSprite){if(!d.frustumCulled||vt.intersectsSprite(d)){S&&Ht.setFromMatrixPosition(d.matrixWorld).applyMatrix4(mt);let z=j.update(d),Q=d.material;Q.visible&&g.push(d,z,Q,y,Ht.z,null)}}else if((d.isMesh||d.isLine||d.isPoints)&&(!d.frustumCulled||vt.intersectsObject(d))){let z=j.update(d),Q=d.material;if(S&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),Ht.copy(d.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),Ht.copy(z.boundingSphere.center)),Ht.applyMatrix4(d.matrixWorld).applyMatrix4(mt)),Array.isArray(Q)){let nt=z.groups;for(let ft=0,yt=nt.length;ft<yt;ft++){let Tt=nt[ft],_t=Q[Tt.materialIndex];_t&&_t.visible&&g.push(d,z,_t,y,Ht.z,Tt)}}else Q.visible&&g.push(d,z,Q,y,Ht.z,null)}}let O=d.children;for(let z=0,Q=O.length;z<Q;z++)ri(O[z],_,y,S)}function Ti(d,_,y,S){let b=d.opaque,O=d.transmissive,z=d.transparent;p.setupLightsView(y),$t===!0&&wt.setGlobalState(C.clippingPlanes,y),S&&Nt.viewport(G.copy(S)),b.length>0&&Ei(b,_,y),O.length>0&&Ei(O,_,y),z.length>0&&Ei(z,_,y),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Js(d,_,y,S){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[S.id]===void 0&&(p.state.transmissionRenderTarget[S.id]=new xn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?rs:Sn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let O=p.state.transmissionRenderTarget[S.id],z=S.viewport||G;O.setSize(z.z*C.transmissionResolutionScale,z.w*C.transmissionResolutionScale);let Q=C.getRenderTarget(),nt=C.getActiveCubeFace(),ft=C.getActiveMipmapLevel();C.setRenderTarget(O),C.getClearColor(k),et=C.getClearAlpha(),et<1&&C.setClearColor(16777215,.5),C.clear(),Zt&&Bt.render(y);let yt=C.toneMapping;C.toneMapping=kn;let Tt=S.viewport;if(S.viewport!==void 0&&(S.viewport=void 0),p.setupLightsView(S),$t===!0&&wt.setGlobalState(C.clippingPlanes,S),Ei(d,y,S),jt.updateMultisampleRenderTarget(O),jt.updateRenderTargetMipmap(O),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Lt=0,Xt=_.length;Lt<Xt;Lt++){let qt=_[Lt],ee=qt.object,kt=qt.geometry,Qt=qt.material,ne=qt.group;if(Qt.side===$e&&ee.layers.test(S.layers)){let ye=Qt.side;Qt.side=Je,Qt.needsUpdate=!0,w(ee,y,S,kt,Qt,ne),Qt.side=ye,Qt.needsUpdate=!0,_t=!0}}_t===!0&&(jt.updateMultisampleRenderTarget(O),jt.updateRenderTargetMipmap(O))}C.setRenderTarget(Q,nt,ft),C.setClearColor(k,et),Tt!==void 0&&(S.viewport=Tt),C.toneMapping=yt}function Ei(d,_,y){let S=_.isScene===!0?_.overrideMaterial:null;for(let b=0,O=d.length;b<O;b++){let z=d[b],Q=z.object,nt=z.geometry,ft=z.group,yt=z.material;yt.allowOverride===!0&&S!==null&&(yt=S),Q.layers.test(y.layers)&&w(Q,_,y,nt,yt,ft)}}function w(d,_,y,S,b,O){d.onBeforeRender(C,_,y,S,b,O),d.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),b.onBeforeRender(C,_,y,S,d,O),b.transparent===!0&&b.side===$e&&b.forceSinglePass===!1?(b.side=Je,b.needsUpdate=!0,C.renderBufferDirect(y,_,S,b,d,O),b.side=Dn,b.needsUpdate=!0,C.renderBufferDirect(y,_,S,b,d,O),b.side=$e):C.renderBufferDirect(y,_,S,b,d,O),d.onAfterRender(C,_,y,S,b,O)}function I(d,_,y){_.isScene!==!0&&(_=It);let S=Ft.get(d),b=p.state.lights,O=p.state.shadowsArray,z=b.state.version,Q=rt.getParameters(d,b.state,O,_,y),nt=rt.getProgramCacheKey(Q),ft=S.programs;S.environment=d.isMeshStandardMaterial?_.environment:null,S.fog=_.fog,S.envMap=(d.isMeshStandardMaterial?pe:Te).get(d.envMap||S.environment),S.envMapRotation=S.environment!==null&&d.envMap===null?_.environmentRotation:d.envMapRotation,ft===void 0&&(d.addEventListener("dispose",ut),ft=new Map,S.programs=ft);let yt=ft.get(nt);if(yt!==void 0){if(S.currentProgram===yt&&S.lightsStateVersion===z)return A(d,Q),yt}else Q.uniforms=rt.getUniforms(d),d.onBeforeCompile(Q,C),yt=rt.acquireProgram(Q,nt),ft.set(nt,yt),S.uniforms=Q.uniforms;let Tt=S.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(Tt.clippingPlanes=wt.uniform),A(d,Q),S.needsLights=Z(d),S.lightsStateVersion=z,S.needsLights&&(Tt.ambientLightColor.value=b.state.ambient,Tt.lightProbe.value=b.state.probe,Tt.directionalLights.value=b.state.directional,Tt.directionalLightShadows.value=b.state.directionalShadow,Tt.spotLights.value=b.state.spot,Tt.spotLightShadows.value=b.state.spotShadow,Tt.rectAreaLights.value=b.state.rectArea,Tt.ltc_1.value=b.state.rectAreaLTC1,Tt.ltc_2.value=b.state.rectAreaLTC2,Tt.pointLights.value=b.state.point,Tt.pointLightShadows.value=b.state.pointShadow,Tt.hemisphereLights.value=b.state.hemi,Tt.directionalShadowMap.value=b.state.directionalShadowMap,Tt.directionalShadowMatrix.value=b.state.directionalShadowMatrix,Tt.spotShadowMap.value=b.state.spotShadowMap,Tt.spotLightMatrix.value=b.state.spotLightMatrix,Tt.spotLightMap.value=b.state.spotLightMap,Tt.pointShadowMap.value=b.state.pointShadowMap,Tt.pointShadowMatrix.value=b.state.pointShadowMatrix),S.currentProgram=yt,S.uniformsList=null,yt}function P(d){if(d.uniformsList===null){let _=d.currentProgram.getUniforms();d.uniformsList=hs.seqWithValue(_.seq,d.uniforms)}return d.uniformsList}function A(d,_){let y=Ft.get(d);y.outputColorSpace=_.outputColorSpace,y.batching=_.batching,y.batchingColor=_.batchingColor,y.instancing=_.instancing,y.instancingColor=_.instancingColor,y.instancingMorph=_.instancingMorph,y.skinning=_.skinning,y.morphTargets=_.morphTargets,y.morphNormals=_.morphNormals,y.morphColors=_.morphColors,y.morphTargetsCount=_.morphTargetsCount,y.numClippingPlanes=_.numClippingPlanes,y.numIntersection=_.numClipIntersection,y.vertexAlphas=_.vertexAlphas,y.vertexTangents=_.vertexTangents,y.toneMapping=_.toneMapping}function L(d,_,y,S,b){_.isScene!==!0&&(_=It),jt.resetTextureUnits();let O=_.fog,z=S.isMeshStandardMaterial?_.environment:null,Q=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:pi,nt=(S.isMeshStandardMaterial?pe:Te).get(S.envMap||z),ft=S.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,yt=!!y.attributes.tangent&&(!!S.normalMap||S.anisotropy>0),Tt=!!y.morphAttributes.position,_t=!!y.morphAttributes.normal,Lt=!!y.morphAttributes.color,Xt=kn;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Xt=C.toneMapping);let qt=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ee=qt!==void 0?qt.length:0,kt=Ft.get(S),Qt=p.state.lights;if($t===!0&&(st===!0||d!==T)){let _e=d===T&&S.id===E;wt.setState(S,d,_e)}let ne=!1;S.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Qt.state.version||kt.outputColorSpace!==Q||b.isBatchedMesh&&kt.batching===!1||!b.isBatchedMesh&&kt.batching===!0||b.isBatchedMesh&&kt.batchingColor===!0&&b.colorTexture===null||b.isBatchedMesh&&kt.batchingColor===!1&&b.colorTexture!==null||b.isInstancedMesh&&kt.instancing===!1||!b.isInstancedMesh&&kt.instancing===!0||b.isSkinnedMesh&&kt.skinning===!1||!b.isSkinnedMesh&&kt.skinning===!0||b.isInstancedMesh&&kt.instancingColor===!0&&b.instanceColor===null||b.isInstancedMesh&&kt.instancingColor===!1&&b.instanceColor!==null||b.isInstancedMesh&&kt.instancingMorph===!0&&b.morphTexture===null||b.isInstancedMesh&&kt.instancingMorph===!1&&b.morphTexture!==null||kt.envMap!==nt||S.fog===!0&&kt.fog!==O||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==wt.numPlanes||kt.numIntersection!==wt.numIntersection)||kt.vertexAlphas!==ft||kt.vertexTangents!==yt||kt.morphTargets!==Tt||kt.morphNormals!==_t||kt.morphColors!==Lt||kt.toneMapping!==Xt||kt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,kt.__version=S.version);let ye=kt.currentProgram;ne===!0&&(ye=I(S,_,b));let Me=!1,fe=!1,Re=!1,he=ye.getUniforms(),Be=kt.uniforms;if(Nt.useProgram(ye.program)&&(Me=!0,fe=!0,Re=!0),S.id!==E&&(E=S.id,fe=!0),Me||T!==d){Nt.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),he.setValue(F,"projectionMatrix",d.projectionMatrix),he.setValue(F,"viewMatrix",d.matrixWorldInverse);let xe=he.map.cameraPosition;xe!==void 0&&xe.setValue(F,Mt.setFromMatrixPosition(d.matrixWorld)),Wt.logarithmicDepthBuffer&&he.setValue(F,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(S.isMeshPhongMaterial||S.isMeshToonMaterial||S.isMeshLambertMaterial||S.isMeshBasicMaterial||S.isMeshStandardMaterial||S.isShaderMaterial)&&he.setValue(F,"isOrthographic",d.isOrthographicCamera===!0),T!==d&&(T=d,fe=!0,Re=!0)}if(b.isSkinnedMesh){he.setOptional(F,b,"bindMatrix"),he.setOptional(F,b,"bindMatrixInverse");let _e=b.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),he.setValue(F,"boneTexture",_e.boneTexture,jt))}b.isBatchedMesh&&(he.setOptional(F,b,"batchingTexture"),he.setValue(F,"batchingTexture",b._matricesTexture,jt),he.setOptional(F,b,"batchingIdTexture"),he.setValue(F,"batchingIdTexture",b._indirectTexture,jt),he.setOptional(F,b,"batchingColorTexture"),b._colorsTexture!==null&&he.setValue(F,"batchingColorTexture",b._colorsTexture,jt));let Ne=y.morphAttributes;if((Ne.position!==void 0||Ne.normal!==void 0||Ne.color!==void 0)&&St.update(b,y,ye),(fe||kt.receiveShadow!==b.receiveShadow)&&(kt.receiveShadow=b.receiveShadow,he.setValue(F,"receiveShadow",b.receiveShadow)),S.isMeshGouraudMaterial&&S.envMap!==null&&(Be.envMap.value=nt,Be.flipEnvMap.value=nt.isCubeTexture&&nt.isRenderTargetTexture===!1?-1:1),S.isMeshStandardMaterial&&S.envMap===null&&_.environment!==null&&(Be.envMapIntensity.value=_.environmentIntensity),fe&&(he.setValue(F,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&D(Be,Re),O&&S.fog===!0&&gt.refreshFogUniforms(Be,O),gt.refreshMaterialUniforms(Be,S,J,ht,p.state.transmissionRenderTarget[d.id]),hs.upload(F,P(kt),Be,jt)),S.isShaderMaterial&&S.uniformsNeedUpdate===!0&&(hs.upload(F,P(kt),Be,jt),S.uniformsNeedUpdate=!1),S.isSpriteMaterial&&he.setValue(F,"center",b.center),he.setValue(F,"modelViewMatrix",b.modelViewMatrix),he.setValue(F,"normalMatrix",b.normalMatrix),he.setValue(F,"modelMatrix",b.matrixWorld),S.isShaderMaterial||S.isRawShaderMaterial){let _e=S.uniformsGroups;for(let xe=0,pn=_e.length;xe<pn;xe++){let Ie=_e[xe];Kt.update(Ie,ye),Kt.bind(Ie,ye)}}return ye}function D(d,_){d.ambientLightColor.needsUpdate=_,d.lightProbe.needsUpdate=_,d.directionalLights.needsUpdate=_,d.directionalLightShadows.needsUpdate=_,d.pointLights.needsUpdate=_,d.pointLightShadows.needsUpdate=_,d.spotLights.needsUpdate=_,d.spotLightShadows.needsUpdate=_,d.rectAreaLights.needsUpdate=_,d.hemisphereLights.needsUpdate=_}function Z(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(d,_,y){let S=Ft.get(d);S.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,S.__autoAllocateDepthBuffer===!1&&(S.__useRenderToTexture=!1),Ft.get(d.texture).__webglTexture=_,Ft.get(d.depthTexture).__webglTexture=S.__autoAllocateDepthBuffer?void 0:y,S.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,_){let y=Ft.get(d);y.__webglFramebuffer=_,y.__useDefaultFramebuffer=_===void 0};let H=F.createFramebuffer();this.setRenderTarget=function(d,_=0,y=0){tt=d,V=_,q=y;let S=!0,b=null,O=!1,z=!1;if(d){let nt=Ft.get(d);if(nt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(F.FRAMEBUFFER,null),S=!1;else if(nt.__webglFramebuffer===void 0)jt.setupRenderTarget(d);else if(nt.__hasExternalTextures)jt.rebindTextures(d,Ft.get(d.texture).__webglTexture,Ft.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let Tt=d.depthTexture;if(nt.__boundDepthTexture!==Tt){if(Tt!==null&&Ft.has(Tt)&&(d.width!==Tt.image.width||d.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(d)}}let ft=d.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(z=!0);let yt=Ft.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(yt[_])?b=yt[_][y]:b=yt[_],O=!0):d.samples>0&&jt.useMultisampledRTT(d)===!1?b=Ft.get(d).__webglMultisampledFramebuffer:Array.isArray(yt)?b=yt[y]:b=yt,G.copy(d.viewport),U.copy(d.scissor),Y=d.scissorTest}else G.copy(lt).multiplyScalar(J).floor(),U.copy(xt).multiplyScalar(J).floor(),Y=Jt;if(y!==0&&(b=H),Nt.bindFramebuffer(F.FRAMEBUFFER,b)&&S&&Nt.drawBuffers(d,b),Nt.viewport(G),Nt.scissor(U),Nt.setScissorTest(Y),O){let nt=Ft.get(d.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+_,nt.__webglTexture,y)}else if(z){let nt=_;for(let ft=0;ft<d.textures.length;ft++){let yt=Ft.get(d.textures[ft]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ft,yt.__webglTexture,y,nt)}}else if(d!==null&&y!==0){let nt=Ft.get(d.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nt.__webglTexture,y)}E=-1},this.readRenderTargetPixels=function(d,_,y,S,b,O,z,Q=0){if(!(d&&d.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Ft.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&z!==void 0&&(nt=nt[z]),nt){Nt.bindFramebuffer(F.FRAMEBUFFER,nt);try{let ft=d.textures[Q],yt=ft.format,Tt=ft.type;if(!Wt.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=d.width-S&&y>=0&&y<=d.height-b&&(d.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Q),F.readPixels(_,y,S,b,zt.convert(yt),zt.convert(Tt),O))}finally{let ft=tt!==null?Ft.get(tt).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(d,_,y,S,b,O,z,Q=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Ft.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&z!==void 0&&(nt=nt[z]),nt)if(_>=0&&_<=d.width-S&&y>=0&&y<=d.height-b){Nt.bindFramebuffer(F.FRAMEBUFFER,nt);let ft=d.textures[Q],yt=ft.format,Tt=ft.type;if(!Wt.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,O.byteLength,F.STREAM_READ),d.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Q),F.readPixels(_,y,S,b,zt.convert(yt),zt.convert(Tt),0);let Lt=tt!==null?Ft.get(tt).__webglFramebuffer:null;Nt.bindFramebuffer(F.FRAMEBUFFER,Lt);let Xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Al(F,Xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,O),F.deleteBuffer(_t),F.deleteSync(Xt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,_=null,y=0){let S=Math.pow(2,-y),b=Math.floor(d.image.width*S),O=Math.floor(d.image.height*S),z=_!==null?_.x:0,Q=_!==null?_.y:0;jt.setTexture2D(d,0),F.copyTexSubImage2D(F.TEXTURE_2D,y,0,0,z,Q,b,O),Nt.unbindTexture()};let K=F.createFramebuffer(),ot=F.createFramebuffer();this.copyTextureToTexture=function(d,_,y=null,S=null,b=0,O=null){O===null&&(b!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),O=b,b=0):O=0);let z,Q,nt,ft,yt,Tt,_t,Lt,Xt,qt=d.isCompressedTexture?d.mipmaps[O]:d.image;if(y!==null)z=y.max.x-y.min.x,Q=y.max.y-y.min.y,nt=y.isBox3?y.max.z-y.min.z:1,ft=y.min.x,yt=y.min.y,Tt=y.isBox3?y.min.z:0;else{let Ne=Math.pow(2,-b);z=Math.floor(qt.width*Ne),Q=Math.floor(qt.height*Ne),d.isDataArrayTexture?nt=qt.depth:d.isData3DTexture?nt=Math.floor(qt.depth*Ne):nt=1,ft=0,yt=0,Tt=0}S!==null?(_t=S.x,Lt=S.y,Xt=S.z):(_t=0,Lt=0,Xt=0);let ee=zt.convert(_.format),kt=zt.convert(_.type),Qt;_.isData3DTexture?(jt.setTexture3D(_,0),Qt=F.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(jt.setTexture2DArray(_,0),Qt=F.TEXTURE_2D_ARRAY):(jt.setTexture2D(_,0),Qt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,_.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=F.getParameter(F.UNPACK_ROW_LENGTH),ye=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Me=F.getParameter(F.UNPACK_SKIP_PIXELS),fe=F.getParameter(F.UNPACK_SKIP_ROWS),Re=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,yt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Tt);let he=d.isDataArrayTexture||d.isData3DTexture,Be=_.isDataArrayTexture||_.isData3DTexture;if(d.isDepthTexture){let Ne=Ft.get(d),_e=Ft.get(_),xe=Ft.get(Ne.__renderTarget),pn=Ft.get(_e.__renderTarget);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,xe.__webglFramebuffer),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Ie=0;Ie<nt;Ie++)he&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(d).__webglTexture,b,Tt+Ie),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(_).__webglTexture,O,Xt+Ie)),F.blitFramebuffer(ft,yt,z,Q,_t,Lt,z,Q,F.DEPTH_BUFFER_BIT,F.NEAREST);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(b!==0||d.isRenderTargetTexture||Ft.has(d)){let Ne=Ft.get(d),_e=Ft.get(_);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,K),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ot);for(let xe=0;xe<nt;xe++)he?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.__webglTexture,b,Tt+xe):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,b),Be?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,O,Xt+xe):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,O),b!==0?F.blitFramebuffer(ft,yt,z,Q,_t,Lt,z,Q,F.COLOR_BUFFER_BIT,F.NEAREST):Be?F.copyTexSubImage3D(Qt,O,_t,Lt,Xt+xe,ft,yt,z,Q):F.copyTexSubImage2D(Qt,O,_t,Lt,ft,yt,z,Q);Nt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Be?d.isDataTexture||d.isData3DTexture?F.texSubImage3D(Qt,O,_t,Lt,Xt,z,Q,nt,ee,kt,qt.data):_.isCompressedArrayTexture?F.compressedTexSubImage3D(Qt,O,_t,Lt,Xt,z,Q,nt,ee,qt.data):F.texSubImage3D(Qt,O,_t,Lt,Xt,z,Q,nt,ee,kt,qt):d.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,O,_t,Lt,z,Q,ee,kt,qt.data):d.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,O,_t,Lt,qt.width,qt.height,ee,qt.data):F.texSubImage2D(F.TEXTURE_2D,O,_t,Lt,z,Q,ee,kt,qt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ne),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,fe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Re),O===0&&_.generateMipmaps&&F.generateMipmap(Qt),Nt.unbindTexture()},this.initRenderTarget=function(d){Ft.get(d).__webglFramebuffer===void 0&&jt.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?jt.setTextureCube(d,0):d.isData3DTexture?jt.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?jt.setTexture2DArray(d,0):jt.setTexture2D(d,0),Nt.unbindTexture()},this.resetState=function(){V=0,q=0,tt=null,Nt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function ah(i,t,e="summer",n=!1){let s=e=="winter",r=s?1:0,a=1,o=77,l=()=>(o=o*16807%2147483647)/2147483647,c=(w,I)=>w+(I-w)*l(),u=Math.PI,f=(w,I,P)=>(P=Math.min(1,Math.max(0,(P-w)/(I-w))),P*P*(3-2*P)),m=(w,I,P)=>w+(I-w)*P,h=w=>[1,3,5].map(I=>parseInt(w.slice(I,I+2),16)/255),x=(w,I,P)=>w.map((A,L)=>m(A,I[L],P)),M=(w,I)=>{let P=1+(l()-.5)*I;return w.map(A=>A*P)},g=-1.72,p=[[-6.6,-6.4],[-5.2,-4.6],[-3.1,-3.9],[-2.5,-2.2],[-3.5,-.6],[-3,1],[-1.6,2],[.4,2.3],[2.4,2.1],[4.1,3],[5.6,4.6],[7.6,6.4],[9.6,7.6]],B=[];{let w=p.length-1;for(let I=0;I<w;I++)for(let P=0;P<12;P++){let A=P/12,L=[p[Math.max(0,I-1)],p[I],p[I+1],p[Math.min(w,I+2)]],D=H=>.5*(2*L[1][H]+(L[2][H]-L[0][H])*A+(2*L[0][H]-5*L[1][H]+4*L[2][H]-L[3][H])*A*A+(3*L[1][H]-L[0][H]-3*L[2][H]+L[3][H])*A*A*A),Z=(I+A)/w;B.push({x:D(0),z:D(1),u:Z,w:.24+.85*Math.exp(-(((Z-.7)/.07)**2))+.1*Math.sin(Z*30)*.4,y:Z<.13?m(1.95,-.1,f(0,.1,Z)**.8):-.1})}}let N=(w,I)=>{let P=1e9,A=B[0];for(let L of B){let D=(L.x-w)**2+(L.z-I)**2;D<P&&(P=D,A=L)}return[Math.sqrt(P)-A.w,A]},C=(w,I)=>Math.sin(w*1.3+I*.7)*.5+Math.sin(w*.6-I*1.7+2)*.3+Math.sin(w*2.9+I*2.3)*.2,X=w=>1.7+.75*Math.sin(w*3+1)+.55*Math.sin(w*7+2.2)+.4*Math.sin(w*13),V=(w,I)=>{let P=Math.hypot(w,I),A=Math.atan2(I,w),L=.1*C(w,I)*f(1.2,3,P)+.28*f(4.5,7,P)*(1+C(w*.8,I*.8)),D=Math.exp(-(((P-8.9)/1.25)**2)),Z=1-Math.abs(Math.sin(A*11+P*1.6+Math.sin(A*5)*1.5));L+=Math.max(.2,X(A))*D*(.62+.55*Z),L-=f(10,12.5,P)*1.1;let[H,K]=N(w,I);return K.u<.16&&(L=Math.max(L,K.y+.34-Math.max(0,H-.15)*(.75+.35*Math.sin(w*5+I*3))+.22*C(w*2.3,I*2.3)*f(.1,.8,H))),m(L,K.y-.13,f(.62,-.05,H))},q=[],tt=[],E=[],T=[],G=[],U=[],Y=[],k=[],et=0,it=null,ht=[-.52,.7,.49],J=(w,I,P,A,L)=>{let D=(I[1]-w[1])*(P[2]-w[2])-(I[2]-w[2])*(P[1]-w[1]),Z=(I[2]-w[2])*(P[0]-w[0])-(I[0]-w[0])*(P[2]-w[2]),H=(I[0]-w[0])*(P[1]-w[1])-(I[1]-w[1])*(P[0]-w[0]),K=Math.hypot(D,Z,H)||1;q.push(w,I,P),E.push([L?.s||0,L?.p||0,L?.z?-L.z:L?.n||0,L?.g||0],[L?.s||0,L?.p||0,L?.z?-L.z:L?.n||0,L?.g||0],[L?.s||0,L?.p||0,L?.z?-L.z:L?.n||0,L?.g||0]),tt.push([A,[D/K,Z/K,H/K],L?.e||0,r,a]),U.push(it?[...it,et]:[0,-99,0,et])},ct=(w,I,P,A,L,D)=>{J(w,I,P,L,D),J(w,P,A,L,D)},dt=(w,I,P,A,L=1)=>{let D=Math.sin(A)*L,Z=Math.cos(A)*L;return(H,K,ot)=>[w+H*Z+ot*D,I+K*L,P-H*D+ot*Z]},lt=(w,I,P,A,L,D,Z,H,K)=>{let ot=L/2,d=D/2,_=Z/2,y=[[-ot,-d,-_],[ot,-d,-_],[ot,d,-_],[-ot,d,-_],[-ot,-d,_],[ot,-d,_],[ot,d,_],[-ot,d,_]].map(S=>w(I+S[0],P+S[1],A+S[2]));for(let[S,b,O,z]of[[4,5,6,7],[1,0,3,2],[5,1,2,6],[0,4,7,3],[7,6,2,3],[0,1,5,4]])ct(y[S],y[b],y[O],y[z],H,K)},xt=(w,I,P,A,L,D,Z,H,K,ot,d=.12)=>{let _=l()*6;for(let y=0;y<H;y++){let S=_+y/H*2*u,b=_+(y+1)/H*2*u,O=(Q,nt,ft)=>w(I+Math.cos(Q)*nt,ft,A+Math.sin(Q)*nt),z=M(K,d);D<.001?J(O(b,L,P),O(S,L,P),w(I,P+Z,A),z,ot):ct(O(b,L,P),O(S,L,P),O(S,D,P+Z),O(b,D,P+Z),z,ot)}},Jt=(()=>{let w=(1+Math.sqrt(5))/2,I=[[-1,w,0],[1,w,0],[-1,-w,0],[1,-w,0],[0,-1,w],[0,1,w],[0,-1,-w],[0,1,-w],[w,0,-1],[w,0,1],[-w,0,-1],[-w,0,1]].map(L=>{let D=Math.hypot(...L);return L.map(Z=>Z/D)}),P=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(L=>L.map(D=>I[D])),A=(L,D)=>{let Z=L.map((K,ot)=>K+D[ot]),H=Math.hypot(...Z);return Z.map(K=>K/H)};return[P,P.flatMap(([L,D,Z])=>{let H=A(L,D),K=A(D,Z),ot=A(Z,L);return[[L,H,ot],[H,D,K],[ot,K,Z],[H,K,ot]]})]})(),vt=(w,I,P,A,L,D,Z,H,K,ot=1,d=.16)=>{let _=l()*9;for(let y of Jt[ot])J(...y.map(S=>{let b=1+d*Math.sin(S[0]*5+_)*Math.sin(S[1]*4+_*2+S[2]*5);return w(I+S[0]*L*b,P+S[1]*D*b,A+S[2]*Z*b)}),M(x(H.map(S=>S*.62),H,.5+.5*(y[0][1]+y[1][1]+y[2][1])/3),d?.14:.05),K)};et=1;{let I=[0,.5];for(let _=.95;_<12.6;_+=_<7?.33:.27)I.push(_);let P=I.map((_,y)=>Array.from({length:150},(S,b)=>{let O=(b+y%2*.5)/150*2*u+(_>7?Math.sin(b*7.7+y*3.1)*.012:0),z=_+(_>7?Math.sin(b*3.3+y*5.7)*.09:0),Q=Math.cos(O)*z,nt=Math.sin(O)*z;return[Q,g+V(Q,nt),nt]})),[A,L,D]={autumn:["#8a8440","#b79a4a","#5d6a3e"],spring:["#5fa856","#9cc765","#457d54"]}[e]?.map(h)||[h("#4f8f52"),h("#7fae55"),h("#3c7050")],Z=h("#6d7690"),H=h("#8d93ab"),K=h("#eef3ff"),ot=h("#b9a878"),d=(_,y)=>{let S=_[1]-g,b=Math.hypot(_[0],_[2]),[O]=N(_[0],_[2]),z=x(A,L,.5+.5*C(_[0]*1.6,_[2]*1.6));return z=x(z,D,f(5,7.5,b)),z=x(z,x(Z,H,l()),f(.75,1.15,S+(1-y)*.5)),z=x(z,K,f(1.75,2.05,S+C(_[0]*3,_[2]*3)*.2)),S<.6?x(z,ot,f(.2,.05,O)):z};for(let _=0;_<I.length-1;_++)for(let y=0;y<150;y++){let S=P[_][y],b=P[_][(y+1)%150],O=P[_+1][y],z=P[_+1][(y+1)%150],Q=(nt,ft,yt)=>{let Tt=[0,1,2].map(_t=>(nt[_t]+ft[_t]+yt[_t])/3);J(nt,ft,yt,M(d(Tt,.8),s?.025:.06))};_%2?(Q(S,b,z),Q(S,z,O)):(Q(S,b,O),Q(b,z,O))}}et=0;let $t=(w,I,P,A,L,D,Z)=>{let H=P.map((O,z)=>O-I[z]),K=Math.hypot(...H)||1,ot=Math.abs(H[1])>K*.9?[1,0,0]:[0,1,0],d=[ot[1]*H[2]-ot[2]*H[1],ot[2]*H[0]-ot[0]*H[2],ot[0]*H[1]-ot[1]*H[0]],_=Math.hypot(...d),y=d.map(O=>O/_),S=[H[1]*y[2]-H[2]*y[1],H[2]*y[0]-H[0]*y[2],H[0]*y[1]-H[1]*y[0]].map(O=>O/K),b=(O,z,Q)=>w(...O.map((nt,ft)=>nt+(y[ft]*Math.cos(Q*u/2+.8)+S[ft]*Math.sin(Q*u/2+.8))*z));for(let O=0;O<4;O++)ct(b(I,A,O),b(I,A,O+1),b(P,L,O+1),b(P,L,O),D,Z)},st=[],mt=(w,I,P)=>N(w,I)[0]>P*.7+.12&&!st.some(A=>Math.hypot(A[0]-w,A[1]-I)<A[2]+P),Mt=(w,I)=>g+V(w,I),Ht=[1,.66,.3],It=(w,I=1,P=Ht)=>{T.push([...w,I,P])},Zt=(w,I,P,A,L,D,Z={})=>{let H=Mt(w,I)-.02,K=dt(w,H,I,P,A),ot=1.3,d=.92,_=.56,y=h(L),S=h(D),b=h("#5b4030");st.push([w,I,.95*A]),k.push([w,I,P,(ot+.3)*A,(d+.3)*A]),et=5.5,lt(K,0,.03,0,ot+.12,.14,d+.12,h("#8a8794")),et=2,lt(K,0,_/2+.08,0,ot,_,d,y);let O=y.map(_t=>_t*.56);for(let _t of[-1,1])for(let Lt of[-1,1])lt(K,_t*ot/2,_/2+.08,Lt*d/2,.05,_,.05,O);for(let _t of[-1,1])lt(K,0,_+.06,_t*(d/2+.004),ot,.035,.02,O);let z=_+.08,Q=ot/2,nt=d/2,ft=.13,yt=.5;et=2;for(let _t of[1,-1]){let Lt=K(_t*Q,z,-nt),Xt=K(_t*Q,z,nt),qt=K(_t*Q,z+yt,0);_t>0?J(Xt,Lt,qt,y):J(Lt,Xt,qt,y);let ee=(_e,xe)=>[K(-Q-ft,xe,_e),K(Q+ft,xe,_e)],kt=z-ft*yt/nt,[Qt,ne]=ee(_t*(nt+ft),kt),[ye,Me]=ee(0,z+yt),[fe,Re]=ee(_t*(nt+ft),kt+.07),[he,Be]=ee(0,z+yt+.08);et=3;let Ne=s?5:8;for(let _e=0;_e<Ne;_e++){let xe=($s,Ks,Gn)=>$s.map((ze,cn)=>m(ze,Ks[cn],Gn)),pn=xe(fe,he,_e/Ne),Ie=xe(Re,Be,_e/Ne),Tn=xe(Re,Be,(_e+1)/Ne),Hn=xe(fe,he,(_e+1)/Ne),ai=M(S,.16);_t>0?ct(pn,Ie,Tn,Hn,ai):ct(Ie,pn,Hn,Tn,ai)}if(_t>0?(ct(Qt,ne,Re,fe,b),ct(ne,Me,Be,Re,b),ct(ye,Qt,fe,he,b)):(ct(ne,Qt,fe,Re,b),ct(Me,ne,Re,Be,b),ct(Qt,ye,he,fe,b)),et=0,s){let _e=[1.16,1.2,1.3],xe=(Ie,Tn,Hn)=>{let ai=m(_t*(nt+ft+.02),0,Tn);return K(Ie,m(z-ft*yt/nt,z+yt,Tn)+.075+Hn,ai)},pn=9;for(let Ie=0;Ie<pn;Ie++){let Tn=m(-Q-ft-.015,Q+ft+.015,Ie/pn),Hn=m(-Q-ft-.015,Q+ft+.015,(Ie+1)/pn),ai=.018*Math.sin(Ie*2.1),$s=.018*Math.sin(Ie*2.1+2.1),Ks=[[-.03+ai,-.03+$s,-.045],[-.015+ai,-.015+$s,.035],[.3,.3,.055],[.985,.985,.05]];for(let Gn=0;Gn<3;Gn++){let ze=Ks[Gn],cn=Ks[Gn+1],rn=[xe(Tn,ze[0],ze[2]),xe(Hn,ze[1],ze[2]),xe(Hn,cn[1],cn[2]),xe(Tn,cn[0],cn[2])];_t>0?ct(rn[0],rn[1],rn[2],rn[3],M(_e,.03)):ct(rn[1],rn[0],rn[3],rn[2],M(_e,.03))}if(Ie%2||l()<.4){let Gn=c(.04,.12),ze=xe(m(Tn,Hn,.5),-.02,-.04),cn=.011*A;for(let rn=0;rn<3;rn++){let $a=rn*2.1,dc=$a+2.1;J([ze[0]+Math.cos($a)*cn,ze[1],ze[2]+Math.sin($a)*cn],[ze[0]+Math.cos(dc)*cn,ze[1],ze[2]+Math.sin(dc)*cn],[ze[0],ze[1]-Gn*A,ze[2]],[.86,1,1.2])}}}}et=0}lt(K,.34,z+yt-.02,-.16,.16,.42,.16,h("#8b5a4a")),lt(K,.34,z+yt+.2,-.16,.2,.05,.2,h("#a8a4ac")),Z.sm&&G.push({k:"s",p:K(.34,z+yt+.28,-.16)});let Tt=(_t,Lt,Xt,qt)=>{let ee=[qt[0],qt[2]],kt=[qt[2],-qt[0]],Qt=(ye,Me,fe)=>K(_t+kt[0]*ye+ee[0]*fe,Lt+Me,Xt+kt[1]*ye+ee[1]*fe),ne=(ye,Me,fe,Re,he)=>ct(Qt(-ye,-Me,fe),Qt(ye,-Me,fe),Qt(ye,Me,fe),Qt(-ye,Me,fe),Re,he);ne(.125,.145,.012,h("#efe3c8")),ne(.095,.115,.02,[1,.72,.32],{e:1}),lt(K,_t+ee[0]*.03,Lt,Xt+ee[1]*.03,qt[2]?.018:.01,.23,qt[2]?.01:.018,h("#efe3c8")),lt(K,_t+ee[0]*.03,Lt,Xt+ee[1]*.03,qt[2]?.19:.01,.018,qt[2]?.01:.19,h("#efe3c8"));for(let ye of[-1,1]){let Me=ye*.185,fe=x(S,[.2,.2,.3],.25);ct(Qt(Me-.05,-.13,.022),Qt(Me+.05,-.13,.022),Qt(Me+.05,.13,.022),Qt(Me-.05,.13,.022),fe);for(let Re=0;Re<4;Re++)ct(Qt(Me-.036,-.1+Re*.055,.027),Qt(Me+.036,-.1+Re*.055,.027),Qt(Me+.036,-.07+Re*.055,.027),Qt(Me-.036,-.07+Re*.055,.027),fe.map(he=>he*.68))}lt(K,_t+ee[0]*.045,Lt-.14,Xt+ee[1]*.045,qt[2]?.27:.07,.028,qt[2]?.07:.27,h("#efe3c8")),It(Qt(0,0,.16),A),G.push({k:"w",p:Qt(0,0,.07),s:A})};for(let _t of[1,-1])Tt(_t>0?-.38:-.36,.38,_t*nt,[0,0,_t]),Tt(.38,.38,_t*nt,[0,0,_t]),Tt(_t*Q,.38,_t>0?.05:-.05,[_t,0,0]);if(n)for(let _t of[1,-1])for(let Lt=0;Lt<9;Lt++){let Xt=Lt/8;G.push({k:"g",p:K(m(-Q-ft,Q+ft,Xt),z-.05-.035*Math.sin(Xt*u*4)**2,_t*(nt+ft+.03)),c:1+Lt%4})}lt(K,0,.29,nt+.012,.23,.42,.03,b),lt(K,0,.03,nt+.12,.34,.08,.22,h("#9a93a0")),lt(K,0,0,nt+.28,.42,.06,.14,h("#8a8390")),lt(K,.075,.29,nt+.04,.018,.018,.02,h("#f0c95c"));for(let _t of[-1,1])lt(K,_t*.17,.33,nt+.21,.028,.5,.028,O);{let _t=S.map(qt=>qt*.9),Lt=.56,Xt=[K(-.24,Lt,nt+.27),K(.24,Lt,nt+.27),K(.2,Lt+.12,nt),K(-.2,Lt+.12,nt)];et=3,ct(...Xt,s?[1.12,1.17,1.27]:_t),ct(Xt[1],Xt[0],Xt[3],Xt[2],O),et=0}if(s)for(let _t=0;_t<9;_t++){let Lt=_t/9*2*u;vt(K,Math.cos(Lt)*.052,.4+Math.sin(Lt)*.052,nt+.045,.02,.02,.016,h(_t%3?"#3f8a5a":"#e0483a"),0,0,0)}};Zt(0,0,.35,.86,"#e6d6b8","#a5483c",{sm:1}),[[-1.05,-2.15,.9,.62,"#d9c8ea","#4d5f96",1],[1.75,-1.35,-.5,.66,"#f0d9b6","#8a4a34"],[2.75,.35,-1.2,.6,"#cfe0d8","#3f7a72",1],[-1.75,.35,1.2,.6,"#f2dcc4","#b06a3a"],[3.55,-2.35,-.7,.62,"#ecd0c4","#7d4460"],[1.15,-3.55,.15,.6,"#dfe3ee","#566b9c",1],[-.95,3.75,3.3,.62,"#efe0b8","#97563a"],[1.35,4.25,2.8,.6,"#d6e2c8","#54763f",1],[4.7,.9,-1.7,.58,"#f1d5b0","#a5523c"],[-4.9,1,1.5,.62,"#dccfe6","#6a5a96"],[-4.6,3.1,2.2,.58,"#f0dcc0","#a55a3a",1]].forEach(([w,I,P,A,L,D,Z])=>Zt(w,I,P,A,L,D,{sm:Z}));let Ce={p:null};{let P=Mt(5.6,-1.1),A=dt(5.6,P,-1.1,-1.15,1);st.push([5.6,-1.1,.75]),xt(A,0,-.05,0,.46,.3,1.15,8,h("#e9dcc4")),xt(A,0,1.1,0,.38,0,.42,8,h("#8a4636")),lt(A,0,.25,.42,.2,.44,.04,h("#5b4030")),ct(A(-.07,.72,.375),A(.07,.72,.375),A(.07,.9,.355),A(-.07,.9,.355),[1,.72,.32],{e:1}),It(A(0,.8,.6),.7),G.push({k:"w",p:A(0,.8,.42),s:.6}),Ce.p=A(0,1.12,.46),Ce.r=-1.15}let F=(w,I=1)=>{let P=B[w],A=B[w+1],L=Math.atan2(A.x-P.x,A.z-P.z)+u/2,D=dt(P.x,g,P.z,L,1),Z=P.w*2+.62,H=h("#8d6848");st.push([P.x,P.z,.6]);for(let K=0;K<11;K++){let ot=(K+.5)/11,d=ot*2-1;lt(D,0,.02+.24*(1-d*d),d*Z/2,.44,.04,Z/11*.86,M(H,.25))}for(let K of[-1,1])for(let ot=0;ot<5;ot++){let d=ot/2-1,_=.02+.24*(1-d*d);if(lt(D,K*.21,_+.13,d*Z/2*.95,.03,.26,.03,h("#6a4a34")),ot<4){let y=(ot+1)/2-1,S=.02+.24*(1-y*y),b=(O,z,Q)=>D(K*.21+Q,O,z*Z/2*.95);ct(b(_+.24,d,-.015),b(S+.24,y,-.015),b(S+.28,y,.015),b(_+.28,d,.015),h("#a57c56"))}}};F(62),F(38),F(92);let ae=(w,I,P)=>{let L=null;Y.push([]);for(let D=0;D<=26;D++){let Z=D/26,H=(w[0]+I[0])/2+P*(I[1]-w[1]),K=(w[1]+I[1])/2-P*(I[0]-w[0]),ot=(1-Z)**2*w[0]+2*Z*(1-Z)*H+Z*Z*I[0],d=(1-Z)**2*w[1]+2*Z*(1-Z)*K+Z*Z*I[1],_={x:ot,z:d};if(L){let y=ot-L.x,S=d-L.z,b=Math.hypot(y,S)||1,O=-S/b*.13,z=y/b*.13,Q=(nt,ft)=>[nt,Mt(nt,ft)+.025,ft]}Y[Y.length-1].push([ot,d]),L=_,D%3==1&&st.push([ot,d,.14])}};ae([.2,.6],[.05,1.85],.1),ae([.4,2.75],[1.3,3.8],-.1),ae([.1,2.7],[-.8,3.3],.1),ae([.6,.3],[2.4,.6],.1),ae([2.5,.55],[4.4,1.1],-.1),ae([.5,-.2],[1.6,-.95],.1),ae([-.3,-.5],[-.9,-1.75],.1),ae([1.7,-1.8],[1.25,-3.1],.1),ae([2.2,-1.4],[3.2,-2.1],.1),ae([-.5,.3],[-1.35,.5],.1),ae([4.9,.6],[5.4,-.5],.1),[[.75,.95],[1.6,.15],[-.75,1.25],[.7,-1.05],[-1.35,-1.3],[2.35,-1.85],[3.55,1.15],[.55,3.35],[-3.9,2.1]].forEach(([w,I])=>{let P=dt(w,Mt(w,I),I,0,1);st.push([w,I,.12]),xt(P,0,0,0,.022,.016,.42,5,h("#4a4350")),lt(P,0,.46,0,.07,.09,.07,[1,.78,.42],{e:1}),xt(P,0,.5,0,.07,0,.06,5,h("#4a4350")),It(P(0,.44,0),.75),G.push({k:"w",p:P(0,.46,0),s:.62})});{let P=dt(1.05,Mt(1.05,1.2),1.2,.5,1);st.push([1.05,1.2,.3]),xt(P,0,0,0,.17,.17,.18,9,h("#9a97a8"));for(let A of[-1,1])lt(P,A*.15,.3,0,.03,.4,.03,h("#6a4a34"));for(let A of[-1,1]){let L=[P(-.24,.46,A*.17),P(.24,.46,A*.17),P(.24,.6,0),P(-.24,.6,0)];A>0?ct(...L,h("#a5483c")):ct(L[1],L[0],L[3],L[2],h("#a5483c"))}}let Gt=h("#6a4c3a"),Wt=[1.3,1.36,1.46],Nt=["#e0912f","#d9632f","#efc044","#c94f3a","#f0a93c"].map(h),de=(w,I)=>{let P=l();return s?x(w,Wt,.74+.16*P):e=="autumn"?x(w,Nt[P*5|0],.82):e=="spring"&&I?x(w,h(P<.5?"#ffd3e4":"#fff3f4"),.7):w},Ft={fir(w,I){xt(w,0,0,0,.05,.04,.2,5,Gt);let P=x(h("#2f6b58"),h("#4b8a62"),l()),A=4+(l()*2|0),L=9,D=r;r=0;for(let Z=0;Z<A;Z++){let H=.13+Z*.86/A,K=.37*(1-Z/(A+.7)),ot=.36,d=l()*6,_={s:.01*Z,p:I},y=P.map(b=>b*(.78+Z*.09)),S=(b,O,z)=>{let Q=d+b/L*2*u;return w(Math.cos(Q)*O,z,Math.sin(Q)*O)};for(let b=0;b<L;b++){let O=K*(.86+.2*l()),z=.045*l(),Q=S(b-.5,K*.7,H+.035),nt=S(b,O,H-z),ft=S(b+.5,K*.7,H+.035),yt=S(b-.5,K*.36,H+ot*.52),Tt=S(b+.5,K*.36,H+ot*.52),_t=w(0,H+ot,0),Lt=s?[1.1,1.16,1.28]:y.map(qt=>qt*1.22);J(nt,Q,ft,M(s&&l()<.42?x(y,Lt,.6):y,.2),_);let Xt=M(s?x(y,Lt,l()<.72?.92:.35):x(y,Lt,.4),.08);J(ft,Q,yt,Xt,_),J(ft,yt,Tt,Xt,_),J(Tt,yt,_t,M(Lt,.06),_),J(Q,nt,ft,y.map(qt=>qt*.5),_)}}r=D},birch(w,I){xt(w,0,0,0,.035,.02,.85,5,h("#ece9e4"));for(let A=0;A<4;A++)lt(w,0,.12+A*.17,0,.062-.008*A,.018,.062-.008*A,h("#3a3740"));let P=de(x(h("#9cc266"),h("#c3cf6c"),l()));vt(w,0,.85,0,.22,.34,.22,P,{s:.02,p:I}),vt(w,.1,.62,.05,.16,.18,.16,P,{s:.015,p:I},0),vt(w,-.09,.66,-.06,.15,.18,.15,P,{s:.015,p:I},0)},oak(w,I){xt(w,0,0,0,.09,.06,.42,6,Gt);let P=de(x(h("#4d8648"),h("#6fa04a"),l()));[[0,.72,0,.36],[.26,.56,.06,.25],[-.24,.58,.1,.26],[.02,.55,-.25,.25]].forEach(A=>vt(w,A[0],A[1],A[2],A[3],A[3]*.86,A[3],P,{s:.012,p:I}))},apple(w,I){xt(w,0,0,0,.05,.035,.3,5,Gt);let P=de(h("#6da650"),1);if(vt(w,0,.5,0,.29,.25,.29,P,{s:.012,p:I}),e!="spring")for(let A=0;A<9;A++){let L=l()*6.3,D=c(-.5,.6),Z=Math.sqrt(1-D*D)*.29;vt(w,Math.cos(L)*Z,.5+D*.25,Math.sin(L)*Z,.032,.032,.032,h(A%4?"#e8483a":"#f3b63c"),{s:.012,p:I},0,0)}},bloom(w,I){xt(w,0,0,0,.055,.03,.36,5,h("#5c4048"));let P=de(x(h("#f3a6c6"),h("#ffd7e6"),l()));[[0,.62,0,.27],[.2,.5,.05,.19],[-.18,.52,.08,.2],[.02,.5,-.19,.18]].forEach(A=>vt(w,A[0],A[1],A[2],A[3],A[3]*.8,A[3],P,{s:.015,p:I}))},gold(w,I){xt(w,0,0,0,.055,.035,.36,5,Gt);let P=de(x(h("#e89a3c"),h("#f4c453"),l()));vt(w,0,.64,0,.28,.34,.28,P,{s:.015,p:I}),vt(w,.13,.48,.08,.18,.17,.18,P,{s:.012,p:I},0)},willow(w,I){xt(w,0,0,0,.075,.05,.55,6,Gt);let P=de(h("#83b878"));vt(w,0,.78,0,.34,.2,.34,P,{s:.015,p:I});for(let A=0;A<13;A++){let L=A/13*2*u,D=.31+l()*.05,Z=Math.cos(L)*D,H=Math.sin(L)*D,K=c(.38,.6),ot=.055,d=[w(Z-ot*Math.sin(L),.8,H+ot*Math.cos(L)),w(Z+ot*Math.sin(L),.8,H-ot*Math.cos(L)),w(Z*1.13,.8-K,H*1.13)];J(...d,M(P,.2),{s:.03,p:I+A}),J(d[1],d[0],d[2],M(P.map(_=>_*.7),.2),{s:.03,p:I+A})}},cypress(w,I){xt(w,0,0,0,.035,.03,.12,5,Gt),vt(w,0,.62,0,.13,.56,.13,x(h("#3a7458"),h("#4f8a5c"),l()),{s:.018,p:I},1,.1)},palm(w,I){for(let P=0;P<5;P++)xt(w,.035*P,.17*P,0,.045-.004*P,.04-.004*P,.18,5,h(P%2?"#8d6d4e":"#7a5c42"));for(let P=0;P<9;P++){let A=P/9*2*u+I,L=[Math.cos(A),Math.sin(A)],D=(K,ot,d)=>w(.15+L[0]*K-L[1]*d,ot,L[1]*K+L[0]*d),Z=M(h("#6bab5c"),.25),H={s:.02,p:I};ct(D(0,.86,-.02),D(.24,.95,-.06),D(.24,.95,.06),D(0,.86,.02),Z,H),ct(D(0,.86,.02),D(.24,.95,.06),D(.24,.95,-.06),D(0,.86,-.02),Z.map(K=>K*.7),H),J(D(.24,.95,-.06),D(.5,.72,0),D(.24,.95,.06),Z,H),J(D(.24,.95,.06),D(.5,.72,0),D(.24,.95,-.06),Z.map(K=>K*.7),H)}}},jt=(w,I,P)=>{let A=h(l()<.3?"#8b8490":"#54434a"),L=[1.14,1.19,1.3],D=.34+l()*.12;$t(w,[0,0,0],[.02,D,.01],.05*P,.034*P,A),$t(w,[.02,D,.01],[0,.86*P,0],.034*P,.012,A,{s:.008,p:I});let Z=6+(l()*2|0),H=(K,ot,d,_)=>vt(w,K,ot,d,_,_*.62,_,L,{s:.012,p:I},0,.2);for(let K=0;K<Z;K++){let ot=K*2.4+I,d=m(D*.8,.72*P,K/Z),_=(.34-.17*K/Z)*P*c(.85,1.15),y=[Math.cos(ot)*_,d+_*.72,Math.sin(ot)*_],S={s:.01,p:I};$t(w,[0,d,0],y,.02*P,.008,A,S);for(let b of[-.6,.6]){let O=y.map((Q,nt)=>m(nt==1?d:0,Q,.55)),z=[O[0]+Math.cos(ot+b)*_*.45,O[1]+_*.42,O[2]+Math.sin(ot+b)*_*.45];$t(w,O,z,.011*P,.005,A,S),H(z[0],z[1]+.012,z[2],c(.045,.075)*P)}H(y[0],y[1]+.012,y[2],c(.06,.09)*P),H(y[0]*.55,m(d,y[1],.55)+.03,y[2]*.55,.05*P)}H(0,.88*P,0,.075*P)},Te=(w,I,P,A,L=.24)=>{if(!mt(I,P,L*A))return 0;let D=Mt(I,P)-.02,Z=dt(I,D,P,l()*6,A);st.push([I,P,L*A]),k.push([I,P,L*A*(w=="fir"?1.35:1.15)]),it=[I,D,P],et=4;let H=r;return s&&/oak|birch|bloom|gold|apple|willow/.test(w)?(r=0,jt(Z,l()*6,w=="oak"||w=="willow"?1.15:w=="birch"?1.1:.92)):Ft[w](Z,l()*6),r=H,it=null,et=0,1},pe=(w,I,P,A,L,D,Z=0,H=2*u)=>{for(let K=0,ot=0;K<I&&ot<I*9;ot++){let d=c(Z,H),_=Math.sqrt(c(P*P,A*A));K+=Te(w,Math.cos(d)*_,Math.sin(d)*_,c(L,D))}};for(let w=0;w<5;w++)for(let I=0;I<3;I++)Te(["apple","bloom","apple"][I],2.75+w*.52+c(-.05,.05),-.95+I*.5-w*.05,c(.72,.88),.2);B.forEach((w,I)=>{if(I%9==4&&w.u>.2&&w.u<.86){let P=B[I+1],A=Math.atan2(P.x-w.x,P.z-w.z),L=I%2?1:-1;I>84&&I<112&&w.x<1.6||Te(I>84&&I<112?"palm":"willow",w.x+Math.cos(A)*L*(w.w+.42),w.z-Math.sin(A)*L*(w.w+.42),c(.85,1.1),.2)}}),pe("oak",11,1.6,6.2,.8,1.15),pe("bloom",14,1.3,6,.8,1.1),pe("birch",18,1.8,6.6,.85,1.15),pe("gold",10,2,6.6,.8,1.1),pe("cypress",10,1.4,5.8,.8,1.1),pe("apple",8,1.4,5.6,.8,1),pe("fir",120,5.6,8.1,.85,1.6);let R=["#ff8fb4","#ffd75e","#ffffff","#c9a2ff","#ff7a5c","#8fc6ff"].map(h);for(let w=0;w<(s?0:e=="autumn"?380:950);w++){let I=l()*6.283,P=Math.sqrt(c(.7,46)),A=Math.cos(I)*P,L=Math.sin(I)*P;if(N(A,L)[0]<.1||st.some(z=>z[2]>.13&&Math.hypot(z[0]-A,z[1]-L)<z[2]*.8))continue;let D=Mt(A,L),Z=R[(C(A*.9+4,L*.9)*2.4+3+l()*1.6|0)%6]||R[0],H=c(.05,.09),K=c(.02,.034),ot=l()*3,d=Math.cos(ot)*K,_=Math.sin(ot)*K,y={s:.012,p:A*3};J([A-.008,D,L],[A+.008,D,L],[A,D+H,L],h("#5b9a50"));let S=K*1.25,b=Z.map(z=>z*1.2);for(let z=0;z<5;z++){let Q=ot+z*1.257,nt=Q+.95,ft=[A+Math.cos(Q)*S,D+H+S*.35,L+Math.sin(Q)*S],yt=[A+Math.cos(nt)*S,D+H+S*.35,L+Math.sin(nt)*S],Tt=[A,D+H,L];J(Tt,yt,ft,b,y),J(Tt,ft,yt,b.map(_t=>_t*.7),y)}let O=D+H+.006;J([A-.007,O,L-.005],[A,O,L+.009],[A+.008,O,L-.005],[1.2,.95,.4],y)}for(let w=0;w<(s?0:1500);w++){let I=l()*6.283,P=Math.sqrt(c(.5,50)),A=Math.cos(I)*P,L=Math.sin(I)*P;if(N(A,L)[0]<.08||st.some(H=>Math.hypot(H[0]-A,H[1]-L)<H[2]*.7))continue;let D=Mt(A,L)-.01,Z=M(e=="autumn"?h(w%2?"#b79a4a":"#8a8440"):h(w%2?"#7fbf62":"#56a052"),.2);for(let H=0;H<3;H++){let K=l()*6.3,ot=Math.cos(K)*.011,d=Math.sin(K)*.011,_=c(.05,.11),y=[A+ot*3+c(-.02,.02),D+_,L+d*3],S={s:.014,p:A*3};J([A-d,D,L+ot],[A+d,D,L-ot],y,Z,S),J([A+d,D,L-ot],[A-d,D,L+ot],y,Z,S)}}{let w=h("#a07c5c"),I=h("#6a4c3c"),P=[1.12,1.17,1.27],A=(d,_,y,S,b,O)=>s&&lt(d,_,y,S,b,.03,O,P),L=(d,_,y,S)=>{let b=Math.cos(y),O=Math.sin(y),z=.115;for(let Q=0;Q<S;Q++){let nt=d+b*z*(Q-S/2),ft=_-O*z*(Q-S/2);if(N(nt,ft)[0]<.12)continue;let yt=dt(nt,Mt(nt,ft)-.02,ft,y,1);lt(yt,0,.1,0,.05,.2+.02*(Q%2),.018,M(h("#d9d2cc"),.1)),Q<S-1&&(lt(yt,z/2,.07,-.014,z,.022,.014,h("#b8aea8")),lt(yt,z/2,.155,-.014,z,.022,.014,h("#b8aea8"))),A(yt,0,.215,0,.056,.03)}};L(.05,-1.02,.35,9),L(-1.75,-2.35,.95,7),L(2.2,-.62,-.5,8),L(3.2,.98,-1.2,7),L(-2.35,.72,1.2,6),L(-1.5,4.35,3.3,8),L(1.95,4.75,2.8,7);let D=(d,_,y)=>{let S=dt(d,Mt(d,_),_,y,.8);st.push([d,_,.25]),k.push([d,_,.26]);for(let b=0;b<4;b++)for(let O=0;O<6-b;O++){let z=(O-(5-b)/2)*.085,Q=.045+b*.073,nt=M(h("#8a6248"),.2);for(let ft=0;ft<6;ft++){let yt=ft/6*2*u,Tt=(ft+1)/6*2*u,_t=(Lt,Xt)=>S(z+Math.cos(Lt)*.042,Q+Math.sin(Lt)*.042,Xt);ct(_t(yt,.13),_t(yt,-.13),_t(Tt,-.13),_t(Tt,.13),nt),J(S(z,Q,.131),_t(yt,.131),_t(Tt,.131),h("#e0bd8c")),J(S(z,Q,-.131),_t(Tt,-.131),_t(yt,-.131),h("#e0bd8c"))}}A(S,0,.34,0,.3,.27)};D(.78,-.35,.35),D(-1.62,-1.75,.9),D(2.35,-1.75,-.5),D(-1.35,.95,1.2),D(4.2,1.25,-1.7);let Z=(d,_,y)=>{let S=dt(d,Mt(d,_),_,y,.8);for(let b of[-1,1])lt(S,b*.17,.06,0,.03,.12,.13,I);lt(S,0,.13,0,.44,.025,.14,w),lt(S,0,.24,-.07,.44,.08,.02,w),A(S,0,.155,.01,.42,.12),k.push([d,_,.16])};Z(-.12,1.5,-.5),Z(-1.05,.82,1.9),Z(.55,2.95,3.1),Z(1.95,2.75,-2.6);let H=(d,_,y)=>{let S=dt(d,Mt(d,_),_,0,.8);xt(S,0,0,0,.06,.075,.09,8,w),xt(S,0,.09,0,.075,.06,.09,8,w),xt(S,0,.085,0,.078,.078,.014,8,I),xt(S,0,.18,0,.058,0,.02,8,s?P:h(y||"#6fa04a")),k.push([d,_,.09])};H(-.72,.62),H(-.6,.74),H(1.3,-.95),H(3.3,.05),H(1.05,3.9),H(-1.35,3.55);let K=(d,_,y,S,b)=>{let O=dt(d,Mt(d,_),_,y,.86);st.push([d,_,.4]),k.push([d,_,y,.75,.5]),lt(O,0,.14,.05,.62,.28,.26,w);for(let z of[-.29,.29])for(let Q of[-.18,.2])lt(O,z,.32,Q,.028,.64,.028,I);for(let z=0;z<7;z++){let Q=-.35+z*.1,nt=h(z%2?S:b);ct(O(Q,.56,.33),O(Q+.1,.56,.33),O(Q+.1,.74,-.2),O(Q,.74,-.2),nt),ct(O(Q+.1,.55,.33),O(Q,.55,.33),O(Q,.73,-.2),O(Q+.1,.73,-.2),nt.map(ft=>ft*.6)),J(O(Q,.56,.33),O(Q+.05,.5,.335),O(Q+.1,.56,.33),nt)}for(let z=0;z<14;z++)vt(O,-.25+z%7*.083,.3+(z>6?.03:0),.02+(z>6?.08:-.02),.03,.03,.03,h(["#e8483a","#f3b63c","#7fb04a","#e07a3a"][z%4]),0,0,0);It(O(0,.5,.3),.7),G.push({k:"w",p:O(0,.52,.2),s:.6})};K(-1.42,1.62,1.15,"#d9483c","#fff4e6"),K(.05,2.62,2.9,"#3f7fb8","#fff4e6");{let d=B[70],_=dt(d.x+.1,g-.07,d.z+.12,.9,.9),y=h("#8a4f3a"),S=(b,O,z)=>_(O*.11*Math.sin(Math.min(1,Math.max(0,(b+1)/2))*u)**.6,z+.05*b*b,b*.34);for(let b=0;b<8;b++){let O=-1+b/4,z=-1+(b+1)/4;for(let Q of[-1,1]){let nt=[S(O,Q,.13),S(z,Q,.13),S(z,Q*.55,0),S(O,Q*.55,0)];Q>0?ct(nt[1],nt[0],nt[3],nt[2],y):ct(...nt,y),Q>0?ct(nt[0],nt[1],nt[2],nt[3],w):ct(nt[1],nt[0],nt[3],nt[2],w)}}lt(_,0,.09,.05,.17,.018,.05,w),lt(_,0,.09,-.12,.15,.018,.05,w)}let ot=(d,_,y,S,b,O,z)=>{if(N(d,_)[0]<.1)return;let Q=dt(d,Mt(d,_),_,y,S),nt=h(b),ft=[1,.82,.68],yt={s:.004,p:d*9};for(let Tt of[-1,1])lt(Q,Tt*.028,.05,0,.036,.1,.045,h("#3a3444"));xt(Q,0,.09,0,.078,.045,.17,7,nt,yt,.06);for(let Tt of[-1,1])$t(Q,[Tt*.048,.245,0],[Tt*.085,.15,.035],.02,.017,nt,yt);vt(Q,0,.315,0,.044,.048,.044,ft,yt,1,0),xt(Q,0,.25,0,.056,.05,.03,7,h(z),yt,.05),xt(Q,0,.335,0,.05,.036,.03,7,h(O),yt,.05),xt(Q,0,.365,0,.036,.008,.045,7,h(O),yt,.05),s&&vt(Q,0,.415,0,.014,.014,.014,[1,1,1],yt,0,0),k.push([d,_,.09])};if([[-.25,1.72,2.4,.86,"#c8463c","#f3efe6","#f3b63c"],[-.02,1.78,3.9,.8,"#3f6fb0","#d9483c","#f3efe6"],[-1.18,1.3,-1.6,.88,"#5a8a5c","#7a4a34","#d9483c"],[-.2,2.42,3.3,.86,"#8a5aa0","#f3efe6","#7fb4ff"],[1.32,.35,1.1,.88,"#b07a3a","#3a3550","#c8463c"],[1.5,.42,-1.9,.6,"#e08aa8","#ffffff","#5a8a5c"],[.55,.98,.6,.58,"#f0b43c","#c8463c","#3f6fb0"],[1.75,1.42,-.8,.86,"#4a5a86","#2f3a5a","#d9483c"],[-1.35,-1.05,.7,.86,"#a8503c","#5b4030","#f3efe6"],[1.02,3.55,2.8,.86,"#3f7a72","#c8463c","#f3b63c"],[3.75,.7,-2,.86,"#7d4460","#f3efe6","#7fb4ff"],[.95,1.95,-2.4,.56,"#5fa0d0","#f3b63c","#d9483c"]].forEach(d=>ot(...d)),n){let d=[[.75,.95],[-.75,1.25],[-1.1,1.95],[.55,3.35],[1.75,2.6],[.75,.95]];for(let _=0;_<d.length-1;_++){let[y,S]=[d[_],d[_+1]],b=Math.round(Math.hypot(y[0]-S[0],y[1]-S[1])*7);for(let O=1;O<b;O++){let z=O/b,Q=m(y[0],S[0],z),nt=m(y[1],S[1],z);G.push({k:"g",p:[Q,m(Mt(...y),Mt(...S),z)+.62-.16*Math.sin(z*u),nt],c:1+O%4})}}}}if(s){let w=[1,2,3,4];if(n){let L=Mt(-.62,1.18)-.03,D=dt(-.62,L,1.18,.4,1.18),Z=1.18;a=.3,xt(D,0,0,0,.07,.06,.24,6,Gt);for(let H=0;H<5;H++)xt(D,0,.18+H*.27,0,.52*(1-H/5.7),0,.5,9,h("#2c6a50").map(K=>K*(.85+H*.08)),{s:.004*H,p:1},.16);for(let H=0;H<46;H++){let K=H/46,ot=K*2*u*5.2,d=.22+K*1.3,_=.5*(1-(d-.2)/1.52)+.02;G.push({k:"g",p:D(Math.cos(ot)*_,d,Math.sin(ot)*_),c:w[H%4]})}for(let H=0;H<14;H++){let K=l()*6.3,ot=c(.3,1.2),d=.47*(1-(ot-.2)/1.55);vt(D,Math.cos(K)*d,ot,Math.sin(K)*d,.036,.036,.036,h(["#e8483a","#f3b63c","#7fb4ff"][H%3]),{s:.004,p:1},0,0)}for(let H=0;H<5;H++){let K=H/5*2*u,ot=K+u/5,d=K-u/5,_=(y,S)=>D(Math.sin(y)*S,1.72+Math.cos(y)*S,0);for(let y of[1,-1]){let S=D(0,1.72,.03*y),b=[_(K,.13),_(ot,.055),_(d,.055)];y>0?(J(S,b[1],b[0],[1,.86,.42],{e:1}),J(S,b[0],b[2],[1,.86,.42],{e:1})):(J(S,b[0],b[1],[1,.86,.42],{e:1}),J(S,b[2],b[0],[1,.86,.42],{e:1}))}}a=1,It(D(0,.35,1.05),.62),It(D(.95,.4,-.3),.5),G.push({k:"w",p:D(0,1.72,0),s:1.1})}r=0;let I=[.95,.97,1];for(let[P,A,L,D]of[[.95,1.75,-.5,1],[-1.2,-.55,.9,.8],[2.05,3.1,2.4,.85]]){let Z=dt(P,Mt(P,A),A,L,D);vt(Z,0,.1,0,.13,.12,.13,I,0,1,.04),vt(Z,0,.27,0,.095,.09,.095,I,0,1,.04),vt(Z,0,.41,0,.068,.066,.068,I,0,1,.03),xt(dt(...Z(0,.41,.06),L,D),0,-.008,0,.016,.016,.016,5,h("#f08a3a")),ct(Z(-.012,.4,.06),Z(.012,.4,.06),Z(.004,.404,.14),Z(-.004,.404,.14),h("#f08a3a"));for(let H of[-1,1])vt(Z,H*.026,.43,.062,.01,.01,.008,[.08,.08,.12],0,0,0);xt(Z,0,.45,0,.075,.075,.015,8,h("#3a3550")),xt(Z,0,.46,0,.05,.045,.09,8,h("#3a3550")),xt(Z,0,.33,0,.075,.07,.03,9,h("#c9403a"))}}r=0;let v=(w,I,P,A,L,D)=>{for(let Z of[-1,1])for(let H of[-1,1])xt(w,Z*A,0,H*P,D*.75,D,L,5,I,0,.04)},j=(w,I,P,A,L)=>{for(let D of[-1,1])vt(w,D*I,P,A,.009,.009,.009,[.05,.05,.08],L,0,0)},rt=(w,I,P,A,L,D)=>{if(N(w,I)[0]<.15)return;st.push([w,I,.3*A]);let Z=dt(w,Mt(w,I),I,P,A),H=l()*6,K=h(L),ot=K.map(b=>b*.72),d={n:D.n??.1,p:H},_={n:(D.n??.1)*.45,p:H};v(Z,ot,.15*D.l,.055*D.w,.24*D.h,.022*D.w),vt(Z,0,.31*D.h,0,.095*D.w,.1*D.w,.24*D.l,K,0,1,.04),vt(Z,0,.3*D.h,.12*D.l,.092*D.w,.105*D.w,.12,K,0,1,.03);let y=.31*D.h+D.nk,S=.27*D.l+D.nk*.45;for(let b=0;b<3;b++){let O=(b+.5)/3;vt(Z,0,m(.35*D.h,y,O),m(.19*D.l,S,O),.05*D.w,.075,.055*D.w,K,_,0,0)}vt(Z,0,y+.02,S+.03,.045*D.hd,.05*D.hd,.085*D.hd,K,d,1,.03),vt(Z,0,y,S+.1*D.hd,.028*D.hd,.028*D.hd,.045*D.hd,D.mz?h(D.mz):ot,d,0,0),j(Z,.04*D.hd,y+.035,S+.05,d);for(let b of[-1,1])vt(Z,b*.05*D.hd,y+.07*D.hd,S-.01,.014*D.hd,(D.er||.035)*D.hd,.012,ot,d,0,0);D.x?.(Z,{hy:y,hz:S,B:K,D:ot,hd:d,nk:_})},gt=(w,I)=>{for(let P of[-1,1]){let A=(Z,H)=>{ct(w(Z[0]*P-.008,Z[1],Z[2]),w(Z[0]*P+.008,Z[1],Z[2]),w(H[0]*P+.008,H[1],H[2]),w(H[0]*P-.008,H[1],H[2]),h("#e8d5b0"),I.hd),ct(w(Z[0]*P+.008,Z[1],Z[2]),w(Z[0]*P-.008,Z[1],Z[2]),w(H[0]*P-.008,H[1],H[2]),w(H[0]*P+.008,H[1],H[2]),h("#cdb68c"),I.hd)},L=I.hy+.06,D=I.hz;A([.02,L,D],[.08,L+.11,D-.03]),A([.08,L+.11,D-.03],[.1,L+.22,D+.01]),A([.05,L+.07,D-.02],[.1,L+.12,D+.05]),A([.08,L+.12,D-.03],[.15,L+.18,D-.01])}},at=(w,I)=>{for(let P=0;P<9;P++)for(let A of[-1,1])vt(w,A*.085,.33+c(-.02,.05),c(-.16,.16),.013,.013,.013,[1,.95,.86],0,0,0);vt(w,0,.36,-.24,.02,.035,.02,[1,.97,.9],0,0,0)},Dt={l:.95,w:.85,h:1.25,nk:.2,hd:.95,er:.045,n:.2},wt={l:1.25,w:1.2,h:1.45,nk:.25,hd:1.35,n:.26,x(w,I){for(let P=0;P<5;P++){let A=P/4;vt(w,0,m(.5,I.hy+.09,A),m(.2,I.hz-.05,A),.018,.055,.035,h("#3a2a28"),I.nk,0,0)}for(let P=0;P<4;P++)vt(w,0,.42-P*.075,-.31-P*.018,.025,.06,.03,h("#3a2a28"),{s:.02,p:P},0,0)}},Ot={l:1.15,w:1.5,h:1.1,nk:.09,hd:1.35,n:.12,mz:"#f0b8b0",x(w,I){for(let P=0;P<7;P++){let A=P%2?1:-1;vt(w,A*.115,.33+c(-.04,.06),c(-.2,.2),.034,.05,.06,h("#4a3a3a"),0,0,.2)}for(let P of[-1,1])xt(w,P*.04,I.hy+.08,I.hz,.012,0,.07,4,h("#efe4cc"),I.hd)}};rt(-2.2,-3.3,2.6,.95,"#c08552",{...Dt,x(w,I){gt(w,I),at(w,I)}}),rt(-1.65,-3.75,2,.8,"#cc9560",{...Dt,x:at}),rt(-2.05,-4.15,1.2,.55,"#d6a26c",{...Dt,x:at}),rt(-.35,5.35,.4,.95,"#b87a4a",{...Dt,x(w,I){gt(w,I),at(w,I)}}),rt(.35,5.75,-.8,.78,"#cc9560",{...Dt,x:at}),rt(4.05,2.05,-2.2,.92,"#a5683f",wt),rt(4.65,2.35,2.6,.92,"#e6ddd2",wt),rt(4.25,2.6,1,.55,"#b98052",wt),rt(3.05,3.55,.6,.82,"#f1ebe2",Ot),rt(2.45,3.35,-1.1,.8,"#efe6da",Ot);let Bt=(w,I,P,A=.8,L="#f4efe4")=>{let D=dt(w,Mt(w,I),I,P,A),Z=l()*6,H={n:.09,p:Z};st.push([w,I,.22]),v(D,h("#4a4048"),.08,.05,.14,.016);for(let K of[[0,.22,0,.12],[0,.24,.09,.1],[0,.23,-.1,.105],[.05,.27,.02,.08],[-.05,.27,-.03,.08]])vt(D,K[0],K[1],K[2],K[3],K[3]*.85,K[3],h(L),0,1,.12);vt(D,0,.25,.21,.042,.05,.06,h("#4a4048"),H,0,0);for(let K of[-1,1])vt(D,K*.05,.27,.19,.03,.013,.015,h("#4a4048"),H,0,0);vt(D,0,.31,.18,.045,.03,.04,h(L),H,0,0)};[[-2.6,3.2,1],[-2.15,3.55,2.4],[-2.75,3.75,4],[-3.2,3.35,.2],[-2.3,2.95,5.2],[-3.05,2.85,3,.5]].forEach(w=>Bt(...w)),Bt(-1.8,3.05,1.7,.75,"#6a5a58");let St=(w,I,P,A)=>{let L=dt(w,Mt(w,I),I,P,.72),D={n:.018,p:l()*6},Z=h(A);vt(L,0,.075,0,.05,.06,.08,Z,0,1,.04),vt(L,0,.14,.07,.036,.036,.045,Z,D,0,0);for(let H of[-1,1])vt(L,H*.017,.225,.05,.011,.06,.013,Z,D,0,0);vt(L,0,.08,-.085,.022,.022,.022,[1,1,1],0,0,0),j(L,.032,.15,.09,D)};[[.95,-.75,1,"#cbb49c"],[-.85,-.9,3,"#efe8df"],[-1.1,1.55,2,"#b89a80"],[1.95,2.95,4,"#efe8df"],[-.4,-2.9,0,"#cbb49c"]].forEach(w=>St(...w));{let w=(I,P,A)=>{let L=dt(I,Mt(I,P),P,A,.8),D=h("#e8783a"),Z={n:.03,p:2};v(L,h("#3f2c2c"),.08,.035,.12,.014),vt(L,0,.17,0,.055,.06,.14,D,0,1,.03),vt(L,0,.24,.16,.046,.042,.055,D,Z,1,0),xt(dt(...L(0,.235,.2),A,.8),0,0,0,.02,.02,.01,4,D),vt(L,0,.225,.22,.018,.016,.04,[1,.95,.9],Z,0,0);for(let H of[-1,1])xt(L,H*.03,.27,.15,.018,0,.05,4,D,Z);j(L,.035,.25,.195,Z),vt(L,0,.18,-.2,.04,.04,.1,D,{s:.02,p:1},1,0),vt(L,0,.185,-.29,.028,.028,.04,[1,.96,.92],{s:.02,p:1},0,0)};w(2.9,-3.4,2.4),w(-3.6,-2.9,.7)}let Ct=(w,I,P,A)=>{let L=B[w],D=dt(L.x+I,g-.1,L.z+I*.6,P,A),Z=[1,.99,.97],H={g:.12,p:w};vt(D,0,.045,0,.07,.055,.13,Z,H,1,.03);for(let K of[-1,1])vt(D,K*.05,.08,-.03,.025,.045,.11,Z,H,0,0);for(let K=0;K<6;K++){let ot=K/5;vt(D,0,.07+ot*.19,.1+Math.sin(ot*3.1)*.04-(ot>.7?0:.01),.02,.028,.02,Z,H,0,0)}vt(D,0,.265,.125,.024,.022,.034,Z,H,0,0),vt(D,0,.258,.165,.01,.009,.022,h("#f08a3a"),H,0,0)};Ct(101,-.28,1,.95),Ct(102,.12,1.7,.95),Ct(100,.25,.4,.55),Ct(99,.02,.7,.5),et=5;{let I=[h("#8f87a8"),h("#a69dba"),h("#776f94"),h("#b9b0c8")],P=h("#a87f66"),A=h("#8d6c60"),L=s?[1.12,1.17,1.28]:e=="autumn"?h("#a8953e"):e=="spring"?h("#74b45e"):h("#5a9a54"),D=[[7.36,0,0],[7.66,-.02,0],[7.72,-.12,.02],[7.62,-.22,.03],[7.6,-.42,.05],[7.5,-.62,.12],[7.42,-1.05,.2],[7.05,-1.4,.26],[6.75,-1.95,.32],[6,-2.35,.36],[5.5,-3,.4],[4.5,-3.5,.42],[3.7,-4.2,.42],[2.4,-4.8,.36],[1.4,-5.6,.3],[.05,-6.3,0]],Z=D.map(([d,_,y],S)=>Array.from({length:112},(b,O)=>{let z=(O+S%2*.5)/112*2*u,Q=Math.sin(z*5+1)*.5+Math.sin(z*11+2)*.3+Math.sin(z*3)*.3,nt=Math.sin(z*29+S*1.7)*.5+Math.sin(z*47+S*3.1)*.35,ft=d*(1+y*(Q*.34+nt*.2))+(S>0&&S<4?.05*Math.sin(z*23):0),yt=S>4?c(-.5,.5)*y*1.9:0,Tt=Math.cos(z)*(ft+yt),_t=Math.sin(z)*(ft+yt),Lt=Math.cos(z)*7.5,Xt=Math.sin(z)*7.5,qt=g+V(Lt,Xt);return[Tt,S<3?qt+_+.02-(S==2?.05*Math.abs(Math.sin(z*31))+.03*Math.sin(z*13):0):m(qt,g,f(3,6,S))+_+y*(Q*.9+nt*.6+c(-.8,.8)),_t]})),H=(d,_)=>M(d<2?L:d==2?s?[.8,.87,1.04]:L.map(y=>y*.6):d==3?P:d==4?A:x(x(I[l()*4|0],I[2],.55),I[(_>>3)%4],.3),d<2?.04:.1);for(let d=0;d<D.length-1;d++)for(let _=0;_<112;_++){let y=Z[d][_],S=Z[d][(_+1)%112],b=Z[d+1][_],O=Z[d+1][(_+1)%112];d%2?(J(y,S,O,H(d,_)),J(y,O,b,H(d,_))):(J(y,S,b,H(d,_)),J(S,O,b,H(d,_)))}let K=(d,_)=>Z[_][Math.round(d/2/u*112+112*2)%112],ot=(d,_,y,S,b,O,z,Q)=>{let nt=l()*6;for(let ft=0;ft<O;ft++){let yt=nt+ft/O*2*u,Tt=nt+(ft+1)/O*2*u;J([d+Math.cos(yt)*S,_,y+Math.sin(yt)*S],[d+Math.cos(Tt)*S,_,y+Math.sin(Tt)*S],[d+Math.cos(nt)*S*.4,_-b,y+Math.sin(nt)*S*.4],M(z,.14),Q)}};for(let d=0;d<64;d++){let _=l()*2*u,y=7+(l()*6|0),S=K(_,y);ot(S[0]*.97,S[1]+.1,S[2]*.97,c(.12,.34),c(.4,1.3),6,x(I[d%4],I[(d+1)%4],.5))}if(et=0,s)for(let d=0;d<300;d++){let _=l()*2*u,y=K(_,2);ot(y[0],y[1]+.02,y[2],c(.018,.04),c(.1,.42),4,[.84,.98,1.22])}else for(let d=0;d<260;d++){let _=l()*2*u,y=K(_,2),S=c(.15,.7),b=.045,O=Math.sin(_)*b,z=Math.cos(_)*b;J([y[0]+O,y[1]+.03,y[2]-z],[y[0]-O,y[1]+.03,y[2]+z],[y[0]*1.004,y[1]-S,y[2]*1.004],M(L,.25),{s:.02,p:_*9})}for(let d=0;d<0;d++){let _=l()*2*u,y=K(_,4),S=K(_+.02,6);$t((O,z,Q)=>[O,z,Q],y,[S[0]*1.03,S[1]+c(-.1,.3),S[2]*1.03],.03,.006,h("#5d453c"),{s:.01,p:_})}et=5.1;for(let d=0;d<13;d++){let _=d/13*2*u+l()*.3,y=c(6.2,8.6),S=g-c(1.9,4.4),b=c(.14,.42),O=dt(Math.cos(_)*y,S,Math.sin(_)*y,l()*6,1),z={z:.5+l()*.5,p:l()*6};r=0,vt(O,0,0,0,b,b*.62,b*.85,I[d%4],z,1,.3),ot(...O(0,-b*.2,0),b*.6,b*1.1,6,I[(d+1)%4],z),b>.24&&vt(O,0,b*.42,0,b*.72,b*.2,b*.62,L,z,0,.1)}et=0}let Vt=q.length,zt=new Float32Array(Vt*3),At=new Uint8Array(Vt*4),Kt=new Float32Array(Vt*4),W=new Float32Array(Vt*4),bt=[.4,.47,.68],Et=[.74,.78,.92],Pt=[1.12,1.17,1.27];for(let w=0;w<Vt/3;w++){let[I,P,A,L,D]=tt[w];if(L&&!A){let d=f(.28,.72,P[1]);U[w][3]==1&&q[w*3][0]**2+q[w*3][2]**2<49&&I[2]<9?I=Pt.slice():d>0&&(I=x(I,Pt.map(_=>_*(.95+.05*Math.sin(w*3.7))),d*.96))}let Z=Math.max(0,P[0]*ht[0]+P[1]*ht[1]+P[2]*ht[2]),H=.72+.28*P[1],K=U[w][3]>4.9&&U[w][3]<5.2,ot=U[w][3]==1;for(let d=0;d<3;d++){let _=w*3+d,y=q[_];zt.set(y,_*3);let S=Z,b=H;if(K)S=.72,b=1;else if(ot&&y[0]*y[0]+y[2]*y[2]<49){let z=V(y[0],y[2]),Q=(z-V(y[0]+.16,y[2]))/.16,nt=(z-V(y[0],y[2]+.16))/.16,ft=1/Math.hypot(Q,1,nt);S=Math.max(0,(Q*ht[0]+ht[1]+nt*ht[2])*ft),b=.72+.28*ft}Kt.set(E[_],_*4),W.set(U[w],_*4);let O=0;if(!A)for(let z of T){let Q=z[0]-y[0],nt=z[1]-y[1],ft=z[2]-y[2],yt=Q*Q+nt*nt+ft*ft,Tt=1.5*z[3];if(yt>Tt*Tt)continue;let _t=Math.sqrt(yt),Lt=(1-_t/Tt)**2,Xt=.4+.6*Math.max(0,(P[0]*Q+P[1]*nt+P[2]*ft)/(_t+.05));O+=Lt*Xt*1.25}O=Math.min(O,1.25)*(I[0]>1.02?.5:1)*D*(U[w][3]==1?.3:1);for(let z=0;z<3;z++)At[_*4+z]=255*Math.min(1,A?I[z]:I[z]*(bt[z]*b*.78+Et[z]*S*.62+O*Ht[z]*1.05)*.82);At[_*4+3]=A?255:0}}let pt=new _n,ut=new be;ut.setAttribute("position",new ue(zt,3)),ut.setAttribute("col",new Ts(At,4,!0)),ut.setAttribute("an",new ue(Kt,4)),ut.setAttribute("oc",new ue(W,4));let Ut=(()=>{let P=document.createElement("canvas");P.width=P.height=1536;let A=P.getContext("2d"),L=1536/8.4/2,D=_=>(_+8.4)*L;A.fillStyle="rgb(128,128,128)",A.fillRect(0,0,1536,1536),A.lineCap=A.lineJoin="round";for(let _=0;_<5200;_++){let y=l()*1536,S=l()*1536,b=l();A.fillStyle=b<.5?`rgba(${s?"96,112,150":"70,92,60"},${.05+.07*b})`:`rgba(${s?"190,200,225":"190,196,120"},${.05+.06*b})`,A.beginPath(),A.ellipse(y,S,s?c(6,34):c(2,9),s?c(2,8):c(1,4),s?.5:l()*3,0,7),A.fill()}let Z=(_,y,S)=>{A.lineWidth=y*L,A.strokeStyle=S,A.beginPath(),_.forEach((b,O)=>O?A.lineTo(D(b[0]),D(b[1])):A.moveTo(D(b[0]),D(b[1]))),A.stroke()},H=B.filter(_=>_.u>.13).map(_=>[_.x,_.z]);for(let _ of[1.5,1.32,1.16])Z(H,_,s?"rgba(80,104,160,.16)":"rgba(120,96,56,.16)");for(let _ of Y){for(let[y,S]of[[.44,.1],[.36,.16],[.28,.3]])Z(_,y,s?`rgba(92,98,128,${S})`:`rgba(176,146,98,${S*2.4})`);for(let y=0;y<_.length*9;y++){let S=_[l()*_.length|0],b=D(S[0]+c(-.13,.13)),O=D(S[1]+c(-.13,.13));A.fillStyle=s?y%2?"rgba(60,70,106,.3)":"rgba(205,212,236,.35)":y%2?"rgba(110,88,60,.45)":"rgba(222,200,160,.5)",A.beginPath(),A.ellipse(b,O,s?2.6:c(2,6),s?1.6:c(2,4),l()*3,0,7),A.fill()}}let K=.62,ot=-.58;for(let _ of k){if(A.save(),_.length>3)A.translate(D(_[0]+K*.26),D(_[1]+ot*.26)),A.rotate(-_[2]),A.shadowColor="rgba(16,22,60,.62)",A.shadowBlur=20,A.fillStyle="rgba(20,26,64,.5)",A.fillRect(-_[3]*L/2,-_[4]*L/2,_[3]*L,_[4]*L);else{let y=_[2]*L;A.translate(D(_[0]+K*_[2]*.95),D(_[1]+ot*_[2]*.95)),A.rotate(Math.atan2(ot,K)),A.scale(1.75,1);let S=A.createRadialGradient(0,0,0,0,0,y);S.addColorStop(0,"rgba(18,24,62,.6)"),S.addColorStop(.55,"rgba(18,24,62,.36)"),S.addColorStop(1,"rgba(18,24,62,0)"),A.fillStyle=S,A.beginPath(),A.arc(0,0,y,0,7),A.fill()}A.restore()}A.globalCompositeOperation="lighter";for(let _ of T){let y=1.15*_[3]*L,S=A.createRadialGradient(D(_[0]),D(_[2]),0,D(_[0]),D(_[2]),y);S.addColorStop(0,"rgba(64,36,8,.5)"),S.addColorStop(.4,"rgba(40,22,5,.24)"),S.addColorStop(1,"rgba(40,20,0,0)"),A.fillStyle=S,A.fillRect(D(_[0])-y,D(_[2])-y,2*y,2*y)}let d=new On(P);return d.flipY=!1,d.anisotropy=8,d})(),Yt={t:i,cd:t.cd,dm:t.dm,ms:t.ms,is:t.is,wn:{value:s?1:0},cf:t.cf,gm:{value:Ut}},ge="float dth(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",ce="uniform vec2 cf;float frk(vec2 p){float r=length(p);return smoothstep(.34,.72,dot(p/max(r,.01),cf))*smoothstep(7.35,8.1,r);}";pt.add(Object.assign(new Le(ut,new Ae({uniforms:Yt,transparent:!0,vertexShader:`attribute vec4 col,an,oc;uniform float t;${ce}varying vec4 c;varying float z,r;varying vec3 w;varying float m;void main(){vec3 p=position;p.x+=an.x*sin(t*1.2+an.y+p.y*2.);p.z+=an.x*.6*sin(t*.9+an.y*2.);if(an.z<0.)p.y+=.16*sin(t*(.5-an.z*.4)+an.y);else p.y-=an.z*smoothstep(.35,.8,.5+.5*sin(t*.45+an.y));p.xz+=an.w*vec2(sin(t*.22+an.y),cos(t*.17+an.y*1.3));c=col;c.rgb*=1.+col.a*.12*sin(t*2.+position.x*9.);m=oc.w;
  if(oc.y>-50.){float zc=-(modelViewMatrix*vec4(oc.xyz+vec3(0.,.4,0.),1.)).z,rc=length(oc.xz),k=smoothstep(1.,2.7,zc)*(1.-smoothstep(.3,.62,dot(oc.xz/rc,cf))*smoothstep(7.,7.35,rc));p=mix(oc.xyz,p,k);}
  else if(m>.5&&m<1.5){float k=frk(p.xz),R=length(p.xz);p.xz*=mix(R,6.5,k)/max(R,.01);p.y=mix(p.y,-2.7,smoothstep(0.,.4,k));}
  w=p;vec4 v=modelViewMatrix*vec4(p,1.);z=-v.z;r=length(p.xz);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float cd,dm,t,wn;uniform vec3 ms,is;uniform sampler2D gm;varying vec4 c;varying float z,r;varying vec3 w;varying float m;${ge}
  float h3(vec3 q){q=fract(q*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float n3(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
  void main(){if(smoothstep(.3,1.,z)<dth(gl_FragCoord.xy)*.99+.005)discard;vec3 b=c.rgb;float near=1.-smoothstep(9.,24.,z);vec3 N=normalize(cross(dFdx(w),dFdy(w)));
  if(m>.5&&m<1.5){float q=n3(w*5.)*.6+n3(w*17.)*.4;b*=.9+.2*q;if(r<8.2)b*=mix(vec3(1.),texture2D(gm,(w.xz+8.4)/16.8).rgb*2.,1.-smoothstep(7.2,8.2,r));vec3 g=floor(w*110.),e=fract(w*110.)-.5;float s=h3(g);b+=wn*step(.985,s)*smoothstep(.55,.2,length(e.xz))*pow(.5+.5*sin(t*1.4+s*900.),8.)*near*.5;}
  else if(m>1.5&&m<2.5){float l=fract(w.y*13.);b*=1.-near*.2*smoothstep(.16,.0,l);b*=.92+.16*n3(vec3(w.x*7.,w.y*26.,w.z*7.));}
  else if(m>2.5&&m<3.5){b*=.88+.24*n3(w*vec3(16.,22.,16.));}
  else if(m>3.5&&m<4.5){float q=n3(w*22.)*.6+n3(w*47.)*.4;b*=mix(1.,.72+.56*q,near)*mix(1.18,1.,wn);}
  else if(m>4.5&&m<5.25){vec3 V=normalize(cameraPosition-w);float q=n3(w*1.7)*.5+n3(w*5.)*.3+n3(w*15.)*.2,st=sin(w.y*13.+q*7.)*.5+.5,f=max(dot(N,V),0.),k=max(dot(N,normalize(vec3(-.52,.7,.49))),0.);b*=(.62+.75*q)*(.86+.22*st);b*=.6+.62*f+.5*k;b+=vec3(.05,.055,.1)*pow(1.-f,3.);b=mix(b,b*vec3(.62,.6,.86),smoothstep(-2.4,-7.2,w.y)*step(m,5.05)*.9);if(N.y>.35)b=mix(b,wn>.5?vec3(.62,.68,.92):b*vec3(.7,1.1,.6),smoothstep(.35,.7,N.y)*step(5.05,m)*.85);}
  if(c.a<.5&&(m<.5||m>5.25||(m>1.5&&m<3.5)))b*=.9+.34*max(dot(N,normalize(cameraPosition-w)),0.);
  float f=smoothstep(cd,cd+13.,z)*.42*(1.-c.a);vec3 q=mix(b,ms*.72,f);q=mix(q,mix(vec3(dot(q,vec3(.3,.5,.2))),q,.8)*is+vec3(.04,.03,.03),dm);float al=1.-smoothstep(10.2,12.3,r);if(al<.03)discard;gl_FragColor=vec4(q,al);}`})),{renderOrder:-4,frustumCulled:!1}));{let w=document.createElement("canvas");w.width=512,w.height=256;let I=w.getContext("2d");for(let A=0;A<46;A++){let L=256+(l()+l()-1)*180,D=140+(l()+l()-1)*46,Z=c(26,64),H=I.createRadialGradient(L,D,0,L,D,Z);H.addColorStop(0,"rgba(255,255,255,.2)"),H.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=H,I.fillRect(0,0,512,256)}let P=new On(w);pt.cl=[];for(let A=0;A<22;A++){let L=A/22*2*u,D=c(4.5,10),Z=c(6,11),H=new Ps(new ts({map:P,transparent:!0,depthWrite:!1,opacity:c(.34,.6)}));H.position.set(Math.cos(L)*D,g-c(4.6,7),Math.sin(L)*D),H.scale.set(Z,Z*.42,1),H.renderOrder=-3.5,H.frustumCulled=!1,H.a=L,H.q=D,pt.add(H),pt.cl.push(H)}pt.tint=()=>{let A=t.ms.value,L=t.is.value;pt.cl.forEach(D=>D.material.color.setRGB(Math.min(1,A.x*.75+L.x*.2),Math.min(1,A.y*.75+L.y*.2),Math.min(1,A.z*.8+L.z*.25)))}}{let w=[],I=[],P=[];B.forEach((L,D)=>{let Z=B[Math.min(B.length-1,D+1)],H=B[Math.max(0,D-1)],K=Z.x-H.x,ot=Z.z-H.z,d=Math.hypot(K,ot)||1,_=L.w+.16;for(let y=0;y<=4;y++){let S=y/2-1;w.push(L.x-ot/d*_*S,g+L.y+.015,L.z+K/d*_*S),I.push(D*.085,S,Math.max(0,H.y-Z.y)*2.2,L.w)}if(D)for(let y=0;y<4;y++){let S=D*5+y,b=S-5;P.push(b,b+1,S,b+1,S+1,S)}});let A=new be;A.setAttribute("position",new ue(w,3)),A.setAttribute("u",new ue(I,4)),A.setIndex(P),pt.add(Object.assign(new Le(A,new Ae({uniforms:Yt,transparent:!0,depthWrite:!1,side:$e,vertexShader:`attribute vec4 u;${ce}varying vec4 q;varying vec3 w;varying float z;void main(){q=u;w=position;vec3 p=position;float R=length(p.xz),k=smoothstep(.34,.72,dot(p.xz/max(R,.01),cf)),o=max(0.,R-7.5);if(o>0.){float a=min(o,.35);p.xz*=mix(R,7.62+.3*(1.-exp(-o*1.2)),k)/R;p.y-=k*(o*o*.35+o*1.1);q.z=mix(q.z,1.,k*smoothstep(.0,.5,o));}vec4 m=modelViewMatrix*vec4(p,1.);z=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform float t,wn,dm;uniform vec3 is;varying vec4 q;varying vec3 w;varying float z;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){float fall=clamp(q.z,0.,1.);float s=n(vec2(q.x*7.-t*(.7+fall*3.),q.y*q.w*9.))*.6+n(vec2(q.x*17.-t*(1.2+fall*4.),q.y*q.w*21.))*.4;vec3 c=mix(vec3(.12,.3,.48),vec3(.36,.6,.78),smoothstep(.35,.8,s));c+=vec3(.75,.85,1.)*smoothstep(.74,.86,s)*.55;c=mix(c,vec3(.82,.91,1.)*(.65+.5*s),fall*.85);vec2 g=floor(w.xz*22.);float k=h(g);c+=step(.955,k)*smoothstep(.42,.1,length(fract(w.xz*22.)-.5))*pow(.5+.5*sin(t*1.7+k*400.),6.)*vec3(1.,.95,.85);if(wn>.5){float r=n(w.xz*3.1)*.5+n(w.xz*9.)*.22,ic=smoothstep(.5,.56,abs(q.y)*.72+r*.62)*(1.-fall),cr=smoothstep(.035,.0,abs(n(w.xz*4.3+7.)-.5));c=mix(c,mix(vec3(.6,.71,.87),vec3(.82,.89,.99),n(w.xz*6.))+cr*.12,ic*.93);}float e=1.-smoothstep(.78,1.,abs(q.y));c+=vec3(.5,.6,.7)*smoothstep(.62,.85,abs(q.y))*.35;c*=mix(vec3(1.),is*.95,dm);gl_FragColor=vec4(c,e*.94*(1.-smoothstep(10.,11.8,length(w.xz)))*smoothstep(.8,2.6,z));}`})),{renderOrder:-3,frustumCulled:!1}))}{let w=[],I=[];for(let A of G)if(A.k=="g")w.push(...A.p),I.push(3,l()*6,1,A.c);else if(A.k=="w")w.push(...A.p),I.push(0,l()*6,A.s,0);else for(let L=0;L<7;L++)w.push(...A.p),I.push(1,L/7,.7,l());for(let A=0;A<(s?0:130);A++){let L=l()*6.28,D=Math.sqrt(c(.8,50)),Z=Math.cos(L)*D,H=Math.sin(L)*D;w.push(Z,Mt(Z,H)+c(.12,.9),H),I.push(2,l()*6,1,l()*6)}for(let A=0;A<8;A++){let L=B[4+A%5];w.push(L.x,g+.05+l()*.2,L.z),I.push(1,A/8,1.5,l())}let P=new be;P.setAttribute("position",new ue(w,3)),P.setAttribute("k",new ue(I,4)),pt.add(Object.assign(new Fn(P,new Ae({uniforms:{...Yt,dpr:t.dpr,res:t.res},transparent:!0,depthWrite:!1,blending:zn,vertexShader:`attribute vec4 k;uniform float t,dpr,dm;uniform vec2 res;varying vec4 c;void main(){vec3 p=position;float s=1.,a=1.;vec3 q=vec3(1.,.66,.28);if(k.x<.5){s=.62*k.z;a=.42+.05*sin(t*2.+k.y*7.);}else if(k.x<1.5){float f=fract(t*.09+k.y);p.y+=f*.95;p.x+=sin(f*5.+k.w*6.)*.12*f+f*.15;s=(.12+f*.42)*k.z;a=.13*(1.-f)*smoothstep(0.,.12,f);q=vec3(.62,.7,.88);}else if(k.x>2.5){s=.15;a=.55+.45*sin(t*1.5+k.w*1.7);q=k.w<1.5?vec3(1.,.36,.3):k.w<2.5?vec3(1.,.78,.32):k.w<3.5?vec3(.4,.72,1.):vec3(.46,.95,.52);}else{p+=vec3(sin(t*.5+k.y*5.),sin(t*.8+k.w)*.5,cos(t*.4+k.w*3.))*.22;s=.075;a=pow(.5+.5*sin(t*1.6+k.y*9.),3.)*1.1;q=vec3(1.,.93,.5);}
  vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(s*res.y*1.3025/-m.z,1.5,140.*dpr);c=vec4(q,a*(1.-.2*dm)*smoothstep(.8,2.6,-m.z));}`,fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,e=max(0.,1.-d);gl_FragColor=vec4(c.rgb,c.a*(e*e*.75+pow(e,6.)*.9));}"})),{renderOrder:-2,frustumCulled:!1}))}let sn=(w,I)=>Object.assign(new Le(w,new Ae({side:$e,vertexShader:"attribute vec3 col;varying vec3 c;void main(){c=col;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"})),{renderOrder:-4,frustumCulled:!1},I),Oe=new _n;{let w=[],I=[];for(let L=0;L<4;L++){let D=L*u/2,Z=Math.sin(D),H=Math.cos(D),K=(d,_)=>[d*H-_*Z,d*Z+_*H,0],ot=(d,_,y,S,b)=>{let O=[K(d,_),K(y,_),K(y,S),K(d,S)];w.push(...O[0],...O[1],...O[2],...O[0],...O[2],...O[3]);for(let z=0;z<6;z++)I.push(...b)};ot(-.012,0,.012,.72,[.38,.3,.3]);for(let d=0;d<5;d++)ot(.02,.18+d*.108,.17,.27+d*.108,[.72-.03*d,.7-.03*d,.78-.03*d])}let P=new be;P.setAttribute("position",new ue(w,3)),P.setAttribute("col",new ue(I,3));let A=sn(P);Oe.add(A),Oe.position.set(...Ce.p),Oe.rotation.y=Ce.r,pt.add(Oe),Oe.m=A}let wi=7,wn=new Float32Array(wi*18),ri=new be,Ti=new ue(wn,3);ri.setAttribute("position",Ti),ri.setAttribute("col",new ue(new Float32Array(wi*18).fill(.82),3));let Js=sn(ri);pt.add(Js);let Ei=Ti.array;return pt.tick=w=>{pt.tint();for(let I of pt.cl){let P=I.a+w*.006;I.position.x=Math.cos(P)*I.q,I.position.z=Math.sin(P)*I.q}Oe.m.rotation.z=-w*.55;for(let I=0;I<wi;I++){let P=w*.13+[0,.07,-.07,.14,-.14,.21,-.21][I]*-1-Math.abs(I%2?I+1:I)*.02,A=5.6+[0,.25,-.25,.5,-.5,.75,-.75][I],L=Math.cos(P)*A,D=Math.sin(P)*A,Z=g+1.75+.2*Math.sin(w*.3+I*.3),H=-Math.sin(P),K=Math.cos(P),ot=Math.sin(w*6+I)*.04,d=.075,_=Math.cos(P),y=Math.sin(P);for(let[S,b]of[[1,0],[-1,9]])Ei.set([L+H*.03,Z,D+K*.03,L-H*.025,Z,D-K*.025,L+_*d*S-H*.03,Z+ot,D+y*d*S-K*.03],I*18+b)}Ti.needsUpdate=!0},pt.tris=Vt/3,pt}window.makeScene=function(i,t){let e=new Za({canvas:i,antialias:(devicePixelRatio||1)<1.6||matchMedia("(pointer:coarse)").matches,powerPreference:"high-performance"});e.autoClear=!1;let n=new ji,s=new ji,r=new is(-1,1,1,-1,0,1),a=new He(42,1,.1,100),o=new Vs,l=(U,Y,k)=>new $(U,Y,k),c=(U,Y=!0)=>{let k=o.load(U,()=>u=!0);return k.wrapS=Y?Xi:dn,k.wrapT=dn,k.generateMipmaps=!1,k.minFilter=k.magFilter=en,k},u=!0,f={res:{value:new ie(1,1)},az:{value:180},hz:{value:100},ppd:{value:10},t:{value:0},dpr:{value:1},dm:{value:0},cd:{value:20},cf:{value:new ie(0,1)},kk:{value:1}};for(let U of["lo","mi","hi","hl","ms","is"])f[U]={value:new $(1,1,1)};n.add(Object.assign(new Le(new ti(2,2),new Ae({depthTest:!1,depthWrite:!1,uniforms:{...f,p:{value:c("pano.webp")},a:{value:c("land1.webp")},b:{value:c("land2.webp")},c:{value:c("land3.webp")},wn:{value:t.season=="winter"?1:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec2 res;uniform float az,hz,ppd,wn,kk;uniform vec3 lo,mi,hi,hl,ms;uniform sampler2D p,a,b,c;
  vec4 L(sampler2D s,float x,float y,float h,float base,float par,float w){vec2 u=vec2((x/ppd+az*par)/w,(y-base)/(h*ppd/11.));vec4 q=texture2D(s,vec2(u.x,clamp(u.y,0.,1.)));return u.y>1.?vec4(0.):u.y<0.?vec4(q.rgb,1.):q;}
  void main(){float x=gl_FragCoord.x-res.x*.5,y=gl_FragCoord.y-hz,al=y/ppd,q=res.x/res.y;vec3 col=texture2D(p,vec2((az+x/ppd)/360.,clamp(al/85.,0.,1.))).rgb;{vec3 q2=vec3(0.);for(int i=-4;i<=4;i++)q2+=texture2D(p,vec2((az+x/ppd)/360.,clamp((al+float(i)*.9)/85.,0.,1.))).rgb;col=mix(q2/9.,col,smoothstep(26.,46.,al));}col=mix(col,vec3(.018,.022,.056),smoothstep(62.,85.,al));
  float sx=x/ppd,ha=max(al,0.),gl=exp(-(sx*sx/1500.+ha*ha/330.)),sun=.86+.14*cos((az+sx-180.)*.01745);vec3 dw=lo*.78*exp(-ha/8.)+mi*.42/(1.+exp((al-15.)/7.))+hi*.42/(1.+exp((al-34.)/10.))+hl*.42*gl;dw*=sun*kk;col=1.-(1.-col)*(1.-clamp(dw,0.,.94));vec3 mist=ms*sun;
  float k=ppd/11.;vec4 l=L(a,x,y,46.,-22.*k,1.,120.);l.rgb+=wn*vec3(.17,.2,.28);l.rgb=mix(l.rgb,mist,.7);col=mix(col,l.rgb,l.a);l=L(b,x,y,74.,-58.*k,1.25,120.);l.rgb+=wn*vec3(.085,.105,.155);l.rgb=mix(l.rgb,mist*vec3(.78,.68,.78),.66);col=mix(col,l.rgb,l.a);l=L(c,x,y,150.,-132.*k,1.7,120.);l.rgb+=wn*vec3(.025,.035,.06);l.rgb=mix(l.rgb,mist*vec3(.5,.42,.58),.72);col=mix(col,l.rgb,l.a);
  float v=length((gl_FragCoord.xy/res-.5)*vec2(min(q,1.2),1.));col*=1.-.28*smoothstep(.35,.95,v)*step(.45,gl_FragCoord.y/res.y);gl_FragColor=vec4(col+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/170.,1.);
  }`})),{frustumCulled:!1}));{let U=t.stars.length,Y=new Float32Array(U*3),k=new Float32Array(U);t.stars.forEach((it,ht)=>{Y.set(it,ht*3),k[ht]=ht*7.13%1});let et=new be;et.setAttribute("position",new ue(Y,3)),et.setAttribute("s",new ue(k,1)),n.add(Object.assign(new Fn(et,new Ae({transparent:!0,depthTest:!1,depthWrite:!1,blending:zn,uniforms:f,vertexShader:`attribute float s;uniform vec2 res;uniform float az,hz,ppd,t,dpr;varying vec3 c;varying float a,big;void main(){float x=mod(position.x-az+540.,360.)-180.,m=position.z;vec2 q=vec2(x*ppd,hz+position.y*ppd);gl_Position=vec4(q.x/(res.x*.5),q.y/(res.y*.5)-1.,0.,1.);
  big=step(m,2.6);float r=(1.1+max(0.,5.2-m)*.52)*dpr;gl_PointSize=mix(r*1.6,r*5.,big);a=clamp(.24+(6.4-m)*.2,.12,1.)*(.78+.22*sin(t*(1.+s*2.)+s*40.))*smoothstep(1.,14.,position.y);c=s<.3?vec3(.72,.82,1.):s<.75?vec3(.94,.96,1.):s<.9?vec3(1.,.92,.78):vec3(1.,.78,.58);}`,fragmentShader:"varying vec3 c;varying float a,big;void main(){float d=length(gl_PointCoord-.5)*2.;float g=mix(smoothstep(1.,.35,d),smoothstep(.3,.12,d)+pow(max(0.,1.-d),3.)*.55,big);gl_FragColor=vec4(c,g*a);}"})),{frustumCulled:!1}))}let m=(t.bodies||[]).filter(U=>U.alt>1).map(U=>{let Y=document.createElement("canvas");Y.width=Y.height=256;let k=Y.getContext("2d"),et=128,it=108,ht=(lt,xt,Jt)=>{let vt=k.createRadialGradient(et,it,0,et,it,lt);vt.addColorStop(0,xt+Jt+")"),vt.addColorStop(.35,xt+Jt*.3+")"),vt.addColorStop(1,xt+"0)"),k.fillStyle=vt,k.beginPath(),k.arc(et,it,lt,0,7),k.fill()},J=lt=>`rgba(${parseInt(lt.slice(1,3),16)},${parseInt(lt.slice(3,5),16)},${parseInt(lt.slice(5,7),16)},`;if(U.k=="moon"){let xt=(1-Math.cos(U.age*Math.PI/180))/2,Jt=U.age<180?1:-1;ht(100,"rgba(255,240,210,",.12+.4*xt),k.save(),k.translate(et,it),k.rotate(-.35),k.fillStyle="#39405c",k.beginPath(),k.arc(0,0,40,0,7),k.fill(),k.fillStyle="#fff3d8",k.beginPath(),k.arc(0,0,40,-Math.PI/2,Math.PI/2,Jt<0);let vt=(1-2*xt)*Jt;k.ellipse(0,0,Math.abs(vt)*40,40,0,Math.PI/2,-Math.PI/2,vt>0),k.fill(),k.globalCompositeOperation="source-atop",k.fillStyle="rgba(120,110,120,.2)";for(let[$t,st,mt]of[[-10,-14,11],[8,-8,8],[-14,8,9],[10,14,6],[-2,22,7]])k.beginPath(),k.arc($t,st,mt,0,7),k.fill();k.restore()}else{let lt=J(U.c);ht(26+34*U.s,lt,.75),k.fillStyle="#fffdf6",k.beginPath(),k.arc(et,it,5+6*U.s,0,7),k.fill(),U.k=="saturn"&&(k.strokeStyle=lt+".9)",k.lineWidth=2.5,k.beginPath(),k.ellipse(et,it,21,6,-.35,0,7),k.stroke())}k.globalCompositeOperation="source-over",k.font="500 23px Onest,sans-serif",k.textAlign="center",k.shadowColor="#060a18",k.shadowBlur=8,k.fillStyle="rgba(246,241,231,.86)",k.fillText(U.n,et,U.k=="moon"?182:162);let ct=new On(Y),dt=new Le(new ti(1,1),new mi({map:ct,transparent:!0,depthTest:!1,depthWrite:!1}));return dt.renderOrder=5,dt.frustumCulled=!1,n.add(dt),{m:dt,b:U}}),h=Math.PI/180,x=(()=>{let U=document.createElement("canvas");U.width=U.height=128;let Y=U.getContext("2d"),k=Y.createRadialGradient(64,64,0,64,64,64);return k.addColorStop(0,"rgba(255,255,255,.9)"),k.addColorStop(.18,"rgba(255,255,255,.42)"),k.addColorStop(.45,"rgba(255,255,255,.12)"),k.addColorStop(1,"rgba(255,255,255,0)"),Y.fillStyle=k,Y.fillRect(0,0,128,128),new On(U)})(),M={value:0},g=Math.max(1,t.links.length),p=Math.max(1,t.nodes.length),B=U=>{let Y=new Ls(new Float32Array(U*4),U,1,Ke,on);return Y.minFilter=Y.magFilter=Ge,Y.needsUpdate=!0,Y},N=B(g),C=B(p),X=t.links.map(()=>[0,1]);t.links.forEach((U,Y)=>N.image.data.set([0,1,0,0],Y*4));{let Y=[],k=[],et=[],it=[],ht=[],J=[],ct=[],dt=l(0,0,0);t.links.forEach((Jt,vt)=>{let $t=new zs(...Jt.p.map(Mt=>l(...Mt))),st=new oe(Jt.c),mt=Y.length/3;for(let Mt=0;Mt<=40;Mt++){let Ht=Mt/40;$t.getPoint(Ht,dt);let It=$t.getTangent(Ht);for(let Zt of[-1,1])Y.push(dt.x,dt.y,dt.z),k.push(It.x,It.y,It.z),et.push(Ht,Zt),it.push(...Jt.e,vt),ht.push(st.r,st.g,st.b),J.push(Jt.w||1,Jt.v?1:0,vt*.37%1);if(Mt<40){let Zt=mt+Mt*2;ct.push(Zt,Zt+1,Zt+2,Zt+1,Zt+3,Zt+2)}}});let lt=new be,xt=(Jt,vt,$t)=>lt.setAttribute(Jt,new ue(vt,$t));xt("position",Y,3),xt("tg",k,3),xt("us",et,2),xt("e",it,4),xt("lc",ht,3),xt("lm",J,3),lt.setIndex(ct),s.add(Object.assign(new Le(lt,new Ae({transparent:!0,depthTest:!1,depthWrite:!1,side:$e,blending:zn,uniforms:{t:M,res:f.res,dpr:f.dpr,cd:f.cd,LT:{value:N},OT:{value:C}},vertexShader:`attribute vec3 tg,lc,lm;attribute vec2 us;attribute vec4 e;uniform sampler2D LT,OT;uniform vec2 res;uniform float dpr,cd;varying vec3 c,m;varying vec2 w;varying float d,h,core,al;varying vec2 st;
   vec2 O(float i){return texelFetch(OT,ivec2(int(i+.5),0),0).xy;}
   void main(){vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+tg*.03,1.);float z=max(a.w,.05);vec2 r=res*.5,s=a.xy/z*r,q=b.xy/max(b.w,.05)*r-s;float l=length(q);q=l>1e-4?q/l:vec2(1.,0.);
    core=dpr*lm.x*clamp(13./z,.6,1.6)*.95;h=core+7.*dpr;vec2 o=mix((O(e.x)+O(e.y))*.5,O(e.z),us.x)*vec2(1.,-1.)*dpr;s+=o+vec2(-q.y,q.x)*us.y*h;d=us.y;w=us;c=lc;m=lm;st=texelFetch(LT,ivec2(int(e.w+.5),0),0).xy;al=smoothstep(.4,1.6,a.w)*mix(1.,.07,smoothstep(cd-2.4,cd+2.4,a.w));gl_Position=vec4(s/r,0.,1.);}`,fragmentShader:`uniform float t,dpr;varying vec3 c,m;varying vec2 w,st;varying float d,h,core,al;void main(){if(m.y>.5&&fract(w.x*22.)>.42)discard;float q=abs(d)*h,f=fract(w.x-t*.16+m.z),p=smoothstep(.82,1.,f);
    float a=(mix(.9,1.,st.x)+p*mix(.25,.9,st.x))*st.y*al,k=(1.-smoothstep(core-.8,core+.8,q))*.95+exp(-q/(2.4*dpr))*(1.-abs(d))*.3;gl_FragColor=vec4(mix(c,vec3(1.),st.x*.1+p*.4),a*k);}`})),{frustumCulled:!1}))}t.rings.forEach(([U,Y],k)=>{let et=[],it=[];for(let dt=0;dt<180;dt++){let lt=dt*2*h;et.push(Y*Math.sin(lt),U,Y*Math.cos(lt))}for(let dt=0;dt<72;dt++){let lt=dt*5*h,xt=dt%6?.045:.12;it.push(Y*Math.sin(lt),U,Y*Math.cos(lt),(Y+xt)*Math.sin(lt),U,(Y+xt)*Math.cos(lt))}let ht=new es({color:"#f0cf98",transparent:!0,opacity:.13,depthWrite:!1}),J=new be,ct=new be;J.setAttribute("position",new ue(et,3)),ct.setAttribute("position",new ue(it,3)),s.add(new Fs(J,ht),new Ns(ct,ht))});{let U=[];for(let k=0;k<420;k++){let et=Math.random()*6.28,it=-1+Math.random()*9,ht=.4+Math.pow(Math.random(),.6)*(1.6+it*.45);U.push(ht*Math.sin(et),it,ht*Math.cos(et))}let Y=new be;Y.setAttribute("position",new ue(U,3)),s.add(new Fn(Y,new Ae({transparent:!0,depthWrite:!1,blending:zn,uniforms:{t:M,dpr:f.dpr},vertexShader:"uniform float t,dpr;varying float a;void main(){vec3 p=position;p.y+=sin(t*.3+p.x*9.)*.12;p.x+=cos(t*.22+p.z*7.)*.1;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(17./-m.z,1.,4.)*dpr;a=.35+.35*sin(t*.9+p.z*20.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,.84,.6,smoothstep(1.,0.,d)*a);}"})))}let V=ah(M,f,t.season,t.fest);s.add(V);{let U={winter:[950,.38,.085,[.93,.96,1]],autumn:[130,.3,.13,[1,.66,.28]],spring:[120,.22,.1,[1,.8,.88]]}[t.season];if(U){let Y=[];for(let et=0;et<U[0];et++){let it=Math.random()*6.283,ht=Math.sqrt(Math.random())*11;Y.push(ht*Math.sin(it),Math.random()*11,ht*Math.cos(it))}let k=new be;k.setAttribute("position",new ue(Y,3)),s.add(Object.assign(new Fn(k,new Ae({transparent:!0,depthWrite:!1,uniforms:{t:M,res:f.res,dpr:f.dpr,v:{value:U[1]},sz:{value:U[2]},c:{value:new $(...U[3])}},vertexShader:"uniform float t,dpr,v,sz;uniform vec2 res;varying float a;void main(){vec3 p=position;float s=fract(position.x*7.31);p.y=mod(p.y-t*v*(.7+.6*s),11.)-1.75;p.x+=sin(t*(.5+s*.5)+position.z*3.)*.35;p.z+=cos(t*.4+position.x*3.)*.3;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(sz*(.55+.7*s)*res.y*1.3025/-m.z,1.2*dpr,9.*dpr);a=smoothstep(1.2,4.,-m.z)*smoothstep(9.2,7.5,p.y)*smoothstep(-1.75,-1.3,p.y);}",fragmentShader:"uniform vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,smoothstep(1.,.25,d)*a*.8);}"})),{renderOrder:-1,frustumCulled:!1}))}}let q=l(0,0,0),tt=1,E=1,T=1,G={off:C.image.data,resize(U,Y){tt=U,E=Y;let k=Math.max(.8,Math.min(devicePixelRatio||1,U*Y>14e5?1.5:2)*T);e.setPixelRatio(k),e.setSize(U,Y,!1),f.res.value.set(U*k,Y*k),f.dpr.value=k,f.ppd.value=Y/68*k,a.aspect=U/Y},mood(U){for(let[Y,k]of[["lo",U.lo],["mi",U.mi],["hi",U.hi],["hl",U.ha],["ms",U.ms],["is",U.is]])f[Y].value.set(...k);f.kk.value=U.k},quality(U){T=U,G.resize(tt,E)},light(U){X.forEach((Y,k)=>{Y[0]=U&&U.has(k)?1:0,Y[1]=!U||U.has(k)?1:.1})},cam(U){let Y=U.a*h,k=U.t*h,et=Math.cos(k)*U.d;a.position.set(U.x+Math.sin(Y)*et,U.y+Math.sin(k)*U.d,U.z+Math.cos(Y)*et),a.lookAt(U.x,U.y,U.z),a.setViewOffset(tt,E,U.ox,U.oy,tt,E),a.updateMatrixWorld()},at(U,Y){return q.set(U[0],U[1],U[2]).applyMatrix4(a.matrixWorldInverse),Y.z=-q.z,q.applyMatrix4(a.projectionMatrix),Y.x=(q.x*.5+.5)*tt,Y.y=(.5-q.y*.5)*E,Y},frame(U,Y,k,et){M.value=f.t.value=Y;let it=1-Math.exp(-k*7),ht=N.image.data;X.forEach((lt,xt)=>{ht[xt*4]+=(lt[0]-ht[xt*4])*it,ht[xt*4+1]+=(lt[1]-ht[xt*4+1])*it}),N.needsUpdate=C.needsUpdate=!0,f.cd.value=U.d,f.cf.value.set(Math.sin(U.a*h),Math.cos(U.a*h)),f.dm.value=et??0,V.tick(Y);let J=f.dpr.value;f.az.value=205-U.a+U.ox/(f.ppd.value/J);let ct=f.res.value.x/2,dt=f.res.value.y/2;f.hz.value=(E*.17+(U.t-3)*E*.0085-(U.y-2.75)*E*.022+U.oy*.4)*J;for(let{m:lt,b:xt}of m){let Jt=(xt.az-f.az.value+3780)%360-180,vt=(xt.k=="moon"?118:104)*J;lt.position.set(Jt*f.ppd.value/ct,(f.hz.value+xt.alt*f.ppd.value)/dt-1,0),lt.scale.set(vt/ct,vt/dt,1),lt.visible=Math.abs(lt.position.x)<1.2,lt.material.opacity=Math.min(1,Math.max(0,(xt.alt-1)/4))*(.35+.65*(et??1))}e.clear(),e.render(n,r),e.clearDepth(),e.render(s,a)}};return G};})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
