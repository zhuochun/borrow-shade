var District=(()=>{var fl=Object.defineProperty;var Wm=Object.getOwnPropertyDescriptor;var Xm=Object.getOwnPropertyNames;var qm=Object.prototype.hasOwnProperty;var Br=(i,e)=>{for(var t in e)fl(i,t,{get:e[t],enumerable:!0})},Ym=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Xm(e))!qm.call(i,s)&&s!==t&&fl(i,s,{get:()=>e[s],enumerable:!(n=Wm(e,s))||n.enumerable});return i};var Zm=i=>Ym(fl({},"__esModule",{value:!0}),i);var xM={};Br(xM,{chapterPack:()=>Pu,create:()=>gM,sharedAudio:()=>Hp});var Ou={};Br(Ou,{build:()=>Qp,createSoundscape:()=>hp,loadScene:()=>B1,postcards:()=>Fu});var Gf=0,sh=1,Wf=2;var rh=1,Ka=2,ui=3,Rn=0,dn=1,At=2,Li=0,us=1,Po=2,oh=3,ah=4,Ja=5,Yi=100,Xf=101,qf=102,Yf=103,Zf=104,Lo=200,Do=201,jf=202,Kf=203,Aa=204,Ea=205,Jf=206,$f=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,$a=0,Qa=1,ec=2,Zn=3,gr=4,tc=5,xr=6,nc=7,ch=0,od=1,ad=2,Di=0,cd=1,ld=2,hd=3,ic=4,ud=5,fd=6,dd=7,Gl="attached",pd="detached",lh=300,Ss=301,ws=302,sc=303,rc=304,Uo=306,gn=1e3,ii=1001,nr=1002,Xt=1003,oc=1004;var Ts=1005;var qt=1006,yr=1007;var Jn=1008;var $n=1009,hh=1010,uh=1011,vr=1012,ac=1013,$i=1014,kn=1015,_r=1016,cc=1017,lc=1018,Mr=1020,fh=35902,dh=35899,ph=1021,mh=1022,In=1023,ir=1026,br=1027,Qi=1028,hc=1029,No=1030,uc=1031;var fc=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,yc=37492,vc=37496,_c=37808,Mc=37809,bc=37810,Sc=37811,wc=37812,Tc=37813,Ac=37814,Ec=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Uc=36492,Nc=36494,Fc=36495,Oc=36283,Bc=36284,kc=36285,zc=36286;var fs=2300,ds=2301,Ta=2302,Wl=2400,Xl=2401,ql=2402,md=2500;var gh=0,zo=1,Sr=2,gd=3200,xd=3201;var xh=0,yd=1,Qn="",gt="srgb",nn="srgb-linear",$r="linear",bt="srgb",yh=0,hs=7680,Vo=7681,vh=7682;var As=514;var Ho=517;var Qr=519,vd=512,_d=513,Md=514,_h=515,bd=516,Sd=517,wd=518,Td=519,Ra=35044,Es=35048;var Mh="300 es",Yn=2e3,eo=2001;var Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Zr=Math.PI/180,ps=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function jm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Km(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function Jm(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function Qm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function eg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ng(i,e){return i+Math.random()*(e-i)}function ig(i){return i*(.5-Math.random())}function sg(i){i!==void 0&&(ef=i);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rg(i){return i*Zr}function og(i){return i*ps}function ag(i){return(i&i-1)===0&&i!==0}function cg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ot={DEG2RAD:Zr,RAD2DEG:ps,generateUUID:Fn,clamp:st,euclideanModulo:bh,mapLinear:jm,inverseLerp:Km,lerp:jr,damp:Jm,pingpong:$m,smoothstep:Qm,smootherstep:eg,randInt:tg,randFloat:ng,randFloatSpread:ig,seededRandom:sg,degToRad:rg,radToDeg:og,isPowerOfTwo:ag,ceilPowerOfTwo:cg,floorPowerOfTwo:lg,setQuaternionFromProperEuler:hg,normalize:Mt,denormalize:qn},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,p*M);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}let v=a*M;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new k,tf=new On,et=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],y=s[4],v=s[7],T=s[2],w=s[5],A=s[8];return r[0]=o*x+a*M+c*T,r[3]=o*g+a*y+c*w,r[6]=o*p+a*v+c*A,r[1]=l*x+h*M+u*T,r[4]=l*g+h*y+u*w,r[7]=l*p+h*v+u*A,r[2]=f*x+d*M+m*T,r[5]=f*g+d*y+m*w,r[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new et;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=sr("canvas");return i.style.display="block",i}var nf={};function rr(i){i in nf||(nf[i]=!0,console.warn(i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var ct=ug();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=sr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fg=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ml(s[o].image)):r.push(ml(s[o]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dg=0,gl=new k,kt=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=qt,o=Jn,a=In,c=$n,l=i.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Fn(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=lh;kt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,T=(p+1)/2,w=(h+f)/4,A=(u+x)/4,R=(m+g)/4;return y>v&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},to=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Qo.subVectors(this.max,kr),Hs.subVectors(e.a,kr),Gs.subVectors(e.b,kr),Ws.subVectors(e.c,kr),ki.subVectors(Gs,Hs),zi.subVectors(Ws,Gs),os.subVectors(Hs,Ws);let t=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-os.z,os.y,ki.z,0,-ki.x,zi.z,0,-zi.x,os.z,0,-os.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return!xl(t,Hs,Gs,Ws,Qo)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Hs,Gs,Ws,Qo))?!1:(ea.crossVectors(ki,zi),t=[ea.x,ea.y,ea.z],xl(t,Hs,Gs,Ws,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new k,new k,new k,new k,new k,new k,new k,new k],Gn=new k,$o=new Lt,Hs=new k,Gs=new k,Ws=new k,ki=new k,zi=new k,os=new k,kr=new k,Qo=new k,ea=new k,as=new k;function xl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=e.dot(as),l=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pg=new Lt,zr=new k,yl=new k,xn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(yl)),this.expandByPoint(zr.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new k,vl=new k,ta=new k,Vi=new k,_l=new k,na=new k,Ml=new k,Zi=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=Vi.dot(this.direction),c=-Vi.dot(ta),l=Vi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vl).addScaledVector(ta,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){_l.subVectors(t,e),na.subVectors(n,e),Ml.crossVectors(_l,na);let o=this.direction.dot(Ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);let c=a*this.direction.dot(na.crossVectors(Vi,na));if(c<0)return null;let l=a*this.direction.dot(_l.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(Ml);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mg,e,gg)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Hi.crossVectors(n,An),Hi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Hi.crossVectors(n,An)),Hi.normalize(),ia.crossVectors(An,Hi),s[0]=Hi.x,s[4]=ia.x,s[8]=An.x,s[1]=Hi.y,s[5]=ia.y,s[9]=An.y,s[2]=Hi.z,s[6]=ia.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],y=n[7],v=n[11],T=n[15],w=s[0],A=s[4],R=s[8],S=s[12],b=s[1],I=s[5],C=s[9],P=s[13],N=s[2],V=s[6],B=s[10],ee=s[14],W=s[3],ie=s[7],Z=s[11],ue=s[15];return r[0]=o*w+a*b+c*N+l*W,r[4]=o*A+a*I+c*V+l*ie,r[8]=o*R+a*C+c*B+l*Z,r[12]=o*S+a*P+c*ee+l*ue,r[1]=h*w+u*b+f*N+d*W,r[5]=h*A+u*I+f*V+d*ie,r[9]=h*R+u*C+f*B+d*Z,r[13]=h*S+u*P+f*ee+d*ue,r[2]=m*w+x*b+g*N+p*W,r[6]=m*A+x*I+g*V+p*ie,r[10]=m*R+x*C+g*B+p*Z,r[14]=m*S+x*P+g*ee+p*ue,r[3]=M*w+y*b+v*N+T*W,r[7]=M*A+y*I+v*V+T*ie,r[11]=M*R+y*C+v*B+T*Z,r[15]=M*S+y*P+v*ee+T*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,T=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,w=t*M+n*y+s*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=M*A,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*A,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=y*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=v*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=c*l,y=c*h,v=c*u,T=n.x,w=n.y,A=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+y)*A,s[9]=(g-M)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),a=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Wn.copy(this);let l=1/r,h=1/o,u=1/a;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===eo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Yn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===eo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xs=new k,Wn=new Ye,mg=new k(0,0,0),gg=new k(1,1,1),Hi=new k,ia=new k,An=new k,of=new Ye,af=new On,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xg=0,cf=new k,qs=new On,yi=new Ye,sa=new k,Vr=new k,yg=new k,vg=new On,lf=new k(1,0,0),hf=new k(0,1,0),uf=new k(0,0,1),ff={type:"added"},_g={type:"removed"},Ys={type:"childadded",child:null},bl={type:"childremoved",child:null},Tt=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new jn,n=new On,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new et}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Vr,sa,this.up):yi.lookAt(sa,Vr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(yi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_g),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new k(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new k,vi=new k,Sl=new k,_i=new k,Zs=new k,js=new k,df=new k,wl=new k,Tl=new k,Al=new k,El=new ht,Rl=new ht,Cl=new ht,Xi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),vi.subVectors(n,t),Sl.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(vi),c=Xn.dot(Sl),l=vi.dot(vi),h=vi.dot(Sl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(o,_i.y),c.addScaledVector(a,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return El.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Rl,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),vi.subVectors(e,t),Xn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Xn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),js.subVectors(r,n),wl.subVectors(e,n);let c=Zs.dot(wl),l=js.dot(wl);if(c<=0&&l<=0)return t.copy(n);Tl.subVectors(e,s);let h=Zs.dot(Tl),u=js.dot(Tl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Zs,o);Al.subVectors(e,r);let d=Zs.dot(Al),m=js.dot(Al);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(js,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return df.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(df,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Zs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=bh(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Il(o,r,e+1/3),this.g=Il(o,r,e),this.b=Il(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return ct.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=gt){ct.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ra);let n=jr(Gi.h,ra.h,t),s=jr(Gi.s,ra.s,t),r=jr(Gi.l,ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ne;Ne.NAMES=Rd;var Mg=0,yn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=us,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ea,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ze=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new k,oa=new Ae,bg=0,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}};var no=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sg=0,Un=new Ye,Pl=new Tt,Ks=new k,En=new Lt,Hr=new Lt,Kt=new k,yt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?io:no)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(En.min,Hr.min),En.expandByPoint(Kt),Kt.addVectors(En.max,Hr.max),En.expandByPoint(Kt)):(En.expandByPoint(Hr.min),En.expandByPoint(Hr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(e,l),Kt.add(Ks)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;let l=new k,h=new k,u=new k,f=new Ae,d=new Ae,m=new Ae,x=new k,g=new k;function p(R,S,b){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(I),a[R].add(x),a[S].add(x),a[b].add(x),c[R].add(g),c[S].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){let b=M[R],I=b.start,C=b.count;for(let P=I,N=I+C;P<N;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new k,v=new k,T=new k,w=new k;function A(R){T.fromBufferAttribute(s,R),w.copy(T);let S=a[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(w,S);let I=v.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,S=M.length;R<S;++R){let b=M[R],I=b.start,C=b.count;for(let P=I,N=I+C;P<N;P+=3)A(e.getX(P+0)),A(e.getX(P+1)),A(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ye,cs=new Zi,aa=new xn,mf=new k,ca=new k,la=new k,ha=new k,Ll=new k,ua=new k,gf=new k,fa=new k,ze=class extends Tt{constructor(e=new yt,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ll.fromBufferAttribute(u,e),o?ua.addScaledVector(Ll,h):ua.addScaledVector(Ll.sub(t),h))}t.add(ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(aa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(aa,mf)===null||cs.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),cs.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,T=y;v<T;v+=3){let w=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=da(this,p,e,n,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=da(this,o,e,n,l,h,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,T=y;v<T;v+=3){let w=v,A=v+1,R=v+2;s=da(this,p,e,n,l,h,u,w,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=g,y=g+1,v=g+2;s=da(this,o,e,n,l,h,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function wg(i,e,t,n,s,r,o,a){let c;if(e.side===dn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Rn,a),c===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fa);return l<t.near||l>t.far?null:{distance:l,point:fa.clone(),object:i}}function da(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ca),i.getVertexPosition(c,la),i.getVertexPosition(l,ha);let h=wg(i,e,t,n,ca,la,ha,gf);if(h){let u=new k;Xi.getBarycoord(gf,ca,la,ha,u),s&&(h.uv=Xi.getInterpolatedAttribute(s,a,c,l,u,new Ae)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,c,l,u,new Ae)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Xi.getNormal(ca,la,ha,f.normal),h.face=f,h.barycoord=u}return h}var Yt=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function m(x,g,p,M,y,v,T,w,A,R,S){let b=v/A,I=T/R,C=v/2,P=T/2,N=w/2,V=A+1,B=R+1,ee=0,W=0,ie=new k;for(let Z=0;Z<B;Z++){let ue=Z*I-P;for(let J=0;J<V;J++){let $=J*b-C;ie[x]=$*M,ie[g]=ue*y,ie[p]=N,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(J/A),u.push(1-Z/R),ee+=1}}for(let Z=0;Z<R;Z++)for(let ue=0;ue<A;ue++){let J=f+ue+V*Z,$=f+ue+V*(Z+1),ge=f+(ue+1)+V*(Z+1),ye=f+(ue+1)+V*Z;c.push(J,$,ye),c.push($,ge,ye),W+=6}a.addGroup(d,W,S),d+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Cd={clone:Rs,merge:ln},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ms=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new k,xf=new Ae,yf=new Ae,Vt=class extends ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,yf),t.subVectors(yf,xf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,$s=1,La=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Js,$s,e,t);r.layers=this.layers,this.add(r);let o=new Vt(Js,$s,e,t);o.layers=this.layers,this.add(o);let a=new Vt(Js,$s,e,t);a.layers=this.layers,this.add(a);let c=new Vt(Js,$s,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Js,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},so=class extends kt{constructor(e=[],t=Ss,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Li});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=qt),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var gs=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new k,hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vf=new k,_f=new ht,Mf=new ht,Cg=new k,bf=new Ye,pa=new k,Dl=new xn,Sf=new Ye,Ul=new Zi,ro=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gl,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Lt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pa),this.boundingSphere.expandByPoint(pa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dl.copy(this.boundingSphere),Dl.applyMatrix4(s),e.ray.intersectsSphere(Dl)!==!1&&(Sf.copy(s).invert(),Ul.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&Ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ul)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;_f.fromBufferAttribute(s.attributes.skinIndex,e),Mf.fromBufferAttribute(s.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Mf.getComponent(r);if(o!==0){let a=_f.getComponent(r);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cg.copy(vf).applyMatrix4(bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wi=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Xt,h=Xt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=new Ye,Ig=new Ye,oo=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ig;wf.multiplyMatrices(a,t[r]),wf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wi(t,e,e,In,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ji=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new Ye,Tf=new Ye,ma=[],Af=new Lt,Pg=new Ye,Gr=new ze,Wr=new xn,cn=class extends ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Lt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Af.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Wr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Tf.multiplyMatrices(n,Qs),Gr.matrixWorld=Tf,Gr.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,t.push(c)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wi(new Float32Array(s*this.count),s,this.count,Qi,kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nl=new k,Lg=new k,Dg=new et,Nn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nl.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dg.getNormalMatrix(e),s=this.coplanarPoint(Nl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new xn,Ug=new Ae(.5,.5),ga=new k,Bn=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-m,T-M).normalize(),s[1].setComponents(l+o,d+h,p+m,T+M).normalize(),s[2].setComponents(l+a,d+u,p+x,T+y).normalize(),s[3].setComponents(l-a,d-u,p-x,T-y).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,T-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,T-v).normalize(),t===Yn)s[5].setComponents(l+c,d+f,p+g,T+v).normalize();else if(t===eo)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Ug.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ua=new k,Na=new k,Ef=new Ye,Xr=new Zi,xa=new xn,Fl=new k,Rf=new k,xs=class extends Tt{constructor(e=new yt,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ua.fromBufferAttribute(t,s-1),Na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Na);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Ef.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),M=h.getX(x+1),y=ya(this,e,Xr,c,p,M,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ya(this,e,Xr,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=ya(this,e,Xr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ya(this,e,Xr,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ya(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),t.distanceSqToSegment(Ua,Na,Fl,Rf)>n)return;Fl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fl);if(!(l<e.near||l>e.far))return{distance:l,point:Rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cf=new k,If=new k,ao=class extends xs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cf.fromBufferAttribute(t,s),If.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cf.distanceTo(If);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends xs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},dr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new Ye,Yl=new Zi,va=new xn,_a=new k,lo=class extends Tt{constructor(e=new yt,t=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;Pf.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);_a.fromBufferAttribute(u,g),Lf(_a,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)_a.fromBufferAttribute(u,m),Lf(_a,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,e,t,n,s,r,o){let a=Yl.distanceSqToPoint(i);if(a<t){let c=new k;Yl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Xt,this.minFilter=Xt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Kn=class extends kt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},uo=class extends kt{constructor(e,t,n=$i,s,r,o,a=Xt,c=Xt,l,h=ir,u=1){if(h!==ir&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fo=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vn=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new k,h=new Ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},po=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function M(){let v=new k,T=new k,w=0,A=(t-e)/n;for(let R=0;R<=r;R++){let S=[],b=R/r,I=b*(t-e)+e;for(let C=0;C<=s;C++){let P=C/s,N=P*c+a,V=Math.sin(N),B=Math.cos(N);T.x=I*V,T.y=-b*n+g,T.z=I*B,u.push(T.x,T.y,T.z),v.set(V,A,B).normalize(),f.push(v.x,v.y,v.z),d.push(P,1-b),S.push(m++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let b=x[S][R],I=x[S+1][R],C=x[S+1][R+1],P=x[S][R+1];(e>0||S!==0)&&(h.push(b,I,P),w+=3),(t>0||S!==r-1)&&(h.push(I,C,P),w+=3)}l.addGroup(p,w,0),p+=w}function y(v){let T=m,w=new Ae,A=new k,R=0,S=v===!0?e:t,b=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let I=m;for(let C=0;C<=s;C++){let N=C/s*c+a,V=Math.cos(N),B=Math.sin(N);A.x=S*B,A.y=g*b,A.z=S*V,u.push(A.x,A.y,A.z),f.push(0,b,0),w.x=V*.5+.5,w.y=B*.5*b+.5,d.push(w.x,w.y),m++}for(let C=0;C<s;C++){let P=T+C,N=I+C;v===!0?h.push(N,N+1,P):h.push(N+1,N,P),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new Ye;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(st(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends pr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ma=new k,Ol=new Th,Bl=new Th,kl=new Th,Oa=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ma.subVectors(s[0],s[1]).add(s[0]),l=Ma);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ol.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Bl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),kl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Bl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),kl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ol.calc(c),Bl.calc(c),kl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ng(i,e){let t=1-i;return t*t*e}function Fg(i,e){return 2*(1-i)*i*e}function Og(i,e){return i*i*e}function Kr(i,e,t,n){return Ng(i,e)+Fg(i,t)+Og(i,n)}function Bg(i,e){let t=1-i;return t*t*t*e}function kg(i,e){let t=1-i;return 3*t*t*i*e}function zg(i,e){return 3*(1-i)*i*i*e}function Vg(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Bg(i,e)+kg(i,t)+zg(i,n)+Vg(i,s)}var mo=class extends Cn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends Cn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(e,s.x,r.x,o.x,a.x),Jr(e,s.y,r.y,o.y,a.y),Jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Cn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends Cn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Cn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends Cn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(e,s.x,r.x,o.x),Kr(e,s.y,r.y,o.y),Kr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Df(a,c.x,l.x,h.x,u.x),Df(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:Oa,CubicBezierCurve:mo,CubicBezierCurve3:Ba,EllipseCurve:pr,LineCurve:go,LineCurve3:ka,QuadraticBezierCurve:xo,QuadraticBezierCurve3:Ti,SplineCurve:yo}),za=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zl[s.type]().fromJSON(s))}return this}},vo=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new go(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new mo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new pr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ri=class extends vo{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new vo().fromJSON(s))}return this}};function Hg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Id(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Yg(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return _o(r,o,t,a,c,l,0),o}function Id(i,e,t,n,s){let r;if(s===s0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(bo(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _o(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Wg(i,n,s,r):Gg(i)){e.push(c.i,i.i,l.i),bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Xg(ys(i),e),_o(i,e,t,n,s,r,2)):o===2&&qg(i,e,t,n,s,r):_o(ys(i),e,t,n,s,r,1);break}}}function Gg(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Yr(s,a,r,c,o,l,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Wg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=jl(d,m,e,t,n),M=jl(x,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Yr(a,h,c,u,l,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Yr(a,h,c,u,l,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Yr(a,h,c,u,l,f,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Yr(a,h,c,u,l,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&Ld(n,t,t.next,s)&&Mo(n,s)&&Mo(s,n)&&(e.push(n.i,t.i,s.i),bo(t),bo(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function qg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t0(o,a)){let c=Dd(o,a);o=ys(o,o.next),c=ys(c,c.next),_o(o,e,t,n,s,r,0),_o(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Id(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(e0(l))}s.sort(Zg);for(let r=0;r<s.length;r++)t=jg(s[r],t);return t}function Zg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jg(i,e){let t=Kg(i,e);if(!t)return e;let n=Dd(t,i);return ys(n,n.next),ys(t,t.next)}function Kg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Mo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Jg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Jg(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function $g(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qg(s)}function Qg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function e0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pd(i,e,t,n,s,r,o,a)}function t0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!n0(i,e)&&(Mo(i,e)&&Mo(e,i)&&i0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||mr(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function Ld(i,e,t,n){let s=Sa(Ot(i,e,t)),r=Sa(Ot(i,e,n)),o=Sa(Ot(t,n,i)),a=Sa(Ot(t,n,e));return!!(s!==r&&o!==a||s===0&&ba(i,t,e)||r===0&&ba(i,n,e)||o===0&&ba(t,i,n)||a===0&&ba(t,e,n))}function ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sa(i){return i>0?1:i<0?-1:0}function n0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mo(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function i0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dd(i,e){let t=Kl(i.i,i.x,i.y),n=Kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uf(i,e,t,n){let s=Kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jl=class{static triangulate(e,t,n=2){return Hg(e,t,n)}},qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nf(e),Ff(n,e);let o=e.length;t.forEach(Nf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ff(n,t[c]);let a=Jl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ff(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vs=class i extends yt{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new k,f=new Ae,d=new k,m=new k,x=new k,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=t;M++){let y=n+M*h*s,v=Math.sin(y),T=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),f.x=M/t,f.y=w/(e.length-1),a.push(f.x,f.y);let A=c[3*w+0]*v,R=c[3*w+1],S=c[3*w+0]*T;l.push(A,R,S)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let v=y+M*e.length,T=v,w=v+e.length,A=v+e.length+1,R=v+1;r.push(T,w,R),r.push(A,R,w)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,v=M+l*(p+1),T=M+1+l*(p+1),w=M+1+l*p;d.push(y,v,w),d.push(v,T,w)}this.setIndex(d),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ki=class i extends yt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new k,m=new Ae;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,y=M,v=M+n+1,T=M+n+2,w=M+1;a.push(y,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ai=class i extends yt{constructor(e=new ri([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;qi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let M=m[g];qi.isClockWise(M)===!0&&(m[g]=M.reverse())}let x=qi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){let M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){let M=x[g],y=M[0]+u,v=M[1]+u,T=M[2]+u;n.push(y,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function r0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var _s=class i extends yt{constructor(e=new Ti(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Ae,h=new k,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),M(),p()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],T=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,R=Math.sin(A),S=-Math.cos(A);c.x=S*v.x+R*T.x,c.y=S*v.y+R*T.y,c.z=S*v.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let T=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),A=(s+1)*y+v,R=(s+1)*(y-1)+v;m.push(T,w,R),m.push(w,A,R)}}function M(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ht=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_n=class extends Ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Va=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function a0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Of(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Ud(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,a=2*t-n;break;case ql:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xl:o=e,c=2*n-t;break;case ql:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[l+T]+y*o[c+T]+v*o[u+T];return r}},Wa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Xa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fs:t=this.InterpolantFactoryMethodDiscrete;break;case ds:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return ds;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&o0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ds;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=fs;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var oi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};oi.prototype.ValueTypeName="number";var qa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)On.slerpFlat(r,0,o,l-a,o,l,c);return r}},ai=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=fs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};ci.prototype.ValueTypeName="vector";var wo=class{constructor(e="",t=-1,n=[],s=md){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(l0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=a0(c);c=Of(c,1,h),l=Of(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new oi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Ud(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new oi(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ci,d+".position",f,"pos",s),n(ai,d+".quaternion",f,"rot",s),n(ci,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return ci;case"color":return So;case"quaternion":return ai;case"bool":case"boolean":return Ri;case"string":return Ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function l0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(i.type);if(i.times===void 0){let t=[],n=[];Ud(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ya=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nd=new Ya,li=class{constructor(e){this.manager=e!==void 0?e:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},$l=class extends Error{constructor(e,t){super(e),this.response=t}},Ji=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=si.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let w=0,A=h.length;w<A;w++){let R=h[w];R.onProgress&&R.onProgress(T)}p.enqueue(v),M()}},y=>{p.error(y)})}}});return new Response(g)}else throw new $l(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{si.add(`file:${e}`,l);let h=Mi[e];delete Mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=new WeakMap,Za=class extends li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=er.get(o);u===void 0&&(u=[],er.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=sr("img");function c(){h(),t&&t(this);let u=er.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}er.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),si.remove(`image:${e}`);let f=er.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var To=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new Za(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bs=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zl=new Ye,Bf=new k,kf=new k,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=class extends Ao{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Eo=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zf=new Ye,qr=new k,Vl=new k,eh=class extends Ao{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),Vl.copy(n.position),Vl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vl),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf,n.coordinateSystem,n.reversedDepth)}},Ro=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ii=class extends ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends Ao{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Hl=new WeakMap,Co=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Hl.has(o)===!0)s&&s(Hl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Hl.set(c,l),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ja=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",h0=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",u0="[^"+Ah.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",Eh),d0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),g0=new RegExp("^"+f0+d0+p0+m0+"$"),x0=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=nh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var Vf=new Ye,Io=class{constructor(e,t,n=0,s=1/0){this.ray=new Zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,n=[]){return ih(e,this,n,t),n.sort(Hf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ih(e[s],this,n,t);return n.sort(Hf),n}};function Hf(i,e){return i.distance-e.distance}function ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ih(r[o],e,t,!0)}}function Rh(i,e,t,n){let s=y0(n);switch(t){case ph:return i*e;case Qi:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case No:return i*e*2/s.components*s.byteLength;case uc:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case fc:return i*e*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case xc:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case $n:case hh:return{byteLength:1,components:1};case vr:case uh:case _r:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case $i:case ac:case kn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,vx=`struct PhysicalMaterial {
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
}`,_x=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ey=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Jy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:E0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:I0,begin_vertex:P0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:V0,color_pars_vertex:H0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:$0,envmap_fragment:Q0,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ox,fog_pars_fragment:ax,gradientmap_pars_fragment:cx,lightmap_pars_fragment:lx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:fx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:yx,lights_physical_pars_fragment:vx,lights_fragment_begin:_x,lights_fragment_maps:Mx,lights_fragment_end:bx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Ix,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Ux,morphnormal_vertex:Nx,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:kx,normal_pars_fragment:zx,normal_pars_vertex:Vx,normal_vertex:Hx,normalmap_pars_fragment:Gx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Zx,packing:jx,premultiplied_alpha_fragment:Kx,project_vertex:Jx,dithering_fragment:$x,dithering_pars_fragment:Qx,roughnessmap_fragment:ey,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ny,shadowmap_pars_vertex:iy,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:oy,skinning_pars_vertex:ay,skinning_vertex:cy,skinnormal_vertex:ly,specularmap_fragment:hy,specularmap_pars_fragment:uy,tonemapping_fragment:fy,tonemapping_pars_fragment:dy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:xy,uv_vertex:yy,worldpos_vertex:vy,background_vert:_y,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:Sy,cube_vert:wy,cube_frag:Ty,depth_vert:Ay,depth_frag:Ey,distanceRGBA_vert:Ry,distanceRGBA_frag:Cy,equirect_vert:Iy,equirect_frag:Py,linedashed_vert:Ly,linedashed_frag:Dy,meshbasic_vert:Uy,meshbasic_frag:Ny,meshlambert_vert:Fy,meshlambert_frag:Oy,meshmatcap_vert:By,meshmatcap_frag:ky,meshnormal_vert:zy,meshnormal_frag:Vy,meshphong_vert:Hy,meshphong_frag:Gy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:Zy,points_frag:jy,shadow_vert:Ky,shadow_frag:Jy,sprite_vert:$y,sprite_frag:Qy},Le={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},fi={basic:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([Le.points,Le.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([Le.common,Le.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([Le.sprite,Le.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:ln([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:ln([Le.lights,Le.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};fi.physical={uniforms:ln([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Vc={r:0,b:0,g:0},Cs=new jn,ev=new Ye;function tv(i,e,t,n,s,r,o){let a=new Ne(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,T=m(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===Uo)?(h===void 0&&(h=new ze(new Yt(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Rs(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Cs)),h.material.toneMapped=ct.getTransfer(T.colorSpace)!==bt,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ze(new vt(2,2),new Jt({name:"BackgroundMaterial",uniforms:Rs(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Vc,wh(i)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:M}}function nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,I,C,P,N){let V=!1,B=u(P,C,I);r!==B&&(r=B,l(r.object)),V=d(b,P,C,N),V&&m(b,P,C,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(b,I,C,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,C){let P=C.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let V=N[I.id];V===void 0&&(V={},N[I.id]=V);let B=V[P];return B===void 0&&(B=f(c()),V[P]=B),B}function f(b){let I=[],C=[],P=[];for(let N=0;N<t;N++)I[N]=0,C[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:P,object:b,attributes:{},index:null}}function d(b,I,C,P){let N=r.attributes,V=I.attributes,B=0,ee=C.getAttributes();for(let W in ee)if(ee[W].location>=0){let Z=N[W],ue=V[W];if(ue===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),Z===void 0||Z.attribute!==ue||ue&&Z.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function m(b,I,C,P){let N={},V=I.attributes,B=0,ee=C.getAttributes();for(let W in ee)if(ee[W].location>=0){let Z=V[W];Z===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let ue={};ue.attribute=Z,Z&&Z.data&&(ue.data=Z.data),N[W]=ue,B++}r.attributes=N,r.attributesNum=B,r.index=P}function x(){let b=r.newAttributes;for(let I=0,C=b.length;I<C;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){let C=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;C[b]=1,P[b]===0&&(i.enableVertexAttribArray(b),P[b]=1),N[b]!==I&&(i.vertexAttribDivisor(b,I),N[b]=I)}function M(){let b=r.newAttributes,I=r.enabledAttributes;for(let C=0,P=I.length;C<P;C++)I[C]!==b[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function y(b,I,C,P,N,V,B){B===!0?i.vertexAttribIPointer(b,I,C,N,V):i.vertexAttribPointer(b,I,C,P,N,V)}function v(b,I,C,P){x();let N=P.attributes,V=C.getAttributes(),B=I.defaultAttributeValues;for(let ee in V){let W=V[ee];if(W.location>=0){let ie=N[ee];if(ie===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){let Z=ie.normalized,ue=ie.itemSize,J=e.get(ie);if(J===void 0)continue;let $=J.buffer,ge=J.type,ye=J.bytesPerElement,Q=ge===i.INT||ge===i.UNSIGNED_INT||ie.gpuType===ac;if(ie.isInterleavedBufferAttribute){let de=ie.data,_e=de.stride,be=ie.offset;if(de.isInstancedInterleavedBuffer){for(let we=0;we<W.locationSize;we++)p(W.location+we,de.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let we=0;we<W.locationSize;we++)g(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,$);for(let we=0;we<W.locationSize;we++)y(W.location+we,ue/W.locationSize,ge,Z,_e*ye,(be+ue/W.locationSize*we)*ye,Q)}else{if(ie.isInstancedBufferAttribute){for(let de=0;de<W.locationSize;de++)p(W.location+de,ie.meshPerAttribute);b.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let de=0;de<W.locationSize;de++)g(W.location+de);i.bindBuffer(i.ARRAY_BUFFER,$);for(let de=0;de<W.locationSize;de++)y(W.location+de,ue/W.locationSize,ge,Z,ue*ye,ue/W.locationSize*de*ye,Q)}}else if(B!==void 0){let Z=B[ee];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(W.location,Z);break;case 3:i.vertexAttrib3fv(W.location,Z);break;case 4:i.vertexAttrib4fv(W.location,Z);break;default:i.vertexAttrib1fv(W.location,Z)}}}}M()}function T(){R();for(let b in n){let I=n[b];for(let C in I){let P=I[C];for(let N in P)h(P[N].object),delete P[N];delete I[C]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let C in I){let P=I[C];for(let N in P)h(P[N].object),delete P[N];delete I[C]}delete n[b.id]}function A(b){for(let I in n){let C=n[I];if(C[b.id]===void 0)continue;let P=C[b.id];for(let N in P)h(P[N].object),delete P[N];delete C[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function iv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===_r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==kn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function rv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,y=M*4,v=p.clippingState||null;c.value=v,v=h(m,f,y,d);for(let T=0;T!==y;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function ov(i){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=Ss:a===rc&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Da(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=4,Fd=[.125,.215,.35,.446,.526,.582],Ls=20,Ch=new Ii,Od=new Ne,Ih=null,Ph=0,Lh=0,Dh=!1,Ps=(1+Math.sqrt(5))/2,wr=1/Ps,Bd=[new k(-Ps,wr,0),new k(Ps,wr,0),new k(-wr,0,Ps),new k(wr,0,Ps),new k(0,Ps,-wr),new k(0,Ps,wr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],av=new k,Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=av}=r;Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Ph,Lh),this._renderer.xr.enabled=Dh,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:_r,format:In,colorSpace:nn,depthBuffer:!1},s=kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cv(r)),this._blurMaterial=lv(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Ch)}_sceneToCubeUV(e,t,n,s,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Od),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ze({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new ze(new Yt,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Od),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Hc(s,v*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bd[(s-r-1)%Bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let p=[],M=0;for(let A=0;A<Ls;++A){let R=A/x,S=Math.exp(-R*R/2);p.push(S),A===0?M+=S:A<g&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let v=this._sizeLods[s],T=3*v*(s>y-Tr?s-y+Tr:0),w=4*(this._cubeSize-v);Hc(t,T,w,3*v,2*v),c.setRenderTarget(t),c.render(u,Ch)}};function cv(i){let e=[],t=[],n=[],s=i,r=i-Tr+1+Fd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Tr?c=Fd[o-i+Tr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,R=w>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(S,x*m*w),y.set(f,g*m*w);let b=[w,w,w,w,w,w];v.set(b,p*m*w)}let T=new yt;T.setAttribute("position",new Bt(M,x)),T.setAttribute("uv",new Bt(y,g)),T.setAttribute("faceIndex",new Bt(v,p)),e.push(T),s>Tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kd(i,e,t){let n=new sn(i,e,t);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lv(i,e,t){let n=new Float32Array(Ls),s=new k(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function zd(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Vd(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function hv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sc||c===rc,h=c===Ss||c===ws;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Wc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function uv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,v=M.length;y<v;y+=3){let T=M[y+0],w=M[y+1],A=M[y+2];f.push(T,w,w,A,A,T)}}else if(m!==void 0){let M=m.array;x=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let T=y+0,w=y+1,A=y+2;f.push(T,w,w,A,A,T)}}else return;let g=new(Sh(f)?io:no)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mv(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*T*4*u),A=new to(w,v,T,u);A.type=kn,A.needsUpdate=!0;let R=y*4;for(let b=0;b<u;b++){let I=g[b],C=p[b],P=M[b],N=v*T*4*b;for(let V=0;V<I.count;V++){let B=V*R;d===!0&&(s.fromBufferAttribute(I,V),w[N+B+0]=s.x,w[N+B+1]=s.y,w[N+B+2]=s.z,w[N+B+3]=0),m===!0&&(s.fromBufferAttribute(C,V),w[N+B+4]=s.x,w[N+B+5]=s.y,w[N+B+6]=s.z,w[N+B+7]=0),x===!0&&(s.fromBufferAttribute(P,V),w[N+B+8]=s.x,w[N+B+9]=s.y,w[N+B+10]=s.z,w[N+B+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ae(v,T)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var op=new kt,Hd=new uo(1,1),ap=new to,cp=new Pa,lp=new so,Gd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),jt(t,n)}}function bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),jt(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),jt(t,n)}}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hd.compareFunction=_h,r=Hd):r=op,t.setTexture2D(e||r,s)}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function Uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lp,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ap,s)}function Fv(i){switch(i){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return _v;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Ov(i,e){i.uniform1fv(this.addr,e)}function Bv(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function kv(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function zv(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function Vv(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hv(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gv(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wv(i,e){i.uniform1iv(this.addr,e)}function Xv(i,e){i.uniform2iv(this.addr,e)}function qv(i,e){i.uniform3iv(this.addr,e)}function Yv(i,e){i.uniform4iv(this.addr,e)}function Zv(i,e){i.uniform1uiv(this.addr,e)}function jv(i,e){i.uniform2uiv(this.addr,e)}function Kv(i,e){i.uniform3uiv(this.addr,e)}function Jv(i,e){i.uniform4uiv(this.addr,e)}function $v(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||op,r[o])}function Qv(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function e_(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||lp,r[o])}function t_(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ap,r[o])}function n_(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return kv;case 35666:return zv;case 35674:return Vv;case 35675:return Hv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return jv;case 36295:return Kv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fv(t.type)}},Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function i_(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zd(t,l===void 0?new Nh(a,i,e):new Fh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Oh(a),Zd(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);i_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var s_=37297,r_=0;function o_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Kd=new et;function a_(i){ct._getMatrix(Kd,ct.workingColorSpace,i);let e=`mat3( ${Kd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(e),a)}else return r}function c_(i,e){let t=a_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l_(i,e){let t;switch(e){case cd:t="Linear";break;case ld:t="Reinhard";break;case hd:t="Cineon";break;case ic:t="ACESFilmic";break;case fd:t="AgX";break;case dd:t="Neutral";break;case ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new k;function h_(){ct.getLuminanceCoefficients(Gc);let i=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function f_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Go(i){return i!==""}function $d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(p_,g_)}var m_=new Map;function g_(i,e){let t=Ke[e];if(t===void 0){let n=m_.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bh(t)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(x_,y_)}function y_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function v_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function __(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:e="ENVMAP_MODE_REFRACTION";break}return e}function b_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ch:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function S_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v_(t),l=__(t),h=M_(t),u=b_(t),f=S_(t),d=u_(t),m=f_(r),x=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(g=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Di?l_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,c_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),o=Bh(o),o=$d(o,t),o=Qd(o,t),a=Bh(a),a=$d(a,t),a=Qd(a,t),o=ep(o),a=ep(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+g+o,v=M+p+a,T=jd(s,s.VERTEX_SHADER,y),w=jd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(I){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(w)||"",V=C.trim(),B=P.trim(),ee=N.trim(),W=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,w);else{let Z=Jd(s,T,"vertex"),ue=Jd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Z+`
`+ue)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||ee==="")&&(ie=!1);ie&&(I.diagnostics={runnable:W,programLog:V,vertexShader:{log:B,prefix:g},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new Ar(s,x),S=d_(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,s_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var T_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}};function A_(i,e,t,n,s,r,o){let a=new ar,c=new kh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,I,C,P){let N=C.fog,V=P.geometry,B=S.isMeshStandardMaterial?C.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),W=ee&&ee.mapping===Uo?ee.image.height:null,ie=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ue=Z!==void 0?Z.length:0,J=0;V.morphAttributes.position!==void 0&&(J=1),V.morphAttributes.normal!==void 0&&(J=2),V.morphAttributes.color!==void 0&&(J=3);let $,ge,ye,Q;if(ie){let Ue=fi[ie];$=Ue.vertexShader,ge=Ue.fragmentShader}else $=S.vertexShader,ge=S.fragmentShader,c.update(S),ye=c.getVertexShaderID(S),Q=c.getFragmentShaderID(S);let de=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),be=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,Ee=!!S.map,Ge=!!S.matcap,O=!!ee,Oe=!!S.aoMap,Pe=!!S.lightMap,Te=!!S.bumpMap,Ce=!!S.normalMap,Je=!!S.displacementMap,Fe=!!S.emissiveMap,ke=!!S.metalnessMap,pt=!!S.roughnessMap,tt=S.anisotropy>0,D=S.clearcoat>0,_=S.dispersion>0,H=S.iridescence>0,te=S.sheen>0,ne=S.transmission>0,K=tt&&!!S.anisotropyMap,ve=D&&!!S.clearcoatMap,U=D&&!!S.clearcoatNormalMap,z=D&&!!S.clearcoatRoughnessMap,j=H&&!!S.iridescenceMap,X=H&&!!S.iridescenceThicknessMap,q=te&&!!S.sheenColorMap,F=te&&!!S.sheenRoughnessMap,Y=!!S.specularMap,G=!!S.specularColorMap,fe=!!S.specularIntensityMap,L=ne&&!!S.transmissionMap,se=ne&&!!S.thicknessMap,ae=!!S.gradientMap,oe=!!S.alphaMap,ce=S.alphaTest>0,he=!!S.alphaHash,xe=!!S.extensions,Me=Di;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Be={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:ge,defines:S.defines,customVertexShaderID:ye,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:be,instancingColor:be&&P.instanceColor!==null,instancingMorph:be&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:nn,alphaToCoverage:!!S.alphaToCoverage,map:Ee,matcap:Ge,envMap:O,envMapMode:O&&ee.mapping,envMapCubeUVHeight:W,aoMap:Oe,lightMap:Pe,bumpMap:Te,normalMap:Ce,displacementMap:f&&Je,emissiveMap:Fe,normalMapObjectSpace:Ce&&S.normalMapType===yd,normalMapTangentSpace:Ce&&S.normalMapType===xh,metalnessMap:ke,roughnessMap:pt,anisotropy:tt,anisotropyMap:K,clearcoat:D,clearcoatMap:ve,clearcoatNormalMap:U,clearcoatRoughnessMap:z,dispersion:_,iridescence:H,iridescenceMap:j,iridescenceThicknessMap:X,sheen:te,sheenColorMap:q,sheenRoughnessMap:F,specularMap:Y,specularColorMap:G,specularIntensityMap:fe,transmission:ne,transmissionMap:L,thicknessMap:se,gradientMap:ae,opaque:S.transparent===!1&&S.blending===us&&S.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:he,combine:S.combine,mapUv:Ee&&x(S.map.channel),aoMapUv:Oe&&x(S.aoMap.channel),lightMapUv:Pe&&x(S.lightMap.channel),bumpMapUv:Te&&x(S.bumpMap.channel),normalMapUv:Ce&&x(S.normalMap.channel),displacementMapUv:Je&&x(S.displacementMap.channel),emissiveMapUv:Fe&&x(S.emissiveMap.channel),metalnessMapUv:ke&&x(S.metalnessMap.channel),roughnessMapUv:pt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:ve&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:U&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:X&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:q&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:F&&x(S.sheenRoughnessMap.channel),specularMapUv:Y&&x(S.specularMap.channel),specularColorMapUv:G&&x(S.specularColorMap.channel),specularIntensityMapUv:fe&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:oe&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ce||tt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(Ee||oe),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:P.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:J,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ee&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:Fe&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===At,flipSided:S.side===dn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)b.push(I),b.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=m[S.type],I;if(b){let C=fi[b];I=Cd.clone(C.uniforms)}else I=S.uniforms;return I}function T(S,b){let I;for(let C=0,P=h.length;C<P;C++){let N=h[C];if(N.cacheKey===b){I=N,++I.usedTimes;break}}return I===void 0&&(I=new w_(i,b,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:R}}function E_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||R_),n.length>1&&n.sort(f||np),s.length>1&&s.sort(f||np)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function C_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ne};break;case"SpotLight":t={position:new k,direction:new k,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function P_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L_=0;function D_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U_(i){let e=new I_,t=P_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new Ye,o=new Ye;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,y=0,v=0,T=0,w=0,A=0;l.sort(D_);for(let S=0,b=l.length;S<b;S++){let I=l[S],C=I.color,P=I.intensity,N=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=C.r*P,u+=C.g*P,f+=C.b*P;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],P);A++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=B,d++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(C).multiplyScalar(P),B.distance=N,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[x]=B;let ee=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,ee.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=ee.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=V,v++}x++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(C).multiplyScalar(P),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=B,g++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let ee=I.shadow,W=t.get(I);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=B,m++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(P),B.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=A,n.version=L_++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function sp(i){let e=new U_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function N_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sp(i),e.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function B_(i,e,t){let n=new Bn,s=new Ae,r=new Ae,o=new ht,a=new Va({depthPacking:xd}),c=new Ha,l={},h=t.maxTextureSize,u={[Rn]:dn,[dn]:Rn,[At]:At},f=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let p=this.type;this.render=function(w,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Li),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==ui&&this.type===ui,N=p===ui&&this.type!==ui;for(let V=0,B=w.length;V<B;V++){let ee=w[V],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();if(s.multiply(ie),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y)),W.map===null||P===!0||N===!0){let ue=this.type!==ui?{minFilter:Xt,magFilter:Xt}:{};W.map!==null&&W.map.dispose(),W.map=new sn(s.x,s.y,ue),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Z=W.getViewportCount();for(let ue=0;ue<Z;ue++){let J=W.getViewport(ue);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(o),W.updateMatrices(ee,ue),n=W.getFrustum(),v(A,R,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&M(W,R),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,I)};function M(w,A){let R=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new sn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,R,d,x,null)}function y(w,A,R,S){let b=null,I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=b.uuid,P=A.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let V=N[P];V===void 0&&(V=b.clone(),N[P]=V,A.addEventListener("dispose",T)),b=V}if(b.visible=A.visible,b.wireframe=A.wireframe,S===ui?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=R}return b}function v(w,A,R,S,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let P=e.update(w),N=w.material;if(Array.isArray(N)){let V=P.groups;for(let B=0,ee=V.length;B<ee;B++){let W=V[B],ie=N[W.materialIndex];if(ie&&ie.visible){let Z=y(w,ie,S,b);w.onBeforeShadow(i,w,A,R,P,Z,W),i.renderBufferDirect(R,null,P,Z,w,W),w.onAfterShadow(i,w,A,R,P,Z,W)}}}else if(N.visible){let V=y(w,N,S,b);w.onBeforeShadow(i,w,A,R,P,V,null),i.renderBufferDirect(R,null,P,V,w,null),w.onAfterShadow(i,w,A,R,P,V,null)}}let C=w.children;for(let P=0,N=C.length;P<N;P++)v(C[P],A,R,S,b)}function T(w){w.target.removeEventListener("dispose",T);for(let R in l){let S=l[R],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var k_={[$a]:Qa,[ec]:xr,[gr]:nc,[Zn]:tc,[Qa]:$a,[xr]:ec,[nc]:gr,[tc]:Zn};function z_(i,e){function t(){let L=!1,se=new ht,ae=null,oe=new ht(0,0,0,0);return{setMask:function(ce){ae!==ce&&!L&&(i.colorMask(ce,ce,ce,ce),ae=ce)},setLocked:function(ce){L=ce},setClear:function(ce,he,xe,Me,Be){Be===!0&&(ce*=Me,he*=Me,xe*=Me),se.set(ce,he,xe,Me),oe.equals(se)===!1&&(i.clearColor(ce,he,xe,Me),oe.copy(se))},reset:function(){L=!1,ae=null,oe.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ae=null,oe=null,ce=null;return{setReversed:function(he){if(se!==he){let xe=e.get("EXT_clip_control");he?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),se=he;let Me=ce;ce=null,this.setClear(Me)}},getReversed:function(){return se},setTest:function(he){he?de(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(he){ae!==he&&!L&&(i.depthMask(he),ae=he)},setFunc:function(he){if(se&&(he=k_[he]),oe!==he){switch(he){case $a:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case Zn:i.depthFunc(i.LEQUAL);break;case gr:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case xr:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=he}},setLocked:function(he){L=he},setClear:function(he){ce!==he&&(se&&(he=1-he),i.clearDepth(he),ce=he)},reset:function(){L=!1,ae=null,oe=null,ce=null,se=!1}}}function s(){let L=!1,se=null,ae=null,oe=null,ce=null,he=null,xe=null,Me=null,Be=null;return{setTest:function(Ue){L||(Ue?de(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Ue){se!==Ue&&!L&&(i.stencilMask(Ue),se=Ue)},setFunc:function(Ue,je,$e){(ae!==Ue||oe!==je||ce!==$e)&&(i.stencilFunc(Ue,je,$e),ae=Ue,oe=je,ce=$e)},setOp:function(Ue,je,$e){(he!==Ue||xe!==je||Me!==$e)&&(i.stencilOp(Ue,je,$e),he=Ue,xe=je,Me=$e)},setLocked:function(Ue){L=Ue},setClear:function(Ue){Be!==Ue&&(i.clearStencil(Ue),Be=Ue)},reset:function(){L=!1,se=null,ae=null,oe=null,ce=null,he=null,xe=null,Me=null,Be=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,w=null,A=new Ne(0,0,0),R=0,S=!1,b=null,I=null,C=null,P=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=ee>=2);let ie=null,Z={},ue=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),$=new ht().fromArray(ue),ge=new ht().fromArray(J);function ye(L,se,ae,oe){let ce=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<ae;xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(se+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return he}let Q={};Q[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Zn),Te(!1),Ce(sh),de(i.CULL_FACE),Oe(Li);function de(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function _e(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function be(L,se){return u[L]!==se?(i.bindFramebuffer(L,se),u[L]=se,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function we(L,se){let ae=d,oe=!1;if(L){ae=f.get(se),ae===void 0&&(ae=[],f.set(se,ae));let ce=L.textures;if(ae.length!==ce.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let he=0,xe=ce.length;he<xe;he++)ae[he]=i.COLOR_ATTACHMENT0+he;ae.length=ce.length,oe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ae)}function Ee(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let Ge={[Yi]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};Ge[Yf]=i.MIN,Ge[Zf]=i.MAX;let O={[Lo]:i.ZERO,[Do]:i.ONE,[jf]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Kf]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[$f]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(L,se,ae,oe,ce,he,xe,Me,Be,Ue){if(L===Li){x===!0&&(_e(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),L!==Ja){if(L!==g||Ue!==S){if((p!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,v=Yi),Ue)switch(L){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,y=null,T=null,w=null,A.set(0,0,0),R=0,g=L,S=Ue}return}ce=ce||se,he=he||ae,xe=xe||oe,(se!==p||ce!==v)&&(i.blendEquationSeparate(Ge[se],Ge[ce]),p=se,v=ce),(ae!==M||oe!==y||he!==T||xe!==w)&&(i.blendFuncSeparate(O[ae],O[oe],O[he],O[xe]),M=ae,y=oe,T=he,w=xe),(Me.equals(A)===!1||Be!==R)&&(i.blendColor(Me.r,Me.g,Me.b,Be),A.copy(Me),R=Be),g=L,S=!1}function Pe(L,se){L.side===At?_e(i.CULL_FACE):de(i.CULL_FACE);let ae=L.side===dn;se&&(ae=!ae),Te(ae),L.blending===us&&L.transparent===!1?Oe(Li):Oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let oe=L.stencilWrite;a.setTest(oe),oe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function Ce(L){L!==Gf?(de(i.CULL_FACE),L!==I&&(L===sh?i.cullFace(i.BACK):L===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),I=L}function Je(L){L!==C&&(B&&i.lineWidth(L),C=L)}function Fe(L,se,ae){L?(de(i.POLYGON_OFFSET_FILL),(P!==se||N!==ae)&&(i.polygonOffset(se,ae),P=se,N=ae)):_e(i.POLYGON_OFFSET_FILL)}function ke(L){L?de(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function pt(L){L===void 0&&(L=i.TEXTURE0+V-1),ie!==L&&(i.activeTexture(L),ie=L)}function tt(L,se,ae){ae===void 0&&(ie===null?ae=i.TEXTURE0+V-1:ae=ie);let oe=Z[ae];oe===void 0&&(oe={type:void 0,texture:void 0},Z[ae]=oe),(oe.type!==L||oe.texture!==se)&&(ie!==ae&&(i.activeTexture(ae),ie=ae),i.bindTexture(L,se||Q[L]),oe.type=L,oe.texture=se)}function D(){let L=Z[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function U(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function F(L){ge.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function Y(L,se){let ae=l.get(se);ae===void 0&&(ae=new WeakMap,l.set(se,ae));let oe=ae.get(L);oe===void 0&&(oe=i.getUniformBlockIndex(se,L.name),ae.set(L,oe))}function G(L,se){let oe=l.get(se).get(L);c.get(se)!==oe&&(i.uniformBlockBinding(se,oe,L.__bindingPointIndex),c.set(se,oe))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,Z={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,w=null,A=new Ne(0,0,0),R=0,S=!1,b=null,I=null,C=null,P=null,N=null,$.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:_e,bindFramebuffer:be,drawBuffers:we,useProgram:Ee,setBlending:Oe,setMaterial:Pe,setFlipSided:Te,setCullFace:Ce,setLineWidth:Je,setPolygonOffset:Fe,setScissorTest:ke,activeTexture:pt,bindTexture:tt,unbindTexture:D,compressedTexImage2D:_,compressedTexImage3D:H,texImage2D:j,texImage3D:X,updateUBOMapping:Y,uniformBlockBinding:G,texStorage2D:U,texStorage3D:z,texSubImage2D:te,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:ve,scissor:q,viewport:F,reset:fe}}function V_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,_){return d?new OffscreenCanvas(D,_):sr("canvas")}function x(D,_,H){let te=1,ne=tt(D);if((ne.width>H||ne.height>H)&&(te=H/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let K=Math.floor(te*ne.width),ve=Math.floor(te*ne.height);u===void 0&&(u=m(K,ve));let U=_?m(K,ve):u;return U.width=K,U.height=ve,U.getContext("2d").drawImage(D,0,0,K,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+ve+")."),U}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,_,H,te,ne=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=_;if(_===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),_===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),_===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),_===i.RGBA){let ve=ne?$r:ct.getTransfer(te);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=ve===bt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(D,_){let H;return D?_===null||_===$i||_===Mr?H=i.DEPTH24_STENCIL8:_===kn?H=i.DEPTH32F_STENCIL8:_===vr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$i||_===Mr?H=i.DEPTH_COMPONENT24:_===kn?H=i.DEPTH_COMPONENT32F:_===vr&&(H=i.DEPTH_COMPONENT16),H}function T(D,_){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==qt?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function w(D){let _=D.target;_.removeEventListener("dispose",w),R(_),_.isVideoTexture&&h.delete(_)}function A(D){let _=D.target;_.removeEventListener("dispose",A),b(_)}function R(D){let _=n.get(D);if(_.__webglInit===void 0)return;let H=D.source,te=f.get(H);if(te){let ne=te[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(D),Object.keys(te).length===0&&f.delete(H)}n.remove(D)}function S(D){let _=n.get(D);i.deleteTexture(_.__webglTexture);let H=D.source,te=f.get(H);delete te[_.__cacheKey],o.memory.textures--}function b(D){let _=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(_.__webglFramebuffer[te]))for(let ne=0;ne<_.__webglFramebuffer[te].length;ne++)i.deleteFramebuffer(_.__webglFramebuffer[te][ne]);else i.deleteFramebuffer(_.__webglFramebuffer[te]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[te])}else{if(Array.isArray(_.__webglFramebuffer))for(let te=0;te<_.__webglFramebuffer.length;te++)i.deleteFramebuffer(_.__webglFramebuffer[te]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let te=0;te<_.__webglColorRenderbuffer.length;te++)_.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[te]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let H=D.textures;for(let te=0,ne=H.length;te<ne;te++){let K=n.get(H[te]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[te])}n.remove(D)}let I=0;function C(){I=0}function P(){let D=I;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),I+=1,D}function N(D){let _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function V(D,_){let H=n.get(D);if(D.isVideoTexture&&ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let te=D.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,D,_);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function B(D,_){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Q(H,D,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function ee(D,_){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){Q(H,D,_);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function W(D,_){let H=n.get(D);if(D.version>0&&H.__version!==D.version){de(H,D,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}let ie={[gn]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},Z={[Xt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[yr]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},ue={[vd]:i.NEVER,[Td]:i.ALWAYS,[_d]:i.LESS,[_h]:i.LEQUAL,[Md]:i.EQUAL,[wd]:i.GEQUAL,[bd]:i.GREATER,[Sd]:i.NOTEQUAL};function J(D,_){if(_.type===kn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===qt||_.magFilter===yr||_.magFilter===Ts||_.magFilter===Jn||_.minFilter===qt||_.minFilter===yr||_.minFilter===Ts||_.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ie[_.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ie[_.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ie[_.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Z[_.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Z[_.minFilter]),_.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xt||_.minFilter!==Ts&&_.minFilter!==Jn||_.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $(D,_){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",w));let te=_.source,ne=f.get(te);ne===void 0&&(ne={},f.set(te,ne));let K=N(_);if(K!==D.__cacheKey){ne[K]===void 0&&(ne[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[K].usedTimes++;let ve=ne[D.__cacheKey];ve!==void 0&&(ne[D.__cacheKey].usedTimes--,ve.usedTimes===0&&S(_)),D.__cacheKey=K,D.__webglTexture=ne[K].texture}return H}function ge(D,_,H){return Math.floor(Math.floor(D/H)/_)}function ye(D,_,H,te){let K=D.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,H,te,_.data);else{K.sort((X,q)=>X.start-q.start);let ve=0;for(let X=1;X<K.length;X++){let q=K[ve],F=K[X],Y=q.start+q.count,G=ge(F.start,_.width,4),fe=ge(q.start,_.width,4);F.start<=Y+1&&G===fe&&ge(F.start+F.count-1,_.width,4)===G?q.count=Math.max(q.count,F.start+F.count-q.start):(++ve,K[ve]=F)}K.length=ve+1;let U=i.getParameter(i.UNPACK_ROW_LENGTH),z=i.getParameter(i.UNPACK_SKIP_PIXELS),j=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let X=0,q=K.length;X<q;X++){let F=K[X],Y=Math.floor(F.start/4),G=Math.ceil(F.count/4),fe=Y%_.width,L=Math.floor(Y/_.width),se=G,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,fe,L,se,ae,H,te,_.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,U),i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,j)}}function Q(D,_,H){let te=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=i.TEXTURE_3D);let ne=$(D,_),K=_.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+H);let ve=n.get(K);if(K.version!==ve.__version||ne===!0){t.activeTexture(i.TEXTURE0+H);let U=ct.getPrimaries(ct.workingColorSpace),z=_.colorSpace===Qn?null:ct.getPrimaries(_.colorSpace),j=_.colorSpace===Qn||U===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let X=x(_.image,!1,s.maxTextureSize);X=pt(_,X);let q=r.convert(_.format,_.colorSpace),F=r.convert(_.type),Y=y(_.internalFormat,q,F,_.colorSpace,_.isVideoTexture);J(te,_);let G,fe=_.mipmaps,L=_.isVideoTexture!==!0,se=ve.__version===void 0||ne===!0,ae=K.dataReady,oe=T(_,X);if(_.isDepthTexture)Y=v(_.format===br,_.type),se&&(L?t.texStorage2D(i.TEXTURE_2D,1,Y,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,Y,X.width,X.height,0,q,F,null));else if(_.isDataTexture)if(fe.length>0){L&&se&&t.texStorage2D(i.TEXTURE_2D,oe,Y,fe[0].width,fe[0].height);for(let ce=0,he=fe.length;ce<he;ce++)G=fe[ce],L?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,G.width,G.height,q,F,G.data):t.texImage2D(i.TEXTURE_2D,ce,Y,G.width,G.height,0,q,F,G.data);_.generateMipmaps=!1}else L?(se&&t.texStorage2D(i.TEXTURE_2D,oe,Y,X.width,X.height),ae&&ye(_,X,q,F)):t.texImage2D(i.TEXTURE_2D,0,Y,X.width,X.height,0,q,F,X.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Y,fe[0].width,fe[0].height,X.depth);for(let ce=0,he=fe.length;ce<he;ce++)if(G=fe[ce],_.format!==In)if(q!==null)if(L){if(ae)if(_.layerUpdates.size>0){let xe=Rh(G.width,G.height,_.format,_.type);for(let Me of _.layerUpdates){let Be=G.data.subarray(Me*xe/G.data.BYTES_PER_ELEMENT,(Me+1)*xe/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Me,G.width,G.height,1,q,Be)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,G.width,G.height,X.depth,q,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Y,G.width,G.height,X.depth,0,G.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,G.width,G.height,X.depth,q,F,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Y,G.width,G.height,X.depth,0,q,F,G.data)}else{L&&se&&t.texStorage2D(i.TEXTURE_2D,oe,Y,fe[0].width,fe[0].height);for(let ce=0,he=fe.length;ce<he;ce++)G=fe[ce],_.format!==In?q!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,G.width,G.height,q,G.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Y,G.width,G.height,0,G.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,G.width,G.height,q,F,G.data):t.texImage2D(i.TEXTURE_2D,ce,Y,G.width,G.height,0,q,F,G.data)}else if(_.isDataArrayTexture)if(L){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Y,X.width,X.height,X.depth),ae)if(_.layerUpdates.size>0){let ce=Rh(X.width,X.height,_.format,_.type);for(let he of _.layerUpdates){let xe=X.data.subarray(he*ce/X.data.BYTES_PER_ELEMENT,(he+1)*ce/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,X.width,X.height,1,q,F,xe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,q,F,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,X.width,X.height,X.depth,0,q,F,X.data);else if(_.isData3DTexture)L?(se&&t.texStorage3D(i.TEXTURE_3D,oe,Y,X.width,X.height,X.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,q,F,X.data)):t.texImage3D(i.TEXTURE_3D,0,Y,X.width,X.height,X.depth,0,q,F,X.data);else if(_.isFramebufferTexture){if(se)if(L)t.texStorage2D(i.TEXTURE_2D,oe,Y,X.width,X.height);else{let ce=X.width,he=X.height;for(let xe=0;xe<oe;xe++)t.texImage2D(i.TEXTURE_2D,xe,Y,ce,he,0,q,F,null),ce>>=1,he>>=1}}else if(fe.length>0){if(L&&se){let ce=tt(fe[0]);t.texStorage2D(i.TEXTURE_2D,oe,Y,ce.width,ce.height)}for(let ce=0,he=fe.length;ce<he;ce++)G=fe[ce],L?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,q,F,G):t.texImage2D(i.TEXTURE_2D,ce,Y,q,F,G);_.generateMipmaps=!1}else if(L){if(se){let ce=tt(X);t.texStorage2D(i.TEXTURE_2D,oe,Y,ce.width,ce.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,F,X)}else t.texImage2D(i.TEXTURE_2D,0,Y,q,F,X);g(_)&&p(te),ve.__version=K.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function de(D,_,H){if(_.image.length!==6)return;let te=$(D,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);let K=n.get(ne);if(ne.version!==K.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let ve=ct.getPrimaries(ct.workingColorSpace),U=_.colorSpace===Qn?null:ct.getPrimaries(_.colorSpace),z=_.colorSpace===Qn||ve===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let j=_.isCompressedTexture||_.image[0].isCompressedTexture,X=_.image[0]&&_.image[0].isDataTexture,q=[];for(let he=0;he<6;he++)!j&&!X?q[he]=x(_.image[he],!0,s.maxCubemapSize):q[he]=X?_.image[he].image:_.image[he],q[he]=pt(_,q[he]);let F=q[0],Y=r.convert(_.format,_.colorSpace),G=r.convert(_.type),fe=y(_.internalFormat,Y,G,_.colorSpace),L=_.isVideoTexture!==!0,se=K.__version===void 0||te===!0,ae=ne.dataReady,oe=T(_,F);J(i.TEXTURE_CUBE_MAP,_);let ce;if(j){L&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,fe,F.width,F.height);for(let he=0;he<6;he++){ce=q[he].mipmaps;for(let xe=0;xe<ce.length;xe++){let Me=ce[xe];_.format!==In?Y!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,0,0,Me.width,Me.height,Y,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,fe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,0,0,Me.width,Me.height,Y,G,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,fe,Me.width,Me.height,0,Y,G,Me.data)}}}else{if(ce=_.mipmaps,L&&se){ce.length>0&&oe++;let he=tt(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,fe,he.width,he.height)}for(let he=0;he<6;he++)if(X){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,q[he].width,q[he].height,Y,G,q[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,fe,q[he].width,q[he].height,0,Y,G,q[he].data);for(let xe=0;xe<ce.length;xe++){let Be=ce[xe].image[he].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,0,0,Be.width,Be.height,Y,G,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,fe,Be.width,Be.height,0,Y,G,Be.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Y,G,q[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,fe,Y,G,q[he]);for(let xe=0;xe<ce.length;xe++){let Me=ce[xe];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,0,0,Y,G,Me.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,fe,Y,G,Me.image[he])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),K.__version=ne.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function _e(D,_,H,te,ne,K){let ve=r.convert(H.format,H.colorSpace),U=r.convert(H.type),z=y(H.internalFormat,ve,U,H.colorSpace),j=n.get(_),X=n.get(H);if(X.__renderTarget=_,!j.__hasExternalTextures){let q=Math.max(1,_.width>>K),F=Math.max(1,_.height>>K);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,z,q,F,_.depth,0,ve,U,null):t.texImage2D(ne,K,z,q,F,0,ve,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ne,X.__webglTexture,0,Je(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ne,X.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(D,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),_.depthBuffer){let te=_.depthTexture,ne=te&&te.isDepthTexture?te.type:null,K=v(_.stencilBuffer,ne),ve=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=Je(_);Fe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,K,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,D)}else{let te=_.textures;for(let ne=0;ne<te.length;ne++){let K=te[ne],ve=r.convert(K.format,K.colorSpace),U=r.convert(K.type),z=y(K.internalFormat,ve,U,K.colorSpace),j=Je(_);H&&Fe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,_.width,_.height):Fe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,z,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(D,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(_.depthTexture);te.__renderTarget=_,(!te.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let ne=te.__webglTexture,K=Je(_);if(_.depthTexture.format===ir)Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(_.depthTexture.format===br)Fe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ee(D){let _=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=te}if(D.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let te=D.texture.mipmaps;te&&te.length>0?we(_.__webglFramebuffer[0],D):we(_.__webglFramebuffer,D)}else if(H){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=i.createRenderbuffer(),be(_.__webglDepthbuffer[te],D,!1);else{let ne=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}else{let te=D.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),be(_.__webglDepthbuffer,D,!1);else{let ne=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(D,_,H){let te=n.get(D);_!==void 0&&_e(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ee(D)}function O(D){let _=D.texture,H=n.get(D),te=n.get(_);D.addEventListener("dispose",A);let ne=D.textures,K=D.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=_.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let U=0;U<6;U++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[U]=[];for(let z=0;z<_.mipmaps.length;z++)H.__webglFramebuffer[U][z]=i.createFramebuffer()}else H.__webglFramebuffer[U]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let U=0;U<_.mipmaps.length;U++)H.__webglFramebuffer[U]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ve)for(let U=0,z=ne.length;U<z;U++){let j=n.get(ne[U]);j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Fe(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let U=0;U<ne.length;U++){let z=ne[U];H.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[U]);let j=r.convert(z.format,z.colorSpace),X=r.convert(z.type),q=y(z.internalFormat,j,X,z.colorSpace,D.isXRRenderTarget===!0),F=Je(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,F,q,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,H.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),be(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),J(i.TEXTURE_CUBE_MAP,_);for(let U=0;U<6;U++)if(_.mipmaps&&_.mipmaps.length>0)for(let z=0;z<_.mipmaps.length;z++)_e(H.__webglFramebuffer[U][z],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z);else _e(H.__webglFramebuffer[U],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);g(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let U=0,z=ne.length;U<z;U++){let j=ne[U],X=n.get(j),q=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,X.__webglTexture),J(q,j),_e(H.__webglFramebuffer,D,j,i.COLOR_ATTACHMENT0+U,q,0),g(j)&&p(q)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,te.__webglTexture),J(U,_),_.mipmaps&&_.mipmaps.length>0)for(let z=0;z<_.mipmaps.length;z++)_e(H.__webglFramebuffer[z],D,_,i.COLOR_ATTACHMENT0,U,z);else _e(H.__webglFramebuffer,D,_,i.COLOR_ATTACHMENT0,U,0);g(_)&&p(U),t.unbindTexture()}D.depthBuffer&&Ee(D)}function Oe(D){let _=D.textures;for(let H=0,te=_.length;H<te;H++){let ne=_[H];if(g(ne)){let K=M(D),ve=n.get(ne).__webglTexture;t.bindTexture(K,ve),p(K),t.unbindTexture()}}}let Pe=[],Te=[];function Ce(D){if(D.samples>0){if(Fe(D)===!1){let _=D.textures,H=D.width,te=D.height,ne=i.COLOR_BUFFER_BIT,K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(D),U=_.length>1;if(U)for(let j=0;j<_.length;j++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let z=D.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let j=0;j<_.length;j++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[j]);let X=n.get(_[j]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,ne,i.NEAREST),c===!0&&(Pe.length=0,Te.length=0,Pe.push(i.COLOR_ATTACHMENT0+j),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Pe.push(K),Te.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let j=0;j<_.length;j++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,ve.__webglColorRenderbuffer[j]);let X=n.get(_[j]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let _=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Je(D){return Math.min(s.maxSamples,D.samples)}function Fe(D){let _=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ke(D){let _=o.render.frame;h.get(D)!==_&&(h.set(D,_),D.update())}function pt(D,_){let H=D.colorSpace,te=D.format,ne=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==nn&&H!==Qn&&(ct.getTransfer(H)===bt?(te!==In||ne!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Fe}function H_(i,e){function t(n,s=Qn){let r,o=ct.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===In)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Qi)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===No)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===ko)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===yc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_c||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Nc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===kc||n===zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Vh,p={},M=t.getContextAttributes(),y=null,v=null,T=[],w=[],A=new Ae,R=null,S=new Vt;S.viewport=new ht;let b=new Vt;b.viewport=new ht;let I=[S,b],C=new ja,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=T[Q];return de===void 0&&(de=new cr,T[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=T[Q];return de===void 0&&(de=new cr,T[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=T[Q];return de===void 0&&(de=new cr,T[Q]=de),de.getHandSpace()};function V(Q){let de=w.indexOf(Q.inputSource);if(de===-1)return;let _e=T[de];_e!==void 0&&(_e.update(Q.inputSource,Q.frame,l||o),_e.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let Q=0;Q<T.length;Q++){let de=w[Q];de!==null&&(w[Q]=null,T[Q].disconnect(de))}P=null,N=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),d=null,f=null,u=null,s=null,v=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,be=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?br:ir,be=M.stencil?Mr:$i);let Ee={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new sn(f.textureWidth,f.textureHeight,{format:In,type:$n,depthTexture:new uo(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new sn(d.framebufferWidth,d.framebufferHeight,{format:In,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Q){for(let de=0;de<Q.removed.length;de++){let _e=Q.removed[de],be=w.indexOf(_e);be>=0&&(w[be]=null,T[be].disconnect(_e))}for(let de=0;de<Q.added.length;de++){let _e=Q.added[de],be=w.indexOf(_e);if(be===-1){for(let Ee=0;Ee<T.length;Ee++)if(Ee>=w.length){w.push(_e),be=Ee;break}else if(w[Ee]===null){w[Ee]=_e,be=Ee;break}if(be===-1)break}let we=T[be];we&&we.connect(_e)}}let W=new k,ie=new k;function Z(Q,de,_e){W.setFromMatrixPosition(de.matrixWorld),ie.setFromMatrixPosition(_e.matrixWorld);let be=W.distanceTo(ie),we=de.projectionMatrix.elements,Ee=_e.projectionMatrix.elements,Ge=we[14]/(we[10]-1),O=we[14]/(we[10]+1),Oe=(we[9]+1)/we[5],Pe=(we[9]-1)/we[5],Te=(we[8]-1)/we[0],Ce=(Ee[8]+1)/Ee[0],Je=Ge*Te,Fe=Ge*Ce,ke=be/(-Te+Ce),pt=ke*-Te;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(pt),Q.translateZ(ke),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),we[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let tt=Ge+ke,D=O+ke,_=Je-pt,H=Fe+(be-pt),te=Oe*O/D*tt,ne=Pe*O/D*tt;Q.projectionMatrix.makePerspective(_,H,te,ne,tt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ue(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,_e=Q.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),C.near=b.near=S.near=de,C.far=b.far=S.far=_e,(P!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,N=C.far),C.layers.mask=Q.layers.mask|6,S.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let be=Q.parent,we=C.cameras;ue(C,be);for(let Ee=0;Ee<we.length;Ee++)ue(we[Ee],be);we.length===2?Z(C,S,b):C.projectionMatrix.copy(S.projectionMatrix),J(Q,C,be)};function J(Q,de,_e){_e===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(_e.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ps*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Q){return p[Q]};let $=null;function ge(Q,de){if(h=de.getViewerPose(l||o),m=de,h!==null){let _e=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let be=!1;_e.length!==C.cameras.length&&(C.cameras.length=0,be=!0);for(let O=0;O<_e.length;O++){let Oe=_e[O],Pe=null;if(d!==null)Pe=d.getViewport(Oe);else{let Ce=u.getViewSubImage(f,Oe);Pe=Ce.viewport,O===0&&(e.setRenderTargetTextures(v,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(v))}let Te=I[O];Te===void 0&&(Te=new Vt,Te.layers.enable(O),Te.viewport=new ht,I[O]=Te),Te.matrix.fromArray(Oe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Oe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),O===0&&(C.matrix.copy(Te.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),be===!0&&C.cameras.push(Te)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(_e[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<_e.length;O++){let Oe=_e[O].camera;if(Oe){let Pe=p[Oe];Pe||(Pe=new fo,p[Oe]=Pe);let Te=u.getCameraImage(Oe);Pe.sourceTexture=Te}}}}for(let _e=0;_e<T.length;_e++){let be=w[_e],we=T[_e];be!==null&&we!==void 0&&we.update(be,de,l||o)}$&&$(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let ye=new rp;ye.setAnimationLoop(ge),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}},Is=new jn,X_=new Ye;function q_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,Is.copy(v),Is.x*=-1,Is.y*=-1,Is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Is)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));let T=y.program;n.updateUBOMapping(M,T);let w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let v=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],v=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=v.length;w<A;w++){let R=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,b=R.length;S<b;S++){let I=R[S];if(d(I,w,S,T)===!0){let C=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],N=0;for(let V=0;V<P.length;V++){let B=P[V],ee=x(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,C+N,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,v,T){let w=M.value,A=y+"_"+v;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{let R=T[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(M){let y=M.uniforms,v=0,T=16;for(let A=0,R=y.length;A<R;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,I=S.length;b<I;b++){let C=S[b],P=Array.isArray(C.value)?C.value:[C.value];for(let N=0,V=P.length;N<V;N++){let B=P[N],ee=x(B),W=v%T,ie=W%ee.boundary,Z=W+ie;v+=ie,Z!==0&&T-Z<ee.storage&&(v+=T-Z),C.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=ee.storage}}}let w=v%T;return w>0&&(v+=T-w),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Xc=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=gt;let w=0,A=0,R=null,S=-1,b=null,I=new ht,C=new ht,P=null,N=new Ne(0),V=0,B=t.width,ee=t.height,W=1,ie=null,Z=null,ue=new ht(0,0,B,ee),J=new ht(0,0,B,ee),$=!1,ge=new Bn,ye=!1,Q=!1,de=new Ye,_e=new k,be=new ht,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ge(){return R===null?W:1}let O=n;function Oe(E,re){return t.getContext(E,re)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ce,!1),O===null){let re="webgl2";if(O=Oe(re,E),O===null)throw Oe(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Pe,Te,Ce,Je,Fe,ke,pt,tt,D,_,H,te,ne,K,ve,U,z,j,X,q,F,Y,G,fe;function L(){Pe=new uv(O),Pe.init(),Y=new H_(O,Pe),Te=new sv(O,Pe,e,Y),Ce=new z_(O,Pe),Te.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),Je=new pv(O),Fe=new E_,ke=new V_(O,Pe,Ce,Fe,Te,Y,Je),pt=new ov(v),tt=new hv(v),D=new _0(O),G=new nv(O,D),_=new fv(O,D,Je,G),H=new gv(O,_,D,Je),X=new mv(O,Te,ke),U=new rv(Fe),te=new A_(v,pt,tt,Pe,Te,G,U),ne=new q_(v,Fe),K=new C_,ve=new N_(Pe),j=new tv(v,pt,tt,Ce,H,d,c),z=new B_(v,H,Te),fe=new Y_(O,Je,Te,Ce),q=new iv(O,Pe,Je),F=new dv(O,Pe,Je),Je.programs=te.programs,v.capabilities=Te,v.extensions=Pe,v.properties=Fe,v.renderLists=K,v.shadowMap=z,v.state=Ce,v.info=Je}L();let se=new Hh(v,O);this.xr=se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(B,ee,!1))},this.getSize=function(E){return E.set(B,ee)},this.setSize=function(E,re,pe=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,ee=re,t.width=Math.floor(E*W),t.height=Math.floor(re*W),pe===!0&&(t.style.width=E+"px",t.style.height=re+"px"),this.setViewport(0,0,E,re)},this.getDrawingBufferSize=function(E){return E.set(B*W,ee*W).floor()},this.setDrawingBufferSize=function(E,re,pe){B=E,ee=re,W=pe,t.width=Math.floor(E*pe),t.height=Math.floor(re*pe),this.setViewport(0,0,E,re)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,re,pe,me){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,re,pe,me),Ce.viewport(I.copy(ue).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,re,pe,me){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,re,pe,me),Ce.scissor(C.copy(J).multiplyScalar(W).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(E){Ce.setScissorTest($=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(E=!0,re=!0,pe=!0){let me=0;if(E){let le=!1;if(R!==null){let Se=R.texture.format;le=Se===fc||Se===uc||Se===hc}if(le){let Se=R.texture.type,Re=Se===$n||Se===$i||Se===vr||Se===Mr||Se===cc||Se===lc,Ie=j.getClearColor(),De=j.getClearAlpha(),He=Ie.r,We=Ie.g,Ve=Ie.b;Re?(m[0]=He,m[1]=We,m[2]=Ve,m[3]=De,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=He,x[1]=We,x[2]=Ve,x[3]=De,O.clearBufferiv(O.COLOR,0,x))}else me|=O.COLOR_BUFFER_BIT}re&&(me|=O.DEPTH_BUFFER_BIT),pe&&(me|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),j.dispose(),K.dispose(),ve.dispose(),Fe.dispose(),pt.dispose(),tt.dispose(),H.dispose(),G.dispose(),fe.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",$e),se.removeEventListener("sessionend",en),Qe.stop()};function ae(E){E.preventDefault(),T=!0}function oe(){T=!1;let E=Je.autoReset,re=z.enabled,pe=z.autoUpdate,me=z.needsUpdate,le=z.type;L(),Je.autoReset=E,z.enabled=re,z.autoUpdate=pe,z.needsUpdate=me,z.type=le}function ce(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){let re=E.target;re.removeEventListener("dispose",he),xe(re)}function xe(E){Me(E),Fe.remove(E)}function Me(E){let re=Fe.get(E).programs;re!==void 0&&(re.forEach(function(pe){te.releaseProgram(pe)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,re,pe,me,le,Se){re===null&&(re=we);let Re=le.isMesh&&le.matrixWorld.determinant()<0,Ie=Ut(E,re,pe,me,le);Ce.setMaterial(me,Re);let De=pe.index,He=1;if(me.wireframe===!0){if(De=_.getWireframeAttribute(pe),De===void 0)return;He=2}let We=pe.drawRange,Ve=pe.attributes.position,nt=We.start*He,ut=(We.start+We.count)*He;Se!==null&&(nt=Math.max(nt,Se.start*He),ut=Math.min(ut,(Se.start+Se.count)*He)),De!==null?(nt=Math.max(nt,0),ut=Math.min(ut,De.count)):Ve!=null&&(nt=Math.max(nt,0),ut=Math.min(ut,Ve.count));let Et=ut-nt;if(Et<0||Et===1/0)return;G.setup(le,me,Ie,pe,De);let _t,ft=q;if(De!==null&&(_t=D.get(De),ft=F,ft.setIndex(_t)),le.isMesh)me.wireframe===!0?(Ce.setLineWidth(me.wireframeLinewidth*Ge()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(le.isLine){let Xe=me.linewidth;Xe===void 0&&(Xe=1),Ce.setLineWidth(Xe*Ge()),le.isLineSegments?ft.setMode(O.LINES):le.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else le.isPoints?ft.setMode(O.POINTS):le.isSprite&&ft.setMode(O.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))ft.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Xe=le._multiDrawStarts,Nt=le._multiDrawCounts,dt=le._multiDrawCount,wn=De?D.get(De).bytesPerElement:1,zs=Fe.get(me).currentProgram.getUniforms();for(let Tn=0;Tn<dt;Tn++)zs.setValue(O,"_gl_DrawID",Tn),ft.render(Xe[Tn]/wn,Nt[Tn])}else if(le.isInstancedMesh)ft.renderInstances(nt,Et,le.count);else if(pe.isInstancedBufferGeometry){let Xe=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Nt=Math.min(pe.instanceCount,Xe);ft.renderInstances(nt,Et,Nt)}else ft.render(nt,Et)};function Be(E,re,pe){E.transparent===!0&&E.side===At&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,rn(E,re,pe),E.side=Rn,E.needsUpdate=!0,rn(E,re,pe),E.side=At):rn(E,re,pe)}this.compile=function(E,re,pe=null){pe===null&&(pe=E),p=ve.get(pe),p.init(re),y.push(p),pe.traverseVisible(function(le){le.isLight&&le.layers.test(re.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),E!==pe&&E.traverseVisible(function(le){le.isLight&&le.layers.test(re.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights();let me=new Set;return E.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Se=le.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){let Ie=Se[Re];Be(Ie,pe,le),me.add(Ie)}else Be(Se,pe,le),me.add(Se)}),p=y.pop(),me},this.compileAsync=function(E,re,pe=null){let me=this.compile(E,re,pe);return new Promise(le=>{function Se(){if(me.forEach(function(Re){Fe.get(Re).currentProgram.isReady()&&me.delete(Re)}),me.size===0){le(E);return}setTimeout(Se,10)}Pe.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ue=null;function je(E){Ue&&Ue(E)}function $e(){Qe.stop()}function en(){Qe.start()}let Qe=new rp;Qe.setAnimationLoop(je),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(E){Ue=E,se.setAnimationLoop(E),E===null?Qe.stop():Qe.start()},se.addEventListener("sessionstart",$e),se.addEventListener("sessionend",en),this.render=function(E,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(re),re=se.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,re,R),p=ve.get(E,y.length),p.init(re),y.push(p),de.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ge.setFromProjectionMatrix(de,Yn,re.reversedDepth),Q=this.localClippingEnabled,ye=U.init(this.clippingPlanes,Q),g=K.get(E,M.length),g.init(),M.push(g),se.enabled===!0&&se.isPresenting===!0){let Se=v.xr.getDepthSensingMesh();Se!==null&&qe(Se,re,-1/0,v.sortObjects)}qe(E,re,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ie,Z),Ee=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ee&&j.addToRenderList(g,E),this.info.render.frame++,ye===!0&&U.beginShadows();let pe=p.state.shadowsArray;z.render(pe,E,re),ye===!0&&U.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=g.opaque,le=g.transmissive;if(p.setupLights(),re.isArrayCamera){let Se=re.cameras;if(le.length>0)for(let Re=0,Ie=Se.length;Re<Ie;Re++){let De=Se[Re];rt(me,le,E,De)}Ee&&j.render(E);for(let Re=0,Ie=Se.length;Re<Ie;Re++){let De=Se[Re];St(g,E,De,De.viewport)}}else le.length>0&&rt(me,le,E,re),Ee&&j.render(E),St(g,E,re);R!==null&&A===0&&(ke.updateMultisampleRenderTarget(R),ke.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(v,E,re),G.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ye===!0&&U.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function qe(E,re,pe,me){if(E.visible===!1)return;if(E.layers.test(re.layers)){if(E.isGroup)pe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(re);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ge.intersectsSprite(E)){me&&be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);let Re=H.update(E),Ie=E.material;Ie.visible&&g.push(E,Re,Ie,pe,be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ge.intersectsObject(E))){let Re=H.update(E),Ie=E.material;if(me&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),be.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),be.copy(Re.boundingSphere.center)),be.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(Ie)){let De=Re.groups;for(let He=0,We=De.length;He<We;He++){let Ve=De[He],nt=Ie[Ve.materialIndex];nt&&nt.visible&&g.push(E,Re,nt,pe,be.z,Ve)}}else Ie.visible&&g.push(E,Re,Ie,pe,be.z,null)}}let Se=E.children;for(let Re=0,Ie=Se.length;Re<Ie;Re++)qe(Se[Re],re,pe,me)}function St(E,re,pe,me){let le=E.opaque,Se=E.transmissive,Re=E.transparent;p.setupLightsView(pe),ye===!0&&U.setGlobalState(v.clippingPlanes,pe),me&&Ce.viewport(I.copy(me)),le.length>0&&wt(le,re,pe),Se.length>0&&wt(Se,re,pe),Re.length>0&&wt(Re,re,pe),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function rt(E,re,pe,me){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[me.id]===void 0&&(p.state.transmissionRenderTarget[me.id]=new sn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?_r:$n,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Se=p.state.transmissionRenderTarget[me.id],Re=me.viewport||I;Se.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);let Ie=v.getRenderTarget(),De=v.getActiveCubeFace(),He=v.getActiveMipmapLevel();v.setRenderTarget(Se),v.getClearColor(N),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),Ee&&j.render(pe);let We=v.toneMapping;v.toneMapping=Di;let Ve=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),p.setupLightsView(me),ye===!0&&U.setGlobalState(v.clippingPlanes,me),wt(E,pe,me),ke.updateMultisampleRenderTarget(Se),ke.updateRenderTargetMipmap(Se),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ut=0,Et=re.length;ut<Et;ut++){let _t=re[ut],ft=_t.object,Xe=_t.geometry,Nt=_t.material,dt=_t.group;if(Nt.side===At&&ft.layers.test(me.layers)){let wn=Nt.side;Nt.side=dn,Nt.needsUpdate=!0,Pt(ft,pe,me,Xe,Nt,dt),Nt.side=wn,Nt.needsUpdate=!0,nt=!0}}nt===!0&&(ke.updateMultisampleRenderTarget(Se),ke.updateRenderTargetMipmap(Se))}v.setRenderTarget(Ie,De,He),v.setClearColor(N,V),Ve!==void 0&&(me.viewport=Ve),v.toneMapping=We}function wt(E,re,pe){let me=re.isScene===!0?re.overrideMaterial:null;for(let le=0,Se=E.length;le<Se;le++){let Re=E[le],Ie=Re.object,De=Re.geometry,He=Re.group,We=Re.material;We.allowOverride===!0&&me!==null&&(We=me),Ie.layers.test(pe.layers)&&Pt(Ie,re,pe,De,We,He)}}function Pt(E,re,pe,me,le,Se){E.onBeforeRender(v,re,pe,me,le,Se),E.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),le.onBeforeRender(v,re,pe,me,E,Se),le.transparent===!0&&le.side===At&&le.forceSinglePass===!1?(le.side=dn,le.needsUpdate=!0,v.renderBufferDirect(pe,re,me,le,E,Se),le.side=Rn,le.needsUpdate=!0,v.renderBufferDirect(pe,re,me,le,E,Se),le.side=At):v.renderBufferDirect(pe,re,me,le,E,Se),E.onAfterRender(v,re,pe,me,le,Se)}function rn(E,re,pe){re.isScene!==!0&&(re=we);let me=Fe.get(E),le=p.state.lights,Se=p.state.shadowsArray,Re=le.state.version,Ie=te.getParameters(E,le.state,Se,re,pe),De=te.getProgramCacheKey(Ie),He=me.programs;me.environment=E.isMeshStandardMaterial?re.environment:null,me.fog=re.fog,me.envMap=(E.isMeshStandardMaterial?tt:pt).get(E.envMap||me.environment),me.envMapRotation=me.environment!==null&&E.envMap===null?re.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",he),He=new Map,me.programs=He);let We=He.get(De);if(We!==void 0){if(me.currentProgram===We&&me.lightsStateVersion===Re)return lt(E,Ie),We}else Ie.uniforms=te.getUniforms(E),E.onBeforeCompile(Ie,v),We=te.acquireProgram(Ie,De),He.set(De,We),me.uniforms=Ie.uniforms;let Ve=me.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=U.uniform),lt(E,Ie),me.needsLights=hn(E),me.lightsStateVersion=Re,me.needsLights&&(Ve.ambientLightColor.value=le.state.ambient,Ve.lightProbe.value=le.state.probe,Ve.directionalLights.value=le.state.directional,Ve.directionalLightShadows.value=le.state.directionalShadow,Ve.spotLights.value=le.state.spot,Ve.spotLightShadows.value=le.state.spotShadow,Ve.rectAreaLights.value=le.state.rectArea,Ve.ltc_1.value=le.state.rectAreaLTC1,Ve.ltc_2.value=le.state.rectAreaLTC2,Ve.pointLights.value=le.state.point,Ve.pointLightShadows.value=le.state.pointShadow,Ve.hemisphereLights.value=le.state.hemi,Ve.directionalShadowMap.value=le.state.directionalShadowMap,Ve.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ve.spotShadowMap.value=le.state.spotShadowMap,Ve.spotLightMatrix.value=le.state.spotLightMatrix,Ve.spotLightMap.value=le.state.spotLightMap,Ve.pointShadowMap.value=le.state.pointShadowMap,Ve.pointShadowMatrix.value=le.state.pointShadowMatrix),me.currentProgram=We,me.uniformsList=null,We}function Dt(E){if(E.uniformsList===null){let re=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(re.seq,E.uniforms)}return E.uniformsList}function lt(E,re){let pe=Fe.get(E);pe.outputColorSpace=re.outputColorSpace,pe.batching=re.batching,pe.batchingColor=re.batchingColor,pe.instancing=re.instancing,pe.instancingColor=re.instancingColor,pe.instancingMorph=re.instancingMorph,pe.skinning=re.skinning,pe.morphTargets=re.morphTargets,pe.morphNormals=re.morphNormals,pe.morphColors=re.morphColors,pe.morphTargetsCount=re.morphTargetsCount,pe.numClippingPlanes=re.numClippingPlanes,pe.numIntersection=re.numClipIntersection,pe.vertexAlphas=re.vertexAlphas,pe.vertexTangents=re.vertexTangents,pe.toneMapping=re.toneMapping}function Ut(E,re,pe,me,le){re.isScene!==!0&&(re=we),ke.resetTextureUnits();let Se=re.fog,Re=me.isMeshStandardMaterial?re.environment:null,Ie=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:nn,De=(me.isMeshStandardMaterial?tt:pt).get(me.envMap||Re),He=me.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,We=!!pe.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),Ve=!!pe.morphAttributes.position,nt=!!pe.morphAttributes.normal,ut=!!pe.morphAttributes.color,Et=Di;me.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Et=v.toneMapping);let _t=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,ft=_t!==void 0?_t.length:0,Xe=Fe.get(me),Nt=p.state.lights;if(ye===!0&&(Q===!0||E!==b)){let un=E===b&&me.id===S;U.setState(me,E,un)}let dt=!1;me.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Nt.state.version||Xe.outputColorSpace!==Ie||le.isBatchedMesh&&Xe.batching===!1||!le.isBatchedMesh&&Xe.batching===!0||le.isBatchedMesh&&Xe.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&Xe.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&Xe.instancing===!1||!le.isInstancedMesh&&Xe.instancing===!0||le.isSkinnedMesh&&Xe.skinning===!1||!le.isSkinnedMesh&&Xe.skinning===!0||le.isInstancedMesh&&Xe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Xe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Xe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Xe.instancingMorph===!1&&le.morphTexture!==null||Xe.envMap!==De||me.fog===!0&&Xe.fog!==Se||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==U.numPlanes||Xe.numIntersection!==U.numIntersection)||Xe.vertexAlphas!==He||Xe.vertexTangents!==We||Xe.morphTargets!==Ve||Xe.morphNormals!==nt||Xe.morphColors!==ut||Xe.toneMapping!==Et||Xe.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,Xe.__version=me.version);let wn=Xe.currentProgram;dt===!0&&(wn=rn(me,re,le));let zs=!1,Tn=!1,Or=!1,Ft=wn.getUniforms(),Ln=Xe.uniforms;if(Ce.useProgram(wn.program)&&(zs=!0,Tn=!0,Or=!0),me.id!==S&&(S=me.id,Tn=!0),zs||b!==E){Ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ft.setValue(O,"projectionMatrix",E.projectionMatrix),Ft.setValue(O,"viewMatrix",E.matrixWorldInverse);let mn=Ft.map.cameraPosition;mn!==void 0&&mn.setValue(O,_e.setFromMatrixPosition(E.matrixWorld)),Te.logarithmicDepthBuffer&&Ft.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Ft.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Tn=!0,Or=!0)}if(le.isSkinnedMesh){Ft.setOptional(O,le,"bindMatrix"),Ft.setOptional(O,le,"bindMatrixInverse");let un=le.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ft.setValue(O,"boneTexture",un.boneTexture,ke))}le.isBatchedMesh&&(Ft.setOptional(O,le,"batchingTexture"),Ft.setValue(O,"batchingTexture",le._matricesTexture,ke),Ft.setOptional(O,le,"batchingIdTexture"),Ft.setValue(O,"batchingIdTexture",le._indirectTexture,ke),Ft.setOptional(O,le,"batchingColorTexture"),le._colorsTexture!==null&&Ft.setValue(O,"batchingColorTexture",le._colorsTexture,ke));let Dn=pe.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&X.update(le,pe,wn),(Tn||Xe.receiveShadow!==le.receiveShadow)&&(Xe.receiveShadow=le.receiveShadow,Ft.setValue(O,"receiveShadow",le.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(Ln.envMap.value=De,Ln.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&re.environment!==null&&(Ln.envMapIntensity.value=re.environmentIntensity),Tn&&(Ft.setValue(O,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&tn(Ln,Or),Se&&me.fog===!0&&ne.refreshFogUniforms(Ln,Se),ne.refreshMaterialUniforms(Ln,me,W,ee,p.state.transmissionRenderTarget[E.id]),Ar.upload(O,Dt(Xe),Ln,ke)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(Ar.upload(O,Dt(Xe),Ln,ke),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Ft.setValue(O,"center",le.center),Ft.setValue(O,"modelViewMatrix",le.modelViewMatrix),Ft.setValue(O,"normalMatrix",le.normalMatrix),Ft.setValue(O,"modelMatrix",le.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let un=me.uniformsGroups;for(let mn=0,ul=un.length;mn<ul;mn++){let rs=un[mn];fe.update(rs,wn),fe.bind(rs,wn)}}return wn}function tn(E,re){E.ambientLightColor.needsUpdate=re,E.lightProbe.needsUpdate=re,E.directionalLights.needsUpdate=re,E.directionalLightShadows.needsUpdate=re,E.pointLights.needsUpdate=re,E.pointLightShadows.needsUpdate=re,E.spotLights.needsUpdate=re,E.spotLightShadows.needsUpdate=re,E.rectAreaLights.needsUpdate=re,E.hemisphereLights.needsUpdate=re}function hn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,re,pe){let me=Fe.get(E);me.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=re,Fe.get(E.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:pe,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,re){let pe=Fe.get(E);pe.__webglFramebuffer=re,pe.__useDefaultFramebuffer=re===void 0};let Wt=O.createFramebuffer();this.setRenderTarget=function(E,re=0,pe=0){R=E,w=re,A=pe;let me=!0,le=null,Se=!1,Re=!1;if(E){let De=Fe.get(E);if(De.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(O.FRAMEBUFFER,null),me=!1;else if(De.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(De.__hasExternalTextures)ke.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(De.__boundDepthTexture!==Ve){if(Ve!==null&&Fe.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Re=!0);let We=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[re])?le=We[re][pe]:le=We[re],Se=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?le=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?le=We[pe]:le=We,I.copy(E.viewport),C.copy(E.scissor),P=E.scissorTest}else I.copy(ue).multiplyScalar(W).floor(),C.copy(J).multiplyScalar(W).floor(),P=$;if(pe!==0&&(le=Wt),Ce.bindFramebuffer(O.FRAMEBUFFER,le)&&me&&Ce.drawBuffers(E,le),Ce.viewport(I),Ce.scissor(C),Ce.setScissorTest(P),Se){let De=Fe.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+re,De.__webglTexture,pe)}else if(Re){let De=re;for(let He=0;He<E.textures.length;He++){let We=Fe.get(E.textures[He]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+He,We.__webglTexture,pe,De)}}else if(E!==null&&pe!==0){let De=Fe.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,De.__webglTexture,pe)}S=-1},this.readRenderTargetPixels=function(E,re,pe,me,le,Se,Re,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){Ce.bindFramebuffer(O.FRAMEBUFFER,De);try{let He=E.textures[Ie],We=He.format,Ve=He.type;if(!Te.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=E.width-me&&pe>=0&&pe<=E.height-le&&(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),O.readPixels(re,pe,me,le,Y.convert(We),Y.convert(Ve),Se))}finally{let He=R!==null?Fe.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,re,pe,me,le,Se,Re,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(re>=0&&re<=E.width-me&&pe>=0&&pe<=E.height-le){Ce.bindFramebuffer(O.FRAMEBUFFER,De);let He=E.textures[Ie],We=He.format,Ve=He.type;if(!Te.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.bufferData(O.PIXEL_PACK_BUFFER,Se.byteLength,O.STREAM_READ),E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie),O.readPixels(re,pe,me,le,Y.convert(We),Y.convert(Ve),0);let ut=R!==null?Fe.get(R).__webglFramebuffer:null;Ce.bindFramebuffer(O.FRAMEBUFFER,ut);let Et=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ed(O,Et,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Se),O.deleteBuffer(nt),O.deleteSync(Et),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,re=null,pe=0){let me=Math.pow(2,-pe),le=Math.floor(E.image.width*me),Se=Math.floor(E.image.height*me),Re=re!==null?re.x:0,Ie=re!==null?re.y:0;ke.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,pe,0,0,Re,Ie,le,Se),Ce.unbindTexture()};let ni=O.createFramebuffer(),Hn=O.createFramebuffer();this.copyTextureToTexture=function(E,re,pe=null,me=null,le=0,Se=null){Se===null&&(le!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=le,le=0):Se=0);let Re,Ie,De,He,We,Ve,nt,ut,Et,_t=E.isCompressedTexture?E.mipmaps[Se]:E.image;if(pe!==null)Re=pe.max.x-pe.min.x,Ie=pe.max.y-pe.min.y,De=pe.isBox3?pe.max.z-pe.min.z:1,He=pe.min.x,We=pe.min.y,Ve=pe.isBox3?pe.min.z:0;else{let Dn=Math.pow(2,-le);Re=Math.floor(_t.width*Dn),Ie=Math.floor(_t.height*Dn),E.isDataArrayTexture?De=_t.depth:E.isData3DTexture?De=Math.floor(_t.depth*Dn):De=1,He=0,We=0,Ve=0}me!==null?(nt=me.x,ut=me.y,Et=me.z):(nt=0,ut=0,Et=0);let ft=Y.convert(re.format),Xe=Y.convert(re.type),Nt;re.isData3DTexture?(ke.setTexture3D(re,0),Nt=O.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(ke.setTexture2DArray(re,0),Nt=O.TEXTURE_2D_ARRAY):(ke.setTexture2D(re,0),Nt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,re.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,re.unpackAlignment);let dt=O.getParameter(O.UNPACK_ROW_LENGTH),wn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zs=O.getParameter(O.UNPACK_SKIP_PIXELS),Tn=O.getParameter(O.UNPACK_SKIP_ROWS),Or=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,He),O.pixelStorei(O.UNPACK_SKIP_ROWS,We),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ve);let Ft=E.isDataArrayTexture||E.isData3DTexture,Ln=re.isDataArrayTexture||re.isData3DTexture;if(E.isDepthTexture){let Dn=Fe.get(E),un=Fe.get(re),mn=Fe.get(Dn.__renderTarget),ul=Fe.get(un.__renderTarget);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,mn.__webglFramebuffer),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,ul.__webglFramebuffer);for(let rs=0;rs<De;rs++)Ft&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,le,Ve+rs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(re).__webglTexture,Se,Et+rs)),O.blitFramebuffer(He,We,Re,Ie,nt,ut,Re,Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(le!==0||E.isRenderTargetTexture||Fe.has(E)){let Dn=Fe.get(E),un=Fe.get(re);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,ni),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Hn);for(let mn=0;mn<De;mn++)Ft?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dn.__webglTexture,le,Ve+mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dn.__webglTexture,le),Ln?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,Se,Et+mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,Se),le!==0?O.blitFramebuffer(He,We,Re,Ie,nt,ut,Re,Ie,O.COLOR_BUFFER_BIT,O.NEAREST):Ln?O.copyTexSubImage3D(Nt,Se,nt,ut,Et+mn,He,We,Re,Ie):O.copyTexSubImage2D(Nt,Se,nt,ut,He,We,Re,Ie);Ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ln?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Nt,Se,nt,ut,Et,Re,Ie,De,ft,Xe,_t.data):re.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,Se,nt,ut,Et,Re,Ie,De,ft,_t.data):O.texSubImage3D(Nt,Se,nt,ut,Et,Re,Ie,De,ft,Xe,_t):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Se,nt,ut,Re,Ie,ft,Xe,_t.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Se,nt,ut,_t.width,_t.height,ft,_t.data):O.texSubImage2D(O.TEXTURE_2D,Se,nt,ut,Re,Ie,ft,Xe,_t);O.pixelStorei(O.UNPACK_ROW_LENGTH,dt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zs),O.pixelStorei(O.UNPACK_SKIP_ROWS,Tn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Or),Se===0&&re.generateMipmaps&&O.generateMipmap(Nt),Ce.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,Ce.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};function Yc({x:i,y:e,radius:t,id:n}){let s=new Ze({color:8126411,transparent:!0,depthWrite:!1}),r=new ze(new Ki(t-1,t,96),s);r.position.set(i,.2,e),r.rotation.x=-Math.PI/2;let o=new ze(new vn(t,48),new Ze({color:7995325,transparent:!0,opacity:.19,depthWrite:!1}));o.rotation.copy(r.rotation),o.position.copy(r.position);let a=new ze(new Ki(t-1.12,t+.12,96,1,-Math.PI/2),new Ze({color:16763961,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.name="rest-"+n,a.position.set(i,.25,e),a.renderOrder=1,{ring:r,aura:o,progress:a}}function Zc(i,e){let t={};return t.drinkTarget=(n,s,r)=>{for(let{spot:o,cup:a,ring:c,groundTap:l}of e)if(!(!c.visible||!(n.distanceToPoint(a.position)<=Math.max(22*s,a.scale.y*.55))&&!(l&&n.distanceToPoint(c.position)<o.radius)))return Math.hypot(r.x-o.x,r.y-o.y)<=o.radius?i.position(r):i.point(o)},t.serve=(n,s,r,o,a)=>{let c=!1,l=0;for(let{spot:h,ring:u,aura:f,cup:d,tray:m,contact:x,progress:g,mist:p=[],base:M=d.scale.y/2}of e){let{id:y,x:v,y:T,radius:w,dwellCost:A}=h,R=Math.hypot(n.x-v,n.y-T)<=w;u.visible=f.visible=!n.used.includes(y);let S=u.visible&&a&&Math.hypot(a[0]-v,a[1]-T)<=w;S&&(c=!0);let b=S||R;if(g.visible=u.visible&&n.resting===y&&n.rest>0,d.visible=x.visible=u.visible&&!g.visible,u.material.opacity=b?1:.67+.19*Math.cos(o*3),u.material.color.setHex(g.visible?1267533:S?16761926:8126411),f.material.opacity=b?.32:.13,g.visible){l=n.rest/A,g.rotation.set(-Math.PI/2,s,0,"YXZ");let I=g.geometry.index.count,C=6*Math.ceil(I/6*l);g.geometry.setDrawRange(I-C,C)}d.rotation.set(0,s,0,"YXZ"),d.position.set(0,M,0).applyQuaternion(d.quaternion).add(m);for(let[I,C]of p.entries()){let P=(o*.59+I/3)%1;C.visible=d.visible,C.rotation.set(-r,s,0,"YXZ"),C.position.x=v+2*(I-1)+.7*Math.cos(P*6),C.position.y=11+6*P,C.material.opacity=Math.sin(P*Math.PI)*.56}}return{targeted:c,sip:l}},t}function jc(i){return(e,t,n,s)=>Z_(e,t,n,s,i)}function Z_(i,e,t,n,{clips:s,ambient:r,scene:o,surface:a}){let c={shutter:"ct-print",stamp:"ct-seal",win:"walk-finish",fail:"walk-close",...s},l=[1,4,7,2,9,6,3,8,5,2,8,3,1,6,4,7,9,5];if(e.ambient)for(let C of["ct-heat",...r])n(C);if(e.sound){for(let C of new Set(l))n("ct-shoe-"+C);for(let C of["ct-pant","ct-relief",c.shutter,c.stamp,"brisk-start"])n(C)}let h=new Set,u=new Map,f=i.createBiquadFilter();f.type="lowpass",f.connect(i.destination);function d(C,P,N=0,V=1,B=!1){let ee=t.get(C);if(!ee)return;let W=i.createBufferSource(),ie=i.createGain();W.buffer=ee,W.loop=B,W.playbackRate.value=V,ie.gain.value=P,W.connect(ie);let Z=r.includes(C)?f:i.destination;if(N&&i.createStereoPanner){let ue=i.createStereoPanner();ue.pan.value=N,ie.connect(ue),ue.connect(Z)}else ie.connect(Z);return h.add(W),W.onended=()=>h.delete(W),W.start(0,B?Math.random()*ee.duration:0),ie.gain}function m(C,P){if(!e.ambient)return;let N=u.get(C)||d(C,0,0,1,!0);N&&(u.set(C,N),N.setTargetAtTime(P*e.ambient/100,i.currentTime,C==="ct-heat"&&P>.1?.23:.1))}let x=0,g,p=!1,M=0,y=0,v=0,T=new Map;function w(C,P,N,V){!e.ambient||i.currentTime<(T.get(C)??0)||d(C,P*e.ambient/100,N)&&T.set(C,i.currentTime+V)}function A(C,P){return C==="warn-late"?P*.36:C==="brisk-start"?i.currentTime<v?0:(v=i.currentTime+3,P*.42):c[C]?1:P*.62}function R(C,P,N=""){let V=C.elapsed;if(!(V<x)){if(x=V+.075,e.ambient){let B=o(N,P,C,m,w,p);f.frequency.setTargetAtTime(B,i.currentTime,.12),m("ct-heat",P?.22+C.heat/53:.04)}C.resting?(p=!1,g=void 0):P?(g=void 0,C.heat>=26&&(p=!0),e.sound&&C.heat>=38&&V>=M&&d("ct-pant",e.sound/100*.8)&&(M=V+7,y=Math.max(y,V+1))):p&&(g??=V,V-g>=.3&&(e.sound&&V>=y&&d("ct-relief",e.sound/100*.8)&&(y=V+7,M=Math.max(M,V+4)),p=!1))}}function S(C,P=""){if(!e.sound)return;let[N,V]=a(P),B=e.sound/100*N*(C%2?.19:1);d("ct-shoe-"+l[C%l.length],B,C%2?.13:-.13,V+Math.random()*.09)}function b(){for(let C of u.keys())m(C,C===r[0]?.18:0);f.frequency.setTargetAtTime(950,i.currentTime,.09),x=0}function I(){for(let C of h)C.stop();h.clear(),u.clear(),x=0,p=!1,g=void 0,T.clear(),M=y=v=0}return{update:R,step:S,arrive:b,stop:I,clips:c,gain:A,dispose(){I(),f.disconnect()}}}var hp=jc({clips:{"tea-sip":"ct-tea","sticker-cat":"ct-cat"},ambient:["ct-street","ct-market","ct-leaves","ct-bus","ct-cups"],scene(i,e,t,n,s,r){let o=i==="complex-hall",a=i.startsWith("hill-"),c=i.startsWith("cross-"),l=i.startsWith("smith-"),h=o?1:l?.82:a?.06:.3+.24*Math.sin(t.elapsed*.35);return n("ct-market",h),n("ct-street",a?.42:(e?.96:.83)-h*.55),n("ct-leaves",e||o?0:a?1:r?.78:.26),(c||i.startsWith("new-bridge-")&&t.elapsed>4)&&s("ct-bus",.78,.28,12),(o||l||t.elapsed<.75)&&s("ct-cups",o?1:.47,o?.46:-.55,9),e?8800:o?4600:2e3},surface(i){return i==="complex-hall"?[1.18,1.04]:i.startsWith("hill-")?[.78,.91]:[.95,.97]}});function up(i,e,t){let n=e.covers.filter(h=>h.kind==="crown");if(!n.length)return()=>{};let[,s]=e.profiles.crown.find(([h])=>h===1),r=t(128,128,h=>{for(let f=0;f<63;f++){let d=f*2.4+.24*Math.sin(3*f*2.4),m=59*Math.sqrt(f/63),x=Math.sin(11*f)*3;h.fillStyle=f%3?"#23325a96":"#ffe4a5df";for(let g of[-1,1])h.beginPath(),h.ellipse(64+Math.sin(d)*m+g*4*Math.cos(x),64+Math.cos(d)*m+g*4*Math.sin(x),2+f%3,4+f%6,x+g*.47,0,Math.PI*2),h.fill()}let u=h.createRadialGradient(64,64,24,64,64,63);u.addColorStop(0,"#fff"),u.addColorStop(.8,"#ffffffc0"),u.addColorStop(1,"#ffffff00"),h.globalCompositeOperation="destination-in",h.fillStyle=u,h.fillRect(0,0,128,128)}),o=new vn(.94,16).rotateX(-Math.PI/2),a=new Ze({map:r,transparent:!0,opacity:.36,depthWrite:!1}),c=new cn(o,a,n.length);c.name="canopy-light",c.instanceMatrix.setUsage(Es);let l=new Ye;return n.forEach(({x:h,y:u,r:f},d)=>c.setMatrixAt(d,l.makeRotationY(h+u).scale(new k(f,1,f)))),i.add(c),(h,u)=>{let{array:f}=c.instanceMatrix;for(let d=0;d<n.length;d++){let{x:m,y:x,height:g,h:p}=n[d],M=(g+s*p)/e.unitHeight;f[16*d+12]=m+M*h,f[16*d+13]=.13,f[16*d+14]=x+M*u}c.instanceMatrix.needsUpdate=!0}}function fp({add:i}){function e(n,s,r,o,a,c,l=1,h=0){let u=l===1?a*(n==="bike"?.24:n==="cat"?.64:n==="lantern"?.8:.44):l,f=(d,m=0)=>i(d,16777215,s,r+m*c,o,a,c,u,h);if(n==="pots"||n==="planter"){let d=Math.cos(h),m=Math.sin(h);for(let[x,g,p,M]of[["planter0",-.23,.07,.72],["planter1",.18,-.05,.99]])i(x,16777215,s+d*g*a+m*p*u,r-c*.5,o-m*g*a+d*p*u,a*M,c*M,u*M,h)}else if(n==="cart"||n==="souvenir"||n==="noodles")f("streetCart",-.26),n==="cart"&&(f("wheels"),f("fruitShade"),f("fruitCrates")),n==="souvenir"&&(f("wareShade"),f("porcelain")),n==="noodles"&&(f("foodShade"),f("noodleBowls"));else if(n==="urns"||n==="kitchen"||n==="fruits")f("indoorCounter"),f(n==="urns"?"copperUrns":n==="kitchen"?"noodleBowls":"fruitCrates");else if(n==="lantern")f("silkLamp");else if(n==="tea")f("teaGlass");else if(["cat","bike","bougainvillea","jasmine","blossom"].includes(n))f(n);else throw Error("Unknown street asset "+n)}function t({x:n,y:s,r,h:o,height:a,tone:c},l){let h=n*1.237+s*2.51,u=c===4?16774602:Math.sin(h)>.1?14152385:11330778,f=[n,a+.095*o*Math.cos(h),s,r,o,r*(.92+.08*Math.cos(h)),h,.21*Math.sin(h)];i("rainLeaves",u,...f),l&&(c===4||Math.sin(h*3)>.18)&&i("flameFlowers",16777215,...f)}return{display:e,treeCrown:t,cup:()=>new xt}}var Wo=new k;function zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Wo.copy(e),Wo[n]=0,Wo.normalize();let l=.5*o/(o+a),h=1-Wo.angleTo(i)/c;return Math.sign(Wo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ds=class i extends Yt{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new k,g=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[M+0]=zn(x,l,"z","y",r,n),d[M+1]=1-zn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[M+0]=1-zn(x,l,"z","y",r,n),d[M+1]=1-zn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[M+0]=1-zn(x,l,"x","z",r,e),d[M+1]=zn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-zn(x,l,"x","z",r,e),d[M+1]=1-zn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-zn(x,l,"x","y",r,e),d[M+1]=1-zn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[M+0]=zn(x,l,"x","y",r,e),d[M+1]=1-zn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var It=([i,e],[t,n])=>Math.hypot(i-t,e-n),Xo=(i,e,t)=>(e[0]-i[0])*(t[1]-i[1])-(e[1]-i[1])*(t[0]-i[0]),di=(i,e,t)=>[i[0]+t*(e[0]-i[0]),i[1]+t*(e[1]-i[1])];function Wh([i,e],t){let n=e[0]-i[0],s=e[1]-i[1],r=((t[0]-i[0])*n+(t[1]-i[1])*s)/(n*n+s*s||1);return di(i,e,Math.max(0,Math.min(1,r)))}function bn({points:i,a:e,b:t,width:n,x:s,y:r,radius:o,center:a}){if(i)return i;if(o)return a&&([s,r]=a),Array.from({length:24},(f,d)=>[s+o*Math.cos(d*Math.PI/12),r+o*Math.sin(d*Math.PI/12)]);let c=n/2,l=c/It(e,t),h=(t[0]-e[0])*l,u=(t[1]-e[1])*l;return[[e[0]-h+u,e[1]-u-h],[t[0]+h+u,t[1]+u-h],[t[0]+h-u,t[1]+u+h],[e[0]-h-u,e[1]-u+h]]}var dp=i=>i.map((e,t)=>[e,i[(t+1)%i.length]]);function Us(i,e,t=!1){let n=0;for(let s=0;s<i.length;s++){let r=Xo(i[s],i[(s+1)%i.length],e);if(Math.abs(r)<1e-7){if(t)return!1;continue}if(r*n<0)return!1;n=r}return!!n}function es(i){let e=1/0,t=1/0,n=-1/0,s=-1/0;for(let[r,o]of i)e=Math.min(r,e),n=Math.max(r,n),t=Math.min(o,t),s=Math.max(o,s);return[e-1e-7,t-1e-7,n+1e-7,s+1e-7]}function Rr(i,e,t=80){let n=new Map,s=l=>Math.floor(l/t),r=[],o=(l,h)=>l*65536+h;function a([l,h,u,f],d){if(![l,h,u,f].every(Number.isFinite))throw Error("Non-finite map bounds");for(let m=s(l);m<=s(u);m++)for(let x=s(h);x<=s(f);x++)d(o(m,x))}for(let l of i)a(e(l),h=>{n.has(h)||n.set(h,[]),n.get(h).push(l)});let c=([l,h])=>n.get(o(s(l),s(h)))||r;return c.rect=l=>{let h=new Set;return a(l,u=>{for(let f of n.get(u)||r)h.add(f)}),h},c.near=([l,h],u)=>c.rect([l-u,h-u,l+u,h+u]),c.along=(l,h)=>{if(s(l[0])===s(h[0])&&s(l[1])===s(h[1]))return c(l);let u=new Set,f=Math.ceil(It(l,h)/t)||1;for(let d=0;d<f;d++)a(es([di(l,h,d/f),di(l,h,(d+1)/f)]),m=>{for(let x of n.get(m)||r)u.add(x)});return u},c}function pp(i,e,[t,n]){let s=Xo(t,n,i),r=Xo(t,n,e);if(Math.abs(s-r)<1e-7||s*r>1e-7||Xo(i,e,t)*Xo(i,e,n)>1e-7)return null;let o=s/(s-r);return o>=0&&o<=1?o:null}function j_(){let i=[];function e(n){let s=i.length;for(;s;){let r=s-1>>1;if(i[r].score<=n.score)break;i[s]=i[r],s=r}i[s]=n}function t(){let n=i[0],s=i.pop();if(i.length){let r=0;for(;2*r+1<i.length;){let o=2*r+1;if(o+1<i.length&&i[o+1].score<i[o].score&&o++,i[o].score>=s.score)break;i[r]=i[o],r=o}i[r]=s}return n}return{push:e,pop:t,get length(){return i.length}}}function mp({walkables:i,obstacles:e=[],linkRadius:t=158}){let n=i.map(bn),s=e.map(bn),r=n.concat(s),o=r.flatMap(dp),a=new Map,c=new Map,l=0;for(let[J,$]of n.entries()){let{a:ge,b:ye,width:Q}=i[J];if(ge&&ye)for(let[de,_e,be]of[[ge,ye,1],[ye,ge,3]]){let we=_e.join(),Ee=It(de,_e);a.has(we)||a.set(we,[]),a.get(we).push({edge:o[l+be],length:Ee,width:Q,dx:(_e[0]-de[0])/Ee,dy:(_e[1]-de[1])/Ee})}l+=$.length}for(let J of a.values()){let[$,ge]=J;if(!(J.length!==2||$.width!==ge.width||Math.max($.length,ge.length)>=2*$.width)&&$.dx*ge.dx+$.dy*ge.dy<-.86)for(let ye of J)c.set(ye.edge,ye)}let h=Rr(n,es),u=Rr(s,es),f=Rr(o,es),d=J=>h(J).some($=>Us($,J))&&!u(J).some($=>Us($,J,!0)),[m,x,g,p]=es(n.flat()),M=([J,$])=>[Math.max(m,Math.min(g,J)),Math.max(x,Math.min(p,$))];function y(J){if(d(J))return J;let $=M(J),ge,ye=1/0;for(let Q=32;Q<2*(g-m+p-x+64);Q*=2){for(let de of f.near($,Q)){let _e=Wh(de,J),be=It(J,_e);be<ye&&d(_e)&&(ge=_e,ye=be)}if(ye<=Q)break}return ge||I[0]}function v(J,$){if(!d(J)||!d($))return!1;let ge=[0,1];for(let ye of S.along(J,$)){let Q=pp(J,$,ye);Q>1e-7&&Q<1-1e-7&&ge.push(Q)}ge.length>2&&ge.sort((ye,Q)=>ye-Q);for(let ye=1;ye<ge.length;ye++)if(ge[ye]-ge[ye-1]>1e-7&&!d(di(J,$,(ge[ye-1]+ge[ye])/2)))return!1;return!0}let T=[],w=[],A=new Map;function R(J,$){let ge=Math.max(1,Math.ceil(It(J,$)/Math.min(76,t-4)));for(let ye=0;ye<ge;ye++)w.push(di(J,$,ye/ge));w.push($)}for(let J of o){let[$,ge]=J,ye=It($,ge);if(ye<1e-7)continue;let Q=[0,1];for(let be of f.along($,ge)){let we=pp($,ge,be);we>1e-7&&we<1-1e-7&&Q.push(we)}Q.sort((be,we)=>be-we);let de=($[1]-ge[1])/ye*.002,_e=(ge[0]-$[0])/ye*.002;for(let be=1;be<Q.length;be++){if(Q[be]-Q[be-1]<1e-7)continue;let we=di($,ge,Q[be-1]),Ee=di($,ge,Q[be]),[Ge,O]=di(we,Ee,.5);if(d([Ge+de,O+_e])===d([Ge-de,O-_e]))continue;let Oe=[we,Ee],Pe=c.get(J);Pe&&Q[be]-Q[be-1]<.1&&(Q[be]===1||Q[be-1]===0)&&A.set(Oe,{dx:Pe.dx,dy:Pe.dy,corner:Q[be]===1?we:Ee}),T.push(Oe),R(we,Ee)}}let S=Rr(T,es);function b(J,$){if(v(J,$))return $;let ge=It(J,$);if(ge<1e-7)return J;let ye=J,Q=ge;for(let de of S.near(J,ge+1e-7)){let _e=Wh(de,J),be=It(J,_e);if(be>ge+1e-7)continue;if(be<1e-7&&A.has(de)){let{corner:Ee,dx:Ge,dy:O}=A.get(de),Oe=It(J,Ee);if(Oe>1e-7&&Ge*($[0]-J[0])+O*($[1]-J[1])>.86*ge){let Pe=di(J,Ee,Math.min(1,ge/Oe));if(v(J,Pe))return Pe}}let we=Wh(de,$);for(let Ee of[we,_e]){let Ge=It($,Ee);Ge<Q-1e-7&&It(J,Ee)<=ge+1e-7&&v(J,Ee)&&(ye=Ee,Q=Ge)}}return ye}for(let J of i)if(J.kind!=="fillet")if(J.a)R(J.a,J.b);else{let $=bn(J),ge=$.reduce(([ye,Q],[de,_e])=>[ye+de/$.length,Q+_e/$.length],[0,0]);for(let[ye,Q]of dp($))R(ge,di(ye,Q,.5))}let I=[...new Map(w.filter(d).map(J=>[J.map($=>$.toFixed(5)).join(),J])).values()],C=Rr(I,J=>es([J])),P=t,N=new Map;function V(J){return N.has(J)||N.set(J,B(J)),N.get(J)}function B(J){let $=[];for(let ge of C.near(J,P)){let ye=It(J,ge);ge!==J&&ye<=P&&v(J,ge)&&$.push([ge,ye])}return $}function ee(J,$,ge,ye){if(!$||!$.every(Number.isFinite)||It(J,$)>ge||!ye($)||!ye(J))return[];let Q=y($);if(!Q||It(J,Q)<.001||It(J,Q)>ge||!ye(Q)||!d(J))return[];if(v(J,Q))return[Q];let de=new Map([[J,0]]),_e=new Map,be=j_(),we=new Map(B(Q));for(be.push({point:J,score:It(J,Q),d:0});be.length;){let{point:O,d:Oe}=be.pop();if(O===Q)break;if(Oe>de.get(O))continue;let Pe=(Te,Ce)=>{let Je=Oe+Ce;Je>=(de.get(Te)??1/0)-1e-7||Je+It(Te,Q)>ge||!ye(Te)||(de.set(Te,Je),_e.set(Te,O),be.push({point:Te,d:Je,score:Je+It(Te,Q)}))};we.has(O)&&Pe(Q,we.get(O));for(let[Te,Ce]of O===J?B(J):V(O))Pe(Te,Ce)}let Ee=[];for(let O=Q;_e.has(O);O=_e.get(O))Ee.unshift(O);let Ge=[];for(let O=0;O<Ee.length;){let Oe=Ee.length-1;for(;Oe>O&&!v(Ge.at(-1)||J,Ee[Oe]);)Oe--;Ge.push(Ee[Oe]),O=Oe+1}return Ge}let W=()=>!0,ie=(J,$,ge=W)=>ee(J,$,135,ge),Z=(J,$)=>ee(J,$,1/0,W),ue;return{walkable:d,slide:b,destination:y,clear:v,route:ie,plan:Z,walls:T,get graph(){return ue??=new Map(I.map(J=>[J,V(J)]))}}}var QS=Array.from({length:10},(i,e)=>[Math.sin(e*Math.PI/5),Math.cos(e*Math.PI/5)]);function Cr({x:i,y:e,w:t,d:n,angle:s=0,points:r,footprint:o}){if(o||r)return o||r;let a=Math.cos(s),c=Math.sin(s);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,h])=>[i+(l*t*a+h*n*c)/2,e+(h*n*a-l*t*c)/2])}function Xh(i){i.sort(([n,s],[r,o])=>n-r||s-o);function e(){let n=[];for(let s of i){for(;n.length>=2;){let r=n[n.length-2],o=n[n.length-1];if((o[0]-r[0])*(s[1]-r[1])>(o[1]-r[1])*(s[0]-r[0]))break;n.pop()}n.push(s)}return n.pop(),n}let t=e();return i.reverse(),t.concat(e())}function gp(i){return i.style!=="shophouse"||i.footprint?[]:(i.faces||[0,1,2,3]).map(e=>{let t=(i.angle||0)+e*Math.PI/2,n=Math.cos(t),s=Math.sin(t),r=e%2?i.d:i.w,o=(e%2?i.w:i.d)/2,a=i.x+s*o-n*r/2,c=i.y+n*o+s*r/2,l=Math.max(1,Math.round(r/(i.bayWidth||25))),h=r/l,u=i.paint||0,f=Array.from({length:l},(d,m)=>{let x=(m+.5)*h,g=i.eaves??((u+m+ +(e>1))%3===0?0:(u+m)%2?9:6);return{u:x,w:h,depth:g,x:a+n*x+s*g/2,y:c-s*x+n*g/2}});return{x:a,y:c,angle:t,span:r,bays:f,side:e}})}var xp=31;var Kc=6.5,yp=1.45;function vp(i){let e=gp(i).filter(p=>!i.arcades||i.arcades.includes(p.side)),t=new Set(e.map(p=>p.side)),n=i.angle||0,s=Math.cos(n),r=Math.sin(n),o=(p,M)=>[i.x+p*s+M*r,i.y-p*r+M*s],a=p=>t.has(p)?Kc:0,c=-i.w/2+a(3),l=i.w/2-a(1),h=-i.d/2+a(2),u=i.d/2-a(0),[f,d]=o((c+l)/2,(h+u)/2),m={id:i.id,x:f,y:d,w:l-c,d:u-h,angle:n},x=[],g=new Set;for(let p of e){let{span:M,side:y,bays:v}=p,T=p.angle,w=Math.sin(T),A=Math.cos(T),R=(S,b)=>[p.x+S*A+b*w,p.y-S*w+b*A];for(let S=0;S<=v.length;S++){let[b,I]=R(S*M/v.length,0),C=[b,I].map(P=>P.toFixed(4)).join(",");g.has(C)||(g.add(C),x.push({id:i.id+"-column-"+y+"-"+S,x:b,y:I,w:yp,d:yp,angle:T}))}}return{body:m,columns:x}}function _p({x:i,y:e,w:t,d:n,angle:s=0},r){let o=Math.ceil(t/22),a=[],c=Math.cos(s),l=Math.sin(s);for(let h of[-1,1])for(let u=0;u<=o;u++){let f=t*(u/o-.5),d=h*(n/2-1);a.push({id:"canopy-"+r+"-column-"+h+"-"+u,x:i+f*c+d*l,y:e-f*l+d*c,w:.65,d:.65,angle:s})}return a}var Yh=11.6,qh=2*Math.PI;function Zh(i=0){let e=new Ht({vertexColors:!0,roughness:.78,metalness:0,emissive:i});return e.onBeforeCompile=t=>{let n=`varying float clayRoughness;
`;t.vertexShader=n+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clayRoughness=uv.x;`),t.fragmentShader=n+t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clayRoughness;`)},e}function Ns(){let e=new Uint8Array(9216);for(let n=0;n<48;n++)for(let s=0;s<48;s++){let r=4*(n*48+s),o=((s+.5)/48*2-1)**2+((n+.5)/48*2-1)**2;e[r]=e[r+1]=e[r+2]=255,e[r+3]=Math.round(255*Math.max(0,1-o)**2)}let t=new wi(e,48,48);return t.magFilter=qt,t.needsUpdate=!0,t}function K_(i){let e=new Ze({color:4468813,transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:As,stencilRef:0,stencilZPass:vh});return e.onBeforeCompile=t=>{t.uniforms.slope={value:i},t.vertexShader=`uniform vec2 slope;
`+t.vertexShader.replace("#include <project_vertex>",`
      vec4 point=modelMatrix*vec4(transformed,1.);
      point.xz+=slope*point.y;
      point.y=.124;
      vec4 mvPosition=viewMatrix*point;
      gl_Position=projectionMatrix*mvPosition;
    `)},e}function Mp(i,e,t){e.name="Ah Qing",i.add(e);let n=Zh(1181957),s=t&&K_(t),r=[];if(Object.assign(n,{stencilWrite:!0,stencilRef:2,stencilWriteMask:2,stencilZPass:Vo}),e.traverse(p=>{p.isMesh&&(p.material=n,p.renderOrder=2,p.layers.enable(5),p.receiveShadow=!0,r.push(p))}),s)for(let p of r){let M=new ze(p.geometry,s);M.name="silhouette",M.frustumCulled=!1,M.renderOrder=-1,p.add(M)}let o=p=>e.getObjectByName(p),a=o("pelvis"),c=o("body"),l=o("head"),h=o("hat"),u=o("tumbler");u.visible=!1;let f=Ns(),d=new vt;function m(p,M,y){let v=new ze(d,new Ze({map:f,color:2889497,transparent:!0,opacity:y,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.scale.set(p,M,1),v.position.y=.14,e.add(v),v}let x=m(8.6,6.7,.51),g=["L","R"].map(p=>({hip:o("thigh"+p),knee:o("knee"+p),foot:o("shoe"+p),tie:o("tie"+p),arm:o("arm"+p),elbow:o("elbow"+p),shadow:m(3.5,4.6,.86)}));return function(M,y,v,T,w,A=0,R=!1,S=!1,b=0,I=!0){s&&(s.opacity=I?.32:.055),e.position.set(M,0,y),e.rotation.y=v;let C=Math.cos(T)*w,P=Math.sin(T)*w;a.position.y=5.39-(S?.76:.56)*C*C;let N=Math.sin(A*2.75);c.position.y=.052*N*(1-w),c.rotation.set((S?.15:.066)*w+.04*R,-.14*C,.042*P),l.rotation.set(-.314-.038*w+.074*R+.023*N,.16*C+.04*Math.sin(A*1.8),-.045*P),h.rotation.set(-.12+(S?.072:.026)*P,0,.041*Math.cos(A*1.25));let{smoothstep:V,lerp:B}=ot,ee=V(b,0,.14)*(1-V(b,.86,1)),W=V(b,.14,.38)*(1-V(b,.66,.86));if(l.rotation.x=B(l.rotation.x,-.17,W),l.rotation.y*=1-W,u.visible=ee===1,x.position.z=.16,g.forEach((ie,Z)=>{let ue=(T/qh+Z*.5)%1,J=ue<.5?0:Math.sin((ue-.5)*qh)**2*w,$=Yh*(S?1.1:1)*.25*w*(ue<.5?1-4*ue:-Math.cos((ue-.5)*qh)),ge=(S?1.48:1.11)*J,ye=Math.sin(2*T+Z*1.7)*w;ie.tie.rotation.set(.09*N+(S?.33:.11)*ye+.3*w,.16*C,(S?.32:.12)*P);let Q=a.position.y-.72-ge,de=Math.acos(Math.min(1,Math.hypot(Q,$)/5.16));ie.hip.rotation.x=-Math.atan2($,Q)-de,ie.knee.rotation.x=de*2,ie.foot.rotation.x=-(ie.hip.rotation.x+ie.knee.rotation.x)+.24*J,ie.arm.rotation.set(B(.19*$+.08,-.66-.42*W,ee),0,(Z?1:-1)*B(.22+.046*w,-.24,ee)),ie.elbow.rotation.x=B(-.12-.24*w,-.92,ee),ie.shadow.position.set(ie.hip.position.x,.145,$+.27),ie.shadow.material.opacity=.87-.72*J}),u.visible){let{arm:ie,elbow:Z}=g[0];u.position.set(0,-1.28,.37).applyQuaternion(Z.quaternion).add(Z.position).applyQuaternion(ie.quaternion).add(ie.position),u.position.x=0}}}var jh=[13204840,6720918,14204285,8887154,14997445,9600920,13211037,7372948],J_=[16234631,11299142,15308643,16764577,9196092],$_=[3284773,5450018,2368562,12564392,7882296],Kh=2503498,Jh=16774364;function Q_(i,e,t=i.ambientCrowd){return t.map((n,s)=>{let r={dx:0,dz:0,yaw:0,id:s,shift:s*7.13,speed:9+s*7%8,size:n.role==="eat"?.94:.9+s*17%7*.04,build:.85+s*3%5*.09,...n};if(e&&(r.role==="sell"||r.role==="cook")){let c=e.destination([r.x,r.z]);r.x=c[0],r.z=c[1],r.station=[c];for(let l=0;l<16;l++){let h=l*Math.PI/8;for(let u of[5.6,3.9,2.1]){let f=[r.x+u*Math.cos(h),r.z+u*Math.sin(h)];if(e.clear(c,f)){r.station.push(f);break}}}}if(!e||!r.dx&&!r.dz)return r;let o=e.destination([r.x,r.z]),a=e.destination([r.x+r.dx,r.z+r.dz]);return r.length=0,r.legs=e.route(o,a).map(c=>{let l=c[0]-o[0],h=c[1]-o[1],u=Math.hypot(l,h),f={start:r.length,x:o[0],z:o[1],dx:l,dz:h,length:u};return r.length+=u,o=c,f}),r})}function e1(i,e){let{dx:t,dz:n,role:s}=i;if(!t&&!n)return{x:i.x,z:i.z,yaw:i.yaw,step:0,walking:!1};let r=i.length??Math.hypot(t,n),o=r/i.speed,c=o+(s==="shop"?4:1),l=(e+i.shift)%(c*2),h=l>=c,u=l%c,f=Math.min(1,u/o),d=h?1-f:f,m=i.legs?.find(v=>v.start+v.length>=d*r)??i,x=m===i?d:(d*r-m.start)/m.length,g=Math.atan2(m.dx,m.dz)+(h?Math.PI:0),p=s==="shop"?Math.PI:g+Math.PI,M=Math.max(0,Math.min(1,(u-o)*3)),y=g+Math.atan2(Math.sin(p-g),Math.cos(p-g))*M;return s==="shop"&&u>c-.36&&(y+=(h?-1:1)*Math.PI/2*(1-(c-u)/.36)),{x:m.x+m.dx*x,z:m.z+m.dz*x,yaw:y,step:r*f*.76,walking:f<1}}function t1(i,e,t,n,s,r,o){let a=r?.matrixWorld.elements,c=a?.[0]??1,l=a?.[2]??0,h=a?a[9]/Math.max(.01,a[5]):1,u=e[0],f=t?.point??u,d=([A,R])=>{let S=A-n,b=R-s,I=Math.abs(S*c+b*l),C=b*c-S*l;return(C>0?Math.min(Math.max(0,6.6-I),Math.max(0,14-C*h)):0)+Math.max(0,7-Math.hypot(S,b))*1.5},m=u,x=d(u);if(x>0)for(let A of e){let R=d(A)+.12*Math.hypot(A[0]-u[0],A[1]-u[1])+(A===t?.target?0:.55);R<x&&i.clear(f,A)&&(m=A,x=R)}let g=m[0]-f[0],p=m[1]-f[1],M=Math.hypot(g,p),y=o?Math.min(M,o*(m===u?7:14),M*(1-Math.exp(-o*14))):M,v=M<.04?1:y/M,T=i.slide(f,[f[0]+g*v,f[1]+p*v]),w=Math.hypot(T[0]-f[0],T[1]-f[1]);return{point:T,target:m,phase:(t?.phase??0)+w*.9,gait:o?Math.min(1,w/(o*10)):0}}var Sn={side:2.54,forward:1.34,base:9.35},bp=1.075,Sp=Math.atan2(Sn.side,Sn.forward);function wp(i,e,t){let n=1-ot.smoothstep(Math.hypot(i,e),5,19);return Sn.base+n+.17*t*t}function Tp(i,e,t,n){return bp*wp(i,e,t)+10+n*.15}function Ap(i,e,t,{cast:n,staff:s,passing:r={gap:6.5,max:7},people:o=Q_(e.level,e,n)}={}){e&&(o=o.concat(e.level.movers.map((I,C)=>({role:"umbrella",id:C+o.length,size:s?s.size(I):bp,shift:0,build:1.06,m:I,dx:0,dz:0}))));let a=Zh(),c=[],l={},h=new Ne,u=new Tt;function f(I,C,P,N=a){let V=new cn(C,N,P*o.length);V.name=I,V.count=0,V.instanceMatrix.setUsage(Es),V.frustumCulled=!1,V.receiveShadow=N===a,i.add(V),c.push(V),l[I]=V}t.model("actors",I=>{let C=["arm","sleeve","leg","seatLeg","boot"];I.traverse(P=>{P.isMesh&&f(P.name,P.geometry,C.includes(P.name)?2:1)}),f("contact",new vt,1,new Ze({map:Ns(),color:4073782,transparent:!0,opacity:.44,depthWrite:!1}))});let d,m,x,g,p,M;function y(I,C,P,N,V,B=1,ee=1,W=1,ie=0,Z=0){u.position.set(d+(P*g+V*x)*p,N*p,m+(V*g-P*x)*p),u.rotation.set(ie,M,Z,"YXZ"),u.scale.set(B*p,ee*p,W*p),u.updateMatrix(),I.setMatrixAt(I.count,u.matrix),I.setColorAt(I.count++,h.setHex(C))}let v=new Bn,T=new Ye,w=new Lt,A=new Map,R=new Map,S=new Map,b;return function(C,P,N,V,B,ee,W){if(!c.length)return;let ie=b!==void 0&&C>b?Math.min(.1,C-b):0;b=C,W&&v.setFromProjectionMatrix(T.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse));for(let Z of c)Z.count=0;for(let Z of o){if(B>.35||!Z.m&&(Math.abs(P-Z.x)>V+Math.abs(Z.dx)||Math.abs(N-Z.z)>V+Math.abs(Z.dz)))continue;let{id:ue,role:J}=Z,$;if(Z.m&&s){let D=e.evaluateMover(Z.m,ee);$=s.carry(e,Z,D,P,N,ee,S.get(ue),Sn),s.placeStaff(i,Z,$,D),S.set(ue,$)}else if(Z.m){let{x:D,y:_,yaw:H,walking:te,gait:ne,distance:K}=e.evaluateMover(Z.m,ee),ve=Sn.side*Z.size,U=Sn.forward*Z.size;$={x:D-ve*Math.cos(H)-U*Math.sin(H),z:_+ve*Math.sin(H)-U*Math.cos(H),yaw:H,walking:te,gait:ne,step:K*.62}}else $=e1(Z,C);d=$.x,m=$.z,p=Z.size;let ge=Math.hypot(P-d,N-m);if(ge>V)continue;if(Z.station&&e)if(ge>=25)R.delete(ue);else{let D=t1(e,Z.station,R.get(ue),P,N,W,ie);R.set(ue,D),d=D.point[0],m=D.point[1],$.step=D.phase,$.gait=D.gait}else if(Z.dx||Z.dz)if(ge>=20&&(!r.speed||Math.abs(A.get(ue)||0)<.02))A.delete(ue);else{let D=Math.hypot(Z.dx,Z.dz),_=-Z.dz/D,H=Z.dx/D,te=(d-P)*_+(m-N)*H,ne=A.get(ue)||0,K=Math.abs(ne)>1?Math.sign(ne):Math.abs(te)>1?Math.sign(te):J==="shop"?-1:1,ve=ot.clamp(r.gap-K*te,0,r.max),U=K*ve*(1-ot.smoothstep(ge,7,19)),z=ie?ot.lerp(ne,U,1-Math.exp(-ie*11)):U,j=r.speed&&ie?ne+ot.clamp(z-ne,-r.speed*ie,r.speed*ie):z;A.set(ue,j);let X=[d+_*j,m+H*j],q=e&&j?e.slide([d,m],X):X;d=q[0],m=q[1]}if(W){let D=6*p;if(w.min.set(d-D,0,m-D),w.max.set(d+D,21,m+D),!v.intersectsBox(w))continue}M=$.yaw,(Z.role==="sell"||Z.role==="cook")&&(M+=.24*Math.sin(C*1.55+Z.shift)),x=Math.sin(M),g=Math.cos(M);let ye=C*(1.6+ue%4*.22)+Z.shift,Q=Math.sin(ye),de=($.gait??($.walking?1:0))*Math.sin($.step),_e=J==="eat",be=J==="cook",we=J==="sell",Ee=J==="umbrella",Ge=(1+Math.sin(ye*(be?2:1)))/2,O=_e?3.65:4.25+.2*de*de,Oe=O+1.76+.09*Q,Pe=Oe+3.58+(_e?-.35*Ge:0),Te=jh[ue%8],Ce=J_[ue%5],Je=$_[Math.floor(ue/2)%5],Fe=3.5*Z.build;y(l.contact,16777215,0,.15,0,7.8,5.4,1,-Math.PI/2),y(l.coat,Te,0,Oe,0,Z.build),be||we?y(l.apron,be?Jh:5733229,0,Oe,0,Z.build):y(l.collar,16777215,0,Oe,0,Z.build),ue%4===1&&!_e&&y(l.skirt,jh[(ue+3)%8],0,O,0,Z.build),(J==="shop"||ue%7===2)&&y(l.pack,11885618,0,Oe,-1.42);let ke=_e?.23*Ge:0;y(l.face,Ce,0,Pe,ke);let pt=be||ue%6===1;y(ue%3===2&&!pt?l.bob:l.crop,Je,0,Pe,ke,.812,pt?.716:.812,.812),pt?y(be?l.toque:l.cap,be?Jh:Te,0,Pe,ke):ue%3===0&&y(l.bun,Je,0,Pe+1.92,ke-1.48);let tt=Ee?wp(d+(Sn.side*g+Sn.forward*x)*p-P,m+(Sn.forward*g-Sn.side*x)*p-N,de):0;for(let D of[-1,1]){let _=D*de,H=_e?1:.55+Math.max(0,Math.cos($.step)*D)*Math.abs(de)*.6,te=_e?2:_*1.85*($.forward??1),ne=_*.42*($.lateral??0);if(_e)y(l.seatLeg,Kh,D*.74,O,0);else{let X=Math.hypot(te,O-H);y(l.leg,Kh,D*.74,O,0,1,(ne?Math.hypot(X,ne):X)/3.72,1,-Math.atan2(te,O-H),Math.atan2(ne,X))}y(l.boot,ue%2?Jh:Kh,D*.74+ne,H,te);let K=-_*.67;D===1&&(_e&&(K=.96+Ge*.93),we&&(K=1.3+1.1*Q),be&&(K=1+.32*Q));let ve=Oe+1.1,U=D*Fe*.52;if(Ee&&D===1){let X=($.hand?.height??tt)-ve,q=($.hand??Sn).side-U,F=($.hand??Sn).forward,Y=s?Math.sqrt(q*q+X*X+F*F-.21**2):Math.hypot(q,X,F),G=Math.asin(q/Y),fe=Math.atan2(F,-X)-Math.atan2(.21,s?Math.sqrt(Y*Y-q*q):Y);y(l.sleeve,Te,U,ve,0,1,1,1,-fe,G),y(l.arm,Ce,U,ve,0,1,Y/2.84,1,-fe,G);continue}y(l.sleeve,Te,U,ve,0,1,1,1,-K),y(l.arm,Ce,U,ve,0,1,1,1,-K);let z=ve-2.8*Math.cos(K),j=2.8*Math.sin(K);D===1&&_e&&y(l.bowl,16777215,U-.68,z,j),D===1&&be&&y(l.ladle,16777215,U,z,j,1,1,1,.35*Q),D===-1&&J==="shop"&&y(l.basket,jh[(ue+5)%8],U,z,j)}Ee&&!s&&y(l.shaft,16777215,Sn.side,tt+1.88,Sn.forward,1,1.02,1)}for(let Z of c)if(Z.count)for(let ue of[Z.instanceMatrix,Z.instanceColor])ue.clearUpdateRanges(),ue.addUpdateRange(0,Z.count*ue.itemSize),ue.needsUpdate=!0}}function ts(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new yt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Ep(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Ep(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Ep(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Bt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function $h(i,e){if(e===gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Sr||e===zo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Sr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Jc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Pi.extractUrlBase(e);o=Pi.resolveURL(l,this.path)}else o=Pi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ji(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Lp){try{o[at.KHR_BINARY_GLTF]=new _u(e)}catch(u){s&&s(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new iu;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new Mu(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new bu;break;case at.KHR_MESH_QUANTIZATION:o[u]=new Su;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function n1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ro(h),l.distance=u;break;case"spot":l=new Eo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},iu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ze}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(a,a)}return Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},mu=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},xu=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yu=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},vu=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Vn.TRIANGLES&&l.mode!==Vn.TRIANGLE_STRIP&&l.mode!==Vn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Ye,g=new k,p=new On,M=new k(1,1,1),y=new cn(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&M.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,M));for(let v in c)if(v==="_COLOR_0"){let T=c[v];y.instanceColor=new ji(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Tt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Lp="glTF",qo=12,Rp={JSON:1313821514,BIN:5130562},_u=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-qo,r=new DataView(e,qo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Rp.JSON){let l=new Uint8Array(e,qo+o,a);this.content=n.decode(l)}else if(c===Rp.BIN){let l=qo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Tu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ir[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},a,l,nn,f)})})}},bu=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Su=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},$c=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,M=1-g,y=p-f+u;for(let v=0;v!==a;v++){let T=o[x+v+a],w=o[x+v+c]*h,A=o[m+v+a],R=o[m+v]*h;r[v]=M*T+y*w+g*A+p*R}return r}},i1=new On,wu=class extends $c{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i1.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cp={9728:Xt,9729:qt,9984:oc,9985:yr,9986:Ts,9987:Jn},Ip={33071:ii,33648:nr,10497:gn},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s1={CUBICSPLINE:void 0,LINEAR:ds,STEP:fs},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function a1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c1(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=i.indices+":"+tu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tu(i.targets[n]);return e}function tu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Au(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function l1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h1=new Ye,Eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new To(this.options.manager):this.textureLoader=new Co(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ji(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fs(r,a,s),pi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Pi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qh[s.type],a=Ir[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Bt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Qh[s.type],l=Ir[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(x=new l(a,p*d,s.count*d/h),y=new lr(x,d/h),t.cache.add(M,y)),g=new hr(y,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),g=new Bt(x,c,m);if(s.sparse!==void 0){let p=Qh.SCALAR,M=Ir[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new M(o[1],y,s.sparse.count*p),w=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,R=T.length;A<R;A++){let S=T[A];if(g.setX(S,w[A*c]),c>=2&&g.setY(S,w[A*c+1]),c>=3&&g.setZ(S,w[A*c+2]),c>=4&&g.setW(S,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Cp[f.magFilter]||qt,h.minFilter=Cp[f.minFilter]||Jn,h.wrapS=Ip[f.wrapS]||gn,h.wrapT=Ip[f.wrapT]||gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new kt(x);g.needsUpdate=!0,f(g)}),t.load(Pi.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),pi(u,o),u.userData.mimeType=o.mimeType||l1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new dr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fr,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ht}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[at.KHR_MATERIALS_UNLIT]){let u=s[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let h=r.alphaMode||eu.OPAQUE;if(h===eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ze&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ze&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ze){let u=r.emissiveFactor;a.emissive=new Ne().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&o!==Ze&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fs(s,u,r),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Pp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=c1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pp(new yt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?r1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,M=l[d];if(g.mode===Vn.TRIANGLES||g.mode===Vn.TRIANGLE_STRIP||g.mode===Vn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ro(x,M):new ze(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Vn.TRIANGLE_STRIP?p.geometry=$h(p.geometry,zo):g.mode===Vn.TRIANGLE_FAN&&(p.geometry=$h(p.geometry,Sr));else if(g.mode===Vn.LINES)p=new ao(x,M);else if(g.mode===Vn.LINE_STRIP)p=new xs(x,M);else if(g.mode===Vn.LINE_LOOP)p=new co(x,M);else if(g.mode===Vn.POINTS)p=new lo(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&a1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),pi(p,r),g.extensions&&Fs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Fs(s,u[0],r),u[0];let f=new xt;r.extensions&&Fs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(ot.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ye;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new oo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,v=f.length;y<v;y++){let T=f[y],w=d[y],A=m[y],R=x[y],S=g[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let b=n._createAnimationTracks(T,w,A,R,S);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}let M=new wo(r,void 0,p);return pi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,h1)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new ur:l.length>1?h=new xt:l.length===1?h=l[0]:h=new Tt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),pi(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new xt;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof kt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ns[r.path]){case ns.weights:l=oi;break;case ns.rotation:l=ai;break;case ns.translation:case ns.scale:l=ci;break;default:switch(n.itemSize){case 1:l=oi;break;case 2:case 3:default:l=ci;break}break}let h=s.interpolation!==void 0?s1[s.interpolation]:ds,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ns[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Au(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ai?wu:$c;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function u1(i,e,t){let n=e.attributes,s=new Lt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let h=Au(Ir[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Au(Ir[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Pp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Tu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ct.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),pi(i,e),u1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o1(i,e.targets,t):i})}var Pn=Uint8Array,Pr=Uint16Array,f1=Int32Array,Dp=new Pn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Up=new Pn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),d1=new Pn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Np=function(i,e){for(var t=new Pr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new f1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Fp=Np(Dp,2),Op=Fp.b,p1=Fp.r;Op[28]=258,p1[258]=28;var Bp=Np(Up,0),m1=Bp.b,fw=Bp.r,Iu=new Pr(32768);for(mt=0;mt<32768;++mt)Ui=(mt&43690)>>1|(mt&21845)<<1,Ui=(Ui&52428)>>2|(Ui&13107)<<2,Ui=(Ui&61680)>>4|(Ui&3855)<<4,Iu[mt]=((Ui&65280)>>8|(Ui&255)<<8)>>1;var Ui,mt,Yo=(function(i,e,t){for(var n=i.length,s=0,r=new Pr(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new Pr(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Pr(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Iu[u]>>c]=l}else for(a=new Pr(n),s=0;s<n;++s)i[s]&&(a[s]=Iu[o[i[s]-1]++]>>15-i[s]);return a}),Zo=new Pn(288);for(mt=0;mt<144;++mt)Zo[mt]=8;var mt;for(mt=144;mt<256;++mt)Zo[mt]=9;var mt;for(mt=256;mt<280;++mt)Zo[mt]=7;var mt;for(mt=280;mt<288;++mt)Zo[mt]=8;var mt,kp=new Pn(32);for(mt=0;mt<32;++mt)kp[mt]=5;var mt;var g1=Yo(Zo,9,1);var x1=Yo(kp,5,1),Ru=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ei=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Cu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},y1=function(i){return(i+7)/8|0},v1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Pn(i.subarray(e,t))};var _1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ti=function(i,e,t){var n=new Error(e||_1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ti),!t)throw n;return n},M1=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Pn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Pn(s*3));var l=function(Ee){var Ge=t.length;if(Ee>Ge){var O=new Pn(Math.max(Ge*2,Ee));O.set(t),t=O}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,x=e.m,g=e.n,p=s*8;do{if(!d){h=ei(i,u,1);var M=ei(i,u+1,3);if(u+=3,M)if(M==1)d=g1,m=x1,x=9,g=5;else if(M==2){var w=ei(i,u,31)+257,A=ei(i,u+10,15)+4,R=w+ei(i,u+5,31)+1;u+=14;for(var S=new Pn(R),b=new Pn(19),I=0;I<A;++I)b[d1[I]]=ei(i,u+I*3,7);u+=A*3;for(var C=Ru(b),P=(1<<C)-1,N=Yo(b,C,1),I=0;I<R;){var V=N[ei(i,u,P)];u+=V&15;var y=V>>4;if(y<16)S[I++]=y;else{var B=0,ee=0;for(y==16?(ee=3+ei(i,u,3),u+=2,B=S[I-1]):y==17?(ee=3+ei(i,u,7),u+=3):y==18&&(ee=11+ei(i,u,127),u+=7);ee--;)S[I++]=B}}var W=S.subarray(0,w),ie=S.subarray(w);x=Ru(W),g=Ru(ie),d=Yo(W,x,1),m=Yo(ie,g,1)}else ti(1);else{var y=y1(u)+4,v=i[y-4]|i[y-3]<<8,T=y+v;if(T>s){c&&ti(0);break}a&&l(f+v),t.set(i.subarray(y,T),f),e.b=f+=v,e.p=u=T*8,e.f=h;continue}if(u>p){c&&ti(0);break}}a&&l(f+131072);for(var Z=(1<<x)-1,ue=(1<<g)-1,J=u;;J=u){var B=d[Cu(i,u)&Z],$=B>>4;if(u+=B&15,u>p){c&&ti(0);break}if(B||ti(2),$<256)t[f++]=$;else if($==256){J=u,d=null;break}else{var ge=$-254;if($>264){var I=$-257,ye=Dp[I];ge=ei(i,u,(1<<ye)-1)+Op[I],u+=ye}var Q=m[Cu(i,u)&ue],de=Q>>4;Q||ti(3),u+=Q&15;var ie=m1[de];if(de>3){var ye=Up[de];ie+=Cu(i,u)&(1<<ye)-1,u+=ye}if(u>p){c&&ti(0);break}a&&l(f+131072);var _e=f+ge;if(f<ie){var be=r-ie,we=Math.min(ie,_e);for(be+f<0&&ti(3);f<we;++f)t[f]=n[be+f]}for(;f<_e;++f)t[f]=t[f-ie]}}e.l=d,e.p=J,e.b=f,e.f=h,d&&(h=1,e.m=x,e.d=m,e.n=g)}while(!h);return f!=t.length&&o?v1(t,0,f):t.subarray(0,f)};var b1=new Pn(0);var S1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ti(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},w1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function zp(i,e){var t=S1(i);return t+8>i.length&&ti(6,"invalid gzip data"),M1(i.subarray(t,-8),{i:2},e&&e.out||new Pn(w1(i)),e&&e.dictionary)}var T1=typeof TextDecoder<"u"&&new TextDecoder,A1=0;try{T1.decode(b1,{stream:!0}),A1=1}catch{}var Qt={version:2,padding:8,shared:{images:["stone","clay","bisque","horizon","desk","cover-summer","lettering","pause","tired","late","tex-craft","tex-market","tex-garden","portrait-cat","portrait-pair","sticker-cat"],models:["qing"],fonts:["diary","signature"],audio:["ambience-shade","ambience-sun","brisk-start","fail","landmark-chime","shade-enter","shutter","stamp","step-1","step-2","step-3","step-4","sticker-collect","sun-enter","ui-click","warn-late","win","tea-sip","sticker-cat","walk-finish","walk-close","ct-heat","ct-pant","ct-relief","ct-print","ct-seal","ct-shoe-1","ct-shoe-2","ct-shoe-3","ct-shoe-4","ct-shoe-5","ct-shoe-6","ct-shoe-7","ct-shoe-8","ct-shoe-9"]},chapters:{"ch02-kampong-glam":{models:["gelam-court","gelam-lanes","gelam-palace","gelam-details","actors"],images:["ch02-stamp-1","ch02-stamp-2","ch02-stamp-3","ch02-stamp-4","ch02-stamp-5","sultan-mosque","ch02-portrait-1","ch02-portrait-2","ch02-portrait-3","sky-gelam","gelam-brass","gelam-frond","gelam-hibiscus","portrait-kopi"],audio:["kg-lane","kg-palm","kg-cloth","kg-coffee","kg-voices","kg-kopi","kg-lamp"]},"ch01-chinatown":{models:["nanyang-roof","straits","street","landmarks","actors"],images:["tex-street","tex-hawkers","tex-rooms","market-hall","asphalt","lawn","hill-path","peranakan","jamae","mariamman","complex","relic","stamp-1","stamp-2","stamp-3","stamp-4","portrait-1","portrait-2","portrait-3"],audio:["ct-street","ct-market","ct-leaves","ct-bus","ct-cups","ct-tea","ct-cat"],dressing:{"bike@63,159":{x:71.75,y:169.24,angle:3.14159,w:10.3},"bike@207,395":{x:219.34,y:381.2,angle:-1.438},"bougainvillea@238,579":{x:239.57,y:594.2,w:10,h:5.8,mount:16.7}}}},landmarks:{"sultan-mosque":{kit:"gelam",mesh:"Ivory"},"malay-heritage":{kit:"gelam",mesh:"Istana"},"arab-textiles":{kit:"gelam",mesh:"Textiles"},"baghdad-bazaar":{kit:"gelam",mesh:"Bazaar"},"haji-cafe":{kit:"gelam",mesh:"Cafe"},mariamman:{kit:"gopuram",height:55,width:55,tiers:[[.205,.489,.795,.632],[.241,.385,.759,.489],[.266,.29,.734,.385],[.298,.205,.702,.29],[.323,.115,.677,.205],[.343,.069,.657,.115]]},jamae:{kit:"minarets",height:66,towers:[.219,.777],cornices:[.677,.532,.406,.291,.188,.089]},complex:{kit:"market",entryWidth:16},relic:{kit:"pagoda",height:79,overhang:3}},bays:[{name:"南洋咖啡",paint:"#fbe5a7",shutter:"#23665b",awning:"#358377"},{name:"花间小铺",paint:"#f8aa9e",shutter:"#b05147",awning:"#ea766e"},{name:"华灯百货",paint:"#8ea7ce",shutter:"#2e486d",awning:"#a43731"},{name:"兴隆鲜果",paint:"#addebf",shutter:"#127264",awning:"#308952"},{name:"福兴饼家",paint:"#cf5842",shutter:"#86312d",awning:"#bd3228"},{name:"青瓷小馆",paint:"#f2dfc0",shutter:"#9c522c",awning:"#345888"}],atlases:{craft:{source:"materials",size:[1254,1254],columns:2,cell:[416,416],frames:{plaster:[0,0,625,625],teak:[629,0,625,625],canvas:[0,629,625,625],mosaic:[628,628,626,626]}},street:{source:"shopfronts",size:[1536,1024],columns:3,cell:[480,480],frames:{kopi:[0,0,512,512],flowers:[512,0,512,512],gifts:[1024,0,512,512],fruit:[0,512,512,512],bakery:[512,512,512,512],porcelain:[1024,512,512,512]}},rooms:{source:"rooms",size:[1254,1254],columns:2,cell:[416,416],frames:{coffee:[0,0,626,626],china:[628,0,626,626],flower:[0,628,626,626],baker:[628,628,626,626]}},garden:{source:"greenery",size:[1254,1254],columns:2,cell:[480,320],cutout:!0,frames:{rain:[0,0,626,389],flame:[632,0,622,389],bougainvillea:[0,390,624,388],jasmine:[634,390,620,388],pots:[0,785,626,469],bike:[630,785,624,469]}},hawkers:{source:"hawkers",size:[1254,1254],columns:2,cell:[432,432],cutout:!0,alphaRange:[205,245],frames:{urns:[5,19,610,579],fruits:[634,25,609,575],planter:[0,628,609,590],kitchen:[635,650,616,585]}},market:{source:"details",size:[1254,1254],columns:3,cell:[352,352],cutout:!0,frames:{lantern:[40,0,348,415],scarlet:[427,0,394,391],peacock:[853,0,401,391],souvenir:[0,417,400,416],cart:[418,398,397,431],noodles:[831,405,423,432],cat:[15,896,397,310],tea:[477,836,284,418],blossom:[845,843,401,398]}}},prints:{"ch02-stamp-1":{source:"gelam",width:352,crop:[20,18,400,595],cutout:!0},"ch02-stamp-2":{source:"gelam",width:352,crop:[426,18,400,595],cutout:!0},"ch02-stamp-3":{source:"gelam",width:352,crop:[832,18,400,595],cutout:!0},"ch02-stamp-4":{source:"gelam",width:352,crop:[20,622,400,595],cutout:!0},"ch02-stamp-5":{source:"gelam",width:352,crop:[426,622,400,595],cutout:!0},"sultan-mosque":{source:"gelam",width:352,crop:[832,622,400,595],cutout:!0},"portrait-cat":{source:"encounters",width:572,crop:[0,0,710,1066],cutout:!0},"portrait-pair":{source:"encounters",width:589,crop:[712,0,736,1066],cutout:!0},"ch02-portrait-1":{source:"gestures",width:568,crop:[0,0,568,858],cutout:!0},"ch02-portrait-2":{source:"gestures",width:586,crop:[578,0,586,858],cutout:!0},"ch02-portrait-3":{source:"gestures",width:600,crop:[1174,0,600,858],cutout:!0},"cover-summer":{source:"summer-brim",size:[1672,941],width:1672,quality:94},lettering:{source:"title",width:1200,cutout:!0},"stamp-1":{source:"stamps",width:352,crop:[13,12,581,863],cutout:!0},"stamp-2":{source:"stamps",width:352,crop:[600,12,574,863],cutout:!0},"stamp-3":{source:"stamps",width:352,crop:[1181,12,580,863],cutout:!0},"stamp-4":{source:"stamps",width:352,crop:[13,12,581,863],cutout:!0,inset:{sky:[42,50,497,216],window:[42,50,497,585],facade:"jamae",building:[42,111,497,524]}},clay:{source:"clay",width:1024},bisque:{source:"bisque",size:[192,192],width:192,quality:94},asphalt:{source:"surfaces",size:[1254,1254],width:512,crop:[2,2,622,622]},lawn:{source:"surfaces",width:512,crop:[630,2,622,622]},"hill-path":{source:"surfaces",width:512,crop:[0,628,626,626]},peranakan:{source:"surfaces",width:512,crop:[628,628,626,626]},stone:{source:"pavers",width:768,crop:[0,0,1254,1122]},"market-hall":{source:"market-hall",width:896},desk:{source:"table",width:1600},horizon:{source:"sky",width:1536},"sky-gelam":{source:"sky-gelam",width:1536},"gelam-brass":{source:"gelam-extras",width:256,crop:[0,0,448,976],exclude:[412,0,36,420],cutout:!0},"gelam-frond":{source:"gelam-extras",width:440,crop:[412,105,555,850],exclude:[412,420,36,535],cutout:!0},"gelam-hibiscus":{source:"gelam-extras",width:364,crop:[967,122,569,795],cutout:!0},"portrait-kopi":{source:"kopi",width:566,cutout:!0},jamae:{source:"jamae",width:768,crop:[18,4,1218,1236],cutout:!0},complex:{source:"complex",width:1632,crop:[7,32,1838,793],cutout:!0},mariamman:{source:"mariamman",width:1120,crop:[18,16,1218,1222],cutout:!0},relic:{source:"relic",width:1440,crop:[23,0,1490,1001],cutout:!0},pause:{source:"rest",width:420,crop:[0,20,567,823],cutout:!0},tired:{source:"rest",width:420,crop:[576,20,617,823],cutout:!0},late:{source:"rest",width:420,crop:[1194,20,580,823],cutout:!0},"portrait-1":{source:"portraits",width:566,crop:[0,0,566,854],cutout:!0},"portrait-2":{source:"portraits",width:661,crop:[570,0,661,854],exclude:[1191,568,40,286],cutout:!0},"portrait-3":{source:"portraits",width:584,crop:[1190,0,584,854],exclude:[1190,0,43,568],cutout:!0}},models:{"gelam-court":{source:"court",joints:["Ivory","Bottle","Gilt","Filigree","Pavers","Palm"],gzip:!0},"gelam-lanes":{source:"lanes",joints:["Textiles","Bazaar","Cafe","Gallery","Peacock","Scarlet"],gzip:!0},"gelam-details":{source:"details",joints:["FrontArcade","FrontPavilion","FrontFisher","CafeBadge","CafeSeats","ArabLoom","FrontGate","SilkSun","SilkLeaf"],gzip:!0},"gelam-palace":{source:"palace",joints:["Istana","Banyan","Fountain"],gzip:!0},"nanyang-roof":{module:"pantiles",origin:"course centre",facing:"+Z",joints:["pantile","ridge"],maxTriangles:320},straits:{module:"straits",gzip:!0,origin:"module centre",facing:"+Z",joints:["shutter","fanlight","awning","arcadeFoot","curb","drain","pavilion"],maxTriangles:32e3},street:{module:"street",gzip:!0,origin:"local socket",facing:"+Z",joints:["streetCart","treePot","canopyColumn","treeBark","parasolRed","parasolTeal","teaStand","teaGlass"],maxTriangles:13e4},landmarks:{module:"landmarks",gzip:!0,origin:"plinth",facing:"+Z",joints:["jamaeClay","mariammanClay","complexClay","relicClay","jamaeClayGlaze","mariammanClayGlaze","complexClayGlaze","relicClayGlaze"],maxTriangles:216e3},actors:{module:"actors",gzip:!0,origin:"joint",facing:"+Z",joints:["face","coat","leg","arm","bob","apron","toque"],maxTriangles:24e3},qing:{module:"qing",origin:"soles",facing:"+Z",joints:["pelvis","body","head","hat","tieL","tieR","armL","elbowL","armR","elbowR","thighL","kneeL","shoeL","thighR","kneeR","shoeR","tumbler"],maxTriangles:48e3,gzip:!0}}};function Vp(i){return"./art/"+i}var Ni=class{constructor(e=Qt.shared,t=()=>!0){this.group=e,this.active=t,this.images=new Map,this.maps=new Map,this.pending=[],this.disposed=!1}live(){return!this.disposed&&this.active()}wait(e){return this.pending.push(e),e.catch(t=>{this.live()&&(this.failure=t)}),e}load(e){if(!this.images.has(e)){if(!this.group.images.includes(e.replace(/\.webp$/,"")))throw Error("Missing image in pack: "+e);let t=new Image;t.src=Vp(e),this.images.set(e,t),this.wait(t.decode().catch(()=>{if(this.live())throw Error("Cannot read "+e)}))}return this.images.get(e)}texture(e){if(typeof Image>"u")return null;if(!this.maps.has(e)){let t=this.load(e+".webp"),n=new kt(t);n.colorSpace=gt,n.anisotropy=4,this.wait(t.decode().then(()=>{this.live()&&(n.needsUpdate=!0)})),this.maps.set(e,n)}return this.maps.get(e)}model(e,t){if(!this.group.models?.includes(e))throw Error("Missing model in pack: "+e);let n=Vp(e+(Qt.models[e].gzip?".glb.gz":".glb")),s=new Ji().setResponseType("arraybuffer");return this.wait(s.loadAsync(n).then(r=>{let o=new Uint8Array(r),a=o[0]===31&&o[1]===139?zp(o).buffer:r;return new Jc().parseAsync(a,"")}).then(r=>{this.live()?t(r.scene):Dr(r.scene)}))}async ready(){await Promise.all(this.pending)}dispose(){this.disposed=!0;for(let e of this.maps.values())e.dispose();for(let e of this.images.values())e.complete||e.removeAttribute("src");this.maps.clear(),this.images.clear(),this.pending.length=0}},Hp=Qt.shared.audio,Pu=i=>Qt.chapters[i.assetPack||i.id],Lr=class extends Ni{constructor(e,t,n,s){let r=Pu(e);if(!r)throw Error("Missing chapter pack "+e.id);super(r,n),this.core=t,this.progress=s,this.completed=0,s?.(0,r.models.length)}model(e,t){let n=r=>{t(r),this.progress?.(++this.completed,this.group.models.length)};if(e!=="actors")return super.model(e,n);let s=r=>{let o=r.clone();return o.traverse(a=>{a.isMesh&&(a.geometry=a.geometry.clone())}),o};if(this.core.actors){this.live()&&n(s(this.core.actors));return}return super.model(e,r=>{this.core.actors=s(r),n(r)})}load(e){return this.core.group.images.includes(e.replace(/\.webp$/,""))?this.core.load(e):super.load(e)}texture(e){return this.core.group.images.includes(e)?this.core.texture(e):super.texture(e)}async ready(){await Promise.all([super.ready(),this.core.ready()])}};function Dr(i,...e){let t=new Set;for(let s of e)for(let r of[s?.core,s])if(r)for(let o of r.maps.values())t.add(o);let n=new Set;i.traverse(s=>{s.isInstancedMesh&&n.add(s),s.geometry&&n.add(s.geometry);let r=[s.material,s.customDepthMaterial,s.customDistanceMaterial].flat();for(let o of r)if(!(!o||n.has(o))){n.add(o);for(let a of Object.values(o))a?.isTexture&&!t.has(a)&&n.add(a)}}),i.removeFromParent();for(let s of n)s.dispose();i.clear();for(let s of e)s?.dispose()}function is(i,e,[t,n,s,r]=[0,0,1,1]){let{frames:o,columns:a,cell:c}=Qt.atlases[i],l=Object.keys(o),h=typeof e=="number"?e:l.indexOf(e);if(!Number.isInteger(h)||h<0||h>=l.length)throw Error("Missing frame "+i+"/"+e);let u=l.length/a,f=Qt.padding/c[0],d=Qt.padding/c[1];return[(h%a+f+t*(1-2*f))/a,1-(Math.floor(h/a)+d+(n+r)*(1-2*d))/u,s*(1-2*f)/a,r*(1-2*d)/u]}function jo(i,[e,t,n,s]){let r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,e+n*r.getX(o),t+s*r.getY(o));return i}function R1(i,e,t,n){let s=i,[r,o]=e(0,0);for(let[a,c]of[[e(1,0),t],[e(-1,0),t],[e(0,1),t+n],[e(0,-1),t]]){let l=([u,f])=>c-(u-r)*(a[0]-r)-(f-o)*(a[1]-o),h=[];for(let[u,f]of s.entries()){let d=s[(u+1)%s.length],m=l(f),x=l(d);m>=0&&h.push(f),m*x<0&&h.push(f.map((g,p)=>g+(d[p]-g)*m/(m-x)))}s=h}return s}function Lu(i,e,t){let n=[],s=[];for(let a of[e,t])for(let[c,l]of i)n.push(c,a,l);let r=i.length;for(let a=1;a<r-1;a++)s.push(0,a,a+1,r,r+a+1,r+a);for(let a=0;a<r;a++){let c=(a+1)%r;s.push(a,c,r+c,r+c,r+a,a)}let o=new yt;return o.setAttribute("position",new it(n,3)),o.setIndex(s),o.computeVertexNormals(),o}function Gp(i,e){let t=new ri(i.map(([r,o])=>new Ae(r,-o))),n=new Ai(t),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)/e,s.getY(r)/e);return n.rotateX(-Math.PI/2),n}function C1(i,e){let t={stone:[.84,.34,16774633],asphalt:[.91,.16,16772835],"hill-path":[.83,.27,16772054],lawn:[.96,.24,15335362]},[n,s,r]=t[e],o=new Ht({map:i,color:r,roughness:n,bumpMap:i,bumpScale:s});return o.onBeforeCompile=a=>{let c=Ke.lights_fragment_begin.replace(/directLight\.color \*= (.*getShadow\( directionalShadowMap.*);/,"sun = smoothstep(.04,.52,$1); directLight.color *= sun;");a.fragmentShader=a.fragmentShader.replace("#include <lights_fragment_begin>",`float sun=1.0;
`+c).replace("#include <opaque_fragment>",`
      outgoingLight=mix(outgoingLight*vec3(.48,.56,1.04)+vec3(.026,.03,.082),
                        outgoingLight*vec3(1.13,1.09,1.04),sun);
      #include <opaque_fragment>
    `)},o}function Wp(i,e,t,n,s){let r=new Map;function o(M,y,v,T){if(!r.has(y)){let A=e.texture(y);A&&(A.wrapS=A.wrapT=gn),r.set(y,C1(A,y))}let w=new ze(Gp(M,T),r.get(y));return w.name="paving-"+y,w.position.y=v,w.receiveShadow=!0,i.add(w),w}let{minX:a,minY:c,maxX:l,maxY:h}=t.level.bounds;o([[a-550,c-550],[l+550,c-550],[l+550,h+550],[a-550,h+550]],"stone",0,43);let u=t.level.props.find(M=>M.kind==="park").points,f=qi.triangulateShape(u.map(([M,y])=>new Ae(M,y)),[]).map(M=>M.map(y=>u[y])),d=M=>f.some(y=>Us(y,M)),m=new Ze({side:At,colorWrite:!1,depthWrite:!1}),x=t.level.zones.filter(M=>["covered","indoor"].includes(M.shadeMode)).map(M=>{let y=new ze(Gp(bn(M),1),m);return y.name="covered",y.castShadow=!0,i.add(y),n.push(y),y});function g(M,y){for(let T of x)T.position.set(-.72*M/t.unitHeight,.72,-.72*y/t.unitHeight),T.updateMatrixWorld()}function p(M){let{kind:y,a:v,b:T,width:w,crossings:A}=M;if(y==="park"){o(M.points,"lawn",.012,27);return}let R=Math.hypot(T[0]-v[0],T[1]-v[1]),S=Math.atan2(T[0]-v[0],T[1]-v[1]),b=Math.sin(S),I=Math.cos(S),C=(B,ee)=>[v[0]+I*B+b*ee,v[1]-b*B+I*ee],P=w/2;function N(B,ee,W,ie,Z,ue,J,$){let[ge,ye]=C(W,Z);s(B,ee,ge,ie,ye,ue,J,$,S)}if(y==="trail"){let B=R1(u,C,P,R);if(B.length<3)return;o(B,"hill-path",.023,22);let ee=Math.ceil(R/3.95),W=R/ee,ie=Math.max(2,Math.round(w/5.34));for(let Z=0;Z<ee;Z++)for(let ue=0;ue<ie;ue++){if(![ue,ue+1].every($=>[Z,Z+1].every(ge=>d(C($*w/ie-P,ge*W)))))continue;let J=[13155218,12037511,13286809,12104075][(Z*17+ue*7)%4];N("granite",J,((ue+.5)/ie-.5)*w,-.165,(Z+.5)*W,w/ie-.12,.47,W-.14)}return}o([C(-P,0),C(P,0),C(P,R),C(-P,R)],"asphalt",.034,36);let V=w>35?[0,-w*.24,w*.24]:[0];for(let B of A){let ee=B-(Math.abs(b)>.5?v[0]:v[1]);for(let W=0;W<Math.floor(w/3);W++)N("stripe",16774365,(W+.5)*3-P,.051,ee,1.7,.041,15);for(let W of[-1,1])N("stripe",16180935,0,.054,ee+W*10,w-3,.043,.54)}for(let B=6;B<R;B+=12){let ee=Math.abs(b)>.5?v[0]+B:v[1]+B;if(!A.some(W=>Math.abs(W-ee)<15)){for(let W of V)N("stripe",16774108,W,.058,B,.43,.034,6);for(let W of[-1,1]){let ie=W*(P-1.1);w>35&&[-6,-4,-2,0,2,4,6].every(Z=>!t.walkable(C(ie,B+Z))&&!t.walkable(C(ie+W*.72,B+Z)))&&N("rail",16777215,ie,0,B,1,1,1);for(let Z of[-4,0,4])N("curb",13876639,W*(P+.48),.038,B+Z,1.11,.32,3.94)}}}for(let B of[-1,1])for(let ee of[1,1.62])N("stripe",16757302,B*(P-ee),.054,R/2,.29,.022,R)}return{ground:p,project:g}}function Xp(i,{add:e,display:t,ground:n,dressing:s={},contact:r}){for(let o of i){let a=o.kind==="card"&&s[o.asset+"@"+o.x+","+o.y],{x:c,y:l,w:h,h:u,angle:f=0,kind:d,mount:m=0}=a?{...o,...a}:o;if(d==="park"||d==="trail"||d==="road"){n(o);continue}if(!m&&["card","bench","table","pottery"].includes(d)&&r(c,l,h||15,f),d==="card"&&t(o.asset,c,m+u*.5,l,h,u,1,f),d==="lanterns"){let g=Math.cos(f),p=Math.sin(f);for(let M of[-1,1])e("lanternPole",16777215,c+M*18*p,0,l+M*18*g,1,1,1);e("lineCord",16777215,c,0,l,1,1,1,f);for(let M=-3;M<=3;M++){let y=M*5;t("lantern",c+y*p,20.64+.009*y*y,l+y*g,4.26,5.8,4.26)}}let x={pottery:"potteryRack",table:"cafeTable",bench:"parkBench"}[d];x&&e(x,16777215,c,0,l,1,1,1,f)}}function qp(i,{material:e,models:t}){let{x:n,y:s,w:r,d:o,height:a,landmarkId:c,side:l}=i,h=(i.angle||0)+l*Math.PI/2,u=l%2?o:r,f=l%2?r:o,d=new xt;d.name=c,d.position.set(n+Math.sin(h)*f/2,0,s+Math.cos(h)*f/2),d.rotation.y=h;for(let x of[c+"Clay",c+"ClayGlaze"]){let g=t.get(x);if(!g)throw Error("Missing landmark mesh "+x);let{roughness:p,metalness:M}=g.material,y=new ze(g.geometry,e({vertexColors:!0,roughness:p,metalness:M}));y.name=x,y.receiveShadow=!0,d.add(y)}let m=Qt.landmarks[c];return d.userData={height:m.height??a,width:m.width??u+(m.overhang??0)},d}var I1=[[16021831,16419160,15693127,15164218,16290397,14837059],[5284235,5807747,4889473,4097646,7712658,4623732],[15035727,14969425,14048836,12669760,15760728,14247500],[13993013,15639367,13863223,13669447,15905361,15243581]];function Yp(i,e){let t=new yt,n=[[-.5,0,-.5],[-.5,1,0],[-.5,0,.5],[.5,0,-.5],[.5,1,0],[.5,0,.5]],s=[0,2,1,3,4,5,0,1,4,0,4,3,1,2,5,1,5,4];return t.setAttribute("position",new it(s.flatMap(r=>n[r]),3)),t.computeVertexNormals(),(r,o,a,c,l,h,u=0)=>{let f=Math.cos(u),d=Math.sin(u),m=I1[h],x=(I,C,P,N,V,B,ee,W,ie=0,Z=0)=>i(I,C,r+f*P+d*V,o+N,a-d*P+f*V,B,ee,W,u+ie,Z),g=l>48?2:1,p=(l+2.5)/(2*g),M=Math.min(c*.215,p*.42),y=Math.atan2(M,p),v=Math.hypot(M,p),T=Math.max(4,Math.round((c-1)/2.94)),w=(c-1)/T,A=Math.max(2,Math.round(v/2.88)),R=v/A,S=Math.max(3,Math.round(c/3.7)),b=c/S;for(let I=0;I<g;I++){let C=p*(1+I*2-g);x(t,13998189,0,0,C,c-.25,M,2*p);for(let P of[-1,1]){let N=P===1?0:Math.PI;x(e,8077872,0,.12,C+P*(p-.2),c,.76,.95);for(let V of[-1,1])x(e,16768943,V*(c-.55)/2,M*.5+.41,C+P*p*.5,.64,1.35,v+.36,N,y);for(let V=0;V<A;V++)for(let B=0;B<T;B++){let ee=Math.sin(r*33+a*13+I*49+B*347+V*139+P)*948.53,W=(V+.5)/A,ie=ee-Math.floor(ee)-.5,Z=m[Math.floor((ie+.5)*m.length)];x("pantile",Z,(B+.5-T/2)*w,M*(1-W)+.27+.07*ie,C+P*(W*p+.14*ie),w,w*(1+.13*ie),R,N,y)}}x(e,m[3],0,M+.45,C,c+.36,1.43,2.08);for(let P=0;P<S;P++)x("ridge",m[(P+I)%3],(P+.5-S/2)*b,M+1.03,C,2.8,2.97,b,Math.PI/2);for(let P of[-1,1])x(e,m[1],P*c/2,M+1.18,C,.65,1.84,2.88)}}}var Fu={};Br(Fu,{decorate:()=>O1,framing:()=>N1,poses:()=>L1,sky:()=>U1,special:()=>D1,textures:()=>F1});var Du="portrait-2",Uu="portrait-3",Zp="ch02-portrait-1",P1="ch02-portrait-2",Nu="ch02-portrait-3",L1={jamae:[Uu,Nu,Du],mariamman:[Du,Zp,Uu],complex:[Zp,P1,Nu],relic:[Uu,Du,Nu]};function D1({cat:i,drink:e}){if(i||e)return i?e?"portrait-pair":"portrait-cat":"portrait-1"}var U1="horizon",N1={jamae:{width:.889,height:.755,shift:.045,foot:.849,inset:.205,scale:.461,wideInset:.19,wideShift:.096},mariamman:{width:.919,height:.802,shift:.06,foot:.866,inset:.201,scale:.454,wideInset:.179,wideShift:.096},complex:{width:.936,height:.87,shift:.012,foot:.747,inset:.213,scale:.499,wideInset:.189},relic:{width:.938,height:.86,shift:.011,foot:.758,inset:.229,scale:.48,wideInset:.198}};function F1(){return["tex-market"]}function O1({id:i,postcard:e,prints:t,inset:n,tall:s}){let{side:r}=e;function o(l,...h){return n(t.texture("tex-garden"),...h,is("garden",l))}let a=i==="jamae"?s?-.135:-.085:r<0?.015:.985;if(o("rain",a,-.023,.75,.525,3),o("bougainvillea",r>0?.97:.03,-.047,.35,.32,4),e.lanterns)for(let l=0;l<2;l++){let h=r>0?.07+.074*l:.93-.074*l,u=n(t.texture("tex-market"),h,.07-l*.067,.112-l*.037,.241-l*.083,5,is("market","lantern"));u.rotation.z=r*(.086+l*.1)}let c=n(t.texture("tex-market"),r===1?.021:1.002,i==="complex"?.911:.966,.215,.3,8,is("market","blossom"));c.rotation.z=r*.21}var ss=16773070,jp=1532761,Ko=14235171,Kp=16759621,Jp=Qt.bays.map(i=>i.paint),$p=Qt.bays.map(i=>i.name);function Os(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new Kn(n);return s.colorSpace=gt,s.anisotropy=4,s}async function B1({root:i,game:e,material:t,art:n}){let s=new Map;for(let r of["stone","lawn","asphalt","hill-path","peranakan","tex-craft"])n.texture(r);if(await Promise.all(["nanyang-roof","straits","street","landmarks"].map(r=>n.model(r,o=>o.traverse(a=>{if(a.isMesh){if(s.has(a.name))throw Error("Duplicate model part "+a.name);s.set(a.name,a)}})))),!!n.live())return Qp(i,e,t,n,s)}function Qp(i,e,t,n=new Lr(e.level,new Ni),s){let r={arcadeFoot:"shop-column",treePot:"tree-pot",streetCart:"street-cart",canopyColumn:"canopy-column"};function o(U){let z=s.get(U);if(!z)throw Error("Missing chapter model "+U);let{geometry:j,material:{roughness:X,metalness:q}}=z;if(j.name=r[U]||U,!a.has(j)){let F={pantile:.66,ridge:.66,copperUrns:.42,streetCart:.58,silkLamp:.77};a.set(j,t({vertexColors:!0,roughness:F[U]??X,metalness:q}))}return j}let a=new Map,c=e.level.shopSoffit;function l(U,z,j,X=new vt){let q=is(U,z,j);jo(X,q);let F={canvas:.95,teak:.55,plaster:.9,mosaic:.62};return a.set(X,t({map:n.texture("tex-"+U),roughness:F[z]??.81})),X}let h=l("craft","canvas",void 0,new Ds(1,1,1,1,.054)),u=l("craft","teak",void 0,new Yt),f=l("craft","plaster",void 0,new Yt),d=l("craft","mosaic",[0,0,1,.125]),m=d.clone();m.name="arcade-tile",a.set(m,a.get(d));let x=new Ds(1,1,1,1,.009);x.name="section-masonry";let g=x.clone(),p=x.clone();g.name="section-infill",p.name="section-loft";let M=t({roughness:.96,map:Os(256,256,U=>{U.fillStyle="#e5a373",U.fillRect(0,0,256,256),U.lineWidth=2.2;for(let z=-256;z<256;z+=14)U.strokeStyle="#ffe3aa5e",U.beginPath(),U.moveTo(z,256),U.lineTo(z+256,0),U.stroke();for(let z=0;z<2600;z++)U.fillStyle=z%3?"#833c261d":"#ffe5bf52",U.fillRect(128+128*Math.sin(z*21.8),128+128*Math.cos(z*2.36),1+z%5,1.6);for(let z=0;z<14;z++)U.strokeStyle="rgba(99,43,29,"+.24/(z+1)+")",U.strokeRect(z,z,256-z*2,256-z*2)})});a.set(g,M),a.set(p,M);let y=new Ds(1,1,1,1,.005);y.name="shop-body";let v=new Ds(1,1,1,1,.085),T=new Yt;a.set(T,t({roughness:.87,map:Os(144,96,U=>{let z=U.createLinearGradient(0,0,0,96);z.addColorStop(0,"#986d56"),z.addColorStop(.22,"#fffcf6"),z.addColorStop(.74,"#fffaf0"),z.addColorStop(1,"#e2cab4"),U.fillStyle=z,U.fillRect(0,0,144,96);for(let j=0;j<780;j++)U.fillStyle=j%6?"#8d62301c":"#6b4a3437",U.fillRect(72+72*Math.sin(j*23.25),48+48*Math.cos(j*7.3),1+j%3,1.21)})}));let w=new Map,A=new Map,R=w,S=e.level.buildings.filter(U=>!U.footprint),b=new cn(new Yt,new Ze({side:At}),S.length);b.castShadow=b.receiveShadow=!0,i.add(b);let I=new Tt;function C(U,z,j,X,q,F,Y=0,G=0){return I.position.set(U,z,j),I.rotation.set(G,Y,0,"YXZ"),I.scale.set(X,q,F),I.updateMatrix(),I.matrix}function P(U,z,...j){R.has(U)||R.set(U,[]),R.get(U).push([C(...j).clone(),new Ne(z)])}let N=(...U)=>P(v,...U);function V({x:U,y:z,w:j,d:X,angle:q=0},F=!1){let Y=j-1.56,G=X-1.56;if(Math.min(Y,G)<3)return;P(x,11628110,U,2.6,z,Y,4.28,G,q),P(x,16767902,U,4.91,z,Y,.59,G,q),P(x,9784629,U,5.18,z,Y-2.36,.18,G-2.36,q);let fe=Math.max(1,Math.round(Y/28)),L=Math.max(1,Math.round(G/32)),se=Math.cos(q),ae=Math.sin(q),oe=(Y-2.55)/fe,ce=(G-2.55)/L;for(let he=0;he<fe;he++)for(let xe=0;xe<L;xe++){let Me=(he+.5-fe*.5)*oe,Be=(xe+.5-L*.5)*ce,Ue=U+se*Me+ae*Be,je=z-ae*Me+se*Be;P(g,16774367,Ue,5.25,je,oe-.51,.27,ce-.51,q),F&&P(p,16772043,Ue,c-.29,je,oe-.44,.42,ce-.44,q)}}let{display:B,treeCrown:ee,cup:W}=fp({add:P}),ie=new vt,Z=[b],{ground:ue,project:J}=Wp(i,n,e,Z,P),$=up(i,e,Os);b.projectShade=(U,z)=>{J(U,z),$(U,z)},b.name="buildings";for(let{footprint:U,baseHeight:z=0,height:j}of e.level.buildings){if(!U)continue;let X=Lu(U,z,j),q=new ze(X,t({color:12878421,side:At}));q.castShadow=q.receiveShadow=!0,Z.push(q),i.add(q)}let ge=new vt;a.set(ge,new Ze({transparent:!0,depthWrite:!1,map:Os(8,128,U=>{let z=U.createLinearGradient(0,0,0,128);z.addColorStop(0,"#482034ab"),z.addColorStop(.32,"#532b402e"),z.addColorStop(1,"#48203400"),U.fillStyle=z,U.fillRect(0,0,8,128)})}));let ye=Os(128,128,U=>{let z=U.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"#382234bd"),z.addColorStop(.28,"#45263980"),z.addColorStop(.6,"#492b3930"),z.addColorStop(1,"#492b3900"),U.fillStyle=z,U.fillRect(0,0,128,128)}),Q=new Ze({map:ye,transparent:!0,depthWrite:!1}),de=[],_e=Yp(P,v);function be(U,z,j,X,q,F,Y=0,G=0){let fe=Os(768,128,se=>{se.fillStyle="#182f35",se.fillRect(0,0,768,128),se.strokeStyle="#ffbd59",se.lineWidth=6,se.strokeRect(4,4,760,120),se.font="bold 90px serif",se.textAlign="center",se.fillStyle="#ffe89d",se.fillText(U,384,95,730)}),L=new ze(ie.clone(),t({map:fe}));P("tablet",16777215,z,j,X,q,F,1,Y,G),L.rotation.set(G,Y,0,"YXZ"),L.position.set(0,0,.43).applyEuler(L.rotation).add(new k(z,j,X)),L.scale.set(.94*q,.79*F,1),i.add(L)}for(let U of["trunk","crown","awning"]){let z=e.covers.filter(F=>F.kind===U),j=U==="awning"?ie:new vs(e.profiles[U].map(([F,Y])=>new Ae(F,Y)),10),X=new cn(j,a.get(j)||t({side:At}),z.length);X.material.side=At,X.material.colorWrite=X.material.depthWrite=!1;let q=[];z.forEach(({x:F,y:Y,r:G,h:fe,w:L,d:se,height:ae,tone:oe,angle:ce=0},he)=>{let xe=U==="awning"?C(F,ae,Y,L,se,1,ce,-Math.PI/2):C(F,ae,Y,G,fe,G);if(X.setMatrixAt(he,xe),U==="crown"&&(q.push({x:F,y:Y,r:G,h:fe,height:ae,tone:oe}),oe===4)){let Me=G/.7,Be=Y>315&&Math.cos(9*F+7*Y)>.25;for(let Ue of q)ee(Ue,Be);q.length=0,P("treeBark",16777215,F,0,Y,Me,1,Me,Math.PI/2-F)}if(U==="trunk"){de.push(C(F,.145,Y,11,10,1,0,-Math.PI/2).clone());let Me=(F+Y)%3===0;P("treePot",Me?8892055:16765095,F,1.15,Y,4.4,2.3,4.4),P("roots",16777215,F,2.3,Y,4.4,4.4,4.4)}}),X.castShadow=X.receiveShadow=!0,X.name=U,i.add(X),Z.push(X)}let we=e.level.movers.map(({height:U,radius:z,asset:j,id:X})=>{let q=new ze(new vn(z,24),t({side:At,colorWrite:!1,depthWrite:!1}));q.rotation.x=-Math.PI/2,q.castShadow=!0;let F=new xt;q.position.y=U;let Y=o(j==="peacock"?"parasolTeal":"parasolRed"),G=new ze(Y,a.get(Y));return G.name=j,G.receiveShadow=!0,G.scale.set(z,1,z),F.add(q,G),i.add(F),q.name=X,Z.push(q),{walker:F,silk:G}});b.updateMovers=(U,z=-200,j=-200)=>we.forEach(({walker:X,silk:q},F)=>{let Y=e.level.movers[F],{x:G,y:fe,yaw:L,distance:se,gait:ae}=e.evaluateMover(Y,U),oe=ae*Math.sin(se*.62);X.position.set(G,0,fe),q.position.y=Tp(G-z,fe-j,oe,Y.radius),q.rotation.y=L+Sp+.036*oe,X.updateMatrixWorld()}),b.updateMovers(0),b.skirt=a.get(ge),b.casters=Z;function Ee(U,z,j,X){let q=Math.sin(X),F=Math.cos(X);P(ge,16777215,U+q*6,.087,z+F*6,j,12,1,X,-Math.PI/2);for(let fe of[4.3,6.3])N(10780520,U+q*fe,.018,z+F*fe,j,.028,.23,X);let Y=Math.ceil(j/14);for(let fe=0;fe<Y;fe++){let L=(fe+.5)*j/Y-j/2;P(d,16774624,U+F*L+q*5.3,.04,z-q*L+F*5.3,j/Y,1.8,1,X,-Math.PI/2)}let G=j/Math.ceil(j/4.3);for(let fe=0;fe<Math.ceil(j/4.3);fe++){let L=(fe+.5)*G-j/2;P("curb",[16177583,15388073,15319962,16770750][fe%4],U+F*L+q*6.93,.085,z-q*L+F*6.93,G-.057,.34,1.42,X),fe%11===3&&P("drain",16777215,U+F*L+q*9.13,.015,z-q*L+F*9.13,.94,1,.95,X),fe%6===2&&P("leaves",16777215,U+F*L+q*8.18,.1,z-q*L+F*8.18,.96,.83,.95,X)}}function Ge(U,z,j,X,q,F,Y,G=Jp[F]){let fe=new Ne(Qt.bays[F].shutter).lerp(new Ne(16770478),.148+.048*Math.sin(3*Y)),L=X>49?2:1,se=(X-c-1)/L,ae=j<25?2:3;P(T,G,...U(z,(X+c)/2,.15),j,X-c,.38,q),P(v,ss,...U(z-.5*j,(X+c)/2,.62),1.32,X-c,1.55,q),P(v,ss,...U(z,X-.66,.83),j,1.32,2,q),P(v,13009241,...U(z,X-1.48,.75),j,.46,1.57,q);for(let oe=0;oe<2;oe++)P("frieze",16777215,...U(z+(oe-.5)*j/2,c+.5,.83),j*.5,1,1,q);for(let oe=0;oe<L;oe++){let ce=c+1+oe*se,he=j*.727/ae,xe=se*.55,Me=ce+se*.42,Be=Me+xe*.5,Ue=Me-xe*.5;for(let je=0;je<ae;je++){let $e=z+(je-(ae-1)/2)*j*.88/ae,en=(Y+je+oe)%4!==0;P("recess",16777215,...U($e,Me,.39),he,xe,1,q),P("fanlight",16777215,...U($e,Be,.79),he,Math.min(se*.16,he*.44),1,q);for(let Qe of[-1,1]){let qe=Qe*(en?.88+.36*Math.cos(je+Qe+Y):.056),St=$e+Qe*he*.465,rt=Qe*he*.228;P("shutter",fe,...U(St-rt*Math.cos(qe),Me,1.41+rt*Math.sin(qe)),he*.452,xe-.31,1,q+qe)}(Y+je+oe)%6===0&&B(je?"jasmine":"bougainvillea",...U($e,Ue+.5,2.81),Math.min(j*.39,9),3.92,1,q)}}}function O({x:U,y:z,span:j,bays:X,angle:q,side:F},Y,G,fe,L,se){Ee(U+Math.cos(q)*j/2,z-Math.sin(q)*j/2,j,q);let ae=Math.cos(q),oe=Math.sin(q),ce=(he,xe,Me)=>[U+he*ae+Me*oe,xe,z-he*oe+Me*ae];for(let he=0;he<X.length;he++){let{u:xe,w:Me,depth:Be}=X[he],Ue=(G*3+he+(F?2:0))%Qt.bays.length,je=fe==="warehouse"?[14732715,14213594,12176591][he%3]:Jp[Ue],$e=L?-Kc:0;if(L)for(let Qe=0;Qe<3;Qe++)P(m,16772555,...ce(xe,.11+F*.002,$e*(Qe+.5)/3),Me,Kc/3,1,q,-Math.PI/2);if(Ge(ce,xe,Me,Y,q,Ue,G+5*he,je),Ue%3===1&&B("bougainvillea",...ce(xe-Me*.28,c+2,2.8),Me*.49,6,1,q),(Ue===0||Ue===5||fe==="ornate"&&he%2)&&(P(v,ss,...ce(xe,Y+.62,.74),Me*.87,1.72,1.3,q),P("frieze",16777215,...ce(xe,Y+1.52,.85),Me*.52,1.01,1,q)),Be){let Qe=Math.max(5,Math.round(Me/5)*2+1);for(let qe=0;qe<Qe;qe++){let St=xe+((qe+.5)/Qe-.5)*Me,rt=qe%2?ss:Qt.bays[Ue].awning;P("awning",rt,...ce(St,c,Be/2),Me/Qe+.015,1,Be,q)}}else se&&he===0?(be($p[Ue],...ce(xe,c-2.5,1.55),Me*.76,5,q),B("bougainvillea",...ce(xe-Me*.88/3,c+3.2,2.81),9,3.92,1,q)):be($p[Ue],...ce(xe,c-2,1.55),Me*.71,3.45,q);let en=xe-Me*.39;P(v,7358256,...ce(en,c-2.4,L?-1.6:1.8),.18,5,.18,q),B("lantern",...ce(en,c-4.6,L?-1.6:1.8),4.2,6.3,1,q)}}b.material.colorWrite=b.material.depthWrite=!1,b.places=new Map,S.forEach((U,z)=>{let{x:j,y:X,w:q,d:F,height:Y,angle:G=0,baseHeight:fe=0,paint:L=0}=U,se=U.style==="shophouse"?c+.795*(Y-20):Y,ae=Math.cos(G),oe=Math.sin(G),ce=(qe,St)=>[j+ae*qe+oe*St,X-oe*qe+ae*St],he=qe=>G+qe*Math.PI/2,xe=qe=>{let St=(qe%2?q:F)*.5,rt=he(qe);return[j+St*Math.sin(rt),X+St*Math.cos(rt),qe%2?F:q,rt]};if(b.setMatrixAt(z,C(j,(Y+fe)/2,X,q,Y-fe,F,G)),U.style==="hall"){V(U);return}if(U.landmarkId){fe||V(U);for(let St of[0,1,2,3])Ee(...xe(St));let qe=qp(U,{material:t,models:s});i.add(qe),b.places.set(U.id,qe);return}let Me=!fe&&U.style==="shophouse"?vp(U):null,Be=Me?c:fe,Ue=F>q*1.4,je=Ue?F:q,$e=Ue?q:F,en=Math.max(1,Math.round(je/28)),Qe=je/en;if(Me||(P(f,16776438,j,(se+Be)/2,X,q,se-Be,F,G),N(12405802,j,se+.09,X,q,.2,F,G)),Me){let qe=Me.body;P(y,11762520,qe.x,.27,qe.y,qe.w,.54,qe.d,G);let St=Ue?G+Math.PI/2:G,rt=Math.cos(St),wt=Math.sin(St),Pt=(qe.x-j)*rt-(qe.y-X)*wt,rn=(Ue?qe.d:qe.w)/2,Dt=Ue?qe.w:qe.d;for(let lt=0;lt<en;lt++){let Ut=Math.max(Pt-rn,lt*Qe-je/2),tn=Math.min(Pt+rn,(lt+1)*Qe-je/2);if(tn<=Ut)continue;let hn=tn-Ut,Wt=(tn+Ut)*.5-Pt,ni=qe.x+rt*Wt,Hn=qe.y-wt*Wt;V({x:ni,y:Hn,w:hn,d:Dt,angle:St},!0),P(u,7422768,ni,c/2-.1,Hn,hn-1.33,c-.42,Dt-1.33,St);for(let E=0;E<4;E++){let re=St+E*Math.PI/2,pe=Math.cos(re),me=Math.sin(re),le=E%2?Dt:hn,Se=(E%2?hn:Dt)*.5-.61,Re=E%2?Math.max(1,Math.round(le/26)):1;for(let Ie=0;Ie<Re;Ie++){let De=le*((Ie+.5)/Re-.5);P("joinery",16776432,ni+me*Se+pe*De,c/2+.06,Hn+pe*Se-me*De,le/Re,c-.15,1,re)}}}for(let lt of Me.columns)P("arcadeFoot",16777215,lt.x,1.15,lt.y,lt.w,2.3,lt.d,lt.angle),P("arcadePost",16777215,lt.x,2.3,lt.y,1,(c-2.3)/14.7,1,lt.angle),de.push(C(lt.x,.14,lt.y,5,5,1,0,-Math.PI/2).clone())}for(let qe of[0,1,2,3]){let St=e.rows.get(U.id).find(rt=>rt.side===qe);if(St&&!fe)O(St,se,L,U.gallery,U.arcades?.includes(qe)??!0,U.id==="herbs"&&qe===0);else{let[rt,wt,Pt,rn]=xe(qe);if(Me){let Dt=Math.sin(rn),lt=Math.cos(rn),Ut=(Wt,ni,Hn)=>[rt+lt*Wt+Dt*Hn,ni,wt-Dt*Wt+lt*Hn],tn=Math.max(1,Math.round(Pt/25)),hn=Pt/tn;for(let Wt=0;Wt<tn;Wt++)Ge(Ut,(Wt+.5)*hn-Pt/2,hn,se,rn,(L+Wt)%Qt.bays.length,L+3*Wt)}}}for(let qe=0;qe<en;qe++){let St=(qe+.5)*Qe-je/2,[rt,wt]=Ue?ce(0,-St):ce(St,0),Pt=Ue?G+Math.PI/2:G,rn=(L+qe)%5===2?1:(L*3+qe)%8===3?3:qe%2?2:0;if(Me){P(f,16776438,rt,(se+Be)/2,wt,Qe,se-Be,$e,Pt);for(let Dt of[-1,1]){let lt=Dt*(Qe*.5-.18),Ut=rt+lt*Math.cos(Pt),tn=wt-lt*Math.sin(Pt);N(11759952,Ut,Be+.46,tn,.46,.94,$e,Pt),N(ss,Ut,Be+1.14,tn,.49,.47,$e,Pt),N(16770739,Ut,se-.49,tn,.5,.67,$e,Pt)}N(12405802,rt,se+.09,wt,Qe,.2,$e,Pt)}if(U.id==="jewels"){_e(rt,se+.21,wt+$e/4,Qe,$e/2,rn,Pt);let Dt=se+.6,lt=wt-$e/2;P(f,16045208,rt,se+.39,wt-$e/4,Qe,.42,$e/2),N(ss,rt,Dt+1,lt+.5,Qe,2,1);for(let Ut of[-1,1])N(ss,rt+Ut*(Qe/2-.5),Dt+1,wt-$e/4-.5,1,2,$e/2-3);for(let Ut=0;Ut<5;Ut++)P(d,15131837,rt,Dt+.02,lt+7+Ut*2.5,20,2.5,1,0,-Math.PI/2);P("parkBench",16777215,rt-2,Dt,lt+21,.9,.9,.9,Math.PI),B("pots",rt-12,Dt+5,lt+6,11,10,5,-.3),B("pots",rt+13,Dt+4,lt+15,9,8,4,.6),B("cat",rt-4,Dt+1.84,lt+4,5,4,3,2.8);for(let[Ut,tn,hn,Wt]of[[-12,6,13,7],[13,15,11,6],[-4,4,6,4],[-2,21,17,6]])de.push(C(rt+Ut,Dt+.05,lt+tn,hn,Wt,1,0,-Math.PI/2).clone())}else _e(rt,se+.21,wt,Qe,$e,rn,Pt)}});for(let U of e.covers.filter(z=>z.kind==="pavilion")){let{points:z,baseHeight:j,height:X}=U,q=new ze(Lu(z,j,X),new Ze({colorWrite:!1,depthWrite:!1,side:At}));q.name="pavilion",q.castShadow=!0,Z.push(q),i.add(q);let F=oe=>oe.reduce((ce,he)=>ce+he[0]/oe.length,0),Y=F(z),G=F(z.map(([oe,ce])=>[ce,oe])),fe=Math.atan2(z[0][1]-z[1][1],z[1][0]-z[0][0]),L=Math.hypot(z[0][1]-z[1][1],z[1][0]-z[0][0]),se=Math.hypot(z[0][1]-z.at(-1)[1],z.at(-1)[0]-z[0][0]);P("stageDeck",16777215,Y,0,G,L-7,1,se-7,fe);for(let[oe,ce]of z){let he=Y+(oe-Y)*.65,xe=G+(ce-G)*.65;P("colonnade",13649964,he,0,xe,1.4,X,1.4),B("lantern",he,X-6,xe+2.5,4.8,6,1,fe)}N(Ko,Y,j+.5,G,L-2,1,se-2,fe),N(jp,Y,j+1.25,G,L,.6,se,fe),P("pavilion",16777215,Y,j+1.49,G,L,1,se,fe);let ae=(oe,ce)=>[Y+oe*Math.cos(fe)+ce*Math.sin(fe),G+ce*Math.cos(fe)-oe*Math.sin(fe)];for(let oe of[-1,1]){let[ce,he]=ae(0,se*oe*.5);N(Kp,ce,j+1.1,he,L,.42,.48,fe);for(let Be of[-1,1]){for(let Ue of[3.8,6]){let[je,$e]=ae(Be*L*.232,oe*se*.341);N(Ko,je,Ue,$e,7.4,.54,.68,fe)}for(let Ue=-2;Ue<=2;Ue++){let[je,$e]=ae(Be*L*.232+Ue*1.52,oe*se*.341);N(Ue?Ko:Kp,je,4.8,$e,.48,2.45,.46,fe)}}let[xe,Me]=ae(0,oe*se*.371);P(u,16768192,xe,.69,Me,8,1.38,2.9,fe)}}for(let[U,z]of e.covers.filter(j=>j.roof).entries()){let{x:j,y:X,w:q,d:F,height:Y,roof:G,spot:fe,angle:L=0}=z,se=e.level.start;!L&&Math.abs(se.x-j)<q/2&&Math.abs(se.y-X)<F/2&&(b.canopy={x:j,y:X,w:q,d:F,meshes:[]},R=A);let ae=Math.ceil(q/22);for(let oe=0;oe<ae;oe++){let ce=q*((oe+.5)/ae-.5),he=j+ce*Math.cos(L),xe=X-ce*Math.sin(L);if(G==="canvas"){let Me=e.level.spots.find(Be=>Be.id===fe);if(Me){let Be=F*.5-1;be(Me.name,he+Be*Math.sin(L),Y+1.45,xe+Be*Math.cos(L),q/ae*.82,3.82,L,-.61)}for(let Be=-4;Be<=4;Be++){let Ue=Be*q/(9*ae),je=he+Ue*Math.cos(L),$e=xe-Ue*Math.sin(L),en=Be%2?ss:2724476;P("awning",en,je,Y,$e,q/(9*ae)+.02,1,F,L)}}else N(jp,he,Y+.24,xe,q/ae,.5,F,L),_e(he,Y+.5,xe,q/ae,F,oe%2?0:2,L)}R=w;for(let oe of _p(z,U))P("canopyColumn",16777215,oe.x,Y/2,oe.y,oe.w,Y,oe.d,oe.angle)}let Oe=new vt,Pe=n.texture("peranakan");a.set(Oe,t({map:Pe,bumpMap:Pe,bumpScale:.13,roughness:.54,emissive:1714473}));let Te=new vt,Ce=Os(64,64,U=>{let z=U.createRadialGradient(32,32,0,32,32,32);z.addColorStop(0,"#fff2b4de"),z.addColorStop(.4,"#ffad5244"),z.addColorStop(1,"#ff941400"),U.fillStyle=z,U.fillRect(0,0,64,64)});a.set(Te,new Ze({map:Ce,transparent:!0,depthWrite:!1,blending:Po}));for(let{a:U,b:z,width:j,street:X,kind:q,hiddenOnMinimap:F}of e.level.walkables){if(!F||!U||q==="passage")continue;let Y=Math.hypot(z[0]-U[0],z[1]-U[1]),G=(z[0]-U[0])/Y,fe=(z[1]-U[1])/Y,L=Math.atan2(G,fe),se=Math.ceil((Y-8)/j),ae=(Y-8)/se;for(let oe=0;oe<se;oe++){let ce=4+(oe+.5)*ae;P(Oe,16772567,U[0]+ce*G,.046,U[1]+ce*fe,j-1,ae+.01,1,L,-Math.PI/2)}for(let oe of[-1,1]){let ce=oe<0?8:Y-8,he=U[0]+ce*G,xe=U[1]+ce*fe;be(X,he,12.8,xe,j*.84,2.6,oe<0?L+Math.PI:L,-.4),P(Te,16762743,he,.13,xe,j,10,1,L,-Math.PI/2)}}for(let{center:[U,z],size:[j],width:X,street:q}of e.level.indoorCutaways){let F=Math.ceil(j/13);for(let Y=0;Y<F;Y++)P(Oe,16777215,U-j/2+j/F*(Y+.5),.047,z,j/F+.01,X,1,0,-Math.PI/2);for(let Y of[-1,1]){let G=U+Y*j/2;be(q,G+Y*1.2,14.8,z,X*.94,2.9,Y*Math.PI/2,-.37),P(Oe,16777215,G+Y*3,.047,z,6,X,1,0,-Math.PI/2),P("portal",16777215,G,8.5,z,X,1,1,Math.PI/2);for(let L of[-1,1]){let se=z+L*X*.46;P("colonnade",16777215,G,0,se,1.65,8.62,1.65),P("entryFoot",16777215,G,.575,se,1,1,1),P("entryFoot",16768417,G,8.65,se,1,1,1)}let fe=z+Y*(X/2-.42);P("counterPlinth",16777215,U,0,fe+Y*.09,j,1,1);for(let L=0;L<=F;L++){let se=U-j/2+L*j/F;if(P("colonnade",Ko,se,0,fe,1.25,11.3,1.25),L===F)continue;let ae=se+j/F*.5,oe=(L+(Y===1?1:0))%3,ce=Y<0?0:Math.PI,he=["kitchen","fruits","urns"][oe],xe=j/F-1;B(he,ae,5.45,fe+Y*2.04,xe,10.65,1,ce,-.14),P(h,[Ko,16756279,1869159][oe],ae,10.78,fe+Y*1.89,xe,.38,2.47,ce,.18),P("pendant",16777215,ae,9.82,fe-Y*.85,1,1,1),P(Te,16764297,ae,9.8,fe-Y*.89,6,6,1,.5,-.8),P(Te,16760421,ae,.19,fe-Y*2.6,10,5.2,1,0,-Math.PI/2),N(10113064,ae,10.96,fe-Y*.85,2.15,.5,1.98)}}}let Je=e.level.spots.map(U=>{let{x:z,y:j,id:X}=U,q=z+13,F=j-4;P("indoorCounter",16777215,q,6.5,F,12.2,13,3.42,-Math.PI/2),P("copperUrns",16777215,q-.21,6.5,F,12.2,13,5.34,-Math.PI/2),B("planter",q,3.5,F-9.08,7.3,7,1,-Math.PI/2),P(Te,16762745,q-2,.23,F,15,8,1,-Math.PI/2,-Math.PI/2),de.push(C(q,.12,F,7,16,1,0,-Math.PI/2).clone());let{ring:Y,aura:G,progress:fe}=Yc(U),L=new k(q,4.28,j+5.5),{x:se,z:ae}=L;P("teaStand",16777215,se,0,ae,1,1,1),de.push(C(se,.12,ae,8,8,1,0,-Math.PI/2).clone());let oe=new ze(ie,Q);oe.rotation.x=-Math.PI/2,oe.position.copy(L),oe.position.y+=.03,oe.scale.set(4.3,3.8,1);let ce=W(),he=o("teaGlass"),xe=new ze(he,a.get(he));xe.receiveShadow=!0,ce.add(xe),ce.name="drink-"+X,ce.scale.set(4.6,6.8,4.6),i.add(Y,G,ce,oe,fe);let Me=Array.from({length:3},(Be,Ue)=>{let je=new ze(new vt(3,4),new Ze({map:Ce,transparent:!0,depthWrite:!1,opacity:.65}));return je.position.set(z+(Ue-1)*2,12,j-6),i.add(je),je});return{spot:U,ring:Y,aura:G,cup:ce,tray:L,contact:oe,progress:fe,mist:Me}});Object.assign(b,Zc(e,Je));for(let{x:U,y:z,asset:j}of e.level.bonusStops)B(j,U,2.13,z,6.6,4.3,1,.21,-.58),de.push(C(U,.14,z,8,5,1,0,-Math.PI/2).clone());let Fe=Qt.chapters[e.level.assetPack||e.level.id].dressing,ke=(U,z,j,X)=>de.push(C(U,.15,z,j*1.42,j*.72,1,X,-Math.PI/2).clone());Xp(e.level.props,{add:P,ground:ue,display:B,dressing:Fe,contact:ke});for(let{x:U,y:z}of e.level.props.filter(j=>j.kind==="petals"))for(let j=0;j<6;j++){let X=U*451+z*697+j*17,q=6*Math.sin(X),F=4*Math.cos(X*1.23);B("blossom",U+q,.15,z+F,1.7,.22,1.6,X)}let pt=new cn(ie,Q,de.length);de.forEach((U,z)=>pt.setMatrixAt(z,U)),i.add(pt),b.contacts=pt;let tt=new Map,D=[],{minX:_,minY:H}=e.level.bounds,te=new Ye,ne=new Bn,K=new Lt;function ve(U,z,j){let X=a.get(U)||t(),q=new Map;U.computeBoundingBox();for(let G of z){let[fe]=G,L=fe.elements;K.copy(U.boundingBox).applyMatrix4(fe);let se=K.max.x-K.min.x>12||K.max.z-K.min.z>12,ae=Math.floor((L[12]-_)/5)+","+Math.floor((L[14]-H)/5)+","+Math.floor(L[13]/6)+(se?"L":"");tt.has(ae)||tt.set(ae,{bounds:new Lt,bins:[]});let oe=tt.get(ae);oe.bounds.union(K),q.has(oe)||q.set(oe,[]),q.get(oe).push(G)}let F=new cn(U,j?t({vertexColors:X.vertexColors,roughness:X.roughness,metalness:X.metalness}):X,z.length);j&&j.push(F),F.frustumCulled=!1,F.setColorAt(0,new Ne);for(let G of[F.instanceMatrix,F.instanceColor])G.setUsage(Es);F.receiveShadow=!0,i.add(F);let Y={bins:q,dirty:!0,mesh:F};D.push(Y);for(let G of q.keys())G.bins.push(Y)}for(let[U,z]of w)ve(typeof U=="string"?o(U):U,z);for(let[U,z]of A)ve(typeof U=="string"?o(U):U,z,b.canopy.meshes);return b.cull=U=>{ne.setFromProjectionMatrix(te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));for(let z of tt.values()){let j=ne.intersectsBox(z.bounds);if(j!==z.visible){z.visible=j;for(let X of z.bins)X.dirty=!0}}for(let z of D)if(z.dirty){let{mesh:j,bins:X}=z;z.dirty=!1,j.count=0;for(let[q,F]of X)if(q.visible)for(let[Y,G]of F){let fe=j.count++;j.setMatrixAt(fe,Y),j.setColorAt(fe,G)}if(j.visible=j.count>0,!j.visible)continue;for(let q of[j.instanceMatrix,j.instanceColor])q.clearUpdateRanges(),q.addUpdateRange(0,j.count*q.itemSize),q.needsUpdate=!0}},b}var $u={};Br($u,{createSoundscape:()=>rm,crowdOptions:()=>uM,loadScene:()=>fM,postcards:()=>Ju});function k1(i){return i(["Kopi"],215,246.4,.129)}function em(i,e,t){let n=document.createElement("canvas");n.width=256,n.height=256,t(n.getContext("2d"));let s=new Kn(n);return s.colorSpace=gt,s.anisotropy=8,new ze(new vt(i,e),new Ze({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}))}function z1(i){i.fillStyle="#125851",i.beginPath(),i.arc(128,128,122,0,Math.PI*2),i.fill(),i.lineWidth=10,i.strokeStyle="#fff1bc",i.stroke(),i.lineWidth=14,i.strokeStyle="#ff7954",i.lineJoin="round",i.beginPath(),i.moveTo(143,91),i.lineTo(158,48),i.lineTo(191,36),i.stroke(),i.fillStyle="#ffd491",i.strokeStyle="#fff9df",i.lineWidth=9,i.beginPath(),i.moveTo(70,83),i.lineTo(186,83),i.lineTo(166,206),i.lineTo(90,206),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#904220",i.beginPath(),i.moveTo(77,90),i.lineTo(179,90),i.lineTo(170,147),i.lineTo(85,147),i.fill(),i.fillStyle="#cefffe",i.fillRect(94,95,25,27),i.fillRect(136,106,26,26)}function tm(i,e,t){let n=e.covers.find(y=>y.id==="kopi-parasol"),s=e.obstacles.find(y=>y.id==="kopi-base"),r=new xt,o=new Ht({color:5522488});r.name=n.id,r.userData.solid=!0,r.position.set(n.x,0,n.y),i.add(r);let a=s.y-n.y,c=n.height,l=c+5;function h(y,v,T,w=T){let A=new k(...y),R=new k(...v),S=new ze(new Yt(T,A.distanceTo(R),w),o);return S.position.lerpVectors(A,R,.5),S.quaternion.setFromUnitVectors(new k(0,1,0),R.sub(A).normalize()),S.castShadow=S.receiveShadow=!0,r.add(S),S}h([0,0,a],[0,1,a],s.w,s.d).name=s.id,h([0,1,a],[0,l+.3,a],.9),h([0,l,a],[0,l,0],.65),h([0,l-4,a],[0,l,a+5],.5),h([0,l,0],[0,c+2,0],.56);let u=[],f=[];function d(y,v,T,w){u.push(...y,...v,...T);let A=new Ne(w).toArray();f.push(...A,...A,...A)}let m=n.w/2,x=n.d/2,g=[[-m,-x],[-m,x],[m,x],[m,-x]];for(let[y,[v,T]]of g.entries()){let[w,A]=g[(y+1)%4],R=(S,b=1,I=c)=>[(v+(w-v)*S)*b,I,(T+(A-T)*S)*b];for(let[S,b]of[2258792,3246203].entries()){let I=R(S/2),C=R((S+1)/2),P=R(S/2,.9,c+.35),N=R((S+1)/2,.9,c+.35);d([0,c+3.5,0],P,N,b),d(I,C,P,16310955),d(C,N,P,16310955)}d([0,c+4.45,0],R(0,.22,c+3.1),R(1,.22,c+3.1),15183192),h([0,c+2,0],R(0,1,c-.08),.16)}let p=new yt;p.setAttribute("position",new it(u,3)),p.setAttribute("color",new it(f,3)),p.computeVertexNormals();let M=new ze(p,new Ht({vertexColors:!0}));t(M,1),M.castShadow=M.receiveShadow=!0,r.add(M)}function nm(i,e,t,n){let s=k1(t),r=e.level.spots[0],{ring:o,aura:a,progress:c}=Yc(r),l=s.localToWorld(new k(0,5.84,2)),h=n.get("KopiGlass").clone();h.name="drink-"+r.id,h.receiveShadow=h.castShadow=!0;let u=new Ze({map:Ns(),color:4397842,transparent:!0,depthWrite:!1,opacity:.8}),f=new ze(new vt(3.6,3.6),u);f.position.copy(l),f.position.y+=.012,f.rotation.x=-Math.PI/2;let d=new ze(new vt(22,11),u);d.position.copy(s.position),d.position.y=.08,d.rotation.set(-Math.PI/2,s.rotation.y,0,"YXZ");let m=em(13,13,z1);m.name="icon-"+r.id,m.position.copy(o.position),m.position.y=.27;let x=em(2.6,18,y=>{for(let v=0;v<5;v++)y.fillStyle="#135d51",y.beginPath(),y.ellipse(128,24+52*v,101,8,0,0,Math.PI*2),y.fill(),y.fillStyle="#ffdf8b",y.fillRect(117,17+52*v,22,14)}),g=r.x-l.x,p=r.y-l.z;x.position.set(l.x+g*.49,.19,l.z+p*.49),x.rotation.set(-Math.PI/2,Math.atan2(g,p),0,"YXZ"),i.add(o,a,c,h,f,d,m,x);let M=Zc(e,[{spot:r,ring:o,aura:a,cup:h,tray:l,base:2,contact:f,progress:c,groundTap:!0}]);return{drinkTarget:M.drinkTarget,serve(y,v,T,w,A){let R=M.serve(y,v,T,w,A);return m.visible=x.visible=h.visible,m.rotation.set(-Math.PI/2,v,0,"YXZ"),R}}}var im=new Set(["muscat-bussorah","muscat","muscat-edge","garden","gate","palace","palace-wall","istana-court","sultan-side"]),sm=new Set(["textile-approach","arab-arcade","arcade-north","baghdad-alley","tailor-mouth","tailor-exit","bazaar"]),rm=jc({clips:{"tea-sip":"kg-kopi","sticker-collect":"kg-lamp"},ambient:["kg-lane","kg-palm","kg-cloth","kg-coffee","kg-voices"],scene(i,e,t,n,s){let r=im.has(i),o=sm.has(i),a=Math.hypot(t.x-254,t.y-214)<42;return n("kg-lane",r?.38:o?.91:.78),n("kg-palm",r?1:e?.46:.14),(o||t.elapsed<.85)&&s("kg-cloth",o?1.28:1.4,-.46,10),(i==="arab-arcade"||i==="kandahar-west"||i==="bazaar")&&s("kg-voices",.83,.32,1/0),(a||i.startsWith("haji-")||i==="bali-lane")&&s("kg-coffee",a?.95:.74,.5,12),r?9300:o||a?5500:e?7500:2800},surface(i){return sm.has(i)?[.85,.9]:im.has(i)?[1.05,1.03]:[.95,.97]}});var pn={id:"ch02-kampong-glam",order:2,layoutVersion:1,status:"draft",playerRadius:1.6,meta:{title:"甘榜格南",subtitle:"斜街彩巷与午后金顶长影",region:"新加坡 · 甘榜格南",difficulty:2,theme:{accent:"#1a6b73",paper:"#fff6de",ground:"#edd2a6"},unlock:{chapterId:"ch01-chinatown",minStamps:3},illustration:"sultan-mosque",postmark:"KAMPONG GLAM",date:"挑两处逛逛，哈芝巷咖啡馆见",mission:"先挑两处盖章，最迟 {end} 到哈芝巷街尾咖啡馆和朋友碰面。",pause:"约在哈芝巷街尾咖啡馆，最迟 {end} 到。",won:"你把南洋冰咖啡推到我面前，冰块碰着杯壁，叮的一声。",late:"让你久等了。你那杯咖啡里的冰，都快化了吧？",warning:"快去咖啡馆 · {end} 赴约"},start:{x:54,y:240,facing:1.12,label:"武吉士斜角口"},sun:{startRange:[750,840],durationMinutes:180,limit:1260,unitHeight:36,walkCost:.007,exposure:.19,heatCost:48,shadowReach:[46,5,20],latestMinute:1020,pathPreset:"equatorial-sg-pm"},bounds:{minX:-20,maxX:620,minY:-20,maxY:540},districts:[{id:"arab-st",name:"阿拉伯街",english:"Arab St",polygon:[[20,10],[280,10],[310,250],[20,260]]},{id:"haji-lane",name:"哈芝巷",english:"Haji Lane",polygon:[[10,240],[240,230],[250,520],[10,520]]},{id:"bussorah",name:"巴索拉棕榈大道",english:"Bussorah St",polygon:[[260,20],[490,20],[500,360],[260,350]]},{id:"sultan-gate",name:"苏丹门",english:"Sultan Gate",polygon:[[460,200],[610,200],[610,460],[450,460]]},{id:"baghdad",name:"巴格达街",english:"Baghdad St",polygon:[[230,330],[500,340],[500,530],[220,530]]}],orderMode:"pickK",pickCount:2,stops:[{id:"sultan-mosque",name:"苏丹回教堂",english:"Sultan Mosque",x:356,y:78,radius:11,district:"bussorah",stampAsset:"ch02-stamp-1",portraitAsset:"ch02-portrait-1",postcard:{building:"mosque-main",print:1,seal:"M-27 0H27M-15 0V-13H15V0M-12-13Q-19-22 0-30Q19-22 12-13M0-30V-35M-5 0V-5Q0-13 5-5V0M-24 0V-23L-21-29L-18-23V0M18 0V-23L21-29L24-23V0",span:156,center:.58,side:-1,yaw:-.1,aim:.46,note:"太阳一斜，金顶的影子就轻轻盖住了半条街。",tree:"rain",lanterns:!1,props:[]}},{id:"malay-heritage",name:"马来传统文化馆",english:"Malay Heritage Centre",x:548,y:304,radius:11,district:"sultan-gate",stampAsset:"ch02-stamp-2",portraitAsset:"ch02-portrait-2",postcard:{building:"heritage-palace",print:2,seal:"M-26 0H26M-22 0V-17H22V0M-26-17L-18-26H18L26-17M-9-17L0-31L9-17M-18 0V-8Q-13-16-8-8V0M-5 0V-8Q0-16 5-8V0M8 0V-8Q13-16 18-8V0",span:150,center:.56,side:-1,yaw:.08,aim:.48,note:"晒了这一路，古树底下连风都是甜的。",tree:"rain",lanterns:!1,props:[]}},{id:"arab-textiles",name:"阿拉伯街织物老店",english:"Arab Street Textiles",x:118,y:62,radius:10,district:"arab-st",stampAsset:"ch02-stamp-3",portraitAsset:"ch02-portrait-3",postcard:{building:"textile-house",print:3,seal:"M-25-30H25M-19-30V-4H19V-30M-14-25H14V-9H-14ZM-8-17L0-23L8-17L0-11ZM-15-4V0M-5-4V0M5-4V0M15-4V0",span:132,center:.6,side:-1,yaw:-.08,aim:.5,note:"掀开彩色挂毯的一角，满街都是丁香和檀木香。",tree:"flame",lanterns:!1,props:[]}},{id:"baghdad-bazaar",name:"巴格达老集市",english:"Baghdad Bazaar",x:362,y:476,radius:10,district:"baghdad",stampAsset:"ch02-stamp-4",portraitAsset:"ch02-portrait-2",postcard:{building:"bazaar-hall",print:4,seal:"M0-35V-29M-9-27H9L15-18L9-6H-9L-15-18ZM-15-18H15M-4-27L-7-18L-4-6M4-27L7-18L4-6M-6-3H6M0-3V1",span:138,center:.58,side:1,yaw:.1,aim:.49,note:"铜灯在阴影里一排排亮起来，像提前进了黄昏。",tree:"flame",lanterns:!1,props:[]}}],finaleStop:{id:"haji-cafe",name:"哈芝巷街尾咖啡馆",english:"Haji Lane Café",x:124,y:466,radius:11,district:"haji-lane",stampAsset:"ch02-stamp-5",portraitAsset:"ch02-portrait-3",postcard:{building:"haji-cafe-blk",print:5,seal:"M-24 0H24M-17-17H15Q15-2 1-2H-3Q-17-2-17-17ZM15-15Q29-17 17-7H12M-8-21Q-14-25-8-31M0-21Q-6-26 0-33M8-21Q2-25 8-31",span:116,center:.52,side:1,yaw:.12,aim:.5,note:"一束金光，斜斜落在蓝门上。",tree:"flame",lanterns:!1,props:[]}},bonusStops:[{id:"mosaic-lamp",name:"马赛克琉璃灯",x:438,y:36,radius:10,district:"bussorah",asset:"mosaic-lamp",sound:"sticker-collect"}],walkables:[{id:"north-bridge",kind:"corridor",street:"桥北路",english:"North Bridge Rd",a:[48,92],b:[118,62],width:26},{id:"arab-st-0",kind:"corridor",street:"阿拉伯街",english:"Arab St",a:[54,240],b:[118,62],width:24},{id:"arab-st-1",kind:"corridor",street:"阿拉伯街",english:"Arab St",a:[118,62],b:[256,178],width:24},{id:"bali-lane",kind:"corridor",street:"巴厘巷",english:"Bali Lane",a:[54,240],b:[108,356],width:12},{id:"haji-lane",kind:"corridor",street:"哈芝巷",english:"Haji Lane",a:[108,356],b:[124,466],width:12},{id:"kandahar-st",kind:"corridor",street:"坎大哈街",english:"Kandahar St",a:[396,64],b:[438,36],width:18},{id:"baghdad-st",barrier:!0,kind:"corridor",street:"巴格达街",english:"Baghdad St",a:[246,256],b:[362,476],width:22},{id:"beach-rd",barrier:!0,kind:"corridor",street:"美芝路",english:"Beach Rd",a:[124,466],b:[362,476],width:28},{id:"muscat-bussorah",barrier:!0,kind:"polygon",street:"巴索拉棕榈大道",english:"Bussorah St",points:[[322,78],[392,78],[504,286],[438,316]]},{id:"arab-baghdad-tri",barrier:!0,kind:"polygon",street:"阿拉伯三角广场",english:"Arab Sq",points:[[204,178],[292,172],[268,266]]},{id:"istana-court",kind:"polygon",street:"苏丹门庭院",english:"Sultan Gate Courtyard",points:[[478,266],[584,254],[592,366],[492,376]]},...[["arab-west","阿拉伯街",[54,240],[254,214],24],["textile-approach","织物街",[54,240],[192,128],20],["bridge-link","桥北路",[48,92],[83,159],24],["arcade-east","穆斯喀特街",[284,126],[314,134],20],["cat-fork","坎大哈街",[356,78],[396,64],18],["muscat","穆斯喀特街",[254,214],[348,171],26],["kandahar-west","坎大哈街",[118,62],[246,86],18],["kandahar-fork","坎大哈街",[246,86],[356,78],18],["tri-south","巴格达街",[254,214],[246,256],22],["tailor-mouth","三角广场",[246,256],[204,268],18],["tailor-exit","巴格达街",[252,412],[320,396],16],["haji-east","哈芝巷东口",[124,466],[226,334],20],["haji-link","哈芝巷东口",[226,334],[284,328],20],["gate","苏丹门",[426,374],[362,476],20],["palace","苏丹门",[462,283],[548,304],52],["cross","巴格达街",[254,214],[462,283],24],["beach-west","美芝路",[124,466],[252,412],20],["bazaar","老集市西口",[252,412],[362,476],17],["east","巴格达南街",[426,374],[226,334],20],["muscat-edge","穆斯喀特街",[348,171],[356,78],24],["arcade-north","织物街北口",[314,134],[356,78],18],["garden","苏丹门花园",[362,476],[512,427],22],["palace-wall","宫墙外街",[512,427],[516,356],22]].map(([i,e,t,n,s])=>({id:i,street:e,a:t,b:n,width:s,kind:"corridor",barrier:["kandahar-west","garden","muscat","cross","gate"].includes(i)})),{id:"arab-arcade",kind:"passage",street:"织物穿堂",english:"Textile Arcade",a:[192,128],b:[284,126],width:15,hiddenOnMinimap:!0},{id:"baghdad-alley",kind:"corridor",street:"裁缝后巷",english:"Tailor Alley",a:[204,268],b:[252,412],width:12,hiddenOnMinimap:!0},{id:"sultan-side",kind:"corridor",street:"苏丹门侧廊",english:"Sultan Gate Side Passage",a:[426,374],b:[516,356],width:13,hiddenOnMinimap:!0}],obstacles:[{id:"bussorah-booth-1",kind:"polygon",points:[[390,178],[414,186],[406,212],[382,204]]},{id:"istana-fountain",kind:"polygon",points:[[514,294],[534,294],[534,314],[514,314]]}],zones:[{id:"z-textile-crowd",kind:"corridor",a:[54,240],b:[192,128],width:20,priority:1,speedMult:.76,heatMult:1.15},{id:"z-bridge-mouth",kind:"corridor",a:[54,240],b:[118,62],width:24,priority:1,speedMult:.82,heatMult:1.15},{id:"z-bussorah-hot",kind:"polygon",priority:1,points:[[322,78],[392,78],[504,286],[438,316]],heatMult:1.18,speedMult:1.05,shadeMode:"sun"},{id:"z-beach-hot",kind:"corridor",priority:1,a:[124,466],b:[362,476],width:28,heatMult:1.15,speedMult:1.05,shadeMode:"sun"},{id:"z-haji-narrow",kind:"corridor",priority:2,a:[108,356],b:[124,466],width:12,speedMult:.74,heatMult:.9,shadeMode:"covered"},{id:"z-bali-narrow",kind:"corridor",priority:2,a:[54,240],b:[108,356],width:12,speedMult:.74,heatMult:.9,shadeMode:"covered"},{id:"z-arab-arcade",kind:"passage",priority:3,a:[198,128],b:[278,126],width:15,speedMult:.9,heatMult:.85,coolMult:1.8,shadeMode:"indoor"},{id:"z-baghdad-alley",kind:"corridor",priority:2,a:[204,268],b:[252,412],width:12,speedMult:.78,heatMult:.9,shadeMode:"covered"},{id:"z-sultan-side",kind:"corridor",priority:2,a:[426,374],b:[516,356],width:13,speedMult:.82,heatMult:.9,shadeMode:"covered"}],spots:[{id:"ice-kopi",kind:"cool",name:"南洋冰咖啡档",sound:"tea-sip",note:"抿一口南洋冰咖啡，风也来了。",x:254,y:214,radius:11,dwellCost:1.75*xp,heatReset:!0,heal:4,uses:1}],indoorCutaways:[{id:"arab-arcade",street:"织物穿堂",a:[192,128],b:[284,126],width:15,center:[238,127],size:[92,54],buildingIds:["arcade-block"]}],buildings:[{id:"mosque-main",landmarkId:"sultan-mosque",style:"landmark",x:366,y:39,w:74,d:44,angle:.36,height:82,baseHeight:0,side:0},{id:"heritage-palace",landmarkId:"malay-heritage",style:"landmark",x:591,y:277,w:56,d:54,angle:-.22,height:54,baseHeight:0,side:3},{id:"textile-house",landmarkId:"arab-textiles",style:"landmark",x:102,y:22,w:58,d:42,angle:.32,height:42,baseHeight:0,side:0},{id:"bazaar-hall",landmarkId:"baghdad-bazaar",style:"landmark",x:376,y:514,w:72,d:44,angle:-.18,height:46,baseHeight:0,side:2},{id:"haji-cafe-blk",landmarkId:"haji-cafe",style:"landmark",x:88,y:493,w:46,d:36,angle:.24,height:38,baseHeight:0,side:1},{id:"arcade-block",x:238,y:127,w:92,d:54,height:32,baseHeight:14,angle:0}],covers:[{id:"bussorah-tent-1",kind:"awning",x:402,y:196,w:30,d:22,angle:.42,height:15},...[[108,102,12,7,.35,5],[82,217,40,20,.68,10],[165,69,30,28,1.22,48],[316,81,30,18,.08],[259,215,48,40,0],[336,170,32,24,.55,20],[340,108,28,18,.92],[262,332,50,32,0],[192,384,38,32,.91],[268,299,32,16,-1.08],[313,378,36,16,-1.08],[344,444,32,16,-1.08],[313,474,38,18,0],[223,451,23,16,0,36],[309,232,36,18,-.32],[470,285,36,18,-.32],[478,105,32,20,0,62],[523,164,36,24,0,65],[500,135,60,32,-1,62],[545,205,44,30,-.9,52],[410,426,14,10,.9,45],[357,351,38,20,-.32],[377,333,45,22,-.2,30],[432,339,46,21,-.2,17],[311,328,42,18,-.2,21]].map(([i,e,t,n,s,r=15],o)=>({id:"cloth-"+o,kind:"awning",x:i,y:e,w:t,d:n,angle:s,height:r})),{id:"palm-1",kind:"tree",x:374,y:154,size:11},{id:"palm-2",kind:"tree",x:438,y:244,size:11},{id:"istana-banyan",kind:"tree",x:528,y:342,size:17}],movers:[{id:"parasol-bussorah",kind:"umbrella",asset:"peacock",radius:12,height:14,waypoints:[[366,186],[442,208]],speed:16.5,pauseAtEnds:1.4,phaseOffset:2.4},{id:"parasol-baghdad",kind:"umbrella",asset:"scarlet",radius:11.5,height:14,waypoints:[[274,324],[336,408]],speed:15.5,pauseAtEnds:1.3,phaseOffset:5.1}],props:[],ambientCrowd:[]};var V1=[...Array.from({length:5},(i,e)=>[416+e*14.25,78+e*26.4,-1.076,[2,0,1,2,0][e],[1.03,.89,.98,.9,1.05][e],1,1]),...Array.from({length:4},(i,e)=>[215+e*25.5,105,0,[2,1,0,2][e],.94,.85,.51]),...Array.from({length:5},(i,e)=>[176+e*30,42,.05,[0,2,1,2,0][e],1.08,1,1]),[306,165,Math.PI/2,1,.85,.56,.72],[275,164,Math.PI/2,2,.94,.87,.97]],H1=[[411,29,.94],[422,20,.8],[432,72,.95],[329,47,.8],[297,61,.81],[456,65,1.18],[326,97,.53],[320,156,.67],[286,151,.93]],Bs=pn.covers.slice(),om=pn.buildings.map(i=>i.id==="mosque-main"?{...i,height:30}:i);function am(i,e,t){return(n,s)=>[i+n*Math.cos(t)+s*Math.sin(t),e+s*Math.cos(t)-n*Math.sin(t)]}var Bu=om[0],Qc=am(Bu.x,Bu.y,Bu.angle);function el(i,[e,t],n,s,r){let o=Array.from({length:16},(a,c)=>[e+n*Math.cos(c*Math.PI/8),t+n*Math.sin(c*Math.PI/8)]);Bs.push({id:i,kind:"drum",x:e,y:t,baseHeight:s,height:r,points:o})}el("drum",Qc(0,-1),17.7,30,48);for(let[i,e,t]of[[48,53,14.9],[53,60,16.6],[60,64,14.5],[64,67,11],[67,70,7],[70,73,3.5],[73,82,1]])el("dome-"+i,Qc(0,-1),t,i,e);for(let i of[-1,1])el("spire-"+i,Qc(33*i,14),2.6,29,53),el("pier-"+i,Qc(12*i,18),2.45,29,44);for(let[i,[e,t,n,s,r,o,a]]of V1.entries()){if(i>=5&&i!==8&&i!==14)continue;let c=am(e,t,n);for(let[l,h,u,f,d]of[["wall",-4,23,0,28],["gallery",10,6,15,28],["tiles",-1,34,28,30],["ridge",-1,15,30,35],["cloth",15.5,5+s*.5,14,16]]){let[m,x]=c(15*o,h*a);Bs.push({id:"shop-"+i+"-"+l,kind:"roof",x:m,y:x,angle:n,w:30*o,d:u*a,baseHeight:f*r,height:d*r})}}for(let[i,[e,t,n]]of H1.entries())i===5||i===8||Bs.push({id:"canopy-"+i,kind:"crown",x:e,y:t,r:17*n,height:24*n,h:13*n});for(let i of["cloth-16","cloth-18"])Bs[Bs.findIndex(e=>e.id===i)]=Bs.pop();var ku={...pn,buildings:om,covers:Bs};function cm(i){let{a:[e,t],b:[n,s]}=i.find(g=>g.id==="garden"),r=n-e,o=s-t,a=Math.atan2(r,o),c=e+.78*r,l=t+.78*o,h=1.68,u=11.3,f=h*Math.cos(a),d=h*Math.sin(a),m=[];function x(g,p){let M=[-p,p].flatMap(v=>g.map(([T,w])=>[c+T*f+v*d,l-T*d+v*f,w*h])),y=Xh(M.map(([v,T])=>[v,T]));m.push({kind:"arch",id:"garden-gate-"+m.length,vertices:M,points:y,height:Math.max(...M.map(v=>v[2]))})}for(let g of[-1,1]){let p=(y,v)=>[g*(u+v)*(1-y*y),11.68+(11.2+v)*y*(1.12-.12*y)],M=(y,v)=>[[g*(u-v),y],[g*(u+v),y]];for(let[y,v,T,w]of[[0,3.36,1.46,1.56],[3.36,11.68,1.18,1.2]])x([...M(y,T),...M(v,T).reverse()],w);for(let y=0;y<16;y++){let v=y/16,T=(y+1)/16;x([p(v,-1.18),p(v,1.18),p(T,1.18),p(T,-1.18)],1.2)}}return{x:c,y:l,angle:a,scale:h,halfSpan:u,covers:m}}var Vu=ku.buildings.map((i,e)=>({...i,height:[30,35,31,31,29,28][e]})),lm=[...pn.walkables.map(bn),...Vu.map(Cr)];function hm(i,e){return i.some(([t,n],s)=>{let[r,o]=i[(s+1)%i.length],a=([c,l])=>(c-t)*(o-n)-(l-n)*(r-t);return Math.min(...e.map(a))>Math.max(...i.map(a))||Math.max(...e.map(a))<Math.min(...i.map(a))})}function Hu(i){let e=Cr(i);return lm.some(t=>!hm(e,t)&&!hm(t,e))?!1:(lm.push(e),!0)}var pm=ku.covers.filter(i=>i.kind==="drum"),G1=new Set([2,4,14,16,17,18,19].map(i=>"cloth-"+i)),ks=pn.covers.map(i=>G1.has(i.id)?pm.shift():i.id==="bussorah-tent-1"?{id:"bussorah-roof",kind:"roof",x:398,y:195,w:24,d:24,angle:-.32,baseHeight:14,height:17}:i.id==="cloth-0"?{...i,x:119,y:99,w:16,d:10,height:13}:i.kind==="awning"?{...i,height:Math.min(21,Math.max(13,i.height))}:i);ks.push(...pm);function Jo(i,e,t,n,s,r,o,a){ks.push({kind:"roof",id:i,x:e,y:t,w:n,d:s,angle:r,baseHeight:o,height:a})}for(let i of Vu.slice(1)){let e=i.height;Jo(i.id+"-ridge",i.x,i.y,i.w*.92,i.d*.52,i.angle,e,e+(e===35?11:6))}var Ur=[],Nr=[],nl=[];function W1(i,e,t,n,s,r,o,a){if(!Hu({x:i,y:e,w:n,d:s,angle:t}))return;let c="row-"+(Ur.length+nl.length);if(a){nl.push({x:i,y:e,angle:t});return}r+=4,Ur.push({x:i,y:e,w:n,d:s,h:r,angle:t,style:o}),Jo(c,i,e,n,s,t,0,r),Jo(c+"-ridge",i,e,n,s*.48,t,r,1.22*r);let l=s*.56;Jo(c+"-blind",i+Math.sin(t)*l,e+Math.cos(t)*l,n,s*.16,t,r*.47,r*.55)}var Gu=pn.walkables.filter(i=>i.a&&i.id!=="arab-arcade"),X1=[{a:[392,78],b:[504,286],width:0,id:"promenade"},...Gu];for(let{a:i,b:e,width:t,id:n}of X1){let s=It(i,e),r=Math.atan2(i[1]-e[1],e[0]-i[0]),o=t<=13&&t>0,a=Math.max(1,Math.round(s/(o?21:29))),c=s/a;for(let l of[-1,1])for(let h=0;h<a;h++){let u=c*(h+.5),f=o?17:25,d=l*(t/2+f/2+1),m=i[0]+u*Math.cos(r)+d*Math.sin(r),x=i[1]-u*Math.sin(r)+d*Math.cos(r);if(m>475&&x<430||m>375&&x>400||n==="garden"||n==="palace-wall")continue;let g=(h+(l===1?1:0)+n.length)%3,p=o?["Bird","Sun","Wave"][g]:x>265?["Spice","Wave","Bay1"][g]:n==="promenade"?["Bay2","Bay0","Bay1"][g]:["Loom","Bay0","Spice"][g],M=n==="arab-st-0"&&(l<0?h===2:h===4||h===5)||n==="arab-west"&&l<0&&h===3;W1(m,x,r+(l>0?Math.PI:0),c-.25,f,(o?18:25)+g*2,p,M)}}for(let i of pn.zones.filter(e=>e.shadeMode==="covered")){let[e,t]=i.a,[n,s]=i.b;ks.push({kind:"awning",id:i.id+"-silk",x:(e+n)/2,y:(t+s)/2,w:It(i.a,i.b),d:i.width+2,angle:Math.atan2(t-s,n-e),height:15})}for(let i=0;i<14;i++)for(let e=0;e<16;e++){let t=5+e*40+10*Math.sin(e+i*7),n=3+i*39+11*Math.cos(2*e+i);if((e+i*7)%4===0||!Hu({x:t,y:n,w:21,d:21,angle:0}))continue;let s=.61+.38*(1+Math.sin(e*5+i))/2;Nr.push({x:t,y:n,s}),ks.push({kind:"crown",id:"grove-"+Nr.length,x:t,y:n,r:17*s,h:13*s,height:24*s})}var Wu=[];for(let{a:i,b:e,width:t}of Gu){let n=It(i,e),s=(e[0]-i[0])/n,r=(e[1]-i[1])/n;for(let o of[-1,1])for(let a=8;a<n;a+=14){let c=o*(t/2+7),l=i[0]+s*a-r*c,h=i[1]+r*a+s*c;Hu({x:l,y:h,w:12,d:12,angle:0})&&Wu.push([l,h])}}var q1={"parasol-bussorah":[[374,82],[376,99],[382,112],[394,128],[401,144],[407,165]],"parasol-baghdad":[[254,253],[264,234],[278,220],[290,217],[304,221],[330,231],[356,238]]},Y1=pn.movers.map(i=>({...i,waypoints:q1[i.id]})),Fi=cm(Gu);ks.push(...Fi.covers);var il=pn.indoorCutaways[0],[mm,gm]=il.center,[xm,zu]=il.size,sl=[-1,1].map(i=>({id:i<0?"gallery-north":"gallery-south",x:mm,y:gm+i*(zu+il.width)/4,w:xm,d:(zu-il.width)/2,angle:0,height:18})),ym=[...pn.obstacles,...sl.map(i=>({id:i.id,kind:"polygon",points:Cr(i)}))];for(let i of sl)Jo(i.id,i.x,i.y,i.w,i.d,0,0,i.height);var mi=pn.walkables.flatMap(i=>i.id!=="arab-st-1"?[i]:[{...i,b:[177,128]},{...i,id:"arab-turn",a:[177,128],b:[179,164]},{...i,id:"arab-front",a:[179,164],b:i.b}]);function Gt(i,e,t="arab-st-1",n="polygon"){let{street:s,english:r}=mi.find(o=>o.id===t);mi.push({id:i,kind:n,street:s,...r?{english:r}:{},points:e})}Gt("gallery-west",[[155,76],[192,82],[192,168],[170,151]]);Gt("gallery-north-walk",[[169,82],[292,82],[292,106],[169,106]],"kandahar-west");Gt("gallery-south-walk",[[175,150],[285,150],[285,183],[202,184]]);Gt("gallery-east",[[284,103],[297,105],[297,158],[284,178]],"arcade-east");Gt("gallery-square",[[138,73],[163,76],[164,110],[145,89]]);Gt("gallery-south-bend",[[148,153],[192,161],[190,175],[163,179],[151,174]]);Gt("muscat-mouth",[[279,163],[297,153],[315,177],[284,192]],"muscat");Gt("muscat-east-turn",[[330,124],[342,107],[353,120],[341,133]],"muscat-edge");Gt("square-south",[[237,238],[274,230],[273,258],[262,267],[245,263]],"tri-south");Gt("tailor-east-bend",[[231,340],[251,345],[239,356],[232,355]],"haji-link");Gt("tailor-west-bend",[[213,350],[225,341],[228,357],[220,357]],"haji-link");function Ct(i,e,t){let n=mi.find(l=>l.id===i),[s,r]=n.a,o=n.b[0]-s,a=n.b[1]-r,c=It(n.a,n.b);mi[mi.indexOf(n)]={...n,points:bn(n).map(([l,h],u)=>{let f=(u===0||u===3?e:-t)/c;return[l+f*o,h+f*a]})}}Ct("cat-fork",0,8);Ct("muscat-edge",3,8);Ct("arcade-north",9,9);Ct("muscat",0,6);Ct("arcade-east",0,10);Ct("bridge-link",11,12);Ct("arab-st-0",0,12);Ct("arab-st-1",12,0);Ct("textile-approach",10,0);Ct("haji-link",9,10);Ct("haji-east",0,10);Ct("bali-lane",6,6);Ct("haji-lane",6,0);Ct("east",10,10);Ct("gate",6,10);Ct("garden",11,8);Ct("baghdad-st",0,10);Ct("tailor-exit",8,0);Ct("palace-wall",8,0);Ct("bazaar",8,8);Ct("kandahar-st",4,0);Ct("arab-west",12,0);Ct("palace",6,0);Ct("north-bridge",8,0);Ct("tailor-mouth",0,4);Ct("baghdad-alley",0,0);Ct("beach-west",0,5);function Xu(i,e,t,n){let s=mi.find(x=>x.id===i).points,r=bn(mi.find(x=>x.id===t)),[o,a]=s[e],[c,l]=s[e^1],[h,u]=r[n],[f,d]=r[n^1],m=((h-o)*(d-u)-(u-a)*(f-h))/((c-o)*(d-u)-(l-a)*(f-h));s[e]=r[n]=[o+m*(c-o),a+m*(l-a)]}Xu("garden",2,"palace-wall",3);Xu("north-bridge",0,"bridge-link",3);Xu("tailor-mouth",2,"baghdad-alley",3);Gt("muscat-corner",[[346,153],[372,150],[394,211],[348,180]],"muscat");Gt("arcade-elbow",[[293,118],[336,124],[318,147],[294,139]],"arcade-east");Gt("kopi-east",[[260,233],[277,234],[274,263],[268,278],[259,275]],"tri-south");Gt("kopi-west",[[239,222],[247,219],[238,251],[235,251]],"tri-south");Gt("bali-turn",[[105,339],[115,354],[116,372],[105,364]],"bali-lane");Gt("gate-wall",[[480,366],[515,359],[510,382],[494,381]],"palace-wall");Gt("kandahar-turn",[[376,69],[406,63],[401,71],[387,83],[377,82]],"cat-fork");Gt("gate-bend",[[415,366],[426,364],[439,365],[430,381]],"gate");var{walls:um,walkable:Z1}=mp({walkables:mi}),j1=mi.slice();for(let[i,e]of um){let t=um.find(([y])=>It(e,y)<1e-5);if(!t)continue;let n=t[1],s=It(e,i),r=It(e,n);if(Math.min(s,r)<1.5)continue;let o=i.map((y,v)=>(y-e[v])/s),a=n.map((y,v)=>(y-e[v])/r),c=Math.acos(o[0]*a[0]+o[1]*a[1]);if(!(c<2.89)||Z1(e.map((y,v)=>y+(o[v]+a[v])/2)))continue;let l=j1.find(y=>Us(bn(y),e)&&!y.hiddenOnMinimap);if(!l||Math.abs(e[0]-mm)<=xm/2+1&&Math.abs(e[1]-gm)<=zu/2+1)continue;let h=c/2,u=Math.min(7.5/Math.tan(h),s*.48,r*.48,28),f=u*Math.tan(h),d=e.map((y,v)=>y+(o[v]+a[v])*u/(1+Math.cos(c))),m=Math.atan2(e[1]+o[1]*u-d[1],e[0]+o[0]*u-d[0]),x=Math.sign(o[1]*a[0]-o[0]*a[1])*(Math.PI-c),g=Math.ceil(Math.abs(x)/.5),p=y=>[d[0]+f*Math.cos(y),d[1]+f*Math.sin(y)],M=p(m);for(let y=1;y<=g;y++){let v=p(m+x*y/g);Gt("kerb-"+e.map(Math.round).join("-")+"-"+y,[e,M,v],l.id,"fillet"),M=v}}var[fm]=pn.spots,tl={id:"kopi-parasol",kind:"awning",x:fm.x+14,y:fm.y-12,w:36,d:36,angle:0,height:22.5},dm={id:"kopi-base",x:tl.x,y:tl.y-tl.d/2-2,w:3.4,d:4,angle:0};ks.push(tl);ym.push({...dm,kind:"polygon",points:Cr(dm)});var t2={...pn,walkables:mi,obstacles:ym,buildings:Vu,covers:ks,movers:Y1,status:"playable"};function vm(i,e,t){let n=new gs,s=new ms;n.background=new Ne(16777215);let r=new sn(2048,2048,{depthBuffer:!1}),o=new sn(512,512,{depthBuffer:!1}),a=new Ae,c=new ht,l={slope:{value:t},windowUV:{value:c}},h=new Jt({side:At,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      gl_Position=vec4((p.xz+p.y*slope-windowUV.xy)*(2./windowUV.z)-1.,0.,1.);
    }`,fragmentShader:"void main(){gl_FragColor=vec4(0.,0.,0.,1.);}"}),u=new Jt({side:At,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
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
    }`});function f(T,w){let A=new ze(T,h);return A.name=w,A.frustumCulled=!1,n.add(A),A}let d=new yt,m=[],x=[],g=[[],[],[],[]];for(let{kind:T,vertices:w}of i.covers)if(T==="arch")for(let A of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]){let R=m.length/3;for(let S of A){let[b,I,C]=w[S];m.push(b,C,I),A.forEach((P,N)=>g[N].push(...w[P]))}x.push(R,R+1,R+2,R,R+2,R+3)}x.length&&(d.setAttribute("position",new it(m,3)),g.forEach((T,w)=>d.setAttribute("p"+w,new it(T,3))),d.setIndex(x),f(d,"garden-gate").material=new Jt({side:At,depthTest:!1,uniforms:l,vertexShader:`uniform vec2 slope; uniform vec4 windowUV;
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
      }`}));for(let T of[...i.level.buildings,...i.covers]){let{kind:w,x:A,y:R,height:S,angle:b=0,w:I,d:C,h:P,r:N,baseHeight:V=0}=T;if(w!=="arch")if(i.profiles[w]){let B=new vs(i.profiles[w].map(([W,ie])=>new Ae(W,ie)),10),ee=f(B,w);ee.scale.set(N,P,N),ee.position.set(A,S,R)}else if(w==="drum")f(new po(T.points[0][0]-A,T.points[0][0]-A,S-V,T.points.length),T.id).position.set(A,(S+V)/2,R);else if(w==="awning"){let B=f(new vt(I,C),T.id);B.rotation.set(-Math.PI/2,b,0,"YXZ"),B.position.set(A,S,R)}else{let B=f(new Yt(I,S-V,C),T.id);B.material=u,B.position.set(A,(S+V)/2,R),B.rotation.y=b}}for(let T of i.level.zones.filter(w=>["indoor","covered"].includes(w.shadeMode))){let w=new ri(bn(T).map(([A,R])=>new Ae(A,R)));f(new Ai(w),T.id).rotation.x=Math.PI/2}let p=i.level.movers.map(T=>{let w=f(new vn(T.radius,24),T.id);return w.rotation.x=Math.PI/2,w});n.updateMatrixWorld(!0);let M=n.children.slice(0,n.children.length-p.length).map(T=>[T,new Lt().setFromObject(T)]);function y(T,w,A){p.forEach((R,S)=>{let b=i.level.movers[S],I=i.evaluateMover(b,T);R.position.set(I.x,b.height,I.y)}),c.set(-128,-128,1024,1024/r.width),e.setRenderTarget(r),e.render(n,s),a.set(Math.floor(w)-16,Math.floor(A)-16),c.set(a.x,a.y,32,32/o.width);for(let[R,{min:S,max:b}]of M){let I=S.y*t.x,C=b.y*t.x,P=S.y*t.y,N=b.y*t.y;R.visible=S.x+Math.min(I,C)<=a.x+32&&b.x+Math.max(I,C)>=a.x&&S.z+Math.min(P,N)<=a.y+32&&b.z+Math.max(P,N)>=a.y}e.setRenderTarget(o),e.render(n,s);for(let[R]of M)R.visible=!0;e.setRenderTarget(null)}function v(){let T=new Uint8Array(16777216);return e.readRenderTargetPixels(r,0,0,2048,2048,T),T}return{survey:n,project:y,read:v,mask:r.texture,origin:a,detail:o.texture,dispose(){r.dispose(),o.dispose()}}}var rl=new WeakMap;function Mm(i,e,t){let[n,s,r]=t.children;return n.position.y=16.75,n.scale.set(e.radius,e.asset==="scarlet"?.62:1,e.radius),r.position.x=2.1,rl.has(i)||rl.set(i,new Map),rl.get(i).set(e,{bow:s,staff:r}),t}var Oi={side:1.78,forward:2.45,height:8.92};function bm(i,e,t,n){let s=rl.get(i)?.get(e.m);if(!s)return;let{bow:r,staff:o}=s,a=Math.cos(t.yaw),c=Math.sin(t.yaw),l=t.x-n.x+e.size*(Oi.side*a+Oi.forward*c),h=t.z-n.y+e.size*(Oi.forward*a-Oi.side*c);o.position.set(l,0,h),o.rotation.y=r.rotation.y=Math.atan2(-h,l),r.scale.x=(Math.hypot(l,h)+1.9)/4}var _m=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));function Sm(i,e,t,n,s,r,o,a){let{size:c}=e,{x:l,y:h,yaw:u,distance:f,gait:d}=t,m=o?r-o.time:1/0;(m<0||m>.15)&&(o=null);let x=Math.hypot(a.side,a.forward),g=u-Math.atan2(a.forward,a.side),p=Math.hypot(n-l,s-h),M=1-ot.smoothstep(p,5,14),y=c*ot.lerp(x,5.4,M),v=Math.max(y,4.94+1.65*c-p),T=o?.point??[l-x*c*Math.cos(g),h+x*c*Math.sin(g)],w=-1/0,A=g;if(M>0)for(let Z of[0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8]){if(w>=7-.52*Math.abs(Z))break;let ue=g+Z*M,J=l-v*Math.cos(ue),$=h+v*Math.sin(ue);if(!i.walkable([J,$])||!o&&!i.clear(T,[J,$]))continue;let ge=Math.min(7,Math.hypot(J-n,$-s)),ye=o?_m(o.angle,ue):0,Q=ue-ye*.5,de=Math.hypot(l-v*Math.cos(Q)-n,h+v*Math.sin(Q)-s),_e=Math.cos(ue-.2),be=Math.sin(ue-.2),we=J-l+c*(Oi.side*_e+Oi.forward*be),Ee=$-h+c*(Oi.forward*_e-Oi.side*be),Ge=1+1.9/Math.hypot(we,Ee),O=Math.hypot(l+we*Ge-n,h+Ee*Ge-s),Oe=ge-.52*Math.abs(Z)-.4*Math.abs(ye)-Math.max(0,5.8-de)-Math.max(0,6.6-O)*ot.smoothstep(p,1,4);Oe>w&&(w=Oe,A=ue)}let R=A,S=v;if(o){let Z=t.walking||o.walking?2:4.8;R=o.angle+ot.clamp(_m(o.angle,A),-Z*m,Z*m),S=o.r+ot.clamp(v-o.r,-6*m,6*m)}let b=[l-S*Math.cos(R),h+S*Math.sin(R)];if(o){let Z=Math.hypot(b[0]-T[0],b[1]-T[1]);if(Z>27*m)for(let ue=0;ue<2;ue++)b[ue]=ot.lerp(T[ue],b[ue],27*m/Z)}let I=i.slide(T,b),C=l-I[0],P=I[1]-h;R=Math.atan2(P,C),S=Math.hypot(C,P);let N=I[0]-T[0],V=I[1]-T[1],B=Math.hypot(N,V),ee=o?o.step+B*.62:f*.62,W=R-.2,ie=o&&B>.001?Math.atan2(N,V)-W:0;return{time:r,point:I,angle:R,r:S,walking:t.walking,x:I[0],z:I[1],step:ee,hand:Oi,yaw:W,gait:o&&m?Math.min(1,B/(m*12)):d,forward:Math.cos(ie),lateral:Math.sin(ie)}}var K1=[[372,196],[383,218],[86,97],[119,118],[127,94],[304,103],[322,97],[316,164],[331,139],[193,409],[291,303],[308,414],[319,434],[363,440],[280,447],[206,449],[235,441],[251,445],[496,256],[402,444],[420,415],[251,430],[431,357],[441,389],[533,379]],J1={"cloth-7":[0,0,7,0],"cloth-8":[0,2,2,0],"cloth-21":[0,0,11,0],"cloth-22":[0,0,0,17],"cloth-23":[0,12,0,0],"cloth-24":[0,17,0,0]},ol=3168154,qu=1475971,Yu=15046696,wm=11942244,Tm=2719844,Am=7619969,Em=13586488,$1={0:qu,3:ol,5:wm,6:Yu,7:qu,8:ol,9:Yu,10:Em,11:Am,12:ol,13:Tm,15:qu,20:wm,21:Tm,22:ol,23:Yu,24:Am};function Rm(i,e,t,n,s){let r=K1.map(([o,a])=>({p:new k(o,24,a),name:"Stay"}));return i.updateMatrixWorld(!0),i.traverse(o=>{if(!(!o.isMesh||o.name!=="ArabTiles"))for(let a of[-12,0,12])for(let c of[-15,15]){let l=new k(a,0,c).applyMatrix4(o.matrixWorld);l.y>17.7&&r.push({p:l,name:o.name})}}),(o,a)=>{let c=[],l=[];function h(m,x,g,p,M=.64){let y=m.clone().lerp(x,.5);y.y-=Math.min(M,Math.max(0,y.y-17.5)),c.push(new _s(new Ti(m,y,x),8,.115,5)),l.push([g,p])}function u(m,x,g,p){let M=a(x,0,g).sub(a(0,0,0)).normalize(),y=1/0,v;for(let T of r){let w=T.p.clone().sub(m);if((o.id==="cloth-5"||o.id==="cloth-6")&&T.p.x>361)continue;let A=w.length()+3*Math.max(0,-w.dot(M));A<y&&(v=T,y=A)}v.name==="Stay"&&!v.post&&(v.post=t(["Stay"],v.p.x,v.p.z,0,1,1.2,1)),h(m,v.p,p,v.name)}let f;if(o.id.endsWith("-silk")){let m=o.id==="z-haji-narrow-silk",x=m?3.25:0,g=o.id==="z-sultan-side-silk",p=Math.ceil(o.w/23),M=(o.w-x)/p,y=o.d/2,v=20.96,T=[],w=[];for(let A=0;A<=p;A++){let R=x+A*M-o.w/2;if(T.push(e.get("Pennants").geometry.clone().scale(M/21.32,1,y/7).translate(R,2.5,0)),A<p){let S=g?A%2?"SilkLeaf":"SilkSun":"Voile",b=e.get(S).geometry.clone();g&&A%2&&b.rotateY(Math.PI),w.push(b.scale(M/21.32,1,y/7).translate(R+M/2,2.5,0))}for(let S of[-1,1]){let b=a(R,v,S*y);(!A||A===p||A%2===0)&&u(b,A?A===p?1:0:-1,S,"Bunting"),A<p&&h(b,a(R+M,v,S*y),"Bunting","Bunting",1.36)}}f=t(["Pennants",g?"SilkSun":"Voile"],o.x,o.y,o.angle),f.position.y=v-21.96,f.name="Bunting";for(let[A,R]of[T,w].entries()){let S=f.children[A];S.name=A?"Drape":"Bunting",S.geometry=ts(R),n(S,A?g?.76:.16:1);for(let b of R)b.dispose()}}else{let[m,x,g,p]=J1[o.id]||[0,0,0,0],M=o.w-m-x,y=o.d-g-p,v=(m-x)/2,T=(g-p)/2,w=o.height>=20?.55:.4,A=a(v,Math.max(17.35-w*17.3,o.height-w*19.6),T),R=y/19.1;f=t(["Silk"],A.x,A.z,o.angle,M/26,w,R),f.position.y=A.y;let S=f.children[0];n(S,1);let b=new Ne($1[o.id.slice(6)]??Em);S.geometry=S.geometry.clone();let I=S.geometry.attributes.color;for(let C=0;C<I.count;C++)if(I.getY(C)<.2){let P=I.getX(C)/.57;I.setXYZ(C,b.r*P,b.g*P,b.b*P)}for(let C of[-1,1])for(let P of[-1,1])u(a(v+C*M*.495,A.y+w*18.7,T+P*R*8.91),C,P,"Silk")}let d=new ze(ts(c),s);d.name="StreetRig",d.userData.hosts=l,d.userData.cover=o.id,f.updateMatrix(),d.geometry.applyMatrix4(f.matrix.clone().invert()),f.add(d);for(let m of c)m.dispose()}}var Cm=[{role:"shop",x:61,z:222,dx:29,dz:-82},{role:"walk",x:69,z:243,dx:117,dz:-16},{role:"shop",x:82,z:211,dx:89,dz:-72},{role:"sell",x:104,z:226,yaw:-.8},{role:"walk",x:113,z:75,dx:-39,dz:104},{role:"shop",x:127,z:68,dx:89,dz:74},{role:"walk",x:67,z:84,dx:43,dz:-18},{role:"shop",x:289,z:127,dx:26,dz:7},{role:"walk",x:132,z:234,dx:108,dz:-14},{role:"sell",x:245,z:207,yaw:1},{role:"walk",x:236,z:194,dx:22,dz:51},{role:"shop",x:268,z:211,dx:69,dz:-32},{role:"walk",x:249,z:86,dx:98,dz:-8},{role:"shop",x:367,z:73,dx:61,dz:-32},{role:"walk",x:350,z:161,dx:6,dz:-69},{role:"shop",x:372,z:92,dx:38,dz:70},{role:"walk",x:367,z:156,dx:52,dz:103},{role:"sell",x:385,z:185,yaw:-1.9},{role:"shop",x:434,z:182,dx:40,dz:83},{role:"walk",x:302,z:232,dx:125,dz:41},{role:"shop",x:471,z:282,dx:71,dz:24},{role:"walk",x:551,z:274,dx:5,dz:75},{role:"walk",x:62,z:257,dx:41,dz:87},{role:"shop",x:109,z:363,dx:11,dz:85},{role:"sell",x:120,z:465,yaw:1.6},{role:"walk",x:139,z:447,dx:80,dz:-104},{role:"shop",x:152,z:454,dx:87,dz:-37},{role:"walk",x:165,z:470,dx:65,dz:3},{role:"walk",x:254,z:268,dx:42,dz:80},{role:"shop",x:242,z:336,dx:118,dz:24},{role:"walk",x:264,z:420,dx:86,dz:50},{role:"shop",x:351,z:442,dx:13,dz:27},{role:"walk",x:374,z:461,dx:46,dz:-74},{role:"shop",x:400,z:464,dx:94,dz:-31},{role:"shop",x:84,z:237,dx:56,dz:-7,shift:0},{role:"walk",x:61,z:249,dx:38,dz:88,shift:.5},{role:"walk",x:145,z:463,dx:57,dz:4,shift:0},{role:"shop",x:494,z:298,dx:28,dz:31,shift:1},{role:"walk",x:374,z:139,dx:16,dz:37,shift:.7}];var Q1={"sultan-mosque":{parts:["Ivory","Bottle","Gilt","Filigree"],height:77},"malay-heritage":{parts:["Istana"],height:46,angle:-Math.PI/2,scale:[.9642857142857143,1,1.037037037037037]},"arab-textiles":{parts:["Textiles"],height:36},"baghdad-bazaar":{parts:["Bazaar"],height:38,angle:Math.PI},"haji-cafe":{parts:["Cafe"],height:34}};function Im(i,e){let t=Q1[i.landmarkId];if(!t)throw Error("Unknown Gelam facade "+i.landmarkId);let n=e(t.parts,i.x,i.y,i.angle+(t.angle||0));return t.scale&&n.scale.set(...t.scale),n.name=i.landmarkId,n.children.forEach(s=>s.layers.enable(1)),Object.assign(n.userData,{width:i.w,height:t.height}),n}var eM=new Map([[0,5],[24,5.5],[25,3.5],[36,1],[46,3.5]]);function Pm({x:i,y:e,w:t,d:n,h:s,angle:r,style:o},a,c,l){let h,u,f=!1;if(o==="Bay0"&&i<50&&e>180&&e<210){let d=n*.15;h=c([o,"ArabReturn","Valance0"],i-t/2*Math.cos(r)-d*Math.sin(r),e+t/2*Math.sin(r)-d*Math.cos(r),r,t/30,s/29,n*.7/30),u=c(["ArabTiles"],i-Math.sin(r)*n/30,e-Math.cos(r)*n/30,r,t/30,s/29,n/27),u.position.y=s*29.8/29}else if(n===17&&i<105&&e>250&&e<315){let d=n*.21;if(h=c(["Bali"+o,"BaliBack"],i-d*Math.sin(r),e-d*Math.cos(r),r,t/30,s/28,n*.58/26),e<270&&(h.translateX(2.65),h.scale.x=(t-5.3)/30),e<280){let m=l("BaliEnd").clone();m.position.x=r>0?15:-15,m.castShadow=m.receiveShadow=!0,h.add(m)}u=c(["ArabTiles"],i,e,r,t/30,s/28,n/29),u.position.y=s}else{let d=eM.get(a)||0,m=a===36?5:0,x=n*(n===17?.57:.68)-m,g=(n-x)/2-m;h=c(["Front"+o],i,e,r,(t-d)/30,s/28,x/26),h.name=h.children[0].name=o,h.translateX(d/2).translateZ(-g);let M=e<64&&i>118&&i<246&&Math.cos(r)>0?n/32:a===22||a===47?n/31:n/29;u=c(["ArabTiles"],i,e,r,t/30,s/28,M),u.position.y=s,f=!0}return h.attach(u),{shop:h,roof:u,decorate:f}}function Lm(i,e,t){let n=e.level.bonusStops[0],s=t(["LampStand","LampBrass","LampGlass"],n.x+14,n.y-13),[,r,o]=s.children;for(let u of s.children)u.castShadow=!1;o.material=o.material.clone(),o.material.emissive.setHex(3217157),o.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * .65;`)};let a=s.localToWorld(new k(0,7.95,0)),c=new ze(new vt(13,13),new Ze({map:Ns(),color:4071187,transparent:!0,opacity:.8,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(a.x,.1,a.z);let l=new ri;for(let u=0;u<16;u++){let f=u*Math.PI/8,d=u%2?2.64:4.6;u?l.lineTo(d*Math.cos(f),d*Math.sin(f)):l.moveTo(d,0)}l.closePath();let h=new xt;h.name=n.asset,h.position.set(n.x,.14,n.y);for(let[u,f,d]of[[new vn(5.3,40),1528448,0],[new Ai(l),16770437,.025],[new vn(1.34,8),15092775,.05]]){let m=new ze(u,new Ze({color:f,toneMapped:!1}));m.position.y=d,m.rotation.x=-Math.PI/2,h.add(m)}return i.add(c,h),{target(u,f){if(h.visible&&u.distanceToPoint(a)<=Math.max(5,22*f))return e.point(n)},update(u){h.visible=r.visible=o.visible=!u.bonusIds.includes(n.id)}}}var Ju={};Br(Ju,{decorate:()=>oM,framing:()=>sM,poses:()=>tM,sky:()=>iM,special:()=>nM,textures:()=>rM});var Zu="portrait-2",ju="portrait-3",al="ch02-portrait-1",Dm="ch02-portrait-2",Ku="ch02-portrait-3",tM={"sultan-mosque":[Ku,ju,Zu],"malay-heritage":[Zu,Ku,al],"arab-textiles":[al,ju,Dm],"baghdad-bazaar":[Ku,al,Zu],"haji-cafe":[Dm,al,ju]};function nM({drink:i}){if(i)return"portrait-kopi"}var iM="sky-gelam",sM={"sultan-mosque":{width:.9,height:.834,shift:.014,foot:.863,inset:.258,scale:.462,wideInset:.193,wideShift:.096},"malay-heritage":{width:.889,height:.801,shift:.029,foot:.819,inset:.218,scale:.471,wideInset:.178},"arab-textiles":{width:.858,height:.816,shift:.003,foot:.774,inset:.223,scale:.461,wideInset:.169,wideShift:.03,wideWidth:.728,yaw:-.051},"baghdad-bazaar":{width:.863,height:.84,shift:.003,foot:.728,inset:.235,scale:.477,wideInset:.216,yaw:.058},"haji-cafe":{width:.817,height:.823,shift:.014,foot:.795,inset:.21,scale:.462,wideInset:.188,yaw:.034}},Um={"sultan-mosque":[["frond",.068,.078,.18],["hibiscus",.977,.821,.161]],"malay-heritage":[["frond",.932,.126,-.228],["frond",.993,.117,-.161]],"arab-textiles":[["brass",.928,.121,.096],["hibiscus",.026,.958,.155]],"baghdad-bazaar":[["brass",.065,.146,.114],["brass",.166,.075,.07],["frond",.96,.04,-.14]],"haji-cafe":[["frond",.064,.09,.197],["hibiscus",.035,.904,.205]]};function rM(i){return Um[i].map(([e])=>"gelam-"+e)}function oM({id:i,prints:e,aspect:t,inset:n,tall:s}){for(let[r,o,a,c]of Um[i]){let l=e.texture("gelam-"+r),h=Math.abs(c)*t*l.image.height/l.image.width,u=s||r==="hibiscus"?0:i==="arab-textiles"?.051:i==="baghdad-bazaar"?.06:0,f=n(l,o+(r==="hibiscus"&&o>.5?.018:0),a-u,Math.abs(c),h,r==="hibiscus"?8:4);f.scale.x=Math.sign(c)}}var aM=new Map([[16,[14852418,16762195,1926514]],[17,[2461060,8899991,612201]],[18,[14994610,16772820,6254722]],[19,[14117232,15833240,7948133]],[20,[4816536,6731198,1399666]]]),cM=[[14191958,[1,2,9,10,26,27,36,39,40,49,50,55]],[8997954,[5,7,8,22,30,34,41,46,51,52]],[12886148,[11,12,23,31,32,42,43,56,57]],[6848120,[3,4,14,15,33,44,45,53]],[11102034,[6,21,24,25,28,35,38,47,48,58]]],lM={Sun:[15968319,8671608],Wave:[14970726,1658970],Bird:[1605268,8830888]};function hM(i,e,t,n,s){let[r,o,a]=e.map(l=>new Ne(l)),c=t.attributes.color;for(let[l,h]of lM[i].entries()){let[u,f,d]=[16,8,0].map(x=>((h>>x&255)/255)**2.18),m=l?a:o;for(let x=0;x<n;x++){let g=c.getX(x),p=c.getY(x),M=c.getZ(x),y=(g+p+M)/(u+f+d);Math.max(Math.abs(g-y*u),Math.abs(p-y*f),Math.abs(M-y*d))<.005&&c.setXYZ(x,m.r*y,m.g*y,m.b*y)}}Nm(s,r)}function Nm(i,e){let t=i.geometry,n=new yt;n.setIndex(t.index);for(let[r,o]of Object.entries(t.attributes))n.setAttribute(r,r==="color"?o.clone():o);i.geometry=n;let s=n.attributes.color;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r);if(o>2*a){let c=Math.min(1.18,(o+a)*1.27);s.setXYZ(r,Math.min(1,e.r*c),Math.min(1,e.g*c),Math.min(1,e.b*c))}}}var uM={cast:Cm,passing:{gap:7.3,max:9,speed:18},staff:{carry:Sm,placeStaff:bm,size:i=>i.asset==="scarlet"?.81:.96}};async function fM({root:i,game:e,art:t,renderer:n,solarSlope:s,material:r}){let o=new Map,a=[],c=[];t.texture("stone");let l=e.level,h=Nr.filter(N=>N.x<10&&N.y>180&&N.y<300);if(await Promise.all(t.group.models.filter(N=>N!=="actors").map(N=>t.model(N,V=>V.traverse(B=>{if(B.isMesh){if(o.has(B.name))throw Error("Duplicate model part "+B.name);o.set(B.name,B)}})))),!t.live())return;let u=vm(e,n,s),f=u.mask,d=new k,m=new k;function x(N,V){let B=N.material=N.material.clone();Object.assign(B,{transparent:!0,depthWrite:!1,opacity:V,side:Rn}),B.onBeforeCompile=ee=>{ee.uniforms.focus={value:d},ee.fragmentShader=`uniform vec3 focus;
`+ee.fragmentShader.replace("#include <opaque_fragment>",`
        float radius=length((vViewPosition.xy+focus.xy)*vec2(1.,.74));
        diffuseColor.a*=mix(.22,1.,smoothstep(4.8,11.,radius));
        #include <opaque_fragment>`)}}function g(N){let V=new Uint8Array(4194304);for(let J=0;J<V.length;J++){let $=(J%2048+.5)/2-128,ge=((J>>11)+.5)/2-128;$>=0&&$<630&&ge>=0&&ge<550&&e.walkable([$,ge])&&(V[J]=255)}let B=new wi(V,2048,2048,Qi);B.magFilter=B.minFilter=qt,B.needsUpdate=!0;let ee=N.material,W=document.createElement("canvas");W.width=W.height=1024;let ie=W.getContext("2d");ie.fillStyle="#fff",ie.fillRect(0,0,1024,1024),ie.filter="blur(7px)";for(let J of a)ie.setTransform(1,0,0,1,128,128),ie.translate(J.x,J.y),ie.rotate(-J.angle),ie.fillStyle="#574659",ie.fillRect(-J.w/2,-J.d/2,J.w,J.d);ie.setTransform(1,0,0,1,128,128),ie.filter="blur(2px)";for(let{x:J,y:$,s:ge}of[...Nr,...y])ie.beginPath(),ie.arc(J,$,6.6*ge,0,2*Math.PI),ie.fill();let Z=new Kn(W);Z.flipY=!1,c.push(Z,B);let ue=t.texture("bisque");ee.onBeforeCompile=J=>{J.uniforms.grain={value:ue},J.uniforms.contact={value:Z},J.uniforms.lane={value:B},J.uniforms.shadeMask={value:f},J.uniforms.detailMask={value:u.detail},J.uniforms.detailOrigin={value:u.origin},J.vertexShader=`varying vec2 floorUV;
`+J.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
floorUV=((modelMatrix*instanceMatrix*vec4(position,1.)).xz+vec2(128.))/1024.;`),J.fragmentShader=`uniform sampler2D shadeMask,detailMask,contact,lane,grain; uniform vec2 detailOrigin; varying vec2 floorUV;
`+J.fragmentShader.replace("#include <opaque_fragment>",`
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
        // The patterned strip follows the open passage, between the stalls.
        vec2 hall=abs(world-vec2(238.,127.));
        if(hall.x<46.&&hall.y<7.5){
          float star=abs(fract(world.x/4.)-.5)+abs(fract(world.y/4.)-.5);
          limestone=mix(vec3(.28,.48,.44),vec3(.78,.61,.39),smoothstep(.24,.29,star));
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
        #include <opaque_fragment>`)};for(let J=-2;J<=10;J++)for(let $=-2;$<=10;$++){let ge=new cn(N.geometry,ee,48),ye=0;for(let Q=0;Q<3;Q++)for(let de=0;de<16;de++){let _e=J*72+Q*24+de%2,be=$*64+de*4;ge.setMatrixAt(ye,new Ye().makeTranslation(_e,0,be)),ge.setColorAt(ye++,new Ne(be>400?16768971:_e<220?15917039:16774366))}ge.name="Gelam paving",i.add(ge)}}let p=[],M=new Map,y=[],v=[];function T(N){function V(_,H,te,ne=0,K=1,ve=1,U=1){let z=new xt;z.position.set(H,0,te),z.rotation.y=ne,z.scale.set(K,ve,U);for(let j of _){let X=N.get(j).clone();X.castShadow=X.receiveShadow=!0,z.add(X)}return z.name=_[0],z.userData.solid=!0,i.add(z),z}let B=new Map;for(let[_,H]of N){if(!/^(Front|Bali|Arab|GroveFig|Istana|BussorahPalm|PinkVine|Stay|Crotons|BorderBloom|Counters|Gallery|Ivory|Bottle|Gilt|Filigree|Textiles|Bazaar|Cafe|Fountain)/.test(_))continue;let{roughness:te,metalness:ne}=H.material,K=te+":"+ne;B.has(K)||B.set(K,r({vertexColors:!0,roughness:te,metalness:ne})),H.material=B.get(K)}for(let _ of l.buildings){let H=_.landmarkId?Im(_,V):V(["Gallery"],_.x,_.y,_.angle),te={"arab-textiles":2,"baghdad-bazaar":3,"haji-cafe":2}[_.landmarkId]||0;for(let ne=0;ne<te;ne++){let K=N.get("ArabTiles").clone();K.name="LandmarkTiles",K.scale.set(_.w/(30*te),.84,_.d/29),K.position.set((ne+.5-te/2)*_.w/te,_.height,0),K.castShadow=K.receiveShadow=!0,K.layers.enable(1),H.add(K)}if(!_.landmarkId){for(let ne of[-1,0,1]){let K=V(["ArabTiles"],_.x+ne*_.w/3,_.y,0,_.w/90,.92,_.d/29);K.position.y=28,H.attach(K)}H.traverse(ne=>{ne.isMesh&&(ne.material=r({vertexColors:!0,roughness:ne.material.roughness}))})}M.set(_.id,H),a.push(_)}let ee=l.indoorCutaways[0],W=ee.size[0],ie=N.get("Counters").geometry.clone();ie.setIndex(Array.from(ie.index.array).filter(_=>ie.attributes.position.getZ(_)<0));let Z=ie.toNonIndexed();ie.dispose();let ue=Z.attributes.position;for(let _=0;_<ue.count;_++){let H=ue.getX(_),te=ue.getZ(_);ue.setXYZ(_,(H-2.5)*W/66,ue.getY(_),te+20+(H>24.5?2:0)-ee.width/2)}Z.computeBoundingBox(),Z.computeBoundingSphere();function J(_,H,te,ne){let K=te.map(([U,z,j,X,q,F,Y])=>{let G=new Yt(X,q,F).translate(U,z,j),fe=new Ne(Y),L=new Float32Array(G.attributes.position.count*3);for(let se=0;se<L.length;se+=3)fe.toArray(L,se);return G.setAttribute("color",new Bt(L,3)),G}),ve=new ze(ts(K),ne||r({vertexColors:!0,roughness:.86}));ve.name=H,ve.castShadow=ve.receiveShadow=!0,_.add(ve);for(let U of K)U.dispose();return ve}let $=M.get(ee.buildingIds[0]);for(let[_,H]of sl.entries()){let te=V(["Counters"],ee.center[0],ee.center[1],_*Math.PI);te.children[0].geometry=Z;let ne=-ee.width/2,K=-ee.size[1]/2,ve=(K+ne-1.5)/2,U=[[0,10.5,ve,W,15,H.d-1.5,15318404],[0,16,K,W,1,.5,16772040]],z=[[0,18.08,ne,W+2.3,.24,3.6,16771004],[0,1.5,ve,W,3,H.d-1.5,7816493],[0,3.1,ve,W,.24,H.d-1.5,12487768],[0,1,K,W,2,.36,3172452]];for(let j of[-1,1]){let X=j*W/2,q=-ee.width*.46;z.push([X,9,q,1.8,18,1.8,16772040],[X,1,q,2.3,2,2.2,3304034],[X,16.6,q,2.3,2.2,2.4,16772040]),U.push([X,9,ve,.42,10,11,6635819],[X+j*.23,9,ve,.24,9,10,2387561],[X+j*.4,9,ve,.24,9,.45,15915166],[X,14.5,ve,1,.8,13,16771004])}for(let j=0;j<6;j++){let X=W*((j+.5)/6-.5);U.push([X,9,K,10,10,.42,6635819],[X,9,K-.23,9,9,.22,_?2319968:3564409],[X,9,K-.37,.38,9,.24,15915166],[X,4,K-.32,11,.64,.45,16772040]);for(let q=0;q<5;q++)z.push([X+(q-2)*2.45,3.6,ve,2.35,.8,8,[2253662,11946560,13866280,3955068,8732e3][(j+q+_)%5]])}J(te,H.id,z),J($,H.id+"-walls",U,$.children[0].material).rotation.y=_*Math.PI}V(["Fountain"],524,304);let ge=l.covers.find(_=>_.id==="bussorah-roof"),ye=V(["Booth","FrontPavilion"],ge.x,ge.y,ge.angle);ye.children[1].castShadow=!1,J(ye,"PavilionRoof",[[0,14.3,0,ge.w,.8,ge.d,16768146],[0,15,0,24,.7,24,1464661],[0,15.8,0,22,1,22,2127208],[0,16.65,0,20,.7,20,3440235]]);let Q=new Map,de=new Map;for(let[_,H]of Ur.entries()){let{x:te,y:ne,w:K,d:ve,angle:U,style:z}=H,{shop:j,roof:X,decorate:q}=Pm(H,_,V,Y=>N.get(Y)),F=cM.find(([,Y])=>Y.includes(_));if(F){let Y=X.children[0],G=F[0];de.has(G)||(Nm(Y,new Ne(G)),de.set(G,Y.geometry)),Y.geometry=de.get(G)}if(q){let Y=["FrontHornbill","FrontSurf","FrontCoral"],G=[],fe=(...oe)=>G.push(oe);z.startsWith("Bay")&&te>400&&te<465&&ne>80&&ne<170&&fe("FrontArcade",0,0,-12.82,Math.PI,1,1);let se=z==="Sun"&&ne>430&&ne<440&&te<110;if(se&&fe("CafeBadge",-14.5,23,0,-Math.PI/2,1.75,1,.96),ve===17||z==="Wave"){for(let ce of[-1,1]){let he=te+ce*K*Math.cos(U),xe=ne-ce*K*Math.sin(U);Ur.some(Me=>Math.hypot(Me.x-he,Me.y-xe)<K*.55)||fe(se&&ce<0?"FrontFisher":Y[(_+ce+1)%3],ce*14.58,7.72,-3.18,ce*Math.PI/2,1,1)}let oe=z==="Bird"?0:z==="Wave"?1:2;z==="Wave"&&ne>400&&ne<415&&te>120&&te<140?fe("FrontFisher",4.86,20.7,-11.84,Math.PI,1.27,1.28):fe(Y[oe],4.86,20.7,-11.84,Math.PI,1.42,1.72),fe(Y[(oe+1)%3],_%2?8.32:-8.32,3.14,-11.84,Math.PI,.64,.76)}ve===17&&_%2===0&&fe("PinkVine",-11.5,27.3,-12.1,Math.PI,1.55,1.86,1.58),(_%4===1||_===18||_===20)&&fe("PinkVine",_%3?13:-13,27.8,13,0,1,1);let ae=aM.get(_);if(G.length||ae){let oe=j.children[0],ce=JSON.stringify([z,G,ae]);if(!Q.has(ce)){let he=G.map(([xe,Me,Be,Ue,je,$e,en,Qe=1])=>N.get(xe).geometry.clone().scale($e,en,Qe).rotateY(je).translate(Me,Be,Ue));Q.set(ce,ts([oe.geometry,...he]));for(let xe of he)xe.dispose()}oe.geometry=Q.get(ce)}ae&&hM(z,ae,j.children[0].geometry,N.get("Front"+z).geometry.attributes.color.count,X.children[0])}a.push(H)}for(let _ of Nr){let{x:H,y:te,s:ne}=_,K=V([h.includes(_)?"ArabFig":"GroveFig"],H,te,H,ne,Math.max(.85,ne),ne);h.includes(_)||(K.name=K.children[0].name="Canopy")}let _e=V(["BorderBloom"],0,0).children[0],be=[[28,205,-.32,1],[35,210,-.42,.86],[41,214,-.58,1.12],[42,221,1.06,.73],[29,242,.4,.94],[35,246,-.69,.9],[39,256,-.44,1.08],[98,258,-.28,.88],[103,260,.07,.69],[98,183,.8,.74]];_e.geometry=ts(be.map(([_,H,te,ne])=>{y.push({x:_,y:H,s:ne*.54});let K=_e.geometry.clone().scale(ne,ne,ne).rotateY(te).translate(_,0,H),ve=K.attributes.position;for(let U=0;U<ve.count;U++)ve.getY(U)<0&&ve.setY(U,0);return K}));for(let[_,[H,te]]of Wu.entries())_%3===0?V(["Hibiscus"],H,te,H):V(["BorderBloom"],H,te,H,.83,1,.83),y.push({x:H,y:te,s:.57});let we=V(["CafeSeats"],99,455,.14);we.children[0].castShadow=!1,y.push({x:99,y:455,s:1.12});let Ee=V(["FrontGate"],Fi.x,Fi.y,Fi.angle,Fi.scale,Fi.scale,Fi.scale);for(let _ of[-1,1]){let H=Ee.localToWorld(new k(_*Fi.halfSpan,0,0));y.push({x:H.x,y:H.z,s:1.05})}for(let[_,{x:H,y:te,angle:ne}]of nl.entries())if(_===0){let K=V(["Folded","ArabLoom"],H,te,ne);K.children[1].castShadow=!1,y.push({x:H,y:te,s:1.25})}else if(_===2)V(["Folded"],H,te,ne);else for(let K of[-6,5])V(["Hibiscus"],H+K*Math.cos(ne),te-K*Math.sin(ne),ne+K);let Ge=V(["Folded"],333.9,136,Math.PI/2,.62,.86,.43),O=V(["Crotons"],328,143,.3,.7,.85,.7);for(let _ of[Ge,O])_.children[0].castShadow=!1,y.push({x:_.position.x,y:_.position.z,s:.55});w=nm(i,e,V,N),tm(i,l,x),A=Lm(i,e,V);let Oe=new Ht({color:7685420}),Pe=[],Te=[];function Ce(_,H,te=.48,ne){let K=_.clone().lerp(H,.5);K.y-=te;let ve=new _s(new Ti(_,K,H),8,.135,5);ne?(Pe.push(ve),Te.push(ne)):i.add(new ze(ve,Oe))}function Je(_,H){let te=V(["Stay"],_,H);return te.scale.y=1.2,te.attach(V(["Crotons"],_,H,_)),y.push({x:_,y:H,s:.64}),te}let Fe=_=>_.position.clone().setY(24),ke=Je(34,237),tt=i.children.find(_=>_.name==="BaliSun"&&_.position.z<270).getObjectByName("ArabTiles").localToWorld(new k(-14.59,7,0)),D=Rm(i,N,V,x,Oe);for(let _ of l.covers){if(_.kind==="tree"){let te=_.size===17,ne=V([te?"IstanaFig":"BussorahPalm"],_.x,_.y,te?528:0);ne.name=ne.children[0].name=te?"Banyan":"Palm",y.push({x:_.x,y:_.y,s:te?.79:.46})}if(_.kind!=="awning"||_.id==="kopi-parasol")continue;let H=(te,ne,K)=>new k(_.x+te*Math.cos(_.angle)+K*Math.sin(_.angle),ne,_.y-te*Math.sin(_.angle)+K*Math.cos(_.angle));if(_.id==="z-bali-narrow-silk"){let te=Je(124,353),ne=_.w/6;for(let ve=0;ve<=6;ve++){let U=(ve-3)*ne,z=(X,q)=>{let F=H(q,2.5,0),Y=V([X],F.x,F.z,_.angle,ne/21.32,1,6/7);return Y.position.y=F.y,Y.children[0]},j=z("Pennants",U);if(x(j,1),ke.attach(j.parent),ve<6){let X=z("Voile",U+ne/2);x(X,.19),ke.attach(X.parent)}for(let X of[-1,1]){let q=H(U,21.96,6*X);if(ve===0)Ce(q,X>0?Fe(ke):tt,.48,["Pennants",X>0?"Stay":"ArabTiles"]);else if(ve===6&&X<0)Ce(q,Fe(te),.48,["Pennants","Stay"]);else{let F=Math.max(ne+4,Math.min(ve*ne-4,X<0?4.5*ne:5.5*ne)),Y=H(F-_.w/2,0,X*7),G=Ur.find(fe=>fe.d===17&&Math.hypot(fe.x-Y.x,fe.y-Y.z)<13);Ce(q,Y.setY(G.h),.12,["Pennants","ArabTiles"])}ve<6&&Ce(q,H(U+ne,21.96,6*X),1.36,["Pennants","Pennants"])}}let K=new ze(ts(Pe),Oe);K.name="BaliRig",K.userData.hosts=Te,ke.attach(K);for(let ve of Pe)ve.dispose();continue}if(_.id==="cloth-1"){let te=V(["Silk"],_.x,_.y,_.angle,_.w/26,1,_.d/18);x(te.children[0],1),te.position.y=.5;let ne=[new k(44,24,204),tt,Fe(Je(96,184)),new k(117,23,254)];for(let K of[-1,1])for(let ve of[-1,1])Ce(H(K*19.8,19.2,ve*9.9),ne.shift());continue}D(_,H)}for(let _ of l.movers){let H=_.asset==="peacock"?"Peacock":"Scarlet";p.push(Mm(i,_,V([H,"ParasolBow","ParasolStaff"],0,0)))}g(N.get("Pavers"))}let w,A;T(o),i.updateMatrixWorld(!0);for(let N of i.children)!N.userData.solid||[...M.values(),...p].includes(N)||v.push([N,new Lt().setFromObject(N)]);let R=new Bn,S=new Ye,b=new Lt,I=new k,C=0,P;return{places:M,shadow:u,paving:c[1],updateMovers(N,V,B){m.set(V,8,B),C=N,p.forEach((ee,W)=>{let ie=e.evaluateMover(l.movers[W],N);ee.position.set(ie.x,0,ie.y)})},releaseShade(){u.dispose(),P=void 0},projectShade(N,V){let B=[N,V,C,Math.floor(m.x),Math.floor(m.z)].join("/");B!==P&&(u.project(C,m.x,m.z),P=B)},cull(N){d.copy(m).applyMatrix4(N.matrixWorldInverse),R.setFromProjectionMatrix(S.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(let[V,B]of v)I.set(s.x*B.max.y,-B.max.y,s.y*B.max.y),b.copy(B).translate(I).union(B).expandByScalar(2),V.visible=R.intersectsBox(b)},drinkTarget(N,V,B){return A.target(N,V)??w.drinkTarget(N,V,B)},serve(N,...V){return A.update(N),w.serve(N,...V)},dispose(){c.forEach(N=>N.dispose()),u.dispose(),Dr(u.survey)}}}var dM=new Map([["ch01-chinatown",Ou],["ch02-kampong-glam",$u]]);function Fm(i){let e=dM.get(i.sceneId??i.id);if(!e)throw Error("Missing chapter scene for "+i.id);return e}var cl=1684/1160;function Om(i,e,t){let n=new Set([t.sky,"tex-garden"]),s=new Map;for(let r of e.stops){for(let o of t.textures(r.id))n.add(o);for(let[o]of r.postcard.props||[])n.add("tex-"+o);s.set(r.id,i.load(r.stampAsset+".webp"))}for(let r of n)i.texture(r);return s}var Fr=6;function Bm(i,e,t,n,s,r,o,a=r){let c=new Vt(29,1,.1,1e3);c.layers.set(Fr);let l=new bs(16775655,16766124,2.6);l.layers.set(Fr);let h=new hi(16774366,1);h.layers.set(Fr),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.normalBias=.1,h.shadow.bias=-15e-5,Object.assign(h.shadow.camera,{left:-125,right:125,top:125,bottom:-125,near:1,far:450}),e.add(l,h);let u=r.texture("stone").clone();u.wrapS=u.wrapT=gn,u.repeat.set(16,11);let f=a.texture(o.sky),d=document.createElement("canvas");d.width=64,d.height=64;let m=d.getContext("2d"),x=m.createRadialGradient(32,32,0,32,32,32);x.addColorStop(0,"#382315b2"),x.addColorStop(.63,"#48231665"),x.addColorStop(1,"#55342100"),m.fillStyle=x,m.fillRect(0,0,64,64);let g=new Kn(d);g.colorSpace=gt;function p(y,v,T,w,A,R,S,b){let I=new vt(R,S);b&&jo(I,b);let C=new ze(I,new Ze({map:v,toneMapped:!1,transparent:!0,depthWrite:!1,side:At,forceSinglePass:!0}));return C.position.set(T,w,A),C.layers.set(Fr),y.add(C),C}let M=s.stops.map(({id:y,postcard:v})=>{let T=n.places.get(v.building),w=new xt,A=T.children.filter(Z=>Z.isMesh&&Z.geometry.type==="BufferGeometry");if(!A.length)throw Error("Missing sculpt "+y);for(let Z of A){let ue=Z.clone();ue.material=Z.material.clone(),Object.assign(ue.material,{transparent:!1,opacity:1,depthWrite:!0,depthFunc:Zn,stencilWrite:!1}),ue.material.onBeforeCompile=Z.material.onBeforeCompile,ue.layers.set(Fr),ue.visible=ue.castShadow=ue.receiveShadow=!0,w.add(ue)}w.visible=!1;let R=new Lt().setFromObject(w),S=R.getSize(new k);T.add(w);let{span:b}=v,I=(Z,ue,J,$,ge,ye,Q)=>p(w,a.texture("tex-"+Z),J,$,ge,ye,Q,is(Z,ue)),C=new ze(new vt(750,380),new Ht({map:u}));C.layers.set(Fr),C.receiveShadow=!0,C.position.set(0,-.06,105),w.add(C),C.rotation.x=-Math.PI/2;function P(Z,ue,J,$,ge){let ye=p(w,g,Z,.09,ue,J,$);ye.rotation.x=-Math.PI/2,ye.material.opacity=ge,ye.renderOrder=-1}P(0,1,T.userData.width*1.4,b*.24,.53);for(let Z of[-1,1]){let ue=I("garden","rain",Z*b*.44,.02,b*.22,b*.73,b*.56);ue.rotation.x=-Math.PI/2,ue.material.color.setHex(5584681),ue.material.opacity=.21,ue.renderOrder=-1,P(Z*b*.405,6,b*.26,b*.09,.62)}for(let Z of[-1,1]){let ue=I("garden","rain",Z*b*.83,b*.14,-62,b*.94,b*.35);ue.renderOrder=-2,ue.material.color.setHex(13294544),I("garden","bougainvillea",Z*b*.63,b*.047,-37,b*.38,b*.12);let J=I("garden",v.tree,Z*b*.47,b*.18,-22,b*.55,b*.38);J.renderOrder=-1,I("garden","pots",Z*b*.405,b*.071,6,b*.17,b*.15)}for(let Z of v.props||[])I(...Z);for(let Z of[-.55,-.27,0,.27,.55]){let ue=I("garden","rain",b*Z,b*.046,-88,b*.59,b*.217);ue.renderOrder=-2,ue.material.color.setHex(13294544)}let N=new xt;N.visible=!1,c.add(N);let V=12*Math.tan(ot.degToRad(c.fov/2)),B=p(N,f,0,0,-600,115*cl*V,115*V);B.renderOrder=-3;let ee=o.framing[y],W=new Map;function ie(Z,ue,J){if(!W.has(Z)){let $=new xt,ge=Z?.747:.865;N.add($);let ye=(Q,de,_e,be,we,Ee,Ge)=>{let O=p($,Q,(de-.5)*ue*V,(J-_e)*V,-6,be*cl*V*ge,we*V*ge,Ge);return O.renderOrder=Ee,O};o.decorate({id:y,postcard:v,prints:a,aspect:cl,inset:ye,tall:Z}),W.set(Z,$)}for(let[$,ge]of W)ge.visible=$===Z}return{id:y,building:T,near:N,album:w,frame:ee,postcard:v,horizon:B,path:C,decorate:ie,windowHeight:V,size:S,bounds:R}});return e.add(c),function(v,T,w=!1){let A=M.find(Pe=>Pe.id===s.lastStop(v)?.id);if(!A)throw Error("No photographed stop");let{building:R,album:S,near:b,frame:I,postcard:C,horizon:P,path:N,windowHeight:V,size:B,bounds:ee}=A,W=1650,ie=w?1700:950,Z=W/ie,{yaw:ue=0,wideShift:J=.045,wideWidth:$=.798}=I,ge=Math.max(B.x/(w?I.width:$),B.y*Z/(w?I.height:.885)),ye=ge/Z*6/V+ee.max.z*.52,Q=(ee.min.x+ee.max.x)/2+ge*C.side*(w?I.shift:J),de=B.y*.244,_e=(w?I.foot:.903)-de*Z/ge;c.setViewOffset(W,ie,0,ie*(.5-_e),W,ie),P.position.y=(_e-.5)*V*100,P.scale.x=Math.max(1,Z/cl),A.decorate(w,Z,_e);let be=R.parent;b.visible=S.visible=!0;let we=[...n.places.values()].filter(Pe=>Pe!==R&&Pe.visible);be.updateMatrixWorld(!0);let Ee=(Pe,Te,Ce)=>R.localToWorld(new k(Pe,Te,Ce));c.position.copy(Ee(Q+ye*Math.sin(ue),de,ye*Math.cos(ue))),c.lookAt(Ee(Q,de,0));let{high:Ge,u:O}=s.solar(v.startMinute,v.t),Oe=new Ne(16764829).lerp(new Ne(16777215),.32+.68*Ge);P.material.color.copy(Oe),N.material.color.setHex(16773590).multiply(Oe),h.position.copy(Ee(-165+65*O,135,70)),h.target=R,l.intensity=1.54+.34*Ge,h.intensity=2.32+.24*Ge,t.setPixelRatio(1),t.setSize(W,ie,!1),t.shadowMap.needsUpdate=!0;try{for(let Pe of we)Pe.visible=!1;return t.render(i,c),{image:T,side:C.side,inset:w?I.inset:I.wideInset,scale:w?I.scale:.571}}finally{for(let Pe of we)Pe.visible=!0;h.shadow.dispose(),h.shadow.map=null,b.visible=S.visible=!1}}}function pM(i,e,t,n){let s=Math.min(i.getParameter(i.MAX_RENDERBUFFER_SIZE),i.getParameter(i.MAX_TEXTURE_SIZE)),[r,o]=i.getParameter(i.MAX_VIEWPORT_DIMS);return Math.min(n,Math.sqrt(3840*2160/(e*t)),s/e,s/t,r/e,o/t)}function km(i,e){let t=62e4,n=0,s,r,o,a=0,c=0,l=0,h=0,u=0;function f(){n=l=h=u=0}function d(m,x,g,p,M){if(e){M>0&&M<100&&(n=Math.max(0,n+(M>18?3:-1)),n>26&&t>32e4&&(t=Math.max(32e4,Math.min(t,m*x*i.getPixelRatio()**2)*.8),n=0,p=!0)),p&&i.setDrawingBufferSize(m,x,Math.min(Math.max(g,1),2,Math.sqrt(t/(m*x))));return}if(p||s!==g){for(s=g,r=pM(i.getContext(),m,x,g),o=Math.min(r,Math.sqrt(58e4/(m*x)));a&&r*.84**(a-1)<=o;)a--;f(),c=500}else{if(!(M>0&&M<200)){f();return}if(c>0){c-=M;return}if(h+=M,u++,h<500)return;let v=h/u;if(h=u=0,l=v<18.5&&a?l+1:0,v>22&&r*.84**a>o)a++;else if(l>=6)a--;else return;l=0,c=1e3}let y=Math.max(o,r*.84**a);(p||y!==i.getPixelRatio())&&i.setDrawingBufferSize(m,x,y)}return{reset:f,update:d}}var{smoothstep:Bi,clamp:ll}=ot,Vm=Math.PI/180,hl=43,C2=hl*Vm;function zm({a:i,b:e},t,n){let s=e[0]-i[0],r=e[1]-i[1],o=ll(((t-i[0])*s+(n-i[1])*r)/(s*s+r*r||1),0,1);return Math.hypot(t-i[0]-s*o,n-i[1]-r*o)}function Qu(i){let{buildings:e,walkables:t,movers:n}=i.level,s=e.flatMap(g=>(i.rows.get(g.id)??[]).filter(p=>!g.arcades||g.arcades.includes(p.side)).map(p=>({...p,c:Math.cos(p.angle),s:Math.sin(p.angle)}))),r=t.filter(g=>g.a&&g.b&&g.width<=15).map(g=>({...g,ramp:Math.min(25,Math.hypot(g.a[0]-g.b[0],g.a[1]-g.b[1])/2)})),o=t.filter(g=>g.a&&g.b&&g.barrier==="crossing"),a=hl,c=1,l=0,h=16,u=0,f=!1,d=!1,m,x=0;return{turn(){u=.38},at(g,p,M,y,v,T=0,w=0,A){let R=0,S=0,b=0,I=0,C=0,P=0,N=0;for(let $ of s){let ge=(g-$.x)*$.c-(p-$.y)*$.s,ye=(g-$.x)*$.s+(p-$.y)*$.c;if(ye<=-11||ye>=15||ge<=-4||ge>=$.span+4)continue;let Q=(1-Bi(Math.abs(ge-$.span/2),Math.max(0,$.span/2-8),$.span/2+4))*Bi(ye,-11,-6),de=Q*(1-Bi(ye,1,15));R=Math.max(R,de),S=Math.max(S,Q*(1-Bi(ye,-2.5,5))),N+=ll(Math.sin(M-$.angle)*.61,-.27,.27)*de**2,P+=de**2}for(let $ of r){let ge=zm($,g,p),ye=Math.min(Math.hypot(g-$.a[0],p-$.a[1]),Math.hypot(g-$.b[0],p-$.b[1]));b=Math.max(b,(1-Bi(ge,$.width*.34,$.width))*Bi(ye,Math.min(6,$.ramp*.4),$.ramp))}for(let $ of o)I=Math.max(I,1-Bi(zm($,g,p),$.width*.45,$.width*1.8));for(let $ of n){let[ge,ye]=i.moverAt($,T);C=Math.max(C,1-Bi(Math.hypot(g-ge,p-ye),$.radius+3,$.radius+24))}b*=1-S;let V=hl-6*R-5.7*S+12*b+1.2*I,B=ot.lerp(V,Math.min(V,34),C),ee=A?(1-Bi(Math.hypot(g-A.x,p-A.y),36,72))*(1-R):0,W=ot.lerp(B,55,Math.max(w,ee)),ie=1-.077*R-.052*S+.072*b+.086*I-.075*C,Z=P?-N/P*R:0,ue=($,ge,ye,Q)=>$+ll((ge-$)*(1-Math.exp(-y*ye)),-Q*y,Q*y);if(x=m&&(Math.abs(W-m.pitch)>1.5||Math.abs(ie-m.size)>.025||Math.abs(Z-m.bias)>.045||Math.abs(S-m.inside)>.3)?x+y:0,(!m||x>=.3||w||m.indoor||v)&&(m={pitch:W,size:ie,bias:Z,inside:S,indoor:w},x=0),v)a=hl,c=1,l=0,h=16,u=0,d=!1;else if(!f)a=W,c=ie,l=0,h=16-2.9*S;else if(a=ue(a,m.pitch,5.2,13),c=ue(c,m.size,4.6,.16),h=ue(h,16-2.9*m.inside,4.1,5.5),u=Math.max(0,u-y),u>0&&R>0&&(d=!0),R||(d=!1),!u){let $=d?ll(l,-.27*R,.27*R):m.bias;l=ue(l,$,3,.22)}return f=!0,{pitch:a*Vm,size:c,bearing:M+l,centre:h}}}}function Hm(i){let e=new sn(1,1,{format:Qi,depthBuffer:!1}),t=new ho(1,1),n=new Ae,s=()=>new sn(1,1,{depthBuffer:!1}),r=s(),o=s(),a=!0,c=new k,l=new Ae,h=new ze(new vt(2,2),null);h.frustumCulled=!1;let u=(R,S={})=>new Jt({vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:R,uniforms:S,depthTest:!1,depthWrite:!1,toneMapped:!1}),f=new Ze({color:16777215,depthTest:!1,depthWrite:!1,toneMapped:!1}),d=u("uniform float flag;void main(){gl_FragColor=vec4(0.,0.,0.,flag);}",{flag:{value:0}});Object.assign(d,{stencilWrite:!0,stencilFunc:As,stencilRef:2,stencilFuncMask:2,stencilWriteMask:0,transparent:!0,blending:Ja,blendSrc:Lo,blendDst:Do,blendSrcAlpha:Do,blendDstAlpha:Lo});let m={value:e.texture},x={value:null},g=new sn(7,10,{format:No,depthBuffer:!1}),p=u(`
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
    }`,{area:m,exposed:{value:t},centre:{value:l},scale:{value:1}}),M=u(`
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
    }`,{tiles:{value:g.texture},history:{value:null},stepTime:{value:-1},opening:{value:0}}),y=new Jt({uniforms:{area:m,origin:{value:n},feedbackMap:x,edgePx:{value:1}},vertexShader:`void main(){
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
      }`,toneMapped:!1,transparent:!0,depthWrite:!1,depthFunc:xr,stencilWrite:!0,stencilRef:2,stencilFunc:Ho,stencilFuncMask:2,stencilWriteMask:2,stencilZPass:Vo});function v(R,S,b,I,C,P,N){let V=i.getContext(),B=i.getRenderTarget(),ee=S.layers.mask,W=i.autoClear,ie=B?.width??V.drawingBufferWidth,Z=B?.height??V.drawingBufferHeight,ue=ie/(S.right-S.left);c.set(b,7.7,I).project(S),l.set((c.x+1)*ie/2,(c.y+1)*Z/2);let J=Math.min(ie,Math.ceil(ue*16/64)*64),$=Math.min(Z,Math.ceil(ue*22/64)*64),ge=ot.clamp(Math.floor(l.x-J/2),0,ie-J),ye=ot.clamp(Math.floor(l.y-$/2),0,Z-$);n.set(ge,ye),l.sub(n),(J!==e.width||$!==e.height)&&(e.setSize(J,$),t.dispose(),t.image={width:J,height:$},t.needsUpdate=!0),e.viewport.set(-ge,-ye,ie,Z);try{i.autoClear=!1,i.shadowMap.needsUpdate=!1,h.material=d,d.uniforms.flag.value=0,i.render(h,S);try{i.copyFramebufferToTexture(t,n)}finally{d.uniforms.flag.value=1,i.render(h,S)}i.setRenderTarget(e),i.clear(!0,!1,!1),S.layers.set(5),R.overrideMaterial=f,i.render(R,S),R.overrideMaterial=null,S.layers.mask=ee,p.uniforms.scale.value=ue,i.setRenderTarget(g),h.material=p,i.render(h,S),M.uniforms.history.value=r.texture,M.uniforms.stepTime.value=a||P?-1:C,M.uniforms.opening.value=N,i.setRenderTarget(o),h.material=M,i.render(h,S),x.value=o.texture;let Q=r;r=o,o=Q,a=!1,i.setRenderTarget(B),y.uniforms.edgePx.value=Math.max(.93,.84*i.getPixelRatio()),S.layers.set(5),R.overrideMaterial=y,i.render(R,S)}finally{R.overrideMaterial=null,S.layers.mask=ee,i.setRenderTarget(B),i.autoClear=W}}function T(){a=!0}function w(){for(let R of[e,t,g,r,o,h.geometry,f,d,p,M,y])R.dispose();T()}function A(){if(a)return null;let R=new Uint8Array(4);return i.readRenderTargetPixels(r,0,0,1,1,R),{ratio:R[2]/255,on:!!R[1],alpha:R[3]/255}}return{draw:v,read:A,reset:T,dispose:w}}function mM(i){let{a:e,b:t,width:n,center:s,size:r}=i,o=Math.hypot(t[0]-e[0],t[1]-e[1]),a=(t[0]-e[0])/o,c=(t[1]-e[1])/o,l=(Math.abs(a)*r[0]+Math.abs(c)*r[1])/2,h,u,f=0,d=!1;function m(){h=void 0,d=!1,f=0}function x(g,p,M,y){let v=(g-s[0])*a+(p-s[1])*c,T=(g-s[0])*c-(p-s[1])*a,w=Math.abs(T),A=Math.abs(v)-l;w>=n/2+.5||A>=18?d=!1:w<=n/2&&(A<=0||h!==void 0&&Math.abs(h)-Math.abs(v)>.55*Math.abs(T-u)+1e-4)&&(d=!0),h=v,u=T;let R=d?(1-ot.smoothstep(A,6,18))*(1-ot.smoothstep(w,n/2,n/2+.5)):0;return f=M&&!y?ot.lerp(f,R,1-Math.exp(-M*15)):R,(Math.abs(R-f)<.008||A<=0&&R===1)&&(f=R),f}return{step:x,reset:m}}function Gm(i,e,t){let n=i.level.indoorCutaways?.find(d=>d.id==="complex-hall"||d.id==="arab-arcade");if(!n)return null;let s=mM(n),r=[];for(let d of n.buildingIds)e.get(d)?.traverse(m=>{m.isMesh&&m.layers.isEnabled(0)&&r.push(m)});let o=new Ze({colorWrite:!1}),a=0,c=r;function l(d){if(!!d!=!!a)for(let m of c){m.layers.set(d?2:0);let x=m.material;x.transparent=!!d,x.depthWrite=!d,x.depthFunc=d?gr:Zn,x.opacity=1,x.stencilFunc=Qr,x.stencilWriteMask=2,x.needsUpdate=!0}a=d}function h(){s.reset(),l(0)}function u(d,m,x,g){let p=s.step(d,m,x,g),M=t&&!p?1-ot.smoothstep(Math.max(Math.abs(d-t.x)-t.w/2,Math.abs(m-t.y)-t.d/2),2,15):0,y=M?t.meshes:r;y!==c&&(l(0),c=y),l(M||p)}function f(d,m,x){if(!a)return;let g=x.layers.mask,p=d.autoClear;function M(y,v){for(let T of c)Object.assign(T.material,{opacity:v,stencilFunc:y?As:Ho,stencilFuncMask:2,stencilRef:2,stencilWriteMask:y?2:0});d.render(m,x)}try{d.autoClear=!1,d.shadowMap.needsUpdate=!1,x.layers.set(2),m.overrideMaterial=o,d.render(m,x),m.overrideMaterial=null,M(!1,1-(c===r?.88:.76)*a),a<1&&M(!0,1-a)}finally{x.layers.mask=g,m.overrideMaterial=null,d.autoClear=p}}return{reset:h,draw:f,update:u,get opening(){return c===r?a:0},dispose(){o.dispose()}}}function gM(i,e){let t=new Xc({canvas:i,antialias:!0,alpha:!0,stencil:!0});t.setClearAlpha(1);let n=new Ae,s=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<600;t.outputColorSpace=gt,t.toneMapping=ic,t.toneMappingExposure=1.04,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=Ka;let r=new gs,o=new Ii(-1,1,1,-1,1,1e3),a=new hi(16771256,2.23),c=new bs(14082047,16764850,1.24),l=new Ne(16772554),h=new Ne(14082047),u=new xt;u.name="sharedRoot";let f=new hi(16773093,.54);f.position.set(-4,6,3),f.layers.enable(2),u.add(c,a,a.target,f),r.add(u),c.layers.enable(2),a.layers.enable(2);let d={value:null};a.castShadow=!0;let m=s?1024:Math.min(2048,t.capabilities.maxTextureSize),x=s?0:Math.min(8,t.capabilities.getMaxAnisotropy());a.shadow.mapSize.set(m,m),a.shadow.bias=-18e-5,a.shadow.normalBias=.12;let g=.507,p=g,M=0,y=0,v=!1,T,w=F=>Math.atan2(Math.sin(F),Math.cos(F));function A(F){v=!0,T?.turn(),p-=F*4.6/Math.max(320,i.clientWidth)}function R(F,Y,G=o.matrixWorld.elements){let fe=-Y/(G[4]*G[4]+G[6]*G[6]);return[G[0]*F+G[4]*fe,G[2]*F+G[6]*fe]}function S(){let F=o.matrixWorld.elements.slice();return(Y,G)=>R(Y,G,F)}let b=Ke.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
      vec2 texel=1.0/shadowMapSize;
      vec2 f=fract(shadowCoord.xy*shadowMapSize-0.5);
      vec2 uv=shadowCoord.xy-f*texel;
      float z=shadowCoord.z;
      shadow=mix(
        mix(texture2DCompare(shadowMap,uv,z),texture2DCompare(shadowMap,uv+vec2(texel.x,0.),z),f.x),
        mix(texture2DCompare(shadowMap,uv+vec2(0.,texel.y),z),texture2DCompare(shadowMap,uv+texel,z),f.x),f.y);
    `);function I(F){let Y=new Ht({roughness:.81,...F});return Object.assign(Y,{stencilWrite:!0,stencilWriteMask:2,stencilZPass:yh}),Y.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <color_vertex>",`
        #include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          float altitude=(instanceMatrix*vec4(position,1.)).y;
          vColor.rgb*=mix(vec3(.69,.63,.61),vec3(1.),smoothstep(.3,12.,altitude));
        #endif
      `),G.fragmentShader=G.fragmentShader.replace("#include <shadowmap_pars_fragment>",b),Y.vertexColors&&(G.uniforms.bisque=d,G.vertexShader=`varying vec3 clayPoint;
`+G.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          #ifdef USE_INSTANCING
            clayPoint=(instanceMatrix*vec4(transformed,1.)).xyz;
          #else
            clayPoint=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
          #endif
        `),G.fragmentShader=`varying vec3 clayPoint; uniform sampler2D bisque;
`+G.fragmentShader.replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          vec3 grain=texture2D(bisque,(clayPoint.xz+clayPoint.y*vec2(.37,.83))/34.).rgb-vec3(.5,.5,.546);
          normal=normalize(normal+mat3(viewMatrix)*vec3(grain.x,.36*grain.x+.78*grain.y,grain.y)*.23);
          diffuseColor.rgb*=1.+.57*grain.b;
          roughnessFactor=clamp(roughnessFactor+.18*grain.b,.22,1.);
        `))},Y}let C,P,N=null,V=null,B=0,ee,W,ie;function Z(F){!F||F.done||(F.done=!0,F.hall?.dispose(),F.solid?.dispose?.(),F.solid?.places.clear(),Dr(F.root,F.art,F.prints,...F.portraits.values()),F.stamps?.clear())}function ue(){V&&(++B,Z(V),V=null)}function J(){ue(),Z(N),N=null,ee=W=ie=null,t.renderLists.dispose(),Ee.dispose(),tt.hidden=!0}function $(){if(N||!C?.failure)return;let F=u.getObjectByName("Ah Qing");F&&Dr(F),C.dispose(),C=P=null}async function ge(F){if(ue(),N?.game.level.id===F.level.id)return!0;let Y=Fm(F.level),G=++B;if($(),!C){C=new Ni;let ae=d.value=C.texture("bisque");ae.colorSpace=Qn,ae.anisotropy=1,ae.wrapS=ae.wrapT=gn,C.model("qing",oe=>{P=Mp(u,oe,n)})}let fe=new xt;fe.name="chapterRoot";let L=new Lr(F.level,C,()=>G===B,e),se={chapter:Y,game:F,root:fe,art:L,stamps:new Map,portraits:new Map,choices:new Map};V=se;try{se.animateCrowd=Ap(fe,F,L,Y.crowdOptions);let ae=await Y.loadScene({root:fe,game:F,art:L,renderer:t,solarSlope:n,material:I});return L.live()?(se.solid=ae,se.hall=Gm(F,ae.places,ae.canopy),await L.ready(),L.live()?(x>1&&fe.traverse(oe=>{let ce=oe.material?.map;ce?.generateMipmaps&&ce.colorSpace===gt&&ce.anisotropy<x&&(ce.anisotropy=x)}),V=null,Z(N),N=se,ee=F,W=se.solid,T=Qu(ee),ie=se.animateCrowd,r.add(fe),we(),!0):!1):(ae?.dispose?.(),!1)}catch(ae){if(Z(se),G!==B)return!1;throw V=null,$(),ae}}let ye=new Map;function Q(F,Y){let{poses:G,special:fe}=N.chapter.postcards,L=fe(Y);if(L)return L;let ae=G[F].filter(ce=>ce!==ye.get(F)),oe=ae[crypto.getRandomValues(new Uint32Array(1))[0]%ae.length];return ye.set(F,oe),oe}function de(F){return!!N?.choices.get(F.id)?.image}async function _e(F,Y={}){let G=N,fe=be(G);if(!F)return fe;G.choices.has(F.id)||G.choices.set(F.id,{name:Q(F.id,Y)});let L=G.choices.get(F.id),{name:se}=L;if(!G.portraits.has(se)){let he=new Ni({images:[se]},()=>!G.done);G.portraits.set(se,he),he.load(se+".webp")}let ae=G.portraits.get(se),oe=ae.ready().catch(he=>{if(!ae.live())return!1;throw G.portraits.delete(se),ae.dispose(),he}),[ce]=await Promise.all([fe,oe]);return!ce||!ae.live()||G.choices.get(F.id)!==L?!1:(L.image=ae.load(se+".webp"),!0)}function be(F){if(F.preparing)return F.preparing;let{art:Y,game:G}=F,fe=F.prints=new Ni({images:[...C.group.images,...Y.group.images]},()=>!F.done);return F.preparing=(async()=>{let L=Om(fe,G,F.chapter.postcards);return F.lettering=fe.load("lettering.webp"),await Promise.all([fe.ready(),document.fonts.load("36px Signature").catch(()=>{})]),fe.live()?(F.capture=Bm(r,F.root,t,F.solid,G,Y,F.chapter.postcards,fe),F.stamps=L,!0):!1})().catch(L=>{if(fe.dispose(),F.preparing=F.prints=null,F.done)return!1;throw L}),F.preparing}function we(){N?.choices.clear(),g=p=ee?.level.start.facing??.507,ee&&(T=Qu(ee)),M=y=0,v=!1,_.reset(),ne=K=0,ve=H=te=void 0,t.shadowMap.needsUpdate=!0,t.autoClear=!0,N?.hall?.reset(),Ge=null,Ee.reset(),tt.hidden=!0,ke.visible=Fe.visible=!1,U=null}let Ee=Hm(t),Ge;function O(){t.render(r,o);let F=N?.hall;F?.draw(t,r,o),Ge&&F?.opening!==1?Ee.draw(r,o,...Ge,F?.opening||0):Ee.reset()}let Oe=new Io,Pe=new Nn(new k(0,1,0),0),Te=new k,Ce=new k(.5,1.12,.9).normalize().multiplyScalar(455);function Je(F,Y,G){let fe=new ze(new Ki(F,Y,48),new Ze({color:G}));return fe.rotation.x=-Math.PI/2,u.add(fe),fe}let Fe=Je(2.9,3.6,16776698),ke=Je(6,7,16731174),pt=Je(5.65,7.35,16774873);for(let[F,Y]of[pt,ke].entries())Y.geometry.setIndex(Array.from(Y.geometry.index.array).filter((G,fe)=>Math.floor(fe/6)%3!==0)),Object.assign(Y.material,{transparent:!0,depthTest:!1,depthWrite:!1}),Y.renderOrder=100+F;ke.add(pt),pt.rotation.x=0;let tt=document.getElementById("pin");tt.innerHTML=`<svg viewBox="0 0 47 55">
    <path d="M7 50L6 5Q15 0 24 4T43 5L36 17L44 29Q31 32 22 28T7 29Z" fill="#cf452c" stroke="#fff5d5" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M7 50L6 6" stroke="#91532c" stroke-width="2.1" stroke-linecap="round"/>
    <text x="22" y="23" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="20" fill="#fff8da"></text>
  </svg>`;let D=tt.querySelector("text"),_=km(t,s),H,te,ne,K,ve,U;function z(F){U={stop:F,until:performance.now()+650}}function j(F,Y,G,fe,L,se,ae,oe=0,ce=!1,he=performance.now()){let xe=i.clientWidth,Me=i.clientHeight;if(!xe||!Me||!N)return;if(oe>=1){Ee.reset(),Ge=null,W.cull(o);let Ie=N.capture(F,N.choices.get(ee.lastStop(F).id).image,Me>xe);return M=ne=K=0,{...Ie,lettering:N.lettering}}_.update(xe,Me,devicePixelRatio,ne!==xe||K!==Me,M&&!oe?he-M:0);let Be=[F.startMinute,F.visualTime??F.t,F.elapsed??0,Y,G,oe,fe,se].join(",");if(t.shadowMap.needsUpdate=ve!==Be||ne!==xe||K!==Me,ve=Be,ne!==xe||K!==Me){ne=xe,K=Me;let Ie=Math.max(174,46*Me/xe+74);Object.assign(a.shadow.camera,{left:-Ie,right:Ie,top:Ie,bottom:-Ie,near:1,far:950}),a.shadow.camera.updateProjectionMatrix()}let[Ue,je]=ee.light(F.startMinute,F.visualTime??F.t),{high:$e,u:en}=ee.solar(F.startMinute,F.visualTime??F.t);a.color.setHex(en<.5?16762499:16754277).lerp(l,$e),a.intensity=2.22+1.05*$e,c.color.setHex(13159679).lerp(h,$e),a.target.position.set(Y,0,G),a.position.set(-Ue,ee.unitHeight,-je).normalize().multiplyScalar(450).add(a.target.position);let Qe=M?Math.min(.066,(he-M)/1e3):0;M=he,y+=Qe;let qe=w(p-g)*(1-Math.exp(-Qe*(v?19:3.9)));g+=v?qe:ot.clamp(qe,-Qe*3.7,Qe*3.7),oe||N.hall?.update(Y,G,Qe,ce);let St=F.stage===ee.quota?ee.level.finaleStop:null,rt=T.at(Y,G,g,Qe,ce,F.elapsed??F.t/ee.speed,N.hall?.opening,St),wt=rt.bearing,Pt=oe&&W.places.get(ee.lastStop(F).postcard.building),[rn,Dt,lt]=oe?[Pt.position.x,Pt.position.z,Pt.rotation.y]:[Y,G,wt],Ut=wt+oe*Math.atan2(Math.sin(lt-wt),Math.cos(lt-wt)),tn=Math.max(65,Math.min(s?136:160,98*xe/Me))*rt.size*1.06,hn=Pt?.userData,Wt=oe?ot.lerp(tn,Math.max(hn.width*1.16,hn.height*1.6*xe/Me),oe):tn;o.left=-Wt/2,o.right=Wt/2,o.top=Wt*Me/xe/2,o.bottom=-o.top,o.updateProjectionMatrix();let ni=Te.set(Y+(rn-Y)*oe,ot.lerp(rt.centre,oe?hn.height*.5:rt.centre,oe),G+(Dt-G)*oe),Hn=ot.lerp(rt.pitch,.7,oe);W.updateMovers(F.elapsed??F.t/ee.speed,Y,G),Ge=oe?null:[Y,G,Qe,ce],Ce.set(Math.sin(Ut),Math.tan(Hn),Math.cos(Ut)).normalize().multiplyScalar(455),o.position.copy(ni).add(Ce),o.lookAt(ni),o.updateMatrixWorld();let E=Math.cos(wt),re=Math.sin(wt);if(wt!==te||H!==F.stage){let{minX:Ie,maxX:De,minY:He,maxY:We}=ee.level.bounds,Ve=De-Ie,nt=We-He,ut=Math.min(354/(Math.abs(E)*Ve+Math.abs(re)*nt),301/(Math.abs(re)*Ve+Math.abs(E)*nt)),Et=document.getElementById("mini");Et.firstElementChild?.setAttribute("transform","translate(205 177) scale("+ut+") matrix("+[E,re,-re,E,0,0]+") translate("+[-(Ie+De)/2,-(He+We)/2]+")");let _t="rotate("+-wt*180/Math.PI+") scale("+(s?.74:.61)/ut+")";for(let ft of Et.querySelectorAll(".bearing"))ft.setAttribute("transform",_t)}H=F.stage,te=wt,ie(ce?0:y,Y,G,Math.hypot(o.right,o.top*1.4)+30,oe,F.elapsed??F.t/ee.speed,o);let{targeted:pe,sip:me}=W.serve(F,Ut,Hn,ce?0:y,ae),le=ce&&me?.5:me;n.set(Ue/ee.unitHeight,je/ee.unitHeight);let Se=F.lit??ee.exposed(F.startMinute,F.t,Y,G,void 0,F.elapsed);P(Y,G,fe,L,se*(1-oe),ce?0:y,Se&&F.heat>28,F.brisk,le,Se);let Re=F.overview?null:ee.target(F);if(Fe.visible=!!ae&&!pe&&Math.hypot(ae[0]-Y,ae[1]-G)>15&&!oe&&(!Re||Math.hypot(ae[0]-Re.x,ae[1]-Re.y)>Re.radius),ae&&Fe.position.set(ae[0],.12,ae[1]),ke.visible=!1,Re&&!oe){let[Ie,De]=ee.point(Re);ke.position.set(Ie,.1,De),Te.set(Ie,.1,De).project(o);let He=U?.stop===Re?(U.until-he)/650:0;ke.scale.setScalar(He>0&&!ce?1+.22*Math.sin(Math.PI*He):1),ke.material.color.setHex(He>0?16763702:16731174);let We=(1+Te.x)*xe/2,Ve=(1-Te.y)*Me/2;ke.visible=We>=0&&We<=xe&&Ve>=0&&Ve<=Me;let nt=We>xe-42,ut=Ve<54,Et=ot.clamp(We,10,xe-10),_t=ot.clamp(Ve,6,Me-6),ft="scale("+(nt?-1:1)+","+(ut?-1:1)+")";tt.style.transform="translate("+(Et-6)+"px,"+(_t-50)+"px) "+ft+" rotate(-4deg)",D.style.transform=ft;let Xe=ee.marker(Re,F.stage);D.textContent!==Xe&&(D.textContent=Xe)}tt.hidden=!ke.visible,W.projectShade(Ue,je),W.cull(o),O()}function X([F,Y]){return Te.set(F,0,Y).project(o),Math.abs(Te.x)<=1&&Math.abs(Te.y)<=1&&Math.abs(Te.z)<=1}function q(F,Y,G){let fe=i.getBoundingClientRect(),L=F-fe.left,se=Y-fe.top;if(L<0||L>ne||se<0||se>K)return null;let ae=tt.hidden?null:ee.target(G);if(ae&&tt.contains(document.elementFromPoint(F,Y)))return ee.point(ae);Oe.setFromCamera({x:L/ne*2-1,y:1-se/K*2},o);let oe=(o.right-o.left)/ne;if(G.rest>0){let Me=u.getObjectByName("tumbler");if(Me.visible&&Oe.ray.distanceToPoint(Me.getWorldPosition(Te))<=22*oe)return ee.position(G)}let ce=W.drinkTarget(Oe.ray,oe,G);if(ce)return ce;if(Oe.ray.intersectPlane(Pe,Te),ae&&Math.hypot(Te.x-ae.x,Te.z-ae.y)<=ae.radius)return ee.point(ae);if(ee.walkable([Te.x,Te.z]))return[Te.x,Te.z];let he=ae&&W.places.get(ae.postcard.building);if(he&&!N.hall?.opening&&Oe.intersectObject(he,!0).length)return ee.point(ae);let xe=W.isObject3D&&Oe.intersectObject(W,!1)[0];return xe&&Math.hypot(L-ne/2,se-K/2)>7/oe?[xe.point.x,xe.point.z]:[Te.x,Te.z]}return i.addEventListener?.("webglcontextlost",F=>{F.preventDefault(),Ee.dispose(),W?.releaseShade?.(),ne=K=0,ve=void 0}),i.addEventListener?.("webglcontextrestored",()=>{ne=K=0,ve=void 0,t.shadowMap.needsUpdate=!0}),{draw:j,pick:q,highlight:z,visible:X,orbit:A,direction:R,steeringFrame:S,loadChapter:ge,preparePhotos:_e,portraitReady:de,cancelLoading:ue,unloadChapter:J,reset:we,stride:Yh,lost:()=>!!t.getContext()?.isContextLost?.(),get stamps(){return N?.stamps},get createSoundscape(){return N?.chapter.createSoundscape},get photosReady(){return!!N?.capture}}}return Zm(xM);})();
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
