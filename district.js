var District=(()=>{var el=Object.defineProperty;var hm=Object.getOwnPropertyDescriptor;var um=Object.getOwnPropertyNames;var fm=Object.prototype.hasOwnProperty;var Cr=(i,e)=>{for(var t in e)el(i,t,{get:e[t],enumerable:!0})},dm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of um(e))!fm.call(i,s)&&s!==t&&el(i,s,{get:()=>e[s],enumerable:!(n=hm(e,s))||n.enumerable});return i};var pm=i=>dm(el({},"__esModule",{value:!0}),i);var P1={};Cr(P1,{chapterPack:()=>vu,create:()=>I1,sharedAudio:()=>Mp});var wu={};Cr(wu,{build:()=>Lp,createSoundscape:()=>Yd,loadScene:()=>n1,postcards:()=>Su});var Af=0,ql=1,Ef=2;var Yl=1,ka=2,ai=3,wn=0,ln=1,Tt=2,Ai=0,is=1,bo=2,Zl=3,Kl=4,Va=5,zi=100,Rf=101,Cf=102,If=103,Pf=104,So=200,wo=201,Lf=202,Df=203,ga=204,xa=205,Uf=206,Nf=207,Ff=208,Of=209,Bf=210,zf=211,kf=212,Vf=213,Hf=214,Ha=0,Ga=1,Wa=2,Wn=3,cr=4,Xa=5,lr=6,qa=7,jl=0,Gf=1,Wf=2,Ei=0,Xf=1,qf=2,Yf=3,Ya=4,Zf=5,Kf=6,jf=7,Pl="attached",Jf="detached",Jl=300,ms=301,gs=302,Za=303,Ka=304,To=306,fn=1e3,Qn=1001,Zs=1002,kt=1003,ja=1004;var xs=1005;var Vt=1006,hr=1007;var Yn=1008;var Zn=1009,$l=1010,Ql=1011,ur=1012,Ja=1013,Wi=1014,Fn=1015,fr=1016,$a=1017,Qa=1018,dr=1020,eh=35902,th=35899,nh=1021,ih=1022,An=1023,Ks=1026,pr=1027,Xi=1028,ec=1029,Ao=1030,tc=1031;var nc=1033,Eo=33776,Ro=33777,Co=33778,Io=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,cc=37492,lc=37496,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,yc=37817,_c=37818,Mc=37819,bc=37820,Sc=37821,wc=36492,Tc=36494,Ac=36495,Ec=36283,Rc=36284,Cc=36285,Ic=36286;var ss=2300,rs=2301,ma=2302,Ll=2400,Dl=2401,Ul=2402,$f=2500;var sh=0,Po=1,mr=2,Qf=3200,ed=3201;var rh=0,td=1,Kn="",mt="srgb",Jt="srgb-linear",Gr="linear",yt="srgb",oh=0,ns=7680,Lo=7681,ah=7682;var vs=514;var Do=517;var Wr=519,nd=512,id=513,sd=514,ch=515,rd=516,od=517,ad=518,cd=519,va=35044,ys=35048;var lh="300 es",Gn=2e3,Xr=2001;var xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,zr=Math.PI/180,os=180/Math.PI;function Dn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function gm(i,e,t){return i!==e?(t-i)/(e-i):0}function kr(i,e,t){return(1-t)*i+t*e}function xm(i,e,t,n){return kr(i,e,1-Math.exp(-t*n))}function vm(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function bm(i,e){return i+Math.random()*(e-i)}function Sm(i){return i*(.5-Math.random())}function wm(i){i!==void 0&&(Ou=i);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tm(i){return i*zr}function Am(i){return i*os}function Em(i){return(i&i-1)===0&&i!==0}function Rm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Im(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot={DEG2RAD:zr,RAD2DEG:os,generateUUID:Dn,clamp:it,euclideanModulo:hh,mapLinear:mm,inverseLerp:gm,lerp:kr,damp:xm,pingpong:vm,smoothstep:ym,smootherstep:_m,randInt:Mm,randFloat:bm,randFloatSpread:Sm,seededRandom:wm,degToRad:Tm,radToDeg:Am,isPowerOfTwo:Em,ceilPowerOfTwo:Rm,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Im,normalize:vt,denormalize:Hn},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),S=Math.atan2(T,p*_);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let v=a*_;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new z,Bu=new Un,tt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],T=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+c*T,r[3]=o*g+a*y+c*S,r[6]=o*p+a*v+c*E,r[1]=l*x+h*_+u*T,r[4]=l*g+h*y+u*S,r[7]=l*p+h*v+u*E,r[2]=f*x+d*_+m*T,r[5]=f*g+d*y+m*S,r[8]=f*p+d*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new tt;function uh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=js("canvas");return i.style.display="block",i}var zu={};function Js(i){i in zu||(zu[i]=!0,console.warn(i))}function hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ku=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let i={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jt]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),i}var ct=Pm();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=js("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lm=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dm=0,sl=new z,Ft=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=Vt,o=Yn,a=An,c=Zn,l=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Dn(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Jl;Ft.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,T=(p+1)/2,S=(h+f)/4,E=(u+x)/4,D=(m+g)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=E/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=D/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=D/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ft(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Go.subVectors(this.max,Ir),Ds.subVectors(e.a,Ir),Us.subVectors(e.b,Ir),Ns.subVectors(e.c,Ir),Li.subVectors(Us,Ds),Di.subVectors(Ns,Us),$i.subVectors(Ds,Ns);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-$i.z,$i.y,Li.z,0,-Li.x,Di.z,0,-Di.x,$i.z,0,-$i.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-$i.y,$i.x,0];return!rl(t,Ds,Us,Ns,Go)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,Ds,Us,Ns,Go))?!1:(Wo.crossVectors(Li,Di),t=[Wo.x,Wo.y,Wo.z],rl(t,Ds,Us,Ns,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new z,new z,new z,new z,new z,new z,new z,new z],zn=new z,Ho=new Ct,Ds=new z,Us=new z,Ns=new z,Li=new z,Di=new z,$i=new z,Ir=new z,Go=new z,Wo=new z,Qi=new z;function rl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Um=new Ct,Pr=new z,ol=new z,dn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Um.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(ol)),this.expandByPoint(Pr.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new z,al=new z,Xo=new z,Ui=new z,cl=new z,qo=new z,ll=new z,ki=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(al);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xo),a=Ui.dot(this.direction),c=-Ui.dot(Xo),l=Ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(al).addScaledVector(Xo,f),d}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){cl.subVectors(t,e),qo.subVectors(n,e),ll.crossVectors(cl,qo);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);let c=a*this.direction.dot(qo.crossVectors(Ui,qo));if(c<0)return null;let l=a*this.direction.dot(cl.cross(Ui));if(l<0||c+l>o)return null;let h=-a*Ui.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Fm)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(n,bn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(n,bn)),Ni.normalize(),Yo.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=Yo.x,s[8]=bn.x,s[1]=Ni.y,s[5]=Yo.y,s[9]=bn.y,s[2]=Ni.z,s[6]=Yo.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],T=n[15],S=s[0],E=s[4],D=s[8],b=s[12],M=s[1],C=s[5],R=s[9],P=s[13],U=s[2],O=s[6],B=s[10],te=s[14],k=s[3],K=s[7],W=s[11],re=s[15];return r[0]=o*S+a*M+c*U+l*k,r[4]=o*E+a*C+c*O+l*K,r[8]=o*D+a*R+c*B+l*W,r[12]=o*b+a*P+c*te+l*re,r[1]=h*S+u*M+f*U+d*k,r[5]=h*E+u*C+f*O+d*K,r[9]=h*D+u*R+f*B+d*W,r[13]=h*b+u*P+f*te+d*re,r[2]=m*S+x*M+g*U+p*k,r[6]=m*E+x*C+g*O+p*K,r[10]=m*D+x*R+g*B+p*W,r[14]=m*b+x*P+g*te+p*re,r[3]=_*S+y*M+v*U+T*k,r[7]=_*E+y*C+v*O+T*K,r[11]=_*D+y*R+v*B+T*W,r[15]=_*b+y*P+v*te+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,T=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,S=t*_+n*y+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*E,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=y*E,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*E,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=v*E,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*E,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*E,e[12]=T*E,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*E,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,y=c*h,v=c*u,T=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*E,s[9]=(g-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Gn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Gn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new z,kn=new qe,Nm=new z(0,0,0),Fm=new z(1,1,1),Ni=new z,Yo=new z,bn=new z,Hu=new qe,Gu=new Un,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0,Wu=new z,Os=new Un,fi=new qe,Zo=new z,Lr=new z,Bm=new z,zm=new Un,Xu=new z(1,0,0),qu=new z(0,1,0),Yu=new z(0,0,1),Zu={type:"added"},km={type:"removed"},Bs={type:"childadded",child:null},hl={type:"childremoved",child:null},St=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Xn,n=new Un,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new tt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Lr,Zo,this.up):fi.lookAt(Zo,Lr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(fi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new z(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new z,di=new z,ul=new z,pi=new z,zs=new z,ks=new z,Ku=new z,fl=new z,dl=new z,pl=new z,ml=new ut,gl=new ut,xl=new ut,Bi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),di.subVectors(n,t),ul.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(di),c=Vn.dot(ul),l=di.dot(di),h=di.dot(ul),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(a,pi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ml,r.x),o.addScaledVector(gl,r.y),o.addScaledVector(xl,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),di.subVectors(e,t),Vn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,n),ks.subVectors(r,n),fl.subVectors(e,n);let c=zs.dot(fl),l=ks.dot(fl);if(c<=0&&l<=0)return t.copy(n);dl.subVectors(e,s);let h=zs.dot(dl),u=ks.dot(dl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(zs,o);pl.subVectors(e,r);let d=zs.dot(pl),m=ks.dot(pl);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ks,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Ku.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ku,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(zs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=hh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vl(o,r,e+1/3),this.g=vl(o,r,e),this.b=vl(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ct.workingToColorSpace(nn.copy(this),e),Math.round(it(nn.r*255,0,255))*65536+Math.round(it(nn.g*255,0,255))*256+Math.round(it(nn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=mt){ct.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Ko);let n=kr(Fi.h,Ko.h,t),s=kr(Fi.s,Ko.s,t),r=kr(Fi.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Be;Be.NAMES=ud;var Vm=0,pn=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=is,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=xa,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ga&&(n.blendSrc=this.blendSrc),this.blendDst!==xa&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new z,jo=new Te,Hm=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==va&&(e.usage=this.usage),e}};var Yr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=0,Pn=new qe,yl=new St,Vs=new z,Sn=new Ct,Dr=new Ct,qt=new z,wt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uh(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Sn.min,Dr.min),Sn.expandByPoint(qt),qt.addVectors(Sn.max,Dr.max),Sn.expandByPoint(qt)):(Sn.expandByPoint(Dr.min),Sn.expandByPoint(Dr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Vs.fromBufferAttribute(e,l),qt.add(Vs)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new z,c[D]=new z;let l=new z,h=new z,u=new z,f=new Te,d=new Te,m=new Te,x=new z,g=new z;function p(D,b,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[D].add(x),a[b].add(x),a[M].add(x),c[D].add(g),c[b].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,b=_.length;D<b;++D){let M=_[D],C=M.start,R=M.count;for(let P=C,U=C+R;P<U;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new z,v=new z,T=new z,S=new z;function E(D){T.fromBufferAttribute(s,D),S.copy(T);let b=a[D];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(S,b);let C=v.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,C)}for(let D=0,b=_.length;D<b;++D){let M=_[D],C=M.start,R=M.count;for(let P=C,U=C+R;P<U;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new qe,es=new ki,Jo=new dn,Ju=new z,$o=new z,Qo=new z,ea=new z,_l=new z,ta=new z,$u=new z,na=new z,Ve=class extends St{constructor(e=new wt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_l.fromBufferAttribute(u,e),o?ta.addScaledVector(_l,h):ta.addScaledVector(_l.sub(t),h))}t.add(ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Jo.containsPoint(es.origin)===!1&&(es.intersectSphere(Jo,Ju)===null||es.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(ju.copy(r).invert(),es.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let S=a.getX(v),E=a.getX(v+1),D=a.getX(v+2);s=ia(this,p,e,n,l,h,u,S,E,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=ia(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,T=y;v<T;v+=3){let S=v,E=v+1,D=v+2;s=ia(this,p,e,n,l,h,u,S,E,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=ia(this,o,e,n,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wm(i,e,t,n,s,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===wn,a),c===null)return null;na.copy(a),na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(na);return l<t.near||l>t.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,$o),i.getVertexPosition(c,Qo),i.getVertexPosition(l,ea);let h=Wm(i,e,t,n,$o,Qo,ea,$u);if(h){let u=new z;Bi.getBarycoord($u,$o,Qo,ea,u),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,c,l,u,new Te)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,c,l,u,new Te)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Bi.getNormal($o,Qo,ea,f.normal),h.face=f,h.barycoord=u}return h}var cn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(x,g,p,_,y,v,T,S,E,D,b){let M=v/E,C=T/D,R=v/2,P=T/2,U=S/2,O=E+1,B=D+1,te=0,k=0,K=new z;for(let W=0;W<B;W++){let re=W*C-P;for(let ve=0;ve<O;ve++){let be=ve*M-R;K[x]=be*_,K[g]=re*y,K[p]=U,l.push(K.x,K.y,K.z),K[x]=0,K[g]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(ve/E),u.push(1-W/D),te+=1}}for(let W=0;W<D;W++)for(let re=0;re<E;re++){let ve=f+re+O*W,be=f+re+O*(W+1),Ne=f+(re+1)+O*(W+1),Fe=f+(re+1)+O*W;c.push(ve,be,Fe),c.push(be,Ne,Fe),k+=6}a.addGroup(d,k,b),d+=k,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var fd={clone:_s,merge:rn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},as=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new z,Qu=new Te,ef=new Te,zt=class extends as{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Gs=1,ba=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Hs,Gs,e,t);s.layers=this.layers,this.add(s);let r=new zt(Hs,Gs,e,t);r.layers=this.layers,this.add(r);let o=new zt(Hs,Gs,e,t);o.layers=this.layers,this.add(o);let a=new zt(Hs,Gs,e,t);a.layers=this.layers,this.add(a);let c=new zt(Hs,Gs,e,t);c.layers=this.layers,this.add(c);let l=new zt(Hs,Gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kr=class extends Ft{constructor(e=[],t=ms,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sa=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ai});r.uniforms.tEquirect.value=t;let o=new Ve(s,r),a=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Vt),new ba(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=va,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new z,nr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var tf=new z,nf=new ut,sf=new ut,Km=new z,rf=new qe,sa=new z,Ml=new dn,of=new qe,bl=new ki,jr=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pl,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(s),e.ray.intersectsSphere(Ml)!==!1&&(of.copy(s).invert(),bl.copy(e.ray).applyMatrix4(of),!(this.boundingBox!==null&&bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nf.fromBufferAttribute(s.attributes.skinIndex,e),sf.fromBufferAttribute(s.attributes.skinWeight,e),tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sf.getComponent(r);if(o!==0){let a=nf.getComponent(r);rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Km.copy(tf).applyMatrix4(rf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ir=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},vi=class extends Ft{constructor(e=null,t=1,n=1,s,r,o,a,c,l=kt,h=kt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},af=new qe,jm=new qe,Jr=class i{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:jm;af.multiplyMatrices(a,t[r]),af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vi(t,e,e,An,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ir),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Vi=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new qe,cf=new qe,ra=[],lf=new Ct,Jm=new qe,Ur=new Ve,Nr=new dn,sn=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),lf.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Nr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),cf.multiplyMatrices(n,Ws),Ur.matrixWorld=cf,Ur.raycast(e,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,t.push(c)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(s*this.count),s,this.count,Xi,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new z,$m=new z,Qm=new tt,Ln=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross($m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qm.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new dn,eg=new Te(.5,.5),oa=new z,Nn=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-m,T-_).normalize(),s[1].setComponents(l+o,d+h,p+m,T+_).normalize(),s[2].setComponents(l+a,d+u,p+x,T+y).normalize(),s[3].setComponents(l-a,d-u,p-x,T-y).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,T-v).normalize(),t===Gn)s[5].setComponents(l+c,d+f,p+g,T+v).normalize();else if(t===Xr)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=eg.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sr=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wa=new z,Ta=new z,hf=new qe,Fr=new ki,aa=new dn,wl=new z,uf=new z,ls=class extends St{constructor(e=new wt,t=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wa.fromBufferAttribute(t,s-1),Ta.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,e.ray.intersectsSphere(aa)===!1)return;hf.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),y=ca(this,e,Fr,c,p,_,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ca(this,e,Fr,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=ca(this,e,Fr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ca(this,e,Fr,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(wa.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),t.distanceSqToSegment(wa,Ta,wl,uf)>n)return;wl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wl);if(!(l<e.near||l>e.far))return{distance:l,point:uf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ff=new z,df=new z,$r=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ff.fromBufferAttribute(t,s),df.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ff.distanceTo(df);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qr=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pf=new qe,Nl=new ki,la=new dn,ha=new z,eo=class extends St{constructor(e=new wt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;pf.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);ha.fromBufferAttribute(u,g),mf(ha,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)ha.fromBufferAttribute(u,m),mf(ha,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mf(i,e,t,n,s,r,o){let a=Nl.distanceSqToPoint(i);if(a<t){let c=new z;Nl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends Ft{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=kt,this.minFilter=kt,this.generateMipmaps=!1,this.needsUpdate=!0}};var qn=class extends Ft{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},no=class extends Ft{constructor(e,t,n=Wi,s,r,o,a=kt,c=kt,l,h=Ks,u=1){if(h!==Ks&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},io=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mn=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new Te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},so=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function _(){let v=new z,T=new z,S=0,E=(t-e)/n;for(let D=0;D<=r;D++){let b=[],M=D/r,C=M*(t-e)+e;for(let R=0;R<=s;R++){let P=R/s,U=P*c+a,O=Math.sin(U),B=Math.cos(U);T.x=C*O,T.y=-M*n+g,T.z=C*B,u.push(T.x,T.y,T.z),v.set(O,E,B).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-M),b.push(m++)}x.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let M=x[b][D],C=x[b+1][D],R=x[b+1][D+1],P=x[b][D+1];(e>0||b!==0)&&(h.push(M,C,P),S+=3),(t>0||b!==r-1)&&(h.push(C,R,P),S+=3)}l.addGroup(p,S,0),p+=S}function y(v){let T=m,S=new Te,E=new z,D=0,b=v===!0?e:t,M=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let R=0;R<=s;R++){let U=R/s*c+a,O=Math.cos(U),B=Math.sin(U);E.x=b*B,E.y=g*M,E.z=b*O,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=O*.5+.5,S.y=B*.5*M+.5,d.push(S.x,S.y),m++}for(let R=0;R<s;R++){let P=T+R,U=C+R;v===!0?h.push(U,U+1,P):h.push(U+1,U,P),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Te:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new qe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Tn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends or{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ua=new z,Tl=new dh,Al=new dh,El=new dh,Ea=class extends Tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Tl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Al.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),El.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Al.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),El.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Tl.calc(c),Al.calc(c),El.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function tg(i,e){let t=1-i;return t*t*e}function ng(i,e){return 2*(1-i)*i*e}function ig(i,e){return i*i*e}function Vr(i,e,t,n){return tg(i,e)+ng(i,t)+ig(i,n)}function sg(i,e){let t=1-i;return t*t*t*e}function rg(i,e){let t=1-i;return 3*t*t*i*e}function og(i,e){return 3*(1-i)*i*i*e}function ag(i,e){return i*i*i*e}function Hr(i,e,t,n,s){return sg(i,e)+rg(i,t)+og(i,n)+ag(i,s)}var ro=class extends Tn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Tn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(e,s.x,r.x,o.x,a.x),Hr(e,s.y,r.y,o.y,a.y),Hr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Tn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Tn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Tn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,s.x,r.x,o.x),Vr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yi=class extends Tn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(e,s.x,r.x,o.x),Vr(e,s.y,r.y,o.y),Vr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,c.x,l.x,h.x,u.x),gf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ea,CubicBezierCurve:ro,CubicBezierCurve3:Ra,EllipseCurve:or,LineCurve:oo,LineCurve3:Ca,QuadraticBezierCurve:ao,QuadraticBezierCurve3:yi,SplineCurve:co}),Ia=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this}},lo=class extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ao(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ro(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new or(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ti=class extends lo{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}};function cg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=dg(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ho(r,o,t,a,c,l,0),o}function dd(i,e,t,n,s){let r;if(s===wg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=xf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=xf(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(fo(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||Nt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?hg(i,n,s,r):lg(i)){e.push(c.i,i.i,l.i),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ug(hs(i),e),ho(i,e,t,n,s,r,2)):o===2&&fg(i,e,t,n,s,r):ho(hs(i),e,t,n,s,r,1);break}}}function lg(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Br(s,a,r,c,o,l,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Ol(d,m,e,t,n),_=Ol(x,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Br(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Br(a,h,c,u,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Br(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Br(a,h,c,u,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ug(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ar(n,s)&&md(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),fo(t),fo(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function fg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mg(o,a)){let c=gd(o,a);o=hs(o,o.next),c=hs(c,c.next),ho(o,e,t,n,s,r,0),ho(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_g(l))}s.sort(pg);for(let r=0;r<s.length;r++)t=mg(s[r],t);return t}function pg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function mg(i,e){let t=gg(i,e);if(!t)return e;let n=gd(t,i);return hs(n,n.next),hs(t,t.next)}function gg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&pd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&xg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function xg(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function vg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,yg(s)}function yg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ol(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Br(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&pd(i,e,t,n,s,r,o,a)}function Mg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bg(i,e)&&(uo(i,e)&&uo(e,i)&&Sg(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ar(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let s=da(Nt(i,e,t)),r=da(Nt(i,e,n)),o=da(Nt(t,n,i)),a=da(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&fa(i,t,e)||r===0&&fa(i,n,e)||o===0&&fa(t,i,n)||a===0&&fa(t,e,n))}function fa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function da(i){return i>0?1:i<0?-1:0}function bg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Sg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gd(i,e){let t=Bl(i.i,i.x,i.y),n=Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xf(i,e,t,n){let s=Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zl=class{static triangulate(e,t,n=2){return cg(e,t,n)}},Ys=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vf(e),yf(n,e);let o=e.length;t.forEach(vf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,yf(n,t[c]);let a=zl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function vf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var us=class i extends wt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new z,f=new Te,d=new z,m=new z,x=new z,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=t;_++){let y=n+_*h*s,v=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let E=c[3*S+0]*v,D=c[3*S+1],b=c[3*S+0]*T;l.push(E,D,b)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,T=v,S=v+e.length,E=v+e.length+1,D=v+1;r.push(T,S,D),r.push(E,D,S)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var gt=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),T=_+1+l*(p+1),S=_+1+l*p;d.push(y,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Hi=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new z,m=new Te;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,v=_+n+1,T=_+n+2,S=_+1;a.push(y,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_i=class i extends wt{constructor(e=new ti([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Ys.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Ys.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Ys.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],y=_[0]+u,v=_[1]+u,T=_[2]+u;n.push(y,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Tg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var fs=class i extends wt{constructor(e=new yi(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new Te,h=new z,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],T=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,D=Math.sin(E),b=-Math.cos(E);c.x=b*v.x+D*T.x,c.y=b*v.y+D*T.y,c.z=b*v.z+D*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),E=(s+1)*y+v,D=(s+1)*(y-1)+v;m.push(T,S,D),m.push(S,E,D)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qt=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _f(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function xd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dl:r=e,a=2*t-n;break;case Ul:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:o=e,c=2*n-t;break;case Ul:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+_*o[l+T]+y*o[c+T]+v*o[u+T];return r}},Ua=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Na=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ss:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ss;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ag(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=rs;var bi=class extends xn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ss;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="color";var ni=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ni.prototype.ValueTypeName="number";var Fa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}},ii=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=ss;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};si.prototype.ValueTypeName="vector";var mo=class{constructor(e="",t=-1,n=[],s=$f){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Cg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Eg(c);c=_f(c,1,h),l=_f(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];xd(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new ni(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(si,d+".position",f,"pos",s),n(ii,d+".quaternion",f,"rot",s),n(si,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return po;case"quaternion":return ii;case"bool":case"boolean":return bi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rg(i.type);if(i.times===void 0){let t=[],n=[];xd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Oa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vd=new Oa,ri=class{constructor(e){this.manager=e!==void 0?e:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},kl=class extends Error{constructor(e,t){super(e),this.response=t}},Gi=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let S=0,E=h.length;S<E;S++){let D=h[S];D.onProgress&&D.onProgress(T)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new kl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{ei.add(`file:${e}`,l);let h=mi[e];delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xs=new WeakMap,Ba=class extends ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Xs.get(o);u===void 0&&(u=[],Xs.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=js("img");function c(){h(),t&&t(this);let u=Xs.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Xs.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ei.remove(`image:${e}`);let f=Xs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var go=class extends ri{constructor(e){super(e)}load(e,t,n,s){let r=new Ft,o=new Ba(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ds=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ps=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rl=new qe,Mf=new z,bf=new z,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nn,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vl=class extends xo{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=os*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vo=class extends ds{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sf=new qe,Or=new z,Cl=new z,Hl=class extends xo{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),n.position.copy(Or),Cl.copy(n.position),Cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),Sf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf,n.coordinateSystem,n.reversedDepth)}},yo=class extends ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wi=class extends as{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gl=class extends xo{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oi=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Il=new WeakMap,_o=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Il.has(o)===!0)s&&s(Il.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Il.set(c,l),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var za=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ph="\\[\\]\\.:\\/",Ig=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Pg="[^"+ph.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",mh),Dg=/(WCOD+)?/.source.replace("WCOD",Pg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Fg=new RegExp("^"+Lg+Dg+Ug+Ng+"$"),Og=["material","materials","bones","map"],Wl=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Wl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D1=new Float32Array(1);var wf=new qe,Mo=class{constructor(e,t,n=0,s=1/0){this.ray=new ki(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wf),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],e,t,!0)}}function gh(i,e,t,n){let s=Bg(n);switch(t){case nh:return i*e;case Xi:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case Ao:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(i){switch(i){case Zn:case $l:return{byteLength:1,components:1};case ur:case Ql:case fr:return{byteLength:2,components:1};case $a:case Qa:return{byteLength:2,components:4};case Wi:case Ja:case Fn:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,J0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,dv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Vg,alphahash_pars_fragment:Hg,alphamap_fragment:Gg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Kg,batching_vertex:jg,begin_vertex:Jg,beginnormal_vertex:$g,bsdfs:Qg,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:c0,color_vertex:l0,common:h0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:g0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:_0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:D0,envmap_vertex:S0,fog_vertex:w0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:E0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:C0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:P0,lights_pars_begin:L0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:B0,lights_physical_pars_fragment:z0,lights_fragment_begin:k0,lights_fragment_maps:V0,lights_fragment_end:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:K0,map_particle_pars_fragment:j0,metalnessmap_fragment:J0,metalnessmap_pars_fragment:$0,morphinstance_vertex:Q0,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:sx,normal_fragment_maps:rx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:ux,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:yx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:bx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:Nx,uv_pars_fragment:Fx,uv_pars_vertex:Ox,uv_vertex:Bx,worldpos_vertex:zx,background_vert:kx,background_frag:Vx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Yx,distanceRGBA_vert:Zx,distanceRGBA_frag:Kx,equirect_vert:jx,equirect_frag:Jx,linedashed_vert:$x,linedashed_frag:Qx,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:fv,meshtoon_frag:dv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:xv,sprite_vert:vv,sprite_frag:yv},Le={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ci={basic:{uniforms:rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:rn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:rn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:rn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:rn([Le.points,Le.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:rn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:rn([Le.common,Le.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:rn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:rn([Le.sprite,Le.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:rn([Le.common,Le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:rn([Le.lights,Le.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ci.physical={uniforms:rn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Pc={r:0,b:0,g:0},Ms=new Xn,_v=new qe;function Mv(i,e,t,n,s,r,o){let a=new Be(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,T=m(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===To)?(h===void 0&&(h=new Ve(new cn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:_s(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ms)),h.material.toneMapped=ct.getTransfer(T.colorSpace)!==yt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ve(new gt(2,2),new Yt({name:"BackgroundMaterial",uniforms:_s(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(T.colorSpace)!==yt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Pc,fh(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:_}}function bv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,R,P,U){let O=!1,B=u(P,R,C);r!==B&&(r=B,l(r.object)),O=d(M,P,R,U),O&&m(M,P,R,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(M,C,R,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,R){let P=R.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let O=U[C.id];O===void 0&&(O={},U[C.id]=O);let B=O[P];return B===void 0&&(B=f(c()),O[P]=B),B}function f(M){let C=[],R=[],P=[];for(let U=0;U<t;U++)C[U]=0,R[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,C,R,P){let U=r.attributes,O=C.attributes,B=0,te=R.getAttributes();for(let k in te)if(te[k].location>=0){let W=U[k],re=O[k];if(re===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),W===void 0||W.attribute!==re||re&&W.data!==re.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function m(M,C,R,P){let U={},O=C.attributes,B=0,te=R.getAttributes();for(let k in te)if(te[k].location>=0){let W=O[k];W===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let re={};re.attribute=W,W&&W.data&&(re.data=W.data),U[k]=re,B++}r.attributes=U,r.attributesNum=B,r.index=P}function x(){let M=r.newAttributes;for(let C=0,R=M.length;C<R;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let R=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;R[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),U[M]!==C&&(i.vertexAttribDivisor(M,C),U[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let R=0,P=C.length;R<P;R++)C[R]!==M[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function y(M,C,R,P,U,O,B){B===!0?i.vertexAttribIPointer(M,C,R,U,O):i.vertexAttribPointer(M,C,R,P,U,O)}function v(M,C,R,P){x();let U=P.attributes,O=R.getAttributes(),B=C.defaultAttributeValues;for(let te in O){let k=O[te];if(k.location>=0){let K=U[te];if(K===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){let W=K.normalized,re=K.itemSize,ve=e.get(K);if(ve===void 0)continue;let be=ve.buffer,Ne=ve.type,Fe=ve.bytesPerElement,he=Ne===i.INT||Ne===i.UNSIGNED_INT||K.gpuType===Ja;if(K.isInterleavedBufferAttribute){let de=K.data,Se=de.stride,Re=K.offset;if(de.isInstancedInterleavedBuffer){for(let Ie=0;Ie<k.locationSize;Ie++)p(k.location+Ie,de.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ie=0;Ie<k.locationSize;Ie++)g(k.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Ie=0;Ie<k.locationSize;Ie++)y(k.location+Ie,re/k.locationSize,Ne,W,Se*Fe,(Re+re/k.locationSize*Ie)*Fe,he)}else{if(K.isInstancedBufferAttribute){for(let de=0;de<k.locationSize;de++)p(k.location+de,K.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<k.locationSize;de++)g(k.location+de);i.bindBuffer(i.ARRAY_BUFFER,be);for(let de=0;de<k.locationSize;de++)y(k.location+de,re/k.locationSize,Ne,W,re*Fe,re/k.locationSize*de*Fe,he)}}else if(B!==void 0){let W=B[te];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(k.location,W);break;case 3:i.vertexAttrib3fv(k.location,W);break;case 4:i.vertexAttrib4fv(k.location,W);break;default:i.vertexAttrib1fv(k.location,W)}}}}_()}function T(){D();for(let M in n){let C=n[M];for(let R in C){let P=C[R];for(let U in P)h(P[U].object),delete P[U];delete C[R]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let R in C){let P=C[R];for(let U in P)h(P[U].object),delete P[U];delete C[R]}delete n[M.id]}function E(M){for(let C in n){let R=n[C];if(R[M.id]===void 0)continue;let P=R[M.id];for(let U in P)h(P[U].object),delete P[U];delete R[M.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Sv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==An&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let D=E===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Fn&&!D)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function Tv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ln,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,v=p.clippingState||null;c.value=v,v=h(m,f,y,d);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Av(i){let e=new WeakMap;function t(o,a){return a===Za?o.mapping=ms:a===Ka&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ka)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xr=4,yd=[.125,.215,.35,.446,.526,.582],ws=20,xh=new wi,_d=new Be,vh=null,yh=0,_h=0,Mh=!1,Ss=(1+Math.sqrt(5))/2,gr=1/Ss,Md=[new z(-Ss,gr,0),new z(Ss,gr,0),new z(-gr,0,Ss),new z(gr,0,Ss),new z(0,Ss,-gr),new z(0,Ss,gr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ev=new z,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ev}=r;vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,yh,_h),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:fr,format:An,colorSpace:Jt,depthBuffer:!1},s=bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(r)),this._blurMaterial=Cv(r,e,t)}return s}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,n,s,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_d),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new je({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ve(new cn,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(_d),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Lc(s,v*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Lc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ws-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],_=0;for(let E=0;E<ws;++E){let D=E/x,b=Math.exp(-D*D/2);p.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let v=this._sizeLods[s],T=3*v*(s>y-xr?s-y+xr:0),S=4*(this._cubeSize-v);Lc(t,T,S,3*v,2*v),c.setRenderTarget(t),c.render(u,xh)}};function Rv(i){let e=[],t=[],n=[],s=i,r=i-xr+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xr?c=yd[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,D=S>2?0:-1,b=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];_.set(b,x*m*S),y.set(f,g*m*S);let M=[S,S,S,S,S,S];v.set(M,p*m*S)}let T=new wt;T.setAttribute("position",new Ot(_,x)),T.setAttribute("uv",new Ot(y,g)),T.setAttribute("faceIndex",new Ot(v,p)),e.push(T),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bd(i,e,t){let n=new $t(i,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cv(i,e,t){let n=new Float32Array(ws),s=new z(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Sd(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function wd(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Iv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Za||c===Ka,h=c===ms||c===gs;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Uc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Uc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Pv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let T=_[y+0],S=_[y+1],E=_[y+2];f.push(T,S,S,E,E,T)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let T=y+0,S=y+1,E=y+2;f.push(T,S,S,E,E,T)}}else return;let g=new(uh(f)?Zr:Yr)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Nv(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*u),E=new qr(S,v,T,u);E.type=Fn,E.needsUpdate=!0;let D=y*4;for(let M=0;M<u;M++){let C=g[M],R=p[M],P=_[M],U=v*T*4*M;for(let O=0;O<C.count;O++){let B=O*D;d===!0&&(s.fromBufferAttribute(C,O),S[U+B+0]=s.x,S[U+B+1]=s.y,S[U+B+2]=s.z,S[U+B+3]=0),m===!0&&(s.fromBufferAttribute(R,O),S[U+B+4]=s.x,S[U+B+5]=s.y,S[U+B+6]=s.z,S[U+B+7]=0),x===!0&&(s.fromBufferAttribute(P,O),S[U+B+8]=s.x,S[U+B+9]=s.y,S[U+B+10]=s.z,S[U+B+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Te(v,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Gd=new Ft,Td=new no(1,1),Wd=new qr,Xd=new Ma,qd=new Kr,Ad=[],Ed=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),Gt(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Gt(t,n)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),Gt(t,n)}}function Wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=ch,r=Td):r=Gd,t.setTexture2D(e||r,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qd,s)}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function ny(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return kv;case 35674:return Vv;case 35675:return Hv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Kv;case 36295:return jv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ty}}function iy(i,e){i.uniform1fv(this.addr,e)}function sy(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function ry(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function oy(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function ay(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cy(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ly(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hy(i,e){i.uniform1iv(this.addr,e)}function uy(i,e){i.uniform2iv(this.addr,e)}function fy(i,e){i.uniform3iv(this.addr,e)}function dy(i,e){i.uniform4iv(this.addr,e)}function py(i,e){i.uniform1uiv(this.addr,e)}function my(i,e){i.uniform2uiv(this.addr,e)}function gy(i,e){i.uniform3uiv(this.addr,e)}function xy(i,e){i.uniform4uiv(this.addr,e)}function vy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gd,r[o])}function yy(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function _y(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function My(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function by(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return vy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return My}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ny(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=by(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function Sy(i,e,t){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Pd(t,l===void 0?new Sh(a,i,e):new wh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Th(a),Pd(t,u)),t=u}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Sy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wy=37297,Ty=0;function Ay(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Dd=new tt;function Ey(i){ct._getMatrix(Dd,ct.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ud(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ay(i.getShaderSource(e),a)}else return r}function Ry(i,e){let t=Ey(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cy(i,e){let t;switch(e){case Xf:t="Linear";break;case qf:t="Reinhard";break;case Yf:t="Cineon";break;case Ya:t="ACESFilmic";break;case Kf:t="AgX";break;case jf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new z;function Iy(){ct.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Ly(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Uo(i){return i!==""}function Nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Uy,Fy)}var Ny=new Map;function Fy(i,e){let t=Je[e];if(t===void 0){let n=Ny.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(Oy,By)}function By(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ka?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function ky(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Hy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case Gf:e="ENVMAP_BLENDING_MIX";break;case Wf:e="ENVMAP_BLENDING_ADD";break}return e}function Gy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Wy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=zy(t),l=ky(t),h=Vy(t),u=Hy(t),f=Gy(t),d=Py(t),m=Ly(r),x=s.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Iy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Ah(o),o=Nd(o,t),o=Fd(o,t),a=Ah(a),a=Nd(a,t),a=Fd(a,t),o=Od(o),a=Od(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,T=Ld(s,s.VERTEX_SHADER,y),S=Ld(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(S)||"",O=R.trim(),B=P.trim(),te=U.trim(),k=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let W=Ud(s,T,"vertex"),re=Ud(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+W+`
`+re)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||te==="")&&(K=!1);K&&(C.diagnostics={runnable:k,programLog:O,vertexShader:{log:B,prefix:g},fragmentShader:{log:te,prefix:p}})}s.deleteShader(T),s.deleteShader(S),D=new vr(s,x),b=Dy(s,x)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,wy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ty++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var Xy=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Xy++,this.code=e,this.usedTimes=0}};function qy(i,e,t,n,s,r,o){let a=new Qs,c=new Eh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,R,P){let U=R.fog,O=P.geometry,B=b.isMeshStandardMaterial?R.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),k=te&&te.mapping===To?te.image.height:null,K=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,re=W!==void 0?W.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let be,Ne,Fe,he;if(K){let Oe=ci[K];be=Oe.vertexShader,Ne=Oe.fragmentShader}else be=b.vertexShader,Ne=b.fragmentShader,c.update(b),Fe=c.getVertexShaderID(b),he=c.getFragmentShaderID(b);let de=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,Ie=P.isBatchedMesh===!0,ze=!!b.map,$e=!!b.matcap,V=!!te,Ze=!!b.aoMap,ce=!!b.lightMap,me=!!b.bumpMap,ge=!!b.normalMap,we=!!b.displacementMap,ye=!!b.emissiveMap,Ae=!!b.metalnessMap,Ke=!!b.roughnessMap,We=b.anisotropy>0,L=b.clearcoat>0,w=b.dispersion>0,Z=b.iridescence>0,le=b.sheen>0,pe=b.transmission>0,ae=We&&!!b.anisotropyMap,Ce=L&&!!b.clearcoatMap,F=L&&!!b.clearcoatNormalMap,H=L&&!!b.clearcoatRoughnessMap,q=Z&&!!b.iridescenceMap,X=Z&&!!b.iridescenceThicknessMap,G=le&&!!b.sheenColorMap,se=le&&!!b.sheenRoughnessMap,N=!!b.specularMap,Y=!!b.specularColorMap,j=!!b.specularIntensityMap,I=pe&&!!b.transmissionMap,J=pe&&!!b.thicknessMap,oe=!!b.gradientMap,ne=!!b.alphaMap,ie=b.alphaTest>0,ee=!!b.alphaHash,xe=!!b.extensions,Me=Ei;b.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Me=i.toneMapping);let De={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:be,fragmentShader:Ne,defines:b.defines,customVertexShaderID:Fe,customFragmentShaderID:he,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Jt,alphaToCoverage:!!b.alphaToCoverage,map:ze,matcap:$e,envMap:V,envMapMode:V&&te.mapping,envMapCubeUVHeight:k,aoMap:Ze,lightMap:ce,bumpMap:me,normalMap:ge,displacementMap:f&&we,emissiveMap:ye,normalMapObjectSpace:ge&&b.normalMapType===td,normalMapTangentSpace:ge&&b.normalMapType===rh,metalnessMap:Ae,roughnessMap:Ke,anisotropy:We,anisotropyMap:ae,clearcoat:L,clearcoatMap:Ce,clearcoatNormalMap:F,clearcoatRoughnessMap:H,dispersion:w,iridescence:Z,iridescenceMap:q,iridescenceThicknessMap:X,sheen:le,sheenColorMap:G,sheenRoughnessMap:se,specularMap:N,specularColorMap:Y,specularIntensityMap:j,transmission:pe,transmissionMap:I,thicknessMap:J,gradientMap:oe,opaque:b.transparent===!1&&b.blending===is&&b.alphaToCoverage===!1,alphaMap:ne,alphaTest:ie,alphaHash:ee,combine:b.combine,mapUv:ze&&x(b.map.channel),aoMapUv:Ze&&x(b.aoMap.channel),lightMapUv:ce&&x(b.lightMap.channel),bumpMapUv:me&&x(b.bumpMap.channel),normalMapUv:ge&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:ye&&x(b.emissiveMap.channel),metalnessMapUv:Ae&&x(b.metalnessMap.channel),roughnessMapUv:Ke&&x(b.roughnessMap.channel),anisotropyMapUv:ae&&x(b.anisotropyMap.channel),clearcoatMapUv:Ce&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:F&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:G&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&x(b.sheenRoughnessMap.channel),specularMapUv:N&&x(b.specularMap.channel),specularColorMapUv:Y&&x(b.specularColorMap.channel),specularIntensityMapUv:j&&x(b.specularIntensityMap.channel),transmissionMapUv:I&&x(b.transmissionMap.channel),thicknessMapUv:J&&x(b.thicknessMap.channel),alphaMapUv:ne&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||We),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(ze||ne),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tt,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&b.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=m[b.type],C;if(M){let R=ci[M];C=fd.clone(R.uniforms)}else C=b.uniforms;return C}function T(b,M){let C;for(let R=0,P=h.length;R<P;R++){let U=h[R];if(U.cacheKey===M){C=U,++C.usedTimes;break}}return C===void 0&&(C=new Wy(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:D}}function Yy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Zy),n.length>1&&n.sort(f||zd),s.length>1&&s.sort(f||zd)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Be};break;case"SpotLight":t={position:new z,direction:new z,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e_(i){let e=new jy,t=Jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new qe,o=new qe;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,T=0,S=0,E=0;l.sort(Qy);for(let b=0,M=l.length;b<M;b++){let C=l[b],R=C.color,P=C.intensity,U=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*P,u+=R.g*P,f+=R.b*P;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],P);E++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,k=t.get(C);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,_++}n.directional[d]=B,d++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(R).multiplyScalar(P),B.distance=U,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let te=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,te.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=te.matrix,C.castShadow){let k=t.get(C);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=O,v++}x++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(R).multiplyScalar(P),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=B,g++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let te=C.shadow,k=t.get(C);k.shadowIntensity=te.intensity,k.shadowBias=te.bias,k.shadowNormalBias=te.normalBias,k.shadowRadius=te.radius,k.shadowMapSize=te.mapSize,k.shadowCameraNear=te.camera.near,k.shadowCameraFar=te.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=B,m++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(P),B.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=E,n.version=$y++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Vd(i){let e=new e_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function t_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vd(i),e.set(s,[a])):r>=o.length?(a=new Vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(i,e,t){let n=new Nn,s=new Te,r=new Te,o=new ut,a=new Pa({depthPacking:ed}),c=new La,l={},h=t.maxTextureSize,u={[wn]:ln,[ln]:wn,[Tt]:Tt},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new wt;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(S,E,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ai),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=p!==ai&&this.type===ai,U=p===ai&&this.type!==ai;for(let O=0,B=S.length;O<B;O++){let te=S[O],k=te.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y)),k.map===null||P===!0||U===!0){let re=this.type!==ai?{minFilter:kt,magFilter:kt}:{};k.map!==null&&k.map.dispose(),k.map=new $t(s.x,s.y,re),k.map.texture.name=te.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let W=k.getViewportCount();for(let re=0;re<W;re++){let ve=k.getViewport(re);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),R.viewport(o),k.updateMatrices(te,re),n=k.getFrustum(),v(E,D,k.camera,te,this.type)}k.isPointLightShadow!==!0&&this.type===ai&&_(k,D),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,C)};function _(S,E){let D=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $t(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,D,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,D,d,x,null)}function y(S,E,D,b){let M=null,C=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=D.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=M.uuid,P=E.uuid,U=l[R];U===void 0&&(U={},l[R]=U);let O=U[P];O===void 0&&(O=M.clone(),U[P]=O,E.addEventListener("dispose",T)),M=O}if(M.visible=E.visible,M.wireframe=E.wireframe,b===ai?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=D}return M}function v(S,E,D,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let P=e.update(S),U=S.material;if(Array.isArray(U)){let O=P.groups;for(let B=0,te=O.length;B<te;B++){let k=O[B],K=U[k.materialIndex];if(K&&K.visible){let W=y(S,K,b,M);S.onBeforeShadow(i,S,E,D,P,W,k),i.renderBufferDirect(D,null,P,W,S,k),S.onAfterShadow(i,S,E,D,P,W,k)}}}else if(U.visible){let O=y(S,U,b,M);S.onBeforeShadow(i,S,E,D,P,O,null),i.renderBufferDirect(D,null,P,O,S,null),S.onAfterShadow(i,S,E,D,P,O,null)}}let R=S.children;for(let P=0,U=R.length;P<U;P++)v(R[P],E,D,b,M)}function T(S){S.target.removeEventListener("dispose",T);for(let D in l){let b=l[D],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var r_={[Ha]:Ga,[Wa]:lr,[cr]:qa,[Wn]:Xa,[Ga]:Ha,[lr]:Wa,[qa]:cr,[Xa]:Wn};function o_(i,e){function t(){let I=!1,J=new ut,oe=null,ne=new ut(0,0,0,0);return{setMask:function(ie){oe!==ie&&!I&&(i.colorMask(ie,ie,ie,ie),oe=ie)},setLocked:function(ie){I=ie},setClear:function(ie,ee,xe,Me,De){De===!0&&(ie*=Me,ee*=Me,xe*=Me),J.set(ie,ee,xe,Me),ne.equals(J)===!1&&(i.clearColor(ie,ee,xe,Me),ne.copy(J))},reset:function(){I=!1,oe=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,oe=null,ne=null,ie=null;return{setReversed:function(ee){if(J!==ee){let xe=e.get("EXT_clip_control");ee?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),J=ee;let Me=ie;ie=null,this.setClear(Me)}},getReversed:function(){return J},setTest:function(ee){ee?de(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ee){oe!==ee&&!I&&(i.depthMask(ee),oe=ee)},setFunc:function(ee){if(J&&(ee=r_[ee]),ne!==ee){switch(ee){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Wn:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case lr:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ee}},setLocked:function(ee){I=ee},setClear:function(ee){ie!==ee&&(J&&(ee=1-ee),i.clearDepth(ee),ie=ee)},reset:function(){I=!1,oe=null,ne=null,ie=null,J=!1}}}function s(){let I=!1,J=null,oe=null,ne=null,ie=null,ee=null,xe=null,Me=null,De=null;return{setTest:function(Oe){I||(Oe?de(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Oe){J!==Oe&&!I&&(i.stencilMask(Oe),J=Oe)},setFunc:function(Oe,Qe,nt){(oe!==Oe||ne!==Qe||ie!==nt)&&(i.stencilFunc(Oe,Qe,nt),oe=Oe,ne=Qe,ie=nt)},setOp:function(Oe,Qe,nt){(ee!==Oe||xe!==Qe||Me!==nt)&&(i.stencilOp(Oe,Qe,nt),ee=Oe,xe=Qe,Me=nt)},setLocked:function(Oe){I=Oe},setClear:function(Oe){De!==Oe&&(i.clearStencil(Oe),De=Oe)},reset:function(){I=!1,J=null,oe=null,ne=null,ie=null,ee=null,xe=null,Me=null,De=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,T=null,S=null,E=new Be(0,0,0),D=0,b=!1,M=null,C=null,R=null,P=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,te=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=te>=1):k.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=te>=2);let K=null,W={},re=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),be=new ut().fromArray(re),Ne=new ut().fromArray(ve);function Fe(I,J,oe,ne){let ie=new Uint8Array(4),ee=i.createTexture();i.bindTexture(I,ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<oe;xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(J+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ee}let he={};he[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Wn),me(!1),ge(ql),de(i.CULL_FACE),Ze(Ai);function de(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Se(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Re(I,J){return u[I]!==J?(i.bindFramebuffer(I,J),u[I]=J,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ie(I,J){let oe=d,ne=!1;if(I){oe=f.get(J),oe===void 0&&(oe=[],f.set(J,oe));let ie=I.textures;if(oe.length!==ie.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,xe=ie.length;ee<xe;ee++)oe[ee]=i.COLOR_ATTACHMENT0+ee;oe.length=ie.length,ne=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ne=!0);ne&&i.drawBuffers(oe)}function ze(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let $e={[zi]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};$e[If]=i.MIN,$e[Pf]=i.MAX;let V={[So]:i.ZERO,[wo]:i.ONE,[Lf]:i.SRC_COLOR,[ga]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[xa]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Vf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(I,J,oe,ne,ie,ee,xe,Me,De,Oe){if(I===Ai){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),I!==Va){if(I!==g||Oe!==b){if((p!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,v=zi),Oe)switch(I){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}_=null,y=null,T=null,S=null,E.set(0,0,0),D=0,g=I,b=Oe}return}ie=ie||J,ee=ee||oe,xe=xe||ne,(J!==p||ie!==v)&&(i.blendEquationSeparate($e[J],$e[ie]),p=J,v=ie),(oe!==_||ne!==y||ee!==T||xe!==S)&&(i.blendFuncSeparate(V[oe],V[ne],V[ee],V[xe]),_=oe,y=ne,T=ee,S=xe),(Me.equals(E)===!1||De!==D)&&(i.blendColor(Me.r,Me.g,Me.b,De),E.copy(Me),D=De),g=I,b=!1}function ce(I,J){I.side===Tt?Se(i.CULL_FACE):de(i.CULL_FACE);let oe=I.side===ln;J&&(oe=!oe),me(oe),I.blending===is&&I.transparent===!1?Ze(Ai):Ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ne=I.stencilWrite;a.setTest(ne),ne&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ye(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function ge(I){I!==Af?(de(i.CULL_FACE),I!==C&&(I===ql?i.cullFace(i.BACK):I===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),C=I}function we(I){I!==R&&(B&&i.lineWidth(I),R=I)}function ye(I,J,oe){I?(de(i.POLYGON_OFFSET_FILL),(P!==J||U!==oe)&&(i.polygonOffset(J,oe),P=J,U=oe)):Se(i.POLYGON_OFFSET_FILL)}function Ae(I){I?de(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Ke(I){I===void 0&&(I=i.TEXTURE0+O-1),K!==I&&(i.activeTexture(I),K=I)}function We(I,J,oe){oe===void 0&&(K===null?oe=i.TEXTURE0+O-1:oe=K);let ne=W[oe];ne===void 0&&(ne={type:void 0,texture:void 0},W[oe]=ne),(ne.type!==I||ne.texture!==J)&&(K!==oe&&(i.activeTexture(oe),K=oe),i.bindTexture(I,J||he[I]),ne.type=I,ne.texture=J)}function L(){let I=W[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function le(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pe(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(I){be.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),be.copy(I))}function se(I){Ne.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Ne.copy(I))}function N(I,J){let oe=l.get(J);oe===void 0&&(oe=new WeakMap,l.set(J,oe));let ne=oe.get(I);ne===void 0&&(ne=i.getUniformBlockIndex(J,I.name),oe.set(I,ne))}function Y(I,J){let ne=l.get(J).get(I);c.get(J)!==ne&&(i.uniformBlockBinding(J,ne,I.__bindingPointIndex),c.set(J,ne))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,W={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,T=null,S=null,E=new Be(0,0,0),D=0,b=!1,M=null,C=null,R=null,P=null,U=null,be.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:Se,bindFramebuffer:Re,drawBuffers:Ie,useProgram:ze,setBlending:Ze,setMaterial:ce,setFlipSided:me,setCullFace:ge,setLineWidth:we,setPolygonOffset:ye,setScissorTest:Ae,activeTexture:Ke,bindTexture:We,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:q,texImage3D:X,updateUBOMapping:N,uniformBlockBinding:Y,texStorage2D:F,texStorage3D:H,texSubImage2D:le,texSubImage3D:pe,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ce,scissor:G,viewport:se,reset:j}}function a_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return d?new OffscreenCanvas(L,w):js("canvas")}function x(L,w,Z){let le=1,pe=We(L);if((pe.width>Z||pe.height>Z)&&(le=Z/Math.max(pe.width,pe.height)),le<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ae=Math.floor(le*pe.width),Ce=Math.floor(le*pe.height);u===void 0&&(u=m(ae,Ce));let F=w?m(ae,Ce):u;return F.width=ae,F.height=Ce,F.getContext("2d").drawImage(L,0,0,ae,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+Ce+")."),F}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,w,Z,le,pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=w;if(w===i.RED&&(Z===i.FLOAT&&(ae=i.R32F),Z===i.HALF_FLOAT&&(ae=i.R16F),Z===i.UNSIGNED_BYTE&&(ae=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.R8UI),Z===i.UNSIGNED_SHORT&&(ae=i.R16UI),Z===i.UNSIGNED_INT&&(ae=i.R32UI),Z===i.BYTE&&(ae=i.R8I),Z===i.SHORT&&(ae=i.R16I),Z===i.INT&&(ae=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ae=i.RG32F),Z===i.HALF_FLOAT&&(ae=i.RG16F),Z===i.UNSIGNED_BYTE&&(ae=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Z===i.UNSIGNED_INT&&(ae=i.RG32UI),Z===i.BYTE&&(ae=i.RG8I),Z===i.SHORT&&(ae=i.RG16I),Z===i.INT&&(ae=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Z===i.UNSIGNED_INT&&(ae=i.RGB32UI),Z===i.BYTE&&(ae=i.RGB8I),Z===i.SHORT&&(ae=i.RGB16I),Z===i.INT&&(ae=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Z===i.BYTE&&(ae=i.RGBA8I),Z===i.SHORT&&(ae=i.RGBA16I),Z===i.INT&&(ae=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),w===i.RGBA){let Ce=pe?Gr:ct.getTransfer(le);Z===i.FLOAT&&(ae=i.RGBA32F),Z===i.HALF_FLOAT&&(ae=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ae=Ce===yt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(L,w){let Z;return L?w===null||w===Wi||w===dr?Z=i.DEPTH24_STENCIL8:w===Fn?Z=i.DEPTH32F_STENCIL8:w===ur&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wi||w===dr?Z=i.DEPTH_COMPONENT24:w===Fn?Z=i.DEPTH_COMPONENT32F:w===ur&&(Z=i.DEPTH_COMPONENT16),Z}function T(L,w){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==kt&&L.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){let w=L.target;w.removeEventListener("dispose",S),D(w),w.isVideoTexture&&h.delete(w)}function E(L){let w=L.target;w.removeEventListener("dispose",E),M(w)}function D(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Z=L.source,le=f.get(Z);if(le){let pe=le[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&b(L),Object.keys(le).length===0&&f.delete(Z)}n.remove(L)}function b(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let Z=L.source,le=f.get(Z);delete le[w.__cacheKey],o.memory.textures--}function M(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let pe=0;pe<w.__webglFramebuffer[le].length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[le][pe]);else i.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)i.deleteFramebuffer(w.__webglFramebuffer[le]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=L.textures;for(let le=0,pe=Z.length;le<pe;le++){let ae=n.get(Z[le]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Z[le])}n.remove(L)}let C=0;function R(){C=0}function P(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function U(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function O(L,w){let Z=n.get(L);if(L.isVideoTexture&&Ae(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let le=L.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(Z,L,w);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function B(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){he(Z,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function te(L,w){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){he(Z,L,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function k(L,w){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){de(Z,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let K={[fn]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Zs]:i.MIRRORED_REPEAT},W={[kt]:i.NEAREST,[ja]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[hr]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},re={[nd]:i.NEVER,[cd]:i.ALWAYS,[id]:i.LESS,[ch]:i.LEQUAL,[sd]:i.EQUAL,[ad]:i.GEQUAL,[rd]:i.GREATER,[od]:i.NOTEQUAL};function ve(L,w){if(w.type===Fn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vt||w.magFilter===hr||w.magFilter===xs||w.magFilter===Yn||w.minFilter===Vt||w.minFilter===hr||w.minFilter===xs||w.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,W[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,W[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==xs&&w.minFilter!==Yn||w.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function be(L,w){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));let le=w.source,pe=f.get(le);pe===void 0&&(pe={},f.set(le,pe));let ae=U(w);if(ae!==L.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pe[ae].usedTimes++;let Ce=pe[L.__cacheKey];Ce!==void 0&&(pe[L.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(w)),L.__cacheKey=ae,L.__webglTexture=pe[ae].texture}return Z}function Ne(L,w,Z){return Math.floor(Math.floor(L/Z)/w)}function Fe(L,w,Z,le){let ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,le,w.data);else{ae.sort((X,G)=>X.start-G.start);let Ce=0;for(let X=1;X<ae.length;X++){let G=ae[Ce],se=ae[X],N=G.start+G.count,Y=Ne(se.start,w.width,4),j=Ne(G.start,w.width,4);se.start<=N+1&&Y===j&&Ne(se.start+se.count-1,w.width,4)===Y?G.count=Math.max(G.count,se.start+se.count-G.start):(++Ce,ae[Ce]=se)}ae.length=Ce+1;let F=i.getParameter(i.UNPACK_ROW_LENGTH),H=i.getParameter(i.UNPACK_SKIP_PIXELS),q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let X=0,G=ae.length;X<G;X++){let se=ae[X],N=Math.floor(se.start/4),Y=Math.ceil(se.count/4),j=N%w.width,I=Math.floor(N/w.width),J=Y,oe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,j,I,J,oe,Z,le,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,F),i.pixelStorei(i.UNPACK_SKIP_PIXELS,H),i.pixelStorei(i.UNPACK_SKIP_ROWS,q)}}function he(L,w,Z){let le=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=i.TEXTURE_3D);let pe=be(L,w),ae=w.source;t.bindTexture(le,L.__webglTexture,i.TEXTURE0+Z);let Ce=n.get(ae);if(ae.version!==Ce.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z);let F=ct.getPrimaries(ct.workingColorSpace),H=w.colorSpace===Kn?null:ct.getPrimaries(w.colorSpace),q=w.colorSpace===Kn||F===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let X=x(w.image,!1,s.maxTextureSize);X=Ke(w,X);let G=r.convert(w.format,w.colorSpace),se=r.convert(w.type),N=y(w.internalFormat,G,se,w.colorSpace,w.isVideoTexture);ve(le,w);let Y,j=w.mipmaps,I=w.isVideoTexture!==!0,J=Ce.__version===void 0||pe===!0,oe=ae.dataReady,ne=T(w,X);if(w.isDepthTexture)N=v(w.format===pr,w.type),J&&(I?t.texStorage2D(i.TEXTURE_2D,1,N,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,N,X.width,X.height,0,G,se,null));else if(w.isDataTexture)if(j.length>0){I&&J&&t.texStorage2D(i.TEXTURE_2D,ne,N,j[0].width,j[0].height);for(let ie=0,ee=j.length;ie<ee;ie++)Y=j[ie],I?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,G,se,Y.data):t.texImage2D(i.TEXTURE_2D,ie,N,Y.width,Y.height,0,G,se,Y.data);w.generateMipmaps=!1}else I?(J&&t.texStorage2D(i.TEXTURE_2D,ne,N,X.width,X.height),oe&&Fe(w,X,G,se)):t.texImage2D(i.TEXTURE_2D,0,N,X.width,X.height,0,G,se,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){I&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,N,j[0].width,j[0].height,X.depth);for(let ie=0,ee=j.length;ie<ee;ie++)if(Y=j[ie],w.format!==An)if(G!==null)if(I){if(oe)if(w.layerUpdates.size>0){let xe=gh(Y.width,Y.height,w.format,w.type);for(let Me of w.layerUpdates){let De=Y.data.subarray(Me*xe/Y.data.BYTES_PER_ELEMENT,(Me+1)*xe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Me,Y.width,Y.height,1,G,De)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,X.depth,G,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,N,Y.width,Y.height,X.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,X.depth,G,se,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,N,Y.width,Y.height,X.depth,0,G,se,Y.data)}else{I&&J&&t.texStorage2D(i.TEXTURE_2D,ne,N,j[0].width,j[0].height);for(let ie=0,ee=j.length;ie<ee;ie++)Y=j[ie],w.format!==An?G!==null?I?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,G,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,N,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,G,se,Y.data):t.texImage2D(i.TEXTURE_2D,ie,N,Y.width,Y.height,0,G,se,Y.data)}else if(w.isDataArrayTexture)if(I){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,N,X.width,X.height,X.depth),oe)if(w.layerUpdates.size>0){let ie=gh(X.width,X.height,w.format,w.type);for(let ee of w.layerUpdates){let xe=X.data.subarray(ee*ie/X.data.BYTES_PER_ELEMENT,(ee+1)*ie/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,X.width,X.height,1,G,se,xe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,G,se,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,X.width,X.height,X.depth,0,G,se,X.data);else if(w.isData3DTexture)I?(J&&t.texStorage3D(i.TEXTURE_3D,ne,N,X.width,X.height,X.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,G,se,X.data)):t.texImage3D(i.TEXTURE_3D,0,N,X.width,X.height,X.depth,0,G,se,X.data);else if(w.isFramebufferTexture){if(J)if(I)t.texStorage2D(i.TEXTURE_2D,ne,N,X.width,X.height);else{let ie=X.width,ee=X.height;for(let xe=0;xe<ne;xe++)t.texImage2D(i.TEXTURE_2D,xe,N,ie,ee,0,G,se,null),ie>>=1,ee>>=1}}else if(j.length>0){if(I&&J){let ie=We(j[0]);t.texStorage2D(i.TEXTURE_2D,ne,N,ie.width,ie.height)}for(let ie=0,ee=j.length;ie<ee;ie++)Y=j[ie],I?oe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,G,se,Y):t.texImage2D(i.TEXTURE_2D,ie,N,G,se,Y);w.generateMipmaps=!1}else if(I){if(J){let ie=We(X);t.texStorage2D(i.TEXTURE_2D,ne,N,ie.width,ie.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,se,X)}else t.texImage2D(i.TEXTURE_2D,0,N,G,se,X);g(w)&&p(le),Ce.__version=ae.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function de(L,w,Z){if(w.image.length!==6)return;let le=be(L,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let ae=n.get(pe);if(pe.version!==ae.__version||le===!0){t.activeTexture(i.TEXTURE0+Z);let Ce=ct.getPrimaries(ct.workingColorSpace),F=w.colorSpace===Kn?null:ct.getPrimaries(w.colorSpace),H=w.colorSpace===Kn||Ce===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let q=w.isCompressedTexture||w.image[0].isCompressedTexture,X=w.image[0]&&w.image[0].isDataTexture,G=[];for(let ee=0;ee<6;ee++)!q&&!X?G[ee]=x(w.image[ee],!0,s.maxCubemapSize):G[ee]=X?w.image[ee].image:w.image[ee],G[ee]=Ke(w,G[ee]);let se=G[0],N=r.convert(w.format,w.colorSpace),Y=r.convert(w.type),j=y(w.internalFormat,N,Y,w.colorSpace),I=w.isVideoTexture!==!0,J=ae.__version===void 0||le===!0,oe=pe.dataReady,ne=T(w,se);ve(i.TEXTURE_CUBE_MAP,w);let ie;if(q){I&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,j,se.width,se.height);for(let ee=0;ee<6;ee++){ie=G[ee].mipmaps;for(let xe=0;xe<ie.length;xe++){let Me=ie[xe];w.format!==An?N!==null?I?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,Me.width,Me.height,N,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,j,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,0,0,Me.width,Me.height,N,Y,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe,j,Me.width,Me.height,0,N,Y,Me.data)}}}else{if(ie=w.mipmaps,I&&J){ie.length>0&&ne++;let ee=We(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,j,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(X){I?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,G[ee].width,G[ee].height,N,Y,G[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,j,G[ee].width,G[ee].height,0,N,Y,G[ee].data);for(let xe=0;xe<ie.length;xe++){let De=ie[xe].image[ee].image;I?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,De.width,De.height,N,Y,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,j,De.width,De.height,0,N,Y,De.data)}}else{I?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,N,Y,G[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,j,N,Y,G[ee]);for(let xe=0;xe<ie.length;xe++){let Me=ie[xe];I?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,0,0,N,Y,Me.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe+1,j,N,Y,Me.image[ee])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),ae.__version=pe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Se(L,w,Z,le,pe,ae){let Ce=r.convert(Z.format,Z.colorSpace),F=r.convert(Z.type),H=y(Z.internalFormat,Ce,F,Z.colorSpace),q=n.get(w),X=n.get(Z);if(X.__renderTarget=w,!q.__hasExternalTextures){let G=Math.max(1,w.width>>ae),se=Math.max(1,w.height>>ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,H,G,se,w.depth,0,Ce,F,null):t.texImage2D(pe,ae,H,G,se,0,Ce,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,pe,X.__webglTexture,0,we(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,pe,X.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(L,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let le=w.depthTexture,pe=le&&le.isDepthTexture?le.type:null,ae=v(w.stencilBuffer,pe),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=we(w);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,ae,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,L)}else{let le=w.textures;for(let pe=0;pe<le.length;pe++){let ae=le[pe],Ce=r.convert(ae.format,ae.colorSpace),F=r.convert(ae.type),H=y(ae.internalFormat,Ce,F,ae.colorSpace),q=we(w);Z&&ye(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,H,w.width,w.height):ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,H,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,H,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let pe=le.__webglTexture,ae=we(w);if(w.depthTexture.format===Ks)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(w.depthTexture.format===pr)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ze(L){let w=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let le=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",pe)};le.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=le}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let le=L.texture.mipmaps;le&&le.length>0?Ie(w.__webglFramebuffer[0],L):Ie(w.__webglFramebuffer,L)}else if(Z){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=i.createRenderbuffer(),Re(w.__webglDepthbuffer[le],L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ae)}}else{let le=L.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Re(w.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ae)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(L,w,Z){let le=n.get(L);w!==void 0&&Se(le.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ze(L)}function V(L){let w=L.texture,Z=n.get(L),le=n.get(w);L.addEventListener("dispose",E);let pe=L.textures,ae=L.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(Ce||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=w.version,o.memory.textures++),ae){Z.__webglFramebuffer=[];for(let F=0;F<6;F++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[F]=[];for(let H=0;H<w.mipmaps.length;H++)Z.__webglFramebuffer[F][H]=i.createFramebuffer()}else Z.__webglFramebuffer[F]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let F=0;F<w.mipmaps.length;F++)Z.__webglFramebuffer[F]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let F=0,H=pe.length;F<H;F++){let q=n.get(pe[F]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ye(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let F=0;F<pe.length;F++){let H=pe[F];Z.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[F]);let q=r.convert(H.format,H.colorSpace),X=r.convert(H.type),G=y(H.internalFormat,q,X,H.colorSpace,L.isXRRenderTarget===!0),se=we(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,G,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,Z.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),ve(i.TEXTURE_CUBE_MAP,w);for(let F=0;F<6;F++)if(w.mipmaps&&w.mipmaps.length>0)for(let H=0;H<w.mipmaps.length;H++)Se(Z.__webglFramebuffer[F][H],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,H);else Se(Z.__webglFramebuffer[F],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let F=0,H=pe.length;F<H;F++){let q=pe[F],X=n.get(q),G=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,X.__webglTexture),ve(G,q),Se(Z.__webglFramebuffer,L,q,i.COLOR_ATTACHMENT0+F,G,0),g(q)&&p(G)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,le.__webglTexture),ve(F,w),w.mipmaps&&w.mipmaps.length>0)for(let H=0;H<w.mipmaps.length;H++)Se(Z.__webglFramebuffer[H],L,w,i.COLOR_ATTACHMENT0,F,H);else Se(Z.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,F,0);g(w)&&p(F),t.unbindTexture()}L.depthBuffer&&ze(L)}function Ze(L){let w=L.textures;for(let Z=0,le=w.length;Z<le;Z++){let pe=w[Z];if(g(pe)){let ae=_(L),Ce=n.get(pe).__webglTexture;t.bindTexture(ae,Ce),p(ae),t.unbindTexture()}}}let ce=[],me=[];function ge(L){if(L.samples>0){if(ye(L)===!1){let w=L.textures,Z=L.width,le=L.height,pe=i.COLOR_BUFFER_BIT,ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(L),F=w.length>1;if(F)for(let q=0;q<w.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let H=L.texture.mipmaps;H&&H.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let q=0;q<w.length;q++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[q]);let X=n.get(w[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,Z,le,0,0,Z,le,pe,i.NEAREST),c===!0&&(ce.length=0,me.length=0,ce.push(i.COLOR_ATTACHMENT0+q),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ce.push(ae),me.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let q=0;q<w.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[q]);let X=n.get(w[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function we(L){return Math.min(s.maxSamples,L.samples)}function ye(L){let w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ae(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Ke(L,w){let Z=L.colorSpace,le=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Jt&&Z!==Kn&&(ct.getTransfer(Z)===yt?(le!==An||pe!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=te,this.setTextureCube=k,this.rebindTextures=$e,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ye}function c_(i,e){function t(n,s=Kn){let r,o=ct.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===Ql)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===An)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===Xi)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===Ao)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Eo||n===Ro||n===Co||n===Io)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===cc||n===lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===cc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:l_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ch,p={},_=t.getContextAttributes(),y=null,v=null,T=[],S=[],E=new Te,D=null,b=new zt;b.viewport=new ut;let M=new zt;M.viewport=new ut;let C=[b,M],R=new za,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let de=T[he];return de===void 0&&(de=new er,T[he]=de),de.getTargetRaySpace()},this.getControllerGrip=function(he){let de=T[he];return de===void 0&&(de=new er,T[he]=de),de.getGripSpace()},this.getHand=function(he){let de=T[he];return de===void 0&&(de=new er,T[he]=de),de.getHandSpace()};function O(he){let de=S.indexOf(he.inputSource);if(de===-1)return;let Se=T[de];Se!==void 0&&(Se.update(he.inputSource,he.frame,l||o),Se.dispatchEvent({type:he.type,data:he.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",te);for(let he=0;he<T.length;he++){let de=S[he];de!==null&&(S[he]=null,T[he].disconnect(de))}P=null,U=null,g.reset();for(let he in p)delete p[he];e.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(he){l=he},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,Ie=null;_.depth&&(Ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?pr:Ks,Re=_.stencil?dr:Wi);let ze={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new $t(f.textureWidth,f.textureHeight,{format:An,type:Zn,depthTexture:new no(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new $t(d.framebufferWidth,d.framebufferHeight,{format:An,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(he){for(let de=0;de<he.removed.length;de++){let Se=he.removed[de],Re=S.indexOf(Se);Re>=0&&(S[Re]=null,T[Re].disconnect(Se))}for(let de=0;de<he.added.length;de++){let Se=he.added[de],Re=S.indexOf(Se);if(Re===-1){for(let ze=0;ze<T.length;ze++)if(ze>=S.length){S.push(Se),Re=ze;break}else if(S[ze]===null){S[ze]=Se,Re=ze;break}if(Re===-1)break}let Ie=T[Re];Ie&&Ie.connect(Se)}}let k=new z,K=new z;function W(he,de,Se){k.setFromMatrixPosition(de.matrixWorld),K.setFromMatrixPosition(Se.matrixWorld);let Re=k.distanceTo(K),Ie=de.projectionMatrix.elements,ze=Se.projectionMatrix.elements,$e=Ie[14]/(Ie[10]-1),V=Ie[14]/(Ie[10]+1),Ze=(Ie[9]+1)/Ie[5],ce=(Ie[9]-1)/Ie[5],me=(Ie[8]-1)/Ie[0],ge=(ze[8]+1)/ze[0],we=$e*me,ye=$e*ge,Ae=Re/(-me+ge),Ke=Ae*-me;if(de.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(Ke),he.translateZ(Ae),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert(),Ie[10]===-1)he.projectionMatrix.copy(de.projectionMatrix),he.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let We=$e+Ae,L=V+Ae,w=we-Ke,Z=ye+(Re-Ke),le=Ze*V/L*We,pe=ce*V/L*We;he.projectionMatrix.makePerspective(w,Z,le,pe,We,L),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}}function re(he,de){de===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(de.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let de=he.near,Se=he.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),R.near=M.near=b.near=de,R.far=M.far=b.far=Se,(P!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,U=R.far),R.layers.mask=he.layers.mask|6,b.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let Re=he.parent,Ie=R.cameras;re(R,Re);for(let ze=0;ze<Ie.length;ze++)re(Ie[ze],Re);Ie.length===2?W(R,b,M):R.projectionMatrix.copy(b.projectionMatrix),ve(he,R,Re)};function ve(he,de,Se){Se===null?he.matrix.copy(de.matrixWorld):(he.matrix.copy(Se.matrixWorld),he.matrix.invert(),he.matrix.multiply(de.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(de.projectionMatrix),he.projectionMatrixInverse.copy(de.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=os*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(he){c=he,f!==null&&(f.fixedFoveation=he),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=he)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(he){return p[he]};let be=null;function Ne(he,de){if(h=de.getViewerPose(l||o),m=de,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Re=!1;Se.length!==R.cameras.length&&(R.cameras.length=0,Re=!0);for(let V=0;V<Se.length;V++){let Ze=Se[V],ce=null;if(d!==null)ce=d.getViewport(Ze);else{let ge=u.getViewSubImage(f,Ze);ce=ge.viewport,V===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let me=C[V];me===void 0&&(me=new zt,me.layers.enable(V),me.viewport=new ut,C[V]=me),me.matrix.fromArray(Ze.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ze.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ce.x,ce.y,ce.width,ce.height),V===0&&(R.matrix.copy(me.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Re===!0&&R.cameras.push(me)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let V=u.getDepthInformation(Se[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let V=0;V<Se.length;V++){let Ze=Se[V].camera;if(Ze){let ce=p[Ze];ce||(ce=new io,p[Ze]=ce);let me=u.getCameraImage(Ze);ce.sourceTexture=me}}}}for(let Se=0;Se<T.length;Se++){let Re=S[Se],Ie=T[Se];Re!==null&&Ie!==void 0&&Ie.update(Re,de,l||o)}be&&be(he,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Fe=new Hd;Fe.setAnimationLoop(Ne),this.setAnimationLoop=function(he){be=he},this.dispose=function(){}}},bs=new Xn,u_=new qe;function f_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(bs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let D=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,M=D.length;b<M;b++){let C=D[b];if(d(C,S,b,T)===!0){let R=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],U=0;for(let O=0;O<P.length;O++){let B=P[O],te=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,R+U,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,U),U+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,v,T){let S=_.value,E=y+"_"+v;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{let D=T[E];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return T[E]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,T=16;for(let E=0,D=y.length;E<D;E++){let b=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,C=b.length;M<C;M++){let R=b[M],P=Array.isArray(R.value)?R.value:[R.value];for(let U=0,O=P.length;U<O;U++){let B=P[U],te=x(B),k=v%T,K=k%te.boundary,W=k+K;v+=K,W!==0&&T-W<te.storage&&(v+=T-W),R.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=te.storage}}}let S=v%T;return S>0&&(v+=T-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Nc=class{constructor(e={}){let{canvas:t=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=mt;let S=0,E=0,D=null,b=-1,M=null,C=new ut,R=new ut,P=null,U=new Be(0),O=0,B=t.width,te=t.height,k=1,K=null,W=null,re=new ut(0,0,B,te),ve=new ut(0,0,B,te),be=!1,Ne=new Nn,Fe=!1,he=!1,de=new qe,Se=new z,Re=new ut,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function $e(){return D===null?k:1}let V=n;function Ze(A,Q){return t.getContext(A,Q)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",ie,!1),V===null){let Q="webgl2";if(V=Ze(Q,A),V===null)throw Ze(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ce,me,ge,we,ye,Ae,Ke,We,L,w,Z,le,pe,ae,Ce,F,H,q,X,G,se,N,Y,j;function I(){ce=new Pv(V),ce.init(),N=new c_(V,ce),me=new wv(V,ce,e,N),ge=new o_(V,ce),me.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),we=new Uv(V),ye=new Yy,Ae=new a_(V,ce,ge,ye,me,N,we),Ke=new Av(v),We=new Iv(v),L=new kg(V),Y=new bv(V,L),w=new Lv(V,L,we,Y),Z=new Fv(V,w,L,we),X=new Nv(V,me,Ae),F=new Tv(ye),le=new qy(v,Ke,We,ce,me,Y,F),pe=new f_(v,ye),ae=new Ky,Ce=new t_(ce),q=new Mv(v,Ke,We,ge,Z,d,c),H=new s_(v,Z,me),j=new d_(V,we,me,ge),G=new Sv(V,ce,we),se=new Dv(V,ce,we),we.programs=le.programs,v.capabilities=me,v.extensions=ce,v.properties=ye,v.renderLists=ae,v.shadowMap=H,v.state=ge,v.info=we}I();let J=new Ih(v,V);this.xr=J,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ce.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ce.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(B,te,!1))},this.getSize=function(A){return A.set(B,te)},this.setSize=function(A,Q,ue=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,te=Q,t.width=Math.floor(A*k),t.height=Math.floor(Q*k),ue===!0&&(t.style.width=A+"px",t.style.height=Q+"px"),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(B*k,te*k).floor()},this.setDrawingBufferSize=function(A,Q,ue){B=A,te=Q,k=ue,t.width=Math.floor(A*ue),t.height=Math.floor(Q*ue),this.setViewport(0,0,A,Q)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,Q,ue,fe){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,Q,ue,fe),ge.viewport(C.copy(re).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,Q,ue,fe){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,Q,ue,fe),ge.scissor(R.copy(ve).multiplyScalar(k).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){ge.setScissorTest(be=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){W=A},this.getClearColor=function(A){return A.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,ue=!0){let fe=0;if(A){let $=!1;if(D!==null){let _e=D.texture.format;$=_e===nc||_e===tc||_e===ec}if($){let _e=D.texture.type,Ee=_e===Zn||_e===Wi||_e===ur||_e===dr||_e===$a||_e===Qa,Ue=q.getClearColor(),Pe=q.getClearAlpha(),Ge=Ue.r,Xe=Ue.g,ke=Ue.b;Ee?(m[0]=Ge,m[1]=Xe,m[2]=ke,m[3]=Pe,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=Ge,x[1]=Xe,x[2]=ke,x[3]=Pe,V.clearBufferiv(V.COLOR,0,x))}else fe|=V.COLOR_BUFFER_BIT}Q&&(fe|=V.DEPTH_BUFFER_BIT),ue&&(fe|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),q.dispose(),ae.dispose(),Ce.dispose(),ye.dispose(),Ke.dispose(),We.dispose(),Z.dispose(),Y.dispose(),j.dispose(),le.dispose(),J.dispose(),J.removeEventListener("sessionstart",nt),J.removeEventListener("sessionend",jt),ht.stop()};function oe(A){A.preventDefault(),T=!0}function ne(){T=!1;let A=we.autoReset,Q=H.enabled,ue=H.autoUpdate,fe=H.needsUpdate,$=H.type;I(),we.autoReset=A,H.enabled=Q,H.autoUpdate=ue,H.needsUpdate=fe,H.type=$}function ie(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let Q=A.target;Q.removeEventListener("dispose",ee),xe(Q)}function xe(A){Me(A),ye.remove(A)}function Me(A){let Q=ye.get(A).programs;Q!==void 0&&(Q.forEach(function(ue){le.releaseProgram(ue)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,ue,fe,$,_e){Q===null&&(Q=Ie);let Ee=$.isMesh&&$.matrixWorld.determinant()<0,Ue=Lt(A,Q,ue,fe,$);ge.setMaterial(fe,Ee);let Pe=ue.index,Ge=1;if(fe.wireframe===!0){if(Pe=w.getWireframeAttribute(ue),Pe===void 0)return;Ge=2}let Xe=ue.drawRange,ke=ue.attributes.position,et=Xe.start*Ge,ft=(Xe.start+Xe.count)*Ge;_e!==null&&(et=Math.max(et,_e.start*Ge),ft=Math.min(ft,(_e.start+_e.count)*Ge)),Pe!==null?(et=Math.max(et,0),ft=Math.min(ft,Pe.count)):ke!=null&&(et=Math.max(et,0),ft=Math.min(ft,ke.count));let At=ft-et;if(At<0||At===1/0)return;Y.setup($,fe,Ue,ue,Pe);let Mt,Et=G;if(Pe!==null&&(Mt=L.get(Pe),Et=se,Et.setIndex(Mt)),$.isMesh)fe.wireframe===!0?(ge.setLineWidth(fe.wireframeLinewidth*$e()),Et.setMode(V.LINES)):Et.setMode(V.TRIANGLES);else if($.isLine){let Ye=fe.linewidth;Ye===void 0&&(Ye=1),ge.setLineWidth(Ye*$e()),$.isLineSegments?Et.setMode(V.LINES):$.isLineLoop?Et.setMode(V.LINE_LOOP):Et.setMode(V.LINE_STRIP)}else $.isPoints?Et.setMode(V.POINTS):$.isSprite&&Et.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,Dt=$._multiDrawCounts,dt=$._multiDrawCount,_n=Pe?L.get(Pe).bytesPerElement:1,Ps=ye.get(fe).currentProgram.getUniforms();for(let Mn=0;Mn<dt;Mn++)Ps.setValue(V,"_gl_DrawID",Mn),Et.render(Ye[Mn]/_n,Dt[Mn])}else if($.isInstancedMesh)Et.renderInstances(et,At,$.count);else if(ue.isInstancedBufferGeometry){let Ye=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Dt=Math.min(ue.instanceCount,Ye);Et.renderInstances(et,At,Dt)}else Et.render(et,At)};function De(A,Q,ue){A.transparent===!0&&A.side===Tt&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,en(A,Q,ue),A.side=wn,A.needsUpdate=!0,en(A,Q,ue),A.side=Tt):en(A,Q,ue)}this.compile=function(A,Q,ue=null){ue===null&&(ue=A),p=Ce.get(ue),p.init(Q),y.push(p),ue.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),A!==ue&&A.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let fe=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let _e=$.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let Ue=_e[Ee];De(Ue,ue,$),fe.add(Ue)}else De(_e,ue,$),fe.add(_e)}),p=y.pop(),fe},this.compileAsync=function(A,Q,ue=null){let fe=this.compile(A,Q,ue);return new Promise($=>{function _e(){if(fe.forEach(function(Ee){ye.get(Ee).currentProgram.isReady()&&fe.delete(Ee)}),fe.size===0){$(A);return}setTimeout(_e,10)}ce.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Oe=null;function Qe(A){Oe&&Oe(A)}function nt(){ht.stop()}function jt(){ht.start()}let ht=new Hd;ht.setAnimationLoop(Qe),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(A){Oe=A,J.setAnimationLoop(A),A===null?ht.stop():ht.start()},J.addEventListener("sessionstart",nt),J.addEventListener("sessionend",jt),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(Q),Q=J.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,Q,D),p=Ce.get(A,y.length),p.init(Q),y.push(p),de.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Ne.setFromProjectionMatrix(de,Gn,Q.reversedDepth),he=this.localClippingEnabled,Fe=F.init(this.clippingPlanes,he),g=ae.get(A,_.length),g.init(),_.push(g),J.enabled===!0&&J.isPresenting===!0){let _e=v.xr.getDepthSensingMesh();_e!==null&&He(_e,Q,-1/0,v.sortObjects)}He(A,Q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(K,W),ze=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ze&&q.addToRenderList(g,A),this.info.render.frame++,Fe===!0&&F.beginShadows();let ue=p.state.shadowsArray;H.render(ue,A,Q),Fe===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,$=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let _e=Q.cameras;if($.length>0)for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++){let Pe=_e[Ee];st(fe,$,A,Pe)}ze&&q.render(A);for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++){let Pe=_e[Ee];xt(g,A,Pe,Pe.viewport)}}else $.length>0&&st(fe,$,A,Q),ze&&q.render(A),xt(g,A,Q);D!==null&&E===0&&(Ae.updateMultisampleRenderTarget(D),Ae.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(v,A,Q),Y.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Fe===!0&&F.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function He(A,Q,ue,fe){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ne.intersectsSprite(A)){fe&&Re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);let Ee=Z.update(A),Ue=A.material;Ue.visible&&g.push(A,Ee,Ue,ue,Re.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ne.intersectsObject(A))){let Ee=Z.update(A),Ue=A.material;if(fe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Re.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Re.copy(Ee.boundingSphere.center)),Re.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(Ue)){let Pe=Ee.groups;for(let Ge=0,Xe=Pe.length;Ge<Xe;Ge++){let ke=Pe[Ge],et=Ue[ke.materialIndex];et&&et.visible&&g.push(A,Ee,et,ue,Re.z,ke)}}else Ue.visible&&g.push(A,Ee,Ue,ue,Re.z,null)}}let _e=A.children;for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++)He(_e[Ee],Q,ue,fe)}function xt(A,Q,ue,fe){let $=A.opaque,_e=A.transmissive,Ee=A.transparent;p.setupLightsView(ue),Fe===!0&&F.setGlobalState(v.clippingPlanes,ue),fe&&ge.viewport(C.copy(fe)),$.length>0&&_t($,Q,ue),_e.length>0&&_t(_e,Q,ue),Ee.length>0&&_t(Ee,Q,ue),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function st(A,Q,ue,fe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new $t(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?fr:Zn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let _e=p.state.transmissionRenderTarget[fe.id],Ee=fe.viewport||C;_e.setSize(Ee.z*v.transmissionResolutionScale,Ee.w*v.transmissionResolutionScale);let Ue=v.getRenderTarget(),Pe=v.getActiveCubeFace(),Ge=v.getActiveMipmapLevel();v.setRenderTarget(_e),v.getClearColor(U),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ze&&q.render(ue);let Xe=v.toneMapping;v.toneMapping=Ei;let ke=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),Fe===!0&&F.setGlobalState(v.clippingPlanes,fe),_t(A,ue,fe),Ae.updateMultisampleRenderTarget(_e),Ae.updateRenderTargetMipmap(_e),ce.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ft=0,At=Q.length;ft<At;ft++){let Mt=Q[ft],Et=Mt.object,Ye=Mt.geometry,Dt=Mt.material,dt=Mt.group;if(Dt.side===Tt&&Et.layers.test(fe.layers)){let _n=Dt.side;Dt.side=ln,Dt.needsUpdate=!0,It(Et,ue,fe,Ye,Dt,dt),Dt.side=_n,Dt.needsUpdate=!0,et=!0}}et===!0&&(Ae.updateMultisampleRenderTarget(_e),Ae.updateRenderTargetMipmap(_e))}v.setRenderTarget(Ue,Pe,Ge),v.setClearColor(U,O),ke!==void 0&&(fe.viewport=ke),v.toneMapping=Xe}function _t(A,Q,ue){let fe=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,_e=A.length;$<_e;$++){let Ee=A[$],Ue=Ee.object,Pe=Ee.geometry,Ge=Ee.group,Xe=Ee.material;Xe.allowOverride===!0&&fe!==null&&(Xe=fe),Ue.layers.test(ue.layers)&&It(Ue,Q,ue,Pe,Xe,Ge)}}function It(A,Q,ue,fe,$,_e){A.onBeforeRender(v,Q,ue,fe,$,_e),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(v,Q,ue,fe,A,_e),$.transparent===!0&&$.side===Tt&&$.forceSinglePass===!1?($.side=ln,$.needsUpdate=!0,v.renderBufferDirect(ue,Q,fe,$,A,_e),$.side=wn,$.needsUpdate=!0,v.renderBufferDirect(ue,Q,fe,$,A,_e),$.side=Tt):v.renderBufferDirect(ue,Q,fe,$,A,_e),A.onAfterRender(v,Q,ue,fe,$,_e)}function en(A,Q,ue){Q.isScene!==!0&&(Q=Ie);let fe=ye.get(A),$=p.state.lights,_e=p.state.shadowsArray,Ee=$.state.version,Ue=le.getParameters(A,$.state,_e,Q,ue),Pe=le.getProgramCacheKey(Ue),Ge=fe.programs;fe.environment=A.isMeshStandardMaterial?Q.environment:null,fe.fog=Q.fog,fe.envMap=(A.isMeshStandardMaterial?We:Ke).get(A.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",ee),Ge=new Map,fe.programs=Ge);let Xe=Ge.get(Pe);if(Xe!==void 0){if(fe.currentProgram===Xe&&fe.lightsStateVersion===Ee)return lt(A,Ue),Xe}else Ue.uniforms=le.getUniforms(A),A.onBeforeCompile(Ue,v),Xe=le.acquireProgram(Ue,Pe),Ge.set(Pe,Xe),fe.uniforms=Ue.uniforms;let ke=fe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=F.uniform),lt(A,Ue),fe.needsLights=hn(A),fe.lightsStateVersion=Ee,fe.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.directionalShadowMap.value=$.state.directionalShadowMap,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotShadowMap.value=$.state.spotShadowMap,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMap.value=$.state.pointShadowMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),fe.currentProgram=Xe,fe.uniformsList=null,Xe}function Pt(A){if(A.uniformsList===null){let Q=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function lt(A,Q){let ue=ye.get(A);ue.outputColorSpace=Q.outputColorSpace,ue.batching=Q.batching,ue.batchingColor=Q.batchingColor,ue.instancing=Q.instancing,ue.instancingColor=Q.instancingColor,ue.instancingMorph=Q.instancingMorph,ue.skinning=Q.skinning,ue.morphTargets=Q.morphTargets,ue.morphNormals=Q.morphNormals,ue.morphColors=Q.morphColors,ue.morphTargetsCount=Q.morphTargetsCount,ue.numClippingPlanes=Q.numClippingPlanes,ue.numIntersection=Q.numClipIntersection,ue.vertexAlphas=Q.vertexAlphas,ue.vertexTangents=Q.vertexTangents,ue.toneMapping=Q.toneMapping}function Lt(A,Q,ue,fe,$){Q.isScene!==!0&&(Q=Ie),Ae.resetTextureUnits();let _e=Q.fog,Ee=fe.isMeshStandardMaterial?Q.environment:null,Ue=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Jt,Pe=(fe.isMeshStandardMaterial?We:Ke).get(fe.envMap||Ee),Ge=fe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Xe=!!ue.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),ke=!!ue.morphAttributes.position,et=!!ue.morphAttributes.normal,ft=!!ue.morphAttributes.color,At=Ei;fe.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(At=v.toneMapping);let Mt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Et=Mt!==void 0?Mt.length:0,Ye=ye.get(fe),Dt=p.state.lights;if(Fe===!0&&(he===!0||A!==M)){let on=A===M&&fe.id===b;F.setState(fe,A,on)}let dt=!1;fe.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Dt.state.version||Ye.outputColorSpace!==Ue||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==Pe||fe.fog===!0&&Ye.fog!==_e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==F.numPlanes||Ye.numIntersection!==F.numIntersection)||Ye.vertexAlphas!==Ge||Ye.vertexTangents!==Xe||Ye.morphTargets!==ke||Ye.morphNormals!==et||Ye.morphColors!==ft||Ye.toneMapping!==At||Ye.morphTargetsCount!==Et)&&(dt=!0):(dt=!0,Ye.__version=fe.version);let _n=Ye.currentProgram;dt===!0&&(_n=en(fe,Q,$));let Ps=!1,Mn=!1,Rr=!1,Ut=_n.getUniforms(),Cn=Ye.uniforms;if(ge.useProgram(_n.program)&&(Ps=!0,Mn=!0,Rr=!0),fe.id!==b&&(b=fe.id,Mn=!0),Ps||M!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ut.setValue(V,"projectionMatrix",A.projectionMatrix),Ut.setValue(V,"viewMatrix",A.matrixWorldInverse);let un=Ut.map.cameraPosition;un!==void 0&&un.setValue(V,Se.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&Ut.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Ut.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Mn=!0,Rr=!0)}if($.isSkinnedMesh){Ut.setOptional(V,$,"bindMatrix"),Ut.setOptional(V,$,"bindMatrixInverse");let on=$.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ut.setValue(V,"boneTexture",on.boneTexture,Ae))}$.isBatchedMesh&&(Ut.setOptional(V,$,"batchingTexture"),Ut.setValue(V,"batchingTexture",$._matricesTexture,Ae),Ut.setOptional(V,$,"batchingIdTexture"),Ut.setValue(V,"batchingIdTexture",$._indirectTexture,Ae),Ut.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Ut.setValue(V,"batchingColorTexture",$._colorsTexture,Ae));let In=ue.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&X.update($,ue,_n),(Mn||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,Ut.setValue(V,"receiveShadow",$.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Cn.envMap.value=Pe,Cn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&Q.environment!==null&&(Cn.envMapIntensity.value=Q.environmentIntensity),Mn&&(Ut.setValue(V,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Wt(Cn,Rr),_e&&fe.fog===!0&&pe.refreshFogUniforms(Cn,_e),pe.refreshMaterialUniforms(Cn,fe,k,te,p.state.transmissionRenderTarget[A.id]),vr.upload(V,Pt(Ye),Cn,Ae)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(vr.upload(V,Pt(Ye),Cn,Ae),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Ut.setValue(V,"center",$.center),Ut.setValue(V,"modelViewMatrix",$.modelViewMatrix),Ut.setValue(V,"normalMatrix",$.normalMatrix),Ut.setValue(V,"modelMatrix",$.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let on=fe.uniformsGroups;for(let un=0,Qc=on.length;un<Qc;un++){let Ji=on[un];j.update(Ji,_n),j.bind(Ji,_n)}}return _n}function Wt(A,Q){A.ambientLightColor.needsUpdate=Q,A.lightProbe.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function hn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,Q,ue){let fe=ye.get(A);fe.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=Q,ye.get(A.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ue,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){let ue=ye.get(A);ue.__webglFramebuffer=Q,ue.__useDefaultFramebuffer=Q===void 0};let Xt=V.createFramebuffer();this.setRenderTarget=function(A,Q=0,ue=0){D=A,S=Q,E=ue;let fe=!0,$=null,_e=!1,Ee=!1;if(A){let Pe=ye.get(A);if(Pe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(V.FRAMEBUFFER,null),fe=!1;else if(Pe.__webglFramebuffer===void 0)Ae.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Ae.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ke=A.depthTexture;if(Pe.__boundDepthTexture!==ke){if(ke!==null&&ye.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ee=!0);let Xe=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[Q])?$=Xe[Q][ue]:$=Xe[Q],_e=!0):A.samples>0&&Ae.useMultisampledRTT(A)===!1?$=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[ue]:$=Xe,C.copy(A.viewport),R.copy(A.scissor),P=A.scissorTest}else C.copy(re).multiplyScalar(k).floor(),R.copy(ve).multiplyScalar(k).floor(),P=be;if(ue!==0&&($=Xt),ge.bindFramebuffer(V.FRAMEBUFFER,$)&&fe&&ge.drawBuffers(A,$),ge.viewport(C),ge.scissor(R),ge.setScissorTest(P),_e){let Pe=ye.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe.__webglTexture,ue)}else if(Ee){let Pe=Q;for(let Ge=0;Ge<A.textures.length;Ge++){let Xe=ye.get(A.textures[Ge]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ge,Xe.__webglTexture,ue,Pe)}}else if(A!==null&&ue!==0){let Pe=ye.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,ue)}b=-1},this.readRenderTargetPixels=function(A,Q,ue,fe,$,_e,Ee,Ue=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){ge.bindFramebuffer(V.FRAMEBUFFER,Pe);try{let Ge=A.textures[Ue],Xe=Ge.format,ke=Ge.type;if(!me.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-fe&&ue>=0&&ue<=A.height-$&&(A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue),V.readPixels(Q,ue,fe,$,N.convert(Xe),N.convert(ke),_e))}finally{let Ge=D!==null?ye.get(D).__webglFramebuffer:null;ge.bindFramebuffer(V.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,Q,ue,fe,$,_e,Ee,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(Q>=0&&Q<=A.width-fe&&ue>=0&&ue<=A.height-$){ge.bindFramebuffer(V.FRAMEBUFFER,Pe);let Ge=A.textures[Ue],Xe=Ge.format,ke=Ge.type;if(!me.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,et),V.bufferData(V.PIXEL_PACK_BUFFER,_e.byteLength,V.STREAM_READ),A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ue),V.readPixels(Q,ue,fe,$,N.convert(Xe),N.convert(ke),0);let ft=D!==null?ye.get(D).__webglFramebuffer:null;ge.bindFramebuffer(V.FRAMEBUFFER,ft);let At=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await hd(V,At,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,et),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_e),V.deleteBuffer(et),V.deleteSync(At),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,ue=0){let fe=Math.pow(2,-ue),$=Math.floor(A.image.width*fe),_e=Math.floor(A.image.height*fe),Ee=Q!==null?Q.x:0,Ue=Q!==null?Q.y:0;Ae.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,ue,0,0,Ee,Ue,$,_e),ge.unbindTexture()};let Rn=V.createFramebuffer(),yn=V.createFramebuffer();this.copyTextureToTexture=function(A,Q,ue=null,fe=null,$=0,_e=null){_e===null&&($!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=$,$=0):_e=0);let Ee,Ue,Pe,Ge,Xe,ke,et,ft,At,Mt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(ue!==null)Ee=ue.max.x-ue.min.x,Ue=ue.max.y-ue.min.y,Pe=ue.isBox3?ue.max.z-ue.min.z:1,Ge=ue.min.x,Xe=ue.min.y,ke=ue.isBox3?ue.min.z:0;else{let In=Math.pow(2,-$);Ee=Math.floor(Mt.width*In),Ue=Math.floor(Mt.height*In),A.isDataArrayTexture?Pe=Mt.depth:A.isData3DTexture?Pe=Math.floor(Mt.depth*In):Pe=1,Ge=0,Xe=0,ke=0}fe!==null?(et=fe.x,ft=fe.y,At=fe.z):(et=0,ft=0,At=0);let Et=N.convert(Q.format),Ye=N.convert(Q.type),Dt;Q.isData3DTexture?(Ae.setTexture3D(Q,0),Dt=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ae.setTexture2DArray(Q,0),Dt=V.TEXTURE_2D_ARRAY):(Ae.setTexture2D(Q,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);let dt=V.getParameter(V.UNPACK_ROW_LENGTH),_n=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ps=V.getParameter(V.UNPACK_SKIP_PIXELS),Mn=V.getParameter(V.UNPACK_SKIP_ROWS),Rr=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ge),V.pixelStorei(V.UNPACK_SKIP_ROWS,Xe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ke);let Ut=A.isDataArrayTexture||A.isData3DTexture,Cn=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){let In=ye.get(A),on=ye.get(Q),un=ye.get(In.__renderTarget),Qc=ye.get(on.__renderTarget);ge.bindFramebuffer(V.READ_FRAMEBUFFER,un.__webglFramebuffer),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,Qc.__webglFramebuffer);for(let Ji=0;Ji<Pe;Ji++)Ut&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,$,ke+Ji),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ye.get(Q).__webglTexture,_e,At+Ji)),V.blitFramebuffer(Ge,Xe,Ee,Ue,et,ft,Ee,Ue,V.DEPTH_BUFFER_BIT,V.NEAREST);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||ye.has(A)){let In=ye.get(A),on=ye.get(Q);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Rn),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,yn);for(let un=0;un<Pe;un++)Ut?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,In.__webglTexture,$,ke+un):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,In.__webglTexture,$),Cn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,on.__webglTexture,_e,At+un):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,on.__webglTexture,_e),$!==0?V.blitFramebuffer(Ge,Xe,Ee,Ue,et,ft,Ee,Ue,V.COLOR_BUFFER_BIT,V.NEAREST):Cn?V.copyTexSubImage3D(Dt,_e,et,ft,At+un,Ge,Xe,Ee,Ue):V.copyTexSubImage2D(Dt,_e,et,ft,Ge,Xe,Ee,Ue);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Dt,_e,et,ft,At,Ee,Ue,Pe,Et,Ye,Mt.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,_e,et,ft,At,Ee,Ue,Pe,Et,Mt.data):V.texSubImage3D(Dt,_e,et,ft,At,Ee,Ue,Pe,Et,Ye,Mt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_e,et,ft,Ee,Ue,Et,Ye,Mt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_e,et,ft,Mt.width,Mt.height,Et,Mt.data):V.texSubImage2D(V.TEXTURE_2D,_e,et,ft,Ee,Ue,Et,Ye,Mt);V.pixelStorei(V.UNPACK_ROW_LENGTH,dt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_n),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ps),V.pixelStorei(V.UNPACK_SKIP_ROWS,Mn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Rr),_e===0&&Q.generateMipmaps&&V.generateMipmap(Dt),ge.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ae.setTextureCube(A,0):A.isData3DTexture?Ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ae.setTexture2DArray(A,0):Ae.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){S=0,E=0,D=null,ge.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Oc({x:i,y:e,radius:t,id:n}){let s=new je({color:8126411,transparent:!0,depthWrite:!1}),r=new Ve(new Hi(t-1,t,96),s);r.position.set(i,.2,e),r.rotation.x=-Math.PI/2;let o=new Ve(new mn(t,48),new je({color:7995325,transparent:!0,opacity:.19,depthWrite:!1}));o.rotation.copy(r.rotation),o.position.copy(r.position);let a=new Ve(new Hi(t-1.12,t+.12,96,1,-Math.PI/2),new je({color:16763961,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.name="rest-"+n,a.position.set(i,.25,e),a.renderOrder=1,{ring:r,aura:o,progress:a}}function Bc(i,e){let t={};return t.drinkTarget=(n,s,r)=>{for(let{spot:o,cup:a,ring:c,groundTap:l}of e)if(!(!c.visible||!(n.distanceToPoint(a.position)<=Math.max(22*s,a.scale.y*.55))&&!(l&&n.distanceToPoint(c.position)<o.radius)))return Math.hypot(r.x-o.x,r.y-o.y)<=o.radius?i.position(r):i.point(o)},t.serve=(n,s,r,o,a)=>{let c=!1,l=0;for(let{spot:h,ring:u,aura:f,cup:d,tray:m,contact:x,progress:g,mist:p=[],base:_=d.scale.y/2}of e){let{id:y,x:v,y:T,radius:S,dwellCost:E}=h,D=Math.hypot(n.x-v,n.y-T)<=S;u.visible=f.visible=!n.used.includes(y);let b=u.visible&&a&&Math.hypot(a[0]-v,a[1]-T)<=S;b&&(c=!0);let M=b||D;if(g.visible=u.visible&&n.resting===y&&n.rest>0,d.visible=x.visible=u.visible&&!g.visible,u.material.opacity=M?1:.67+.19*Math.cos(o*3),u.material.color.setHex(g.visible?1267533:b?16761926:8126411),f.material.opacity=M?.32:.13,g.visible){l=n.rest/E,g.rotation.set(-Math.PI/2,s,0,"YXZ");let C=g.geometry.index.count,R=6*Math.ceil(C/6*l);g.geometry.setDrawRange(C-R,R)}d.rotation.set(0,s,0,"YXZ"),d.position.set(0,_,0).applyQuaternion(d.quaternion).add(m);for(let[C,R]of p.entries()){let P=(o*.59+C/3)%1;R.visible=d.visible,R.rotation.set(-r,s,0,"YXZ"),R.position.x=v+2*(C-1)+.7*Math.cos(P*6),R.position.y=11+6*P,R.material.opacity=Math.sin(P*Math.PI)*.56}}return{targeted:c,sip:l}},t}function zc(i){return(e,t,n,s)=>p_(e,t,n,s,i)}function p_(i,e,t,n,{clips:s,ambient:r,scene:o,surface:a}){let c={shutter:"ct-print",stamp:"ct-seal",win:"walk-finish",fail:"walk-close",...s},l=[1,4,7,2,9,6,3,8,5,2,8,3,1,6,4,7,9,5];if(e.ambient)for(let R of["ct-heat",...r])n(R);if(e.sound){for(let R of new Set(l))n("ct-shoe-"+R);for(let R of["ct-pant","ct-relief",c.shutter,c.stamp,"brisk-start"])n(R)}let h=new Set,u=new Map,f=i.createBiquadFilter();f.type="lowpass",f.connect(i.destination);function d(R,P,U=0,O=1,B=!1){let te=t.get(R);if(!te)return;let k=i.createBufferSource(),K=i.createGain();k.buffer=te,k.loop=B,k.playbackRate.value=O,K.gain.value=P,k.connect(K);let W=r.includes(R)?f:i.destination;if(U&&i.createStereoPanner){let re=i.createStereoPanner();re.pan.value=U,K.connect(re),re.connect(W)}else K.connect(W);return h.add(k),k.onended=()=>h.delete(k),k.start(0,B?Math.random()*te.duration:0),K.gain}function m(R,P){if(!e.ambient)return;let U=u.get(R)||d(R,0,0,1,!0);U&&(u.set(R,U),U.setTargetAtTime(P*e.ambient/100,i.currentTime,R==="ct-heat"&&P>.1?.23:.1))}let x=0,g,p=!1,_=0,y=0,v=0,T=new Map;function S(R,P,U,O){!e.ambient||i.currentTime<(T.get(R)??0)||d(R,P*e.ambient/100,U)&&T.set(R,i.currentTime+O)}function E(R,P){return R==="warn-late"?P*.36:R==="brisk-start"?i.currentTime<v?0:(v=i.currentTime+3,P*.42):c[R]?1:P*.62}function D(R,P,U=""){let O=R.elapsed;if(!(O<x)){if(x=O+.075,e.ambient){let B=o(U,P,R,m,S,p);f.frequency.setTargetAtTime(B,i.currentTime,.12),m("ct-heat",P?.22+R.heat/53:.04)}R.resting?(p=!1,g=void 0):P?(g=void 0,R.heat>=26&&(p=!0),e.sound&&R.heat>=38&&O>=_&&d("ct-pant",e.sound/100*.8)&&(_=O+7,y=Math.max(y,O+1))):p&&(g??=O,O-g>=.3&&(e.sound&&O>=y&&d("ct-relief",e.sound/100*.8)&&(y=O+7,_=Math.max(_,O+4)),p=!1))}}function b(R,P=""){if(!e.sound)return;let[U,O]=a(P),B=e.sound/100*U*(R%2?.19:1);d("ct-shoe-"+l[R%l.length],B,R%2?.13:-.13,O+Math.random()*.09)}function M(){for(let R of u.keys())m(R,R===r[0]?.18:0);f.frequency.setTargetAtTime(950,i.currentTime,.09),x=0}function C(){for(let R of h)R.stop();h.clear(),u.clear(),x=0,p=!1,g=void 0,T.clear(),_=y=v=0}return{update:D,step:b,arrive:M,stop:C,clips:c,gain:E,dispose(){C(),f.disconnect()}}}var Yd=zc({clips:{"tea-sip":"ct-tea","sticker-cat":"ct-cat"},ambient:["ct-street","ct-market","ct-leaves","ct-bus","ct-cups"],scene(i,e,t,n,s,r){let o=i==="complex-hall",a=i.startsWith("hill-"),c=i.startsWith("cross-"),l=i.startsWith("smith-"),h=o?1:l?.82:a?.06:.3+.24*Math.sin(t.elapsed*.35);return n("ct-market",h),n("ct-street",a?.42:(e?.96:.83)-h*.55),n("ct-leaves",e||o?0:a?1:r?.78:.26),(c||i.startsWith("new-bridge-")&&t.elapsed>4)&&s("ct-bus",.78,.28,12),(o||l||t.elapsed<.75)&&s("ct-cups",o?1:.47,o?.46:-.55,9),e?8800:o?4600:2e3},surface(i){return i==="complex-hall"?[1.18,1.04]:i.startsWith("hill-")?[.78,.91]:[.95,.97]}});function Zd(i,e,t){let n=e.covers.filter(h=>h.kind==="crown");if(!n.length)return()=>{};let[,s]=e.profiles.crown.find(([h])=>h===1),r=t(128,128,h=>{for(let f=0;f<63;f++){let d=f*2.4+.24*Math.sin(3*f*2.4),m=59*Math.sqrt(f/63),x=Math.sin(11*f)*3;h.fillStyle=f%3?"#23325a96":"#ffe4a5df";for(let g of[-1,1])h.beginPath(),h.ellipse(64+Math.sin(d)*m+g*4*Math.cos(x),64+Math.cos(d)*m+g*4*Math.sin(x),2+f%3,4+f%6,x+g*.47,0,Math.PI*2),h.fill()}let u=h.createRadialGradient(64,64,24,64,64,63);u.addColorStop(0,"#fff"),u.addColorStop(.8,"#ffffffc0"),u.addColorStop(1,"#ffffff00"),h.globalCompositeOperation="destination-in",h.fillStyle=u,h.fillRect(0,0,128,128)}),o=new mn(.94,16).rotateX(-Math.PI/2),a=new je({map:r,transparent:!0,opacity:.36,depthWrite:!1}),c=new sn(o,a,n.length);c.name="canopy-light",c.instanceMatrix.setUsage(ys);let l=new qe;return n.forEach(({x:h,y:u,r:f},d)=>c.setMatrixAt(d,l.makeRotationY(h+u).scale(new z(f,1,f)))),i.add(c),(h,u)=>{let{array:f}=c.instanceMatrix;for(let d=0;d<n.length;d++){let{x:m,y:x,height:g,h:p}=n[d],_=(g+s*p)/e.unitHeight;f[16*d+12]=m+_*h,f[16*d+13]=.13,f[16*d+14]=x+_*u}c.instanceMatrix.needsUpdate=!0}}function Kd({add:i}){function e(n,s,r,o,a,c,l=1,h=0){let u=l===1?a*(n==="bike"?.24:n==="cat"?.64:n==="lantern"?.8:.44):l,f=(d,m=0)=>i(d,16777215,s,r+m*c,o,a,c,u,h);if(n==="pots"||n==="planter"){let d=Math.cos(h),m=Math.sin(h);for(let[x,g,p,_]of[["planter0",-.23,.07,.72],["planter1",.18,-.05,.99]])i(x,16777215,s+d*g*a+m*p*u,r-c*.5,o-m*g*a+d*p*u,a*_,c*_,u*_,h)}else if(n==="cart"||n==="souvenir"||n==="noodles")f("streetCart",-.26),n==="cart"&&(f("wheels"),f("fruitShade"),f("fruitCrates")),n==="souvenir"&&(f("wareShade"),f("porcelain")),n==="noodles"&&(f("foodShade"),f("noodleBowls"));else if(n==="urns"||n==="kitchen"||n==="fruits")f("indoorCounter"),f(n==="urns"?"copperUrns":n==="kitchen"?"noodleBowls":"fruitCrates");else if(n==="lantern")f("silkLamp");else if(n==="tea")f("teaGlass");else if(["cat","bike","bougainvillea","jasmine","blossom"].includes(n))f(n);else throw Error("Unknown street asset "+n)}function t({x:n,y:s,r,h:o,height:a,tone:c},l){let h=n*1.237+s*2.51,u=c===4?16774602:Math.sin(h)>.1?14152385:11330778,f=[n,a+.095*o*Math.cos(h),s,r,o,r*(.92+.08*Math.cos(h)),h,.21*Math.sin(h)];i("rainLeaves",u,...f),l&&(c===4||Math.sin(h*3)>.18)&&i("flameFlowers",16777215,...f)}return{display:e,treeCrown:t,cup:()=>new bt}}var No=new z;function On(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;No.copy(e),No[n]=0,No.normalize();let l=.5*o/(o+a),h=1-No.angleTo(i)/c;return Math.sign(No[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ts=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new z,g=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=On(x,l,"z","y",r,n),d[_+1]=1-On(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[_+0]=1-On(x,l,"z","y",r,n),d[_+1]=1-On(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[_+0]=1-On(x,l,"x","z",r,e),d[_+1]=On(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-On(x,l,"x","z",r,e),d[_+1]=1-On(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-On(x,l,"x","y",r,e),d[_+1]=1-On(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[_+0]=On(x,l,"x","y",r,e),d[_+1]=1-On(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Fo=([i,e],[t,n])=>Math.hypot(i-t,e-n);function qi({points:i,a:e,b:t,width:n,x:s,y:r,radius:o,center:a}){if(i)return i;if(o)return a&&([s,r]=a),Array.from({length:24},(f,d)=>[s+o*Math.cos(d*Math.PI/12),r+o*Math.sin(d*Math.PI/12)]);let c=n/2,l=c/Fo(e,t),h=(t[0]-e[0])*l,u=(t[1]-e[1])*l;return[[e[0]-h+u,e[1]-u-h],[t[0]+h+u,t[1]+u-h],[t[0]+h-u,t[1]+u+h],[e[0]-h-u,e[1]-u+h]]}var gS=Array.from({length:10},(i,e)=>[Math.sin(e*Math.PI/5),Math.cos(e*Math.PI/5)]);function kc({x:i,y:e,w:t,d:n,angle:s=0,points:r,footprint:o}){if(o||r)return o||r;let a=Math.cos(s),c=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,h])=>[i+(l*t*a+h*n*c)/2,e+(h*n*a-l*t*c)/2])}function Lh(i){i.sort(([n,s],[r,o])=>n-r||s-o);function e(){let n=[];for(let s of i){for(;n.length>=2;){let r=n[n.length-2],o=n[n.length-1];if((o[0]-r[0])*(s[1]-r[1])>(o[1]-r[1])*(s[0]-r[0]))break;n.pop()}n.push(s)}return n.pop(),n}let t=e();return i.reverse(),t.concat(e())}function jd(i){return i.style!=="shophouse"||i.footprint?[]:(i.faces||[0,1,2,3]).map(e=>{let t=(i.angle||0)+e*Math.PI/2,n=Math.cos(t),s=Math.sin(t),r=e%2?i.d:i.w,o=(e%2?i.w:i.d)/2,a=i.x+s*o-n*r/2,c=i.y+n*o+s*r/2,l=Math.max(1,Math.round(r/(i.bayWidth||25))),h=r/l,u=i.paint||0,f=Array.from({length:l},(d,m)=>{let x=(m+.5)*h,g=i.eaves??((u+m+ +(e>1))%3===0?0:(u+m)%2?9:6);return{u:x,w:h,depth:g,x:a+n*x+s*g/2,y:c-s*x+n*g/2}});return{x:a,y:c,angle:t,span:r,bays:f,side:e}})}var Vc=6.5,Jd=1.45;function $d(i){let e=jd(i).filter(p=>!i.arcades||i.arcades.includes(p.side)),t=new Set(e.map(p=>p.side)),n=i.angle||0,s=Math.cos(n),r=Math.sin(n),o=(p,_)=>[i.x+p*s+_*r,i.y-p*r+_*s],a=p=>t.has(p)?Vc:0,c=-i.w/2+a(3),l=i.w/2-a(1),h=-i.d/2+a(2),u=i.d/2-a(0),[f,d]=o((c+l)/2,(h+u)/2),m={id:i.id,x:f,y:d,w:l-c,d:u-h,angle:n},x=[],g=new Set;for(let p of e){let{span:_,side:y,bays:v}=p,T=p.angle,S=Math.sin(T),E=Math.cos(T),D=(b,M)=>[p.x+b*E+M*S,p.y-b*S+M*E];for(let b=0;b<=v.length;b++){let[M,C]=D(b*_/v.length,0),R=[M,C].map(P=>P.toFixed(4)).join(",");g.has(R)||(g.add(R),x.push({id:i.id+"-column-"+y+"-"+b,x:M,y:C,w:Jd,d:Jd,angle:T}))}}return{body:m,columns:x}}function Qd({x:i,y:e,w:t,d:n,angle:s=0},r){let o=Math.ceil(t/22),a=[],c=Math.cos(s),l=Math.sin(s);for(let h of[-1,1])for(let u=0;u<=o;u++){let f=t*(u/o-.5),d=h*(n/2-1);a.push({id:"canopy-"+r+"-column-"+h+"-"+u,x:i+f*c+d*l,y:e-f*l+d*c,w:.65,d:.65,angle:s})}return a}var Uh=11.6,Dh=2*Math.PI;function Nh(i=0){let e=new Qt({vertexColors:!0,roughness:.78,metalness:0,emissive:i});return e.onBeforeCompile=t=>{let n=`varying float clayRoughness;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clayRoughness=uv.x;`),t.fragmentShader=n+t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clayRoughness;`)},e}function As(){let e=new Uint8Array(9216);for(let n=0;n<48;n++)for(let s=0;s<48;s++){let r=4*(n*48+s),o=((s+.5)/48*2-1)**2+((n+.5)/48*2-1)**2;e[r]=e[r+1]=e[r+2]=255,e[r+3]=Math.round(255*Math.max(0,1-o)**2)}let t=new vi(e,48,48);return t.magFilter=Vt,t.needsUpdate=!0,t}function m_(i){let e=new je({color:4468813,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:vs,stencilRef:0,stencilZPass:ah});return e.onBeforeCompile=t=>{t.uniforms.slope={value:i},t.vertexShader=`uniform vec2 slope;
`+t.vertexShader.replace("#include <project_vertex>",`
      vec4 point=modelMatrix*vec4(transformed,1.);
      point.xz+=slope*point.y;
      point.y=.124;
      vec4 mvPosition=viewMatrix*point;
      gl_Position=projectionMatrix*mvPosition;
    `)},e}function ep(i,e,t){e.name="Ah Qing",i.add(e);let n=Nh(1181957),s=t&&m_(t),r=[];if(Object.assign(n,{stencilWrite:!0,stencilRef:2,stencilWriteMask:2,stencilZPass:Lo}),e.traverse(p=>{p.isMesh&&(p.material=n,p.renderOrder=2,p.layers.enable(5),p.receiveShadow=!0,r.push(p))}),s)for(let p of r){let _=new Ve(p.geometry,s);_.name="silhouette",_.frustumCulled=!1,_.renderOrder=-1,p.add(_)}let o=p=>e.getObjectByName(p),a=o("pelvis"),c=o("body"),l=o("head"),h=o("hat"),u=o("tumbler");u.visible=!1;let f=As(),d=new gt;function m(p,_,y){let v=new Ve(d,new je({map:f,color:2889497,transparent:!0,opacity:y,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.scale.set(p,_,1),v.position.y=.14,e.add(v),v}let x=m(8.6,6.7,.51),g=["L","R"].map(p=>({hip:o("thigh"+p),knee:o("knee"+p),foot:o("shoe"+p),tie:o("tie"+p),arm:o("arm"+p),elbow:o("elbow"+p),shadow:m(3.5,4.6,.86)}));return function(_,y,v,T,S,E=0,D=!1,b=!1,M=0,C=!0){s&&(s.opacity=C?.32:.055),e.position.set(_,0,y),e.rotation.y=v;let R=Math.cos(T)*S,P=Math.sin(T)*S;a.position.y=5.39-(b?.76:.56)*R*R;let U=Math.sin(E*2.75);c.position.y=.052*U*(1-S),c.rotation.set((b?.15:.066)*S+.04*D,-.14*R,.042*P),l.rotation.set(-.314-.038*S+.074*D+.023*U,.16*R+.04*Math.sin(E*1.8),-.045*P),h.rotation.set(-.12+(b?.072:.026)*P,0,.041*Math.cos(E*1.25));let{smoothstep:O,lerp:B}=ot,te=O(M,0,.14)*(1-O(M,.86,1)),k=O(M,.14,.38)*(1-O(M,.66,.86));if(l.rotation.x=B(l.rotation.x,-.17,k),l.rotation.y*=1-k,u.visible=te===1,x.position.z=.16,g.forEach((K,W)=>{let re=(T/Dh+W*.5)%1,ve=re<.5?0:Math.sin((re-.5)*Dh)**2*S,be=Uh*(b?1.1:1)*.25*S*(re<.5?1-4*re:-Math.cos((re-.5)*Dh)),Ne=(b?1.48:1.11)*ve,Fe=Math.sin(2*T+W*1.7)*S;K.tie.rotation.set(.09*U+(b?.33:.11)*Fe+.3*S,.16*R,(b?.32:.12)*P);let he=a.position.y-.72-Ne,de=Math.acos(Math.min(1,Math.hypot(he,be)/5.16));K.hip.rotation.x=-Math.atan2(be,he)-de,K.knee.rotation.x=de*2,K.foot.rotation.x=-(K.hip.rotation.x+K.knee.rotation.x)+.24*ve,K.arm.rotation.set(B(.19*be+.08,-.66-.42*k,te),0,(W?1:-1)*B(.22+.046*S,-.24,te)),K.elbow.rotation.x=B(-.12-.24*S,-.92,te),K.shadow.position.set(K.hip.position.x,.145,be+.27),K.shadow.material.opacity=.87-.72*ve}),u.visible){let{arm:K,elbow:W}=g[0];u.position.set(0,-1.28,.37).applyQuaternion(W.quaternion).add(W.position).applyQuaternion(K.quaternion).add(K.position),u.position.x=0}}}var Fh=[13204840,6720918,14204285,8887154,14997445,9600920,13211037,7372948],g_=[16234631,11299142,15308643,16764577,9196092],x_=[3284773,5450018,2368562,12564392,7882296],Oh=2503498,Bh=16774364;function v_(i,e,t=i.ambientCrowd){return t.map((n,s)=>{let r={dx:0,dz:0,yaw:0,id:s,shift:s*7.13,speed:9+s*7%8,size:n.role==="eat"?.94:.9+s*17%7*.04,build:.85+s*3%5*.09,...n};if(e&&(r.role==="sell"||r.role==="cook")){let c=e.destination([r.x,r.z]);r.x=c[0],r.z=c[1],r.station=[c];for(let l=0;l<16;l++){let h=l*Math.PI/8;for(let u of[5.6,3.9,2.1]){let f=[r.x+u*Math.cos(h),r.z+u*Math.sin(h)];if(e.clear(c,f)){r.station.push(f);break}}}}if(!e||!r.dx&&!r.dz)return r;let o=e.destination([r.x,r.z]),a=e.destination([r.x+r.dx,r.z+r.dz]);return r.length=0,r.legs=e.route(o,a).map(c=>{let l=c[0]-o[0],h=c[1]-o[1],u=Math.hypot(l,h),f={start:r.length,x:o[0],z:o[1],dx:l,dz:h,length:u};return r.length+=u,o=c,f}),r})}function y_(i,e){let{dx:t,dz:n,role:s}=i;if(!t&&!n)return{x:i.x,z:i.z,yaw:i.yaw,step:0,walking:!1};let r=i.length??Math.hypot(t,n),o=r/i.speed,c=o+(s==="shop"?4:1),l=(e+i.shift)%(c*2),h=l>=c,u=l%c,f=Math.min(1,u/o),d=h?1-f:f,m=i.legs?.find(v=>v.start+v.length>=d*r)??i,x=m===i?d:(d*r-m.start)/m.length,g=Math.atan2(m.dx,m.dz)+(h?Math.PI:0),p=s==="shop"?Math.PI:g+Math.PI,_=Math.max(0,Math.min(1,(u-o)*3)),y=g+Math.atan2(Math.sin(p-g),Math.cos(p-g))*_;return s==="shop"&&u>c-.36&&(y+=(h?-1:1)*Math.PI/2*(1-(c-u)/.36)),{x:m.x+m.dx*x,z:m.z+m.dz*x,yaw:y,step:r*f*.76,walking:f<1}}function __(i,e,t,n,s,r,o){let a=r?.matrixWorld.elements,c=a?.[0]??1,l=a?.[2]??0,h=a?a[9]/Math.max(.01,a[5]):1,u=e[0],f=t?.point??u,d=([E,D])=>{let b=E-n,M=D-s,C=Math.abs(b*c+M*l),R=M*c-b*l;return(R>0?Math.min(Math.max(0,6.6-C),Math.max(0,14-R*h)):0)+Math.max(0,7-Math.hypot(b,M))*1.5},m=u,x=d(u);if(x>0)for(let E of e){let D=d(E)+.12*Math.hypot(E[0]-u[0],E[1]-u[1])+(E===t?.target?0:.55);D<x&&i.clear(f,E)&&(m=E,x=D)}let g=m[0]-f[0],p=m[1]-f[1],_=Math.hypot(g,p),y=o?Math.min(_,o*(m===u?7:14),_*(1-Math.exp(-o*14))):_,v=_<.04?1:y/_,T=i.slide(f,[f[0]+g*v,f[1]+p*v]),S=Math.hypot(T[0]-f[0],T[1]-f[1]);return{point:T,target:m,phase:(t?.phase??0)+S*.9,gait:o?Math.min(1,S/(o*10)):0}}var vn={side:2.54,forward:1.34,base:9.35},tp=1.075,np=Math.atan2(vn.side,vn.forward);function ip(i,e,t){let n=1-ot.smoothstep(Math.hypot(i,e),5,19);return vn.base+n+.17*t*t}function sp(i,e,t,n){return tp*ip(i,e,t)+10+n*.15}function rp(i,e,t,{cast:n,staff:s,passing:r={gap:6.5,max:7},people:o=v_(e.level,e,n)}={}){e&&(o=o.concat(e.level.movers.map((C,R)=>({role:"umbrella",id:R+o.length,size:s?s.size(C):tp,shift:0,build:1.06,m:C,dx:0,dz:0}))));let a=Nh(),c=[],l={},h=new Be,u=new St;function f(C,R,P,U=a){let O=new sn(R,U,P*o.length);O.name=C,O.count=0,O.instanceMatrix.setUsage(ys),O.frustumCulled=!1,O.receiveShadow=U===a,i.add(O),c.push(O),l[C]=O}t.model("actors",C=>{let R=["arm","sleeve","leg","seatLeg","boot"];C.traverse(P=>{P.isMesh&&f(P.name,P.geometry,R.includes(P.name)?2:1)}),f("contact",new gt,1,new je({map:As(),color:4073782,transparent:!0,opacity:.44,depthWrite:!1}))});let d,m,x,g,p,_;function y(C,R,P,U,O,B=1,te=1,k=1,K=0,W=0){u.position.set(d+(P*g+O*x)*p,U*p,m+(O*g-P*x)*p),u.rotation.set(K,_,W,"YXZ"),u.scale.set(B*p,te*p,k*p),u.updateMatrix(),C.setMatrixAt(C.count,u.matrix),C.setColorAt(C.count++,h.setHex(R))}let v=new Nn,T=new qe,S=new Ct,E=new Map,D=new Map,b=new Map,M;return function(R,P,U,O,B,te,k){if(!c.length)return;let K=M!==void 0&&R>M?Math.min(.1,R-M):0;M=R,k&&v.setFromProjectionMatrix(T.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));for(let W of c)W.count=0;for(let W of o){if(B>.35||!W.m&&(Math.abs(P-W.x)>O+Math.abs(W.dx)||Math.abs(U-W.z)>O+Math.abs(W.dz)))continue;let{id:re,role:ve}=W,be;if(W.m&&s){let L=e.evaluateMover(W.m,te);be=s.carry(e,W,L,P,U,te,b.get(re),vn),s.placeStaff(i,W,be,L),b.set(re,be)}else if(W.m){let{x:L,y:w,yaw:Z,walking:le,gait:pe,distance:ae}=e.evaluateMover(W.m,te),Ce=vn.side*W.size,F=vn.forward*W.size;be={x:L-Ce*Math.cos(Z)-F*Math.sin(Z),z:w+Ce*Math.sin(Z)-F*Math.cos(Z),yaw:Z,walking:le,gait:pe,step:ae*.62}}else be=y_(W,R);d=be.x,m=be.z,p=W.size;let Ne=Math.hypot(P-d,U-m);if(Ne>O)continue;if(W.station&&e)if(Ne>=25)D.delete(re);else{let L=__(e,W.station,D.get(re),P,U,k,K);D.set(re,L),d=L.point[0],m=L.point[1],be.step=L.phase,be.gait=L.gait}else if(W.dx||W.dz)if(Ne>=20&&(!r.speed||Math.abs(E.get(re)||0)<.02))E.delete(re);else{let L=Math.hypot(W.dx,W.dz),w=-W.dz/L,Z=W.dx/L,le=(d-P)*w+(m-U)*Z,pe=E.get(re)||0,ae=Math.abs(pe)>1?Math.sign(pe):Math.abs(le)>1?Math.sign(le):ve==="shop"?-1:1,Ce=ot.clamp(r.gap-ae*le,0,r.max),F=ae*Ce*(1-ot.smoothstep(Ne,7,19)),H=K?ot.lerp(pe,F,1-Math.exp(-K*11)):F,q=r.speed&&K?pe+ot.clamp(H-pe,-r.speed*K,r.speed*K):H;E.set(re,q);let X=[d+w*q,m+Z*q],G=e&&q?e.slide([d,m],X):X;d=G[0],m=G[1]}if(k){let L=6*p;if(S.min.set(d-L,0,m-L),S.max.set(d+L,21,m+L),!v.intersectsBox(S))continue}_=be.yaw,(W.role==="sell"||W.role==="cook")&&(_+=.24*Math.sin(R*1.55+W.shift)),x=Math.sin(_),g=Math.cos(_);let Fe=R*(1.6+re%4*.22)+W.shift,he=Math.sin(Fe),de=(be.gait??(be.walking?1:0))*Math.sin(be.step),Se=ve==="eat",Re=ve==="cook",Ie=ve==="sell",ze=ve==="umbrella",$e=(1+Math.sin(Fe*(Re?2:1)))/2,V=Se?3.65:4.25+.2*de*de,Ze=V+1.76+.09*he,ce=Ze+3.58+(Se?-.35*$e:0),me=Fh[re%8],ge=g_[re%5],we=x_[Math.floor(re/2)%5],ye=3.5*W.build;y(l.contact,16777215,0,.15,0,7.8,5.4,1,-Math.PI/2),y(l.coat,me,0,Ze,0,W.build),Re||Ie?y(l.apron,Re?Bh:5733229,0,Ze,0,W.build):y(l.collar,16777215,0,Ze,0,W.build),re%4===1&&!Se&&y(l.skirt,Fh[(re+3)%8],0,V,0,W.build),(ve==="shop"||re%7===2)&&y(l.pack,11885618,0,Ze,-1.42);let Ae=Se?.23*$e:0;y(l.face,ge,0,ce,Ae);let Ke=Re||re%6===1;y(re%3===2&&!Ke?l.bob:l.crop,we,0,ce,Ae,.812,Ke?.716:.812,.812),Ke?y(Re?l.toque:l.cap,Re?Bh:me,0,ce,Ae):re%3===0&&y(l.bun,we,0,ce+1.92,Ae-1.48);let We=ze?ip(d+(vn.side*g+vn.forward*x)*p-P,m+(vn.forward*g-vn.side*x)*p-U,de):0;for(let L of[-1,1]){let w=L*de,Z=Se?1:.55+Math.max(0,Math.cos(be.step)*L)*Math.abs(de)*.6,le=Se?2:w*1.85*(be.forward??1),pe=w*.42*(be.lateral??0);if(Se)y(l.seatLeg,Oh,L*.74,V,0);else{let X=Math.hypot(le,V-Z);y(l.leg,Oh,L*.74,V,0,1,(pe?Math.hypot(X,pe):X)/3.72,1,-Math.atan2(le,V-Z),Math.atan2(pe,X))}y(l.boot,re%2?Bh:Oh,L*.74+pe,Z,le);let ae=-w*.67;L===1&&(Se&&(ae=.96+$e*.93),Ie&&(ae=1.3+1.1*he),Re&&(ae=1+.32*he));let Ce=Ze+1.1,F=L*ye*.52;if(ze&&L===1){let X=(be.hand?.height??We)-Ce,G=(be.hand??vn).side-F,se=(be.hand??vn).forward,N=s?Math.sqrt(G*G+X*X+se*se-.21**2):Math.hypot(G,X,se),Y=Math.asin(G/N),j=Math.atan2(se,-X)-Math.atan2(.21,s?Math.sqrt(N*N-G*G):N);y(l.sleeve,me,F,Ce,0,1,1,1,-j,Y),y(l.arm,ge,F,Ce,0,1,N/2.84,1,-j,Y);continue}y(l.sleeve,me,F,Ce,0,1,1,1,-ae),y(l.arm,ge,F,Ce,0,1,1,1,-ae);let H=Ce-2.8*Math.cos(ae),q=2.8*Math.sin(ae);L===1&&Se&&y(l.bowl,16777215,F-.68,H,q),L===1&&Re&&y(l.ladle,16777215,F,H,q,1,1,1,.35*he),L===-1&&ve==="shop"&&y(l.basket,Fh[(re+5)%8],F,H,q)}ze&&!s&&y(l.shaft,16777215,vn.side,We+1.88,vn.forward,1,1.02,1)}for(let W of c)if(W.count)for(let re of[W.instanceMatrix,W.instanceColor])re.clearUpdateRanges(),re.addUpdateRange(0,W.count*re.itemSize),re.needsUpdate=!0}}function Es(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new wt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=op(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=op(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function op(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ot(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function zh(i,e){if(e===sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mr||e===Po){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===mr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Hc=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ti.extractUrlBase(e);o=Ti.resolveURL(l,this.path)}else o=Ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Gi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===up){try{o[at.KHR_BINARY_GLTF]=new au(e)}catch(u){s&&s(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new pu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new Wh;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new cu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new lu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new hu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function M_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Be(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new oi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new yo(h),l.distance=u;break;case"spot":l=new vo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),li(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Wh=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}},Yh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Zh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Jt),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},iu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},su=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ru=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ou=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new qe,g=new z,p=new Un,_=new z(1,1,1),y=new sn(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,_));for(let v in c)if(v==="_COLOR_0"){let T=c[v];y.instanceColor=new Vi(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);St.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},up="glTF",Oo=12,ap={JSON:1313821514,BIN:5130562},au=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===ap.JSON){let l=new Uint8Array(e,Oo+o,a);this.content=n.decode(l)}else if(c===ap.BIN){let l=Oo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=fu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=fu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=_r[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,Jt,f)})})}},lu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},hu=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Gc=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,_=1-g,y=p-f+u;for(let v=0;v!==a;v++){let T=o[x+v+a],S=o[x+v+c]*h,E=o[m+v+a],D=o[m+v]*h;r[v]=_*T+y*S+g*E+p*D}return r}},b_=new Un,uu=class extends Gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return b_.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cp={9728:kt,9729:Vt,9984:ja,9985:hr,9986:xs,9987:Yn},lp={33071:Qn,33648:Zs,10497:fn},kh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S_={CUBICSPLINE:void 0,LINEAR:rs,STEP:ss},Vh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function li(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function T_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function A_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function E_(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hh(t.attributes):e=i.indices+":"+Hh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hh(i.targets[n]);return e}function Hh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function du(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var C_=new qe,pu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new go(this.options.manager):this.textureLoader=new _o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Rs(r,a,s),li(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ti.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=kh[s.type],a=_r[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ot(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=kh[s.type],l=_r[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(_);y||(x=new l(a,p*d,s.count*d/h),y=new tr(x,d/h),t.cache.add(_,y)),g=new nr(y,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Ot(x,c,m);if(s.sparse!==void 0){let p=kh.SCALAR,_=_r[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new _(o[1],y,s.sparse.count*p),S=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,D=T.length;E<D;E++){let b=T[E];if(g.setX(b,S[E*c]),c>=2&&g.setY(b,S[E*c+1]),c>=3&&g.setZ(b,S[E*c+2]),c>=4&&g.setW(b,S[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=cp[f.magFilter]||Vt,h.minFilter=cp[f.minFilter]||Yn,h.wrapS=lp[f.wrapS]||fn,h.wrapT=lp[f.wrapT]||fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Vt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Ft(x);g.needsUpdate=!0,f(g)}),t.load(Ti.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),li(u,o),u.userData.mimeType=o.mimeType||R_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new rr,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new sr,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=s[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Jt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tt);let h=r.alphaMode||Vh.OPAQUE;if(h===Vh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==je&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){let u=r.emissiveFactor;a.emissive=new Be().setRGB(u[0],u[1],u[2],Jt)}return r.emissiveTexture!==void 0&&o!==je&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),li(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return hp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=E_(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=hp(new wt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?w_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,_=l[d];if(g.mode===Bn.TRIANGLES||g.mode===Bn.TRIANGLE_STRIP||g.mode===Bn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new jr(x,_):new Ve(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Bn.TRIANGLE_STRIP?p.geometry=zh(p.geometry,Po):g.mode===Bn.TRIANGLE_FAN&&(p.geometry=zh(p.geometry,mr));else if(g.mode===Bn.LINES)p=new $r(x,_);else if(g.mode===Bn.LINE_STRIP)p=new ls(x,_);else if(g.mode===Bn.LINE_LOOP)p=new Qr(x,_);else if(g.mode===Bn.POINTS)p=new eo(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&A_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),li(p,r),g.extensions&&Rs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Rs(s,u[0],r),u[0];let f=new bt;r.extensions&&Rs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(ot.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,v=f.length;y<v;y++){let T=f[y],S=d[y],E=m[y],D=x[y],b=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let M=n._createAnimationTracks(T,S,E,D,b);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}let _=new mo(r,void 0,p);return li(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,C_)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new ir:l.length>1?h=new bt:l.length===1?h=l[0]:h=new St,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),li(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bt;n.name&&(r.name=s.createUniqueName(n.name)),li(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof pn||f instanceof Ft)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Yi[r.path]===Yi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Yi[r.path]){case Yi.weights:l=ni;break;case Yi.rotation:l=ii;break;case Yi.translation:case Yi.scale:l=si;break;default:switch(n.itemSize){case 1:l=ni;break;case 2:case 3:default:l=si;break}break}let h=s.interpolation!==void 0?S_[s.interpolation]:rs,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Yi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=du(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ii?uu:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I_(i,e,t){let n=e.attributes,s=new Ct;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){let h=du(_r[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new z,c=new z;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=du(_r[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new dn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function hp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=fu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ct.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),li(i,e),I_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?T_(i,e.targets,t):i})}var En=Uint8Array,Mr=Uint16Array,P_=Int32Array,fp=new En([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),dp=new En([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),L_=new En([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pp=function(i,e){for(var t=new Mr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new P_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},mp=pp(fp,2),gp=mp.b,D_=mp.r;gp[28]=258,D_[258]=28;var xp=pp(dp,0),U_=xp.b,CS=xp.r,xu=new Mr(32768);for(pt=0;pt<32768;++pt)Ri=(pt&43690)>>1|(pt&21845)<<1,Ri=(Ri&52428)>>2|(Ri&13107)<<2,Ri=(Ri&61680)>>4|(Ri&3855)<<4,xu[pt]=((Ri&65280)>>8|(Ri&255)<<8)>>1;var Ri,pt,Bo=(function(i,e,t){for(var n=i.length,s=0,r=new Mr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Mr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Mr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[xu[u]>>c]=l}else for(a=new Mr(n),s=0;s<n;++s)i[s]&&(a[s]=xu[o[i[s]-1]++]>>15-i[s]);return a}),zo=new En(288);for(pt=0;pt<144;++pt)zo[pt]=8;var pt;for(pt=144;pt<256;++pt)zo[pt]=9;var pt;for(pt=256;pt<280;++pt)zo[pt]=7;var pt;for(pt=280;pt<288;++pt)zo[pt]=8;var pt,vp=new En(32);for(pt=0;pt<32;++pt)vp[pt]=5;var pt;var N_=Bo(zo,9,1);var F_=Bo(vp,5,1),mu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},jn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},gu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},O_=function(i){return(i+7)/8|0},B_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new En(i.subarray(e,t))};var z_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Jn=function(i,e,t){var n=new Error(e||z_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Jn),!t)throw n;return n},k_=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new En(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new En(s*3));var l=function(ze){var $e=t.length;if(ze>$e){var V=new En(Math.max($e*2,ze));V.set(t),t=V}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,x=e.m,g=e.n,p=s*8;do{if(!d){h=jn(i,u,1);var _=jn(i,u+1,3);if(u+=3,_)if(_==1)d=N_,m=F_,x=9,g=5;else if(_==2){var S=jn(i,u,31)+257,E=jn(i,u+10,15)+4,D=S+jn(i,u+5,31)+1;u+=14;for(var b=new En(D),M=new En(19),C=0;C<E;++C)M[L_[C]]=jn(i,u+C*3,7);u+=E*3;for(var R=mu(M),P=(1<<R)-1,U=Bo(M,R,1),C=0;C<D;){var O=U[jn(i,u,P)];u+=O&15;var y=O>>4;if(y<16)b[C++]=y;else{var B=0,te=0;for(y==16?(te=3+jn(i,u,3),u+=2,B=b[C-1]):y==17?(te=3+jn(i,u,7),u+=3):y==18&&(te=11+jn(i,u,127),u+=7);te--;)b[C++]=B}}var k=b.subarray(0,S),K=b.subarray(S);x=mu(k),g=mu(K),d=Bo(k,x,1),m=Bo(K,g,1)}else Jn(1);else{var y=O_(u)+4,v=i[y-4]|i[y-3]<<8,T=y+v;if(T>s){c&&Jn(0);break}a&&l(f+v),t.set(i.subarray(y,T),f),e.b=f+=v,e.p=u=T*8,e.f=h;continue}if(u>p){c&&Jn(0);break}}a&&l(f+131072);for(var W=(1<<x)-1,re=(1<<g)-1,ve=u;;ve=u){var B=d[gu(i,u)&W],be=B>>4;if(u+=B&15,u>p){c&&Jn(0);break}if(B||Jn(2),be<256)t[f++]=be;else if(be==256){ve=u,d=null;break}else{var Ne=be-254;if(be>264){var C=be-257,Fe=fp[C];Ne=jn(i,u,(1<<Fe)-1)+gp[C],u+=Fe}var he=m[gu(i,u)&re],de=he>>4;he||Jn(3),u+=he&15;var K=U_[de];if(de>3){var Fe=dp[de];K+=gu(i,u)&(1<<Fe)-1,u+=Fe}if(u>p){c&&Jn(0);break}a&&l(f+131072);var Se=f+Ne;if(f<K){var Re=r-K,Ie=Math.min(K,Se);for(Re+f<0&&Jn(3);f<Ie;++f)t[f]=n[Re+f]}for(;f<Se;++f)t[f]=t[f-K]}}e.l=d,e.p=ve,e.b=f,e.f=h,d&&(h=1,e.m=x,e.d=m,e.n=g)}while(!h);return f!=t.length&&o?B_(t,0,f):t.subarray(0,f)};var V_=new En(0);var H_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Jn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},G_=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function yp(i,e){var t=H_(i);return t+8>i.length&&Jn(6,"invalid gzip data"),k_(i.subarray(t,-8),{i:2},e&&e.out||new En(G_(i)),e&&e.dictionary)}var W_=typeof TextDecoder<"u"&&new TextDecoder,X_=0;try{W_.decode(V_,{stream:!0}),X_=1}catch{}var Kt={version:2,padding:8,shared:{images:["stone","clay","bisque","horizon","desk","cover-summer","lettering","pause","tired","late","tex-craft","tex-market","tex-garden","portrait-cat","portrait-pair","sticker-cat"],models:["qing"],fonts:["diary","signature"],audio:["ambience-shade","ambience-sun","brisk-start","fail","landmark-chime","shade-enter","shutter","stamp","step-1","step-2","step-3","step-4","sticker-collect","sun-enter","ui-click","warn-late","win","tea-sip","sticker-cat","walk-finish","walk-close","ct-heat","ct-pant","ct-relief","ct-print","ct-seal","ct-shoe-1","ct-shoe-2","ct-shoe-3","ct-shoe-4","ct-shoe-5","ct-shoe-6","ct-shoe-7","ct-shoe-8","ct-shoe-9"]},chapters:{"ch02-kampong-glam":{models:["gelam-court","gelam-lanes","gelam-palace","gelam-details","actors"],images:["ch02-stamp-1","ch02-stamp-2","ch02-stamp-3","ch02-stamp-4","ch02-stamp-5","sultan-mosque","ch02-portrait-1","ch02-portrait-2","ch02-portrait-3","sky-gelam","gelam-brass","gelam-frond","gelam-hibiscus","portrait-kopi"],audio:["kg-lane","kg-palm","kg-cloth","kg-coffee","kg-voices","kg-kopi","kg-lamp"]},"ch01-chinatown":{models:["nanyang-roof","straits","street","landmarks","actors"],images:["tex-street","tex-hawkers","tex-rooms","market-hall","asphalt","lawn","hill-path","peranakan","jamae","mariamman","complex","relic","stamp-1","stamp-2","stamp-3","stamp-4","portrait-1","portrait-2","portrait-3"],audio:["ct-street","ct-market","ct-leaves","ct-bus","ct-cups","ct-tea","ct-cat"],dressing:{"bike@63,159":{x:71.75,y:169.24,angle:3.14159,w:10.3},"bike@207,395":{x:219.34,y:381.2,angle:-1.438},"bougainvillea@370,304":{x:381,y:304},"bougainvillea@389,315":{x:386,y:315},"bougainvillea@238,579":{x:239.57,y:594.2,w:10,h:5.8,mount:16.7}}}},landmarks:{"sultan-mosque":{kit:"gelam",mesh:"Ivory"},"malay-heritage":{kit:"gelam",mesh:"Istana"},"arab-textiles":{kit:"gelam",mesh:"Textiles"},"baghdad-bazaar":{kit:"gelam",mesh:"Bazaar"},"haji-cafe":{kit:"gelam",mesh:"Cafe"},mariamman:{kit:"gopuram",height:55,width:55,tiers:[[.205,.489,.795,.632],[.241,.385,.759,.489],[.266,.29,.734,.385],[.298,.205,.702,.29],[.323,.115,.677,.205],[.343,.069,.657,.115]]},jamae:{kit:"minarets",height:66,towers:[.219,.777],cornices:[.677,.532,.406,.291,.188,.089]},complex:{kit:"market",entryWidth:16},relic:{kit:"pagoda",height:79,overhang:3}},bays:[{name:"南洋咖啡",paint:"#fbe5a7",shutter:"#23665b",awning:"#358377"},{name:"花间小铺",paint:"#f8aa9e",shutter:"#b05147",awning:"#ea766e"},{name:"华灯百货",paint:"#8ea7ce",shutter:"#2e486d",awning:"#a43731"},{name:"兴隆鲜果",paint:"#addebf",shutter:"#127264",awning:"#308952"},{name:"福兴饼家",paint:"#cf5842",shutter:"#86312d",awning:"#bd3228"},{name:"青瓷小馆",paint:"#f2dfc0",shutter:"#9c522c",awning:"#345888"}],atlases:{craft:{source:"materials",size:[1254,1254],columns:2,cell:[416,416],frames:{plaster:[0,0,625,625],teak:[629,0,625,625],canvas:[0,629,625,625],mosaic:[628,628,626,626]}},street:{source:"shopfronts",size:[1536,1024],columns:3,cell:[480,480],frames:{kopi:[0,0,512,512],flowers:[512,0,512,512],gifts:[1024,0,512,512],fruit:[0,512,512,512],bakery:[512,512,512,512],porcelain:[1024,512,512,512]}},rooms:{source:"rooms",size:[1254,1254],columns:2,cell:[416,416],frames:{coffee:[0,0,626,626],china:[628,0,626,626],flower:[0,628,626,626],baker:[628,628,626,626]}},garden:{source:"greenery",size:[1254,1254],columns:2,cell:[480,320],cutout:!0,frames:{rain:[0,0,626,389],flame:[632,0,622,389],bougainvillea:[0,390,624,388],jasmine:[634,390,620,388],pots:[0,785,626,469],bike:[630,785,624,469]}},hawkers:{source:"hawkers",size:[1254,1254],columns:2,cell:[432,432],cutout:!0,alphaRange:[205,245],frames:{urns:[5,19,610,579],fruits:[634,25,609,575],planter:[0,628,609,590],kitchen:[635,650,616,585]}},market:{source:"details",size:[1254,1254],columns:3,cell:[352,352],cutout:!0,frames:{lantern:[40,0,348,415],scarlet:[427,0,394,391],peacock:[853,0,401,391],souvenir:[0,417,400,416],cart:[418,398,397,431],noodles:[831,405,423,432],cat:[15,896,397,310],tea:[477,836,284,418],blossom:[845,843,401,398]}}},prints:{"ch02-stamp-1":{source:"gelam",width:352,crop:[20,18,400,595],cutout:!0},"ch02-stamp-2":{source:"gelam",width:352,crop:[426,18,400,595],cutout:!0},"ch02-stamp-3":{source:"gelam",width:352,crop:[832,18,400,595],cutout:!0},"ch02-stamp-4":{source:"gelam",width:352,crop:[20,622,400,595],cutout:!0},"ch02-stamp-5":{source:"gelam",width:352,crop:[426,622,400,595],cutout:!0},"sultan-mosque":{source:"gelam",width:352,crop:[832,622,400,595],cutout:!0},"portrait-cat":{source:"encounters",width:572,crop:[0,0,710,1066],cutout:!0},"portrait-pair":{source:"encounters",width:589,crop:[712,0,736,1066],cutout:!0},"ch02-portrait-1":{source:"gestures",width:568,crop:[0,0,568,858],cutout:!0},"ch02-portrait-2":{source:"gestures",width:586,crop:[578,0,586,858],cutout:!0},"ch02-portrait-3":{source:"gestures",width:600,crop:[1174,0,600,858],cutout:!0},"cover-summer":{source:"summer-brim",size:[1672,941],width:1672,quality:94},lettering:{source:"title",width:1200,cutout:!0},"stamp-1":{source:"stamps",width:352,crop:[13,12,581,863],cutout:!0},"stamp-2":{source:"stamps",width:352,crop:[600,12,574,863],cutout:!0},"stamp-3":{source:"stamps",width:352,crop:[1181,12,580,863],cutout:!0},"stamp-4":{source:"stamps",width:352,crop:[13,12,581,863],cutout:!0,inset:{sky:[42,50,497,216],window:[42,50,497,585],facade:"jamae",building:[42,111,497,524]}},clay:{source:"clay",width:1024},bisque:{source:"bisque",size:[192,192],width:192,quality:94},asphalt:{source:"surfaces",size:[1254,1254],width:512,crop:[2,2,622,622]},lawn:{source:"surfaces",width:512,crop:[630,2,622,622]},"hill-path":{source:"surfaces",width:512,crop:[0,628,626,626]},peranakan:{source:"surfaces",width:512,crop:[628,628,626,626]},stone:{source:"pavers",width:768,crop:[0,0,1254,1122]},"market-hall":{source:"market-hall",width:896},desk:{source:"table",width:1600},horizon:{source:"sky",width:1536},"sky-gelam":{source:"sky-gelam",width:1536},"gelam-brass":{source:"gelam-extras",width:256,crop:[0,0,448,976],exclude:[412,0,36,420],cutout:!0},"gelam-frond":{source:"gelam-extras",width:440,crop:[412,105,555,850],exclude:[412,420,36,535],cutout:!0},"gelam-hibiscus":{source:"gelam-extras",width:364,crop:[967,122,569,795],cutout:!0},"portrait-kopi":{source:"kopi",width:566,cutout:!0},jamae:{source:"jamae",width:768,crop:[18,4,1218,1236],cutout:!0},complex:{source:"complex",width:1632,crop:[7,32,1838,793],cutout:!0},mariamman:{source:"mariamman",width:1120,crop:[18,16,1218,1222],cutout:!0},relic:{source:"relic",width:1440,crop:[23,0,1490,1001],cutout:!0},pause:{source:"rest",width:420,crop:[0,20,567,823],cutout:!0},tired:{source:"rest",width:420,crop:[576,20,617,823],cutout:!0},late:{source:"rest",width:420,crop:[1194,20,580,823],cutout:!0},"portrait-1":{source:"portraits",width:566,crop:[0,0,566,854],cutout:!0},"portrait-2":{source:"portraits",width:661,crop:[570,0,661,854],exclude:[1191,568,40,286],cutout:!0},"portrait-3":{source:"portraits",width:584,crop:[1190,0,584,854],exclude:[1190,0,43,568],cutout:!0}},models:{"gelam-court":{source:"court",joints:["Ivory","Bottle","Gilt","Filigree","Pavers","Palm"],gzip:!0},"gelam-lanes":{source:"lanes",joints:["Textiles","Bazaar","Cafe","Gallery","Peacock","Scarlet"],gzip:!0},"gelam-details":{source:"details",joints:["FrontArcade","FrontPavilion","FrontFisher","CafeBadge","CafeSeats","ArabLoom","FrontGate","SilkSun","SilkLeaf"],gzip:!0},"gelam-palace":{source:"palace",joints:["Istana","Banyan","Fountain"],gzip:!0},"nanyang-roof":{module:"pantiles",origin:"course centre",facing:"+Z",joints:["pantile","ridge"],maxTriangles:320},straits:{module:"straits",gzip:!0,origin:"module centre",facing:"+Z",joints:["shutter","fanlight","awning","arcadeFoot","curb","drain","pavilion"],maxTriangles:32e3},street:{module:"street",gzip:!0,origin:"local socket",facing:"+Z",joints:["streetCart","treePot","canopyColumn","treeBark","parasolRed","parasolTeal","teaStand","teaGlass"],maxTriangles:13e4},landmarks:{module:"landmarks",gzip:!0,origin:"plinth",facing:"+Z",joints:["jamaeClay","mariammanClay","complexClay","relicClay","jamaeClayGlaze","mariammanClayGlaze","complexClayGlaze","relicClayGlaze"],maxTriangles:216e3},actors:{module:"actors",gzip:!0,origin:"joint",facing:"+Z",joints:["face","coat","leg","arm","bob","apron","toque"],maxTriangles:24e3},qing:{module:"qing",origin:"soles",facing:"+Z",joints:["pelvis","body","head","hat","tieL","tieR","armL","elbowL","armR","elbowR","thighL","kneeL","shoeL","thighR","kneeR","shoeR","tumbler"],maxTriangles:48e3,gzip:!0}}};function _p(i){return"./art/"+i}var Ci=class{constructor(e=Kt.shared,t=()=>!0){this.group=e,this.active=t,this.images=new Map,this.maps=new Map,this.pending=[],this.disposed=!1}live(){return!this.disposed&&this.active()}wait(e){return this.pending.push(e),e.catch(t=>{this.live()&&(this.failure=t)}),e}load(e){if(!this.images.has(e)){if(!this.group.images.includes(e.replace(/\.webp$/,"")))throw Error("Missing image in pack: "+e);let t=new Image;t.src=_p(e),this.images.set(e,t),this.wait(t.decode().catch(()=>{if(this.live())throw Error("Cannot read "+e)}))}return this.images.get(e)}texture(e){if(typeof Image>"u")return null;if(!this.maps.has(e)){let t=this.load(e+".webp"),n=new Ft(t);n.colorSpace=mt,n.anisotropy=4,this.wait(t.decode().then(()=>{this.live()&&(n.needsUpdate=!0)})),this.maps.set(e,n)}return this.maps.get(e)}model(e,t){if(!this.group.models?.includes(e))throw Error("Missing model in pack: "+e);let n=_p(e+(Kt.models[e].gzip?".glb.gz":".glb")),s=new Gi().setResponseType("arraybuffer");return this.wait(s.loadAsync(n).then(r=>{let o=new Uint8Array(r),a=o[0]===31&&o[1]===139?yp(o).buffer:r;return new Hc().parseAsync(a,"")}).then(r=>{this.live()?t(r.scene):Sr(r.scene)}))}async ready(){await Promise.all(this.pending)}dispose(){this.disposed=!0;for(let e of this.maps.values())e.dispose();for(let e of this.images.values())e.complete||e.removeAttribute("src");this.maps.clear(),this.images.clear(),this.pending.length=0}},Mp=Kt.shared.audio,vu=i=>Kt.chapters[i.assetPack||i.id],br=class extends Ci{constructor(e,t,n,s){let r=vu(e);if(!r)throw Error("Missing chapter pack "+e.id);super(r,n),this.core=t,this.progress=s,this.completed=0,s?.(0,r.models.length)}model(e,t){let n=r=>{t(r),this.progress?.(++this.completed,this.group.models.length)};if(e!=="actors")return super.model(e,n);let s=r=>{let o=r.clone();return o.traverse(a=>{a.isMesh&&(a.geometry=a.geometry.clone())}),o};if(this.core.actors){this.live()&&n(s(this.core.actors));return}return super.model(e,r=>{this.core.actors=s(r),n(r)})}load(e){return this.core.group.images.includes(e.replace(/\.webp$/,""))?this.core.load(e):super.load(e)}texture(e){return this.core.group.images.includes(e)?this.core.texture(e):super.texture(e)}async ready(){await Promise.all([super.ready(),this.core.ready()])}};function Sr(i,...e){let t=new Set;for(let s of e)for(let r of[s?.core,s])if(r)for(let o of r.maps.values())t.add(o);let n=new Set;i.traverse(s=>{s.isInstancedMesh&&n.add(s),s.geometry&&n.add(s.geometry);let r=[s.material,s.customDepthMaterial,s.customDistanceMaterial].flat();for(let o of r)if(!(!o||n.has(o))){n.add(o);for(let a of Object.values(o))a?.isTexture&&!t.has(a)&&n.add(a)}}),i.removeFromParent();for(let s of n)s.dispose();i.clear();for(let s of e)s?.dispose()}function Zi(i,e,[t,n,s,r]=[0,0,1,1]){let{frames:o,columns:a,cell:c}=Kt.atlases[i],l=Object.keys(o),h=typeof e=="number"?e:l.indexOf(e);if(!Number.isInteger(h)||h<0||h>=l.length)throw Error("Missing frame "+i+"/"+e);let u=l.length/a,f=Kt.padding/c[0],d=Kt.padding/c[1];return[(h%a+f+t*(1-2*f))/a,1-(Math.floor(h/a)+d+(n+r)*(1-2*d))/u,s*(1-2*f)/a,r*(1-2*d)/u]}function ko(i,[e,t,n,s]){let r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,e+n*r.getX(o),t+s*r.getY(o));return i}function yu(i,e,t){let n=[],s=[];for(let a of[e,t])for(let[c,l]of i)n.push(c,a,l);let r=i.length;for(let a=1;a<r-1;a++)s.push(0,a,a+1,r,r+a+1,r+a);for(let a=0;a<r;a++){let c=(a+1)%r;s.push(a,c,r+c,r+c,r+a,a)}let o=new wt;return o.setAttribute("position",new rt(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function bp(i,e){let t=new ti(i.map(([r,o])=>new Te(r,-o))),n=new _i(t),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)/e,s.getY(r)/e);return n.rotateX(-Math.PI/2),n}function Y_(i,e){let t={stone:[.84,.34,16774633],asphalt:[.91,.16,16772835],"hill-path":[.83,.27,16772054],lawn:[.96,.24,15335362]},[n,s,r]=t[e],o=new Qt({map:i,color:r,roughness:n,bumpMap:i,bumpScale:s});return o.onBeforeCompile=a=>{let c=Je.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"sun = smoothstep(.04,.52,$1); directLight.color *= sun;");a.fragmentShader=a.fragmentShader.replace("#include <lights_fragment_begin>",`float sun=1.0;
`+c).replace("#include <opaque_fragment>",`
      outgoingLight=mix(outgoingLight*vec3(.48,.56,1.04)+vec3(.026,.03,.082),
                        outgoingLight*vec3(1.13,1.09,1.04),sun);
      #include <opaque_fragment>
    `)},o}function Sp(i,e,t,n,s){let r=new Map;function o(x,g,p,_){if(!r.has(g)){let v=e.texture(g);v&&(v.wrapS=v.wrapT=fn),r.set(g,Y_(v,g))}let y=new Ve(bp(x,_),r.get(g));return y.name="paving-"+g,y.position.y=p,y.receiveShadow=!0,i.add(y),y}let{minX:a,minY:c,maxX:l,maxY:h}=t.level.bounds;o([[a-550,c-550],[l+550,c-550],[l+550,h+550],[a-550,h+550]],"stone",0,43);let u=new je({side:Tt,colorWrite:!1,depthWrite:!1}),f=t.level.zones.filter(x=>["covered","indoor"].includes(x.shadeMode)).map(x=>{let g=new Ve(bp(qi(x),1),u);return g.name="covered",g.castShadow=!0,i.add(g),n.push(g),g});function d(x,g){for(let _ of f)_.position.set(-.72*x/t.unitHeight,.72,-.72*g/t.unitHeight),_.updateMatrixWorld()}function m(x){let{kind:g,a:p,b:_,width:y,crossings:v}=x;if(g==="park"){o(x.points,"lawn",.012,27);return}let T=Math.hypot(_[0]-p[0],_[1]-p[1]),S=Math.atan2(_[0]-p[0],_[1]-p[1]),E=Math.sin(S),D=Math.cos(S),b=(U,O)=>[p[0]+D*U+E*O,p[1]-E*U+D*O],M=y/2,C=g==="trail"?M:0;o([b(-M,-C),b(M,-C),b(M,T+C),b(-M,T+C)],C?"hill-path":"asphalt",C?.023:.034,C?22:36);function R(U,O,B,te,k,K,W,re){let[ve,be]=b(B,k);s(U,O,ve,te,be,K,W,re,S)}if(g==="trail"){let U=Math.ceil(T/3.95),O=T/U,B=Math.max(2,Math.round(y/5.34));for(let te=0;te<U;te++)for(let k=0;k<B;k++){let K=[13155218,12037511,13286809,12104075][(te*17+k*7)%4];R("granite",K,((k+.5)/B-.5)*y,-.165,(te+.5)*O,y/B-.12,.47,O-.14)}return}let P=y>35?[0,-y*.24,y*.24]:[0];for(let U of v){let O=U-(Math.abs(E)>.5?p[0]:p[1]);for(let B=0;B<Math.floor(y/3);B++)R("stripe",16774365,(B+.5)*3-M,.051,O,1.7,.041,15);for(let B of[-1,1])R("stripe",16180935,0,.054,O+B*10,y-3,.043,.54)}for(let U=6;U<T;U+=12){let O=Math.abs(E)>.5?p[0]+U:p[1]+U;if(!v.some(B=>Math.abs(B-O)<15)){for(let B of P)R("stripe",16774108,B,.058,U,.43,.034,6);for(let B of[-1,1]){let te=B*(M-1.1);y>35&&[-6,-4,-2,0,2,4,6].every(k=>!t.walkable(b(te,U+k))&&!t.walkable(b(te+B*.72,U+k)))&&R("rail",16777215,te,0,U,1,1,1);for(let k of[-4,0,4])R("curb",13876639,B*(M+.48),.038,U+k,1.11,.32,3.94)}}}for(let U of[-1,1])for(let O of[1,1.62])R("stripe",16757302,U*(M-O),.054,T/2,.29,.022,T)}return{ground:m,project:d}}function wp(i,{add:e,display:t,ground:n,dressing:s={},contact:r}){for(let o of i){let a=o.kind==="card"&&s[o.asset+"@"+o.x+","+o.y],{x:c,y:l,w:h,h:u,angle:f=0,kind:d,mount:m=0}=a?{...o,...a}:o;if(d==="park"||d==="trail"||d==="road"){n(o);continue}if(!m&&["card","bench","table","pottery"].includes(d)&&r(c,l,h||15,f),d==="card"&&t(o.asset,c,m+u*.5,l,h,u,1,f),d==="lanterns"){let g=Math.cos(f),p=Math.sin(f);for(let _ of[-1,1])e("lanternPole",16777215,c+_*18*p,0,l+_*18*g,1,1,1);e("lineCord",16777215,c,0,l,1,1,1,f);for(let _=-3;_<=3;_++){let y=_*5;t("lantern",c+y*p,20.64+.009*y*y,l+y*g,4.26,5.8,4.26)}}let x={pottery:"potteryRack",table:"cafeTable",bench:"parkBench"}[d];x&&e(x,16777215,c,0,l,1,1,1,f)}}function Tp(i,{material:e,models:t}){let{x:n,y:s,w:r,d:o,height:a,landmarkId:c,side:l}=i,h=(i.angle||0)+l*Math.PI/2,u=l%2?o:r,f=l%2?r:o,d=new bt;d.name=c,d.position.set(n+Math.sin(h)*f/2,0,s+Math.cos(h)*f/2),d.rotation.y=h;for(let x of[c+"Clay",c+"ClayGlaze"]){let g=t.get(x);if(!g)throw Error("Missing landmark mesh "+x);let{roughness:p,metalness:_}=g.material,y=new Ve(g.geometry,e({vertexColors:!0,roughness:p,metalness:_}));y.name=x,y.receiveShadow=!0,d.add(y)}let m=Kt.landmarks[c];return d.userData={height:m.height??a,width:m.width??u+(m.overhang??0)},d}var Z_=[[16021831,16419160,15693127,15164218,16290397,14837059],[5284235,5807747,4889473,4097646,7712658,4623732],[15035727,14969425,14048836,12669760,15760728,14247500],[13993013,15639367,13863223,13669447,15905361,15243581]];function Ap(i,e){let t=new wt,n=[[-.5,0,-.5],[-.5,1,0],[-.5,0,.5],[.5,0,-.5],[.5,1,0],[.5,0,.5]],s=[0,2,1,3,4,5,0,1,4,0,4,3,1,2,5,1,5,4];return t.setAttribute("position",new rt(s.flatMap(r=>n[r]),3)),t.computeVertexNormals(),(r,o,a,c,l,h,u=0)=>{let f=Math.cos(u),d=Math.sin(u),m=Z_[h],x=(C,R,P,U,O,B,te,k,K=0,W=0)=>i(C,R,r+f*P+d*O,o+U,a-d*P+f*O,B,te,k,u+K,W),g=l>48?2:1,p=(l+2.5)/(2*g),_=Math.min(c*.215,p*.42),y=Math.atan2(_,p),v=Math.hypot(_,p),T=Math.max(4,Math.round((c-1)/2.94)),S=(c-1)/T,E=Math.max(2,Math.round(v/2.88)),D=v/E,b=Math.max(3,Math.round(c/3.7)),M=c/b;for(let C=0;C<g;C++){let R=p*(1+C*2-g);x(t,13998189,0,0,R,c-.25,_,2*p);for(let P of[-1,1]){let U=P===1?0:Math.PI;x(e,8077872,0,.12,R+P*(p-.2),c,.76,.95);for(let O of[-1,1])x(e,16768943,O*(c-.55)/2,_*.5+.41,R+P*p*.5,.64,1.35,v+.36,U,y);for(let O=0;O<E;O++)for(let B=0;B<T;B++){let te=Math.sin(r*33+a*13+C*49+B*347+O*139+P)*948.53,k=(O+.5)/E,K=te-Math.floor(te)-.5,W=m[Math.floor((K+.5)*m.length)];x("pantile",W,(B+.5-T/2)*S,_*(1-k)+.27+.07*K,R+P*(k*p+.14*K),S,S*(1+.13*K),D,U,y)}}x(e,m[3],0,_+.45,R,c+.36,1.43,2.08);for(let P=0;P<b;P++)x("ridge",m[(P+C)%3],(P+.5-b/2)*M,_+1.03,R,2.8,2.97,M,Math.PI/2);for(let P of[-1,1])x(e,m[1],P*c/2,_+1.18,R,.65,1.84,2.88)}}}var Su={};Cr(Su,{decorate:()=>t1,framing:()=>Q_,poses:()=>j_,sky:()=>$_,special:()=>J_,textures:()=>e1});var _u="portrait-2",Mu="portrait-3",Ep="ch02-portrait-1",K_="ch02-portrait-2",bu="ch02-portrait-3",j_={jamae:[Mu,bu,_u],mariamman:[_u,Ep,Mu],complex:[Ep,K_,bu],relic:[Mu,_u,bu]};function J_({cat:i,drink:e}){if(i||e)return i?e?"portrait-pair":"portrait-cat":"portrait-1"}var $_="horizon",Q_={jamae:{width:.889,height:.755,shift:.045,foot:.849,inset:.205,scale:.461,wideInset:.19,wideShift:.096},mariamman:{width:.919,height:.802,shift:.06,foot:.866,inset:.201,scale:.454,wideInset:.179,wideShift:.096},complex:{width:.936,height:.87,shift:.012,foot:.747,inset:.213,scale:.499,wideInset:.189},relic:{width:.938,height:.86,shift:.011,foot:.758,inset:.229,scale:.48,wideInset:.198}};function e1(){return["tex-market"]}function t1({id:i,postcard:e,prints:t,inset:n,tall:s}){let{side:r}=e;function o(l,...h){return n(t.texture("tex-garden"),...h,Zi("garden",l))}let a=i==="jamae"?s?-.135:-.085:r<0?.015:.985;if(o("rain",a,-.023,.75,.525,3),o("bougainvillea",r>0?.97:.03,-.047,.35,.32,4),e.lanterns)for(let l=0;l<2;l++){let h=r>0?.07+.074*l:.93-.074*l,u=n(t.texture("tex-market"),h,.07-l*.067,.112-l*.037,.241-l*.083,5,Zi("market","lantern"));u.rotation.z=r*(.086+l*.1)}let c=n(t.texture("tex-market"),r===1?.021:1.002,i==="complex"?.911:.966,.215,.3,8,Zi("market","blossom"));c.rotation.z=r*.21}var Ki=16773070,Rp=1532761,Vo=14235171,Cp=16759621,Ip=Kt.bays.map(i=>i.paint),Pp=Kt.bays.map(i=>i.name);function Cs(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new qn(n);return s.colorSpace=mt,s.anisotropy=4,s}async function n1({root:i,game:e,material:t,art:n}){let s=new Map;for(let r of["stone","lawn","asphalt","hill-path","peranakan","tex-craft"])n.texture(r);if(await Promise.all(["nanyang-roof","straits","street","landmarks"].map(r=>n.model(r,o=>o.traverse(a=>{if(a.isMesh){if(s.has(a.name))throw Error("Duplicate model part "+a.name);s.set(a.name,a)}})))),!!n.live())return Lp(i,e,t,n,s)}function Lp(i,e,t,n=new br(e.level,new Ci),s){let r={arcadeFoot:"shop-column",treePot:"tree-pot",streetCart:"street-cart",canopyColumn:"canopy-column"};function o(F){let H=s.get(F);if(!H)throw Error("Missing chapter model "+F);let{geometry:q,material:{roughness:X,metalness:G}}=H;if(q.name=r[F]||F,!a.has(q)){let se={pantile:.66,ridge:.66,copperUrns:.42,streetCart:.58,silkLamp:.77};a.set(q,t({vertexColors:!0,roughness:se[F]??X,metalness:G}))}return q}let a=new Map,c=20.45;function l(F,H,q,X=new gt){let G=Zi(F,H,q);ko(X,G);let se={canvas:.95,teak:.55,plaster:.9,mosaic:.62};return a.set(X,t({map:n.texture("tex-"+F),roughness:se[H]??.81})),X}let h=l("craft","canvas",void 0,new Ts(1,1,1,1,.054)),u=l("craft","teak",void 0,new cn),f=l("craft","plaster",void 0,new cn),d=l("craft","mosaic",[0,0,1,.125]),m=d.clone();m.name="arcade-tile",a.set(m,a.get(d));let x=new Ts(1,1,1,1,.009);x.name="section-masonry";let g=x.clone(),p=x.clone();g.name="section-infill",p.name="section-loft";let _=t({roughness:.96,map:Cs(256,256,F=>{F.fillStyle="#e5a373",F.fillRect(0,0,256,256),F.lineWidth=2.2;for(let H=-256;H<256;H+=14)F.strokeStyle="#ffe3aa5e",F.beginPath(),F.moveTo(H,256),F.lineTo(H+256,0),F.stroke();for(let H=0;H<2600;H++)F.fillStyle=H%3?"#833c261d":"#ffe5bf52",F.fillRect(128+128*Math.sin(H*21.8),128+128*Math.cos(H*2.36),1+H%5,1.6);for(let H=0;H<14;H++)F.strokeStyle="rgba(99,43,29,"+.24/(H+1)+")",F.strokeRect(H,H,256-H*2,256-H*2)})});a.set(g,_),a.set(p,_);let y=new Ts(1,1,1,1,.005);y.name="shop-body";let v=new Ts(1,1,1,1,.085),T=new cn;a.set(T,t({roughness:.87,map:Cs(144,96,F=>{let H=F.createLinearGradient(0,0,0,96);H.addColorStop(0,"#986d56"),H.addColorStop(.22,"#fffcf6"),H.addColorStop(.74,"#fffaf0"),H.addColorStop(1,"#e2cab4"),F.fillStyle=H,F.fillRect(0,0,144,96);for(let q=0;q<780;q++)F.fillStyle=q%6?"#8d62301c":"#6b4a3437",F.fillRect(72+72*Math.sin(q*23.25),48+48*Math.cos(q*7.3),1+q%3,1.21)})}));let S=new Map,E=new Map,D=S,b=e.level.buildings.filter(F=>!F.footprint),M=new sn(new cn,new je({side:Tt}),b.length);M.castShadow=M.receiveShadow=!0,i.add(M);let C=new St;function R(F,H,q,X,G,se,N=0,Y=0){return C.position.set(F,H,q),C.rotation.set(Y,N,0,"YXZ"),C.scale.set(X,G,se),C.updateMatrix(),C.matrix}function P(F,H,...q){D.has(F)||D.set(F,[]),D.get(F).push([R(...q).clone(),new Be(H)])}let U=(...F)=>P(v,...F);function O({x:F,y:H,w:q,d:X,angle:G=0},se=!1){let N=q-1.56,Y=X-1.56;if(Math.min(N,Y)<3)return;P(x,11628110,F,2.6,H,N,4.28,Y,G),P(x,16767902,F,4.91,H,N,.59,Y,G),P(x,9784629,F,5.18,H,N-2.36,.18,Y-2.36,G);let j=Math.max(1,Math.round(N/28)),I=Math.max(1,Math.round(Y/32)),J=Math.cos(G),oe=Math.sin(G),ne=(N-2.55)/j,ie=(Y-2.55)/I;for(let ee=0;ee<j;ee++)for(let xe=0;xe<I;xe++){let Me=(ee+.5-j*.5)*ne,De=(xe+.5-I*.5)*ie,Oe=F+J*Me+oe*De,Qe=H-oe*Me+J*De;P(g,16774367,Oe,5.25,Qe,ne-.51,.27,ie-.51,G),se&&P(p,16772043,Oe,c-.29,Qe,ne-.44,.42,ie-.44,G)}}let{display:B,treeCrown:te,cup:k}=Kd({add:P}),K=new gt,W=[M],{ground:re,project:ve}=Sp(i,n,e,W,P),be=Zd(i,e,Cs);M.projectShade=(F,H)=>{ve(F,H),be(F,H)},M.name="buildings";for(let{footprint:F,baseHeight:H=0,height:q}of e.level.buildings){if(!F)continue;let X=yu(F,H,q),G=new Ve(X,t({color:12878421,side:Tt}));G.castShadow=G.receiveShadow=!0,W.push(G),i.add(G)}let Ne=new gt;a.set(Ne,new je({transparent:!0,depthWrite:!1,map:Cs(8,128,F=>{let H=F.createLinearGradient(0,0,0,128);H.addColorStop(0,"#482034ab"),H.addColorStop(.32,"#532b402e"),H.addColorStop(1,"#48203400"),F.fillStyle=H,F.fillRect(0,0,8,128)})}));let Fe=Cs(128,128,F=>{let H=F.createRadialGradient(64,64,0,64,64,64);H.addColorStop(0,"#382234bd"),H.addColorStop(.28,"#45263980"),H.addColorStop(.6,"#492b3930"),H.addColorStop(1,"#492b3900"),F.fillStyle=H,F.fillRect(0,0,128,128)}),he=new je({map:Fe,transparent:!0,depthWrite:!1}),de=[],Se=Ap(P,v);function Re(F,H,q,X,G,se,N=0,Y=0){let j=Cs(768,128,J=>{J.fillStyle="#182f35",J.fillRect(0,0,768,128),J.strokeStyle="#ffbd59",J.lineWidth=6,J.strokeRect(4,4,760,120),J.font="bold 90px serif",J.textAlign="center",J.fillStyle="#ffe89d",J.fillText(F,384,95,730)}),I=new Ve(K.clone(),t({map:j}));P("tablet",16777215,H,q,X,G,se,1,N,Y),I.rotation.set(Y,N,0,"YXZ"),I.position.set(0,0,.43).applyEuler(I.rotation).add(new z(H,q,X)),I.scale.set(.94*G,.79*se,1),i.add(I)}for(let F of["trunk","crown","awning"]){let H=e.covers.filter(se=>se.kind===F),q=F==="awning"?K:new us(e.profiles[F].map(([se,N])=>new Te(se,N)),10),X=new sn(q,a.get(q)||t({side:Tt}),H.length);X.material.side=Tt,X.material.colorWrite=X.material.depthWrite=!1;let G=[];H.forEach(({x:se,y:N,r:Y,h:j,w:I,d:J,height:oe,tone:ne,angle:ie=0},ee)=>{let xe=F==="awning"?R(se,oe,N,I,J,1,ie,-Math.PI/2):R(se,oe,N,Y,j,Y);if(X.setMatrixAt(ee,xe),F==="crown"&&(G.push({x:se,y:N,r:Y,h:j,height:oe,tone:ne}),ne===4)){let Me=Y/.7,De=N>315&&Math.cos(9*se+7*N)>.25;for(let Oe of G)te(Oe,De);G.length=0,P("treeBark",16777215,se,0,N,Me,1,Me,Math.PI/2-se)}if(F==="trunk"){de.push(R(se,.145,N,11,10,1,0,-Math.PI/2).clone());let Me=(se+N)%3===0;P("treePot",Me?8892055:16765095,se,1.15,N,4.4,2.3,4.4),P("roots",16777215,se,2.3,N,4.4,4.4,4.4)}}),X.castShadow=X.receiveShadow=!0,X.name=F,i.add(X),W.push(X)}let Ie=e.level.movers.map(({height:F,radius:H,asset:q,id:X})=>{let G=new Ve(new mn(H,24),t({side:Tt,colorWrite:!1,depthWrite:!1}));G.rotation.x=-Math.PI/2,G.castShadow=!0;let se=new bt;G.position.y=F;let N=o(q==="peacock"?"parasolTeal":"parasolRed"),Y=new Ve(N,a.get(N));return Y.name=q,Y.receiveShadow=!0,Y.scale.set(H,1,H),se.add(G,Y),i.add(se),G.name=X,W.push(G),{walker:se,silk:Y}});M.updateMovers=(F,H=-200,q=-200)=>Ie.forEach(({walker:X,silk:G},se)=>{let N=e.level.movers[se],{x:Y,y:j,yaw:I,distance:J,gait:oe}=e.evaluateMover(N,F),ne=oe*Math.sin(J*.62);X.position.set(Y,0,j),G.position.y=sp(Y-H,j-q,ne,N.radius),G.rotation.y=I+np+.036*ne,X.updateMatrixWorld()}),M.updateMovers(0),M.skirt=a.get(Ne),M.casters=W;function ze(F,H,q,X){let G=Math.sin(X),se=Math.cos(X);P(Ne,16777215,F+G*6,.087,H+se*6,q,12,1,X,-Math.PI/2);for(let j of[4.3,6.3])U(10780520,F+G*j,.018,H+se*j,q,.028,.23,X);let N=Math.ceil(q/14);for(let j=0;j<N;j++){let I=(j+.5)*q/N-q/2;P(d,16774624,F+se*I+G*5.3,.04,H-G*I+se*5.3,q/N,1.8,1,X,-Math.PI/2)}let Y=q/Math.ceil(q/4.3);for(let j=0;j<Math.ceil(q/4.3);j++){let I=(j+.5)*Y-q/2;P("curb",[16177583,15388073,15319962,16770750][j%4],F+se*I+G*6.93,.085,H-G*I+se*6.93,Y-.057,.34,1.42,X),j%11===3&&P("drain",16777215,F+se*I+G*9.13,.015,H-G*I+se*9.13,.94,1,.95,X),j%6===2&&P("leaves",16777215,F+se*I+G*8.18,.1,H-G*I+se*8.18,.96,.83,.95,X)}}function $e(F,H,q,X,G,se,N,Y=Ip[se]){let j=new Be(Kt.bays[se].shutter).lerp(new Be(16770478),.148+.048*Math.sin(3*N)),I=X>49?2:1,J=(X-c-1)/I,oe=q<21?2:3;P(T,Y,...F(H,(X+c)/2,.15),q,X-c,.38,G),P(v,Ki,...F(H-.5*q,(X+c)/2,.62),1.32,X-c,1.55,G),P(v,Ki,...F(H,X-.66,.83),q,1.32,2,G),P(v,13009241,...F(H,X-1.48,.75),q,.46,1.57,G);for(let ne=0;ne<2;ne++)P("frieze",16777215,...F(H+(ne-.5)*q/2,c+.5,.83),q*.5,1,1,G);for(let ne=0;ne<I;ne++){let ie=c+1+ne*J,ee=q*.727/oe,xe=J*.55,Me=ie+J*.42,De=Me+xe*.5,Oe=Me-xe*.5;for(let Qe=0;Qe<oe;Qe++){let nt=H+(Qe-(oe-1)/2)*q*.88/oe,jt=(N+Qe+ne)%4!==0;P("recess",16777215,...F(nt,Me,.39),ee,xe,1,G),P("fanlight",16777215,...F(nt,De,.79),ee,Math.min(J*.16,ee*.44),1,G);for(let ht of[-1,1]){let He=ht*(jt?.88+.36*Math.cos(Qe+ht+N):.056),xt=nt+ht*ee*.465,st=ht*ee*.228;P("shutter",j,...F(xt-st*Math.cos(He),Me,1.41+st*Math.sin(He)),ee*.452,xe-.31,1,G+He)}(N+Qe+ne)%6===0&&B(Qe?"jasmine":"bougainvillea",...F(nt,Oe+.5,2.81),Math.min(q*.39,9),3.92,1,G)}}}function V({x:F,y:H,span:q,bays:X,angle:G,side:se},N,Y,j,I,J){ze(F+Math.cos(G)*q/2,H-Math.sin(G)*q/2,q,G);let oe=Math.cos(G),ne=Math.sin(G),ie=(ee,xe,Me)=>[F+ee*oe+Me*ne,xe,H-ee*ne+Me*oe];for(let ee=0;ee<X.length;ee++){let{u:xe,w:Me,depth:De}=X[ee],Oe=(Y*3+ee+(se?2:0))%Kt.bays.length,Qe=j==="warehouse"?[14732715,14213594,12176591][ee%3]:Ip[Oe],nt=I?-Vc:0;if(I)for(let ht=0;ht<3;ht++)P(m,16772555,...ie(xe,.11+se*.002,nt*(ht+.5)/3),Me,Vc/3,1,G,-Math.PI/2);if($e(ie,xe,Me,N,G,Oe,Y+5*ee,Qe),Oe%3===1&&B("bougainvillea",...ie(xe-Me*.28,c+2,2.8),Me*.49,6,1,G),(Oe===0||Oe===5||j==="ornate"&&ee%2)&&(P(v,Ki,...ie(xe,N+.62,.74),Me*.87,1.72,1.3,G),P("frieze",16777215,...ie(xe,N+1.52,.85),Me*.52,1.01,1,G)),De){let ht=Math.max(5,Math.round(Me/5)*2+1);for(let He=0;He<ht;He++){let xt=xe+((He+.5)/ht-.5)*Me,st=He%2?Ki:Kt.bays[Oe].awning;P("awning",st,...ie(xt,c,De/2),Me/ht+.015,1,De,G)}}else J&&ee===0?(Re(Pp[Oe],...ie(xe,c-2.5,1.55),Me*.76,5,G),B("bougainvillea",...ie(xe-Me*.88/3,c+3.2,2.81),9,3.92,1,G)):Re(Pp[Oe],...ie(xe,c-2,1.55),Me*.71,3.45,G);let jt=xe-Me*.39;P(v,7358256,...ie(jt,c-2.4,I?-1.6:1.8),.18,5,.18,G),B("lantern",...ie(jt,c-4.6,I?-1.6:1.8),4.2,6.3,1,G)}}M.material.colorWrite=M.material.depthWrite=!1,M.places=new Map,b.forEach((F,H)=>{let{x:q,y:X,w:G,d:se,height:N,angle:Y=0,baseHeight:j=0,paint:I=0}=F,J=F.style==="shophouse"?c+.795*(N-17):N,oe=Math.cos(Y),ne=Math.sin(Y),ie=(He,xt)=>[q+oe*He+ne*xt,X-ne*He+oe*xt],ee=He=>Y+He*Math.PI/2,xe=He=>{let xt=(He%2?G:se)*.5,st=ee(He);return[q+xt*Math.sin(st),X+xt*Math.cos(st),He%2?se:G,st]};if(M.setMatrixAt(H,R(q,(N+j)/2,X,G,N-j,se,Y)),F.style==="hall"){O(F);return}if(F.landmarkId){j||O(F);for(let xt of[0,1,2,3])ze(...xe(xt));let He=Tp(F,{material:t,models:s});i.add(He),M.places.set(F.id,He);return}let Me=!j&&F.style==="shophouse"?$d(F):null,De=Me?c:j,Oe=se>G*1.4,Qe=Oe?se:G,nt=Oe?G:se,jt=Math.max(1,Math.round(Qe/28)),ht=Qe/jt;if(Me||(P(f,16776438,q,(J+De)/2,X,G,J-De,se,Y),U(12405802,q,J+.09,X,G,.2,se,Y)),Me){let He=Me.body;P(y,11762520,He.x,.27,He.y,He.w,.54,He.d,Y);let xt=Oe?Y+Math.PI/2:Y,st=Math.cos(xt),_t=Math.sin(xt),It=(He.x-q)*st-(He.y-X)*_t,en=(Oe?He.d:He.w)/2,Pt=Oe?He.w:He.d;for(let lt=0;lt<jt;lt++){let Lt=Math.max(It-en,lt*ht-Qe/2),Wt=Math.min(It+en,(lt+1)*ht-Qe/2);if(Wt<=Lt)continue;let hn=Wt-Lt,Xt=(Wt+Lt)*.5-It,Rn=He.x+st*Xt,yn=He.y-_t*Xt;O({x:Rn,y:yn,w:hn,d:Pt,angle:xt},!0),P(u,7422768,Rn,c/2-.1,yn,hn-1.33,c-.42,Pt-1.33,xt);for(let A=0;A<4;A++){let Q=xt+A*Math.PI/2,ue=Math.cos(Q),fe=Math.sin(Q),$=A%2?Pt:hn,_e=(A%2?hn:Pt)*.5-.61,Ee=A%2?Math.max(1,Math.round($/22)):1;for(let Ue=0;Ue<Ee;Ue++){let Pe=$*((Ue+.5)/Ee-.5);P("joinery",16776432,Rn+fe*_e+ue*Pe,c/2+.06,yn+ue*_e-fe*Pe,$/Ee,c-.15,1,Q)}}}for(let lt of Me.columns)P("arcadeFoot",16777215,lt.x,1.15,lt.y,lt.w,2.3,lt.d,lt.angle),P("arcadePost",16777215,lt.x,2.3,lt.y,1,(c-2.3)/14.7,1,lt.angle),de.push(R(lt.x,.14,lt.y,5,5,1,0,-Math.PI/2).clone())}for(let He of[0,1,2,3]){let xt=e.rows.get(F.id).find(st=>st.side===He);if(xt&&!j)V(xt,J,I,F.gallery,F.arcades?.includes(He)??!0,F.id==="herbs"&&He===0);else{let[st,_t,It,en]=xe(He);if(Me){let Pt=Math.sin(en),lt=Math.cos(en),Lt=(Xt,Rn,yn)=>[st+lt*Xt+Pt*yn,Rn,_t-Pt*Xt+lt*yn],Wt=Math.max(1,Math.round(It/25)),hn=It/Wt;for(let Xt=0;Xt<Wt;Xt++)$e(Lt,(Xt+.5)*hn-It/2,hn,J,en,(I+Xt)%Kt.bays.length,I+3*Xt)}}}for(let He=0;He<jt;He++){let xt=(He+.5)*ht-Qe/2,[st,_t]=Oe?ie(0,-xt):ie(xt,0),It=Oe?Y+Math.PI/2:Y,en=(I+He)%5===2?1:(I*3+He)%8===3?3:He%2?2:0;if(Me){P(f,16776438,st,(J+De)/2,_t,ht,J-De,nt,It);for(let Pt of[-1,1]){let lt=Pt*(ht*.5-.18),Lt=st+lt*Math.cos(It),Wt=_t-lt*Math.sin(It);U(11759952,Lt,De+.46,Wt,.46,.94,nt,It),U(Ki,Lt,De+1.14,Wt,.49,.47,nt,It),U(16770739,Lt,J-.49,Wt,.5,.67,nt,It)}U(12405802,st,J+.09,_t,ht,.2,nt,It)}if(F.id==="jewels"){Se(st,J+.21,_t+nt/4,ht,nt/2,en,It);let Pt=J+.6,lt=_t-nt/2;P(f,16045208,st,J+.39,_t-nt/4,ht,.42,nt/2),U(Ki,st,Pt+1,lt+.5,ht,2,1);for(let Lt of[-1,1])U(Ki,st+Lt*(ht/2-.5),Pt+1,_t-nt/4-.5,1,2,nt/2-3);for(let Lt=0;Lt<5;Lt++)P(d,15131837,st,Pt+.02,lt+7+Lt*2.5,20,2.5,1,0,-Math.PI/2);P("parkBench",16777215,st-2,Pt,lt+21,.9,.9,.9,Math.PI),B("pots",st-12,Pt+5,lt+6,11,10,5,-.3),B("pots",st+13,Pt+4,lt+15,9,8,4,.6),B("cat",st-4,Pt+1.84,lt+4,5,4,3,2.8);for(let[Lt,Wt,hn,Xt]of[[-12,6,13,7],[13,15,11,6],[-4,4,6,4],[-2,21,17,6]])de.push(R(st+Lt,Pt+.05,lt+Wt,hn,Xt,1,0,-Math.PI/2).clone())}else Se(st,J+.21,_t,ht,nt,en,It)}});for(let F of e.covers.filter(H=>H.kind==="pavilion")){let{points:H,baseHeight:q,height:X}=F,G=new Ve(yu(H,q,X),new je({colorWrite:!1,depthWrite:!1,side:Tt}));G.name="pavilion",G.castShadow=!0,W.push(G),i.add(G);let se=ne=>ne.reduce((ie,ee)=>ie+ee[0]/ne.length,0),N=se(H),Y=se(H.map(([ne,ie])=>[ie,ne])),j=Math.atan2(H[0][1]-H[1][1],H[1][0]-H[0][0]),I=Math.hypot(H[0][1]-H[1][1],H[1][0]-H[0][0]),J=Math.hypot(H[0][1]-H.at(-1)[1],H.at(-1)[0]-H[0][0]);P("stageDeck",16777215,N,0,Y,I-7,1,J-7,j);for(let[ne,ie]of H){let ee=N+(ne-N)*.65,xe=Y+(ie-Y)*.65;P("colonnade",13649964,ee,0,xe,1.4,X,1.4),B("lantern",ee,X-6,xe+2.5,4.8,6,1,j)}U(Vo,N,q+.5,Y,I-2,1,J-2,j),U(Rp,N,q+1.25,Y,I,.6,J,j),P("pavilion",16777215,N,q+1.49,Y,I,1,J,j);let oe=(ne,ie)=>[N+ne*Math.cos(j)+ie*Math.sin(j),Y+ie*Math.cos(j)-ne*Math.sin(j)];for(let ne of[-1,1]){let[ie,ee]=oe(0,J*ne*.5);U(Cp,ie,q+1.1,ee,I,.42,.48,j);for(let De of[-1,1]){for(let Oe of[3.8,6]){let[Qe,nt]=oe(De*I*.232,ne*J*.341);U(Vo,Qe,Oe,nt,7.4,.54,.68,j)}for(let Oe=-2;Oe<=2;Oe++){let[Qe,nt]=oe(De*I*.232+Oe*1.52,ne*J*.341);U(Oe?Vo:Cp,Qe,4.8,nt,.48,2.45,.46,j)}}let[xe,Me]=oe(0,ne*J*.371);P(u,16768192,xe,.69,Me,8,1.38,2.9,j)}}for(let[F,H]of e.covers.filter(q=>q.roof).entries()){let{x:q,y:X,w:G,d:se,height:N,roof:Y,spot:j,angle:I=0}=H,J=e.level.start;!I&&Math.abs(J.x-q)<G/2&&Math.abs(J.y-X)<se/2&&(M.canopy={x:q,y:X,w:G,d:se,meshes:[]},D=E);let oe=Math.ceil(G/22);for(let ne=0;ne<oe;ne++){let ie=G*((ne+.5)/oe-.5),ee=q+ie*Math.cos(I),xe=X-ie*Math.sin(I);if(Y==="canvas"){let Me=e.level.spots.find(De=>De.id===j);if(Me){let De=se*.5+.77;Re(Me.name,ee+De*Math.sin(I),N-.43,xe+De*Math.cos(I),G/oe*.82,3.82,I,-.61)}for(let De=-4;De<=4;De++){let Oe=De*G/(9*oe),Qe=ee+Oe*Math.cos(I),nt=xe-Oe*Math.sin(I),jt=De%2?Ki:2724476;P("awning",jt,Qe,N,nt,G/(9*oe)+.02,1,se,I)}}else U(Rp,ee,N+.24,xe,G/oe,.5,se,I),Se(ee,N+.5,xe,G/oe,se,ne%2?0:2,I)}D=S;for(let ne of Qd(H,F))P("canopyColumn",16777215,ne.x,N/2,ne.y,ne.w,N,ne.d,ne.angle)}let Ze=new gt,ce=n.texture("peranakan");a.set(Ze,t({map:ce,bumpMap:ce,bumpScale:.13,roughness:.54,emissive:1714473}));let me=new gt,ge=Cs(64,64,F=>{let H=F.createRadialGradient(32,32,0,32,32,32);H.addColorStop(0,"#fff2b4de"),H.addColorStop(.4,"#ffad5244"),H.addColorStop(1,"#ff941400"),F.fillStyle=H,F.fillRect(0,0,64,64)});a.set(me,new je({map:ge,transparent:!0,depthWrite:!1,blending:bo}));for(let{a:F,b:H,width:q,street:X,kind:G,hiddenOnMinimap:se}of e.level.walkables){if(!se||!F||G==="passage")continue;let N=Math.hypot(H[0]-F[0],H[1]-F[1]),Y=(H[0]-F[0])/N,j=(H[1]-F[1])/N,I=Math.atan2(Y,j),J=Math.ceil((N-8)/q),oe=(N-8)/J;for(let ne=0;ne<J;ne++){let ie=4+(ne+.5)*oe;P(Ze,16772567,F[0]+ie*Y,.046,F[1]+ie*j,q-1,oe+.01,1,I,-Math.PI/2)}for(let ne of[-1,1]){let ie=ne<0?8:N-8,ee=F[0]+ie*Y,xe=F[1]+ie*j;Re(X,ee,12.8,xe,q*.84,2.6,ne<0?I+Math.PI:I,-.4),P(me,16762743,ee,.13,xe,q,10,1,I,-Math.PI/2)}}for(let{center:[F,H],size:[q],width:X,street:G}of e.level.indoorCutaways){let se=Math.ceil(q/13);for(let N=0;N<se;N++)P(Ze,16777215,F-q/2+q/se*(N+.5),.047,H,q/se+.01,X,1,0,-Math.PI/2);for(let N of[-1,1]){let Y=F+N*q/2;Re(G,Y+N*1.2,14.8,H,X*.94,2.9,N*Math.PI/2,-.37),P(Ze,16777215,Y+N*3,.047,H,6,X,1,0,-Math.PI/2),P("portal",16777215,Y,8.5,H,X,1,1,Math.PI/2);for(let I of[-1,1]){let J=H+I*X*.46;P("colonnade",16777215,Y,0,J,1.65,8.62,1.65),P("entryFoot",16777215,Y,.575,J,1,1,1),P("entryFoot",16768417,Y,8.65,J,1,1,1),B("planter",Y+N*1.37,3.5,J+I*6.1,6,7,1,.38)}let j=H+N*(X/2-.42);P("counterPlinth",16777215,F,0,j+N*.09,q,1,1);for(let I=0;I<=se;I++){let J=F-q/2+I*q/se;if(P("colonnade",Vo,J,0,j,1.25,11.3,1.25),I===se)continue;let oe=J+q/se*.5,ne=(I+(N===1?1:0))%3,ie=N<0?0:Math.PI,ee=["kitchen","fruits","urns"][ne],xe=q/se-1;B(ee,oe,5.45,j+N*2.04,xe,10.65,1,ie,-.14),P(h,[Vo,16756279,1869159][ne],oe,10.78,j+N*1.89,xe,.38,2.47,ie,.18),P("pendant",16777215,oe,9.82,j-N*.85,1,1,1),P(me,16764297,oe,9.8,j-N*.89,6,6,1,.5,-.8),P(me,16760421,oe,.19,j-N*2.6,10,5.2,1,0,-Math.PI/2),U(10113064,oe,10.96,j-N*.85,2.15,.5,1.98)}}}let we=e.level.spots.map(F=>{let{x:H,y:q,id:X}=F,G=H+13,se=q-4;P("indoorCounter",16777215,G,6.5,se,12.2,13,3.42,-Math.PI/2),P("copperUrns",16777215,G-.21,6.5,se,12.2,13,5.34,-Math.PI/2),B("planter",G,3.5,se-9.08,7.3,7,1,-Math.PI/2),P(me,16762745,G-2,.23,se,15,8,1,-Math.PI/2,-Math.PI/2),de.push(R(G,.12,se,7,16,1,0,-Math.PI/2).clone());let{ring:N,aura:Y,progress:j}=Oc(F),I=new z(G,4.28,q+5.5),{x:J,z:oe}=I;P("teaStand",16777215,J,0,oe,1,1,1),de.push(R(J,.12,oe,8,8,1,0,-Math.PI/2).clone());let ne=new Ve(K,he);ne.rotation.x=-Math.PI/2,ne.position.copy(I),ne.position.y+=.03,ne.scale.set(4.3,3.8,1);let ie=k(),ee=o("teaGlass"),xe=new Ve(ee,a.get(ee));xe.receiveShadow=!0,ie.add(xe),ie.name="drink-"+X,ie.scale.set(4.6,6.8,4.6),i.add(N,Y,ie,ne,j);let Me=Array.from({length:3},(De,Oe)=>{let Qe=new Ve(new gt(3,4),new je({map:ge,transparent:!0,depthWrite:!1,opacity:.65}));return Qe.position.set(H+(Oe-1)*2,12,q-6),i.add(Qe),Qe});return{spot:F,ring:N,aura:Y,cup:ie,tray:I,contact:ne,progress:j,mist:Me}});Object.assign(M,Bc(e,we));for(let{x:F,y:H,asset:q}of e.level.bonusStops)B(q,F,2.13,H,6.6,4.3,1,.21,-.58),de.push(R(F,.14,H,8,5,1,0,-Math.PI/2).clone());let ye=Kt.chapters[e.level.assetPack||e.level.id].dressing,Ae=(F,H,q,X)=>de.push(R(F,.15,H,q*1.42,q*.72,1,X,-Math.PI/2).clone());wp(e.level.props,{add:P,ground:re,display:B,dressing:ye,contact:Ae});for(let{x:F,y:H}of e.level.props.filter(q=>q.kind==="petals"))for(let q=0;q<6;q++){let X=F*451+H*697+q*17,G=6*Math.sin(X),se=4*Math.cos(X*1.23);B("blossom",F+G,.15,H+se,1.7,.22,1.6,X)}let Ke=new sn(K,he,de.length);de.forEach((F,H)=>Ke.setMatrixAt(H,F)),i.add(Ke),M.contacts=Ke;let We=new Map,L=[],{minX:w,minY:Z}=e.level.bounds,le=new qe,pe=new Nn,ae=new Ct;function Ce(F,H,q){let X=a.get(F)||t(),G=new Map;F.computeBoundingBox();for(let Y of H){let[j]=Y,I=j.elements;ae.copy(F.boundingBox).applyMatrix4(j);let J=ae.max.x-ae.min.x>12||ae.max.z-ae.min.z>12,oe=Math.floor((I[12]-w)/5)+","+Math.floor((I[14]-Z)/5)+","+Math.floor(I[13]/6)+(J?"L":"");We.has(oe)||We.set(oe,{bounds:new Ct,bins:[]});let ne=We.get(oe);ne.bounds.union(ae),G.has(ne)||G.set(ne,[]),G.get(ne).push(Y)}let se=new sn(F,q?t({vertexColors:X.vertexColors,roughness:X.roughness,metalness:X.metalness}):X,H.length);q&&q.push(se),se.frustumCulled=!1,se.setColorAt(0,new Be);for(let Y of[se.instanceMatrix,se.instanceColor])Y.setUsage(ys);se.receiveShadow=!0,i.add(se);let N={bins:G,dirty:!0,mesh:se};L.push(N);for(let Y of G.keys())Y.bins.push(N)}for(let[F,H]of S)Ce(typeof F=="string"?o(F):F,H);for(let[F,H]of E)Ce(typeof F=="string"?o(F):F,H,M.canopy.meshes);return M.cull=F=>{pe.setFromProjectionMatrix(le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let H of We.values()){let q=pe.intersectsBox(H.bounds);if(q!==H.visible){H.visible=q;for(let X of H.bins)X.dirty=!0}}for(let H of L)if(H.dirty){let{mesh:q,bins:X}=H;H.dirty=!1,q.count=0;for(let[G,se]of X)if(G.visible)for(let[N,Y]of se){let j=q.count++;q.setMatrixAt(j,N),q.setColorAt(j,Y)}if(q.visible=q.count>0,!q.visible)continue;for(let G of[q.instanceMatrix,q.instanceColor])G.clearUpdateRanges(),G.addUpdateRange(0,q.count*G.itemSize),G.needsUpdate=!0}},M}var Nu={};Cr(Nu,{createSoundscape:()=>Op,crowdOptions:()=>T1,loadScene:()=>A1,postcards:()=>Uu});function i1(i){return i(["Kopi"],215,246.4,.129)}function Dp(i,e,t){let n=document.createElement("canvas");n.width=256,n.height=256,t(n.getContext("2d"));let s=new qn(n);return s.colorSpace=mt,s.anisotropy=8,new Ve(new gt(i,e),new je({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}))}function s1(i){i.fillStyle="#125851",i.beginPath(),i.arc(128,128,122,0,Math.PI*2),i.fill(),i.lineWidth=10,i.strokeStyle="#fff1bc",i.stroke(),i.lineWidth=14,i.strokeStyle="#ff7954",i.lineJoin="round",i.beginPath(),i.moveTo(143,91),i.lineTo(158,48),i.lineTo(191,36),i.stroke(),i.fillStyle="#ffd491",i.strokeStyle="#fff9df",i.lineWidth=9,i.beginPath(),i.moveTo(70,83),i.lineTo(186,83),i.lineTo(166,206),i.lineTo(90,206),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#904220",i.beginPath(),i.moveTo(77,90),i.lineTo(179,90),i.lineTo(170,147),i.lineTo(85,147),i.fill(),i.fillStyle="#cefffe",i.fillRect(94,95,25,27),i.fillRect(136,106,26,26)}function Up(i,e,t,n){let s=i1(t),r=e.level.spots[0],{ring:o,aura:a,progress:c}=Oc(r),l=s.localToWorld(new z(0,5.84,2)),h=n.get("KopiGlass").clone();h.name="drink-"+r.id,h.receiveShadow=h.castShadow=!0;let u=new je({map:As(),color:4397842,transparent:!0,depthWrite:!1,opacity:.8}),f=new Ve(new gt(3.6,3.6),u);f.position.copy(l),f.position.y+=.012,f.rotation.x=-Math.PI/2;let d=new Ve(new gt(22,11),u);d.position.copy(s.position),d.position.y=.08,d.rotation.set(-Math.PI/2,s.rotation.y,0,"YXZ");let m=Dp(13,13,s1);m.name="icon-"+r.id,m.position.copy(o.position),m.position.y=.27;let x=Dp(2.6,18,y=>{for(let v=0;v<5;v++)y.fillStyle="#135d51",y.beginPath(),y.ellipse(128,24+52*v,101,8,0,0,Math.PI*2),y.fill(),y.fillStyle="#ffdf8b",y.fillRect(117,17+52*v,22,14)}),g=r.x-l.x,p=r.y-l.z;x.position.set(l.x+g*.49,.19,l.z+p*.49),x.rotation.set(-Math.PI/2,Math.atan2(g,p),0,"YXZ"),i.add(o,a,c,h,f,d,m,x);let _=Bc(e,[{spot:r,ring:o,aura:a,cup:h,tray:l,base:2,contact:f,progress:c,groundTap:!0}]);return{drinkTarget:_.drinkTarget,serve(y,v,T,S,E){let D=_.serve(y,v,T,S,E);return m.visible=x.visible=h.visible,m.rotation.set(-Math.PI/2,v,0,"YXZ"),D}}}var Np=new Set(["muscat-bussorah","muscat","muscat-edge","garden","gate","palace","palace-wall","istana-court","sultan-side"]),Fp=new Set(["textile-approach","arab-arcade","arcade-north","baghdad-alley","tailor-mouth","tailor-exit","bazaar"]),Op=zc({clips:{"tea-sip":"kg-kopi","sticker-collect":"kg-lamp"},ambient:["kg-lane","kg-palm","kg-cloth","kg-coffee","kg-voices"],scene(i,e,t,n,s){let r=Np.has(i),o=Fp.has(i),a=Math.hypot(t.x-254,t.y-214)<42;return n("kg-lane",r?.38:o?.91:.78),n("kg-palm",r?1:e?.46:.14),(o||t.elapsed<.85)&&s("kg-cloth",o?1.28:1.4,-.46,10),(i==="arab-arcade"||i==="kandahar-west"||i==="bazaar")&&s("kg-voices",.83,.32,1/0),(a||i.startsWith("haji-")||i==="bali-lane")&&s("kg-coffee",a?.95:.74,.5,12),r?9300:o||a?5500:e?7500:2800},surface(i){return Fp.has(i)?[.85,.9]:Np.has(i)?[1.05,1.03]:[.95,.97]}});var $n={id:"ch02-kampong-glam",order:2,layoutVersion:1,status:"draft",playerRadius:1.6,meta:{title:"甘榜格南",subtitle:"斜街彩巷与午后金顶长影",region:"新加坡 · 甘榜格南",difficulty:2,theme:{accent:"#1a6b73",paper:"#fff6de",ground:"#edd2a6"},unlock:{chapterId:"ch01-chinatown",minStamps:3},illustration:"sultan-mosque",postmark:"KAMPONG GLAM",date:"挑两处逛逛，哈芝巷咖啡馆见",mission:"先挑两处盖章，最迟 {end} 到哈芝巷街尾咖啡馆和朋友碰面。",pause:"约在哈芝巷街尾咖啡馆，最迟 {end} 到。",won:"你把南洋冰咖啡推到我面前，冰块碰着杯壁，叮的一声。",late:"让你久等了。你那杯咖啡里的冰，都快化了吧？",warning:"快去咖啡馆 · {end} 赴约"},start:{x:54,y:240,facing:1.12,label:"武吉士斜角口"},sun:{startRange:[750,840],durationMinutes:180,limit:1260,unitHeight:36,walkCost:.007,exposure:.19,heatCost:48,shadowReach:[46,5,20],latestMinute:1020,pathPreset:"equatorial-sg-pm"},bounds:{minX:-20,maxX:620,minY:-20,maxY:540},districts:[{id:"arab-st",name:"阿拉伯街",english:"Arab St",polygon:[[20,10],[280,10],[310,250],[20,260]]},{id:"haji-lane",name:"哈芝巷",english:"Haji Lane",polygon:[[10,240],[240,230],[250,520],[10,520]]},{id:"bussorah",name:"巴索拉棕榈大道",english:"Bussorah St",polygon:[[260,20],[490,20],[500,360],[260,350]]},{id:"sultan-gate",name:"苏丹门",english:"Sultan Gate",polygon:[[460,200],[610,200],[610,460],[450,460]]},{id:"baghdad",name:"巴格达街",english:"Baghdad St",polygon:[[230,330],[500,340],[500,530],[220,530]]}],orderMode:"pickK",pickCount:2,stops:[{id:"sultan-mosque",name:"苏丹回教堂",english:"Sultan Mosque",x:356,y:78,radius:11,district:"bussorah",stampAsset:"ch02-stamp-1",portraitAsset:"ch02-portrait-1",postcard:{building:"mosque-main",print:1,seal:"M-27 0H27M-15 0V-13H15V0M-12-13Q-19-22 0-30Q19-22 12-13M0-30V-35M-5 0V-5Q0-13 5-5V0M-24 0V-23L-21-29L-18-23V0M18 0V-23L21-29L24-23V0",span:156,center:.58,side:-1,yaw:-.1,aim:.46,note:"太阳一斜，金顶的影子就轻轻盖住了半条街。",tree:"rain",lanterns:!1,props:[]}},{id:"malay-heritage",name:"马来传统文化馆",english:"Malay Heritage Centre",x:548,y:304,radius:11,district:"sultan-gate",stampAsset:"ch02-stamp-2",portraitAsset:"ch02-portrait-2",postcard:{building:"heritage-palace",print:2,seal:"M-26 0H26M-22 0V-17H22V0M-26-17L-18-26H18L26-17M-9-17L0-31L9-17M-18 0V-8Q-13-16-8-8V0M-5 0V-8Q0-16 5-8V0M8 0V-8Q13-16 18-8V0",span:150,center:.56,side:-1,yaw:.08,aim:.48,note:"晒了这一路，古树底下连风都是甜的。",tree:"rain",lanterns:!1,props:[]}},{id:"arab-textiles",name:"阿拉伯街织物老店",english:"Arab Street Textiles",x:118,y:62,radius:10,district:"arab-st",stampAsset:"ch02-stamp-3",portraitAsset:"ch02-portrait-3",postcard:{building:"textile-house",print:3,seal:"M-25-30H25M-19-30V-4H19V-30M-14-25H14V-9H-14ZM-8-17L0-23L8-17L0-11ZM-15-4V0M-5-4V0M5-4V0M15-4V0",span:132,center:.6,side:-1,yaw:-.08,aim:.5,note:"掀开彩色挂毯的一角，满街都是丁香和檀木香。",tree:"flame",lanterns:!1,props:[]}},{id:"baghdad-bazaar",name:"巴格达老集市",english:"Baghdad Bazaar",x:362,y:476,radius:10,district:"baghdad",stampAsset:"ch02-stamp-4",portraitAsset:"ch02-portrait-2",postcard:{building:"bazaar-hall",print:4,seal:"M0-35V-29M-9-27H9L15-18L9-6H-9L-15-18ZM-15-18H15M-4-27L-7-18L-4-6M4-27L7-18L4-6M-6-3H6M0-3V1",span:138,center:.58,side:1,yaw:.1,aim:.49,note:"铜灯在阴影里一排排亮起来，像提前进了黄昏。",tree:"flame",lanterns:!1,props:[]}}],finaleStop:{id:"haji-cafe",name:"哈芝巷街尾咖啡馆",english:"Haji Lane Café",x:124,y:466,radius:11,district:"haji-lane",stampAsset:"ch02-stamp-5",portraitAsset:"ch02-portrait-3",postcard:{building:"haji-cafe-blk",print:5,seal:"M-24 0H24M-17-17H15Q15-2 1-2H-3Q-17-2-17-17ZM15-15Q29-17 17-7H12M-8-21Q-14-25-8-31M0-21Q-6-26 0-33M8-21Q2-25 8-31",span:116,center:.52,side:1,yaw:.12,aim:.5,note:"一束金光，斜斜落在蓝门上。",tree:"flame",lanterns:!1,props:[]}},bonusStops:[{id:"mosaic-lamp",name:"马赛克琉璃灯",x:438,y:36,radius:10,district:"bussorah",asset:"mosaic-lamp",sound:"sticker-collect"}],walkables:[{id:"north-bridge",kind:"corridor",street:"桥北路",english:"North Bridge Rd",a:[48,92],b:[118,62],width:26},{id:"arab-st-0",kind:"corridor",street:"阿拉伯街",english:"Arab St",a:[54,240],b:[118,62],width:24},{id:"arab-st-1",kind:"corridor",street:"阿拉伯街",english:"Arab St",a:[118,62],b:[256,178],width:24},{id:"bali-lane",kind:"corridor",street:"巴厘巷",english:"Bali Lane",a:[54,240],b:[108,356],width:12},{id:"haji-lane",kind:"corridor",street:"哈芝巷",english:"Haji Lane",a:[108,356],b:[124,466],width:12},{id:"kandahar-st",kind:"corridor",street:"坎大哈街",english:"Kandahar St",a:[396,64],b:[438,36],width:18},{id:"baghdad-st",barrier:!0,kind:"corridor",street:"巴格达街",english:"Baghdad St",a:[246,256],b:[362,476],width:22},{id:"beach-rd",barrier:!0,kind:"corridor",street:"美芝路",english:"Beach Rd",a:[124,466],b:[362,476],width:28},{id:"muscat-bussorah",barrier:!0,kind:"polygon",street:"巴索拉棕榈大道",english:"Bussorah St",points:[[322,78],[392,78],[504,286],[438,316]]},{id:"arab-baghdad-tri",barrier:!0,kind:"polygon",street:"阿拉伯三角广场",english:"Arab Sq",points:[[204,178],[292,172],[268,266]]},{id:"istana-court",kind:"polygon",street:"苏丹门庭院",english:"Sultan Gate Courtyard",points:[[478,266],[584,254],[592,366],[492,376]]},...[["arab-west","阿拉伯街",[54,240],[254,214],24],["textile-approach","织物街",[54,240],[192,128],20],["bridge-link","桥北路",[48,92],[83,159],24],["arcade-east","穆斯喀特街",[284,126],[314,134],20],["cat-fork","坎大哈街",[356,78],[396,64],18],["muscat","穆斯喀特街",[254,214],[348,171],26],["kandahar-west","坎大哈街",[118,62],[246,86],18],["kandahar-fork","坎大哈街",[246,86],[356,78],18],["tri-south","巴格达街",[254,214],[246,256],22],["tailor-mouth","三角广场",[246,256],[204,268],18],["tailor-exit","巴格达街",[252,412],[320,396],16],["haji-east","哈芝巷东口",[124,466],[226,334],20],["haji-link","哈芝巷东口",[226,334],[284,328],20],["gate","苏丹门",[426,374],[362,476],20],["palace","苏丹门",[462,283],[548,304],52],["cross","巴格达街",[254,214],[462,283],24],["beach-west","美芝路",[124,466],[252,412],20],["bazaar","老集市西口",[252,412],[362,476],17],["east","巴格达南街",[426,374],[226,334],20],["muscat-edge","穆斯喀特街",[348,171],[356,78],24],["arcade-north","织物街北口",[314,134],[356,78],18],["garden","苏丹门花园",[362,476],[512,427],22],["palace-wall","宫墙外街",[512,427],[516,356],22]].map(([i,e,t,n,s])=>({id:i,street:e,a:t,b:n,width:s,kind:"corridor",barrier:["kandahar-west","garden","muscat","cross","gate"].includes(i)})),{id:"arab-arcade",kind:"passage",street:"织物穿堂",english:"Textile Arcade",a:[192,128],b:[284,126],width:15,hiddenOnMinimap:!0},{id:"baghdad-alley",kind:"corridor",street:"裁缝后巷",english:"Tailor Alley",a:[204,268],b:[252,412],width:12,hiddenOnMinimap:!0},{id:"sultan-side",kind:"corridor",street:"苏丹门侧廊",english:"Sultan Gate Side Passage",a:[426,374],b:[516,356],width:13,hiddenOnMinimap:!0}],obstacles:[{id:"bussorah-booth-1",kind:"polygon",points:[[390,178],[414,186],[406,212],[382,204]]},{id:"istana-fountain",kind:"polygon",points:[[514,294],[534,294],[534,314],[514,314]]}],zones:[{id:"z-textile-crowd",kind:"corridor",a:[54,240],b:[192,128],width:20,priority:1,speedMult:.76,heatMult:1.15},{id:"z-bridge-mouth",kind:"corridor",a:[54,240],b:[118,62],width:24,priority:1,speedMult:.82,heatMult:1.15},{id:"z-bussorah-hot",kind:"polygon",priority:1,points:[[322,78],[392,78],[504,286],[438,316]],heatMult:1.18,speedMult:1.05,shadeMode:"sun"},{id:"z-beach-hot",kind:"corridor",priority:1,a:[124,466],b:[362,476],width:28,heatMult:1.15,speedMult:1.05,shadeMode:"sun"},{id:"z-haji-narrow",kind:"corridor",priority:2,a:[108,356],b:[124,466],width:12,speedMult:.74,heatMult:.9,shadeMode:"covered"},{id:"z-bali-narrow",kind:"corridor",priority:2,a:[54,240],b:[108,356],width:12,speedMult:.74,heatMult:.9,shadeMode:"covered"},{id:"z-arab-arcade",kind:"passage",priority:3,a:[198,128],b:[278,126],width:15,speedMult:.9,heatMult:.85,coolMult:1.8,shadeMode:"indoor"},{id:"z-baghdad-alley",kind:"corridor",priority:2,a:[204,268],b:[252,412],width:12,speedMult:.78,heatMult:.9,shadeMode:"covered"},{id:"z-sultan-side",kind:"corridor",priority:2,a:[426,374],b:[516,356],width:13,speedMult:.82,heatMult:.9,shadeMode:"covered"}],spots:[{id:"ice-kopi",kind:"cool",name:"南洋冰咖啡档",sound:"tea-sip",note:"抿一口南洋冰咖啡，风也来了。",x:254,y:214,radius:11,dwellCost:14,heatReset:!0,heal:4,uses:1}],indoorCutaways:[{id:"arab-arcade",street:"织物穿堂",a:[192,128],b:[284,126],width:15,center:[238,127],size:[92,54],buildingIds:["arcade-block"]}],buildings:[{id:"mosque-main",landmarkId:"sultan-mosque",style:"landmark",x:366,y:39,w:74,d:44,angle:.36,height:82,baseHeight:0,side:0},{id:"heritage-palace",landmarkId:"malay-heritage",style:"landmark",x:591,y:277,w:56,d:54,angle:-.22,height:54,baseHeight:0,side:3},{id:"textile-house",landmarkId:"arab-textiles",style:"landmark",x:102,y:22,w:58,d:42,angle:.32,height:42,baseHeight:0,side:0},{id:"bazaar-hall",landmarkId:"baghdad-bazaar",style:"landmark",x:376,y:514,w:72,d:44,angle:-.18,height:46,baseHeight:0,side:2},{id:"haji-cafe-blk",landmarkId:"haji-cafe",style:"landmark",x:88,y:493,w:46,d:36,angle:.24,height:38,baseHeight:0,side:1},{id:"arcade-block",x:238,y:127,w:92,d:54,height:32,baseHeight:14,angle:0}],covers:[{id:"bussorah-tent-1",kind:"awning",x:402,y:196,w:30,d:22,angle:.42,height:15},...[[108,102,12,7,.35,5],[82,217,40,20,.68,10],[165,69,30,28,1.22,48],[316,81,30,18,.08],[259,215,48,40,0],[336,170,32,24,.55,20],[340,108,28,18,.92],[262,332,50,32,0],[192,384,38,32,.91],[268,299,32,16,-1.08],[313,378,36,16,-1.08],[344,444,32,16,-1.08],[313,474,38,18,0],[223,451,23,16,0,36],[309,232,36,18,-.32],[470,285,36,18,-.32],[478,105,32,20,0,62],[523,164,36,24,0,65],[500,135,60,32,-1,62],[545,205,44,30,-.9,52],[410,426,14,10,.9,45],[357,351,38,20,-.32],[377,333,45,22,-.2,30],[432,339,46,21,-.2,17],[311,328,42,18,-.2,21]].map(([i,e,t,n,s,r=15],o)=>({id:"cloth-"+o,kind:"awning",x:i,y:e,w:t,d:n,angle:s,height:r})),{id:"palm-1",kind:"tree",x:374,y:154,size:11},{id:"palm-2",kind:"tree",x:438,y:244,size:11},{id:"istana-banyan",kind:"tree",x:528,y:342,size:17}],movers:[{id:"parasol-bussorah",kind:"umbrella",asset:"peacock",radius:12,height:14,waypoints:[[366,186],[442,208]],speed:16.5,pauseAtEnds:1.4,phaseOffset:2.4},{id:"parasol-baghdad",kind:"umbrella",asset:"scarlet",radius:11.5,height:14,waypoints:[[274,324],[336,408]],speed:15.5,pauseAtEnds:1.3,phaseOffset:5.1}],props:[],ambientCrowd:[]};var r1=[...Array.from({length:5},(i,e)=>[416+e*14.25,78+e*26.4,-1.076,[2,0,1,2,0][e],[1.03,.89,.98,.9,1.05][e],1,1]),...Array.from({length:4},(i,e)=>[215+e*25.5,105,0,[2,1,0,2][e],.94,.85,.51]),...Array.from({length:5},(i,e)=>[176+e*30,42,.05,[0,2,1,2,0][e],1.08,1,1]),[306,165,Math.PI/2,1,.85,.56,.72],[275,164,Math.PI/2,2,.94,.87,.97]],o1=[[411,29,.94],[422,20,.8],[432,72,.95],[329,47,.8],[297,61,.81],[456,65,1.18],[326,97,.53],[320,156,.67],[286,151,.93]],Is=$n.covers.slice(),Bp=$n.buildings.map(i=>i.id==="mosque-main"?{...i,height:30}:i);function zp(i,e,t){return(n,s)=>[i+n*Math.cos(t)+s*Math.sin(t),e+s*Math.cos(t)-n*Math.sin(t)]}var Tu=Bp[0],Wc=zp(Tu.x,Tu.y,Tu.angle);function Xc(i,[e,t],n,s,r){let o=Array.from({length:16},(a,c)=>[e+n*Math.cos(c*Math.PI/8),t+n*Math.sin(c*Math.PI/8)]);Is.push({id:i,kind:"drum",x:e,y:t,baseHeight:s,height:r,points:o})}Xc("drum",Wc(0,-1),17.7,30,48);for(let[i,e,t]of[[48,53,14.9],[53,60,16.6],[60,64,14.5],[64,67,11],[67,70,7],[70,73,3.5],[73,82,1]])Xc("dome-"+i,Wc(0,-1),t,i,e);for(let i of[-1,1])Xc("spire-"+i,Wc(33*i,14),2.6,29,53),Xc("pier-"+i,Wc(12*i,18),2.45,29,44);for(let[i,[e,t,n,s,r,o,a]]of r1.entries()){if(i>=5&&i!==8&&i!==14)continue;let c=zp(e,t,n);for(let[l,h,u,f,d]of[["wall",-4,23,0,28],["gallery",10,6,15,28],["tiles",-1,34,28,30],["ridge",-1,15,30,35],["cloth",15.5,5+s*.5,14,16]]){let[m,x]=c(15*o,h*a);Is.push({id:"shop-"+i+"-"+l,kind:"roof",x:m,y:x,angle:n,w:30*o,d:u*a,baseHeight:f*r,height:d*r})}}for(let[i,[e,t,n]]of o1.entries())i===5||i===8||Is.push({id:"canopy-"+i,kind:"crown",x:e,y:t,r:17*n,height:24*n,h:13*n});for(let i of["cloth-16","cloth-18"])Is[Is.findIndex(e=>e.id===i)]=Is.pop();var Au={...$n,buildings:Bp,covers:Is};function kp(i){let{a:[e,t],b:[n,s]}=i.find(g=>g.id==="garden"),r=n-e,o=s-t,a=Math.atan2(r,o),c=e+.78*r,l=t+.78*o,h=1.68,u=11.3,f=h*Math.cos(a),d=h*Math.sin(a),m=[];function x(g,p){let _=[-p,p].flatMap(v=>g.map(([T,S])=>[c+T*f+v*d,l-T*d+v*f,S*h])),y=Lh(_.map(([v,T])=>[v,T]));m.push({kind:"arch",id:"garden-gate-"+m.length,vertices:_,points:y,height:Math.max(..._.map(v=>v[2]))})}for(let g of[-1,1]){let p=(y,v)=>[g*(u+v)*(1-y*y),11.68+(11.2+v)*y*(1.12-.12*y)],_=(y,v)=>[[g*(u-v),y],[g*(u+v),y]];for(let[y,v,T,S]of[[0,3.36,1.46,1.56],[3.36,11.68,1.18,1.2]])x([..._(y,T),..._(v,T).reverse()],S);for(let y=0;y<16;y++){let v=y/16,T=(y+1)/16;x([p(v,-1.18),p(v,1.18),p(T,1.18),p(T,-1.18)],1.2)}}return{x:c,y:l,angle:a,scale:h,halfSpan:u,covers:m}}var Eu=Au.buildings.map((i,e)=>({...i,height:[30,35,31,31,29,28][e]})),Vp=[...$n.walkables.map(qi),...Eu.map(kc)];function Hp(i,e){return i.some(([t,n],s)=>{let[r,o]=i[(s+1)%i.length],a=([c,l])=>(c-t)*(o-n)-(l-n)*(r-t);return Math.min(...e.map(a))>Math.max(...i.map(a))||Math.max(...e.map(a))<Math.min(...i.map(a))})}function Ru(i){let e=kc(i);return Vp.some(t=>!Hp(e,t)&&!Hp(t,e))?!1:(Vp.push(e),!0)}var Gp=Au.covers.filter(i=>i.kind==="drum"),a1=new Set([2,4,14,16,17,18,19].map(i=>"cloth-"+i)),Ar=$n.covers.map(i=>a1.has(i.id)?Gp.shift():i.id==="cloth-0"?{...i,x:119,y:99,w:16,d:10,height:13}:i.kind==="awning"?{...i,height:Math.min(21,Math.max(13,i.height))}:i);Ar.push(...Gp);function qc(i,e,t,n,s,r,o,a){Ar.push({kind:"roof",id:i,x:e,y:t,w:n,d:s,angle:r,baseHeight:o,height:a})}for(let i of Eu.slice(1)){let e=i.height;qc(i.id+"-ridge",i.x,i.y,i.w*.92,i.d*.52,i.angle,e,e+(e===35?11:6))}var wr=[],Tr=[],Yc=[];function c1(i,e,t,n,s,r,o,a){if(!Ru({x:i,y:e,w:n,d:s,angle:t}))return;let c="row-"+(wr.length+Yc.length);if(a){Yc.push({x:i,y:e,angle:t});return}wr.push({x:i,y:e,w:n,d:s,h:r,angle:t,style:o}),qc(c,i,e,n,s,t,0,r),qc(c+"-ridge",i,e,n,s*.48,t,r,1.22*r);let l=s*.56;qc(c+"-blind",i+Math.sin(t)*l,e+Math.cos(t)*l,n,s*.16,t,r*.47,r*.55)}var Cu=$n.walkables.filter(i=>i.a&&i.id!=="arab-arcade"),l1=[{a:[392,78],b:[504,286],width:0,id:"promenade"},...Cu];for(let{a:i,b:e,width:t,id:n}of l1){let s=Fo(i,e),r=Math.atan2(i[1]-e[1],e[0]-i[0]),o=t<=13&&t>0,a=Math.max(1,Math.round(s/(o?21:29))),c=s/a;for(let l of[-1,1])for(let h=0;h<a;h++){let u=c*(h+.5),f=o?17:25,d=l*(t/2+f/2+1),m=i[0]+u*Math.cos(r)+d*Math.sin(r),x=i[1]-u*Math.sin(r)+d*Math.cos(r);if(m>475&&x<430||m>375&&x>400||n==="garden"||n==="palace-wall")continue;let g=(h+(l===1?1:0)+n.length)%3,p=o?["Bird","Sun","Wave"][g]:x>265?["Spice","Wave","Bay1"][g]:n==="promenade"?["Bay2","Bay0","Bay1"][g]:["Loom","Bay0","Spice"][g],_=n==="arab-st-0"&&(l<0?h===2:h===4||h===5)||n==="arab-west"&&l<0&&h===3;c1(m,x,r+(l>0?Math.PI:0),c-.25,f,(o?18:25)+g*2,p,_)}}for(let i of $n.zones.filter(e=>e.shadeMode==="covered")){let[e,t]=i.a,[n,s]=i.b;Ar.push({kind:"awning",id:i.id+"-silk",x:(e+n)/2,y:(t+s)/2,w:Fo(i.a,i.b),d:i.width+2,angle:Math.atan2(t-s,n-e),height:15})}for(let i=0;i<14;i++)for(let e=0;e<16;e++){let t=5+e*40+10*Math.sin(e+i*7),n=3+i*39+11*Math.cos(2*e+i);if((e+i*7)%4===0||!Ru({x:t,y:n,w:21,d:21,angle:0}))continue;let s=.61+.38*(1+Math.sin(e*5+i))/2;Tr.push({x:t,y:n,s}),Ar.push({kind:"crown",id:"grove-"+Tr.length,x:t,y:n,r:17*s,h:13*s,height:24*s})}var Iu=[];for(let{a:i,b:e,width:t}of Cu){let n=Fo(i,e),s=(e[0]-i[0])/n,r=(e[1]-i[1])/n;for(let o of[-1,1])for(let a=8;a<n;a+=14){let c=o*(t/2+7),l=i[0]+s*a-r*c,h=i[1]+r*a+s*c;Ru({x:l,y:h,w:12,d:12,angle:0})&&Iu.push([l,h])}}var h1={"parasol-bussorah":[[374,82],[376,99],[382,112],[394,128],[401,144],[407,165]],"parasol-baghdad":[[254,253],[264,234],[278,220],[290,217],[304,221],[330,231],[356,238]]},u1=$n.movers.map(i=>({...i,waypoints:h1[i.id]})),Ii=kp(Cu);Ar.push(...Ii.covers);var xw={...$n,buildings:Eu,covers:Ar,movers:u1,status:"playable"};function Wp(i,e,t){let n=new cs,s=new as;n.background=new Be(16777215);let r=new $t(2048,2048,{depthBuffer:!1}),o=new $t(512,512,{depthBuffer:!1}),a=new Te,c=new ut,l={slope:{value:t},windowUV:{value:c}},h=new Yt({side:Tt,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      gl_Position=vec4((p.xz+p.y*slope-windowUV.xy)*(2./windowUV.z)-1.,0.,1.);
    }`,fragmentShader:"void main(){gl_FragColor=vec4(0.,0.,0.,1.);}"}),u=new Yt({side:Tt,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
    varying vec3 centre,extent;
    varying vec2 axis;
    void main(){
      centre=modelMatrix[3].xyz;
      extent=abs(position);
      axis=modelMatrix[0].xz;
      vec3 p=(modelMatrix*vec4(position+.01*sign(position),1.)).xyz;
      gl_Position=vec4((p.xz+p.y*slope-windowUV.xy)*(2./windowUV.z)-1.,0.,1.);
    }`,fragmentShader:`uniform vec2 slope; uniform vec4 windowUV;
    varying vec3 centre,extent;
    varying vec2 axis;
    void main(){
      mat2 local=mat2(axis.x,-axis.y,axis.y,axis.x);
      vec2 p=local*(gl_FragCoord.xy*windowUV.w+windowUV.xy-centre.xz);
      vec2 d=local*slope;
      if(abs(d.x)<1e-8)d.x=1e-8;
      if(abs(d.y)<1e-8)d.y=1e-8;
      vec2 a=(p-extent.xz)/d,b=(p+extent.xz)/d;
      vec2 lo=min(a,b),hi=max(a,b);
      if(max(max(lo.x,lo.y),centre.y-extent.y)>min(min(hi.x,hi.y),centre.y+extent.y))discard;
      gl_FragColor=vec4(0.,0.,0.,1.);
    }`});function f(T,S){let E=new Ve(T,h);return E.name=S,E.frustumCulled=!1,n.add(E),E}let d=new wt,m=[],x=[],g=[[],[],[],[]];for(let{kind:T,vertices:S}of i.covers)if(T==="arch")for(let E of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]){let D=m.length/3;for(let b of E){let[M,C,R]=S[b];m.push(M,R,C),E.forEach((P,U)=>g[U].push(...S[P]))}x.push(D,D+1,D+2,D,D+2,D+3)}x.length&&(d.setAttribute("position",new rt(m,3)),g.forEach((T,S)=>d.setAttribute("p"+S,new rt(T,3))),d.setIndex(x),f(d,"garden-gate").material=new Yt({side:Tt,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
      attribute vec3 p0,p1,p2,p3;
      varying vec2 a,b,c,d;
      vec2 projectFace(vec3 p){return p.xy+p.z*slope-windowUV.xy;}
      void main(){
        a=projectFace(p0);b=projectFace(p1);c=projectFace(p2);d=projectFace(p3);
        vec2 lo=min(min(a,b),min(c,d))-.01,hi=max(max(a,b),max(c,d))+.01;
        int i=gl_VertexID%4;
        vec2 corner=vec2(i==1||i==2?hi.x:lo.x,i>=2?hi.y:lo.y);
        gl_Position=vec4(corner*(2./windowUV.z)-1.,0.,1.);
      }`,fragmentShader:`uniform vec4 windowUV;
      varying vec2 a,b,c,d;
      float edge(vec2 p,vec2 q){
        vec2 r=gl_FragCoord.xy*windowUV.w-p;
        return (q.x-p.x)*r.y-(q.y-p.y)*r.x;
      }
      void main(){
        vec4 sides=vec4(edge(a,b),edge(b,c),edge(c,d),edge(d,a));
        if(any(lessThan(sides,vec4(0.)))&&any(greaterThan(sides,vec4(0.))))discard;
        gl_FragColor=vec4(0.,0.,0.,1.);
      }`}));for(let T of[...i.level.buildings,...i.covers]){let{kind:S,x:E,y:D,height:b,angle:M=0,w:C,d:R,h:P,r:U,baseHeight:O=0}=T;if(S!=="arch")if(i.profiles[S]){let B=new us(i.profiles[S].map(([k,K])=>new Te(k,K)),10),te=f(B,S);te.scale.set(U,P,U),te.position.set(E,b,D)}else if(S==="drum")f(new so(T.points[0][0]-E,T.points[0][0]-E,b-O,T.points.length),T.id).position.set(E,(b+O)/2,D);else if(S==="awning"){let B=f(new gt(C,R),T.id);B.rotation.set(-Math.PI/2,M,0,"YXZ"),B.position.set(E,b,D)}else{let B=f(new cn(C,b-O,R),T.id);B.material=u,B.position.set(E,(b+O)/2,D),B.rotation.y=M}}for(let T of i.level.zones.filter(S=>["indoor","covered"].includes(S.shadeMode))){let S=new ti(qi(T).map(([E,D])=>new Te(E,D)));f(new _i(S),T.id).rotation.x=Math.PI/2}let p=i.level.movers.map(T=>{let S=f(new mn(T.radius,24),T.id);return S.rotation.x=Math.PI/2,S});n.updateMatrixWorld(!0);let _=n.children.slice(0,n.children.length-p.length).map(T=>[T,new Ct().setFromObject(T)]);function y(T,S,E){p.forEach((D,b)=>{let M=i.level.movers[b],C=i.evaluateMover(M,T);D.position.set(C.x,M.height,C.y)}),c.set(-128,-128,1024,1024/r.width),e.setRenderTarget(r),e.render(n,s),a.set(Math.floor(S)-16,Math.floor(E)-16),c.set(a.x,a.y,32,32/o.width);for(let[D,{min:b,max:M}]of _){let C=b.y*t.x,R=M.y*t.x,P=b.y*t.y,U=M.y*t.y;D.visible=b.x+Math.min(C,R)<=a.x+32&&M.x+Math.max(C,R)>=a.x&&b.z+Math.min(P,U)<=a.y+32&&M.z+Math.max(P,U)>=a.y}e.setRenderTarget(o),e.render(n,s);for(let[D]of _)D.visible=!0;e.setRenderTarget(null)}function v(){let T=new Uint8Array(16777216);return e.readRenderTargetPixels(r,0,0,2048,2048,T),T}return{survey:n,project:y,read:v,mask:r.texture,origin:a,detail:o.texture,dispose(){r.dispose(),o.dispose()}}}var Zc=new WeakMap;function qp(i,e,t){let[n,s,r]=t.children;return n.position.y=16.75,n.scale.set(e.radius,e.asset==="scarlet"?.62:1,e.radius),r.position.x=2.1,Zc.has(i)||Zc.set(i,new Map),Zc.get(i).set(e,{bow:s,staff:r}),t}var Pi={side:1.78,forward:2.45,height:8.92};function Yp(i,e,t,n){let s=Zc.get(i)?.get(e.m);if(!s)return;let{bow:r,staff:o}=s,a=Math.cos(t.yaw),c=Math.sin(t.yaw),l=t.x-n.x+e.size*(Pi.side*a+Pi.forward*c),h=t.z-n.y+e.size*(Pi.forward*a-Pi.side*c);o.position.set(l,0,h),o.rotation.y=r.rotation.y=Math.atan2(-h,l),r.scale.x=(Math.hypot(l,h)+1.9)/4}var Xp=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function Zp(i,e,t,n,s,r,o,a){let{size:c}=e,{x:l,y:h,yaw:u,distance:f,gait:d}=t,m=o?r-o.time:1/0;(m<0||m>.15)&&(o=null);let x=Math.hypot(a.side,a.forward),g=u-Math.atan2(a.forward,a.side),p=Math.hypot(n-l,s-h),_=1-ot.smoothstep(p,5,14),y=c*ot.lerp(x,5.4,_),v=Math.max(y,4.94+1.65*c-p),T=o?.point??[l-x*c*Math.cos(g),h+x*c*Math.sin(g)],S=-1/0,E=g;if(_>0)for(let W of[0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8]){if(S>=7-.52*Math.abs(W))break;let re=g+W*_,ve=l-v*Math.cos(re),be=h+v*Math.sin(re);if(!i.walkable([ve,be])||!o&&!i.clear(T,[ve,be]))continue;let Ne=Math.min(7,Math.hypot(ve-n,be-s)),Fe=o?Xp(o.angle,re):0,he=re-Fe*.5,de=Math.hypot(l-v*Math.cos(he)-n,h+v*Math.sin(he)-s),Se=Math.cos(re-.2),Re=Math.sin(re-.2),Ie=ve-l+c*(Pi.side*Se+Pi.forward*Re),ze=be-h+c*(Pi.forward*Se-Pi.side*Re),$e=1+1.9/Math.hypot(Ie,ze),V=Math.hypot(l+Ie*$e-n,h+ze*$e-s),Ze=Ne-.52*Math.abs(W)-.4*Math.abs(Fe)-Math.max(0,5.8-de)-Math.max(0,6.6-V)*ot.smoothstep(p,1,4);Ze>S&&(S=Ze,E=re)}let D=E,b=v;if(o){let W=t.walking||o.walking?2:4.8;D=o.angle+ot.clamp(Xp(o.angle,E),-W*m,W*m),b=o.r+ot.clamp(v-o.r,-6*m,6*m)}let M=[l-b*Math.cos(D),h+b*Math.sin(D)];if(o){let W=Math.hypot(M[0]-T[0],M[1]-T[1]);if(W>27*m)for(let re=0;re<2;re++)M[re]=ot.lerp(T[re],M[re],27*m/W)}let C=i.slide(T,M),R=l-C[0],P=C[1]-h;D=Math.atan2(P,R),b=Math.hypot(R,P);let U=C[0]-T[0],O=C[1]-T[1],B=Math.hypot(U,O),te=o?o.step+B*.62:f*.62,k=D-.2,K=o&&B>.001?Math.atan2(U,O)-k:0;return{time:r,point:C,angle:D,r:b,walking:t.walking,x:C[0],z:C[1],step:te,hand:Pi,yaw:k,gait:o&&m?Math.min(1,B/(m*12)):d,forward:Math.cos(K),lateral:Math.sin(K)}}var f1=[[372,196],[383,218],[86,97],[119,118],[127,94],[304,103],[322,97],[316,164],[331,139],[193,409],[291,303],[308,414],[319,434],[363,440],[280,447],[206,449],[235,441],[251,445],[496,256],[402,444],[420,415],[251,430],[431,357],[441,389],[533,379]],d1={"cloth-7":[0,0,7,0],"cloth-8":[0,2,2,0],"cloth-21":[0,0,11,0],"cloth-22":[0,0,0,17],"cloth-23":[0,12,0,0],"cloth-24":[0,17,0,0]};function Kp(i,e,t,n,s){let r=f1.map(([o,a])=>({p:new z(o,24,a),name:"Stay"}));return i.updateMatrixWorld(!0),i.traverse(o=>{if(!(!o.isMesh||o.name!=="ArabTiles"))for(let a of[-12,0,12])for(let c of[-15,15]){let l=new z(a,0,c).applyMatrix4(o.matrixWorld);l.y>17.7&&r.push({p:l,name:o.name})}}),(o,a)=>{let c=[],l=[];function h(m,x,g,p,_=.64){let y=m.clone().lerp(x,.5);y.y-=Math.min(_,Math.max(0,y.y-17.5)),c.push(new fs(new yi(m,y,x),8,.115,5)),l.push([g,p])}function u(m,x,g,p){let _=a(x,0,g).sub(a(0,0,0)).normalize(),y=1/0,v;for(let T of r){let S=T.p.clone().sub(m);if(o.id==="bussorah-tent-1"&&T.p.z<178||(o.id==="cloth-5"||o.id==="cloth-6")&&T.p.x>361)continue;let E=S.length()+3*Math.max(0,-S.dot(_));E<y&&(v=T,y=E)}v.name==="Stay"&&!v.post&&(v.post=t(["Stay"],v.p.x,v.p.z,0,1,1.2,1)),h(m,v.p,p,v.name)}let f;if(o.id.endsWith("-silk")){let m=o.id==="z-haji-narrow-silk",x=m?3.25:0,g=Math.ceil(o.w/23),p=(o.w-x)/g,_=o.d/2,y=20.96,v=[],T=[];for(let S=0;S<=g;S++){let E=x+S*p-o.w/2;if(v.push(e.get("Pennants").geometry.clone().scale(p/21.32,1,_/7).translate(E,2.5,0)),S<g){let D=m?S%2?"SilkLeaf":"SilkSun":"Voile",b=e.get(D).geometry.clone();m&&S%2&&b.rotateY(Math.PI),T.push(b.scale(p/21.32,1,_/7).translate(E+p/2,2.5,0))}for(let D of[-1,1]){let b=a(E,y,D*_);(!S||S===g||S%2===0)&&u(b,S?S===g?1:0:-1,D,"Bunting"),S<g&&h(b,a(E+p,y,D*_),"Bunting","Bunting",1.36)}}f=t(["Pennants",m?"SilkSun":"Voile"],o.x,o.y,o.angle),f.position.y=y-21.96,f.name="Bunting";for(let[S,E]of[v,T].entries()){let D=f.children[S];D.name=S?"Drape":"Bunting",D.geometry=Es(E),n(D,S?m?.76:.16:1);for(let b of E)b.dispose()}}else{let[m,x,g,p]=d1[o.id]||[0,0,0,0],_=o.w-m-x,y=o.d-g-p,v=(m-x)/2,T=(g-p)/2,S=o.height>=20?.55:.4,E=a(v,Math.max(17.35-S*17.3,o.height-S*19.6),T),D=y/19.1;f=t(["Silk"],E.x,E.z,o.angle,_/26,S,D),f.position.y=E.y;let b=f.children[0];n(b,1);let M=o.x<310?o.y<250?10020607:16766585:o.y>320?16764589:16777215;b.material.color.set(M);let C=o.id==="bussorah-tent-1";if(o.id==="cloth-6"||C){b.geometry=b.geometry.clone();let R=b.geometry.attributes.color;for(let P=0;P<R.count;P++)if(R.getY(P)<.2){let U=R.getX(P);C?R.setXYZ(P,.02*U,.24*U,.16*U):R.setXYZ(P,.035*U,.42*U,.4*U)}}for(let R of[-1,1])for(let P of[-1,1])u(a(v+R*_*.495,E.y+S*18.7,T+P*D*8.91),R,P,"Silk")}let d=new Ve(Es(c),s);d.name="StreetRig",d.userData.hosts=l,d.userData.cover=o.id,f.updateMatrix(),d.geometry.applyMatrix4(f.matrix.clone().invert()),f.add(d);for(let m of c)m.dispose()}}var jp=[{role:"shop",x:61,z:222,dx:29,dz:-82},{role:"walk",x:69,z:243,dx:117,dz:-16},{role:"shop",x:82,z:211,dx:89,dz:-72},{role:"sell",x:104,z:226,yaw:-.8},{role:"walk",x:113,z:75,dx:-39,dz:104},{role:"shop",x:127,z:68,dx:89,dz:74},{role:"walk",x:67,z:84,dx:43,dz:-18},{role:"shop",x:289,z:127,dx:26,dz:7},{role:"walk",x:132,z:234,dx:108,dz:-14},{role:"sell",x:245,z:207,yaw:1},{role:"walk",x:236,z:194,dx:22,dz:51},{role:"shop",x:268,z:211,dx:69,dz:-32},{role:"walk",x:249,z:86,dx:98,dz:-8},{role:"shop",x:367,z:73,dx:61,dz:-32},{role:"walk",x:350,z:161,dx:6,dz:-69},{role:"shop",x:372,z:92,dx:38,dz:70},{role:"walk",x:367,z:156,dx:52,dz:103},{role:"sell",x:385,z:185,yaw:-1.9},{role:"shop",x:434,z:182,dx:40,dz:83},{role:"walk",x:302,z:232,dx:125,dz:41},{role:"shop",x:471,z:282,dx:71,dz:24},{role:"walk",x:551,z:274,dx:5,dz:75},{role:"walk",x:62,z:257,dx:41,dz:87},{role:"shop",x:109,z:363,dx:11,dz:85},{role:"sell",x:120,z:465,yaw:1.6},{role:"walk",x:139,z:447,dx:80,dz:-104},{role:"shop",x:152,z:454,dx:87,dz:-37},{role:"walk",x:165,z:470,dx:65,dz:3},{role:"walk",x:254,z:268,dx:42,dz:80},{role:"shop",x:242,z:336,dx:118,dz:24},{role:"walk",x:264,z:420,dx:86,dz:50},{role:"shop",x:351,z:442,dx:13,dz:27},{role:"walk",x:374,z:461,dx:46,dz:-74},{role:"shop",x:400,z:464,dx:94,dz:-31},{role:"shop",x:84,z:237,dx:56,dz:-7,shift:0},{role:"walk",x:61,z:249,dx:38,dz:88,shift:.5},{role:"walk",x:145,z:463,dx:57,dz:4,shift:0},{role:"shop",x:494,z:298,dx:28,dz:31,shift:1},{role:"walk",x:374,z:139,dx:16,dz:37,shift:.7}];var p1={"sultan-mosque":{parts:["Ivory","Bottle","Gilt","Filigree"],height:77},"malay-heritage":{parts:["Istana"],height:46,angle:-Math.PI/2,scale:[.9642857142857143,1,1.037037037037037]},"arab-textiles":{parts:["Textiles"],height:36},"baghdad-bazaar":{parts:["Bazaar"],height:38,angle:Math.PI},"haji-cafe":{parts:["Cafe"],height:34}};function Jp(i,e){let t=p1[i.landmarkId];if(!t)throw Error("Unknown Gelam facade "+i.landmarkId);let n=e(t.parts,i.x,i.y,i.angle+(t.angle||0));return t.scale&&n.scale.set(...t.scale),n.name=i.landmarkId,n.children.forEach(s=>s.layers.enable(1)),Object.assign(n.userData,{width:i.w,height:t.height}),n}var m1=new Map([[0,5],[24,5.5],[25,3.5],[36,1],[46,3.5]]);function $p({x:i,y:e,w:t,d:n,h:s,angle:r,style:o},a,c,l){let h,u,f=!1;if(o==="Bay0"&&i<50&&e>180&&e<210){let d=n*.15;h=c([o,"ArabReturn","Valance0"],i-t/2*Math.cos(r)-d*Math.sin(r),e+t/2*Math.sin(r)-d*Math.cos(r),r,t/30,s/29,n*.7/30),u=c(["ArabTiles"],i-Math.sin(r)*n/30,e-Math.cos(r)*n/30,r,t/30,s/29,n/27),u.position.y=s*29.8/29}else if(n===17&&i<105&&e>250&&e<315){let d=n*.21;if(h=c(["Bali"+o,"BaliBack"],i-d*Math.sin(r),e-d*Math.cos(r),r,t/30,s/28,n*.58/26),e<270&&(h.translateX(2.65),h.scale.x=(t-5.3)/30),e<280){let m=l("BaliEnd").clone();m.position.x=r>0?15:-15,m.castShadow=m.receiveShadow=!0,h.add(m)}u=c(["ArabTiles"],i,e,r,t/30,s/28,n/29),u.position.y=s}else{let d=m1.get(a)||0,m=a===36?5:0,x=n*(n===17?.57:.68)-m,g=(n-x)/2-m;h=c(["Front"+o],i,e,r,(t-d)/30,s/28,x/26),h.name=h.children[0].name=o,h.translateX(d/2).translateZ(-g);let _=e<64&&i>118&&i<246&&Math.cos(r)>0?n/32:a===22||a===47?n/31:n/29;u=c(["ArabTiles"],i,e,r,t/30,s/28,_),u.position.y=s,f=!0}return h.attach(u),{shop:h,roof:u,decorate:f}}function Qp(i,e,t){let n=e.level.bonusStops[0],s=t(["LampStand","LampBrass","LampGlass"],n.x+14,n.y-13),[,r,o]=s.children;for(let u of s.children)u.castShadow=!1;o.material=o.material.clone(),o.material.emissive.setHex(3217157),o.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * .65;`)};let a=s.localToWorld(new z(0,7.95,0)),c=new Ve(new gt(13,13),new je({map:As(),color:4071187,transparent:!0,opacity:.8,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(a.x,.1,a.z);let l=new ti;for(let u=0;u<16;u++){let f=u*Math.PI/8,d=u%2?2.64:4.6;u?l.lineTo(d*Math.cos(f),d*Math.sin(f)):l.moveTo(d,0)}l.closePath();let h=new bt;h.name=n.asset,h.position.set(n.x,.14,n.y);for(let[u,f,d]of[[new mn(5.3,40),1528448,0],[new _i(l),16770437,.025],[new mn(1.34,8),15092775,.05]]){let m=new Ve(u,new je({color:f,toneMapped:!1}));m.position.y=d,m.rotation.x=-Math.PI/2,h.add(m)}return i.add(c,h),{target(u,f){if(h.visible&&u.distanceToPoint(a)<=Math.max(5,22*f))return e.point(n)},update(u){h.visible=r.visible=o.visible=!u.bonusIds.includes(n.id)}}}var Uu={};Cr(Uu,{decorate:()=>M1,framing:()=>y1,poses:()=>g1,sky:()=>v1,special:()=>x1,textures:()=>_1});var Pu="portrait-2",Lu="portrait-3",Kc="ch02-portrait-1",em="ch02-portrait-2",Du="ch02-portrait-3",g1={"sultan-mosque":[Du,Lu,Pu],"malay-heritage":[Pu,Du,Kc],"arab-textiles":[Kc,Lu,em],"baghdad-bazaar":[Du,Kc,Pu],"haji-cafe":[em,Kc,Lu]};function x1({drink:i}){if(i)return"portrait-kopi"}var v1="sky-gelam",y1={"sultan-mosque":{width:.9,height:.834,shift:.014,foot:.863,inset:.258,scale:.462,wideInset:.193,wideShift:.096},"malay-heritage":{width:.889,height:.801,shift:.029,foot:.819,inset:.218,scale:.471,wideInset:.178},"arab-textiles":{width:.858,height:.816,shift:.003,foot:.774,inset:.223,scale:.461,wideInset:.169,wideShift:.03,wideWidth:.728,yaw:-.051},"baghdad-bazaar":{width:.863,height:.84,shift:.003,foot:.728,inset:.235,scale:.477,wideInset:.216,yaw:.058},"haji-cafe":{width:.817,height:.823,shift:.014,foot:.795,inset:.21,scale:.462,wideInset:.188,yaw:.034}},tm={"sultan-mosque":[["frond",.068,.078,.18],["hibiscus",.977,.821,.161]],"malay-heritage":[["frond",.932,.126,-.228],["frond",.993,.117,-.161]],"arab-textiles":[["brass",.928,.121,.096],["hibiscus",.026,.958,.155]],"baghdad-bazaar":[["brass",.065,.146,.114],["brass",.166,.075,.07],["frond",.96,.04,-.14]],"haji-cafe":[["frond",.064,.09,.197],["hibiscus",.035,.904,.205]]};function _1(i){return tm[i].map(([e])=>"gelam-"+e)}function M1({id:i,prints:e,aspect:t,inset:n,tall:s}){for(let[r,o,a,c]of tm[i]){let l=e.texture("gelam-"+r),h=Math.abs(c)*t*l.image.height/l.image.width,u=s||r==="hibiscus"?0:i==="arab-textiles"?.051:i==="baghdad-bazaar"?.06:0,f=n(l,o+(r==="hibiscus"&&o>.5?.018:0),a-u,Math.abs(c),h,r==="hibiscus"?8:4);f.scale.x=Math.sign(c)}}var b1=new Map([[16,[14852418,16762195,1926514]],[17,[2461060,8899991,612201]],[18,[14994610,16772820,6254722]],[19,[14117232,15833240,7948133]],[20,[4816536,6731198,1399666]]]),S1={Sun:[15968319,8671608],Wave:[14970726,1658970],Bird:[1605268,8830888]};function w1(i,e,t,n,s){let[r,o,a]=e.map(f=>new Be(f)),c=t.attributes.color;for(let[f,d]of S1[i].entries()){let[m,x,g]=[16,8,0].map(_=>((d>>_&255)/255)**2.18),p=f?a:o;for(let _=0;_<n;_++){let y=c.getX(_),v=c.getY(_),T=c.getZ(_),S=(y+v+T)/(m+x+g);Math.max(Math.abs(y-S*m),Math.abs(v-S*x),Math.abs(T-S*g))<.005&&c.setXYZ(_,p.r*S,p.g*S,p.b*S)}}let l=s.geometry,h=new wt;h.setIndex(l.index);for(let[f,d]of Object.entries(l.attributes))h.setAttribute(f,f==="color"?d.clone():d);s.geometry=h;let u=h.attributes.color;for(let f=0;f<u.count;f++){let d=u.getX(f),m=u.getY(f);if(d>2*m){let x=Math.min(1.18,(d+m)*1.27);u.setXYZ(f,Math.min(1,r.r*x),Math.min(1,r.g*x),Math.min(1,r.b*x))}}}var T1={cast:jp,passing:{gap:7.3,max:9,speed:18},staff:{carry:Zp,placeStaff:Yp,size:i=>i.asset==="scarlet"?.81:.96}};async function A1({root:i,game:e,art:t,renderer:n,solarSlope:s,material:r}){let o=new Map,a=[],c=[];t.texture("stone");let l=e.level,h=Tr.filter(U=>U.x<10&&U.y>180&&U.y<300);if(await Promise.all(t.group.models.filter(U=>U!=="actors").map(U=>t.model(U,O=>O.traverse(B=>{if(B.isMesh){if(o.has(B.name))throw Error("Duplicate model part "+B.name);o.set(B.name,B)}})))),!t.live())return;let u=Wp(e,n,s),f=u.mask,d=new z,m=new z;function x(U,O){let B=U.material=U.material.clone();Object.assign(B,{transparent:!0,depthWrite:!1,opacity:O,side:wn}),B.onBeforeCompile=te=>{te.uniforms.focus={value:d},te.fragmentShader=`uniform vec3 focus;
`+te.fragmentShader.replace("#include <opaque_fragment>",`
        float radius=length((vViewPosition.xy+focus.xy)*vec2(1.,.74));
        diffuseColor.a*=mix(.22,1.,smoothstep(4.8,11.,radius));
        #include <opaque_fragment>`)}}function g(U){let O=new Uint8Array(4194304);for(let ve=0;ve<O.length;ve++){let be=(ve%2048+.5)/2-128,Ne=((ve>>11)+.5)/2-128;be>=0&&be<630&&Ne>=0&&Ne<550&&e.walkable([be,Ne])&&(O[ve]=255)}let B=new vi(O,2048,2048,Xi);B.magFilter=B.minFilter=Vt,B.needsUpdate=!0;let te=U.material,k=document.createElement("canvas");k.width=k.height=1024;let K=k.getContext("2d");K.fillStyle="#fff",K.fillRect(0,0,1024,1024),K.filter="blur(7px)";for(let ve of a)K.setTransform(1,0,0,1,128,128),K.translate(ve.x,ve.y),K.rotate(-ve.angle),K.fillStyle="#574659",K.fillRect(-ve.w/2,-ve.d/2,ve.w,ve.d);K.setTransform(1,0,0,1,128,128),K.filter="blur(2px)";for(let{x:ve,y:be,s:Ne}of[...Tr,...y])K.beginPath(),K.arc(ve,be,6.6*Ne,0,2*Math.PI),K.fill();let W=new qn(k);W.flipY=!1,c.push(W,B);let re=t.texture("bisque");te.onBeforeCompile=ve=>{ve.uniforms.grain={value:re},ve.uniforms.contact={value:W},ve.uniforms.lane={value:B},ve.uniforms.shadeMask={value:f},ve.uniforms.detailMask={value:u.detail},ve.uniforms.detailOrigin={value:u.origin},ve.vertexShader=`varying vec2 floorUV;
`+ve.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
floorUV=((modelMatrix*instanceMatrix*vec4(position,1.)).xz+vec2(128.))/1024.;`),ve.fragmentShader=`uniform sampler2D shadeMask,detailMask,contact,lane,grain; uniform vec2 detailOrigin; varying vec2 floorUV;
`+ve.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 p=floorUV*1024.-vec2(128.)-vec2(357.,78.);
        vec2 st=vec2(dot(p,vec2(.89605,-.44395)),dot(p,vec2(.44395,.89605)));
        float border=abs(abs(st.x)-23.);
        vec3 edging=vec3(1.);
        if(border<2.2&&st.y>0.&&st.y<235.){
          float diamond=border+abs(mod(st.y+2.,4.)-2.);
          edging=diamond<1.3?vec3(1.04,1.14,1.23):border<1.8?vec3(.21,.57,.65):vec3(.47,.34,.29);
          outgoingLight*=edging;
        }
        float lawn=.03*sin(p.x*.24)*cos(p.y*.3)+.024*sin(p.y*2.+cos(p.x*3.));
        float path=texture2D(lane,floorUV).r;
        float edge=min(min(texture2D(lane,floorUV+vec2(.001,0)).r,texture2D(lane,floorUV-vec2(.001,0)).r),
                       min(texture2D(lane,floorUV+vec2(0,.001)).r,texture2D(lane,floorUV-vec2(0,.001)).r));
        vec2 world=p+vec2(357.,78.);
        float corner=1.-smoothstep(20.,78.,length(world-vec2(438.,225.)))*.12;
        vec2 slab=floor(vec2((world.x+mod(floor((world.y+2.)/4.),2.))/2.,(world.y+2.)/4.));
        float firing=fract(sin(dot(slab,vec2(12.9898,78.233)))*43758.5453);
        float plaza=1.-smoothstep(33.,99.,length(world-vec2(414.,172.)));
        vec3 limestone=mix(outgoingLight,mix(vec3(.76,.58,.41),vec3(.91,.66,.38),plaza)*(.77+.36*firing),.46*corner);
        float tooth=texture2D(grain,world/52.).b-.546;
        limestone*=1.+.8*corner*tooth;
        vec3 grass=vec3(.24,.38,.12)+lawn;
        vec3 coping=vec3(.82,.69,.49);
        if(corner>0.){
          // Use the existing public mask. Round the visual edge where the
          // oblique roads meet, with a narrow gravel shoulder on the lawn.
          vec2 du=vec2(.0025,.0012),dv=vec2(-du.y,du.x);
          float shoulder=.25*(texture2D(lane,floorUV+du).r+texture2D(lane,floorUV-du).r+
                               texture2D(lane,floorUV+dv).r+texture2D(lane,floorUV-dv).r);
          float patchiness=sin(world.x*.26+sin(world.y*.25))*cos(world.y*.27);
          float grit=texture2D(grain,world.yx/26.).r-.5;
          vec3 turf=mix(vec3(.16,.296,.093),vec3(.287,.376,.131),.5+.39*patchiness)+.19*tooth+.1*grit;
          float gravel=smoothstep(.045,.48,shoulder+.05*grit);
          grass=mix(grass,mix(turf,vec3(.43,.34,.224)+.41*grit,gravel),corner);
          coping=mix(coping,vec3(.64,.49,.34)*(.83+.24*firing)+.27*grit,corner);
          path=mix(path,smoothstep(.2,.8,.62*path+.38*shoulder),corner);
        }
        // A patterned shop floor inside the cutaway, with a clear warm
        // strip for the playable diagonal that crosses the west entrance.
        vec2 hall=abs(world-vec2(238.,127.));
        if(hall.x<46.&&hall.y<27.){
          float star=abs(fract(world.x/4.)-.5)+abs(fract(world.y/4.)-.5);
          grass=mix(vec3(.17,.33,.32),vec3(.48,.33,.16),smoothstep(.24,.29,star));
        }
        outgoingLight=mix(grass,mix(coping,limestone,edge),path);
        // Inlaid edging along the approach to the mosque. Keep the stamp
        // circle and the central walking strip free of motifs.
        if(st.y<72.&&border<2.2)outgoingLight*=mix(vec3(1.),edging,.48*(1.-smoothstep(52.,72.,st.y)));
        vec2 localUV=(world-detailOrigin)/32.;
        vec2 edgeUV=abs(localUV-.5);
        float daylight=mix(texture2D(detailMask,localUV).r,texture2D(shadeMask,floorUV).r,
                           smoothstep(.34,.49,max(edgeUV.x,edgeUV.y)));
        outgoingLight*=texture2D(contact,floorUV).rgb*mix(vec3(.31,.38,.81),vec3(1.04,1.,.97),daylight);
        #include <opaque_fragment>`)};for(let ve=-2;ve<=10;ve++)for(let be=-2;be<=10;be++){let Ne=new sn(U.geometry,te,48),Fe=0;for(let he=0;he<3;he++)for(let de=0;de<16;de++){let Se=ve*72+he*24+de%2,Re=be*64+de*4;Ne.setMatrixAt(Fe,new qe().makeTranslation(Se,0,Re)),Ne.setColorAt(Fe++,new Be(Re>400?16768971:Se<220?15917039:16774366))}Ne.name="Gelam paving",i.add(Ne)}}let p=[],_=new Map,y=[],v=[];function T(U){function O(ce,me,ge,we=0,ye=1,Ae=1,Ke=1){let We=new bt;We.position.set(me,0,ge),We.rotation.y=we,We.scale.set(ye,Ae,Ke);for(let L of ce){let w=U.get(L).clone();w.castShadow=w.receiveShadow=!0,We.add(w)}return We.name=ce[0],We.userData.solid=!0,i.add(We),We}let B=new Map;for(let[ce,me]of U){if(!/^(Front|Bali|Arab|GroveFig|Istana|BussorahPalm|PinkVine|Stay|Crotons|BorderBloom|Counters|Gallery|Ivory|Bottle|Gilt|Filigree|Textiles|Bazaar|Cafe|Fountain)/.test(ce))continue;let{roughness:ge,metalness:we}=me.material,ye=ge+":"+we;B.has(ye)||B.set(ye,r({vertexColors:!0,roughness:ge,metalness:we})),me.material=B.get(ye)}for(let ce of l.buildings){let me=ce.landmarkId?Jp(ce,O):O(["Gallery"],ce.x,ce.y,ce.angle),ge={"arab-textiles":2,"baghdad-bazaar":3,"haji-cafe":2}[ce.landmarkId]||0;for(let we=0;we<ge;we++){let ye=U.get("ArabTiles").clone();ye.name="LandmarkTiles",ye.scale.set(ce.w/(30*ge),.84,ce.d/29),ye.position.set((we+.5-ge/2)*ce.w/ge,ce.height,0),ye.castShadow=ye.receiveShadow=!0,ye.layers.enable(1),me.add(ye)}if(!ce.landmarkId){for(let we of[-1,0,1]){let ye=O(["ArabTiles"],ce.x+we*ce.w/3,ce.y,0,ce.w/90,.92,ce.d/29);ye.position.y=28,me.attach(ye)}me.traverse(we=>{we.isMesh&&(we.material=r({vertexColors:!0,roughness:we.material.roughness}))})}_.set(ce.id,me),a.push(ce)}O(["Counters"],238,127),O(["Fountain"],524,304);let te=O(["Booth","FrontPavilion"],398,195,-.32);te.children[1].castShadow=!1;let k=new Map;for(let[ce,me]of wr.entries()){let{x:ge,y:we,w:ye,d:Ae,angle:Ke,style:We}=me,{shop:L,roof:w,decorate:Z}=$p(me,ce,O,le=>U.get(le));if(Z){let le=["FrontHornbill","FrontSurf","FrontCoral"],pe=[],ae=(...q)=>pe.push(q);We.startsWith("Bay")&&ge>400&&ge<465&&we>80&&we<170&&ae("FrontArcade",0,0,-12.82,Math.PI,1,1);let F=We==="Sun"&&we>430&&we<440&&ge<110;if(F&&ae("CafeBadge",-14.5,23,0,-Math.PI/2,1.75,1,.96),Ae===17||We==="Wave"){for(let X of[-1,1]){let G=ge+X*ye*Math.cos(Ke),se=we-X*ye*Math.sin(Ke);wr.some(N=>Math.hypot(N.x-G,N.y-se)<ye*.55)||ae(F&&X<0?"FrontFisher":le[(ce+X+1)%3],X*14.58,7.72,-3.18,X*Math.PI/2,1,1)}let q=We==="Bird"?0:We==="Wave"?1:2;We==="Wave"&&we>400&&we<415&&ge>120&&ge<140?ae("FrontFisher",4.86,20.7,-11.84,Math.PI,1.27,1.28):ae(le[q],4.86,20.7,-11.84,Math.PI,1.42,1.72),ae(le[(q+1)%3],ce%2?8.32:-8.32,3.14,-11.84,Math.PI,.64,.76)}Ae===17&&ce%2===0&&ae("PinkVine",-11.5,27.3,-12.1,Math.PI,1.55,1.86,1.58),(ce%4===1||ce===18||ce===20)&&ae("PinkVine",ce%3?13:-13,27.8,13,0,1,1);let H=b1.get(ce);if(pe.length||H){let q=L.children[0],X=JSON.stringify([We,pe,H]);if(!k.has(X)){let G=pe.map(([se,N,Y,j,I,J,oe,ne=1])=>U.get(se).geometry.clone().scale(J,oe,ne).rotateY(I).translate(N,Y,j));k.set(X,Es([q.geometry,...G]));for(let se of G)se.dispose()}q.geometry=k.get(X)}H&&w1(We,H,L.children[0].geometry,U.get("Front"+We).geometry.attributes.color.count,w.children[0])}a.push(me)}for(let ce of Tr){let{x:me,y:ge,s:we}=ce,ye=O([h.includes(ce)?"ArabFig":"GroveFig"],me,ge,me,we,Math.max(.85,we),we);h.includes(ce)||(ye.name=ye.children[0].name="Canopy")}let K=O(["BorderBloom"],0,0).children[0],W=[[28,205,-.32,1],[35,210,-.42,.86],[41,214,-.58,1.12],[42,221,1.06,.73],[29,242,.4,.94],[35,246,-.69,.9],[39,256,-.44,1.08],[98,258,-.28,.88],[103,260,.07,.69],[91,189,.8,.74]];K.geometry=Es(W.map(([ce,me,ge,we])=>{y.push({x:ce,y:me,s:we*.54});let ye=K.geometry.clone().scale(we,we,we).rotateY(ge).translate(ce,0,me),Ae=ye.attributes.position;for(let Ke=0;Ke<Ae.count;Ke++)Ae.getY(Ke)<0&&Ae.setY(Ke,0);return ye}));for(let[ce,[me,ge]]of Iu.entries())ce%3===0?O(["Hibiscus"],me,ge,me):O(["BorderBloom"],me,ge,me,.83,1,.83),y.push({x:me,y:ge,s:.57});let re=O(["CafeSeats"],99,455,.14);re.children[0].castShadow=!1,y.push({x:99,y:455,s:1.12});let ve=O(["FrontGate"],Ii.x,Ii.y,Ii.angle,Ii.scale,Ii.scale,Ii.scale);for(let ce of[-1,1]){let me=ve.localToWorld(new z(ce*Ii.halfSpan,0,0));y.push({x:me.x,y:me.z,s:1.05})}for(let[ce,{x:me,y:ge,angle:we}]of Yc.entries())if(ce===0){let ye=O(["Folded","ArabLoom"],me,ge,we);ye.children[1].castShadow=!1,y.push({x:me,y:ge,s:1.25})}else if(ce===2)O(["Folded"],me,ge,we);else for(let ye of[-6,5])O(["Hibiscus"],me+ye*Math.cos(we),ge-ye*Math.sin(we),we+ye);let be=O(["Folded"],333.9,136,Math.PI/2,.62,.86,.43),Ne=O(["Crotons"],328,143,.3,.7,.85,.7);for(let ce of[be,Ne])ce.children[0].castShadow=!1,y.push({x:ce.position.x,y:ce.position.z,s:.55});S=Up(i,e,O,U),E=Qp(i,e,O);let Fe=new Qt({color:7685420}),he=[],de=[];function Se(ce,me,ge=.48,we){let ye=ce.clone().lerp(me,.5);ye.y-=ge;let Ae=new fs(new yi(ce,ye,me),8,.135,5);we?(he.push(Ae),de.push(we)):i.add(new Ve(Ae,Fe))}function Re(ce,me){let ge=O(["Stay"],ce,me);return ge.scale.y=1.2,ge.attach(O(["Crotons"],ce,me,ce)),y.push({x:ce,y:me,s:.64}),ge}let Ie=ce=>ce.position.clone().setY(24),ze=Re(34,237),V=i.children.find(ce=>ce.name==="BaliSun"&&ce.position.z<270).getObjectByName("ArabTiles").localToWorld(new z(-14.59,7,0)),Ze=Kp(i,U,O,x,Fe);for(let ce of l.covers){if(ce.kind==="tree"){let ge=ce.size===17,we=O([ge?"IstanaFig":"BussorahPalm"],ce.x,ce.y,ge?528:0);we.name=we.children[0].name=ge?"Banyan":"Palm",y.push({x:ce.x,y:ce.y,s:ge?.79:.46})}if(ce.kind!=="awning")continue;let me=(ge,we,ye)=>new z(ce.x+ge*Math.cos(ce.angle)+ye*Math.sin(ce.angle),we,ce.y-ge*Math.sin(ce.angle)+ye*Math.cos(ce.angle));if(ce.id==="z-bali-narrow-silk"){let ge=Re(124,353),we=ce.w/6;for(let Ae=0;Ae<=6;Ae++){let Ke=(Ae-3)*we,We=(w,Z)=>{let le=me(Z,2.5,0),pe=O([w],le.x,le.z,ce.angle,we/21.32,1,6/7);return pe.position.y=le.y,pe.children[0]},L=We("Pennants",Ke);if(x(L,1),ze.attach(L.parent),Ae<6){let w=We("Voile",Ke+we/2);x(w,.19),ze.attach(w.parent)}for(let w of[-1,1]){let Z=me(Ke,21.96,6*w);if(Ae===0)Se(Z,w>0?Ie(ze):V,.48,["Pennants",w>0?"Stay":"ArabTiles"]);else if(Ae===6&&w<0)Se(Z,Ie(ge),.48,["Pennants","Stay"]);else{let le=Math.max(we+4,Math.min(Ae*we-4,w<0?4.5*we:5.5*we)),pe=me(le-ce.w/2,0,w*7),ae=wr.find(Ce=>Ce.d===17&&Math.hypot(Ce.x-pe.x,Ce.y-pe.z)<13);Se(Z,pe.setY(ae.h),.12,["Pennants","ArabTiles"])}Ae<6&&Se(Z,me(Ke+we,21.96,6*w),1.36,["Pennants","Pennants"])}}let ye=new Ve(Es(he),Fe);ye.name="BaliRig",ye.userData.hosts=de,ze.attach(ye);for(let Ae of he)Ae.dispose();continue}if(ce.id==="cloth-1"){let ge=O(["Silk"],ce.x,ce.y,ce.angle,ce.w/26,1,ce.d/18);x(ge.children[0],1),ge.position.y=.5;let we=[new z(44,24,204),V,Ie(Re(96,184)),new z(117,23,254)];for(let ye of[-1,1])for(let Ae of[-1,1])Se(me(ye*19.8,19.2,Ae*9.9),we.shift());continue}Ze(ce,me)}for(let ce of l.movers){let me=ce.asset==="peacock"?"Peacock":"Scarlet";p.push(qp(i,ce,O([me,"ParasolBow","ParasolStaff"],0,0)))}g(U.get("Pavers"))}let S,E;T(o),i.updateMatrixWorld(!0);for(let U of i.children)!U.userData.solid||[..._.values(),...p].includes(U)||v.push([U,new Ct().setFromObject(U)]);let D=new Nn,b=new qe,M=new Ct,C=new z,R=0,P;return{places:_,shadow:u,paving:c[1],updateMovers(U,O,B){m.set(O,8,B),R=U,p.forEach((te,k)=>{let K=e.evaluateMover(l.movers[k],U);te.position.set(K.x,0,K.y)})},releaseShade(){u.dispose(),P=void 0},projectShade(U,O){let B=[U,O,R,Math.floor(m.x),Math.floor(m.z)].join("/");B!==P&&(u.project(R,m.x,m.z),P=B)},cull(U){d.copy(m).applyMatrix4(U.matrixWorldInverse),D.setFromProjectionMatrix(b.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));for(let[O,B]of v)C.set(s.x*B.max.y,-B.max.y,s.y*B.max.y),M.copy(B).translate(C).union(B).expandByScalar(2),O.visible=D.intersectsBox(M)},drinkTarget(U,O,B){return E.target(U,O)??S.drinkTarget(U,O,B)},serve(U,...O){return E.update(U),S.serve(U,...O)},dispose(){c.forEach(U=>U.dispose()),u.dispose(),Sr(u.survey)}}}var E1=new Map([["ch01-chinatown",wu],["ch02-kampong-glam",Nu]]);function nm(i){let e=E1.get(i.sceneId??i.id);if(!e)throw Error("Missing chapter scene for "+i.id);return e}var jc=1684/1160;function im(i,e,t){let n=new Set([t.sky,"tex-garden"]),s=new Map;for(let r of e.stops){for(let o of t.textures(r.id))n.add(o);for(let[o]of r.postcard.props||[])n.add("tex-"+o);s.set(r.id,i.load(r.stampAsset+".webp"))}for(let r of n)i.texture(r);return s}var Er=6;function sm(i,e,t,n,s,r,o,a=r){let c=new zt(29,1,.1,1e3);c.layers.set(Er);let l=new ps(16775655,16766124,2.6);l.layers.set(Er);let h=new oi(16774366,1);h.layers.set(Er),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.normalBias=.1,h.shadow.bias=-15e-5,Object.assign(h.shadow.camera,{left:-125,right:125,top:125,bottom:-125,near:1,far:450}),e.add(l,h);let u=r.texture("stone").clone();u.wrapS=u.wrapT=fn,u.repeat.set(16,11);let f=a.texture(o.sky),d=document.createElement("canvas");d.width=64,d.height=64;let m=d.getContext("2d"),x=m.createRadialGradient(32,32,0,32,32,32);x.addColorStop(0,"#382315b2"),x.addColorStop(.63,"#48231665"),x.addColorStop(1,"#55342100"),m.fillStyle=x,m.fillRect(0,0,64,64);let g=new qn(d);g.colorSpace=mt;function p(y,v,T,S,E,D,b,M){let C=new gt(D,b);M&&ko(C,M);let R=new Ve(C,new je({map:v,toneMapped:!1,transparent:!0,depthWrite:!1,side:Tt,forceSinglePass:!0}));return R.position.set(T,S,E),R.layers.set(Er),y.add(R),R}let _=s.stops.map(({id:y,postcard:v})=>{let T=n.places.get(v.building),S=new bt,E=T.children.filter(W=>W.isMesh&&W.geometry.type==="BufferGeometry");if(!E.length)throw Error("Missing sculpt "+y);for(let W of E){let re=W.clone();re.material=W.material.clone(),Object.assign(re.material,{transparent:!1,opacity:1,depthWrite:!0,depthFunc:Wn,stencilWrite:!1}),re.material.onBeforeCompile=W.material.onBeforeCompile,re.layers.set(Er),re.visible=re.castShadow=re.receiveShadow=!0,S.add(re)}S.visible=!1;let D=new Ct().setFromObject(S),b=D.getSize(new z);T.add(S);let{span:M}=v,C=(W,re,ve,be,Ne,Fe,he)=>p(S,a.texture("tex-"+W),ve,be,Ne,Fe,he,Zi(W,re)),R=new Ve(new gt(750,380),new Qt({map:u}));R.layers.set(Er),R.receiveShadow=!0,R.position.set(0,-.06,105),S.add(R),R.rotation.x=-Math.PI/2;function P(W,re,ve,be,Ne){let Fe=p(S,g,W,.09,re,ve,be);Fe.rotation.x=-Math.PI/2,Fe.material.opacity=Ne,Fe.renderOrder=-1}P(0,1,T.userData.width*1.4,M*.24,.53);for(let W of[-1,1]){let re=C("garden","rain",W*M*.44,.02,M*.22,M*.73,M*.56);re.rotation.x=-Math.PI/2,re.material.color.setHex(5584681),re.material.opacity=.21,re.renderOrder=-1,P(W*M*.405,6,M*.26,M*.09,.62)}for(let W of[-1,1]){let re=C("garden","rain",W*M*.83,M*.14,-62,M*.94,M*.35);re.renderOrder=-2,re.material.color.setHex(13294544),C("garden","bougainvillea",W*M*.63,M*.047,-37,M*.38,M*.12);let ve=C("garden",v.tree,W*M*.47,M*.18,-22,M*.55,M*.38);ve.renderOrder=-1,C("garden","pots",W*M*.405,M*.071,6,M*.17,M*.15)}for(let W of v.props||[])C(...W);for(let W of[-.55,-.27,0,.27,.55]){let re=C("garden","rain",M*W,M*.046,-88,M*.59,M*.217);re.renderOrder=-2,re.material.color.setHex(13294544)}let U=new bt;U.visible=!1,c.add(U);let O=12*Math.tan(ot.degToRad(c.fov/2)),B=p(U,f,0,0,-600,115*jc*O,115*O);B.renderOrder=-3;let te=o.framing[y],k=new Map;function K(W,re,ve){if(!k.has(W)){let be=new bt,Ne=W?.747:.865;U.add(be);let Fe=(he,de,Se,Re,Ie,ze,$e)=>{let V=p(be,he,(de-.5)*re*O,(ve-Se)*O,-6,Re*jc*O*Ne,Ie*O*Ne,$e);return V.renderOrder=ze,V};o.decorate({id:y,postcard:v,prints:a,aspect:jc,inset:Fe,tall:W}),k.set(W,be)}for(let[be,Ne]of k)Ne.visible=be===W}return{id:y,building:T,near:U,album:S,frame:te,postcard:v,horizon:B,path:R,decorate:K,windowHeight:O,size:b,bounds:D}});return e.add(c),function(v,T,S=!1){let E=_.find(ce=>ce.id===s.lastStop(v)?.id);if(!E)throw Error("No photographed stop");let{building:D,album:b,near:M,frame:C,postcard:R,horizon:P,path:U,windowHeight:O,size:B,bounds:te}=E,k=1650,K=S?1700:950,W=k/K,{yaw:re=0,wideShift:ve=.045,wideWidth:be=.798}=C,Ne=Math.max(B.x/(S?C.width:be),B.y*W/(S?C.height:.885)),Fe=Ne/W*6/O+te.max.z*.52,he=(te.min.x+te.max.x)/2+Ne*R.side*(S?C.shift:ve),de=B.y*.244,Se=(S?C.foot:.903)-de*W/Ne;c.setViewOffset(k,K,0,K*(.5-Se),k,K),P.position.y=(Se-.5)*O*100,P.scale.x=Math.max(1,W/jc),E.decorate(S,W,Se);let Re=D.parent;M.visible=b.visible=!0;let Ie=[...n.places.values()].filter(ce=>ce!==D&&ce.visible);Re.updateMatrixWorld(!0);let ze=(ce,me,ge)=>D.localToWorld(new z(ce,me,ge));c.position.copy(ze(he+Fe*Math.sin(re),de,Fe*Math.cos(re))),c.lookAt(ze(he,de,0));let{high:$e,u:V}=s.solar(v.startMinute,v.t),Ze=new Be(16764829).lerp(new Be(16777215),.32+.68*$e);P.material.color.copy(Ze),U.material.color.setHex(16773590).multiply(Ze),h.position.copy(ze(-165+65*V,135,70)),h.target=D,l.intensity=1.54+.34*$e,h.intensity=2.32+.24*$e,t.setPixelRatio(1),t.setSize(k,K,!1),t.shadowMap.needsUpdate=!0;try{for(let ce of Ie)ce.visible=!1;return t.render(i,c),{image:T,side:R.side,inset:S?C.inset:C.wideInset,scale:S?C.scale:.571}}finally{for(let ce of Ie)ce.visible=!0;h.shadow.dispose(),h.shadow.map=null,M.visible=b.visible=!1}}}function R1(i,e,t,n){let s=Math.min(i.getParameter(i.MAX_RENDERBUFFER_SIZE),i.getParameter(i.MAX_TEXTURE_SIZE)),[r,o]=i.getParameter(i.MAX_VIEWPORT_DIMS);return Math.min(n,Math.sqrt(3840*2160/(e*t)),s/e,s/t,r/e,o/t)}function rm(i,e){let t=62e4,n=0,s,r,o,a=0,c=0,l=0,h=0,u=0;function f(){n=l=h=u=0}function d(m,x,g,p,_){if(e){_>0&&_<100&&(n=Math.max(0,n+(_>18?3:-1)),n>26&&t>32e4&&(t=Math.max(32e4,Math.min(t,m*x*i.getPixelRatio()**2)*.8),n=0,p=!0)),p&&i.setDrawingBufferSize(m,x,Math.min(Math.max(g,1),2,Math.sqrt(t/(m*x))));return}if(p||s!==g){for(s=g,r=R1(i.getContext(),m,x,g),o=Math.min(r,Math.sqrt(58e4/(m*x)));a&&r*.84**(a-1)<=o;)a--;f(),c=500}else{if(!(_>0&&_<200)){f();return}if(c>0){c-=_;return}if(h+=_,u++,h<500)return;let v=h/u;if(h=u=0,l=v<18.5&&a?l+1:0,v>22&&r*.84**a>o)a++;else if(l>=6)a--;else return;l=0,c=1e3}let y=Math.max(o,r*.84**a);(p||y!==i.getPixelRatio())&&i.setDrawingBufferSize(m,x,y)}return{reset:f,update:d}}var{smoothstep:ji,clamp:Jc}=ot,am=Math.PI/180,$c=43,Xw=$c*am;function om({a:i,b:e},t,n){let s=e[0]-i[0],r=e[1]-i[1],o=Jc(((t-i[0])*s+(n-i[1])*r)/(s*s+r*r||1),0,1);return Math.hypot(t-i[0]-s*o,n-i[1]-r*o)}function Fu(i){let{buildings:e,walkables:t,movers:n}=i.level,s=e.flatMap(m=>(i.rows.get(m.id)??[]).filter(x=>!m.arcades||m.arcades.includes(x.side)).map(x=>({...x,c:Math.cos(x.angle),s:Math.sin(x.angle)}))),r=t.filter(m=>m.a&&m.b&&m.width<=15),o=t.filter(m=>m.a&&m.b&&m.barrier==="crossing"),a=$c,c=1,l=0,h=16,u=0,f=!1,d=!1;return{turn(){u=.38},at(m,x,g,p,_,y=0,v=0){let T=0,S=0,E=0,D=0,b=0,M=0,C=0;for(let k of s){let K=(m-k.x)*k.c-(x-k.y)*k.s,W=(m-k.x)*k.s+(x-k.y)*k.c;if(W<=-11||W>=15||K<=-4||K>=k.span+4)continue;let re=(1-ji(Math.abs(K-k.span/2),Math.max(0,k.span/2-8),k.span/2+4))*ji(W,-11,-6),ve=re*(1-ji(W,1,15));T=Math.max(T,ve),S=Math.max(S,re*(1-ji(W,-2.5,5))),C+=Jc(Math.sin(g-k.angle)*.61,-.27,.27)*ve**2,M+=ve**2}for(let k of r){let K=om(k,m,x),W=Math.min(Math.hypot(m-k.a[0],x-k.a[1]),Math.hypot(m-k.b[0],x-k.b[1]));E=Math.max(E,(1-ji(K,k.width*.34,k.width))*ji(W,6,25))}for(let k of o)D=Math.max(D,1-ji(om(k,m,x),k.width*.45,k.width*1.8));for(let k of n){let[K,W]=i.moverAt(k,y);b=Math.max(b,1-ji(Math.hypot(m-K,x-W),k.radius+3,k.radius+24))}E*=1-S;let R=$c-6*T-5.7*S+12*E+1.2*D,P=ot.lerp(R,Math.min(R,34),b),U=ot.lerp(P,55,v),O=1-.077*T-.052*S+.072*E+.086*D-.075*b,B=M?-C/M*T:0,te=(k,K,W,re)=>k+Jc((K-k)*(1-Math.exp(-p*W)),-re*p,re*p);if(_)a=$c,c=1,l=0,h=16,u=0,d=!1;else if(!f)a=U,c=O,l=0,h=16-2.9*S;else if(a=te(a,U,4.55,16),c=te(c,O,3.55,.19),h=te(h,16-2.9*S,4.1,5.5),u=Math.max(0,u-p),u>0&&T>0&&(d=!0),T||(d=!1),!u){let k=d?Jc(l,-.27*T,.27*T):B;l=te(l,k,3.5,.36)}return f=!0,{pitch:a*am,size:c,bearing:g+l,centre:h}}}}function cm(i){let e=new $t(1,1,{format:Xi,depthBuffer:!1}),t=new to(1,1),n=new Te,s=()=>new $t(1,1,{depthBuffer:!1}),r=s(),o=s(),a=!0,c=new z,l=new Te,h=new Ve(new gt(2,2),null);h.frustumCulled=!1;let u=(D,b={})=>new Yt({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:D,uniforms:b,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=new je({color:16777215,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=u("uniform float flag;void main(){gl_FragColor=vec4(0.,0.,0.,flag);}",{flag:{value:0}});Object.assign(d,{stencilWrite:!0,stencilFunc:vs,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,transparent:!0,blending:Va,blendSrc:So,blendDst:wo,blendSrcAlpha:wo,blendDstAlpha:So});let m={value:e.texture},x={value:null},g=new $t(7,10,{format:Ao,depthBuffer:!1}),p=u(`
    uniform sampler2D area,exposed;
    uniform vec2 centre;
    uniform float scale;
    void main(){
      vec2 total=vec2(0.);
      vec2 first=floor(gl_FragCoord.xy)*4.-vec2(13.5,19.5);
      for(int y=0;y<4;y++)for(int x=0;x<4;x++){
        vec2 p=centre+(first+vec2(x,y))*(.5*scale);
        vec2 uv=p/vec2(textureSize(area,0));
        float body=texture2D(area,uv).r;
        total+=vec2(body,body*texture2D(exposed,uv).a);
      }
      gl_FragColor=vec4(total/16.,0.,1.);
    }`,{area:m,exposed:{value:t},centre:{value:l},scale:{value:1}}),_=u(`
    uniform sampler2D tiles,history;
    uniform float stepTime,opening;
    void main(){
      vec2 total=vec2(0.);
      for(int y=0;y<10;y++)for(int x=0;x<7;x++)total+=texelFetch(tiles,ivec2(x,y),0).rg;
      float ratio=total.g/max(total.r,.01);
      vec4 old=texelFetch(history,ivec2(0),0);
      // Wait for substantial cover, then hold through a seam between surfaces.
      float threshold=stepTime>=0.&&old.g>.5 ? .26 : .44;
      bool on=ratio>=threshold;
      float target=on?1.:0.;
      float amount=stepTime<0.?target:mix(old.r,target,1.-exp(-stepTime*(on?22.:16.)));
      if(amount<.005)amount=0.;
      if(amount>.995)amount=1.;
      gl_FragColor=vec4(amount,target,ratio,target*amount*smoothstep(.26,.40,ratio)*(1.-opening));
    }`,{tiles:{value:g.texture},history:{value:null},stepTime:{value:-1},opening:{value:0}}),y=new Yt({uniforms:{area:m,origin:{value:n},feedbackMap:x,edgePx:{value:1}},vertexShader:`void main(){
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mvPosition;
    }`,fragmentShader:`
      uniform sampler2D area,feedbackMap;
      uniform vec2 origin;
      uniform float edgePx;
      float inside(vec2 d){
        return texture2D(area,(gl_FragCoord.xy-origin+d*edgePx)/vec2(textureSize(area,0))).r;
      }
      void main(){
        float fade=texelFetch(feedbackMap,ivec2(0),0).a;
        if(fade==0.)discard;
        float inner=min(min(inside(vec2(1.,0.)),inside(vec2(-1.,0.))),
                        min(inside(vec2(0.,1.)),inside(vec2(0.,-1.))));
        inner=min(inner,min(min(inside(vec2(.71,.71)),inside(vec2(.71,-.71))),
                            min(inside(vec2(-.71,.71)),inside(vec2(-.71,-.71)))));
        vec4 ink=mix(vec4(232./255.,198./255.,153./255.,.35),
                     vec4(57./255.,56./255.,71./255.,.75),inner);
        gl_FragColor=vec4(ink.rgb,ink.a*fade);
      }`,toneMapped:!1,transparent:!0,depthWrite:!1,depthFunc:lr,stencilWrite:!0,stencilRef:2,stencilFunc:Do,stencilFuncMask:2,stencilWriteMask:2,stencilZPass:Lo});function v(D,b,M,C,R,P,U){let O=i.getContext(),B=i.getRenderTarget(),te=b.layers.mask,k=i.autoClear,K=B?.width??O.drawingBufferWidth,W=B?.height??O.drawingBufferHeight,re=K/(b.right-b.left);c.set(M,7.7,C).project(b),l.set((c.x+1)*K/2,(c.y+1)*W/2);let ve=Math.min(K,Math.ceil(re*16/64)*64),be=Math.min(W,Math.ceil(re*22/64)*64),Ne=ot.clamp(Math.floor(l.x-ve/2),0,K-ve),Fe=ot.clamp(Math.floor(l.y-be/2),0,W-be);n.set(Ne,Fe),l.sub(n),(ve!==e.width||be!==e.height)&&(e.setSize(ve,be),t.dispose(),t.image={width:ve,height:be},t.needsUpdate=!0),e.viewport.set(-Ne,-Fe,K,W);try{i.autoClear=!1,i.shadowMap.needsUpdate=!1,h.material=d,d.uniforms.flag.value=0,i.render(h,b);try{i.copyFramebufferToTexture(t,n)}finally{d.uniforms.flag.value=1,i.render(h,b)}i.setRenderTarget(e),i.clear(!0,!1,!1),b.layers.set(5),D.overrideMaterial=f,i.render(D,b),D.overrideMaterial=null,b.layers.mask=te,p.uniforms.scale.value=re,i.setRenderTarget(g),h.material=p,i.render(h,b),_.uniforms.history.value=r.texture,_.uniforms.stepTime.value=a||P?-1:R,_.uniforms.opening.value=U,i.setRenderTarget(o),h.material=_,i.render(h,b),x.value=o.texture;let he=r;r=o,o=he,a=!1,i.setRenderTarget(B),y.uniforms.edgePx.value=Math.max(.93,.84*i.getPixelRatio()),b.layers.set(5),D.overrideMaterial=y,i.render(D,b)}finally{D.overrideMaterial=null,b.layers.mask=te,i.setRenderTarget(B),i.autoClear=k}}function T(){a=!0}function S(){for(let D of[e,t,g,r,o,h.geometry,f,d,p,_,y])D.dispose();T()}function E(){if(a)return null;let D=new Uint8Array(4);return i.readRenderTargetPixels(r,0,0,1,1,D),{ratio:D[2]/255,on:!!D[1],alpha:D[3]/255}}return{draw:v,read:E,reset:T,dispose:S}}function C1(i){let{a:e,b:t,width:n,center:s,size:r}=i,o=Math.hypot(t[0]-e[0],t[1]-e[1]),a=(t[0]-e[0])/o,c=(t[1]-e[1])/o,l=(Math.abs(a)*r[0]+Math.abs(c)*r[1])/2,h,u,f=0,d=!1;function m(){h=void 0,d=!1,f=0}function x(g,p,_,y){let v=(g-s[0])*a+(p-s[1])*c,T=(g-s[0])*c-(p-s[1])*a,S=Math.abs(T),E=Math.abs(v)-l;S>=n/2+.5||E>=18?d=!1:S<=n/2&&(E<=0||h!==void 0&&Math.abs(h)-Math.abs(v)>.55*Math.abs(T-u)+1e-4)&&(d=!0),h=v,u=T;let D=d?(1-ot.smoothstep(E,6,18))*(1-ot.smoothstep(S,n/2,n/2+.5)):0;return f=_&&!y?ot.lerp(f,D,1-Math.exp(-_*15)):D,(Math.abs(D-f)<.008||E<=0&&D===1)&&(f=D),f}return{step:x,reset:m}}function lm(i,e,t){let n=i.level.indoorCutaways?.find(d=>d.id==="complex-hall"||d.id==="arab-arcade");if(!n)return null;let s=C1(n),r=[];for(let d of n.buildingIds)e.get(d)?.traverse(m=>{m.isMesh&&m.layers.isEnabled(0)&&r.push(m)});let o=new je({colorWrite:!1}),a=0,c=r;function l(d){if(!!d!=!!a)for(let m of c){m.layers.set(d?2:0);let x=m.material;x.transparent=!!d,x.depthWrite=!d,x.depthFunc=d?cr:Wn,x.opacity=1,x.stencilFunc=Wr,x.stencilWriteMask=2,x.needsUpdate=!0}a=d}function h(){s.reset(),l(0)}function u(d,m,x,g){let p=s.step(d,m,x,g),_=t&&!p?1-ot.smoothstep(Math.max(Math.abs(d-t.x)-t.w/2,Math.abs(m-t.y)-t.d/2),2,15):0,y=_?t.meshes:r;y!==c&&(l(0),c=y),l(_||p)}function f(d,m,x){if(!a)return;let g=x.layers.mask,p=d.autoClear;function _(y,v){for(let T of c)Object.assign(T.material,{opacity:v,stencilFunc:y?vs:Do,stencilFuncMask:2,stencilRef:2,stencilWriteMask:y?2:0});d.render(m,x)}try{d.autoClear=!1,d.shadowMap.needsUpdate=!1,x.layers.set(2),m.overrideMaterial=o,d.render(m,x),m.overrideMaterial=null,_(!1,1-(c===r?.88:.76)*a),a<1&&_(!0,1-a)}finally{x.layers.mask=g,m.overrideMaterial=null,d.autoClear=p}}return{reset:h,draw:f,update:u,get opening(){return c===r?a:0},dispose(){o.dispose()}}}function I1(i,e){let t=new Nc({canvas:i,antialias:!0,alpha:!0,stencil:!0});t.setClearAlpha(1);let n=new Te,s=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<600;t.outputColorSpace=mt,t.toneMapping=Ya,t.toneMappingExposure=1.04,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=ka;let r=new cs,o=new wi(-1,1,1,-1,1,1e3),a=new oi(16771256,2.23),c=new ps(14082047,16764850,1.24),l=new Be(16772554),h=new Be(14082047),u=new bt;u.name="sharedRoot";let f=new oi(16773093,.54);f.position.set(-4,6,3),f.layers.enable(2),u.add(c,a,a.target,f),r.add(u),c.layers.enable(2),a.layers.enable(2);let d={value:null};a.castShadow=!0;let m=s?1024:Math.min(2048,t.capabilities.maxTextureSize),x=s?0:Math.min(8,t.capabilities.getMaxAnisotropy());a.shadow.mapSize.set(m,m),a.shadow.bias=-18e-5,a.shadow.normalBias=.12;let g=.507,p=g,_=0,y=0,v=!1,T,S=N=>Math.atan2(Math.sin(N),Math.cos(N));function E(N){v=!0,T?.turn(),p-=N*4.6/Math.max(320,i.clientWidth)}function D(N,Y,j=o.matrixWorld.elements){let I=-Y/(j[4]*j[4]+j[6]*j[6]);return[j[0]*N+j[4]*I,j[2]*N+j[6]*I]}function b(){let N=o.matrixWorld.elements.slice();return(Y,j)=>D(Y,j,N)}let M=Je.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
      vec2 texel=1.0/shadowMapSize;
      vec2 f=fract(shadowCoord.xy*shadowMapSize-0.5);
      vec2 uv=shadowCoord.xy-f*texel;
      float z=shadowCoord.z;
      shadow=mix(
        mix(texture2DCompare(shadowMap,uv,z),texture2DCompare(shadowMap,uv+vec2(texel.x,0.),z),f.x),
        mix(texture2DCompare(shadowMap,uv+vec2(0.,texel.y),z),texture2DCompare(shadowMap,uv+texel,z),f.x),f.y);
    `);function C(N){let Y=new Qt({roughness:.81,...N});return Object.assign(Y,{stencilWrite:!0,stencilWriteMask:2,stencilZPass:oh}),Y.onBeforeCompile=j=>{j.vertexShader=j.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          float altitude=(instanceMatrix*vec4(position,1.)).y;
          vColor.rgb*=mix(vec3(.69,.63,.61),vec3(1.),smoothstep(.3,12.,altitude));
        #endif
      `),j.fragmentShader=j.fragmentShader.replace("#include <shadowmap_pars_fragment>",M),Y.vertexColors&&(j.uniforms.bisque=d,j.vertexShader=`varying vec3 clayPoint;
`+j.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          #ifdef USE_INSTANCING
            clayPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            clayPoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
          #endif
        `),j.fragmentShader=`varying vec3 clayPoint; uniform sampler2D bisque;
`+j.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 grain=texture2D(bisque,(clayPoint.xz+clayPoint.y*vec2(.37,.83))/34.).rgb-vec3(.5,.5,.546);
          normal=normalize(normal+mat3(viewMatrix)*vec3(grain.x,.36*grain.x+.78*grain.y,grain.y)*.23);
          diffuseColor.rgb*=1.+.57*grain.b;
          roughnessFactor=clamp(roughnessFactor+.18*grain.b,.22,1.);
        `))},Y}let R,P,U=null,O=null,B=0,te,k,K;function W(N){!N||N.done||(N.done=!0,N.hall?.dispose(),N.solid?.dispose?.(),N.solid?.places.clear(),Sr(N.root,N.art,N.prints,...N.portraits.values()),N.stamps?.clear())}function re(){O&&(++B,W(O),O=null)}function ve(){re(),W(U),U=null,te=k=K=null,t.renderLists.dispose(),ze.dispose(),Ke.hidden=!0}function be(){if(U||!R?.failure)return;let N=u.getObjectByName("Ah Qing");N&&Sr(N),R.dispose(),R=P=null}async function Ne(N){if(re(),U?.game.level.id===N.level.id)return!0;let Y=nm(N.level),j=++B;if(be(),!R){R=new Ci;let ne=d.value=R.texture("bisque");ne.colorSpace=Kn,ne.anisotropy=1,ne.wrapS=ne.wrapT=fn,R.model("qing",ie=>{P=ep(u,ie,n)})}let I=new bt;I.name="chapterRoot";let J=new br(N.level,R,()=>j===B,e),oe={chapter:Y,game:N,root:I,art:J,stamps:new Map,portraits:new Map,choices:new Map};O=oe;try{oe.animateCrowd=rp(I,N,J,Y.crowdOptions);let ne=await Y.loadScene({root:I,game:N,art:J,renderer:t,solarSlope:n,material:C});return J.live()?(oe.solid=ne,oe.hall=lm(N,ne.places,ne.canopy),await J.ready(),J.live()?(x>1&&I.traverse(ie=>{let ee=ie.material?.map;ee?.generateMipmaps&&ee.colorSpace===mt&&ee.anisotropy<x&&(ee.anisotropy=x)}),O=null,W(U),U=oe,te=N,k=oe.solid,T=Fu(te),K=oe.animateCrowd,r.add(I),Ie(),!0):!1):(ne?.dispose?.(),!1)}catch(ne){if(W(oe),j!==B)return!1;throw O=null,be(),ne}}let Fe=new Map;function he(N,Y){let{poses:j,special:I}=U.chapter.postcards,J=I(Y);if(J)return J;let ne=j[N].filter(ee=>ee!==Fe.get(N)),ie=ne[crypto.getRandomValues(new Uint32Array(1))[0]%ne.length];return Fe.set(N,ie),ie}function de(N){return!!U?.choices.get(N.id)?.image}async function Se(N,Y={}){let j=U,I=Re(j);if(!N)return I;j.choices.has(N.id)||j.choices.set(N.id,{name:he(N.id,Y)});let J=j.choices.get(N.id),{name:oe}=J;if(!j.portraits.has(oe)){let xe=new Ci({images:[oe]},()=>!j.done);j.portraits.set(oe,xe),xe.load(oe+".webp")}let ne=j.portraits.get(oe),ie=ne.ready().catch(xe=>{if(!ne.live())return!1;throw j.portraits.delete(oe),ne.dispose(),xe}),[ee]=await Promise.all([I,ie]);return!ee||!ne.live()||j.choices.get(N.id)!==J?!1:(J.image=ne.load(oe+".webp"),!0)}function Re(N){if(N.preparing)return N.preparing;let{art:Y,game:j}=N,I=N.prints=new Ci({images:[...R.group.images,...Y.group.images]},()=>!N.done);return N.preparing=(async()=>{let J=im(I,j,N.chapter.postcards);return N.lettering=I.load("lettering.webp"),await Promise.all([I.ready(),document.fonts.load("36px Signature").catch(()=>{})]),I.live()?(N.capture=sm(r,N.root,t,N.solid,j,Y,N.chapter.postcards,I),N.stamps=J,!0):!1})().catch(J=>{if(I.dispose(),N.preparing=N.prints=null,N.done)return!1;throw J}),N.preparing}function Ie(){U?.choices.clear(),g=p=te?.level.start.facing??.507,te&&(T=Fu(te)),_=y=0,v=!1,L.reset(),le=pe=0,F=w=Z=void 0,t.shadowMap.needsUpdate=!0,t.autoClear=!0,U?.hall?.reset(),$e=null,ze.reset(),Ke.hidden=!0,Ae.visible=ye.visible=!1,H=null}let ze=cm(t),$e;function V(){t.render(r,o);let N=U?.hall;N?.draw(t,r,o),$e&&N?.opening!==1?ze.draw(r,o,...$e,N?.opening||0):ze.reset()}let Ze=new Mo,ce=new Ln(new z(0,1,0),0),me=new z,ge=new z(.5,1.12,.9).normalize().multiplyScalar(455);function we(N,Y,j){let I=new Ve(new Hi(N,Y,48),new je({color:j}));return I.rotation.x=-Math.PI/2,u.add(I),I}let ye=we(2.9,3.6,16776698),Ae=we(6,7,16731174);Ae.geometry.setIndex(Array.from(Ae.geometry.index.array).filter((N,Y)=>Math.floor(Y/6)%3!==0));let Ke=document.getElementById("pin"),We=Ke.querySelector("text"),L=rm(t,s),w,Z,le,pe,ae,Ce,F,H;function q(N){H={stop:N,until:performance.now()+650}}function X(N,Y,j,I,J,oe,ne,ie=0,ee=!1,xe=performance.now()){let Me=i.clientWidth,De=i.clientHeight;if(!Me||!De||!U)return;if(ie>=1){ze.reset(),$e=null,k.cull(o);let _e=U.capture(N,U.choices.get(te.lastStop(N).id).image,De>Me);return _=le=pe=0,{..._e,lettering:U.lettering}}L.update(Me,De,devicePixelRatio,le!==Me||pe!==De,_&&!ie?xe-_:0);let Oe=[N.startMinute,N.visualTime??N.t,N.elapsed??0,Y,j,ie,I,oe].join(",");if(t.shadowMap.needsUpdate=F!==Oe||le!==Me||pe!==De,F=Oe,le!==Me||pe!==De){le=Me,pe=De;let _e=Math.max(174,46*De/Me+74);Object.assign(a.shadow.camera,{left:-_e,right:_e,top:_e,bottom:-_e,near:1,far:950}),a.shadow.camera.updateProjectionMatrix()}let[Qe,nt]=te.light(N.startMinute,N.visualTime??N.t),{high:jt,u:ht}=te.solar(N.startMinute,N.visualTime??N.t);a.color.setHex(ht<.5?16762499:16754277).lerp(l,jt),a.intensity=2.22+1.05*jt,c.color.setHex(13159679).lerp(h,jt),a.target.position.set(Y,0,j),a.position.set(-Qe,te.unitHeight,-nt).normalize().multiplyScalar(450).add(a.target.position);let He=_?Math.min(.066,(xe-_)/1e3):0;_=xe,y+=He;let xt=S(p-g)*(1-Math.exp(-He*(v?19:3.9)));g+=v?xt:ot.clamp(xt,-He*3.7,He*3.7),ie||U.hall?.update(Y,j,He,ee);let st=T.at(Y,j,g,He,ee,N.elapsed??N.t/te.speed,U.hall?.opening),_t=st.bearing,It=ie&&k.places.get(te.lastStop(N).postcard.building),[en,Pt,lt]=ie?[It.position.x,It.position.z,It.rotation.y]:[Y,j,_t],Lt=_t+ie*Math.atan2(Math.sin(lt-_t),Math.cos(lt-_t)),Wt=Math.max(65,Math.min(s?136:160,98*Me/De))*st.size*(1-.26*ie);o.left=-Wt/2,o.right=Wt/2,o.top=Wt*De/Me/2,o.bottom=-o.top,o.updateProjectionMatrix();let hn=me.set(Y+(en-Y)*ie,ot.lerp(st.centre,22,ie),j+(Pt-j)*ie),Xt=ot.lerp(st.pitch,.41,ie);k.updateMovers(N.elapsed??N.t/te.speed,Y,j),$e=ie?null:[Y,j,He,ee],ge.set(Math.sin(Lt),Math.tan(Xt),Math.cos(Lt)).normalize().multiplyScalar(455),o.position.copy(hn).add(ge),o.lookAt(hn),o.updateMatrixWorld();let Rn=Math.cos(_t),yn=Math.sin(_t);if(_t!==Z||w!==N.stage){let{minX:_e,maxX:Ee,minY:Ue,maxY:Pe}=te.level.bounds,Ge=Ee-_e,Xe=Pe-Ue,ke=Math.min(354/(Math.abs(Rn)*Ge+Math.abs(yn)*Xe),301/(Math.abs(yn)*Ge+Math.abs(Rn)*Xe)),et=document.getElementById("mini");et.firstElementChild?.setAttribute("transform","translate(205 177) scale("+ke+") matrix("+[Rn,yn,-yn,Rn,0,0]+") translate("+[-(_e+Ee)/2,-(Ue+Pe)/2]+")");let ft="rotate("+-_t*180/Math.PI+") scale("+(s?.74:.61)/ke+")";for(let At of et.querySelectorAll(".bearing"))At.setAttribute("transform",ft)}w=N.stage,Z=_t,K(ee?0:y,Y,j,Math.hypot(o.right,o.top*1.4)+30,ie,N.elapsed??N.t/te.speed,o);let{targeted:A,sip:Q}=k.serve(N,Lt,Xt,ee?0:y,ne),ue=ee&&Q?.5:Q;n.set(Qe/te.unitHeight,nt/te.unitHeight);let fe=N.lit??te.exposed(N.startMinute,N.t,Y,j,void 0,N.elapsed);P(Y,j,I,J,oe*(1-ie),ee?0:y,fe&&N.heat>28,N.brisk,ue,fe);let $=te.target(N);if(ye.visible=!!ne&&!A&&Math.hypot(ne[0]-Y,ne[1]-j)>15&&!ie&&(!$||Math.hypot(ne[0]-$.x,ne[1]-$.y)>$.radius),ne&&ye.position.set(ne[0],.12,ne[1]),Ae.visible=!!$&&!ie,Ke.hidden=!Ae.visible,Ae.visible){let[_e,Ee]=te.point($);Ae.position.set(_e,.1,Ee),me.set(_e,.1,Ee).project(o);let Ue=H?.stop===$?(H.until-xe)/650:0;Ae.scale.setScalar(Ue>0&&!ee?1+.22*Math.sin(Math.PI*Ue):1),Ae.material.color.setHex(Ue>0?16763702:16731174);let Pe=(1+me.x)*Me/2,Ge=(1-me.y)*De/2;Ke.hidden=Pe<0||Pe>Me||Ge<0||Ge>De;let Xe=Pe>Me-42,ke=Ge<54,et=ot.clamp(Pe,10,Me-10),ft=ot.clamp(Ge,6,De-6),At="scale("+(Xe?-1:1)+","+(ke?-1:1)+")";Ke.style.transform="translate("+(et-6)+"px,"+(ft-50)+"px) "+At+" rotate(-4deg)",We.style.transform=At,ae=et+(Xe?-12:12),Ce=ft+(ke?27:-27);let Mt=te.marker($,N.stage);We.textContent!==Mt&&(We.textContent=Mt)}k.projectShade(Qe,nt),k.cull(o),V()}function G([N,Y]){return me.set(N,0,Y).project(o),Math.abs(me.x)<=1&&Math.abs(me.y)<=1&&Math.abs(me.z)<=1}function se(N,Y,j){let I=i.getBoundingClientRect(),J=N-I.left,oe=Y-I.top;if(J<0||J>le||oe<0||oe>pe||!Ke.hidden&&Math.hypot(J-ae,oe-Ce)<24)return null;Ze.setFromCamera({x:J/le*2-1,y:1-oe/pe*2},o);let ne=(o.right-o.left)/le;if(j.rest>0){let xe=u.getObjectByName("tumbler");if(xe.visible&&Ze.ray.distanceToPoint(xe.getWorldPosition(me))<=22*ne)return te.position(j)}let ie=k.drinkTarget(Ze.ray,ne,j);if(ie)return ie;if(Ze.ray.intersectPlane(ce,me),te.walkable([me.x,me.z]))return[me.x,me.z];let ee=k.isObject3D&&Ze.intersectObject(k,!1)[0];return ee&&Math.hypot(J-le/2,oe-pe/2)>7/ne?[ee.point.x,ee.point.z]:[me.x,me.z]}return i.addEventListener?.("webglcontextlost",N=>{N.preventDefault(),ze.dispose(),k?.releaseShade?.(),le=pe=0,F=void 0}),i.addEventListener?.("webglcontextrestored",()=>{le=pe=0,F=void 0,t.shadowMap.needsUpdate=!0}),{draw:X,pick:se,highlight:q,visible:G,orbit:E,direction:D,steeringFrame:b,loadChapter:Ne,preparePhotos:Se,portraitReady:de,cancelLoading:re,unloadChapter:ve,reset:Ie,stride:Uh,lost:()=>!!t.getContext()?.isContextLost?.(),get stamps(){return U?.stamps},get createSoundscape(){return U?.chapter.createSoundscape},get photosReady(){return!!U?.capture}}}return pm(P1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
