(()=>{var cp=0,Zh=1,hp=2;var er=1,up=2,Jr=3,Zn=0,mn=1,Le=2,nr=0,jr=1,$h=2,Jh=3,jh=4,Fl=5;var ir=100,fp=101,dp=102,pp=103,mp=104,gp=200,Ul=201,xp=202,_p=203,Qh=204,eo=205,yp=206,vp=207,Mp=208,bp=209,Sp=210,wp=211,Ep=212,Tp=213,Ap=214,hl=0,ul=1,fl=2,Fr=3,dl=4,pl=5,ml=6,gl=7,tu=0,Rp=1,Cp=2,Ci=0,eu=1,nu=2,iu=3,no=4,su=5,ru=6,au=7,Uh="attached",Ip="detached",ou=300,sr=301,Qr=302,Ol=303,zl=304,fi=1e3,Pn=1001,Ur=1002,Ke=1003,Bl=1004;var rr=1005;var nn=1006,ta=1007;var $n=1008;var Fn=1009,lu=1010,cu=1011,ea=1012,kl=1013,di=1014,Gn=1015,pi=1016,Hl=1017,Gl=1018,ar=1020,hu=35902,uu=35899,fu=1021,du=1022,Jn=1023,qi=1026,ns=1027,Vl=1028,Wl=1029,bs=1030,Xl=1031;var ql=1033,io=33776,so=33777,ro=33778,ao=33779,Yl=35840,Kl=35841,Zl=35842,$l=35843,Jl=36196,jl=37492,Ql=37496,tc=37488,ec=37489,oo=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,yc=36495,vc=36283,Mc=36284,lo=36285,bc=36286;var Gs=2300,Vs=2301,ll=2302,Oh=2303,zh=2400,Bh=2401,kh=2402,Pp=2500;var pu=0,co=1,na=2,Lp=3200;var Sc=0,Np=1,is="",qe="srgb",Rn="srgb-linear",Da="linear",Ce="srgb";var cl=7680;var Dp=519,Fp=512,Up=513,Op=514,mu=515,zp=516,Bp=517,gu=518,xu=519,_u=35044;var yu="300 es",Kn=2e3,Or=2001;function ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=zr("canvas");return i.style.display="block",i}var yd={},Br=null;function Fa(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function Hp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Hp(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Hp(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hs(...i){let t=i.join(" ");t in yd||(yd[t]=!0,Vt(...i))}function Gp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vp={[hl]:hl,[fl]:ml,[dl]:dl,[Fr]:pl,[ul]:ul,[ml]:fl,[gl]:gl,[pl]:Fr},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=1234567,La=Math.PI/180,Ws=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function vu(i,t){return(i%t+t)%t}function sg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function rg(i,t,e){return i!==t?(e-i)/(t-i):0}function Na(i,t,e){return(1-e)*i+e*t}function ag(i,t,e,n){return Na(i,t,1-Math.exp(-e*n))}function og(i,t=1){return t-Math.abs(vu(i,t*2)-t)}function lg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ug(i,t){return i+Math.random()*(t-i)}function fg(i){return i*(.5-Math.random())}function dg(i){i!==void 0&&(vd=i);let t=vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pg(i){return i*La}function mg(i){return i*Ws}function gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _g(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bu(i,t){if(t.constructor===Float32Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Su(i,t){if(t.constructor===Float32Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ec={DEG2RAD:La,RAD2DEG:Ws,generateUUID:Ii,clamp:ce,euclideanModulo:vu,mapLinear:sg,inverseLerp:rg,lerp:Na,damp:ag,pingpong:og,smoothstep:lg,smootherstep:cg,randInt:hg,randFloat:ug,randFloatSpread:fg,seededRandom:dg,degToRad:pg,radToDeg:mg,isPowerOfTwo:gg,ceilPowerOfTwo:xg,floorPowerOfTwo:Mu,setQuaternionFromProperEuler:_g,normalize:Su,denormalize:bu},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new O,Md=new ze,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],E=s[4],b=s[7],R=s[2],C=s[5],_=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*m+o*E+l*C,r[6]=a*g+o*b+l*_,r[1]=c*x+h*y+u*R,r[4]=c*m+h*E+u*C,r[7]=c*g+h*b+u*_,r[2]=f*x+d*y+p*R,r[5]=f*m+d*E+p*C,r[8]=f*g+d*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new te,bd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yg(){let i={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rn]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:bd,fromXYZ:Sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ue=yg();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vr===void 0&&(vr=zr("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vg=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Mg=0,fh=new O,sn=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=nn,a=$n,o=Jn,l=Fn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ii(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ou;sn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(d+1)/2,R=(g+1)/2,C=(h+f)/4,_=(u+x)/4,M=(p+m)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=C/n,r=_/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ua=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,Sg)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),hs.crossVectors(n,Un),hs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),hs.crossVectors(n,Un)),hs.normalize(),Oo.crossVectors(Un,hs),s[0]=hs.x,s[4]=Oo.x,s[8]=Un.x,s[1]=hs.y,s[5]=Oo.y,s[9]=Un.y,s[2]=hs.z,s[6]=Oo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],E=n[7],b=n[11],R=n[15],C=s[0],_=s[4],M=s[8],D=s[12],A=s[1],P=s[5],F=s[9],q=s[13],L=s[2],$=s[6],it=s[10],K=s[14],ft=s[3],V=s[7],Z=s[11],ut=s[15];return r[0]=a*C+o*A+l*L+c*ft,r[4]=a*_+o*P+l*$+c*V,r[8]=a*M+o*F+l*it+c*Z,r[12]=a*D+o*q+l*K+c*ut,r[1]=h*C+u*A+f*L+d*ft,r[5]=h*_+u*P+f*$+d*V,r[9]=h*M+u*F+f*it+d*Z,r[13]=h*D+u*q+f*K+d*ut,r[2]=p*C+x*A+m*L+g*ft,r[6]=p*_+x*P+m*$+g*V,r[10]=p*M+x*F+m*it+g*Z,r[14]=p*D+x*q+m*K+g*ut,r[3]=y*C+E*A+b*L+R*ft,r[7]=y*_+E*P+b*$+R*V,r[11]=y*M+E*F+b*it+R*Z,r[15]=y*D+E*q+b*K+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,E=o*d-c*u,b=o*f-l*u,R=a*d-c*h,C=a*f-l*h,_=a*u-o*h;return e*(x*y-m*E+g*b)-n*(p*y-m*R+g*C)+s*(p*E-x*R+g*_)-r*(p*b-x*C+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-n*a,E=e*l-s*a,b=e*c-r*a,R=n*l-s*o,C=n*c-r*o,_=s*c-r*l,M=h*x-u*p,D=h*m-f*p,A=h*g-d*p,P=u*m-f*x,F=u*g-d*x,q=f*g-d*m,L=y*q-E*F+b*P+R*A-C*D+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/L;return t[0]=(o*q-l*F+c*P)*$,t[1]=(s*F-n*q-r*P)*$,t[2]=(x*_-m*C+g*R)*$,t[3]=(f*C-u*_-d*R)*$,t[4]=(l*A-a*q-c*D)*$,t[5]=(e*q-s*A+r*D)*$,t[6]=(m*b-p*_-g*E)*$,t[7]=(h*_-f*b+d*E)*$,t[8]=(a*F-o*A+c*M)*$,t[9]=(n*A-e*F-r*M)*$,t[10]=(p*C-x*b+g*y)*$,t[11]=(u*b-h*C-d*y)*$,t[12]=(o*D-a*P-l*M)*$,t[13]=(e*P-n*D+s*M)*$,t[14]=(x*E-p*R-m*y)*$,t[15]=(h*R-u*E+f*y)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,E=l*h,b=l*u,R=n.x,C=n.y,_=n.z;return s[0]=(1-(x+g))*R,s[1]=(d+b)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(d-b)*C,s[5]=(1-(f+g))*C,s[6]=(m+y)*C,s[7]=0,s[8]=(p+E)*_,s[9]=(m-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Or)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Or)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mr=new O,li=new kt,bg=new O(0,0,0),Sg=new O(1,1,1),hs=new O,Oo=new O,Un=new O,wd=new kt,Ed=new ze,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wg=0,Td=new O,br=new ze,Bi=new kt,zo=new O,Sa=new O,Eg=new O,Tg=new ze,Ad=new O(1,0,0),Rd=new O(0,1,0),Cd=new O(0,0,1),Id={type:"added"},Ag={type:"removed"},Sr={type:"childadded",child:null},dh={type:"childremoved",child:null},Ae=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new hn,n=new ze,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new te}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Rd,t)}rotateZ(t){return this.rotateOnAxis(Cd,t)}translateOnAxis(t,e){return Td.copy(t).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Rd,t)}translateZ(t){return this.translateOnAxis(Cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Sa,zo,this.up):Bi.lookAt(zo,Sa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Bi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ag),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Tg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new O(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=vu(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ue.workingToColorSpace(Mn.copy(this),t),Math.round(ce(Mn.r*255,0,255))*65536+Math.round(ce(Mn.g*255,0,255))*256+Math.round(ce(Mn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=qe){ue.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(Bo);let n=Na(us.h,Bo.h,e),s=Na(us.s,Bo.s,e),r=Na(us.l,Bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Pt;Pt.NAMES=Wp;var Oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new O,ki=new O,mh=new O,Hi=new O,wr=new O,Er=new O,Pd=new O,gh=new O,xh=new O,_h=new O,yh=new Pe,vh=new Pe,Mh=new Pe,gs=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),ki.subVectors(n,e),mh.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(ki),l=ci.dot(mh),c=ki.dot(ki),h=ki.dot(mh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yh.setScalar(0),vh.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),Mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),ki.subVectors(t,e),ci.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,n),Er.subVectors(r,n),gh.subVectors(t,n);let l=wr.dot(gh),c=Er.dot(gh);if(l<=0&&c<=0)return e.copy(n);xh.subVectors(t,s);let h=wr.dot(xh),u=Er.dot(xh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(wr,a);_h.subVectors(t,r);let d=wr.dot(_h),p=Er.dot(_h);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Er,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Pd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Pd,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(wr,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),Ho.subVectors(this.max,wa),Tr.subVectors(t.a,wa),Ar.subVectors(t.b,wa),Rr.subVectors(t.c,wa),fs.subVectors(Ar,Tr),ds.subVectors(Rr,Ar),Os.subVectors(Tr,Rr);let e=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Os.z,Os.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Os.z,0,-Os.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Os.y,Os.x,0];return!bh(e,Tr,Ar,Rr,Ho)||(e=[1,0,0,0,1,0,0,0,1],!bh(e,Tr,Ar,Rr,Ho))?!1:(Go.crossVectors(fs,ds),e=[Go.x,Go.y,Go.z],bh(e,Tr,Ar,Rr,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new O,new O,new O,new O,new O,new O,new O,new O],hi=new O,ko=new Bn,Tr=new O,Ar=new O,Rr=new O,fs=new O,ds=new O,Os=new O,wa=new O,Ho=new O,Go=new O,zs=new O;function bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new O,Vo=new Kt,Cg=0,jt=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Su(t,this.array)}};var za=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ig=new Bn,Ea=new O,Sh=new O,bn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ig.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(Sh)),this.expandByPoint(Ea.copy(t.center).sub(Sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pg=0,Yn=new kt,wh=new Ae,Cr=new O,On=new Bn,Ta=new Bn,cn=new O,fe=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ng(t)?Ba:za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return wh.lookAt(t),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(On.min,Ta.min),On.expandByPoint(cn),cn.addVectors(On.max,Ta.max),On.expandByPoint(cn)):(On.expandByPoint(Ta.min),On.expandByPoint(Ta.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Cr.fromBufferAttribute(t,c),cn.add(Cr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,l[D]=new O;let h=new O,u=new O,f=new O,d=new Kt,p=new Kt,x=new Kt,m=new O,g=new O;function y(D,A,P){c[D]=c[A]=c[P]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[D].add(m),o[A].add(m),o[P].add(m),l[D].add(g),l[A].add(g),l[P].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,A=E.length;D<A;++D){let P=E[D],F=P.start,q=P.count;for(let L=F,$=F+q;L<$;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new O,R=new O,C=new O,_=new O;function M(D){C.fromBufferAttribute(s,D),_.copy(C);let A=o[D];b.copy(A),b.sub(C.multiplyScalar(C.dot(A))).normalize(),R.crossVectors(_,A);let F=R.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,F)}for(let D=0,A=n.count;D<A;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new jt(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ld(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new O,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Su(t,this.data.array)}},Eh=new O,Lg=new O,Ng=new te,ui=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Eh.subVectors(n,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ng.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dg=0,Ln=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=jr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=eo,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new O,Th=new O,Wo=new O,Xo=new O,xs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Th.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Th).addScaledVector(Wo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,E=n.z-a.z,b=Math.abs(l),R=Math.abs(c),C=Math.abs(h),_,M,D,A,P,F,q,L,$,it,K,ft;if(b>=R&&b>=C?(D=l,F=u,$=p,ft=g,l>=0?(_=c,M=h,A=f,P=d,q=x,L=m,it=y,K=E):(_=h,M=c,A=d,P=f,q=m,L=x,it=E,K=y)):R>=C?(D=c,F=f,$=x,ft=y,c>=0?(_=h,M=l,A=d,P=u,q=m,L=p,it=E,K=g):(_=l,M=h,A=u,P=d,q=p,L=m,it=g,K=E)):(D=h,F=d,$=m,ft=E,h>=0?(_=l,M=c,A=u,P=f,q=p,L=x,it=g,K=y):(_=c,M=l,A=f,P=u,q=x,L=p,it=y,K=g)),D===0)return null;let V=_/D,Z=M/D,ut=1/D,Et=A-V*F,Tt=P-Z*F,lt=q-V*$,xt=L-Z*$,At=it-V*ft,Lt=K-Z*ft,bt=At*xt-Lt*lt,qt=Et*Lt-Tt*At,we=lt*Tt-xt*Et;if(s){if(bt<0||qt<0||we<0)return null}else if((bt<0||qt<0||we<0)&&(bt>0||qt>0||we>0))return null;let Wt=bt+qt+we;if(Wt===0)return null;let pe=ut*(bt*F+qt*$+we*ft);return(Wt>0?pe<0:pe>0)?null:this.at(pe/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nd=new kt,Bs=new xs,qo=new bn,Dd=new O,Yo=new O,Ko=new O,Zo=new O,Ah=new O,$o=new O,Fd=new O,Jo=new O,Qt=class extends Ae{constructor(t=new fe,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ah.fromBufferAttribute(u,t),a?$o.addScaledVector(Ah,h):$o.addScaledVector(Ah.sub(e),h))}e.add($o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(qo.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(qo,Dd)===null||Bs.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,R=E;b<R;b+=3){let C=o.getX(b),_=o.getX(b+1),M=o.getX(b+2);s=jo(this,g,t,n,c,h,u,C,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=jo(this,a,t,n,c,h,u,y,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,R=E;b<R;b+=3){let C=b,_=b+1,M=b+2;s=jo(this,g,t,n,c,h,u,C,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,E=m+1,b=m+2;s=jo(this,a,t,n,c,h,u,y,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Fg(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zn,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function jo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Yo),i.getVertexPosition(l,Ko),i.getVertexPosition(c,Zo);let h=Fg(i,t,e,n,Yo,Ko,Zo,Fd);if(h){let u=new O;gs.getBarycoord(Fd,Yo,Ko,Zo,u),s&&(h.uv=gs.getInterpolatedAttribute(s,o,l,c,u,new Kt)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,l,c,u,new Kt)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};gs.getNormal(Yo,Ko,Zo,f.normal),h.face=f,h.barycoord=u}return h}var Aa=new Pe,Ud=new Pe,Od=new Pe,Ug=new Pe,zd=new kt,Qo=new O,Rh=new bn,Bd=new kt,Ch=new xs,Yi=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rh.copy(this.boundingSphere),Rh.applyMatrix4(s),t.ray.intersectsSphere(Rh)!==!1&&(Bd.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ch)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,t),Od.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Aa.copy(e),e.set(0,0,0,0)):(Aa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Od.getComponent(r);if(a!==0){let o=Ud.getComponent(r);zd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ug.copy(Aa).applyMatrix4(zd),a)}}return e.isVector4&&(e.w=Aa.w),e.applyMatrix4(this.bindMatrixInverse)}},Ti=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,h=Ke,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new kt,Og=new kt,Ki=class i{constructor(t=[],e=[]){this.uuid=Ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Og;kd.multiplyMatrices(o,e[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Xr(e,t,t,Jn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Ti),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},kn=class extends jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new kt,Hd=new kt,tl=[],Gd=new Bn,zg=new kt,Ra=new Qt,Ca=new bn,Nn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Gd.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Ca.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),t.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Hd.multiplyMatrices(n,Ir),Ra.matrixWorld=Hd,Ra.raycast(t,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Vl,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new bn,Bg=new Kt(.5,.5),el=new O,_s=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,g-p,R-y).normalize(),s[1].setComponents(c+a,d+h,g+p,R+y).normalize(),s[2].setComponents(c+o,d+u,g+x,R+E).normalize(),s[3].setComponents(c-o,d-u,g-x,R-E).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,R-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,R-b).normalize(),e===Kn)s[5].setComponents(c+l,d+f,g+m,R+b).normalize();else if(e===Or)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Bg.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(el.x=s.normal.x>0?t.max.x:t.min.x,el.y=s.normal.y>0?t.max.y:t.min.y,el.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new kt,vl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ys=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ml=new O,bl=new O,Wd=new kt,Ia=new xs,nl=new bn,Ih=new O,Xd=new O,qs=class extends Ae{constructor(t=new fe,e=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ml.fromBufferAttribute(e,s-1),bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(bl);t.setAttribute("lineDistance",new Yt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,t.ray.intersectsSphere(nl)===!1)return;Wd.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Wd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),E=il(this,t,Ia,l,g,y,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=il(this,t,Ia,l,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=il(this,t,Ia,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=il(this,t,Ia,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function il(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ml.fromBufferAttribute(o,s),bl.fromBufferAttribute(o,r),e.distanceSqToSegment(Ml,bl,Ih,Xd)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ih);if(!(c<t.near||c>t.far))return{distance:c,point:Xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qd=new O,Yd=new O,Ys=class extends qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qd.fromBufferAttribute(e,s),Yd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qd.distanceTo(Yd);t.setAttribute("lineDistance",new Yt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ka=class extends qs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},qr=class extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kd=new kt,Hh=new xs,sl=new bn,rl=new O,Ks=class extends Ae{constructor(t=new fe,e=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Kd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(Kd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);rl.fromBufferAttribute(u,m),Zd(rl,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)rl.fromBufferAttribute(u,p),Zd(rl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(i,t,e,n,s,r,a){let o=Hh.distanceSqToPoint(i);if(o<e){let l=new O;Hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ha=class extends sn{constructor(t=[],e=sr,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zs=class extends sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends sn{constructor(t,e,n=di,s,r,a,o=Ke,l=Ke,c,h=qi,u=1){if(h!==qi&&h!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends Zi{constructor(t,e=di,n=sr,s,r,a=Ke,o=Ke,l,c=qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function p(x,m,g,y,E,b,R,C,_,M,D){let A=b/_,P=R/M,F=b/2,q=R/2,L=C/2,$=_+1,it=M+1,K=0,ft=0,V=new O;for(let Z=0;Z<it;Z++){let ut=Z*P-q;for(let Et=0;Et<$;Et++){let Tt=Et*A-F;V[x]=Tt*y,V[m]=ut*E,V[g]=L,c.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[g]=C>0?1:-1,h.push(V.x,V.y,V.z),u.push(Et/_),u.push(1-Z/M),K+=1}}for(let Z=0;Z<M;Z++)for(let ut=0;ut<_;ut++){let Et=f+ut+$*Z,Tt=f+ut+$*(Z+1),lt=f+(ut+1)+$*(Z+1),xt=f+(ut+1)+$*Z;l.push(Et,Tt,xt),l.push(Tt,lt,xt),ft+=6}o.addGroup(d,ft,D),d+=ft,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wa=class i extends fe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=s+1,m=new O,g=new O;for(let y=0;y<=p;y++){let E=0,b=0,R=0,C=0;if(y<=n){let D=y/n,A=D*Math.PI/2;b=-h-t*Math.cos(A),R=t*Math.sin(A),C=-t*Math.cos(A),E=D*u}else if(y<=n+r){let D=(y-n)/r;b=-h+D*e,R=t,C=0,E=u+D*f}else{let D=(y-n-r)/n,A=D*Math.PI/2;b=h+t*Math.sin(A),R=t*Math.cos(A),C=t*Math.sin(A),E=u+f+D*u}let _=Math.max(0,Math.min(1,E/d)),M=0;y===0?M=.5/s:y===p&&(M=-.5/s);for(let D=0;D<=s;D++){let A=D/s,P=A*Math.PI*2,F=Math.sin(P),q=Math.cos(P);g.x=-R*q,g.y=b,g.z=R*F,o.push(g.x,g.y,g.z),m.set(-R*q,C,R*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,_)}if(y>0){let D=(y-1)*x;for(let A=0;A<s;A++){let P=D+A,F=D+A+1,q=y*x+A,L=y*x+A+1;a.push(P,F,q),a.push(F,L,q)}}}this.setIndex(a),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vs=class i extends fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class i extends fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function y(){let b=new O,R=new O,C=0,_=(e-t)/n;for(let M=0;M<=r;M++){let D=[],A=M/r,P=A*(e-t)+t;for(let F=0;F<=s;F++){let q=F/s,L=q*l+o,$=Math.sin(L),it=Math.cos(L);R.x=P*$,R.y=-A*n+m,R.z=P*it,u.push(R.x,R.y,R.z),b.set($,_,it).normalize(),f.push(b.x,b.y,b.z),d.push(q,1-A),D.push(p++)}x.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let A=x[D][M],P=x[D+1][M],F=x[D+1][M+1],q=x[D][M+1];(t>0||D!==0)&&(h.push(A,P,q),C+=3),(e>0||D!==r-1)&&(h.push(P,F,q),C+=3)}c.addGroup(g,C,0),g+=C}function E(b){let R=p,C=new Kt,_=new O,M=0,D=b===!0?t:e,A=b===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let L=F/s*l+o,$=Math.cos(L),it=Math.sin(L);_.x=D*it,_.y=m*A,_.z=D*$,u.push(_.x,_.y,_.z),f.push(0,A,0),C.x=$*.5+.5,C.y=it*.5*A+.5,d.push(C.x,C.y),p++}for(let F=0;F<s;F++){let q=R+F,L=P+F;b===!0?h.push(L,L+1,q):h.push(L+1,L,q),M+=3}c.addGroup(g,M,b===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Kt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function wu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $d=new O,Jd=new O,Ph=new wu,Lh=new wu,Nh=new wu,Xa=class extends Sl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),c=Jd);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($d.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ph.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),Lh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),Nh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Lh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Nh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ph.calc(l),Lh.calc(l),Nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var $s=class i extends fe{constructor(t=[new Kt(0,-.5),new Kt(.5,0),new Kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,f=new Kt,d=new O,p=new O,x=new O,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let E=n+y*h*s,b=Math.sin(E),R=Math.cos(E);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*b,u.y=t[C].y,u.z=t[C].x*R,a.push(u.x,u.y,u.z),f.x=y/e,f.y=C/(t.length-1),o.push(f.x,f.y);let _=l[3*C+0]*b,M=l[3*C+1],D=l[3*C+0]*R;c.push(_,M,D)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let b=E+y*t.length,R=b,C=b+t.length,_=b+t.length+1,M=b+1;r.push(R,C,M),r.push(_,M,C)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("uv",new Yt(o,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var un=class i extends fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let E=0;E<c;E++){let b=E*u-r;p.push(b,-y,0),x.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,b=y+c*(g+1),R=y+1+c*(g+1),C=y+1+c*g;d.push(E,b,C),d.push(b,R,C)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yr=class i extends fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],E=g/n,b=a+E*o,R=t*Math.cos(b),C=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let D=M/e,A=s+D*r;u.x=-C*Math.cos(A),u.y=R,u.z=C*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(D+_,1-E),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let E=h[g][y+1],b=h[g][y],R=h[g+1][y],C=h[g+1][y+1];(g!==0||a>0)&&d.push(E,b,C),(g!==n-1||l<Math.PI)&&d.push(b,R,C)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $i=class i extends fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(g,y,b),l.push(y,E,b)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jd(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Xp={clone:or,merge:wn},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},me=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},In=class extends me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var El=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vg(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Qd(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function Wg(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,o=2*e-n;break;case kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=t,l=2*n-e;break;case kh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*x+.5*p,b=d*m-d*x;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+y*a[c+R]+E*a[l+R]+b*a[u+R];return r}},Rl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Cl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,y=u[g],E=u[g+1],b=t*f+p*2,R=h[b],C=h[b+1],_=qg(n,e,y,R,s);r[p]=qp(_,x,E,C,m)}return r}};function qp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pa(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case Vs:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pa(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pa(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ig(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Vs;var Ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Gs;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var ji=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ji.prototype.ValueTypeName="number";var Pl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qi=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Dn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Gs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ms.prototype.ValueTypeName="vector";var Ya=class{constructor(t="",e=-1,n=[],s=Pp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Kg(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Vg(l);l=Qd(l,1,h),c=Qd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ji(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Yg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return qa;case"quaternion":return Qi;case"bool":case"boolean":return Ji;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Yg(i.type);if(i.times===void 0){let n=[],s=[];Wg(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Pa(i.settings)&&(e.settings={inTangents:ms(i.settings.inTangents,Float32Array),outTangents:ms(i.settings.outTangents,Float32Array)}),e}var wi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(np(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!np(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function np(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new Ll,Ri=class{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Gh=class extends Error{constructor(t,e){super(t),this.response=e}},Kr=class extends Ri{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=wi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Wi[t]!==void 0){Wi[t].push({onLoad:e,onProgress:n,onError:s});return}Wi[t]=[],Wi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:E,value:b})=>{if(E)g.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let C=0,_=h.length;C<_;C++){let M=h[C];M.onProgress&&M.onProgress(R)}g.enqueue(b),y()}},E=>{g.error(E)})}}});return new Response(m)}else throw new Gh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${t}`,c);let h=Wi[t];delete Wi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Wi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Wi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,Nl=class extends Ri{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Pr.get(a);u===void 0&&(u=[],Pr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=zr("img");function l(){h(),e&&e(this);let u=Pr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),wi.remove(`image:${t}`);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Js=class extends Ri{constructor(t){super(t)}load(t,e,n,s){let r=new sn,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},js=class extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ka=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dh=new kt,ip=new O,sp=new O,Zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(ip),sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new O,ol=new ze,Si=new O,Za=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,ol,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(al,ol,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,ol,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new O,rp=new Kt,ap=new Kt,en=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,rp,ap),e.subVectors(ap,rp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vh=class extends Zr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ws*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$a=class extends js{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Wh=class extends Zr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Ja=class extends js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qs=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends Zr{constructor(){super(new Qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ja=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fh=new WeakMap,Qa=class extends Ri{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{Fh.has(a)===!0?(s&&s(Fh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Fh.set(l,c),wi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});wi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,$r=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Lr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new en(Lr,Nr,t,e);r.layers=this.layers,this.add(r);let a=new en(Lr,Nr,t,e);a.layers=this.layers,this.add(a);let o=new en(Lr,Nr,t,e);o.layers=this.layers,this.add(o);let l=new en(Lr,Nr,t,e);l.layers=this.layers,this.add(l);let c=new en(Lr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tu="\\[\\]\\.:\\/",Zg=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",$g="[^"+Tu.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Au),jg=/(WCOD+)?/.source.replace("WCOD",$g),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),ex=new RegExp("^"+Jg+jg+Qg+tx+"$"),nx=["material","materials","bones","map"],qh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(t){let e=ex.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=qh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cb=new Float32Array(1);var op=new kt,to=class{constructor(t,e,n=0,s=1/0){this.ray=new xs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return op.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(t,e=!0,n=[]){return Yh(t,this,n,e),n.sort(lp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yh(t[s],this,n,e);return n.sort(lp),n}};function lp(i,t){return i.distance-t.distance}function Yh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yh(r[a],t,e,!0)}}var Kh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ru(i,t,e,n){let s=ix(n);switch(e){case fu:return i*t;case Vl:return i*t/s.components*s.byteLength;case Wl:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case Xl:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case ql:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:case $l:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case jl:case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case oo:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lo:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(i){switch(i){case Fn:case lu:return{byteLength:1,components:1};case ea:case cu:case pi:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case di:case kl:case Gn:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rx(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yx=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Jx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,i_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,__=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,b_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,W_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,py=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,vy=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,by=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define MATCAP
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ay=`#define PHONG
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
}`,Ry=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Cy=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Py=`#define TOON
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
}`,Ly=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Ny=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Uy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Oy=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ax,alphahash_pars_fragment:ox,alphamap_fragment:lx,alphamap_pars_fragment:cx,alphatest_fragment:hx,alphatest_pars_fragment:ux,aomap_fragment:fx,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:mx,begin_vertex:gx,beginnormal_vertex:xx,bsdfs:_x,iridescence_fragment:yx,bumpmap_pars_fragment:vx,clipping_planes_fragment:Mx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:wx,color_fragment:Ex,color_pars_fragment:Tx,color_pars_vertex:Ax,color_vertex:Rx,common:Cx,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:Nx,emissivemap_pars_fragment:Dx,colorspace_fragment:Fx,colorspace_pars_fragment:Ux,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Jx,envmap_vertex:Hx,fog_vertex:Gx,fog_pars_vertex:Vx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Zx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:t_,lights_phong_pars_fragment:e_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:a_,lightprobes_pars_fragment:o_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:f_,map_pars_fragment:d_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:x_,morphinstance_vertex:__,morphcolor_vertex:y_,morphnormal_vertex:v_,morphtarget_pars_vertex:M_,morphtarget_vertex:b_,normal_fragment_begin:S_,normal_fragment_maps:w_,normal_pars_fragment:E_,normal_pars_vertex:T_,normal_vertex:A_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:N_,packing:D_,premultiplied_alpha_fragment:F_,project_vertex:U_,dithering_fragment:O_,dithering_pars_fragment:z_,roughnessmap_fragment:B_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:G_,shadowmap_vertex:V_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:K_,specularmap_fragment:Z_,specularmap_pars_fragment:$_,tonemapping_fragment:J_,tonemapping_pars_fragment:j_,transmission_fragment:Q_,transmission_pars_fragment:ty,uv_pars_fragment:ey,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:ly,cube_vert:cy,cube_frag:hy,depth_vert:uy,depth_frag:fy,distance_vert:dy,distance_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:xy,linedashed_frag:_y,meshbasic_vert:yy,meshbasic_frag:vy,meshlambert_vert:My,meshlambert_frag:by,meshmatcap_vert:Sy,meshmatcap_frag:wy,meshnormal_vert:Ey,meshnormal_frag:Ty,meshphong_vert:Ay,meshphong_frag:Ry,meshphysical_vert:Cy,meshphysical_frag:Iy,meshtoon_vert:Py,meshtoon_frag:Ly,points_vert:Ny,points_frag:Dy,shadow_vert:Fy,shadow_frag:Uy,sprite_vert:Oy,sprite_frag:zy},Ct={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Li={basic:{uniforms:wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:wn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:wn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:wn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Pt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:wn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:wn([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:wn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:wn([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:wn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:wn([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:wn([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:wn([Ct.lights,Ct.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Li.physical={uniforms:wn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Tc={r:0,b:0,g:0},By=new kt,gm=new te;gm.set(-1,0,0,0,1,0,0,0,1);function ky(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let b=y.backgroundBlurriness>0;E=t.get(E,b)}return E}function p(y){let E=!1,b=d(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){let b=d(E);b&&b.isCubeTexture?(c===void 0&&(c=new Qt(new Ze(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:or(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,C,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=ue.getTransfer(b.colorSpace)!==Ce,(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Qt(new un(2,2),new Sn({name:"BackgroundMaterial",uniforms:or(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ue.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,E){y.getRGB(Tc,Eu(i)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,F,q,L,$){let it=!1,K=u(P,L,q,F);r!==K&&(r=K,c(r.object)),it=d(P,L,q,$),it&&p(P,L,q,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,b(P,F,q,L),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,F,q,L){let $=L.wireframe===!0,it=n[F.id];it===void 0&&(it={},n[F.id]=it);let K=P.isInstancedMesh===!0?P.id:0,ft=it[K];ft===void 0&&(ft={},it[K]=ft);let V=ft[q.id];V===void 0&&(V={},ft[q.id]=V);let Z=V[$];return Z===void 0&&(Z=f(l()),V[$]=Z),Z}function f(P){let F=[],q=[],L=[];for(let $=0;$<e;$++)F[$]=0,q[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,F,q,L){let $=r.attributes,it=F.attributes,K=0,ft=q.getAttributes();for(let V in ft)if(ft[V].location>=0){let ut=$[V],Et=it[V];if(Et===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(Et=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(Et=P.instanceColor)),ut===void 0||ut.attribute!==Et||Et&&ut.data!==Et.data)return!0;K++}return r.attributesNum!==K||r.index!==L}function p(P,F,q,L){let $={},it=F.attributes,K=0,ft=q.getAttributes();for(let V in ft)if(ft[V].location>=0){let ut=it[V];ut===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(ut=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(ut=P.instanceColor));let Et={};Et.attribute=ut,ut&&ut.data&&(Et.data=ut.data),$[V]=Et,K++}r.attributes=$,r.attributesNum=K,r.index=L}function x(){let P=r.newAttributes;for(let F=0,q=P.length;F<q;F++)P[F]=0}function m(P){g(P,0)}function g(P,F){let q=r.newAttributes,L=r.enabledAttributes,$=r.attributeDivisors;q[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),$[P]!==F&&(i.vertexAttribDivisor(P,F),$[P]=F)}function y(){let P=r.newAttributes,F=r.enabledAttributes;for(let q=0,L=F.length;q<L;q++)F[q]!==P[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function E(P,F,q,L,$,it,K){K===!0?i.vertexAttribIPointer(P,F,q,$,it):i.vertexAttribPointer(P,F,q,L,$,it)}function b(P,F,q,L){x();let $=L.attributes,it=q.getAttributes(),K=F.defaultAttributeValues;for(let ft in it){let V=it[ft];if(V.location>=0){let Z=$[ft];if(Z===void 0&&(ft==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),ft==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let ut=Z.normalized,Et=Z.itemSize,Tt=t.get(Z);if(Tt===void 0)continue;let lt=Tt.buffer,xt=Tt.type,At=Tt.bytesPerElement,Lt=xt===i.INT||xt===i.UNSIGNED_INT||Z.gpuType===kl;if(Z.isInterleavedBufferAttribute){let bt=Z.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,we=Z.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<V.locationSize;Wt++)g(V.location+Wt,bt.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Wt=0;Wt<V.locationSize;Wt++)E(V.location+Wt,Et/V.locationSize,xt,ut,qt*At,(we+Et/V.locationSize*Wt)*At,Lt)}else{if(Z.isInstancedBufferAttribute){for(let bt=0;bt<V.locationSize;bt++)g(V.location+bt,Z.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let bt=0;bt<V.locationSize;bt++)m(V.location+bt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let bt=0;bt<V.locationSize;bt++)E(V.location+bt,Et/V.locationSize,xt,ut,Et*At,Et/V.locationSize*bt*At,Lt)}}else if(K!==void 0){let ut=K[ft];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(V.location,ut);break;case 3:i.vertexAttrib3fv(V.location,ut);break;case 4:i.vertexAttrib4fv(V.location,ut);break;default:i.vertexAttrib1fv(V.location,ut)}}}}y()}function R(){D();for(let P in n){let F=n[P];for(let q in F){let L=F[q];for(let $ in L){let it=L[$];for(let K in it)h(it[K].object),delete it[K];delete L[$]}}delete n[P]}}function C(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let q in F){let L=F[q];for(let $ in L){let it=L[$];for(let K in it)h(it[K].object),delete it[K];delete L[$]}}delete n[P.id]}function _(P){for(let F in n){let q=n[F];for(let L in q){let $=q[L];if($[P.id]===void 0)continue;let it=$[P.id];for(let K in it)h(it[K].object),delete it[K];delete $[P.id]}}}function M(P){for(let F in n){let q=n[F],L=P.isInstancedMesh===!0?P.id:0,$=q[L];if($!==void 0){for(let it in $){let K=$[it];for(let ft in K)h(K[ft].object),delete K[ft];delete $[it]}delete q[L],Object.keys(q).length===0&&delete n[F]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Gy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==Gn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:C}}function Wy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,E=y*4,b=g.clippingState||null;l.value=b,b=h(p,f,E,d);for(let R=0;R!==E;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,b=d;E!==x;++E,b+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var fo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:nr});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=nn),new $r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kp=256,Xy=3,qy=20,xm=256,_m=16,Yy=3,Ky=new O,Zy=new Pt,sa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Qt(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ky}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Zy));let m=new $r(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,Mu(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===Qr?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zp(t,!1,!1),n=Math.log2(t)-Xy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===sr||t.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$y(),this._integrationMaterial=Jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_m);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Zp(i,t,e){return new fo(i,{minFilter:$n,generateMipmaps:t,type:pi,colorSpace:Rn,depthBuffer:e})}function po(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:mn,blending:nr,depthTest:!1,depthWrite:!1})}function $y(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jy(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jy(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $p(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jp(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ol||d===zl)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new fo(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ol||d===zl,x=d===sr||d===Qr;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new sa(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new sa(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Ol?f.mapping=sr:d===zl&&(f.mapping=Qr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function tv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function ev(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?Ba:za,b=new E(Math.ceil(y/3)*6,1),R=b.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,D=0;M<y;M+=3){let A=_[M+0],P=_[M+1],F=_[M+2];R[D++]=A,R[D++]=P,R[D++]=P,R[D++]=F,R[D++]=F,R[D++]=A}}else{g=m.version;for(let _=0,M=0;_<y;_+=3){let D=_+0,A=_+1,P=_+2;R[M++]=D,R[M++]=A,R[M++]=A,R[M++]=P,R[M++]=P,R[M++]=D}}b.version=g;let C=r.get(p);C&&t.remove(C),r.set(p,b)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function nv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*R*4*u),_=new Ua(C,b,R,u);_.type=Gn,_.needsUpdate=!0;let M=E*4;for(let A=0;A<u;A++){let P=m[A],F=g[A],q=y[A],L=b*R*4*A;for(let $=0;$<P.count;$++){let it=$*M;d===!0&&(s.fromBufferAttribute(P,$),C[L+it+0]=s.x,C[L+it+1]=s.y,C[L+it+2]=s.z,C[L+it+3]=0),p===!0&&(s.fromBufferAttribute(F,$),C[L+it+4]=s.x,C[L+it+5]=s.y,C[L+it+6]=s.z,C[L+it+7]=0),x===!0&&(s.fromBufferAttribute(q,$),C[L+it+8]=s.x,C[L+it+9]=s.y,C[L+it+10]=s.z,C[L+it+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Kt(b,R)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var av={[eu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[no]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function ov(i,t,e,n,s,r){let a=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new fe;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,u),d=new Qs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,E=[],b=!1;this.setSize=function(R,C){a.setSize(R,C),o!==null&&o.setSize(R,C),l!==null&&l.setSize(R,C);for(let _=0;_<E.length;_++){let M=E[_];M.setSize&&M.setSize(R,C)}},this.setEffects=function(R){E=R,b=E.length>0&&E[0].isRenderPass===!0;let C=a.width,_=a.height;E.length>0&&o===null&&(o=new zn(C,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new zn(C,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Zi(C,_),r===!0&&(c.format=ns,c.type=ar)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<E.length;D++){let A=E[D];A.setSize&&A.setSize(C,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(R,C){if(m||R.toneMapping===Ci&&E.length===0)return!1;if(y=C,C!==null){let _=C.width,M=C.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return b===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=Ci,!0},this.hasRenderPass=function(){return b},this.end=function(R,C){R.toneMapping=g,m=!0;let _=a,M=o;for(let D=0;D<E.length;D++){let A=E[D];A.enabled!==!1&&(A.render(R,M,_,C),A.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==R.outputColorSpace||x!==R.toneMapping){p=R.outputColorSpace,x=R.toneMapping,u.defines={},ue.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let D=av[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(y),R.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ym=new sn,vm=new Zi(1,1),Mm=new Ga(1),bm=new Ua,Sm=new yl,wm=new Ha,jp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cc(i,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),an(e,n)}}function dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),an(e,n)}}function pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),an(e,n)}}function mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Ic(i){return i.version===0&&(i.compareFunction=xu,i.needsUpdate=!0),i}function Sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(vm):r=ym,e.setTexture2D(t||r,s)}function wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sm,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Mm):r=wm,e.setTextureCube(t||r,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bm,s)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return vv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(i,t){i.uniform1fv(this.addr,t)}function Cv(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function Iv(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function Pv(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function Lv(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nv(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dv(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fv(i,t){i.uniform1iv(this.addr,t)}function Uv(i,t){i.uniform2iv(this.addr,t)}function Ov(i,t){i.uniform3iv(this.addr,t)}function zv(i,t){i.uniform4iv(this.addr,t)}function Bv(i,t){i.uniform1uiv(this.addr,t)}function kv(i,t){i.uniform2uiv(this.addr,t)}function Hv(i,t){i.uniform3uiv(this.addr,t)}function Gv(i,t){i.uniform4uiv(this.addr,t)}function Vv(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(vm):a=ym;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Wv(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sm,r[a])}function Xv(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(Mm):a=wm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qv(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bm,r[a])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Fv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Av(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yv(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){im(e,c===void 0?new Pu(o,i,t):new Lu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Nu(o),im(e,u)),e=u}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Kv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zv=37297,$v=0;function Jv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rm=new te;function jv(i){ue._getMatrix(rm,ue.workingColorSpace,i);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function am(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jv(i.getShaderSource(t),o)}else return r}function Qv(i,t){let e=jv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tM={[eu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[no]:"ACESFilmic",[ru]:"AgX",[au]:"Neutral",[su]:"Custom"};function eM(i,t){let e=tM[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new O;function nM(){ue.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function sM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function uo(i){return i!==""}function om(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(aM,oM)}function oM(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(e)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(lM,cM)}function cM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var hM={[er]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function uM(i){return hM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fM={[Qr]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Rp]:"ENVMAP_BLENDING_MIX",[Cp]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=uM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(e),u=mM(e),f=iM(e),d=sM(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(x=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?he.tonemapping_pars_fragment:"",e.toneMapping!==Ci?eM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Qv("linearToOutputTexel",e.outputColorSpace),nM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Du(a),a=om(a,e),a=lm(a,e),o=Du(o),o=om(o,e),o=lm(o,e),a=cm(a),o=cm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,E=g+m+o,b=sm(s,s.VERTEX_SHADER,y),R=sm(s,s.FRAGMENT_SHADER,E);s.attachShader(p,b),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function C(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(R)||"",L=P.trim(),$=F.trim(),it=q.trim(),K=!0,ft=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,R);else{let V=am(s,b,"vertex"),Z=am(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+V+`
`+Z)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):($===""||it==="")&&(ft=!1);ft&&(A.diagnostics={runnable:K,programLog:L,vertexShader:{log:$,prefix:x},fragmentShader:{log:it,prefix:m}})}s.deleteShader(b),s.deleteShader(R),_=new ia(s,p),M=rM(s,p)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Zv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$v++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var xM=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}};function _M(i){return i===bs||i===oo||i===lo}function yM(i,t,e,n,s,r){let a=new Hr,o=new Fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,D,A,P,F){let q=A.fog,L=P.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,it=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=t.get(_.envMap||$,it),ft=f[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=Z!==void 0?Z.length:0,Et=0;L.morphAttributes.position!==void 0&&(Et=1),L.morphAttributes.normal!==void 0&&(Et=2),L.morphAttributes.color!==void 0&&(Et=3);let Tt,lt,xt,At;if(ft){let Rt=Li[ft];Tt=Rt.vertexShader,lt=Rt.fragmentShader}else{Tt=_.vertexShader,lt=_.fragmentShader;let Rt=o.getVertexShaderStage(_),Ie=o.getFragmentShaderStage(_);o.update(_,Rt,Ie),xt=Rt.id,At=Ie.id}let Lt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),qt=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,Wt=!!_.map,pe=!!_.matcap,Se=!!K,ae=Se&&K.isPMREMTexture===!0,Nt=!!_.aoMap,$t=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,Re=!!_.displacementMap,se=!!_.emissiveMap,Ee=!!_.metalnessMap,Me=!!_.roughnessMap,B=_.anisotropy>0,S=_.clearcoat>0,st=_.diffuseRoughness>0,H=_.dispersion>0,k=_.retroreflectivity>0,G=_.iridescence>0,j=_.sheen>0,X=_.transmission>0,Q=B&&!!_.anisotropyMap,w=S&&!!_.clearcoatMap,v=S&&!!_.clearcoatNormalMap,U=S&&!!_.clearcoatRoughnessMap,et=st&&!!_.diffuseRoughnessMap,Y=G&&!!_.iridescenceMap,at=G&&!!_.iridescenceThicknessMap,ht=j&&!!_.sheenColorMap,W=j&&!!_.sheenRoughnessMap,J=!!_.specularMap,pt=!!_.specularColorMap,N=!!_.specularIntensityMap,ct=X&&!!_.transmissionMap,rt=X&&!!_.thicknessMap,vt=!!_.gradientMap,_t=!!_.alphaMap,Mt=_.alphaTest>0,Bt=!!_.alphaHash,le=!!_.extensions,yt=Ci;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Xt=ae?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,oe={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:Tt,fragmentShader:lt,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:qt,instancingColor:qt&&P.instanceColor!==null,instancingMorph:qt&&P.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:pe,envMap:Se,envMapMode:Se&&K.mapping,envMapPMREM:ae,envMapMaxLod:ae?Xt.length-1:null,envMapSize:ae?Xt[0].width:null,aoMap:Nt,lightMap:$t,bumpMap:ne,normalMap:re,displacementMap:Re,emissiveMap:se,normalMapObjectSpace:re&&_.normalMapType===Np,normalMapTangentSpace:re&&_.normalMapType===Sc,packedNormalMap:re&&_.normalMapType===Sc&&_M(_.normalMap.format),metalnessMap:Ee,roughnessMap:Me,anisotropy:B,anisotropyMap:Q,clearcoat:S,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:st,diffuseRoughnessMap:et,dispersion:H,retroreflection:k,iridescence:G,iridescenceMap:Y,iridescenceThicknessMap:at,sheen:j,sheenColorMap:ht,sheenRoughnessMap:W,specularMap:J,specularColorMap:pt,specularIntensityMap:N,transmission:X,transmissionMap:ct,thicknessMap:rt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===jr&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Bt,combine:_.combine,mapUv:Wt&&d(_.map.channel),aoMapUv:Nt&&d(_.aoMap.channel),lightMapUv:$t&&d(_.lightMap.channel),bumpMapUv:ne&&d(_.bumpMap.channel),normalMapUv:re&&d(_.normalMap.channel),displacementMapUv:Re&&d(_.displacementMap.channel),emissiveMapUv:se&&d(_.emissiveMap.channel),metalnessMapUv:Ee&&d(_.metalnessMap.channel),roughnessMapUv:Me&&d(_.roughnessMap.channel),anisotropyMapUv:Q&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:ct&&d(_.transmissionMap.channel),thicknessMapUv:rt&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(re||B),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Wt||_t),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)M.push(D),M.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let M=f[_.type],D;if(M){let A=Li[M];D=Xp.clone(A.uniforms)}else D=_.uniforms;return D}function E(_,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new gM(i,M,_,s),c.push(D),h.set(M,D)),D}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function C(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:C}}function vM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let E=o(f,d,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(f,d,p,x,m,g){let y=o(f,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||MM),n.length>1&&n.sort(d||um),s.length>1&&s.sort(d||um)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new fm,i.set(n,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Pt};break;case"SpotLight":e={position:new O,direction:new O,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var EM=0;function TM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function AM(i){let t=new SM,e=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new kt,a=new kt;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,E=0,b=0,R=0,C=0,_=0,M=0,D=0,A=0;c.sort(TM);for(let F=0,q=c.length;F<q;F++){let L=c[F],$=L.color,it=L.intensity,K=L.distance,ft=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?ft=L.shadow.map.texture:ft=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=$.r*it,u+=$.g*it,f+=$.b*it;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],it);A++}else if(L.isSunLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,ut=e.get(L);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ut,n.sunShadowMap[p]=ft;let Et=Z.getViewportCount();for(let Tt=0;Tt<Et;Tt++)n.sunShadowMatrix[x+Tt]=Z.getMatrix(Tt),n.sunShadowCascade[x+Tt]=Z._cascadeData[Tt];x+=Et,p++}n.sun[d]=V,d++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,ut=e.get(L);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=ft,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=V,m++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy($).multiplyScalar(it),V.distance=K,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[y]=V;let Z=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,Z.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[y]=Z.matrix,L.castShadow){let ut=e.get(L);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.spotShadow[y]=ut,n.spotShadowMap[y]=ft,_++}y++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy($).multiplyScalar(it),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=V,E++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let Z=L.shadow,ut=e.get(L);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,ut.shadowCameraNear=Z.camera.near,ut.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=ft,n.pointShadowMatrix[g]=L.shadow.matrix,C++}n.point[g]=V,g++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(it),V.groundColor.copy(L.groundColor).multiplyScalar(it),n.hemi[b]=V,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==E||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==R||P.numPointShadows!==C||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=A,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=E,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=R,P.numPointShadows=C,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=A,n.version=EM++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let b=c[y];if(b.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),f++}else if(b.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function dm(i){let t=new AM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dm(i),t.set(s,[o])):r>=a.length?(o=new dm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,PM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],LM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],pm=new kt,ho=new O,Iu=new O;function NM(i,t,e){let n=new _s,s=new Kt,r=new Kt,a=new Pe,o=new El,l=new Tl,c={},h=e.maxTextureSize,u={[Zn]:mn,[mn]:Zn,[Le]:Le},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:CM,fragmentShader:IM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(C,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===up&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(nr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let q=g!==this.type;q&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=C.length;L<$;L++){let it=C[L],K=it.shadow;if(K===void 0){Vt("WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ft=K.getFrameExtents();s.multiply(ft),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,K.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=V,K.map===null||q===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Jr){if(it.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new zn(s.x,s.y,{format:bs,type:pi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),K.map.texture.name=it.name+".shadowMap",K.map.depthTexture=new Zi(s.x,s.y,Gn),K.map.depthTexture.name=it.name+".shadowMapDepth",K.map.depthTexture.format=qi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ke,K.map.depthTexture.magFilter=Ke}else it.isPointLight?(K.map=new fo(s.x),K.map.depthTexture=new Ga(s.x,di)):(K.map=new zn(s.x,s.y),K.map.depthTexture=new Zi(s.x,s.y,di)),K.map.depthTexture.name=it.name+".shadowMap",K.map.depthTexture.format=qi,this.type===er?(K.map.depthTexture.compareFunction=V?gu:mu,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ke,K.map.depthTexture.magFilter=Ke);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let Z=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();it.isPointLight!==!0&&K.updateMatrices(it,M);let ut=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:M.layers;for(let Et=0;Et<Z;Et++){let Tt=K.getCamera(Et);if(it.isPointLight){let lt=K.camera,xt=K.matrix,At=it.distance||lt.far;At!==lt.far&&(lt.far=At,lt.updateProjectionMatrix()),ho.setFromMatrixPosition(it.matrixWorld),lt.position.copy(ho),Iu.copy(lt.position),Iu.add(PM[Et]),lt.up.copy(LM[Et]),lt.lookAt(Iu),lt.updateMatrixWorld(),xt.makeTranslation(-ho.x,-ho.y,-ho.z),pm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(pm,lt.coordinateSystem,lt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(K.map),i.clear());let lt=K.getViewport(Et);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),F.viewport(a)}n=K.getFrustum(Et),b(_,M,Tt,it,ut,this.type)}K.isPointLightShadow!==!0&&this.type===Jr&&y(K,M),K.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,A,P)};function y(C,_){let M=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null?C.mapPass=new zn(s.x,s.y,{format:bs,type:pi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(_,null,M,d,x,null)}function E(C,_,M,D){let A=null,P=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)A=P;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=A.uuid,q=_.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let $=L[q];$===void 0&&($=A.clone(),L[q]=$,_.addEventListener("dispose",R)),A=$}if(A.visible=_.visible,A.wireframe=_.wireframe,D===Jr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=M}return A}function b(C,_,M,D,A,P){if(C.visible===!1)return;if(C.layers.test(A)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&P===Jr)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let L=t.update(C),$=C.material;if(Array.isArray($)){let it=L.groups;for(let K=0,ft=it.length;K<ft;K++){let V=it[K],Z=$[V.materialIndex];if(Z&&Z.visible){let ut=E(C,Z,D,P);C.onBeforeShadow(i,C,_,M,L,ut,V),i.renderBufferDirect(M,null,L,ut,C,V),C.onAfterShadow(i,C,_,M,L,ut,V)}}}else if($.visible){let it=E(C,$,D,P);C.onBeforeShadow(i,C,_,M,L,it,null),i.renderBufferDirect(M,null,L,it,C,null),C.onAfterShadow(i,C,_,M,L,it,null)}}let q=C.children;for(let L=0,$=q.length;L<$;L++)b(q[L],_,M,D,A,P)}function R(C){C.target.removeEventListener("dispose",R);for(let M in c){let D=c[M],A=C.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function DM(i,t){function e(){let N=!1,ct=new Pe,rt=null,vt=new Pe(0,0,0,0);return{setMask:function(_t){rt!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){N=_t},setClear:function(_t,Mt,Bt,le,yt){yt===!0&&(_t*=le,Mt*=le,Bt*=le),ct.set(_t,Mt,Bt,le),vt.equals(ct)===!1&&(i.clearColor(_t,Mt,Bt,le),vt.copy(ct))},reset:function(){N=!1,rt=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,rt=null,vt=null,_t=null;return{setReversed:function(Mt){if(ct!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ct=Mt;let le=_t;_t=null,this.setClear(le)}},getReversed:function(){return ct},setTest:function(Mt){Mt?bt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!N&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(ct&&(Mt=Vp[Mt]),vt!==Mt){switch(Mt){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,ct&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,rt=null,vt=null,_t=null,ct=!1}}}function s(){let N=!1,ct=null,rt=null,vt=null,_t=null,Mt=null,Bt=null,le=null,yt=null;return{setTest:function(Xt){N||(Xt?bt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Xt){ct!==Xt&&!N&&(i.stencilMask(Xt),ct=Xt)},setFunc:function(Xt,oe,Rt){(rt!==Xt||vt!==oe||_t!==Rt)&&(i.stencilFunc(Xt,oe,Rt),rt=Xt,vt=oe,_t=Rt)},setOp:function(Xt,oe,Rt){(Mt!==Xt||Bt!==oe||le!==Rt)&&(i.stencilOp(Xt,oe,Rt),Mt=Xt,Bt=oe,le=Rt)},setLocked:function(Xt){N=Xt},setClear:function(Xt){yt!==Xt&&(i.clearStencil(Xt),yt=Xt)},reset:function(){N=!1,ct=null,rt=null,vt=null,_t=null,Mt=null,Bt=null,le=null,yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,b=null,R=null,C=null,_=null,M=new Pt(0,0,0),D=0,A=!1,P=null,F=null,q=null,L=null,$=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ft=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(V)[1]),K=ft>=1):V.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),K=ft>=2);let Z=null,ut={},Et=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),lt=new Pe().fromArray(Et),xt=new Pe().fromArray(Tt);function At(N,ct,rt,vt){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<rt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let Lt={};Lt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Fr),ne(!1),re(Zh),bt(i.CULL_FACE),Nt(nr);function bt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function qt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function we(N,ct){return f[N]!==ct?(i.bindFramebuffer(N,ct),f[N]=ct,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(N,ct){let rt=p,vt=!1;if(N){rt=d.get(ct),rt===void 0&&(rt=[],d.set(ct,rt));let _t=N.textures;if(rt.length!==_t.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Bt=_t.length;Mt<Bt;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=_t.length,vt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(rt)}function pe(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Se={[ir]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};Se[pp]=i.MIN,Se[mp]=i.MAX;let ae={[gp]:i.ZERO,[Ul]:i.ONE,[xp]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[yp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[bp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(N,ct,rt,vt,_t,Mt,Bt,le,yt,Xt){if(N===nr){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(bt(i.BLEND),m=!0),N!==Fl){if(N!==g||Xt!==A){if((y!==ir||R!==ir)&&(i.blendEquation(i.FUNC_ADD),y=ir,R=ir),Xt)switch(N){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFunc(i.ONE,i.ONE);break;case Jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}E=null,b=null,C=null,_=null,M.set(0,0,0),D=0,g=N,A=Xt}return}_t=_t||ct,Mt=Mt||rt,Bt=Bt||vt,(ct!==y||_t!==R)&&(i.blendEquationSeparate(Se[ct],Se[_t]),y=ct,R=_t),(rt!==E||vt!==b||Mt!==C||Bt!==_)&&(i.blendFuncSeparate(ae[rt],ae[vt],ae[Mt],ae[Bt]),E=rt,b=vt,C=Mt,_=Bt),(le.equals(M)===!1||yt!==D)&&(i.blendColor(le.r,le.g,le.b,yt),M.copy(le),D=yt),g=N,A=!1}function $t(N,ct){N.side===Le?qt(i.CULL_FACE):bt(i.CULL_FACE);let rt=N.side===mn;ct&&(rt=!rt),ne(rt),N.blending===jr&&N.transparent===!1?Nt(nr):Nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function re(N){N!==cp?(bt(i.CULL_FACE),N!==F&&(N===Zh?i.cullFace(i.BACK):N===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),F=N}function Re(N){N!==q&&(K&&i.lineWidth(N),q=N)}function se(N,ct,rt){N?(bt(i.POLYGON_OFFSET_FILL),(L!==ct||$!==rt)&&(L=ct,$=rt,a.getReversed()&&(ct=-ct,rt=-rt),i.polygonOffset(ct,rt))):qt(i.POLYGON_OFFSET_FILL)}function Ee(N){N?bt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function Me(N){N===void 0&&(N=i.TEXTURE0+it-1),Z!==N&&(i.activeTexture(N),Z=N)}function B(N,ct,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+it-1:rt=Z);let vt=ut[rt];vt===void 0&&(vt={type:void 0,texture:void 0},ut[rt]=vt),(vt.type!==N||vt.texture!==ct)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(N,ct||Lt[N]),vt.type=N,vt.texture=ct)}function S(){let N=ut[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function k(){try{i.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function G(){try{i.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Q(){try{i.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function v(){try{i.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function U(){try{i.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Y(N,ct){u[N]!==ct&&(i.pixelStorei(N,ct),u[N]=ct)}function at(N){lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ht(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function W(N,ct){let rt=c.get(ct);rt===void 0&&(rt=new WeakMap,c.set(ct,rt));let vt=rt.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(ct,N.name),i.uniformBlockBinding(ct,vt,vt),rt.set(N,vt))}function J(N,ct,rt){let _t=c.get(ct).get(N);l[_t]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,rt),l[_t]=rt)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ut={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,E=null,b=null,R=null,C=null,_=null,M=new Pt(0,0,0),D=0,A=!1,P=null,F=null,q=null,L=null,$=null,lt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:we,drawBuffers:Wt,useProgram:pe,setBlending:Nt,setMaterial:$t,setFlipSided:ne,setCullFace:re,setLineWidth:Re,setPolygonOffset:se,setScissorTest:Ee,activeTexture:Me,bindTexture:B,unbindTexture:S,compressedTexImage2D:st,compressedTexImage3D:H,texImage2D:v,texImage3D:U,pixelStorei:Y,getParameter:et,updateUBOMapping:W,uniformBlockBinding:J,texStorage2D:Q,texStorage3D:w,texSubImage2D:k,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:X,scissor:at,viewport:ht,reset:pt}}function FM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(w=>p.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return m?new OffscreenCanvas(w,v):zr("canvas")}function y(w,v,U){let et=1,Y=Q(w);if((Y.width>U||Y.height>U)&&(et=U/Math.max(Y.width,Y.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let at=Math.floor(et*Y.width),ht=Math.floor(et*Y.height);f===void 0&&(f=g(at,ht));let W=v?g(at,ht):f;return W.width=at,W.height=ht,W.getContext("2d").drawImage(w,0,0,at,ht),Vt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+at+"x"+ht+")."),W}else return"data"in w&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function E(w){return w.generateMipmaps}function b(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(w,v,U,et,Y,at=!1){if(w!==null){if(i[w]!==void 0)return i[w];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=v;if(v===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8),U===i.UNSIGNED_SHORT&&ht&&(W=ht.R16_EXT),U===i.SHORT&&ht&&(W=ht.R16_SNORM_EXT)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),v===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8),U===i.UNSIGNED_SHORT&&ht&&(W=ht.RG16_EXT),U===i.SHORT&&ht&&(W=ht.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),v===i.RGB&&(U===i.UNSIGNED_SHORT&&ht&&(W=ht.RGB16_EXT),U===i.SHORT&&ht&&(W=ht.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),v===i.RGBA){let J=at?Da:ue.getTransfer(Y);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=J===Ce?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ht&&(W=ht.RGBA16_EXT),U===i.SHORT&&ht&&(W=ht.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(w,v){let U;return w?v===null||v===di||v===ar?U=i.DEPTH24_STENCIL8:v===Gn?U=i.DEPTH32F_STENCIL8:v===ea&&(U=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===di||v===ar?U=i.DEPTH_COMPONENT24:v===Gn?U=i.DEPTH_COMPONENT32F:v===ea&&(U=i.DEPTH_COMPONENT16),U}function M(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ke&&w.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function D(w){let v=new WeakRef(w);n.get(w).__ref=v,p.add(v),x.register(w,v,v)}function A(w){let v=n.get(w).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function P(w){q(w.target)}function F(w){L(w.target)}function q(w){w.removeEventListener("dispose",P),A(w),it(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function L(w){w.removeEventListener("dispose",F),A(w),ft(w)}function $(){for(let w of p){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):q(v))}p.clear(),u.clear()}function it(w){let v=n.get(w);if(v.__webglInit===void 0)return;let U=w.source,et=d.get(U);if(et){let Y=et[v.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&K(w),Object.keys(et).length===0&&d.delete(U)}n.remove(w)}function K(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let U=w.source,et=d.get(U);delete et[v.__cacheKey],a.memory.textures--}function ft(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=w.depthTexture;if(U&&U.renderTarget===w&&q(U),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let at=0;at<v.__webglFramebuffer[Y].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[Y][at]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=w.textures;for(let Y=0,at=et.length;Y<at;Y++){let ht=n.get(et[Y]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[Y])}n.remove(w)}let V=0;function Z(){V=0}function ut(){return V}function Et(w){V=w}function Tt(){let w=V;return w>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function lt(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function xt(w,v){let U=n.get(w);if(w.isVideoTexture&&j(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let et=w.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(U,w,v);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function At(w,v){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){$t(U,w,v);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function Lt(w,v){let U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){$t(U,w,v);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function bt(w,v){let U=n.get(w);if(w.version>0&&U.__version!==w.version){ne(U,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}let qt={[fi]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},we={[Ke]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[ta]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Wt={[Fp]:i.NEVER,[xu]:i.ALWAYS,[Up]:i.LESS,[mu]:i.LEQUAL,[Op]:i.EQUAL,[gu]:i.GEQUAL,[zp]:i.GREATER,[Bp]:i.NOTEQUAL};function pe(w,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===nn||v.magFilter===ta||v.magFilter===rr||v.magFilter===$n||v.minFilter===nn||v.minFilter===ta||v.minFilter===rr||v.minFilter===$n)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,qt[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,qt[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,qt[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,we[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,we[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ke||v.minFilter!==rr&&v.minFilter!==$n||v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Se(w,v){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",P),D(v));let et=v.source,Y=d.get(et);Y===void 0&&(Y={},d.set(et,Y));let at=lt(v);if(at!==w.__cacheKey){Y[at]===void 0&&(Y[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Y[at].usedTimes++;let ht=Y[w.__cacheKey];ht!==void 0&&(Y[w.__cacheKey].usedTimes--,ht.usedTimes===0&&K(v)),w.__cacheKey=at,w.__webglTexture=Y[at].texture}return U}function ae(w,v,U){return Math.floor(Math.floor(w/U)/v)}function Nt(w,v,U,et){let at=w.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,U,et,v.data);else{at.sort((N,ct)=>N.start-ct.start);let ht=0;for(let N=1;N<at.length;N++){let ct=at[ht],rt=at[N],vt=ct.start+ct.count,_t=ae(rt.start,v.width,4),Mt=ae(ct.start,v.width,4);rt.start<=vt+1&&_t===Mt&&ae(rt.start+rt.count-1,v.width,4)===_t?ct.count=Math.max(ct.count,rt.start+rt.count-ct.start):(++ht,at[ht]=rt)}at.length=ht+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let N=0,ct=at.length;N<ct;N++){let rt=at[N],vt=Math.floor(rt.start/4),_t=Math.ceil(rt.count/4),Mt=vt%v.width,Bt=Math.floor(vt/v.width),le=_t,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Bt,le,yt,U,et,v.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function $t(w,v,U){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let Y=Se(w,v),at=v.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+U);let ht=n.get(at);if(at.version!==ht.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let yt=ue.getPrimaries(ue.workingColorSpace),Xt=v.colorSpace===is?null:ue.getPrimaries(v.colorSpace),oe=v.colorSpace===is||yt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=X(v,J);let pt=r.convert(v.format,v.colorSpace),N=r.convert(v.type),ct=C(v.internalFormat,pt,N,v.normalized,v.colorSpace,v.isVideoTexture);pe(et,v);let rt,vt=v.mipmaps,_t=v.isVideoTexture!==!0,Mt=ht.__version===void 0||Y===!0,Bt=at.dataReady,le=M(v,J);if(v.isDepthTexture)ct=_(v.format===ns,v.type),Mt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,ct,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,ct,J.width,J.height,0,pt,N,null));else if(v.isDataTexture)if(vt.length>0){_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,le,ct,vt[0].width,vt[0].height);for(let yt=0,Xt=vt.length;yt<Xt;yt++)rt=vt[yt],_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,pt,N,rt.data):e.texImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,pt,N,rt.data);v.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(i.TEXTURE_2D,le,ct,J.width,J.height),Bt&&Nt(v,J,pt,N)):e.texImage2D(i.TEXTURE_2D,0,ct,J.width,J.height,0,pt,N,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,ct,vt[0].width,vt[0].height,J.depth);for(let yt=0,Xt=vt.length;yt<Xt;yt++)if(rt=vt[yt],v.format!==Jn)if(pt!==null)if(_t){if(Bt)if(v.layerUpdates.size>0){let oe=Ru(rt.width,rt.height,v.format,v.type);for(let Rt of v.layerUpdates){let Ie=rt.data.subarray(Rt*oe/rt.data.BYTES_PER_ELEMENT,(Rt+1)*oe/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Rt,rt.width,rt.height,1,pt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,J.depth,pt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ct,rt.width,rt.height,J.depth,0,rt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,J.depth,pt,N,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ct,rt.width,rt.height,J.depth,0,pt,N,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,le,ct,vt[0].width,vt[0].height);for(let yt=0,Xt=vt.length;yt<Xt;yt++)rt=vt[yt],v.format!==Jn?pt!==null?_t?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,pt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,rt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,pt,N,rt.data):e.texImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,pt,N,rt.data)}else if(v.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,ct,J.width,J.height,J.depth),Bt)if(v.layerUpdates.size>0){let yt=Ru(J.width,J.height,v.format,v.type);for(let Xt of v.layerUpdates){let oe=J.data.subarray(Xt*yt/J.data.BYTES_PER_ELEMENT,(Xt+1)*yt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,J.width,J.height,1,pt,N,oe)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,N,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,J.width,J.height,J.depth,0,pt,N,J.data);else if(v.isData3DTexture)_t?(Mt&&e.texStorage3D(i.TEXTURE_3D,le,ct,J.width,J.height,J.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,N,J.data)):e.texImage3D(i.TEXTURE_3D,0,ct,J.width,J.height,J.depth,0,pt,N,J.data);else if(v.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(i.TEXTURE_2D,le,ct,J.width,J.height);else{let yt=J.width,Xt=J.height;for(let oe=0;oe<le;oe++)e.texImage2D(i.TEXTURE_2D,oe,ct,yt,Xt,0,pt,N,null),yt>>=1,Xt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),J.parentNode!==yt){yt.appendChild(J),u.add(v),yt.onpaint=Xt=>{let oe=Xt.changedElements;for(let Rt of u)oe.includes(Rt.image)&&(Rt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let oe=i.RGBA,Rt=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,Rt,Ie,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(_t&&Mt){let yt=Q(vt[0]);e.texStorage2D(i.TEXTURE_2D,le,ct,yt.width,yt.height)}for(let yt=0,Xt=vt.length;yt<Xt;yt++)rt=vt[yt],_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt,N,rt):e.texImage2D(i.TEXTURE_2D,yt,ct,pt,N,rt);v.generateMipmaps=!1}else if(_t){if(Mt){let yt=Q(J);e.texStorage2D(i.TEXTURE_2D,le,ct,yt.width,yt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,N,J)}else e.texImage2D(i.TEXTURE_2D,0,ct,pt,N,J);E(v)&&v.mipmapsAutoUpdate===!0&&b(et),ht.__version=at.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ne(w,v,U){if(v.image.length!==6)return;let et=Se(w,v),Y=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+U);let at=n.get(Y);if(Y.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+U);let ht=ue.getPrimaries(ue.workingColorSpace),W=v.colorSpace===is?null:ue.getPrimaries(v.colorSpace),J=v.colorSpace===is||ht===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,ct=[];for(let Rt=0;Rt<6;Rt++)!pt&&!N?ct[Rt]=y(v.image[Rt],!0,s.maxCubemapSize):ct[Rt]=N?v.image[Rt].image:v.image[Rt],ct[Rt]=X(v,ct[Rt]);let rt=ct[0],vt=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),Mt=C(v.internalFormat,vt,_t,v.normalized,v.colorSpace),Bt=v.isVideoTexture!==!0,le=at.__version===void 0||et===!0,yt=Y.dataReady,Xt=M(v,rt);pe(i.TEXTURE_CUBE_MAP,v);let oe;if(v.isDepthTexture){if(Mt=_(v.format===ns,v.type),le)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,rt.width,rt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,rt.width,rt.height,0,vt,_t,null)}else if(pt){Bt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,rt.width,rt.height);for(let Rt=0;Rt<6;Rt++){oe=ct[Rt].mipmaps;for(let Ie=0;Ie<oe.length;Ie++){let on=oe[Ie];v.format!==Jn?vt!==null?Bt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie,0,0,on.width,on.height,vt,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie,Mt,on.width,on.height,0,on.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie,0,0,on.width,on.height,vt,_t,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie,Mt,on.width,on.height,0,vt,_t,on.data)}}}else{if(oe=v.mipmaps,Bt&&le){oe.length>0&&Xt++;let Rt=Q(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(N){Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct[Rt].width,ct[Rt].height,vt,_t,ct[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,ct[Rt].width,ct[Rt].height,0,vt,_t,ct[Rt].data);for(let Ie=0;Ie<oe.length;Ie++){let ls=oe[Ie].image[Rt].image;Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie+1,0,0,ls.width,ls.height,vt,_t,ls.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie+1,Mt,ls.width,ls.height,0,vt,_t,ls.data)}}else{Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,vt,_t,ct[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,vt,_t,ct[Rt]);for(let Ie=0;Ie<oe.length;Ie++){let on=oe[Ie];Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie+1,0,0,vt,_t,on.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ie+1,Mt,vt,_t,on.image[Rt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),at.__version=Y.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function re(w,v,U,et,Y,at){let ht=r.convert(U.format,U.colorSpace),W=r.convert(U.type),J=C(U.internalFormat,ht,W,U.normalized,U.colorSpace),pt=n.get(v),N=n.get(U);if(N.__renderTarget=v,!pt.__hasExternalTextures){let ct=Math.max(1,v.width>>at),rt=Math.max(1,v.height>>at);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,at,J,ct,rt,v.depth,0,ht,W,null):e.texImage2D(Y,at,J,ct,rt,0,ht,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),G(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Y,N.__webglTexture,0,k(v)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Y,N.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(w,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let et=v.depthTexture,Y=et&&et.isDepthTexture?et.type:null,at=_(v.stencilBuffer,Y),ht=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;G(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(v),at,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,w)}else{let et=v.textures;for(let Y=0;Y<et.length;Y++){let at=et[Y],ht=r.convert(at.format,at.colorSpace),W=r.convert(at.type),J=C(at.internalFormat,ht,W,at.normalized,at.colorSpace);G(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(v),J,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(w,v,U){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(v.depthTexture);Y.__renderTarget=v;let at=et?v.depthTexture.image[0]:v.depthTexture.image;(!Y.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),et?bt(v.depthTexture,0):xt(v.depthTexture,0);let ht=Y.__webglTexture,W=k(v),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,pt=v.depthTexture.format===ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===qi)G(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,ht,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,ht,0);else if(v.depthTexture.format===ns)G(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,J,ht,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,pt,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(w){let v=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let Y=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",Y)};et.addEventListener("dispose",Y),v.__depthDisposeCallback=Y}v.__boundDepthTexture=et}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let et=0;et<6;et++)se(v.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?se(v.__webglFramebuffer[0],w,0):se(v.__webglFramebuffer,w,0);else if(U){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Re(v.__webglDepthbuffer[et],w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,at)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Re(v.__webglDepthbuffer,w,!1);else{let Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(w,v,U){let et=n.get(w);v!==void 0&&re(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ee(w)}function B(w){let v=w.texture,U=n.get(w),et=n.get(v);w.addEventListener("dispose",F),D(w);let Y=w.textures,at=w.isWebGLCubeRenderTarget===!0,ht=Y.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),at){U.__webglFramebuffer=[];for(let W=0;W<6;W++)if(v.mipmaps.length>0){U.__webglFramebuffer[W]=[];for(let J=0;J<v.mipmaps.length;J++)U.__webglFramebuffer[W][J]=i.createFramebuffer()}else U.__webglFramebuffer[W]=i.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let W=0;W<v.mipmaps.length;W++)U.__webglFramebuffer[W]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ht)for(let W=0,J=Y.length;W<J;W++){let pt=n.get(Y[W]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&G(w)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let W=0;W<Y.length;W++){let J=Y[W];U.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[W]);let pt=r.convert(J.format,J.colorSpace),N=r.convert(J.type),ct=C(J.internalFormat,pt,N,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),rt=k(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,U.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),pe(i.TEXTURE_CUBE_MAP,v);for(let W=0;W<6;W++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)re(U.__webglFramebuffer[W][J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else re(U.__webglFramebuffer[W],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);E(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let W=0,J=Y.length;W<J;W++){let pt=Y[W],N=n.get(pt),ct=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ct=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,N.__webglTexture),pe(ct,pt),re(U.__webglFramebuffer,w,pt,i.COLOR_ATTACHMENT0+W,ct,0),E(pt)&&b(ct)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,et.__webglTexture),pe(W,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)re(U.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,W,J);else re(U.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,W,0);E(v)?b(W):v.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Ee(w)}function S(w){let v=w.textures;for(let U=0,et=v.length;U<et;U++){let Y=v[U];if(E(Y)&&Y.mipmapsAutoUpdate===!0){let at=R(w),ht=n.get(Y).__webglTexture;e.bindTexture(at,ht),b(at),e.unbindTexture()}}}let st=[];function H(w){if(w.samples>0){if(G(w)===!1){let v=w.textures,U=w.width,et=w.height,Y=i.COLOR_BUFFER_BIT,at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(w),W=v.length>1;if(W)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let N=n.get(v[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,U,et,0,0,U,et,Y,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&st.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let N=n.get(v[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function k(w){return Math.min(s.maxSamples,w.samples)}function G(w){let v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function j(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function X(w,v){let U=w.colorSpace,et=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==Rn&&U!==is&&(ue.getTransfer(U)===Ce?(et!==Jn||Y!==Fn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",U)),v}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=Z,this.getTextureUnits=ut,this.setTextureUnits=Et,this.setTexture2D=xt,this.setTexture2DArray=At,this.setTexture3D=Lt,this.setTextureCube=bt,this.rebindTextures=Me,this.setupRenderTarget=B,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=re,this.useMultisampledRTT=G,this.dispose=$}function UM(i,t){function e(n,s=is){let r,a=ue.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===Jn)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Kl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===jl||n===Ql||n===tc||n===ec||n===oo||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===jl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===Mc||n===lo||n===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:OM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ou,g={},y=e.getContextAttributes(),E=null,b=null,R=[],C=[],_=new Kt,M=null,D=null,A=new en;A.viewport=new Pe;let P=new en;P.viewport=new Pe;let F=[A,P],q=new Dl,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=R[lt];return xt===void 0&&(xt=new Gr,R[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=R[lt];return xt===void 0&&(xt=new Gr,R[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=R[lt];return xt===void 0&&(xt=new Gr,R[lt]=xt),xt.getHandSpace()};function it(lt){let xt=C.indexOf(lt.inputSource);if(xt===-1)return;let At=R[xt];At!==void 0&&(At.update(lt.inputSource,lt.frame,c||a),At.dispatchEvent({type:lt.type,data:lt.inputSource}))}function K(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ft);for(let lt=0;lt<R.length;lt++){let xt=C[lt];xt!==null&&(C[lt]=null,R[lt].disconnect(xt))}L=null,$=null,m.reset();for(let lt in g)delete g[lt];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),D!==null){let lt=D.camera;lt.fov=D.fov,lt.zoom=D.zoom,lt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ft),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Lt=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?ns:qi,Lt=y.stencil?ar:di);let qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new zn(f.textureWidth,f.textureHeight,{format:Jn,type:Fn,depthTexture:new Zi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(lt){for(let xt=0;xt<lt.removed.length;xt++){let At=lt.removed[xt],Lt=C.indexOf(At);Lt>=0&&(C[Lt]=null,R[Lt].disconnect(At))}for(let xt=0;xt<lt.added.length;xt++){let At=lt.added[xt],Lt=C.indexOf(At);if(Lt===-1){for(let qt=0;qt<R.length;qt++)if(qt>=C.length){C.push(At),Lt=qt;break}else if(C[qt]===null){C[qt]=At,Lt=qt;break}if(Lt===-1)break}let bt=R[Lt];bt&&bt.connect(At)}}function V(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let xt=lt.near,At=lt.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),q.near=P.near=A.near=xt,q.far=P.far=A.far=At,(L!==q.near||$!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),L=q.near,$=q.far),q.layers.mask=lt.layers.mask|6,A.layers.mask=q.layers.mask&-5,P.layers.mask=q.layers.mask&-3;let Lt=lt.parent,bt=q.cameras;V(q,Lt);for(let qt=0;qt<bt.length;qt++)V(bt[qt],Lt);q.projectionMatrix.copy(A.projectionMatrix),q.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&lt.isPerspectiveCamera&&(D={camera:lt,fov:lt.fov,zoom:lt.zoom}),Z(lt,q,Lt)};function Z(lt,xt,At){At===null?lt.matrix.copy(xt.matrixWorld):(lt.matrix.copy(At.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(xt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Ws*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(lt){return g[lt]};let ut=null;function Et(lt,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Lt=!1;At.length!==q.cameras.length&&(q.cameras.length=0,Lt=!0);for(let Wt=0;Wt<At.length;Wt++){let pe=At[Wt],Se=null;if(d!==null)Se=d.getViewport(pe);else{let Nt=u.getViewSubImage(f,pe);Se=Nt.viewport,Wt===0&&(t.setRenderTargetTextures(b,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(b))}let ae=F[Wt];ae===void 0&&(ae=new en,ae.layers.enable(Wt),ae.viewport=new Pe,F[Wt]=ae),ae.matrix.fromArray(pe.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(pe.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Se.x,Se.y,Se.width,Se.height),Wt===0&&(q.matrix.copy(ae.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Lt===!0&&q.cameras.push(ae)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Wt=u.getDepthInformation(At[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<At.length;Wt++){let pe=At[Wt].camera;if(pe){let Se=g[pe];Se||(Se=new Va,g[pe]=Se);let ae=u.getCameraImage(pe);Se.sourceTexture=ae}}}}for(let At=0;At<R.length;At++){let Lt=C[At],bt=R[At];Lt!==null&&bt!==void 0&&bt.update(Lt,xt,c||a)}ut&&ut(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Tt=new mm;Tt.setAnimationLoop(Et),this.setAnimationLoop=function(lt){ut=lt},this.dispose=function(){}}},BM=new kt,Em=new te;Em.set(-1,0,0,0,1,0,0,0,1);function kM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Eu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,b=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={};function a(y,E){let b=E.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,E){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let R=E.program;n.updateUBOMapping(y,R);let C=t.render.frame;r[y.id]!==C&&(c(y),r[y.id]=C)}function l(y){let E=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let C=0,_=b.length;C<_;C++){let M=b[C];if(Array.isArray(M))for(let D=0,A=M.length;D<A;D++)h(M[D],C,D,R);else h(M,C,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,b,R){if(f(y,E,b,R)===!0){let C=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let D=0;D<_.length;D++){let A=_[D],P=x(A,!0);u(A,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,y.__data)}}function u(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function f(y,E,b,R){let C=y.value,_=E+"_"+b;if(Array.isArray(C)){R[_]===void 0&&(R[_]=[]);let M=R[_],D=!1;for(let A=0;A<C.length;A++)d(C[A],M,A)===!0&&(D=!0);return D}return d(C,R,_)}function d(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{let R=E[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let E=y.uniforms,b=0,R=16;for(let _=0,M=E.length;_<M;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,P=D.length;A<P;A++){let F=D[A],q=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(E[_])||Array.isArray(F.value),$=b;for(let K=0,ft=q.length;K<ft;K++){let V=q[K],Z=x(V,L),ut=b%R,Et=ut%Z.boundary,Tt=ut+Et;b+=Et,Tt!==0&&R-Tt<Z.storage&&(b+=R-Tt),K===0&&($=b),b+=Z.storage}let it=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new it((b-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let C=b%R;return C>0&&(b+=R-C),y.__size=b,y.__cache={},this}function x(y,E){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function VM(){return Pi===null&&(Pi=new Xr(GM,16,16,bs,pi),Pi.name="DFG_LUT",Pi.minFilter=nn,Pi.magFilter=nn,Pi.wrapS=Pn,Pi.wrapT=Pn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var Rc=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([ql,Xl,Wl]),g=new Set([Fn,di,ea,ar,Hl,Gl]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,C=null,_=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,F=null,q=null,L=null,$=null;this._outputColorSpace=qe;let it=0,K=0,ft=null,V=-1,Z=null,ut=new Pe,Et=new Pe,Tt=null,lt=new Pt(0),xt=0,At=e.width,Lt=e.height,bt=1,qt=null,we=null,Wt=new Pe(0,0,At,Lt),pe=new Pe(0,0,At,Lt),Se=!1,ae=new _s,Nt=new vl,$t=!1,ne=!1,re=new kt,Re=new O,se=new Pe,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function B(){return ft===null?bt:1}let S=n;function st(T,z){return e.getContext(T,z)}let H,k,G,j,X,Q,w,v,U,et,Y,at,ht,W,J,pt,N,ct,rt,vt,_t,Mt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),S===null){let z="webgl2";if(S=st(z,T),S===null)throw st(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(T){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+T.message),T}function le(){H=new tv(S),H.init(),_t=new UM(S,H),k=new Vy(S,H,t,_t),G=new DM(S,H),k.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),q=S.createFramebuffer(),L=S.createFramebuffer(),$=S.createFramebuffer(),j=new iv(S),X=new vM,Q=new FM(S,H,G,X,k,_t,j),w=new Qy(A),v=new rx(S),Mt=new Hy(S,v),U=new ev(S,v,j,Mt),et=new rv(S,U,v,Mt,j),ct=new sv(S,k,Q),J=new Wy(X),Y=new yM(A,w,H,k,Mt,J),at=new kM(A,X),ht=new bM,W=new RM(H),N=new ky(A,w,G,et,p,l),pt=new NM(A,et,k),Bt=new HM(S,j,k,G),rt=new Gy(S,H,j),vt=new nv(S,H,j),j.programs=Y.programs,A.capabilities=k,A.extensions=H,A.properties=X,A.renderLists=ht,A.shadowMap=pt,A.state=G,A.info=j}x!==Fn&&(D=new ov(x,e.width,e.height,o,s,r));let yt=new zu(A,S);this.xr=yt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let T=H.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=H.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T!==void 0&&(bt=T,this.setSize(At,Lt,!1))},this.getSize=function(T){return T.set(At,Lt)},this.setSize=function(T,z,ot=!0){if(yt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,Lt=z,e.width=Math.floor(T*bt),e.height=Math.floor(z*bt),ot===!0&&(e.style.width=T+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(At*bt,Lt*bt).floor()},this.setDrawingBufferSize=function(T,z,ot){At=T,Lt=z,bt=ot,e.width=Math.floor(T*ot),e.height=Math.floor(z*ot),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===Fn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ut)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,z,ot,tt){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,z,ot,tt),G.viewport(ut.copy(Wt).multiplyScalar(B()).round())},this.getScissor=function(T){return T.copy(pe)},this.setScissor=function(T,z,ot,tt){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,z,ot,tt),G.scissor(Et.copy(pe).multiplyScalar(B()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){G.setScissorTest(Se=T)},this.setOpaqueSort=function(T){qt=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,ot=!0){let tt=0;if(T){let nt=!1;if(ft!==null){let wt=ft.texture.format;nt=m.has(wt)}if(nt){let wt=ft.texture.type,Dt=g.has(wt),St=N.getClearColor(),It=N.getClearAlpha(),Gt=St.r,ie=St.g,xe=St.b;Dt?(y[0]=Gt,y[1]=ie,y[2]=xe,y[3]=It,S.clearBufferuiv(S.COLOR,0,y)):(E[0]=Gt,E[1]=ie,E[2]=xe,E[3]=It,S.clearBufferiv(S.COLOR,0,E))}else tt|=S.COLOR_BUFFER_BIT}z&&(tt|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&S.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),N.dispose(),ht.dispose(),W.dispose(),Q.dispose(),X.dispose(),w.dispose(),et.dispose(),U.dispose(),Mt.dispose(),Bt.dispose(),Y.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",cd),yt.removeEventListener("sessionend",hd),Ds.stop()};function Xt(T){T.preventDefault(),Fa("WebGLRenderer: Context Lost."),P=!0}function oe(){Fa("WebGLRenderer: Context Restored."),P=!1;let T=j.autoReset,z=pt.enabled,ot=pt.autoUpdate,tt=pt.needsUpdate,nt=pt.type;le(),j.autoReset=T,pt.enabled=z,pt.autoUpdate=ot,pt.needsUpdate=tt,pt.type=nt}function Rt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ie(T){let z=T.target;z.removeEventListener("dispose",Ie),on(z)}function on(T){ls(T),X.remove(T)}function ls(T){let z=X.get(T).programs;z!==void 0&&(z.forEach(function(ot){Y.releaseProgram(ot)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,ot,tt,nt,wt){z===null&&(z=Ee);let Dt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,St=Q0(T,z,ot,tt,nt);G.setMaterial(tt,Dt);let It=ot.index,Gt=1;if(tt.wireframe===!0){if(It=U.getWireframeAttribute(ot),It===void 0)return;Gt=2}let ie=ot.drawRange,xe=ot.attributes.position,Ft=ie.start*Gt,_e=(ie.start+ie.count)*Gt;wt!==null&&(Ft=Math.max(Ft,wt.start*Gt),_e=Math.min(_e,(wt.start+wt.count)*Gt)),It!==null?(Ft=Math.max(Ft,0),_e=Math.min(_e,It.count)):xe!=null&&(Ft=Math.max(Ft,0),_e=Math.min(_e,xe.count));let je=_e-Ft;if(je<0||je===1/0)return;Mt.setup(nt,tt,St,ot,It);let Ue,Ne=rt;if(It!==null&&(Ue=v.get(It),Ne=vt,Ne.setIndex(Ue)),nt.isMesh)tt.wireframe===!0?(G.setLineWidth(tt.wireframeLinewidth*B()),Ne.setMode(S.LINES)):Ne.setMode(S.TRIANGLES);else if(nt.isLine){let _n=tt.linewidth;_n===void 0&&(_n=1),G.setLineWidth(_n*B()),nt.isLineSegments?Ne.setMode(S.LINES):nt.isLineLoop?Ne.setMode(S.LINE_LOOP):Ne.setMode(S.LINE_STRIP)}else nt.isPoints?Ne.setMode(S.POINTS):nt.isSprite&&Ne.setMode(S.TRIANGLES);if(nt.isBatchedMesh)if(H.get("WEBGL_multi_draw"))Ne.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let _n=nt._multiDrawStarts,Ut=nt._multiDrawCounts,Tn=nt._multiDrawCount,Te=It?v.get(It).bytesPerElement:1,Fs=X.get(tt).currentProgram.getUniforms();for(let yn=0;yn<Tn;yn++)Fs.setValue(S,"_gl_DrawID",yn),Ne.render(_n[yn]/Te,Ut[yn])}else if(nt.isInstancedMesh)Ne.renderInstances(Ft,je,nt.count);else if(ot.isInstancedBufferGeometry){let _n=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ut=Math.min(ot.instanceCount,_n);Ne.renderInstances(Ft,je,Ut)}else Ne.render(Ft,je)};function ld(T,z,ot,tt){F!==null&&T.isNodeMaterial&&F.setObject(tt,T),$t===!0&&J.setState(T,ot,!1),T.transparent===!0&&T.side===Le&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,ba(T,z,tt),T.side=Zn,T.needsUpdate=!0,ba(T,z,tt),T.side=Le):ba(T,z,tt)}this.compile=function(T,z,ot=null){ot===null&&(ot=T),F!==null&&F.renderStart(T,z,ot),C=W.get(ot),C.init(z),M.push(C),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(z.layers)&&(C.pushLight(nt),nt.castShadow&&C.pushShadow(nt))}),T!==ot&&T.traverseVisible(function(nt){nt.isLight&&nt.layers.test(z.layers)&&(C.pushLight(nt),nt.castShadow&&C.pushShadow(nt))}),C.setupLights(),F!==null&&F.updateLights(C.state.lightsArray),ne=this.localClippingEnabled,$t=J.init(this.clippingPlanes,ne),$t===!0&&J.setGlobalState(this.clippingPlanes,z),F!==null&&pt.render(C.state.shadowsArray,ot,z);let tt=new Set;return T.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let wt=nt.material;if(wt)if(Array.isArray(wt))for(let Dt=0;Dt<wt.length;Dt++){let St=wt[Dt];ld(St,ot,z,nt),tt.add(St)}else ld(wt,ot,z,nt),tt.add(wt)}),C=M.pop(),F!==null&&F.renderEnd(),tt},this.compileAsync=function(T,z,ot=null){let tt=this.compile(T,z,ot);return new Promise(nt=>{function wt(){if(tt.forEach(function(Dt){let It=X.get(Dt).currentProgram;(It===void 0||It.isReady())&&tt.delete(Dt)}),tt.size===0){nt(T);return}setTimeout(wt,10)}H.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let oh=null;function J0(T){oh&&oh(T)}function cd(){Ds.stop()}function hd(){Ds.start()}let Ds=new mm;Ds.setAnimationLoop(J0),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(T){oh=T,yt.setAnimationLoop(T),T===null?Ds.stop():Ds.start()},yt.addEventListener("sessionstart",cd),yt.addEventListener("sessionend",hd),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,z);let ot=yt.enabled===!0&&yt.isPresenting===!0,tt=D!==null&&(ft===null||ot)&&D.begin(A,ft);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,z,ft),C=W.get(T,M.length),C.init(z),C.state.textureUnits=Q.getTextureUnits(),M.push(C),re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Nt.setFromArrayCamera(z):ae.setFromProjectionMatrix(re,Kn,z.reversedDepth),ne=this.localClippingEnabled,$t=J.init(this.clippingPlanes,ne),R=ht.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&lh(Dt,z,-1/0,A.sortObjects)}lh(T,z,0,A.sortObjects),R.finish(),F!==null&&F.updateLights(C.state.lightsArray),A.sortObjects===!0&&R.sort(qt,we),Me=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Me&&N.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),$t===!0&&J.beginShadows();let nt=C.state.shadowsArray;if(pt.render(nt,T,z),$t===!0&&J.endShadows(),(tt&&D.hasRenderPass())===!1){let Dt=R.opaque,St=R.transmissive;if(C.setupLights(),z.isArrayCamera){let It=z.cameras;if(St.length>0)for(let Gt=0,ie=It.length;Gt<ie;Gt++){let xe=It[Gt];fd(Dt,St,T,xe)}Me&&N.render(T);for(let Gt=0,ie=It.length;Gt<ie;Gt++){let xe=It[Gt];ud(R,T,xe,xe.viewport)}}else St.length>0&&fd(Dt,St,T,z),Me&&N.render(T),ud(R,T,z)}ft!==null&&K===0&&(Q.updateMultisampleRenderTarget(ft),Q.updateRenderTargetMipmap(ft)),tt&&D.end(A),T.isScene===!0&&T.onAfterRender(A,T,z),Mt.resetDefaultState(),V=-1,Z=null,M.pop(),M.length>0?(C=M[M.length-1],Q.setTextureUnits(C.state.textureUnits),$t===!0&&J.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,F!==null&&F.renderEnd()};function lh(T,z,ot,tt){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)ot=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){let Dt=z.isArrayCamera?Nt:ae;if(!T.frustumCulled||T.intersectsFrustum(Dt)){tt&&se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);let St=et.update(T),It=T.material;It.visible&&R.push(T,St,It,ot,se.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=z.isArrayCamera?Nt:ae;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let St=et.update(T),It=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),se.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),se.copy(St.boundingSphere.center)),se.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(It)){let Gt=St.groups;for(let ie=0,xe=Gt.length;ie<xe;ie++){let Ft=Gt[ie],_e=It[Ft.materialIndex];_e&&_e.visible&&R.push(T,St,_e,ot,se.z,Ft,z)}}else It.visible&&R.push(T,St,It,ot,se.z,null,z)}}}let wt=T.children;for(let Dt=0,St=wt.length;Dt<St;Dt++)lh(wt[Dt],z,ot,tt)}function ud(T,z,ot,tt){let{opaque:nt,transmissive:wt,transparent:Dt}=T;C.setupLightsView(ot),$t===!0&&J.setGlobalState(A.clippingPlanes,ot),tt&&G.viewport(ut.copy(tt)),nt.length>0&&Fo(nt,z,ot),wt.length>0&&Fo(wt,z,ot),Dt.length>0&&Fo(Dt,z,ot),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function fd(T,z,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[tt.id]===void 0){let Ft=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[tt.id]=new zn(1,1,{generateMipmaps:!0,type:Ft?pi:Fn,minFilter:$n,samples:Math.max(4,k.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let wt=C.state.transmissionRenderTarget[tt.id],Dt=tt.viewport||ut;wt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),It=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(lt),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Me&&N.render(ot);let ie=A.toneMapping;A.toneMapping=Ci;let xe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),C.setupLightsView(tt),$t===!0&&J.setGlobalState(A.clippingPlanes,tt),Fo(T,ot,tt),Q.updateMultisampleRenderTarget(wt),Q.updateRenderTargetMipmap(wt),H.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let _e=0,je=z.length;_e<je;_e++){let Ue=z[_e],{object:Ne,geometry:_n,material:Ut,group:Tn}=Ue;if(Ut.side===Le&&Ne.layers.test(tt.layers)){let Te=Ut.side;Ut.side=mn,Ut.needsUpdate=!0,dd(Ne,ot,tt,_n,Ut,Tn),Ut.side=Te,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Q.updateMultisampleRenderTarget(wt),Q.updateRenderTargetMipmap(wt))}A.setRenderTarget(St,It,Gt),A.setClearColor(lt,xt),xe!==void 0&&(tt.viewport=xe),A.toneMapping=ie}function Fo(T,z,ot){let tt=z.isScene===!0?z.overrideMaterial:null;for(let nt=0,wt=T.length;nt<wt;nt++){let Dt=T[nt],{object:St,geometry:It,group:Gt}=Dt,ie=Dt.material;ie.allowOverride===!0&&tt!==null&&(ie=tt),St.layers.test(ot.layers)&&dd(St,z,ot,It,ie,Gt)}}function dd(T,z,ot,tt,nt,wt){F!==null&&nt.isNodeMaterial&&F.setObject(T,nt),T.onBeforeRender(A,z,ot,tt,nt,wt),T.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),nt.onBeforeRender(A,z,ot,tt,T,wt),nt.transparent===!0&&nt.side===Le&&nt.forceSinglePass===!1?(nt.side=mn,nt.needsUpdate=!0,A.renderBufferDirect(ot,z,tt,nt,T,wt),nt.side=Zn,nt.needsUpdate=!0,A.renderBufferDirect(ot,z,tt,nt,T,wt),nt.side=Le):A.renderBufferDirect(ot,z,tt,nt,T,wt),T.onAfterRender(A,z,ot,tt,nt,wt)}function pd(T){let z=0;for(let ot of T)ot.texture!==null&&z++;return z}function ba(T,z,ot){z.isScene!==!0&&(z=Ee);let tt=X.get(T),nt=C.state.lights,wt=C.state.shadowsArray,Dt=nt.state.version,St=Y.getParameters(T,nt.state,wt,z,ot,C.state.lightProbeGridArray),It=Y.getProgramCacheKey(St),Gt=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,tt.fog=z.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=w.get(T.envMap||tt.environment,ie),tt.envMapRotation=tt.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",Ie),Gt=new Map,tt.programs=Gt,tt.programVariants=new Map);let xe=Gt.get(It);if(xe!==void 0){if(tt.currentProgram===xe&&tt.lightsStateVersion===Dt)return gd(T,St),xe}else St.uniforms=Y.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,ot,St),T.onBeforeCompile(St,A),xe=Y.acquireProgram(St,It),Gt.set(It,xe),tt.uniforms=St.uniforms;let Ft=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=J.uniform),gd(T,St),tt.needsLights=eg(T),tt.lightsStateVersion=Dt,tt.needsLights&&(Ft.ambientLightColor.value=nt.state.ambient,Ft.lightProbe.value=nt.state.probe,Ft.sunLights.value=nt.state.sun,Ft.sunLightShadows.value=nt.state.sunShadow,Ft.directionalLights.value=nt.state.directional,Ft.directionalLightShadows.value=nt.state.directionalShadow,Ft.spotLights.value=nt.state.spot,Ft.spotLightShadows.value=nt.state.spotShadow,Ft.rectAreaLights.value=nt.state.rectArea,Ft.ltc_1.value=nt.state.rectAreaLTC1,Ft.ltc_2.value=nt.state.rectAreaLTC2,Ft.pointLights.value=nt.state.point,Ft.pointLightShadows.value=nt.state.pointShadow,Ft.hemisphereLights.value=nt.state.hemi,Ft.sunShadowMatrix.value=nt.state.sunShadowMatrix,Ft.sunShadowCascade.value=nt.state.sunShadowCascade,Ft.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ft.spotLightMatrix.value=nt.state.spotLightMatrix,Ft.spotLightMap.value=nt.state.spotLightMap,Ft.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=pd(C.state.lightProbeGridArray),tt.currentProgram=xe,tt.uniformsList=null,xe}function j0(T,z,ot,tt,nt){let wt=X.get(T),Dt=wt.currentProgram.id+","+tt+","+nt,St=wt.programVariants.get(Dt);return St===void 0?(St=ba(T,z,ot),wt.programVariants.set(Dt,St)):(wt.currentProgram=St,wt.uniformsList=null,wt.outputColorSpace=tt,wt.toneMapping=nt),St}function md(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ia.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function gd(T,z){let ot=X.get(T);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function Q0(T,z,ot,tt,nt){z.isScene!==!0&&(z=Ee),Q.resetTextureUnits();let wt=z.fog,Dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?z.environment:null,St=ft===null?A.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ue.workingColorSpace,It=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Gt=w.get(tt.envMap||Dt,It),ie=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ft=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,je=!!ot.morphAttributes.color,Ue=Ci;tt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ue=A.toneMapping);let Ne=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_n=Ne!==void 0?Ne.length:0,Ut=X.get(tt),Tn=C.state.lights;if($t===!0&&(ne===!0||T!==Z)){let ke=T===Z&&tt.id===V;J.setState(tt,T,ke)}let Te=!1,Fs=!1;tt.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Tn.state.version||nt.isBatchedMesh&&Ut.batching===!1||!nt.isBatchedMesh&&Ut.batching===!0||nt.isBatchedMesh&&Ut.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Ut.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Ut.instancing===!1||!nt.isInstancedMesh&&Ut.instancing===!0||nt.isSkinnedMesh&&Ut.skinning===!1||!nt.isSkinnedMesh&&Ut.skinning===!0||nt.isInstancedMesh&&Ut.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Ut.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Ut.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Ut.instancingMorph===!1&&nt.morphTexture!==null||Ut.envMap!==Gt||tt.fog===!0&&Ut.fog!==wt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==J.numPlanes||Ut.numIntersection!==J.numIntersection)||Ut.vertexAlphas!==ie||Ut.vertexTangents!==xe||Ut.morphTargets!==Ft||Ut.morphNormals!==_e||Ut.morphColors!==je||Ut.morphTargetsCount!==_n||Ut.numLightProbeGrids!==pd(C.state.lightProbeGridArray)?Te=!0:(Ut.outputColorSpace!==St||Ut.toneMapping!==Ue)&&(Fs=!0):(Te=!0,Ut.__version=tt.version);let yn=Ut.currentProgram;(Te===!0||Fs===!0)&&(yn=Fs===!0?j0(tt,z,nt,St,Ue):ba(tt,z,nt),F&&tt.isNodeMaterial&&F.onUpdateProgram(tt,yn,Ut));let Uo=!1,cs=!1,Us=!1,be=yn.getUniforms(),pn=Ut.uniforms;if(G.useProgram(yn.program)&&(Uo=!0,cs=!0,Us=!0),tt.id!==V&&(V=tt.id,cs=!0),Uo||Z!==T){G.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(S,"projectionMatrix",T.projectionMatrix),be.setValue(S,"viewMatrix",T.matrixWorldInverse);let ln=be.map.cameraPosition;ln!==void 0&&ln.setValue(S,Re.setFromMatrixPosition(T.matrixWorld)),k.logarithmicDepthBuffer&&be.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&be.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,cs=!0,Us=!0)}if(Ut.needsLights&&(Tn.state.sunShadowMap.length>0&&be.setValue(S,"sunShadowMap",Tn.state.sunShadowMap,Q),Tn.state.directionalShadowMap.length>0&&be.setValue(S,"directionalShadowMap",Tn.state.directionalShadowMap,Q),Tn.state.spotShadowMap.length>0&&be.setValue(S,"spotShadowMap",Tn.state.spotShadowMap,Q),Tn.state.pointShadowMap.length>0&&be.setValue(S,"pointShadowMap",Tn.state.pointShadowMap,Q)),nt.isSkinnedMesh){be.setOptional(S,nt,"bindMatrix"),be.setOptional(S,nt,"bindMatrixInverse");let ke=nt.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(S,"boneTexture",ke.boneTexture,Q))}nt.isBatchedMesh&&(be.setOptional(S,nt,"batchingTexture"),be.setValue(S,"batchingTexture",nt._matricesTexture,Q),be.setOptional(S,nt,"batchingIdTexture"),be.setValue(S,"batchingIdTexture",nt._indirectTexture,Q),be.setOptional(S,nt,"batchingColorTexture"),nt._colorsTexture!==null&&be.setValue(S,"batchingColorTexture",nt._colorsTexture,Q));let oi=ot.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ct.update(nt,ot,yn),(cs||Ut.receiveShadow!==nt.receiveShadow)&&(Ut.receiveShadow=nt.receiveShadow,be.setValue(S,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=VM()),cs){if(be.setValue(S,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&tg(pn,Us),wt&&tt.fog===!0&&at.refreshFogUniforms(pn,wt),at.refreshMaterialUniforms(pn,tt,bt,Lt,C.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ke=b,ln=0;for(let zi of C.state.lightProbeGridArray)zi.texture!==null&&(ke.textures[ln]=zi.texture,ke.min[ln]=zi.boundingBox.min,ke.max[ln]=zi.boundingBox.max,ke.resolution[ln]=zi.resolution,ln++);for(let zi in ke)ke[zi].length=ln;pn.probesSH.value=ke.textures,pn.probesMin.value=ke.min,pn.probesMax.value=ke.max,pn.probesResolution.value=ke.resolution}ia.upload(S,md(Ut),pn,Q)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ia.upload(S,md(Ut),pn,Q),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&be.setValue(S,"center",nt.center),be.setValue(S,"modelViewMatrix",nt.modelViewMatrix),be.setValue(S,"normalMatrix",nt.normalMatrix),be.setValue(S,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let ke=tt.uniformsGroups;for(let ln=0,zi=ke.length;ln<zi;ln++){let _d=ke[ln];Bt.update(_d,yn),Bt.bind(_d,yn)}}return yn}function tg(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function eg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(T,z,ot){let tt=X.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=z,X.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let ot=X.get(T);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,ot=0){ft=T,it=z,K=ot;let tt=null,nt=!1,wt=!1;if(T){let St=X.get(T);if(St.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(S.FRAMEBUFFER,St.__webglFramebuffer),ut.copy(T.viewport),Et.copy(T.scissor),Tt=T.scissorTest,G.viewport(ut),G.scissor(Et),G.setScissorTest(Tt),V=-1;return}else if(St.__webglFramebuffer===void 0)Q.setupRenderTarget(T);else if(St.__hasExternalTextures)Q.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(St.__boundDepthTexture!==ie){if(ie!==null&&X.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let Gt=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?tt=Gt[z][ot]:tt=Gt[z],nt=!0):T.samples>0&&Q.useMultisampledRTT(T)===!1?tt=X.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?tt=Gt[ot]:tt=Gt,ut.copy(T.viewport),Et.copy(T.scissor),Tt=T.scissorTest}else ut.copy(Wt).multiplyScalar(bt).floor(),Et.copy(pe).multiplyScalar(bt).floor(),Tt=Se;if(ot!==0&&(tt=q),G.bindFramebuffer(S.FRAMEBUFFER,tt)&&G.drawBuffers(T,tt),G.viewport(ut),G.scissor(Et),G.setScissorTest(Tt),nt){let St=X.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,ot)}else if(wt){let St=z;for(let It=0;It<T.textures.length;It++){let Gt=X.get(T.textures[It]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+It,Gt.__webglTexture,ot,St)}}else if(T!==null&&ot!==0){let St=X.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,St.__webglTexture,ot)}V=-1};function xd(T){let z=X.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=k.textureFormatReadable(T.format),z.__typeReadable=k.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,ot,tt,nt,wt,Dt,St=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It){G.bindFramebuffer(S.FRAMEBUFFER,It);try{let Gt=T.textures[St],ie=Gt.format,xe=Gt.type;T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+St);let Ft=xd(Gt);if(Ft.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-tt&&ot>=0&&ot<=T.height-nt&&S.readPixels(z,ot,tt,nt,_t.convert(ie),_t.convert(xe),wt)}finally{let Gt=ft!==null?X.get(ft).__webglFramebuffer:null;G.bindFramebuffer(S.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,z,ot,tt,nt,wt,Dt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It)if(z>=0&&z<=T.width-tt&&ot>=0&&ot<=T.height-nt){G.bindFramebuffer(S.FRAMEBUFFER,It);let Gt=T.textures[St],ie=Gt.format,xe=Gt.type;T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+St);let Ft=xd(Gt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,_e),S.bufferData(S.PIXEL_PACK_BUFFER,wt.byteLength,S.STREAM_READ),S.readPixels(z,ot,tt,nt,_t.convert(ie),_t.convert(xe),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null);let je=ft!==null?X.get(ft).__webglFramebuffer:null;G.bindFramebuffer(S.FRAMEBUFFER,je);let Ue=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Gp(S,Ue,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,_e),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,wt),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(_e),S.deleteSync(Ue),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,ot=0){let tt=Math.pow(2,-ot),nt=Math.floor(T.image.width*tt),wt=Math.floor(T.image.height*tt),Dt=z!==null?z.x:0,St=z!==null?z.y:0;Q.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,ot,0,0,Dt,St,nt,wt),G.unbindTexture()},this.copyTextureToTexture=function(T,z,ot=null,tt=null,nt=0,wt=0){let Dt,St,It,Gt,ie,xe,Ft,_e,je,Ue=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(ot!==null)Dt=ot.max.x-ot.min.x,St=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Gt=ot.min.x,ie=ot.min.y,xe=ot.isBox3?ot.min.z:0;else{let be=Math.pow(2,-nt);Dt=Math.floor(Ue.width*be),St=Math.floor(Ue.height*be),T.isDataArrayTexture?It=Ue.depth:T.isData3DTexture?It=Math.floor(Ue.depth*be):It=1,Gt=0,ie=0,xe=0}tt!==null?(Ft=tt.x,_e=tt.y,je=tt.z):(Ft=0,_e=0,je=0);let Ne=_t.convert(z.format),_n=_t.convert(z.type),Ut;z.isData3DTexture?(Q.setTexture3D(z,0),Ut=S.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Q.setTexture2DArray(z,0),Ut=S.TEXTURE_2D_ARRAY):(Q.setTexture2D(z,0),Ut=S.TEXTURE_2D),G.activeTexture(S.TEXTURE0),G.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,z.flipY),G.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),G.pixelStorei(S.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=G.getParameter(S.UNPACK_ROW_LENGTH),Te=G.getParameter(S.UNPACK_IMAGE_HEIGHT),Fs=G.getParameter(S.UNPACK_SKIP_PIXELS),yn=G.getParameter(S.UNPACK_SKIP_ROWS),Uo=G.getParameter(S.UNPACK_SKIP_IMAGES);G.pixelStorei(S.UNPACK_ROW_LENGTH,Ue.width),G.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ue.height),G.pixelStorei(S.UNPACK_SKIP_PIXELS,Gt),G.pixelStorei(S.UNPACK_SKIP_ROWS,ie),G.pixelStorei(S.UNPACK_SKIP_IMAGES,xe);let cs=T.isDataArrayTexture||T.isData3DTexture,Us=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let be=X.get(T),pn=X.get(z),oi=X.get(be.__renderTarget),ke=X.get(pn.__renderTarget);G.bindFramebuffer(S.READ_FRAMEBUFFER,oi.__webglFramebuffer),G.bindFramebuffer(S.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ln=0;ln<It;ln++)cs&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,X.get(T).__webglTexture,nt,xe+ln),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,X.get(z).__webglTexture,wt,je+ln)),S.blitFramebuffer(Gt,ie,Gt+Dt,ie+St,Ft,_e,Ft+Dt,_e+St,S.DEPTH_BUFFER_BIT,S.NEAREST);G.bindFramebuffer(S.READ_FRAMEBUFFER,null),G.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(nt!==0||T.isRenderTargetTexture||X.has(T)){let be=X.get(T),pn=X.get(z);G.bindFramebuffer(S.READ_FRAMEBUFFER,L),G.bindFramebuffer(S.DRAW_FRAMEBUFFER,$);for(let oi=0;oi<It;oi++)cs?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,be.__webglTexture,nt,xe+oi):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,be.__webglTexture,nt),Us?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pn.__webglTexture,wt,je+oi):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,pn.__webglTexture,wt),nt!==0?S.blitFramebuffer(Gt,ie,Gt+Dt,ie+St,Ft,_e,Ft+Dt,_e+St,S.COLOR_BUFFER_BIT,S.NEAREST):Us?S.copyTexSubImage3D(Ut,wt,Ft,_e,je+oi,Gt,ie,Dt,St):S.copyTexSubImage2D(Ut,wt,Ft,_e,Gt,ie,Dt,St);G.bindFramebuffer(S.READ_FRAMEBUFFER,null),G.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Us?T.isDataTexture||T.isData3DTexture?S.texSubImage3D(Ut,wt,Ft,_e,je,Dt,St,It,Ne,_n,Ue.data):z.isCompressedArrayTexture?S.compressedTexSubImage3D(Ut,wt,Ft,_e,je,Dt,St,It,Ne,Ue.data):S.texSubImage3D(Ut,wt,Ft,_e,je,Dt,St,It,Ne,_n,Ue):T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,wt,Ft,_e,Dt,St,Ne,_n,Ue.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,wt,Ft,_e,Ue.width,Ue.height,Ne,Ue.data):S.texSubImage2D(S.TEXTURE_2D,wt,Ft,_e,Dt,St,Ne,_n,Ue);G.pixelStorei(S.UNPACK_ROW_LENGTH,Tn),G.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Te),G.pixelStorei(S.UNPACK_SKIP_PIXELS,Fs),G.pixelStorei(S.UNPACK_SKIP_ROWS,yn),G.pixelStorei(S.UNPACK_SKIP_IMAGES,Uo),wt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&S.generateMipmap(Ut),G.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&Q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),G.unbindTexture()},this.resetState=function(){it=0,K=0,ft=null,G.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function Bu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Tm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Tm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new jt(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function ku(i,t){if(t===pu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===na||t===co){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===na)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Am(i){let t=new Map,e=new Map,n=i.clone();return Rm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Rm(i.children[n],t.children[n],e)}var Pc=class extends Ri{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Yu(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new Wu(e)}),this.register(function(e){return new Lc(e,de.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Lc(e,de.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new lf(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(t);a=es.resolveURL(c,this.path)}else a=es.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Kr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Nm){try{a[de.KHR_BINARY_GLTF]=new cf(t)}catch(u){s&&s(u);return}r=JSON.parse(a[de.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:a[u]=new Xu;break;case de.KHR_DRACO_MESH_COMPRESSION:a[u]=new hf(r,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:a[u]=new uf;break;case de.KHR_MESH_QUANTIZATION:a[u]=new ff;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function WM(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Ge(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wu=class{constructor(t){this.parser=t,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Pt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new tr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ja(h),c.distance=u;break;case"spot":c=new $a(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ni(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},Xu=class{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return Cn}extendParams(t,e,n){let s=[];t.color=new Pt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Rn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,qe))}return Promise.all(s)}},qu=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Yu=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Kt(r,r)}return Promise.all(s)}},Ku=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zu=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$u=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ju=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Pt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,qe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ju=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Qu=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Pt().setRGB(r[0],r[1],r[2],Rn),Promise.all(s)}},tf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IOR}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ef=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Pt().setRGB(r[0],r[1],r[2],Rn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,qe)),Promise.all(s)}},nf=class{constructor(t){this.parser=t,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},sf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ge(this.parser,t,this.name)!==null?In:null}extendMaterialParams(t,e){let n=Ge(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},rf=class{constructor(t){this.parser=t,this.name=de.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},af=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},of=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},Lc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},lf=class{constructor(t){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new kt,m=new O,g=new ze,y=new O(1,1,1),E=new Nn(p.geometry,p.material,f);for(let R=0;R<f;R++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,R),l.SCALE&&y.fromBufferAttribute(l.SCALE,R),E.setMatrixAt(R,x.compose(m,g,y));let b=null;for(let R in l)if(R==="_COLOR_0"){let C=l[R];E.instanceColor=new kn(C.array,C.itemSize,C.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(b===null){let _=E.geometry;b=new fe,b.name=_.name;for(let M in _.attributes)b.setAttribute(M,_.attributes[M]);for(let M in _.morphAttributes)b.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let M of _.groups)b.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),E.geometry=b}let C=l[R];b.setAttribute(R,new kn(C.array,C.itemSize,C.normalized))}Ae.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Nm="glTF",mo=12,Cm={JSON:1313821514,BIN:5130562},cf=class{constructor(t){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-mo,r=new DataView(t,mo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Cm.JSON){let c=new Uint8Array(t,mo+a,o);this.content=n.decode(c)}else if(l===Cm.BIN){let c=mo+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=pf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=pf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=oa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(d)},o,c,Rn,f)})})}},uf=class{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},ff=class{constructor(){this.name=de.KHR_MESH_QUANTIZATION}},Nc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,p=t*c,x=p-c,m=-2*d+3*f,g=d-f,y=1-m,E=g-f+u;for(let b=0;b!==o;b++){let R=a[x+b+o],C=a[x+b+l]*h,_=a[p+b+o],M=a[p+b]*h;r[b]=y*R+E*C+m*_+g*M}return r}},XM=new ze,df=class extends Nc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return XM.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Im={9728:Ke,9729:nn,9984:Bl,9985:ta,9986:rr,9987:$n},Pm={33071:Pn,33648:Ur,10497:fi},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function lr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ni(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function KM(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ZM(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $M(i){let t,e=i.extensions&&i.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Vu(e.attributes):t=i.indices+":"+Vu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Vu(i.targets[n]);return t}function Vu(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function mf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jM=new kt,gf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new WM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return lr(r,o,s),Ni(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(es.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hu[s.type],o=oa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new jt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Hu[s.type],c=oa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==u){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=e.cache.get(y);E||(x=new c(o,g*d,s.count*d/h),E=new Vr(x,d/h),e.cache.add(y,E)),m=new Wr(E,l,f%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),m=new jt(x,l,p);if(s.sparse!==void 0){let g=Hu.SCALAR,y=oa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,R=new y(a[1],E,s.sparse.count*g),C=new c(a[2],b,s.sparse.count*l);o!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,M=R.length;_<M;_++){let D=R[_];if(m.setX(D,C[_*l]),l>=2&&m.setY(D,C[_*l+1]),l>=3&&m.setZ(D,C[_*l+2]),l>=4&&m.setW(D,C[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Im[f.magFilter]||nn,h.minFilter=Im[f.minFilter]||$n,h.wrapS=Pm[f.wrapS]||fi,h.wrapT=Pm[f.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ke&&h.minFilter!==nn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){e.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;e.isImageBitmapLoader===!0&&(x=function(m){let g=new sn(m);g.needsUpdate=!0,d(g)}),e.load(es.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Ni(f,a),f.userData.mimeType=a.mimeType||JM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[de.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new qr,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ys,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return me}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},l=r.extensions||{},c=[];if(l[de.KHR_MATERIALS_UNLIT]){let u=s[de.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Pt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Rn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Le);let h=r.alphaMode||Gu.OPAQUE;if(h===Gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Gu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Cn&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Kt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Cn&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Cn){let u=r.emissiveFactor;o.emissive=new Pt().setRGB(u[0],u[1],u[2],Rn)}return r.emissiveTexture!==void 0&&a!==Cn&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,qe)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ni(u,r),e.associations.set(u,{materials:t}),r.extensions&&lr(s,u,r),u})}createUniqueName(t){let e=De.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Lm(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=$M(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[de.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Lm(new fe,c,e),c.mode===jn.TRIANGLE_STRIP?f=f.then(d=>ku(d,co)):c.mode===jn.TRIANGLE_FAN&&(f=f.then(d=>ku(d,na))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?YM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],m=a[d],g,y=c[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0){let E=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&b?new Yi(x,y):new Qt(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===jn.LINES)g=new Ys(x,y);else if(m.mode===jn.LINE_STRIP)g=new qs(x,y);else if(m.mode===jn.LINE_LOOP)g=new ka(x,y);else if(m.mode===jn.POINTS)g=new Ks(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ZM(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Ni(g,r),m.extensions&&lr(s,g,m),e.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new He;r.extensions&&lr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new en(Ec.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Qs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ni(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new kt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ki(o,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let E=0,b=f.length;E<b;E++){let R=f[E],C=d[E],_=p[E],M=x[E],D=m[E];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let A=n._createAnimationTracks(R,C,_,M,D);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}let y=new Ya(r,void 0,g);return Ni(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ti:c.length>1?h=new He:c.length===1?h=c[0]:h=new Ae,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&lr(n,h,r),r.matrix!==void 0){let u=new kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new He;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&lr(e,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Am(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Ln||f instanceof sn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ss[r.path]===Ss.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(Ss[r.path]){case Ss.weights:h=ji;break;case Ss.rotation:h=Qi;break;case Ss.translation:case Ss.scale:h=Ms;break;default:n.itemSize===1?h=ji:h=Ms;break}let u=s.interpolation!==void 0?qM[s.interpolation]:Vs,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+Ss[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=mf(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Qi?df:Nc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function QM(i,t,e){let n=t.attributes,s=new Bn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let h=mf(oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=mf(oa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Lm(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=pf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return ue.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`),Ni(i,t),QM(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?KM(i,t.targets,e):i})}var gt=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,ee=(i,t,e)=>{let n=gt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ws(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var la=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function t1(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ht(Ht(la(e,n),la(e+1,n),a),Ht(la(e,n+1),la(e+1,n+1),a),o)}function Wn(i,t,e=4){let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*t1(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var Fi=2450,En=700,ye=Fi/En,Ot=Fi/2,Vn=-2.2,Zt={x:-165,z:222,w:120,d:84},Di={x:126,z:233,w:146,d:134},ca={x:325,z:190,r:78},hr={x:885,z:45,r:285,h:25},fn={x:905,z:-32,w:190,d:124,t:10.5},Qn={x:0,z:458,w:590,d:62},Oe={x:985,z:128,r:46,y:18.6},zm=(i,t)=>Math.max(Math.abs(i-fn.x)-fn.w/2,Math.abs(t-fn.z)-fn.d/2)+(Wn(i/26+4,t/26,2)-.5)*13,Bm=(i,t)=>Math.abs(i-fn.x)<110&&Math.abs(t-fn.z)<76&&zm(i,t)<3;function xf(i,t){let e=Math.hypot(i,t),n=(Wn(i/150,t/150,3)-.5)*13+3,s=122*Math.exp(-(((i-20)/225)**2+((t+335)/180)**2));n+=s+(Wn(i/70+40,t/70,3)-.5)*s*.22;let r=ee(470,690,e+(Wn(i/120+9,t/120,2)-.5)*120),a=Math.hypot((i-hr.x)/1.02,(t-hr.z)/1)+(Wn(i/110+21,t/110+5,2)-.5)*90,o=1-ee(hr.r*.92,hr.r*1.3,a);if(n+=r*(95+Wn(i/95+3,t/95,4)*175)*(1-o),o>0&&(n=Ht(n,hr.h+(Wn(i/130+7,t/130+3,3)-.5)*15,o)),o>.5){let c=Math.hypot(i-Oe.x,(t-Oe.z)/1.1)+(Wn(i/30,t/30+8,2)-.5)*16;n=Ht(Oe.y-6,n,ee(Oe.r*.55,Oe.r*1.3,c))}let l=Math.hypot((i-ca.x)/1.15,t-ca.z)+(Wn(i/40,t/40,2)-.5)*26;return n=Ht(-8,n,ee(ca.r*.55,ca.r*1.25,l)),n}var e1=[{id:"tal",w:8,closed:!0,type:"asphalt",p:[[-40,150],[60,165],[150,130],[225,70],[330,60],[430,110],[455,200],[420,290],[320,320],[200,300],[110,330],[0,370],[-130,360],[-250,320],[-330,250],[-350,150],[-300,60],[-210,40],[-130,90]]},{id:"pass",w:7.2,type:"asphalt",p:[[-210,40],[-232,-20],[-190,-80],[-90,-95],[20,-88],[95,-105],[105,-150],[35,-172],[-80,-165],[-160,-185],[-165,-235],[-85,-257],[20,-245],[88,-275],[75,-325],[15,-350],[35,-400],[120,-410],[195,-365],[235,-295],[215,-225],[262,-165],[325,-115],[300,-50],[252,10],[225,70]]},{id:"gasse",w:6,type:"asphalt",p:[[5,158],[12,205],[40,250],[20,310],[0,370]]},{id:"zufahrt",w:6,type:"asphalt",p:[[-130,90],[-150,130],[-162,185]]},{id:"schotter",w:4.6,type:"gravel",p:[[-350,150],[-395,60],[-385,-40],[-330,-120],[-310,-210],[-235,-295],[-130,-325],[-50,-322],[15,-350]]},{id:"kart",w:9,closed:!0,type:"asphalt",kerb:!0,step:2,name:"Kartbahn",p:[[112,183],[150,180],[180,190],[186,210],[166,224],[130,214],[112,228],[128,246],[166,242],[186,258],[172,284],[126,290],[90,280],[92,252],[78,228],[72,200]]},{id:"kartzu",w:5.5,type:"asphalt",p:[[30,229],[52,222],[76,220]]},{id:"cross",w:7,closed:!0,type:"dirt",step:1,name:"Crossstrecke",p:[[-60,-54],[-15,-54],[30,-46],[74,-56],[106,-40],[98,-10],[60,-14],[24,2],[40,28],[84,24],[94,46],[56,58],[4,48],[-26,20],[-60,32],[-92,46],[-114,20],[-74,2],[-66,-18],[-100,-24],[-96,-48]]},{id:"crosszu",w:4.6,type:"gravel",p:[[-130,90],[-118,66],[-98,50]]},{id:"seeweg",w:4.2,type:"gravel",p:[[225,70],[215,140],[200,200],[215,260],[200,300]]},{id:"ring",w:7.4,closed:!0,type:"asphalt",name:"Osttal",p:[[757,142],[800,212],[885,248],[985,226],[1052,160],[1072,60],[1040,-50],[960,-122],[860,-134],[772,-88],[728,-8],[727,75]]},{id:"tunnel",w:8,type:"asphalt",lin:!0,tun:1,p:[[455,200],[482,196],[520,182],[570,168],[620,160],[670,158],[715,152],[757,142]]},{id:"dorf",w:6,type:"asphalt",p:[[727,75],[775,62],[830,72],[880,96],[915,150],[920,200],[930,242]]},{id:"hoch",w:7,type:"asphalt",sm:40,mx:.2,tun:1,p:[[860,-134],[838,-182],[780,-205],[712,-198],[655,-232],[662,-290],[712,-330],[690,-382],[618,-392],[560,-352],[505,-322],[452,-346],[395,-382],[335,-384],[288,-346],[264,-310],[235,-295]]},{id:"bruchzu",w:5.4,type:"gravel",p:[[960,-122],[955,-94],[928,-62],[890,-44],[856,-26]]},{id:"feldzu",w:6,type:"asphalt",p:[[0,370],[4,402],[0,446]]},{id:"feld",w:24,type:"asphalt",lin:!0,cw:34,name:"Flugplatz",p:[[-275,458],[0,458],[275,458]]},{id:"wald",w:3.6,type:"gravel",p:[[-395,60],[-438,78],[-462,20],[-440,-30],[-470,-86],[-436,-134],[-458,-190],[-408,-222],[-392,-272],[-340,-262],[-310,-210]]}],n1=[[-205,238,90,"L"],[-140,206,270,"L"],[-178,252,90,"S"],[-135,245,270,"S"],[-60,345,100,"S",1],[-262,-95,10,"L"],[-268,240,150,"L"],[-20,-300,170,"L"],[60,-205,180,"S"],[-285,180,60,"L"],[270,-20,160,"S"],[270,35,270,"L"],[868,-60,90,"XL"],[940,-4,270,"XL"],[905,12,90,"L"],[846,-16,100,"L"],[972,-42,180,"S"],[760,20,350,"L"]],i1={S:{L:4.5,W:3.4,H:1.15},L:{L:8,W:4.4,H:2.5},XL:{L:12,W:6.6,H:3.75}};function s1(i,t,e=3){let n=new Xa(i.map(o=>new O(o[0],0,o[1])),t,"centripetal"),s=n.getLength();n.arcLengthDivisions=600,n.updateArcLengths();let r=Math.round(s/e),a=[];for(let o=0;o<(t?r:r+1);o++){let l=n.getPointAt(o/r);a.push({x:l.x,z:l.z,h:0})}return{s:a,len:s,step:s/r}}var cr=10,Dm=Math.ceil(Fi/cr),Uc=class{constructor(){this.roads=[];for(let t of e1)this.roads.push({...t,...s1(this.square(t),t.closed,t.step)});this.joins(),this.hashGrid=new Map,this.kartH=xf(Di.x,Di.z)*.4+2.2,this.parkH=xf(Zt.x,Zt.z)*.5+1.5,this.feldH=4.6,this.bruchH=hr.h-fn.t,this.profile(),this.carve(),this.under(),this.index(),this.ramps=n1.map(([t,e,n,s,r])=>{let a=-n*Math.PI/180,o=i1[s],l=-Math.sin(a),c=-Math.cos(a),h=this.ground(t-l*o.L/2,e-c*o.L/2,!0).h,u=this.ground(t+l*o.L/2,e+c*o.L/2,!0).h;return{x:t,z:e,yaw:a,t:s,...o,fx:l,fz:c,a:h,b:u}}),this.circles=[],this.boxes=[],this.cgrid=new Map}square(t){if(!["tunnel","hoch","dorf","bruchzu","feldzu","wald"].includes(t.id))return t.p;let e=t.p.map(n=>[...n]);for(let n of[0,1]){n&&e.reverse();let s=this.parent(e[0][0],e[0][1]);if(s){let{o:r,i:a}=s,o=r.s,l=o.length,c=o[a],h=o[(a+l-1)%l],u=o[(a+1)%l],f=Math.hypot(u.x-h.x,u.z-h.z),d=-(u.z-h.z)/f,p=(u.x-h.x)/f,x=1;for(;x<e.length-2&&Math.hypot(e[x][0]-c.x,e[x][1]-c.z)<30;)x++;(e[x][0]-c.x)*d+(e[x][1]-c.z)*p<0&&(d=-d,p=-p),e=[[c.x,c.z],[c.x+d*11,c.z+p*11],[c.x+d*22,c.z+p*22],...e.slice(x)]}n&&e.reverse()}return e}parent(t,e,n){let s=8,r=null;for(let a of this.roads)a!==n&&a.s.forEach((o,l)=>{let c=Math.hypot(o.x-t,o.z-e);c<s&&(a.closed||l>3&&l<a.s.length-4)&&(s=c,r={o:a,i:l})});return r}joins(){this.J=[];for(let t of this.roads)if(!t.closed)for(let e of[0,1]){let n=t.s,s=n[e?n.length-1:0],r=this.parent(s.x,s.z,t);r&&r.o.type!=="dirt"&&this.J.push({r:t,e,o:r.o,i:r.i})}}flat(t,e){let n=e.length;for(let s of this.J){if(s.o!==t)continue;let r=e[s.i],a=e.slice();for(let o=0;o<n;o++){let l=Math.abs(o-s.i);t.closed&&(l=Math.min(l,n-l));let c=l*t.step;c<60&&(a[o]=Ht(r+(e[o]-r)*.25,e[o],ee(8,60,c)))}for(let o=0;o<n;o++)e[o]=a[o]}}mouths(){for(let t of this.J){let e=t.e?[...t.r.s].reverse():t.r.s,n=t.o.s[t.i],s=e[Math.min(e.length-1,Math.round(9/t.r.step))],r=Math.hypot(s.x-e[0].x,s.z-e[0].z),a=(s.x-e[0].x)/r,o=(s.z-e[0].z)/r,l=-n.dz,c=n.dx;l*a+c*o<0&&(l=-l,c=-c),Object.assign(t,{x:e[0].x,z:e[0].z,q:n,ux:a,uz:o,vx:-o,vz:a,un:a*l+o*c,vn:-o*l+a*c,nx:l,nz:c,s:e,st:t.r.step,hw:t.r.w/2,D0:t.o.w/2-.42,R:t.r.type==="asphalt"?7:0});let h=t.o.s,u=h.length;t.plane=(f,d)=>{let p=gt(((f-n.x)*n.dx+(d-n.z)*n.dz)/t.o.step,-9,9),x=Math.floor(p),m=g=>h[t.o.closed?(t.i+g+u)%u:gt(t.i+g,0,u-1)].h;return Ht(m(x),m(x+1),p-x)},t.w=(f,d)=>ee(0,15,Math.abs((f-n.x)*l+(d-n.z)*c)-t.o.w/2-1);for(let f=0;f<Math.min(e.length,34/t.st);f++)e[f].j||(e[f].j=t)}}side(t,e,n,s){return t.j?Ht(t.j.plane(e,n),s,t.j.w(e,n)):s}mouth(t,e,n){let s=e-t.x,r=n-t.z;if(s*s+r*r>420)return null;let a=s*t.ux+r*t.uz,o=s*t.vx+r*t.vz,l=a-(t.D0-o*t.vn)/t.un;return l<0||l>9?null:Math.abs(o)<t.hw+this.flare(t,l)?l:null}flare(t,e){let n=gt(1-e/t.R,0,1);return t.R?t.R*(1-Math.sqrt(1-n*n))*.9:0}mouthH(t,e,n){let s=gt((e-t.x)*t.ux+(n-t.z)*t.uz,0,30)/t.st,r=Math.min(t.s.length-2,s|0);return Ht(t.plane(e,n),Ht(t.s[r].h,t.s[r+1].h,Math.min(1,s-r)),t.w(e,n))}roadH0(t,e){let n=this.roadH1(t,e),s=Math.max(Math.abs(t-Qn.x)-Qn.w/2,Math.abs(e-Qn.z)-Qn.d/2);if(s<46&&(n=Ht(this.feldH,n,ee(2,46,s))),Math.abs(t-fn.x)<140&&Math.abs(e-fn.z)<106){let r=-zm(t,e);if(r>-4){let a=r/13,o=Math.floor(a),l=gt(o+ee(.52,.98,a-o),0,3);n=Ht(n,hr.h-fn.t*l/3,ee(-4,1,r))}}return n}roadH1(t,e){let n=Math.max(Math.abs(t-Zt.x)-Zt.w/2,Math.abs(e-Zt.z)-Zt.d/2),s=Math.max(Math.abs(t-Di.x)-Di.w/2,Math.abs(e-Di.z)-Di.d/2),r=xf(t,e);return s<26&&(r=Ht(this.kartH+Math.sin(t*.03)*.7+Math.cos(e*.04)*.5,r,ee(0,26,s))),Ht(this.parkH,r,ee(4,34,n))}profile(){let t=[];for(let e of this.roads){let n=e.s,s=n.length,r=n.map(o=>Math.max(this.roadH0(o.x,o.z),Vn+2.2)),a=o=>e.closed?r[(o+s)%s]:r[gt(o,0,s-1)];for(let o=0;o<3;o++){let l=Math.round((e.sm||(e.type==="gravel"?12:e.type==="dirt"?16:24))/e.step);r=r.map((c,h)=>{let u=0;for(let f=-l;f<=l;f++)u+=a(h+f);return u/(2*l+1)})}if(e.mx)for(let o=0;o<4;o++){let l=e.mx*e.step,c=r.slice(),h=r.slice();for(let u=1;u<s;u++)c[u]=gt(c[u],c[u-1]-l,c[u-1]+l);for(let u=s-2;u>=0;u--)h[u]=gt(h[u],h[u+1]-l,h[u+1]+l);r=c.map((u,f)=>{let d=f/(s-1);return u*(1-d)+h[f]*d}),r=r.map((u,f)=>{let d=0;for(let p=-8;p<=8;p++)d+=a(f+p);return d/17})}if(this.flat(e,r),e.lin){let o=h=>{let u=1e9,f=r[h];for(let d of t)for(let p of d.s){let x=Math.hypot(p.x-n[h].x,p.z-n[h].z);x<u&&(u=x,f=p.h)}return u<8?f:e.id==="feld"?this.feldH:r[h]},l=o(0),c=o(s-1);r=r.map((h,u)=>Ht(l,c,e.id==="feld"?u/(s-1):ee(0,1,u/(s-1))))}if(!e.closed)for(let o of[0,s-1]){let l=1e9,c=null;for(let h of t)for(let u of h.s){let f=Math.hypot(u.x-n[o].x,u.z-n[o].z);f<l&&(l=f,c=u.h)}if(l<8){let h=3/e.step,u=c-r[o];for(let f=0;f<s;f++)r[f]+=u*(1-ee(3*h,34*h,Math.abs(f-o)))}}if(n.forEach((o,l)=>{o.h=r[l];let c=n[e.closed?(l+s-1)%s:Math.max(0,l-1)],h=n[e.closed?(l+1)%s:Math.min(s-1,l+1)],u=Math.hypot(h.x-c.x,h.z-c.z);o.dx=(h.x-c.x)/u,o.dz=(h.z-c.z)/u,o.hb=o.h}),e.tun){let o=n.map(l=>this.roadH0(l.x,l.z)-l.h);e.tuns=[];for(let l=0;l<s;l++)if(o[l]>10){let c=l;for(;c+1<s&&(o[c+1]>8.5||o[c+2]>10);)c++;(c-l)*e.step>24&&e.tuns.push([l,c]),l=c}n.forEach((l,c)=>{let h=e.tuns.some(([u,f])=>c>=u-1&&c<=f+1);l.cw=h?12:gt(26+Math.max(0,o[c])*.4,26,38),l.tu=e.tuns.some(([u,f])=>c>=u&&c<=f)})}e.type==="dirt"&&this.jumps(e),n.forEach((o,l)=>{let c=n[e.closed?(l+s-1)%s:Math.max(0,l-1)],h=n[e.closed?(l+1)%s:Math.min(s-1,l+1)];o.sl=(h.h-c.h)/(2*e.step)}),t.push(e)}this.mouths()}jumps(t){let e=t.s,n=e.length,s=c=>{let h=e[c%n],u=e[(c+9)%n];return Math.abs(h.dx*u.dz-h.dz*u.dx)},r=(c,h,u)=>{for(let f=0;f<=h;f++){let d=e[(c+f)%n];d.h=d.hb+Math.max(d.h-d.hb,u(f))}},a=c=>c*c*(3-2*c),o=[[26,c=>1.75*a(gt(c/7,0,1))*a(gt((26-c)/11,0,1))],[30,c=>c<4||c>28?0:.42*Math.sin((c-4)/24*Math.PI*10-1.57)+.42],[24,c=>1.35*Math.max(a(gt(c/5,0,1))*a(gt((9-c)/4,0,1)),a(gt((c-13)/4,0,1))*a(gt((24-c)/6,0,1)))],[20,c=>1.1*Math.sin(Math.PI*c/20)**2],[30,c=>2.2*a(gt(c/8,0,1))*a(gt((30-c)/13,0,1))]],l=0;t.feat=[];for(let c=14;c<n-30;){let h=o[l%o.length][0],u=!0;for(let f=-6;f<h+4;f++)s(c+f+n)>.3&&(u=!1);u?(r(c,h,o[l%o.length][1]),t.feat.push(c),l++,c+=h+14):c+=3}}carve(){let t=En+1,e=this.H=new Float32Array(t*t),n=this.D=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Float32Array(t*t).fill(26),a=this.TU=new Uint8Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++)e[l*t+c]=this.roadH0(c*ye-Ot,l*ye-Ot);this.H0=e.slice();let o=38;for(let l of this.roads)for(let c of l.s){let h=Math.max(0,Math.ceil((c.x-o+Ot)/ye)),u=Math.min(En,Math.floor((c.x+o+Ot)/ye)),f=Math.max(0,Math.ceil((c.z-o+Ot)/ye)),d=Math.min(En,Math.floor((c.z+o+Ot)/ye));for(let p=f;p<=d;p++)for(let x=h;x<=u;x++){let m=x*ye-Ot-c.x,g=p*ye-Ot-c.z,y=Math.hypot(m,g)-l.w/2,E=p*t+x;y<n[E]&&(n[E]=y,s[E]=c.hb,r[E]=c.cw||l.cw||26,a[E]=c.tu?1:0)}}for(let l=0;l<t;l++)for(let c=0;c<t;c++)Math.abs(c*ye-Ot-Zt.x)<Zt.w/2+ye&&Math.abs(l*ye-Ot-Zt.z)<Zt.d/2+ye&&(e[l*t+c]=this.parkH-.16);for(let l=0;l<e.length;l++)n[l]<30&&(e[l]=Ht(s[l]-.2,e[l],ee(r[l]<20?2.5:4.5,r[l],n[l])));for(let l of this.roads){let c=l.s,h=c.length,u=l.w/2+ye*1.25;for(let f=0;f<h;f++){let d=c[f],p=c[l.closed?(f+h-1)%h:Math.max(0,f-1)],x=c[l.closed?(f+1)%h:Math.min(h-1,f+1)],m=(x.hb-p.hb)/(2*l.step);for(let g=Math.ceil((d.z-u+Ot)/ye);g<=(d.z+u+Ot)/ye;g++)for(let y=Math.ceil((d.x-u+Ot)/ye);y<=(d.x+u+Ot)/ye;y++){let E=y*ye-Ot-d.x,b=g*ye-Ot-d.z,R=E*d.dx+b*d.dz;if(E*E+b*b>u*u||Math.abs(R)>l.step+.6)continue;let C=g*t+y,_=d.hb+m*R-.2;e[C]>_&&(e[C]=_)}}}}under(){let t=En+1;for(let e of this.J)for(let n=Math.ceil((e.z-22+Ot)/ye);n<=(e.z+22+Ot)/ye;n++)for(let s=Math.ceil((e.x-22+Ot)/ye);s<=(e.x+22+Ot)/ye;s++){let r=s*ye-Ot,a=n*ye-Ot,o=(r-e.x)*e.ux+(a-e.z)*e.uz,l=Math.abs((r-e.x)*e.vx+(a-e.z)*e.vz),c=Math.abs((r-e.q.x)*e.nx+(a-e.q.z)*e.nz);if(o>0&&o<22&&l<e.hw+11||c<e.o.w/2+4&&l<18){let h=n*t+s,u=this.mouthH(e,r,a)-.22;this.H[h]>u?this.H[h]=u:l<e.hw+8&&o<14&&(this.H[h]=Math.max(this.H[h],u-.25))}}}index(){this.roads.forEach((t,e)=>{let n=t.s.length,s=t.closed?n:n-1;for(let r=0;r<s;r++){let a=t.s[r],o=t.s[(r+1)%n],l=t.w/2+3;for(let c=Math.floor((Math.min(a.z,o.z)-l+Ot)/cr);c<=Math.floor((Math.max(a.z,o.z)+l+Ot)/cr);c++)for(let h=Math.floor((Math.min(a.x,o.x)-l+Ot)/cr);h<=Math.floor((Math.max(a.x,o.x)+l+Ot)/cr);h++){let u=c*Dm+h,f=this.hashGrid.get(u);f||this.hashGrid.set(u,f=[]),f.push([e,r])}}})}terrain(t,e){let n=gt((t+Ot)/ye,0,En-.001),s=gt((e+Ot)/ye,0,En-.001),r=n|0,a=s|0,o=n-r,l=s-a,c=En+1,h=this.H,u=a*c+r;return o+l<1?h[u]+(h[u+1]-h[u])*o+(h[u+c]-h[u])*l:h[u+c+1]+(h[u+c]-h[u+c+1])*(1-o)+(h[u+1]-h[u+c+1])*(1-l)}top(t,e){let n=this.H;this.H=this.H0;let s=this.terrain(t,e);return this.H=n,s}tunnelAt(t,e){let n=null,s=1e9;for(let r of this.roads)for(let[a,o]of r.tuns||[])for(let l=a;l<=o;l++){let c=r.s[l],h=(c.x-t)**2+(c.z-e)**2;h<s&&(s=h,n={q:c,w:r.w/2+1.5})}return n&&s<(n.w+2)**2?n:null}ground(t,e,n){let s=this.terrain(t,e),r="grass",a=9,o=this.hashGrid.get(Math.floor((e+Ot)/cr)*Dm+Math.floor((t+Ot)/cr));if(o)for(let[c,h]of o){let u=this.roads[c],f=u.s[h],d=u.s[(h+1)%u.s.length],p=d.x-f.x,x=d.z-f.z,m=gt(((t-f.x)*p+(e-f.z)*x)/(p*p+x*x),0,1),g=Math.hypot(t-f.x-p*m,e-f.z-x*m)-u.w/2;if(g<a){a=g;let y=u.type==="dirt"?2.4:1.2;if(g<y){let E=Ht(f.h,d.h,m);(f.j||d.j)&&(E=this.side(f.j?f:d,t,e,E)),s=g<0?E:Ht(E,this.terrain(t,e),g/y),g<.3&&(r=u.type)}}}Math.abs(t-Zt.x)<Zt.w/2&&Math.abs(e-Zt.z)<Zt.d/2&&(s=this.parkH,r="asphalt");for(let c of this.J)r!=="asphalt"&&c.R&&this.mouth(c,t,e)!==null&&(s=this.mouthH(c,t,e),r="asphalt",a=-.1);r==="grass"&&t>780&&Bm(t,e)&&(r="gravel");let l=null;if(!n)for(let c of this.ramps){let h=t-c.x,u=e-c.z;if(h*h+u*u>60)continue;let f=h*c.fx+u*c.fz,d=h*-c.fz+u*c.fx;if(Math.abs(f)<c.L/2&&Math.abs(d)<c.W/2){let p=f/c.L+.5,x=Ht(c.a,c.b,p)+c.H*p**1.6+.035;x>s&&(s=x,r="asphalt",l=c)}}return{h:s,type:r,ramp:l,d:a}}addCircle(t,e,n,s,r){let a={x:t,z:e,r:n,h:s,kind:r},o=Math.floor((e+Ot)/12)*400+Math.floor((t+Ot)/12),l=this.cgrid.get(o);return l||this.cgrid.set(o,l=[]),l.push(a),a}near(t,e,n){for(let a of this.movers||[])Math.abs(a.x-t)<3&&Math.abs(a.z-e)<3&&n(a);let s=Math.floor((t+Ot)/12),r=Math.floor((e+Ot)/12);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.cgrid.get((r+a)*400+s+o);if(l)for(let c of l)n(c)}}addBox(t,e,n,s,r,a,o){this.boxes.push({x:t,z:e,c:Math.cos(n),s:Math.sin(n),hw:s,hd:r,top:a,kind:o,r:Math.hypot(s,r)})}};function ss(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Zs(s);return r.colorSpace=qe,r.anisotropy=8,n&&(r.wrapS=r.wrapT=fi),r}function r1(i,t,e,n,s,r,a,o=1.5,l=ws(3)){for(let c=0;c<n;c++){let h=s+l()*(r-s)|0;i.fillStyle=`rgba(${h},${h},${h},${a})`;let u=.5+l()*o;i.fillRect(l()*t,l()*e,u,u)}}var Ye={},Fc={value:0},Fm={value:new O},Um={value:100};async function km(i){let t=new Js,e=["grass.jpg","rock.jpg","dirt.jpg","asphalt.jpg","plaster.jpg","wood.jpg","roof.jpg","stone.jpg","plants.webp","far.webp"],n=["rock_n.jpg","dirt_n.jpg","asphalt_n.jpg","plaster_n.jpg","wood_n.jpg","roof_n.jpg","stone_n.jpg","water_n.jpg"];await Promise.all([...e,...n].map(async s=>{let r=await t.loadAsync("textures/"+s);r.wrapS=r.wrapT=fi,r.anisotropy=8,e.includes(s)&&(r.colorSpace=qe),s.endsWith("webp")&&(r.flipY=!1,r.wrapS=r.wrapT=Pn,r.anisotropy=4),Ye[s.split(".")[0]]=r,i?.()}))}var vf=(i,t,e,n,s,r)=>{let a=Ye[n].image,o=t/r*s;for(let l=0;l<e;l+=o)for(let c=0;c<t;c+=o)i.drawImage(a,c,l,o+1,o+1)},_f=(i,t,e,n,s,r,a=.12)=>{for(let o of n){let l=i.createLinearGradient(t*(o-a),0,t*(o+a),0);l.addColorStop(0,s+"00"),l.addColorStop(.5,s+r),l.addColorStop(1,s+"00"),i.fillStyle=l,i.fillRect(0,0,t,e)}};function a1(i,t){return ss(1024,1536,(e,n,s)=>{let r=ws(8+t),a=n/t;if(vf(e,n,s,"asphalt",3,t),_f(e,n,s,i==="kerb"?[.5]:[.2,.33,.67,.8],"#1b1c1e",i==="kerb"?"66":"40",i==="kerb"?.3:.08),i!=="kerb"){for(let l=0;l<4;l++)e.fillStyle=`rgba(28,29,31,${.14+r()*.14})`,e.fillRect((.08+r()*.6)*n,r()*s,(1+r()*1.6)*a,(.7+r()*2)*a);e.strokeStyle="#1c1d1f99";for(let l=0;l<11;l++){e.lineWidth=1+r()*2;let c=r()*n,h=r()*s,u=r()*6;e.beginPath(),e.moveTo(c,h);for(let f=0;f<60;f++)u+=(r()-.5)*1.1,e.lineTo(c+=Math.cos(u)*7,h+=Math.sin(u)*7+2);e.stroke()}}let o=(l,c,h,u)=>{e.fillStyle="#e6e5de",e.globalAlpha=.86,e.fillRect(l,c,h,u),e.globalAlpha=1;for(let f=0;f<u*h/55;f++)e.fillStyle=`rgba(70,71,74,${r()*.6})`,e.fillRect(l+r()*h,c+r()*u,1+r()*3,1+r()*3)};if(i==="kerb"){for(let l of[0,n-.62*a])for(let c=0;c<12;c++)e.fillStyle=c%2?"#b8222a":"#dedcd4",e.fillRect(l,c*s/12,.62*a,s/12);r1(e,.62*a,s,1500,20,90,.3,3),o(.68*a,0,.1*a,s),o(n-.78*a,0,.1*a,s)}else o(.18*a,0,.12*a,s),o(n-.3*a,0,.12*a,s),i==="line"&&(o(n/2-.06*a,0,.12*a,s*.25),o(n/2-.06*a,s*.5,.12*a,s*.25))})}var o1=(i,t)=>ss(1024,1536,(e,n,s)=>{let r=ws(5),a=n/i;if(vf(e,n,s,"dirt",2.6,i),t){e.fillStyle="#4a321caa",e.fillRect(0,0,n,s);for(let o=0;o<26;o++){let l=(.12+r()*.76)*n;e.strokeStyle=`rgba(${r()<.6?"30,19,10":"150,112,74"},${.16+r()*.25})`,e.lineWidth=(.05+r()*.13)*a,e.beginPath();for(let c=-20;c<=s+20;c+=32)e.lineTo(l+Math.sin(c/s*Math.PI*2+o)*.35*a,c);e.stroke()}}else _f(e,n,s,[.28,.72],"#cdbb98","88",.15),_f(e,n,s,[.5],"#5f7038","aa",.1);if(!t)for(let o of[0,1])for(let l=0;l<900;l++){let c=r()**2*.5*a,h=r()*s;e.strokeStyle=["#5d7433","#6f8840","#4c612c"][l%3],e.lineWidth=2.5,e.beginPath(),e.moveTo(o?n-c:c,h),e.lineTo((o?n-c:c)+(r()-.5)*16,h-10-r()*12),e.stroke()}});function yf(i,t){let e=new me({vertexColors:!0,roughness:.96,side:t?Le:Zn});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:Ye.grass},tR:{value:Ye.rock},tD:{value:Ye.dirt},nR:{value:Ye.rock_n}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=mud;wP=position;wN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`).replace("#include <normal_fragment_maps>",i?"#include <normal_fragment_maps>":`#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`)},e}function Om(i,t={}){let e=new me({map:i,alphaTest:t.at||.42,side:Le,roughness:.92,color:t.color||"#ffffff"});return e.onBeforeCompile=n=>{n.uniforms.uT=Fc,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${t.sway||".012*max(position.y-1.,0.)"}*vec2(1.,.6);
#endif`).replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>"),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},e}var l1=()=>ss(2048,1434,(i,t,e)=>{let n=t/Zt.w;vf(i,t,e,"asphalt",6,Zt.w),i.strokeStyle="#f1f1ec",i.lineWidth=.18*n,i.strokeRect(1*n,1*n,t-2*n,e-2*n);for(let r=0;r<t/n/2;r++)for(let a of[0,e-1*n])i.fillStyle=r%2?"#c9242b":"#f0efe9",i.fillRect(r*2*n,a,2*n,1*n);i.fillStyle="#f1f1ec",i.font=`italic 800 ${2.6*n}px "Barlow Condensed",Arial Narrow,Arial`,i.textAlign="center",i.textBaseline="middle",i.fillRect(6*n,12*n,108*n,.14*n),i.fillRect(6*n,19*n,108*n,.14*n);for(let r=0;r<=100;r+=10)i.fillRect((10+r)*n,12*n,.14*n,7*n),r&&i.fillText(r,(10+r)*n,10*n);i.fillText("WHEELIE",16*n,22*n),i.lineWidth=.16*n,i.strokeStyle="#ffffff99";for(let[r,a]of[[30,9],[90,9]])i.beginPath(),i.arc(r*n,70*n>e?e-12*n:70*n,a*n,0,7),i.stroke();i.strokeStyle="#1c1c1e66",i.lineWidth=.22*n;let s=ws(12);for(let r=0;r<46;r++){let a=s()*6,o=(4+s()*10)*n;i.beginPath(),i.arc((12+s()*96)*n,(28+s()*46)*n,o,a,a+1+s()*2),i.stroke()}},!1),Mf=new me({vertexColors:!0,roughness:.88}),bf=new me({vertexColors:!0,roughness:.16,metalness:.25});function Hm(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[[],[]];return i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld)),a=s.material.color.clone();s.material.emissiveIntensity&&s.material.emissive.r>.1&&a.copy(s.material.emissive),t&&s.material.name==="body"&&a.set(t);let o=r.attributes.position.count,l=new Float32Array(o*3);for(let c=0;c<o;c++)a.toArray(l,c*3);r.setAttribute("color",new jt(l,3));for(let c of Object.keys(r.attributes))["position","normal","color"].includes(c)||r.deleteAttribute(c);n[s.material.roughness<.35?1:0].push(r)}),n.map(s=>s.length?Bu(s):null)}var c1,h1=()=>c1||=Object.fromEntries(["plaster","wood","roof","stone"].map(i=>[i,new me({vertexColors:!0,map:Ye[i],normalMap:Ye[i+"_n"],roughness:i==="roof"?.8:.92})])),u1=i=>/^wall_|churchw/.test(i)?"plaster":/^(wood|ply)/.test(i)?"wood":/^(tile|slate)/.test(i)?"roof":i==="stone"?"stone":null;function f1(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e={};return i.traverse(n=>{if(!n.isMesh)return;let s=u1(n.material.name)||(n.material.roughness<.35?"gloss":"vc"),r=!["gloss","vc"].includes(s),a=n.geometry.clone().applyMatrix4(t.clone().multiply(n.matrixWorld)),o=n.material.color.clone();r&&o.multiplyScalar(1.45),n.material.emissive?.r>.1&&o.copy(n.material.emissive);let l=a.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)o.toArray(c,h*3);a.setAttribute("color",new jt(c,3)),r&&!a.attributes.uv&&a.setAttribute("uv",new jt(new Float32Array(l*2),2));for(let h of Object.keys(a.attributes))(r?["position","normal","color","uv"]:["position","normal","color"]).includes(h)||a.deleteAttribute(h);(e[s]||=[]).push(a)}),Object.entries(e).map(([n,s])=>[Bu(s),n==="gloss"?bf:n==="vc"?Mf:h1()[n]])}function Gm(i,t,e,n,s){let r=n===0,a=B=>t.getObjectByName(B),o=ws(77),l=new Ae,c={tiles:[],water:null},h=(B,S,st={})=>{if(!S.length)return[];let H=[];for(let[k,G]of f1(a(B))){let j=new Nn(k,G,S.length);S.forEach((X,Q)=>{l.position.set(X.x,X.y,X.z),l.rotation.set(X.pitch||0,X.yaw||0,0,"YXZ");let w=X.s||1;l.scale.set(w,w*(X.sy||1),w),l.updateMatrix(),j.setMatrixAt(Q,l.matrix),st.vary&&j.setColorAt(Q,new Pt().setHSL(.25+X.c*.06,.1*X.c,.82+X.c*.18))}),j.castShadow=st.shadow!==!1,j.receiveShadow=!0,j.computeBoundingSphere(),e.add(j),H.push(j)}return H},u=(B,S)=>i.ground(B,S,!0).h,f=yf(r),d=En+1,p=i.H,x=50,m=new Pt,g=new Pt,y=(B,S)=>{let st=p[S*d+Math.max(0,B-1)],H=p[S*d+Math.min(En,B+1)],k=p[Math.max(0,S-1)*d+B],G=p[Math.min(En,S+1)*d+B];return new O(st-H,2*ye,k-G).normalize()},E={a:new Pt("#6b8a3d"),b:new Pt("#547433"),c:new Pt("#94a052"),rock:new Pt("#8b8a84"),rock2:new Pt("#6e6c68"),snow:new Pt("#f3f6fa"),dirt:new Pt("#8d7a55"),forest:new Pt("#3f5c2b")};i.forest=(B,S)=>Wn(B/90+31,S/90+5,3);for(let B=0;B<En/x;B++)for(let S=0;S<En/x;S++){let st=(()=>{let et=(S+.5)*x*ye-Ot,Y=(B+.5)*x*ye-Ot;for(let at of i.roads)for(let ht=0;ht<at.s.length;ht+=6)if(Math.abs(at.s[ht].x-et)<235&&Math.abs(at.s[ht].z-Y)<235)return!1;return!0})(),H=st?2:1,k=x/H+1,G=new Float32Array(k*k*3),j=new Float32Array(k*k*3),X=new Float32Array(k*k*3),Q=new Float32Array(k*k),w=[];for(let et=0;et<k;et++)for(let Y=0;Y<k;Y++){let at=S*x+Y*H,ht=B*x+et*H,W=et*k+Y,J=at*ye-Ot,pt=ht*ye-Ot,N=p[ht*d+at],ct=y(at,ht);G.set([J,st&&(!Y||!et||Y===k-1||et===k-1)?N-2:N,pt],W*3),j.set([ct.x,ct.y,ct.z],W*3);let rt=Wn(J/60,pt/60,3),vt=la(Math.floor((J+pt*.3)/46),Math.floor((pt-J*.3)/62));m.copy(E.a).lerp(E.b,ee(.35,.65,rt)),N<25&&m.lerp(E.c,vt>.62?.5:vt>.4?.18:0),i.forest(J,pt)>.56&&m.lerp(E.forest,.55);let _t=1-ct.y;m.lerp(g.copy(E.rock).lerp(E.rock2,rt),ee(.17,.33,_t+(rt-.5)*.1)),m.lerp(E.rock,ee(125,165,N+rt*30)*.8),m.lerp(E.snow,ee(165,200,N+rt*40)*ee(.55,.3,_t)),N<Vn+1.4&&m.lerp(E.dirt,ee(Vn+1.4,Vn+.2,N));let Mt=i.D[ht*d+at];Q[W]=Math.max(ee(3.2,.2,Mt)*.75,N<Vn+1.6?ee(Vn+1.6,Vn+.3,N):0,i.forest(J,pt)>.58&&N<130?.24:0,J>780&&Bm(J,pt)?.95:0,Math.hypot(J-Oe.x,pt-Oe.z)<Oe.r*1.5?ee(Oe.y+1.5,Oe.y+.3,N):0);let Bt=.9+la(at,ht)*.16;X.set([m.r*Bt,m.g*Bt,m.b*Bt],W*3),Y<k-1&&et<k-1&&w.push(W,W+k,W+1,W+1,W+k,W+k+1)}let v=new fe;v.setAttribute("position",new jt(G,3)),v.setAttribute("normal",new jt(j,3)),v.setAttribute("color",new jt(X,3)),v.setAttribute("mud",new jt(Q,1)),v.setIndex(w);let U=new Qt(v,f);U.receiveShadow=!0,e.add(U)}{let st=[],H=[],k=[];for(let X=0;X<20;X++)for(let Q=0;Q<=300;Q++){let w=Q/300*Math.PI*2,v=Math.cos(w),U=Math.sin(w),et=X/19,Y=1245+et*900,at=Wn(v*5+20,U*5+20,4),ht=1-Math.abs(Wn(v*Y/130,U*Y/130,5)*2-1)*2,W=-20+Math.sin(Math.min(1,et*1.35)*Math.PI/2)*(230+at*620)*(et>.8?.9:1)+ht*120*et;if(st.push(v*Y,W,U*Y),m.copy(E.forest).lerp(E.rock,Math.max(ee(90,210,W),ee(.02,.14,et))).lerp(E.snow,ee(230,330,W+ht*60)),H.push(m.r,m.g,m.b),X<19&&Q<300){let J=X*301+Q;k.push(J,J+300+1,J+1,J+1,J+300+1,J+300+2)}}let G=new fe;G.setAttribute("position",new Yt(st,3)),G.setAttribute("color",new Yt(H,3)),G.setAttribute("mud",new Yt(new Float32Array(st.length/3),1)),G.setIndex(k),G.computeVertexNormals();let j=G.attributes.normal;for(let X=0;X<j.count;X++)j.getY(X)<0&&j.setXYZ(X,-j.getX(X),-j.getY(X),-j.getZ(X));e.add(new Qt(G,yf(!0,!0)))}let b=(B,S)=>{let st=Ye[S].clone();return st.repeat.set(B/2.2,12/2.2),st.needsUpdate=!0,st},R={},C=B=>{let S=B.kerb?"kerb":B.w>20?"bahn":B.type==="asphalt"?B.w>7||B.id==="hoch"?"line":"plain":B.type;return R[S]||=new me({map:B.type==="asphalt"?a1(S==="bahn"?"line":S,B.w):o1(B.w,B.type==="dirt"),normalMap:r?null:b(B.w,B.type==="asphalt"?"asphalt_n":"dirt_n"),roughness:B.type==="asphalt"?.84:.97})};i.roads.forEach((B,S)=>{let st=B.s,H=st.length,k=[],G=[],j=[],X=[],Q=B.closed?H+1:H,w=Math.round(B.len/12),v=B.w/2;for(let Y=0;Y<Q;Y++){let at=st[Y%H],ht=Y/(Q-1)*w,W=B.type==="dirt"?2.4:.5,J=at.hb-at.h-.3;for(let[pt,N,ct]of[[-v-W,J,-W/B.w],[-v,0,0],[0,0,.5],[v,0,1],[v+W,J,1+W/B.w]]){let rt=at.x-at.dz*pt,vt=at.z+at.dx*pt,_t=at.h;at.j&&(_t=i.side(at,rt,vt,_t),Math.abs((rt-at.j.q.x)*at.j.nx+(vt-at.j.q.z)*at.j.nz)<at.j.o.w/2-.1&&(_t-=.14)),k.push(rt,_t+N-(B.step<3?0:S*.006),vt),G.push(ct,ht);let Mt=Math.hypot(at.sl,1);X.push(-at.dx*at.sl/Mt,1/Mt,-at.dz*at.sl/Mt)}if(Y<Q-1)for(let pt=0;pt<4;pt++){let N=Y*5+pt;j.push(N,N+1,N+5,N+1,N+6,N+5)}}let U=new fe;U.setAttribute("position",new Yt(k,3)),U.setAttribute("normal",new Yt(X,3)),U.setAttribute("uv",new Yt(G,2)),U.setIndex(j);let et=new Qt(U,C(B));et.receiveShadow=!0,e.add(et)});{let B=Ye.asphalt_n.clone();B.needsUpdate=!0;let S=new me({map:Ye.asphalt,normalMap:r?null:B,roughness:.85}),st=[],H=[];for(let j of i.J){if(!j.R)continue;let X=[],Q=[],w=[],v=14,U=12,et=(W,J)=>{let pt=W+(j.D0-J*j.vn)/j.un,N=j.x+j.ux*pt+j.vx*J,ct=j.z+j.uz*pt+j.vz*J;return[N,i.mouthH(j,N,ct),ct]};for(let W=0;W<=v;W++){let J=9*(W/v)**1.6,pt=j.hw+i.flare(j,J)-.02;for(let N=0;N<=U;N++){let ct=et(J,(N/U*2-1)*pt);if(X.push(ct[0],ct[1]+.012,ct[2]),Q.push(ct[0]/3,ct[2]/3),W<v&&N<U){let rt=W*(U+1)+N;w.push(rt,rt+1,rt+U+1,rt+1,rt+U+2,rt+U+1)}}}let Y=new fe;if(Y.setAttribute("position",new Yt(X,3)),Y.setAttribute("uv",new Yt(Q,2)),Y.setIndex(w),Y.computeVertexNormals(),Y.attributes.normal.getY(0)<0){for(let W=0;W<w.length;W+=3)[w[W],w[W+1]]=[w[W+1],w[W]];Y.setIndex(w),Y.computeVertexNormals()}let at=new Qt(Y,S);at.receiveShadow=!0,e.add(at);let ht=j.hw+i.flare(j,.2)*.8;for(let W=-ht;W<ht-.6;W+=1.5){let J=st.length/3;for(let[pt,N]of[[.12,W],[.12,W+.8],[.27,W+.8],[.27,W]]){let ct=et(pt,N);st.push(ct[0],ct[1]+.02,ct[2])}H.push(J,J+1,J+2,J,J+2,J+3)}}let k=new fe;k.setAttribute("position",new Yt(st,3)),k.setIndex(H),k.computeVertexNormals();let G=new Qt(k,new me({color:"#d9d8d0",roughness:.85,side:Le}));G.receiveShadow=!0,e.add(G)}{let B=new Qt(new un(Zt.w,Zt.d).rotateX(-Math.PI/2),new me({map:l1(),normalMap:r?null:(()=>{let S=Ye.asphalt_n.clone();return S.repeat.set(50,35),S.needsUpdate=!0,S})(),roughness:.86}));B.position.set(Zt.x,i.parkH+.015,Zt.z),B.receiveShadow=!0,e.add(B)}c.water=new Qt(new vs(120,40).rotateX(-Math.PI/2),new me({color:"#1f5a5e",roughness:.06,metalness:.25,transparent:!0,opacity:.9,normalMap:Ye.water_n,normalScale:new Kt(.16,.16),envMapIntensity:1.6})),c.water.position.set(ca.x,Vn,ca.z),Ye.water_n.repeat.set(9,9),e.add(c.water);{let B=new Qt(new vs(Oe.r*1.7,40).rotateX(-Math.PI/2),c.water.material);B.position.set(Oe.x,Oe.y,Oe.z),e.add(B)}d1(i,e);let _={houseA:[],houseB:[],houseC:[],gasthaus:[],stadl:[],kirche:[]},M={houseA:[4.6,6.2],houseB:[5.4,7.2],houseC:[4.1,5.5],gasthaus:[6.6,10.2],stadl:[4.2,5.7],kirche:[5.1,11.3]},D=(B,S,st,H)=>{let k=1e9;for(let[X,Q]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])k=Math.min(k,u(S+X*4,st+Q*4));k+=.25,_[B].push({x:S,y:k,z:st,yaw:H});let[G,j]=M[B];if(B==="kirche"){let X=Math.cos(H),Q=Math.sin(H);i.addBox(S,st,H,5.1,9.1,k+12,"haus"),i.addBox(S-11*Q,st-11*X,H,2.6,2.6,k+18,"haus")}else i.addBox(S,st,H,G,j,k+6,"haus")},A=(B,S,st)=>i.ramps.some(H=>{let k=(B-H.x)*H.fx+(S-H.z)*H.fz;return k>-45&&k<62&&Math.abs((B-H.x)*-H.fz+(S-H.z)*H.fx)<st}),P=(B,S,st)=>i.boxes.every(H=>Math.hypot(H.x-B,H.z-S)>H.r+st),F=(B,S)=>{let st=99;for(let H of i.roads)for(let k of H.s)st=Math.min(st,Math.hypot(k.x-B,k.z-S)-H.w/2);return st};D("kirche",-34,118,Math.PI*.5+.2),D("gasthaus",32,138,Math.PI+.12);let q=["houseA","houseB","houseC","houseA","houseB"],L=(B,S,st,H,k,G,j)=>{let X=i.roads.find(v=>v.id===B),Q=X.s.length,w=0;for(let v=S*Q|0;v<st*Q;v+=Math.round(H/X.step))for(let U of G){let et=X.s[v%Q],Y=k+o()*4,at=et.x-et.dz*Y*U,ht=et.z+et.dx*Y*U;if(w++,!P(at,ht,9)||A(at,ht,12)||F(at,ht)<7.5||i.terrain(at,ht)<Vn+1.5||Math.hypot(at-Oe.x,ht-Oe.z)<Oe.r*1.55||at>780&&Math.abs(at-fn.x)<fn.w/2+16&&Math.abs(ht-fn.z)<fn.d/2+16)continue;let W=Math.atan2(et.dz*U,-et.dx*U)+Math.PI+(o()-.5)*.16;D(j||q[(w+(o()*2|0))%5],at,ht,W)}};L("gasse",.08,.92,21,13,[1,-1]),L("tal",0,.12,22,15,[1,-1]),L("tal",.9,.995,24,15,[1,-1]),L("tal",.3,.52,62,19,[-1],"houseC"),L("tal",.55,.85,90,24,[1,-1],"stadl"),L("pass",.02,.12,50,20,[1,-1],"stadl"),D("gasthaus",-22,-362,.9),D("stadl",62,-372,2.2),D("stadl",-70,-292,.5),D("houseC",120,-380,.4),D("kirche",846,172,Math.PI*.5-.25),D("gasthaus",812,100,.12),L("dorf",.05,.95,21,13,[1,-1]),L("ring",0,.34,36,17,[1,-1]),L("ring",.84,.98,30,16,[1,-1]),L("ring",.4,.62,64,20,[-1],"stadl");for(let B in _)h(B,_[B]);i.houses=Object.entries(_).flatMap(([B,S])=>S.map(st=>({n:B,...st})));let $=(B,S)=>{let st=ss(512,80,(k,G,j)=>{k.fillStyle="#23482f",k.fillRect(0,0,G,j),k.fillStyle="#f4e9c9",k.font="700 52px Georgia,serif",k.textAlign="center",k.textBaseline="middle",k.fillText(B,G/2,j/2+2)},!1),H=new Qt(new un(5.3,.82),new me({map:st,roughness:.6}));H.rotation.y=S.yaw+Math.PI,H.position.set(S.x-Math.sin(S.yaw)*9.7,S.y+2.95,S.z-Math.cos(S.yaw)*9.7),e.add(H)};$("Gasthof Vollgas",_.gasthaus[0]),$("Almh\xFCtte Einsechsa",_.gasthaus[1]),$("Zum lauten Auspuff",_.gasthaus[2]);for(let B of["S","L"])h("ramp"+B,i.ramps.filter(S=>S.t===B||B==="L"&&S.t==="XL").map(S=>({x:S.x,y:(S.a+S.b)/2,z:S.z,yaw:S.yaw,pitch:Math.atan2(S.b-S.a,S.L),s:S.t==="XL"?1.5:1})));p1(i,e,h);let it=[];for(let B=0;B<30;B++)for(let S of[1,-1]){let st=Zt.x+(B-14.5)*4,H=Zt.z+S*(Zt.d/2-.8);S<0&&Math.abs(st+162)<9||(it.push({x:st,z:H,y:i.parkH}),i.addCircle(st,H,.45,i.parkH+.7,"reifen"))}h("reifen",it),i.cones=[];for(let B=0;B<9;B++)i.cones.push({x:Zt.x-34+B*8,z:Zt.z-14+B%2*2.4,y:i.parkH});c.cones=h("pylone",i.cones),h("tor",[{x:-162,z:Zt.z-Zt.d/2+.5,y:i.parkH,yaw:0}]);for(let B of[1,-1])i.addCircle(-162+B*5.5,Zt.z-Zt.d/2+.5,.4,99,"mast");{let B=ss(1024,96,(S,st,H)=>{S.fillStyle="#15161a",S.fillRect(0,0,st,H),S.fillStyle="#fff",S.font='italic 800 78px "Barlow Condensed",Arial',S.textAlign="center",S.textBaseline="middle",S.fillText("SUPERMOTO TRICKPLATZ",st/2,H/2+4)},!1);for(let S of[1,-1]){let st=new Qt(new un(11,1),new me({map:B}));st.position.set(-162,i.parkH+5,Zt.z-Zt.d/2+.5+S*.22),st.rotation.y=S>0?0:Math.PI,e.add(st)}}let K=[],ft=[];for(let B of i.roads){if(!["tal","pass","hoch","ring","tunnel"].includes(B.id))continue;let S=B.s.length;for(let st=4;st<S-4;st++)for(let H of[1,-1]){if(B.s[st].tu)continue;let k=B.s[st],G=B.w/2+1.1,j=k.x-k.dz*G*H,X=k.z+k.dx*G*H,Q=Math.atan2(-k.dx,-k.dz),w=k.h-i.terrain(k.x-k.dz*(G+13)*H,k.z+k.dx*(G+13)*H);if(!(i.ground(j,X,!0).d<.8))if((B.id==="pass"||B.id==="hoch")&&w>3.6){let U=Q+Math.PI/2;ft.push({x:j,z:X,y:k.h-.12,yaw:U,pitch:0}),st%2===0&&i.addCircle(j,X,.5,k.h+.85,"leit"),i.addCircle(j+k.dx*1.5,X+k.dz*1.5,.5,k.h+.85,"leit")}else st%11===0&&K.push({x:j,z:X,y:i.terrain(j,X)+.05,yaw:Q+(H>0?0:Math.PI)})}}h("pflock",K,{shadow:!1}),h("leit",ft.map(B=>({...B,s:.78})));let V=(B,S,st,H,k)=>{let G=ss(1024,96,(j,X,Q)=>{j.fillStyle="#15161a",j.fillRect(0,0,X,Q),j.fillStyle="#fff",j.font='italic 800 78px "Barlow Condensed",Arial',j.textAlign="center",j.textBaseline="middle",j.fillText(B,X/2,Q/2+4)},!1);for(let j of[1,-1]){let X=new Qt(new un(11,1),new me({map:G}));X.position.set(S+Math.sin(k)*j*.22,st,H+Math.cos(k)*j*.22),X.rotation.y=k+(j>0?0:Math.PI),e.add(X)}},Z=[],ut=[],Et=[];for(let B of["kart","cross"]){let S=i.roads.find(j=>j.id===B),st=S.s.length,H=S.s[0],k=Math.atan2(-H.dx,-H.dz);Z.push({x:H.x,z:H.z,y:H.h-.1,yaw:k}),V(S.name.toUpperCase(),H.x,H.h+4.9,H.z,k);for(let j of[1,-1])i.addCircle(H.x-H.dz*5.5*j,H.z+H.dx*5.5*j,.4,99,"mast");let G=B==="kart"?1:2;for(let j=0;j<st;j+=G){let X=S.s[j],Q=S.s[(j+Math.round(8/S.step))%st],w=X.dx*Q.dz-X.dz*Q.dx;if(Math.abs(w)<.24)continue;let v=w>0?-1:1,U=S.w/2+(B==="kart"?2.6:3),et=X.x-X.dz*U*v,Y=X.z+X.dx*U*v;if(F(et,Y)<(B==="kart"?2:2.4))continue;let at=i.terrain(et,Y);(B==="kart"?ut:Et).push({x:et,z:Y,y:at,yaw:Math.atan2(-X.dx,-X.dz)+Math.PI/2,s:B==="kart"?1:1.5}),i.addCircle(et,Y,B==="kart"?.42:.7,at+.75,"reifen")}}h("tor",Z),h("reifen",ut),h("strohq",Et);let Tt=[],lt=[],xt=[];for(let[B,S,st,H]of[["dorf",.05,.95,9],["gasse",.05,.95,9],["tal",0,.11,10],["tal",.91,.99,10]]){let k=i.roads.find(X=>X.id===B),G=k.s.length,j=1;for(let X=S*G|0;X<st*G;X+=H){let Q=k.s[X],w=k.w/2+1.5,v=Q.x-Q.dz*w*j,U=Q.z+Q.dx*w*j;F(v,U)>1.2&&P(v,U,1)&&(Tt.push({x:v,z:U,y:u(v,U),yaw:Math.atan2(-Q.dz*-j,-Q.dx*j)+0}),i.addCircle(v,U,.18,u(v,U)+4,"mast")),j=-j}}h("laterne",Tt);for(let B of["pass","hoch"]){let S=i.roads.find(H=>H.id===B),st=S.s.length;for(let H=6;H<st-6;H+=3){let k=S.s[H-4],G=S.s[H+4],j=S.s[H],X=k.dx*G.dz-k.dz*G.dx;if(Math.abs(X)<.55||j.tu)continue;let Q=X>0?-1:1,w=S.w/2+2.4,v=j.x-j.dz*w*Q,U=j.z+j.dx*w*Q;F(v,U)<1.8||lt.push({x:v,z:U,y:Math.max(i.terrain(v,U),j.h-1.1),yaw:Math.atan2(j.dz*Q,-j.dx*Q)})}}h("kurve",lt,{shadow:!1});{let B=[[-330,205],[-262,150],[-205,108],[-160,62],[-120,72],[-20,82],[70,88],[150,72],[235,22],[300,10]].filter(([H,k])=>F(H,k)>2&&P(H,k,2)),S=[];B.forEach(([H,k],G)=>{let j=B[Math.max(0,G-1)],X=B[Math.min(B.length-1,G+1)],Q=Math.atan2(-(X[0]-j[0]),-(X[1]-j[1]));xt.push({x:H,z:k,y:u(H,k),yaw:Q}),i.addCircle(H,k,.2,u(H,k)+8,"mast")}),h("mast",xt);for(let H=0;H+1<xt.length;H++)for(let k of[-.95,0,.95]){let G=Q=>[Q.x+Math.cos(Q.yaw)*k,Q.y+8.25,Q.z-Math.sin(Q.yaw)*k],j=G(xt[H]),X=G(xt[H+1]);for(let Q=0;Q<10;Q++)for(let w of[Q/10,(Q+1)/10])S.push(Ht(j[0],X[0],w),Ht(j[1],X[1],w)-2.4*4*w*(1-w)*.7,Ht(j[2],X[2],w))}let st=new fe;st.setAttribute("position",new Yt(S,3)),e.add(new Ys(st,new ys({color:"#22252a"})))}{let B=[["tal",.125,1],["tal",.885,-1],["gasse",.97,-1],["dorf",.02,-1,1],["dorf",.98,1,1],["ring",.99,1,1],["ring",.35,1,1]].map(([H,k,G,j])=>{let X=i.roads.find(et=>et.id===H),Q=X.s[Math.floor(k*(X.s.length-1))],w=X.w/2+1.9,v=Q.x-Q.dz*w*-G,U=Q.z+Q.dx*w*-G;return{x:v,z:U,ok:j,y:u(v,U),yaw:Math.atan2(Q.dx*G,Q.dz*G)+Math.PI}});h("tafel",B);let[S,st]=["Vollgasing","Oberkrach"].map(H=>ss(512,176,(k,G,j)=>{k.fillStyle="#f4f4f0",k.fillRect(0,0,G,j),k.strokeStyle="#1b3f96",k.lineWidth=12,k.strokeRect(8,8,G-16,j-16),k.fillStyle="#15161a",k.font='700 86px "Barlow Condensed",Arial',k.textAlign="center",k.textBaseline="middle",k.fillText(H,G/2,j/2+4)},!1));for(let H of B)for(let k of[1,-1]){let G=new Qt(new un(2.08,.7),new me({map:H.ok?st:S,roughness:.5}));G.position.set(H.x+Math.sin(H.yaw)*.035*k,H.y+2,H.z+Math.cos(H.yaw)*.035*k),G.rotation.y=H.yaw+(k>0?0:Math.PI),e.add(G),i.addCircle(H.x,H.z,.3,H.y+2.4,"mast")}}let At=[];for(let[B,S,st,H]of[["pass",.6,.71,1],["pass",.62,.72,-1],["schotter",.8,.97,1],["tal",.6,.72,1],["tal",.72,.8,-1],["crosszu",.1,.8,1]]){let k=i.roads.find(j=>j.id===B),G=k.s.length;for(let j=S*G|0;j<st*G;j++){let X=k.s[j],Q=k.w/2+3.2,w=X.x-X.dz*Q*H,v=X.z+X.dx*Q*H;if(F(w,v)<2.5||!P(w,v,3)||A(w,v,5))continue;let U=u(w,v),et=w+X.dx*1.5,Y=v+X.dz*1.5;At.push({x:w,z:v,y:U,yaw:Math.atan2(-X.dz,X.dx)}),i.addCircle(w,v,.45,U+.9,"zaun"),i.addCircle(et,Y,.45,U+.9,"zaun")}}h("zaun",At);let Lt=[];for(let B=0;B<34&&Lt.length<24;B++){let S=B<18,st=S?-30+(o()-.5)*120:40+(o()-.5)*110,H=S?-330+(o()-.5)*70:85+(o()-.5)*50;F(st,H)<5||!P(st,H,3)||i.ramps.some(k=>Math.hypot(k.x-st,k.z-H)<26)||(Lt.push({x:st,z:H,y:u(st,H)-.03,yaw:o()*6.3}),i.addCircle(st,H,.75,u(st,H)+1.5,"kuh"))}h("kuh",Lt),i.cows=Lt;let bt=[];for(let B=0;B<90&&bt.length<34;B++){let S=-260+o()*420,st=60+o()*300;F(S,st)<6||!P(S,st,4)||Math.hypot(S-Zt.x,(st-Zt.z)*1.4)<78||i.ramps.some(H=>Math.hypot(H.x-S,H.z-st)<24)||(bt.push({x:S,z:st,y:u(S,st),yaw:o()*3}),i.addCircle(S,st,.75,u(S,st)+1.2,"heu"))}h("ballen",bt);let qt=[];for(let B=0;B<260;B++){let S=(o()-.5)*1150,st=(o()-.5)*1150;if(F(S,st)<5||!P(S,st,4)||i.ramps.some(G=>Math.hypot(G.x-S,G.z-st)<26)||Math.hypot(S-Zt.x,st-Zt.z)<80)continue;let H=u(S,st);if(H<30&&o()<.75)continue;let k=.5+o()*1.6;qt.push({x:S,z:st,y:H-.1,yaw:o()*6,s:k}),i.addCircle(S,st,k*.85,H+k*.6,"fels")}h("fels",qt),h("bank",[[14,149,3],[-8,141,3],[250,160,1.8],[248,220,1.2],[-2,-345,2.4],[30,-335,.4]].filter(B=>F(B[0],B[1])>1).map(([B,S,st])=>({x:B,z:S,yaw:st,y:u(B,S)})));let we=["fichteA","fichteB","laubA","laubB"],Wt=[14.6,10.5,11.6,8.4],pe=[[],[],[],[]],Se=[5200,10500,17e3][n],ae=0;for(let B=0;B<141e3&&ae<Se;B++){let S=(o()-.5)*(Fi-30),st=(o()-.5)*(Fi-30),H=i.forest(S,st);if(H<.55&&o()>(H<.42?.012:.07))continue;let k=Math.round((S+Ot)/ye),G=Math.round((st+Ot)/ye),j=i.terrain(S,st);if(i.D[G*d+k]<5.5||i.TU[G*d+k]&&i.D[G*d+k]<22||Math.abs(S-Qn.x)<Qn.w/2+8&&Math.abs(st-Qn.z)<Qn.d/2+6||S>780&&Math.abs(S-fn.x)<fn.w/2+8&&Math.abs(st-fn.z)<fn.d/2+8||Math.hypot(S-Oe.x,st-Oe.z)<Oe.r*1.6&&j<Oe.y+1.6||j<Vn+2||j>158||y(k,G).y<.74||Math.abs(S-Zt.x)<72&&Math.abs(st-Zt.z)<54||Math.abs(S-Di.x)<Di.w/2&&Math.abs(st-Di.z)<Di.d/2||!P(S,st,4)||i.ramps.some(w=>Math.hypot(w.x-S,w.z-st)<12||(v=>v>-42&&v<80&&Math.abs((S-w.x)*-w.fz+(st-w.z)*w.fx)<7)((S-w.x)*w.fx+(st-w.z)*w.fz)))continue;let X=j<30&&o()<(H<.55?.6:.14),Q=(X?2:0)+(o()<.45?1:0);pe[Q].push({x:S,y:j-.12,z:st,yaw:o()*6.3,s:.72+o()*.55,sy:.9+o()*.25,c:o()}),i.addCircle(S,st,X?.26:.24,j+6,"baum"),ae++}let Nt=Om(Ye.plants),$t=(B,S)=>S.setRGB(1+B*.5,1.05+B*.4,.95+B*.3),ne=new Pt,re=[420,700,1e3][n],Re=[62,95,125][n],se=we.map((B,S)=>{let st;s.getObjectByName(B).traverse(Q=>{Q.isMesh&&(st=Q.geometry.clone())});let H=st.attributes.position,k=new Float32Array(H.count*3),G=new O;st.computeBoundingBox();let j=st.boundingBox.max.y;for(let Q=0;Q<H.count;Q++)G.fromBufferAttribute(H,Q),S<2?G.set(G.x,.55+Math.hypot(G.x,G.z)*.2,G.z).normalize():(G.y-=j*.56,G.normalize(),G.y+=.45,G.normalize()),G.toArray(k,Q*3);st.setAttribute("normal",new jt(k,3));for(let Q of Object.keys(st.attributes))["position","normal","uv"].includes(Q)||st.deleteAttribute(Q);let X=new Nn(st,Nt,re);return X.count=0,X.frustumCulled=!1,X.castShadow=!0,X.receiveShadow=!r,X.setColorAt(0,ne),e.add(X),X});{let B=new un(1,1);B.translate(0,.5,0);let S=new ja;S.index=B.index,S.setAttribute("position",B.attributes.position),S.setAttribute("uv",B.attributes.uv),S.setAttribute("normal",B.attributes.normal);let st=[],H=[],k=[];pe.forEach((X,Q)=>X.forEach(w=>{st.push(w.x,w.y+.1,w.z),H.push(Wt[Q]*w.s/2,Wt[Q]*w.s*w.sy,Q,w.c),$t(w.c,ne),k.push(ne.r,ne.g,ne.b)})),S.setAttribute("ip",new kn(new Float32Array(st),3)),S.setAttribute("iq",new kn(new Float32Array(H),4)),S.setAttribute("ic",new kn(new Float32Array(k),3)),S.instanceCount=st.length/3;let G=new me({map:Ye.far,alphaTest:.4,roughness:1,side:Le});G.onBeforeCompile=X=>{X.uniforms.nC=Fm,X.uniforms.nR=Um,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;`).replace("#include <beginnormal_vertex>","vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);").replace("#include <begin_vertex>","float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);"),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vT;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let j=new Qt(S,G);j.frustumCulled=!1,e.add(j)}Um.value=Re;let Ee=1e9,Me=1e9;c.lod=(B,S)=>{Math.hypot(B-Ee,S-Me)<9||(Ee=B,Me=S,Fm.value.set(B,0,S),pe.forEach((st,H)=>{let k=se[H],G=0;for(let j of st)Math.hypot(j.x-B,j.z-S)>=Re||G>=re||(l.position.set(j.x,j.y,j.z),l.rotation.set(0,j.yaw,0),l.scale.set(j.s,j.s*j.sy,j.s),l.updateMatrix(),k.setMatrixAt(G,l.matrix),$t(j.c,ne),k.setColorAt(G++,ne));k.count=G,k.instanceMatrix.needsUpdate=!0,k.instanceColor.needsUpdate=!0}))};{let B=[1500,4600,9e3][n],S=[26,36,48][n],st=(j,X)=>{let Q=new fe,w=[],v=[],U=[],et=[];for(let Y=0;Y<2;Y++){let at=Y*Math.PI/2+.4,ht=Math.cos(at)*.42,W=Math.sin(at)*.42,J=Y*4;w.push(-ht,0,-W,ht,0,W,ht,X,W,-ht,X,-W),v.push(j+.01,.5,j+.24,.5,j+.24,.256,j+.01,.256);for(let pt=0;pt<4;pt++)U.push(0,1,0);et.push(J,J+1,J+2,J,J+2,J+3)}return Q.setAttribute("position",new Yt(w,3)),Q.setAttribute("normal",new Yt(U,3)),Q.setAttribute("uv",new Yt(v,2)),Q.setIndex(et),Q},H=Om(Ye.plants,{sway:".06*position.y",at:.35}),k=ws(6),G=[];for(let[j,X,Q]of[[.5,.4,B*.86|0],[.75,.46,B*.14|0]]){let w=new Nn(st(j,X),H,Q);w.frustumCulled=!1,w.receiveShadow=!0,w.setColorAt(0,ne),e.add(w),G.push([w,Array.from({length:Q},()=>({u:k()*S,v:k()*S,r:k()*6.3,s:.55+k()*.75,c:k(),kx:1e9,kz:1e9}))])}c.grass=(j,X)=>{for(let[Q,w]of G){let v=!1;for(let U=0;U<w.length;U++){let et=w[U],Y=Math.round((j-et.u)/S),at=Math.round((X-et.v)/S);if(Y===et.kx&&at===et.kz)continue;et.kx=Y,et.kz=at,v=!0;let ht=et.u+Y*S,W=et.v+at*S,J=i.ground(ht,W,!0),pt=J.type==="grass"&&J.d>.5&&!(J.d<8&&i.TU[Math.round((W+Ot)/ye)*(En+1)+Math.round((ht+Ot)/ye)])&&J.h>Vn+.5&&J.h<145&&!(i.forest(ht,W)>.6&&et.c>.4);l.position.set(ht,J.h-.03,W),l.rotation.set(0,et.r,0),l.scale.setScalar(pt?et.s*(J.d<1.4?.6:1):0),l.updateMatrix(),Q.setMatrixAt(U,l.matrix),ne.setRGB(1.45+et.c*.5,1.5+et.c*.4,1.15+et.c*.4),Q.setColorAt(U,ne)}v&&(Q.instanceMatrix.needsUpdate=!0,Q.instanceColor.needsUpdate=!0)}}}return c.tick=B=>{Fc.value+=B,Ye.water_n.offset.set(Fc.value*.006,Fc.value*.009)},c}function Vm(i,t,e=2){let n=new O(-.45,.62,.5).normalize(),s=new Sn({side:mn,depthWrite:!1,fog:!1,uniforms:{s:{value:n}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),r=new Qt(new Yr(50,24,16),s);r.frustumCulled=!1,r.renderOrder=-1;let a=new Xs;a.add(r);let o=new Qt(new vs(45,20).rotateX(-Math.PI/2),new Cn({color:"#59683f"}));o.position.y=-3,a.add(o);let l=new sa(t);i.environment=l.fromScene(a,.02).texture,i.environmentIntensity=.8,l.dispose(),i.add(r),i.fog=new Oa("#a9c6dd",220,1500);let c=new tr("#fff1d8",3.3);c.castShadow=!0;let h=c.shadow.camera;return h.left=h.bottom=-34,h.right=h.top=34,h.near=1,h.far=190,c.shadow.mapSize.set(2048,2048),c.shadow.bias=-4e-4,c.shadow.normalBias=.035,i.add(c,c.target),e===0&&c.shadow.mapSize.set(1024,1024),i.add(new Ka("#bcd8f5","#6b7a45",.55)),(u,f,d)=>{let p=.1328125;u=Math.round(u/p)*p,d=Math.round(d/p)*p,c.target.position.set(u,f,d),c.position.set(u+n.x*95,f+n.y*95,d+n.z*95)}}function Dc(i,t,e){let n=[],s=[],r=[],a=i[0].length;i.forEach((l,c)=>l.forEach((h,u)=>{if(n.push(...h),s.push(...t(c,u,h)),c<i.length-1&&u<a-1){let f=c*a+u;e?r.push(f,f+a,f+1,f+1,f+a,f+a+1):r.push(f,f+1,f+a,f+1,f+a+1,f+a)}}));let o=new fe;return o.setAttribute("position",new Yt(n,3)),o.setAttribute("uv",new Yt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function d1(i,t){let e=new me({color:"#b9b4a8",map:Ye.plaster,normalMap:Ye.plaster_n,roughness:.95,side:Le,emissive:"#3a3122",emissiveIntensity:.55}),n=new me({map:Ye.stone,normalMap:Ye.stone_n,color:"#d8d4cb",roughness:.95,side:Le}),s=yf(!1,!0),r=[];for(let l of i.roads)for(let[c,h]of l.tuns||[]){let u=l.w/2+1.5,f=l.s.slice(c,h+1),d=(A,P,F)=>[A.x-A.dz*P,F,A.z+A.dx*P],p=[];p.push([-u,-.4],[-u,1.4],[-u,2.9]);for(let A=1;A<10;A++){let P=Math.PI*(1-A/10);p.push([Math.cos(P)*u,2.9+Math.sin(P)*3.1])}p.push([u,2.9],[u,1.4],[u,-.4]);let x=new Qt(Dc(f.map(A=>p.map(([P,F])=>d(A,P,A.h+F))),(A,P)=>[A*l.step/3,P*.55]),e);x.castShadow=!0,x.receiveShadow=!0,t.add(x),f.forEach((A,P)=>{P%3===1&&r.push([...d(A,0,A.h+5.78),Math.atan2(-A.dx,-A.dz)]);for(let F of[1,-1])P%1===0&&i.addCircle(...(q=>[q[0],q[2]])(d(A,F*(u+.55),0)),.62,A.h+5,"tunnel")});let m=[];for(let A=-22;A<=22.1;A+=2)m.push(A);let g=Dc(f.map(A=>m.map(P=>{let F=d(A,P,0),q=Math.abs(P)>21;return F[1]=i.top(F[0],F[2])+(q?-1.2:.14),F})),()=>[0,0]),y=g.attributes.position.count,E=new Float32Array(y*3),b=g.attributes.normal,R=new Pt,C=new Pt("#547433"),_=new Pt("#8b8a84"),M=new Pt("#f3f6fa");for(let A=0;A<y;A++){b.getY(A)<0&&b.setXYZ(A,-b.getX(A),-b.getY(A),-b.getZ(A));let P=g.attributes.position.getY(A);R.copy(C).lerp(_,Math.max(ee(.17,.33,1-b.getY(A)),ee(125,165,P)*.8)).lerp(M,ee(165,205,P)*ee(.55,.3,1-b.getY(A))),R.toArray(E,A*3)}g.setAttribute("color",new jt(E,3)),g.setAttribute("mud",new jt(new Float32Array(y),1));let D=new Qt(g,s);D.receiveShadow=!0,t.add(D);for(let[A,P]of[[f[0],-1],[f.at(-1),1]]){let F=[[],[]];for(let V=-21;V<=21.01;V+=.5){let Z=d(A,V,0),ut=i.top(Z[0],Z[2])+.55,Et=Math.abs(V)<u,Tt=Et?A.h+2.9+3.1*Math.sqrt(1-(V/u)**2):Math.min(i.terrain(Z[0],Z[2]),i.terrain(Z[0]+A.dx*P*5,Z[2]+A.dz*P*5))-1.5,lt=P*.05;F[0].push([Z[0]+A.dx*lt,Math.min(Tt,ut),Z[2]+A.dz*lt]),F[1].push([Z[0]+A.dx*lt,ut,Z[2]+A.dz*lt]),Math.abs(Math.abs(V)-u)<.26&&(F[0].at(-1)[1]=A.h-1)}let q=Dc(F,(V,Z,ut)=>[Z*.5/3.2,ut[1]/3.2],!1),L=new Qt(q,n);L.receiveShadow=L.castShadow=!0,t.add(L);let $=[0,.7].map(V=>[[u,0],[u+.75,.45]].map(([Z,ut])=>[V,Z,ut])).flat(),it=(V,Z,ut)=>{let Et=[];Et.push(d(A,-Z,A.h-.5));for(let Tt=0;Tt<=12;Tt++){let lt=Math.PI*(1-Tt/12);Et.push(d(A,Math.cos(lt)*Z,A.h+2.9+Math.sin(lt)*(3.1+ut)))}return Et.push(d(A,Z,A.h-.5)),Et.map(Tt=>[Tt[0]+A.dx*P*V,Tt[1],Tt[2]+A.dz*P*V])},K=[it(0,u,0),it(.7,u,0),it(.7,u+.8,.7),it(0,u+.8,.7)],ft=new Qt(Dc(K,(V,Z)=>[Z*.5,V*.4]),e);ft.castShadow=!0,t.add(ft)}}let a=new Nn(new Ze(.28,.09,1.7),new Cn({color:"#fff0c9"}),r.length),o=new Ae;r.forEach((l,c)=>{o.position.set(l[0],l[1],l[2]),o.rotation.y=l[3],o.updateMatrix(),a.setMatrixAt(c,o.matrix)}),a.computeBoundingSphere(),t.add(a)}function p1(i,t,e){let n=i.feldH,s=Qn.z,r=(m,g=.85,y=0)=>new me({color:m,roughness:g,metalness:y}),a=(m,g,y,E,b,R=0)=>{let C=new Qt(m,g);return C.position.set(y,E,b),C.rotation.y=R,C.castShadow=C.receiveShadow=!0,t.add(C),C},o=new me({color:"#e6e5de",roughness:.8}),l=(m,g,y,E,b=o)=>{let R=new Qt(new un(y,E).rotateX(-Math.PI/2),b);R.position.set(m,n+.022,g),R.receiveShadow=!0,t.add(R)};for(let m of[1,-1])for(let g=0;g<8;g++)l(m*258,s-9.6+g*2.75,16,1.25);let c=(m,g,y,E,b,R=-Math.PI/2)=>{let C=ss(512,160,(M,D,A)=>{M.fillStyle="#e6e5de",M.font='800 130px "Barlow Condensed",Arial',M.textAlign="center",M.textBaseline="middle",M.fillText(m,D/2,A/2+6)},!1),_=new Qt(new un(E,b).rotateX(-Math.PI/2),new me({map:C,transparent:!0,roughness:.8}));_.position.set(g,n+.026,y),_.rotation.y=R,t.add(_)};l(-212,s,.7,22),c("START",-206,s,12,4),l(188,s,.7,22),l(190,s,.7,22),c("ZIEL",181,s,12,4);for(let m of[100,200,300])l(-212+m,s,.25,22),c(m+" m",-216+m,s+7.4,5,2);let h=r("#9aa3a8",.55,.5),u=r("#23272b",.9),f=r("#c9ccc8",.8);for(let[m,g]of[[-92,"#b3262c"],[-58,"#2c4f7c"],[58,"#3f6b47"]]){let y=s+27,E=11,b=18,R=a(new Hn(E,E,b,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),new me({color:g,roughness:.6,metalness:.3,side:Le}),m,n,y+4);a(new vs(E,24,0,Math.PI).scale(1,.62,1),f,m,n,y+4-b/2+.05,Math.PI),a(new Ze(13,4.6,.1),u,m,n+2.3,y+4-b/2-.03);for(let C of[-1,1])a(new Ze(3.4,4.6,.16),h,m+C*4.9,n+2.3,y+4-b/2-.12);i.addBox(m,y+4,0,E,b/2,n+6,"haus")}let d=(m,g,y,E)=>{let b=new He,R=r(E,.35,.1),C=r("#f2f1ec",.4),_=new me({color:"#223038",roughness:.1,metalness:.4}),M=(A,P,F,q,L,$=0,it=0,K=0)=>{let ft=new Qt(A,P);ft.position.set(F,q,L),ft.rotation.set($,it,K),ft.castShadow=!0,b.add(ft)},D=[[.02,3.6],[.16,3.3],[.34,2.2],[.5,1],[.56,0],[.55,-.9],[.48,-1.5],[.4,-1.9],[.16,-2.05],[0,-2.1]].map(A=>new Kt(A[0],A[1]));M(new $s(D,18).rotateX(Math.PI/2).scale(.95,1.15,1),C,0,1.25,0),M(new Yr(.52,16,10).scale(.92,.8,1.5),_,0,1.62,-.35),M(new Ze(9.4,.14,1.35),C,0,2.12,-.35),M(new Ze(9.42,.15,.3),R,0,2.12,-.95),M(new Ze(2.9,.08,.75),C,0,1.38,3.2),M(new Ze(.09,1.25,.85),R,0,1.95,3.25),M(new Hn(.16,.05,.35,12).rotateX(Math.PI/2),R,0,1.25,-2.2),M(new Ze(1.75,.12,.04),r("#17181a"),0,1.25,-2.28,0,0,.5);for(let A of[1,-1])M(new Hn(.03,.03,1.75,6),R,A*1.25,1.55,-.35,0,0,A*-1),M(new Hn(.035,.035,.95,6),C,A*.55,.66,-.2,0,0,A*.75),M(new $i(.17,.075,8,16).rotateY(Math.PI/2),r("#17181a"),A*.88,.25,-.2);M(new Hn(.03,.03,.7,6),C,0,.6,-1.5),M(new $i(.14,.065,8,16).rotateY(Math.PI/2),r("#17181a"),0,.21,-1.5),b.position.set(m,n,g),b.rotation.y=y,t.add(b),i.addBox(m,g,y,1.1,3,n+2.4,"haus");for(let A of[-1,1])for(let P of[2,3.2,4.3])i.addCircle(m+Math.cos(y)*P*A,g-Math.sin(y)*P*A,.35,0,"mast")};d(-28,s+22,.5,"#c4161d"),d(24,s+21,-.35,"#1742c8"),d(88,s+22,2.6,"#d9a520"),a(new Hn(.05,.07,6,8),o,120,n+3,s+18);let p=a(new Hn(.42,.22,2.3,12,3,!0).rotateZ(Math.PI/2),new me({side:Le,color:"#f0641e",roughness:.9}),121.2,n+5.8,s+18);p.rotation.z=-.16,i.addCircle(120,s+18,.15,n+6,"mast");let x=ss(1024,200,(m,g,y)=>{m.fillStyle="#15161a",m.fillRect(0,0,g,y),m.fillStyle="#fff",m.font='italic 800 120px "Barlow Condensed",Arial',m.textAlign="center",m.textBaseline="middle",m.fillText("400 METER",g/2,y/2+6)},!1);for(let m of[-212,189]){for(let g of[1,-1])a(new Ze(.4,7,.4),r("#c4161d"),m,n+3.5,s+g*13),i.addCircle(m,s+g*13,.35,99,"mast");for(let g of[1,-1])a(new un(26,2),new me({map:x,roughness:.6}),m+g*.22,n+6.6,s,g*Math.PI/2);a(new Ze(.4,2.1,26),r("#15161a"),m,n+6.6,s)}}var mi={rr555:["Beta RR 555","Carbon 2T","Beta-RR-555-Carbon","krampus","Carbonbirne, kurzer D\xE4mpfer und geteilte Felgen. Kr\xE4ftiger Zweitakter."],rr50:["Beta RR 50","Track \xB7 Original","Beta-RR-50-Track-Original","hornisse","Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf."],radical:["Beta RR 50","Radical Upper Chrome","Beta-RR-50-Track-Radical-Upper-Chrome","hornisse","Verchromter Upper und Carbon-Endtopf. Dreht oben raus l\xE4nger."],voca:["Beta RR 50","VOCA Lower Titan","Beta-RR-50-Track-Voca-Lower","hornisse","Tiefer Titankr\xFCmmer mit blauen Schwei\xDFn\xE4hten und rotem VOCA-Endtopf."],rr125:["Beta RR 125","Wei\xDF \xB7 Serie","Beta-RR-125-Weiss-Serie","gams","Viertakter in Wei\xDF und Rot mit Gussfelgen und Serienanlage."],rr125fmf:["Beta RR 125","Wei\xDF \xB7 Titan + FMF","Beta-RR-125-Weiss-Titan-FMF","gams","Polierter Titankr\xFCmmer und blauer FMF-Endtopf."],puch:["Puch Turbo","Serie","Puch-Turbo-Serie","gelse","Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch."],puchti:["Puch Turbo","Titan Sport","Puch-Turbo-Zweitakt","gelse","Zweitakter mit geschwei\xDFter Titanbirne und mehr Durchzug."],yz429:["Yamaha YZ450F","429 \xB7 Serie","YZ450F-429-Serie","lawine","Blaue 429 mit goldener Gabel und Serienauspuff."],yzfmf:["Yamaha YZ450F","429 \xB7 Titan + FMF","YZ450F-429-Titan-FMF","lawine","Startnummer 429, Titananlage und FMF Factory 4.1."],ruby:["KTM 500 EXC","Ruby \xB7 DBR Titan","EXC-500-Supermoto-v04","foehn","Rotes Chromdekor, geschwei\xDFter DBR-Titankr\xFCmmer und FMF."],midnight:["KTM 500 EXC","Midnight","EXC-500-Supermoto-Midnight","foehn","Dunkles Dekor und blaue Sitzbank auf der 500er."],factory:["KTM 500 EXC","Factory","EXC-500-Supermoto-Factory","foehn","Schwarz und Orange im Factory-Dekor."],classic:["KTM 500 EXC","Classic","EXC-500-Supermoto-Classic","foehn","Klassische orange Verkleidung mit hellem Tank."]},gn=i=>mi[i]?.[3]||i,Sf=i=>gn(i)==="gelse"?"gelse50":gn(i);function Wm(i){for(let[t,[e,n,s,r,a]]of Object.entries(mi)){let o=r==="gelse",l=s.startsWith("Beta"),c=r==="hornisse",h=o?1.136:l?1.425:1.489,u=i[t]={...i[r],base:r,name:e,variant:n,txt:a,s:h/1.485,r:o?.258:l?.307:.312,rf:o?.258:l?.304:.3,grip:o?[.275,1.027,-.288]:[.338,1.158,l?-.264:-.296],ft:o?[.177,.26,.064]:[.166,.424,.141],sit:o?[-.166,.084,.13]:l?[-.042,.022,-.025]:r==="lawine"?[-.028,.01,-.025]:[.008,.015,-.02],tail:o?[[-.43,.23],[-.377,.49]]:l&&t!=="rr555"?[[-.395,.41],[-.298,.65]]:[[-.3,.65]],boost:{puchti:1.55,rr125fmf:1.055,yzfmf:1.04}[t]||1};if(c){let f={rr50:1,radical:1.38,voca:1.5}[t];Object.assign(u,{a:3.85*f**.65,p:30*f,c:.0027,g:[6.5,10,14,17,20,23].map(d=>d*f**.34),pop:9.4/f**.36,psBase:6.5*f,typ:"Zweitakt \xB7 50 cm\xB3",red:"11.500"})}u.boost!==1&&!o&&(u.a*=u.boost**.65,u.p*=u.boost,u.g=u.g.map(f=>f*u.boost**.28))}}function Xm(i){let t=gn(i),e=t==="gelse",n=t==="lawine",s=t==="foehn",r=["classic","factory"].includes(i),a=i==="midnight",o=r?"#ff6000":n?"#214de6":a?"#f2f2f2":"#ee1222";return{main:e?"#ebe4d4":t==="gams"?"#fcfcff":a?"#161f35":r?"#ff6000":n?"#234dd2":"#111216",acc:o,seat:e?"#131418":a?"#203779":t==="gams"||t==="hornisse"?"#eb1023":"#19191e",rim:e?"#c3c6c7":"#14161b",suit:e?"#263049":a?"#203777":o}}function qm(i,t,e,n){if(!i.trim){let s=i.trim=[];i.m.traverse(r=>{if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,""),o=(r.parent?.name||"")+" "+r.name,l;if(/Sella|Sattel|Kunstleder/.test(a)?l="seat":a.includes("Felge")||a==="Leichtmetall"?l="rim":/Elfenbein|Midnight|Racing Orange/.test(a)?l="main":/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(a)?l="acc":a.includes("Yamaha \u2022 Racing Blue")?l=/13/.test(o)?"acc":"main":/11|13|15|16/.test(o)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(a)&&(l="main"),!l)return;let c=r.material=r.material.clone();s.push({m:c,area:l,color:c.color.clone(),rough:c.roughness,metal:c.metalness,coat:c.clearcoat})})}for(let{m:s,area:r,color:a,rough:o,metal:l,coat:c}of i.trim){e[r]===t[r]?s.color.copy(a):s.color.set(e[r]);let h=e.fin==="matt",u=e.fin==="metallic";s.roughness=h?.88:u?.28:o,s.metalness=h?0:u?.72:l,c!==void 0&&(s.clearcoat=n&&!h?u?1:c:0)}}var gi=9.81,Ym=.2545,wf=.262,Km=.43,Ef=.437,Be=O,ei={gelse:{name:"Gelse",typ:"Moped",txt:"Zwei G\xE4nge, schaltet von selber. Serie geht grad 50, voll ausgebaut h\xE4ngt sie die 125er ab.",a:2.6,p:11.2,c:.0034,g:[7.4,15],pop:12.5,idle:.2,two:!0,s:.795,auto:!0,r:.268,sit:[-.185,.24,.16],ft:[.135,.345,-.08],grip:[.3,1.02,-.155],tail:[[-.325,.134],[-.322,.19],[-.2,.5]],red:"7.300",tune:[.4,.4,.9]},gams:{name:"Gams 125",typ:"Viertakt",txt:"Leicht und gutm\xFCtig. F\xFCrn Wheelie musst ordentlich am Lenker rei\xDFen.",a:6.2,p:62,c:.0021,g:[9,14,19,24,28,32],pop:8.2,idle:.16,two:!1,s:.97,red:"10.500",tune:[.38,.42,.95]},krampus:{name:"Krampus 300",typ:"Zweitakt",txt:"Unten rum brav, dann rei\xDFt das Powerband an und h\xF6rt nimmer auf. Nix f\xFCr Nerv\xF6se.",a:10.4,p:170,c:.0024,g:[12,18,25,31,37,43],pop:6.6,idle:.14,two:!0,pb:[.32,.46,.62,1.22,.93],s:1,red:"9.500",tune:[.86,.82,.78]},hornisse:{name:"Hornisse 125",typ:"Zweitakt",txt:"Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.",a:9.6,p:128,c:.0022,g:[11,15.8,21,26.4,31.6,36.5],pop:7.4,idle:.13,two:!0,pb:[.3,.6,.73,1.2,.95],s:.97,slip:.535,red:"12.400",tune:[.9,.8,.9]},lawine:{name:"Lawine 450",typ:"Viertakt",txt:"Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.",a:11,p:198,c:.00235,g:[13,20,28,35,41,47],pop:5.6,idle:.17,two:!1,s:1,red:"11.000",tune:[1,1,.6]},foehn:{name:"F\xF6hn 500",pro:!0,typ:"Viertakt",txt:"Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.",a:12.5,p:238,c:.0021,g:[14,21.5,30,38,44.5,50.5],pop:5.4,idle:.155,two:!1,s:1,qs:.085}};Wm(ei);var If=.8,Zm=1,Tf=1.32,m1=Math.PI/2-If,xi=.7,g1=.64,fr=.305,Es=.1,ha=.27,ua=g1-fr,ur=ua+Es,Af=.3,x1=52,_1=46,y1={asphalt:1,gravel:.66,dirt:.74,grass:.56},Oc=class{constructor(t){this.w=t,this.ev=[],this.spec=ei.gams,this.reset(-12,154,-1.35)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,P:0,om:0,stop:0,som:0,lean:0,st:0,thr:0,gear:0,rpm:.16,air:!1,airT:0,vy:0,crash:0,beta:0,spin:0,spinF:0,flip:0,rot:0,yawV:0,surf:"asphalt",shift:0,pose:0,poseK:"",slideV:0,lrV:0,bail:null,cr:Es,cf:Es,Fr:5,Ff:5,off:0,fT:0,acc:0,wh:!1,scr:0,press:0,hitOm:0}),this.L=1.485*this.spec.s,this.XF=this.L-xi,this.y=this.gh(t,e);let s=this.fwd();this.Pg=this.Ps=this.P=Math.atan2(this.gh(t+s.x*this.L,e+s.z*this.L)-this.y,this.L);let r=Math.cos(this.P),a=Math.sin(this.P);this.cx=t+s.x*(xi*r-ua*a),this.cz=e+s.z*(xi*r-ua*a),this.Y=this.y+fr+xi*a+ua*r,this.place()}place(){let t=this.fwd(),e=Math.cos(this.P),n=Math.sin(this.P),s=xi*e-ua*n;this.hx=this.cx-t.x*s,this.hz=this.cz-t.z*s,this.hy=this.Y-xi*n-ua*e;let r=this.cr-Es;this.x=this.hx-t.x*n*r,this.z=this.hz-t.z*n*r,this.y=this.hy+e*r-fr}emit(t,e){this.ev.push([t,e])}gh(t,e){return this.w.ground(t,e).h}slope(){let t=this.fwd();return Math.atan2(this.gh(this.x+t.x*this.L,this.z+t.z*this.L)-this.y,this.L)}fwd(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e){let n=this.spec,s=this.w;if(n.auto&&(this.man=!1),this.gear>=n.g.length&&(this.gear=n.g.length-1),this.crash){this.stepCrash(t);return}let r=this.fwd(),a={x:-r.z,z:r.x},o=this.vx*r.x+this.vz*r.z,l=this.vx*a.x+this.vz*a.z,c=Math.hypot(o,l);this.st+=gt(e.steer-this.st,-t*5.5,t*5.5),this.thr+=gt(e.gas-this.thr,-t*9,t*5);let h=s.ground(this.x,this.z);this.surf=h.type;let u=y1[h.type]*(n.mu&&n.mu[h.type]||1),f=n.g;if(this.shift>0)this.shift-=t;else if(this.man){let Nt=Math.sign(this.want||0);if(this.want=(this.want||0)-Nt,Nt>0&&this.gear<f.length-1)this.gear++,this.shift=n.qs||.12,this.emit("shift");else if(Nt<0&&this.gear){this.gear--,this.shift=.07;let $t=o/f[this.gear]-1;$t>.04&&!this.air&&(this.emit("ueberdreht",$t),this.kick=(Math.abs(this.st)>.15?Math.sign(this.st):Math.abs(this.lean)>.08?Math.sign(this.lean):Math.random()<.5?1:-1)*Math.min(1,.45+$t*1.1)),this.emit("down")}}else o>f[this.gear]*.97&&this.gear<f.length-1&&!this.air?(this.gear++,this.shift=n.qs||.16,this.emit("shift")):this.gear&&o<f[this.gear-1]*(n.pb&&this.thr>.8?n.pb[2]+.03:.62)&&(this.gear--,this.shift=n.qs||.1,this.emit("down"));let d=Math.max(n.idle,o/f[this.gear]);if(d<(n.slip&&!this.gear?.72:.5)&&(d=Math.max(d,n.idle+this.thr*(n.slip&&!this.gear?n.slip:n.pb?.39:.42))),this.air)d=Math.max(d,.25+this.thr*.75);else{let Nt=gt((this.slideV-1.5)/5,0,1)*this.thr;d+=Math.max(0,.93-d)*Nt,(Math.abs(this.lean)>.1||Nt>0)&&(d=Math.min(d,this.man?Math.max(.965,o/f[this.gear]):.965))}this.hitT>0&&d<.9&&(d=Math.min(.93,d+.1*this.hitT/.5*(this.hs||0)));let p=!this.air&&e.brake>.5&&o<1.5&&this.thr>.1&&!this.wh;p&&(d=Math.max(d,n.idle+this.thr*(1.04-n.idle))),this.rpm+=(Math.min(d,this.man&&!this.air?1.42:1.03)-this.rpm)*Math.min(1,t*(this.air?6:14));let x=this.rpm,m=n.auto?.8+.22*ee(.45,.7,x):n.pb?Ht(n.pb[0],n.pb[3],ee(n.pb[1],n.pb[2],x))*(1-1.6*Math.max(0,x-n.pb[4])):.78+.24*Math.sin(gt(x,0,1)*2.6);n.pb&&this.shift>0&&this.inBand&&(this.inBand=!1,this.re=1),this.hitT=Math.max(0,(this.hitT||0)-t);let g=this.hitT/.5*(this.hs||0);if(this.band=n.pb?ee(n.pb[1],n.pb[2],x)*(x<1.01?1:.6)*this.thr:0,this.band>.75&&!this.inBand&&!p&&this.shift<=0){let Nt=this.re?.45:1;this.re=0,this.hitT=.5,this.hs=Nt,this.emit("band",Nt),!this.wh&&!this.air&&Math.abs(this.lean)<.35&&this.gear<3&&(this.om+=.75*Nt)}this.band<.3&&this.shift<=0&&(this.re=0),this.inBand=this.band>(this.inBand?.4:.75);let y=this.shift>0||p?0:this.thr*Math.min(n.a,n.p/Math.max(o,1))*m*(1+.3*g)*(x>1.01?.2:1);if(this.man){let Nt=o/f[this.gear];this.gear&&(y*=Ht(.36,1,ee(.12,.52,Nt))*(Nt>.5?1:Math.min(1,2.4*f[0]/f[this.gear]))),Nt>1?(y=0,o-=Math.min(2.5+6.5*gt((Nt-1)/.5,0,1),(Nt-1)*60)*(this.air?0:u)*t):this.thr<.05&&o>2&&(o-=Nt*Nt*1.6*t)}let E=this.ov=this.man&&!this.air&&c>5?gt((o/f[this.gear]-1.02)/.42,0,1):0;this.ot=E?(this.ot||0)+t:0,this.kick&&E&&!this.wh&&(l-=this.kick*Math.min(.7,c*.03)),this.kick=0;let b=this.air?0:e.brake,R=this.air?0:e.rear,C=this.wh,_=this.stop>.02,M=!this.air&&Math.abs(l)>2&&c>5,D=gt((this.Fr+this.Ff)/gi,.25,1.5),A=0,P=0;if(this.air){if(this.yawV+=(-e.steer*(e.rear?5.2:1.1)-this.yawV)*Math.min(1,t*4),this.yaw+=this.yawV*t,this.rot+=this.yawV*t,this.lean+=(e.steer*(e.rear?.35:.75)-this.lean)*Math.min(1,t*5),!e.rear&&!e.steer&&Math.abs(this.rot)<1.2){let Nt=-this.rot*3.2*t;this.yaw+=Nt,this.rot+=Nt}}else{let Nt=12.5*u*D;R&&c>3?Nt*=.34:E>.05?Nt*=Ht(.95,.72,E):M&&this.thr>.35?Nt*=.46:M&&(Nt*=.72),this.thr>.8&&n.a>8&&Math.abs(this.st)>.75&&c<17&&c>5&&!C&&(Nt*=.72),this.hitT>0&&(Nt*=1-.22*this.hitT/.5*(this.hs||0));let $t=s.ground(this.x+a.x*.5,this.z+a.z*.5).h-s.ground(this.x-a.x*.5,this.z-a.z*.5).h;h.type!=="asphalt"&&Math.abs($t)<1.2&&(l-=gi*$t*.55*t);let ne=Math.hypot(o,l);l+=gt(-l*9,-Nt,Nt)*t,M&&(o+=(ne-Math.hypot(o,l))*.62*Math.sign(o)),this.scr>.05&&(o-=Math.sign(o)*Math.min(Math.abs(o),1)*(2.3+(h.type==="asphalt"?0:2.5))*t);let re=this.thr<.05&&o>1?.9+this.rpm*.5:0;{let Me=n.knob?.5:1;h.type==="grass"?re+=(1.1+Math.abs(o)*.085)*Me:h.type==="gravel"?re+=.6*Me:h.type==="dirt"?re+=(.5+Math.abs(o)*.02)*Me:n.knob&&(re+=.25)}o-=(Math.sign(o)*Math.min(Math.abs(o),1)*re+n.c*o*Math.abs(o))*t;let Re=(C?5.5:_?3:10.8)*Ht(1,u,.8)*Math.min(1,D+.15),se=Math.min(Math.abs(o)*.36,Re/Math.max(c,1));if(A=-this.st*se*Math.sign(o||1),R&&c>4&&!C?A-=this.st*1.5:E>.05&&!C&&(A+=Math.sin(this.ot*21)*.16*E*Math.exp(-this.ot*1.6)),M&&(A+=gt(-l/c,-1,1)*1.35,A-=this.st*.72*this.thr),C){let Me=this.st*Ht(.1,.36,ee(2,9,c));this.lrV+=((Me-this.lean)*16-this.lrV*7.5)*t,this.lean+=this.lrV*t,this.yawV+=(-gi*Math.tan(this.lean)/Math.max(c,5.5)*Math.sign(o||1)-this.yawV)*Math.min(1,t*7)}else this.lrV=0,this.yawV+=(A-this.yawV)*Math.min(1,t*9*Math.min(1,D+.2));this.yaw+=this.yawV*t,this.beta=c>4?Math.atan2(l,Math.abs(o)):0,this.slideV=Math.abs(l);let Ee=gt(-Math.atan(c*this.yawV/gi)*.95,-.92,.92);if(C||(this.lean+=(Ee-this.lean)*Math.min(1,t*8)),Math.abs(this.beta)>1.32&&c>9)return this.doCrash("Lowside")}b&&o<.6&&this.thr<.05&&(o=Math.max(o-3*t,-2));let F=o,q=this.air?this.vx:r.x*o+a.x*l,L=this.air?this.vz:r.z*o+a.z*l;this.cx+=q*t,this.cz+=L*t;let $=this.fwd(),it=this.XF,K=e.body,ft=.1*K,V=(Nt,$t)=>{let ne=Math.cos(this.P),re=Math.sin(this.P),Re=Nt*ne+(ur-$t)*re,se=this.cx+$.x*Re,Ee=this.cz+$.z*Re,Me=this.gh(se,Ee),B=this.gh(se+$.x*.22,Ee+$.z*.22),S=this.gh(se-$.x*.22,Ee-$.z*.22),st=B-Me>.6||Me-S>.6;return{h:Me,s:st?0:Math.atan2(B-S,.44)}},Z=V(-xi,this.cr),ut=V(it,this.cf),Et=Math.cos(this.P);this.Pg=Et<.45&&!this.air?Z.s:Math.atan2(ut.h-Z.h,Math.max(this.L*Math.abs(Et),.6)),this.Ps+=gt(this.Pg-this.Ps,-1.1*t,9*t);let Tt=this.P-this.Ps,lt=4,xt=t/lt,At=0,Lt=0,bt=0,qt=0,we=y*Ht(1,u,.25);for(let Nt=0;Nt<lt;Nt++){let $t=Math.cos(this.P),ne=Math.sin(this.P),re=-gi,Re=0,se=[];for(let[H,k,G,j]of[[-xi,Z,"cr",x1],[it,ut,"cf",_1]]){if(G==="cr"&&this.wh&&!this.air&&ne>.8){let ht=this.cr+(.05+Es*.9*$t-this.cr)*Math.min(1,xt*8),W=k.h+fr+xi*ne+(ur-ht)*$t;if(W>this.Y-.12){this.cr=ht,this.Y=W,this.vy=Math.tan(k.s)*o,se.push([G,k,-xi*$t+(ur-ht)*ne,-xi*ne-(ur-ht)*$t-fr,-Math.sin(k.s),Math.cos(k.s),gi]),bt+=gi/lt;continue}}if(G==="cf"&&this.wh&&ne>.8){this.cf=0;continue}let X=this[G],Q=$t>.3?ur-(this.Y+H*ne-k.h-fr)/$t:this.Y-k.h<.55?9:-1;if(Q<=0){this[G]=Math.max(0,X-2.2*xt);continue}if(Q>ha+.3){if((this.air||c<8)&&!this.air&&c<8){this.vx*=-.3,this.vz*=-.3,this.cx-=q*t*2,this.cz-=L*t*2,this.place();return}if(this.air&&$t<.3||!this.air||Q>1.2)return this.doCrash(this.air?"Verlandet":"Wand")}let w=H*$t+(ur-Math.min(Q,ha))*ne,v=H*ne-(ur-Math.min(Q,ha))*$t-fr,U=-Math.sin(k.s),et=Math.cos(k.s),Y=(o-this.om*v)*U+(this.vy+this.om*w)*et;this.air&&(Lt=Math.max(Lt,-Y));let at=j*Q-Y*(Y<0?5:7)+(Q>.2?420*(Q-.2):0);if(at=gt(at,0,130),Q>ha){let ht=Y<0?-Y/(1+(w*et-v*U)**2/Af):0;this.vy+=ht*et,o+=ht*U*.35,this.om+=ht*(w*et-v*U)/Af*.55,this.Y+=(Q-ha)*.5,Q=ha}this[G]=Q,se.push([G,k,w,v,U,et,at]),G==="cr"?bt+=at/lt:qt+=at/lt}let Ee=se.find(H=>H[0]==="cr"),Me=se.find(H=>H[0]==="cf"),B=0;for(let[H,k,G,j,X,Q,w]of se){let v=u*1.55*Math.max(w,1.5),U=0,et=Math.sign(o)*Math.min(1,Math.abs(o)*2);H==="cr"?(U+=gt(we,-v,v),U-=et*Math.min(v*.9,(M?2.6:4.2)*u*R)):U-=et*Math.min(v,7.6*u*b*(C?0:1)),H==="cr"&&b&&!C&&(U-=et*Math.min(v*.5,1.9*u*b));let Y=U*Q+w*X*.9,at=w*Q-U*X;At+=Y/lt,re+=at;let ht=G+ft;Re+=(ht*at-j*U*Q-j*w*X*.4)/Af,o+=Y*xt}let S=Ee&&!Me,st=Me&&!Ee;if(S&&!this.air&&($t>.2||this.wh)){let H=Zm*Math.cos(If+Tt),k=Zm*Math.sin(If+Tt);B=(we*k*1.08-gi*H)/Tf+K*(K>0?n.pop:6)*(Tt<.35?1:.5)-(R?11*R*gt(Tt*3,0,1):0),K>.1&&Tt>.34?(B=2.1*(Tt-m1+.06)+(this.thr-.42)*3.6*Ht(.85,1.15,n.a/11)-(1-K)*2-(R?8*R:0),this.om*=1-2.7*xt):K<=.1&&Tt>.1&&(B-=(Tt-.1)*34+1.5,this.om*=1-3*xt),Tt>.05&&Tt<.34&&K>.1&&(this.om=Math.min(this.om,1.75)),c<2.2&&Tt<.2&&(B=Math.min(B,0)),this.vy+=B*.62*Math.max(0,$t)*xt}else if(st&&!this.air&&(this.stop>.015||b)&&c>.5){let H=Math.max(0,-Tt),k=-gi*.62/Tf*Math.cos(H)*1.2;b&&c>1.2&&(k+=(9.2*u*b*.6+Math.max(0,-K)*5.2)/Tf-Math.max(0,K)*5),H>.4&&(k-=(H-.4)*7),B=-k,this.om*=1-2*xt,this.vy+=k*.7*xt}else B=Re,!this.air&&se.length&&(K>0&&this.thr>.3&&c>1.5&&(B+=K*n.pop*1.15),K<0&&b&&(B+=K*7),K>0&&!b&&c>4&&(B+=K*2.2)),this.om*=1-(se.length?3.2:0)*xt;if(!se.length&&this.air){let H=Math.atan2(this.vy,Math.max(c,3))*(this.vy<0?.8:.55),k=Math.abs(this.flip)>2.2;if(Math.abs(K)>.1)B=gt(K*6.2-this.om*1.05,-9,9)*1.15;else{let G=Math.atan2(Math.sin(H-this.P),Math.cos(H-this.P));B=(k&&Math.abs(G)>1?0:gt(G,-.8,.8)*7)-this.om*2.6}}this.om=gt(this.om+B*xt,-9,9),this.vy+=re*xt,this.P+=this.om*xt,this.Y+=this.vy*xt,this.air&&(this.flip+=this.om*xt)}if(this.Fr+=(bt-this.Fr)*Math.min(1,t*20),this.Ff+=(qt-this.Ff)*Math.min(1,t*20),this.acc=At,this.air){let Nt=o-F;this.vx+=r.x*Nt,this.vz+=r.z*Nt}else Math.abs(o)<.3&&!this.thr&&!b&&Math.abs(Math.sin(this.Pg))<.12&&(o*=1-4*t),this.vx=r.x*o+a.x*l,this.vz=r.z*o+a.z*l;let Wt=bt>0,pe=qt>0;if(this.wh=!this.air&&Wt&&!pe&&Tt>.05,this.fT=pe&&!Wt&&!this.air?this.fT+t:0,this.stop=this.fT>.03&&(b||this.stop>.02)?Math.max(0,this.Ps-this.P):0,this.stop>1.1)return this.doCrash("\xDCberschlag");if(this.wh&&Tt>2)return this.doCrash("Hintn obi");if(!this.air&&!this.wh&&Et<.25&&Math.abs(Tt)>1.25)return this.doCrash("Hintn obi");this.place();let Se=!1;if(this.wh&&Tt>1){let Nt=this.fwd();for(let[$t,ne]of n.tail||[[-.285,.49],[-.237,.655]]){let re=n.tail?1:n.s,Re=$t*re,se=ne*re,Ee=Math.cos(this.P),Me=Math.sin(this.P),B=Re*Ee-se*Me,S=this.hy+Re*Me+se*Ee-this.gh(this.hx+Nt.x*B,this.hz+Nt.z*B);S<.006&&(Se=!0,this.tx=this.hx+Nt.x*B,this.tz=this.hz+Nt.z*B,this.ty=this.hy+Re*Me+se*Ee-S,S<0&&(this.P+=gt(S/Math.max(.3,se*Me-Re*Ee),-.08,0)))}}if(Se){if(!this.scr&&(this.hitOm=this.om,this.emit("scrape",this.om),this.om>1.95))return this.doCrash("Hintn obi");if(this.om=Math.min(this.om,0),this.scr=.12,this.press=gt(this.press+(this.thr>.7?.24+Math.max(0,Math.min(we,12)-5.2)*.11:-.6)*t,0,1.01),this.press>=1)return this.doCrash("Z'v\xFC Gas");c<2&&(this.om-=.9),this.place()}else this.scr=Math.max(0,this.scr-t),this.scr||(this.press=0);if(!Wt&&!pe)this.off+=t,!this.air&&this.off>.05&&(this.air=!0,this.airT=this.off,this.flip=0,this.rot=0,this.yawV*=.3,this.stop=0,this.wh=!1,this.om=gt(this.om,-1.2,1.6),this.x0=this.x,this.z0=this.z,this.emit("jump")),this.air&&(this.airT+=t);else if(this.off=0,this.air){let Nt=Wt&&pe?this.Pg:Wt?Z.s:ut.s,$t=Math.atan2(Math.sin(this.P-this.Pg),Math.cos(this.P-this.Pg)),ne=this.fwd(),re=this.vx*ne.x+this.vz*ne.z,Re=Math.abs(Math.atan2(this.vx*-ne.z+this.vz*ne.x,re)),se=Lt;if($t>1||$t<-.75||se>21||this.pose>.55&&this.airT>.25)return this.doCrash(this.pose>.55?"Haxn no oben":"Verlandet");if(Re>1&&c>4&&Re<2.3)return this.doCrash("Quer aufkemma");if(this.air=!1,this.Ps=this.Pg,this.P=this.Pg+$t,this.om=gt(this.om*.35,-3,K>.1?1:.2),Re>2.3){this.yaw+=Math.PI,this.P=-this.P;let Ee=this.fwd();this.cx=this.x-Ee.x*0,this.cz=this.z,this.Pg=this.Ps=-this.Pg,this.place()}this.emit("land",{t:this.airT,vn:se,flips:Math.round(Math.abs(this.flip)/6.283+(Math.abs(this.flip)>4.6?.12:-.2)),back:this.flip>0,spin:Math.round(Math.abs(this.rot)/Math.PI)*180,dist:Math.hypot(this.x-this.x0,this.z-this.z0),clean:Math.abs($t)<.25}),this.airT=0}(Math.abs(this.x)>Ot-12||Math.abs(this.z)>Ot-12)&&(this.vx*=-.4,this.vz*=-.4,this.x=gt(this.x,13-Ot,Ot-13),this.cx=gt(this.cx,13-Ot,Ot-13),this.cz=gt(this.cz,13-Ot,Ot-13),this.place());let ae=this.air?this.spin:o/.305+(this.slideV>2?this.thr*14:0);this.spin=this.air?Ht(this.spin,o/.305+this.thr*30,t*3):e.rear&&c>3?this.spin*(1-8*t):ae,this.spinF=this.Ff<.05||this.air?this.spinF*(1-.5*t):o/.3,this.collide()}collide(){let t=this.fwd();for(let e of[.15,1.35]){let n=this.x+t.x*e,s=this.z+t.z*e,r=this.y+(this.air?Math.sin(this.P)*e:0),a=(l,c,h,u)=>{let f=-(this.vx*l+this.vz*c);if(this.x+=l*h,this.z+=c*h,this.cx+=l*h,this.cz+=c*h,this.hx+=l*h,this.hz+=c*h,f>0){if(f>(u==="leit"?8.5:u==="reifen"?9:u==="zaun"||u==="tunnel"?8:6))return this.vx+=l*f*1.35,this.vz+=c*f*1.35,this.doCrash({kuh:"Muuuh!",baum:"Baum",haus:"Hauswand",auto:"Blechschaden",heu:"Heuballen",leit:"Leitschiene",zaun:"Weidezaun",mast:"Mast",rentner:"Hoit aus, Bua!",tunnel:"Tunnelwand"}[u]||"Eini grennt"),!0;this.vx+=l*f*1.15,this.vz+=c*f*1.15,f>2&&this.emit("thump",f/8)}},o=!1;if(this.w.near(n,s,l=>{if(o||r>l.h)return;let c=n-l.x,h=s-l.z,u=l.r+.28,f=Math.hypot(c,h);f<u&&f>.001&&(o=a(c/f,h/f,u-f,l.kind))}),o)return;for(let l of this.boxesNow||this.w.boxes){let c=n-l.x,h=s-l.z;if(Math.abs(c)>l.r+1||Math.abs(h)>l.r+1||r>l.top)continue;let u=c*l.c-h*l.s,f=c*l.s+h*l.c,d=l.hw+.28-Math.abs(u),p=l.hd+.28-Math.abs(f);if(d<=0||p<=0)continue;let[x,m,g]=d<p?[Math.sign(u)*l.c,-Math.sign(u)*l.s,d]:[Math.sign(f)*l.s,Math.sign(f)*l.c,p];if(l.kind==="auto"&&-(this.vx*x+this.vz*m-(l.vx*x+l.vz*m))>6)return this.vx=l.vx*.6+x*3,this.vz=l.vz*.6+m*3,this.x+=x*g,this.z+=m*g,this.doCrash("Blechschaden");if(a(x,m,g,l.kind))return}}}doCrash(t){if(this.crash)return;this.crash=.001,this.why=t;let e=this.speed;this.emit("crash",t),this.gy=this.y,this.slideSide=Math.sign(this.lean||this.beta||1)||1,this.cp=this.P,this.stop=0,this.cvy=this.air?this.vy:1+e*.05,this.air=!1,this.bail={p:new Be(this.x-Math.sin(this.yaw)*.6,this.y+1.2,this.z-Math.cos(this.yaw)*.6),v:new Be(this.vx*.95,2.6+e*.1,this.vz*.95),r:new hn(0,this.yaw,0),w:new Be(-2-e*.22,(Math.random()-.5)*3,(Math.random()-.5)*4),rest:0}}stepCrash(t){this.crash+=t;let e=this.bail,n=this.x+this.vx*t,s=this.z+this.vz*t,r=!1;this.w.near(n,s,u=>{this.y<u.h&&Math.hypot(n-u.x,s-u.z)<u.r+.5&&(r=!0)});for(let u of this.w.boxes){let f=n-u.x,d=s-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.5&&Math.abs(f*u.s+d*u.c)<u.hd+.5&&this.y<u.top&&(r=!0)}r?(this.vx*=-.25,this.vz*=-.25):(this.x=n,this.z=s);let a=this.gh(this.x,this.z);if(this.cvy-=gi*t,this.y+=this.cvy*t,this.y<a){this.cvy<-3&&this.emit("thump",Math.min(1,-this.cvy/10)),this.y=a,this.cvy=Math.max(0,-this.cvy*.25);let u=Math.max(0,1-7.5*t/Math.max(this.speed,.1));this.vx*=u,this.vz*=u}let o=Math.atan2(Math.sin(this.cp),Math.cos(this.cp));this.cp=o+(this.slope()-o)*Math.min(1,t*4),this.P=this.cp,this.lean+=(this.slideSide*1.42-this.lean)*Math.min(1,t*5),this.yaw+=this.slideSide*-.25*this.speed*t*.4,this.spin*=1-t,this.spinF*=1-t,this.thr=0,this.rpm+=(this.spec.idle-this.rpm)*t*3,e.v.y-=gi*t;let l=e.p.clone().addScaledVector(e.v,t),c=!1;for(let u of this.w.boxes){let f=l.x-u.x,d=l.z-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.4&&Math.abs(f*u.s+d*u.c)<u.hd+.4&&l.y<u.top&&(c=!0)}this.w.near(l.x,l.z,u=>{l.y<u.h&&Math.hypot(l.x-u.x,l.z-u.z)<u.r+.35&&(c=!0)}),c?(e.v.x*=-.3,e.v.z*=-.3):e.p.copy(l);let h=this.gh(e.p.x,e.p.z)+.2;if(e.p.y<h){e.p.y=h,e.v.y<-2&&this.emit("thump",Math.min(1,-e.v.y/9)),e.v.y=Math.abs(e.v.y)*.28;let u=Math.max(0,1-9*t/Math.max(Math.hypot(e.v.x,e.v.z),.1));e.v.x*=u,e.v.z*=u,e.w.multiplyScalar(1-5*t),e.rest=Math.min(1,e.rest+t*1.6)}if(e.r.x+=e.w.x*t,e.r.y+=e.w.y*t*.5,e.r.z+=e.w.z*t,e.rest>0){let u=Math.round((e.r.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.r.x+=(u-e.r.x)*Math.min(1,t*6*e.rest),e.r.z*=1-t*3}}},go=new ze,$m=new kt,xo=new Be,fa=new Be,da=new Be,ti=new Be,Rf=new Be;function Jm(i,t,e,n){fa.subVectors(t,e).normalize(),da.copy(n).negate(),da.addScaledVector(fa,-da.dot(fa)).normalize(),xo.crossVectors(fa,da),$m.makeBasis(xo,fa,da),i.quaternion.setFromRotationMatrix($m),i.position.copy(t)}function dr(i,t,e,n,s,r,a){ti.subVectors(n,e);let o=ti.length(),l=n.clone();o>(s+r)*.999&&(o=(s+r)*.999,l.copy(e).addScaledVector(ti.normalize(),o)),ti.subVectors(l,e).normalize();let c=gt((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-c*c);Rf.copy(a).addScaledVector(ti,-a.dot(ti)).normalize();let u=e.clone().addScaledVector(ti,s*c).addScaledVector(Rf,s*h),f=Rf.clone();Jm(i,e,u,f),Jm(t,u,l,f)}var jm=new ze,v1=new hn,Qm=(i,t)=>new Be(i.x*t,i.y,i.z),Cf=new WeakMap;function M1(i){if(Cf.has(i.geometry))return Cf.get(i.geometry);let t=i.geometry,e=t.attributes.position.count,n=new fe,s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new Be,l=[0,1,2].map(c=>t.attributes["_w"+c]);for(let c=0;c<e;c++){o.fromBufferAttribute(t.attributes.position,c).applyMatrix4(i.matrixWorld).toArray(s,c*3);let h=[];l.forEach((f,d)=>h.push([f.getX(c),d*3],[f.getY(c),d*3+1],[f.getZ(c),d*3+2])),h.sort((f,d)=>d[0]-f[0]);let u=h[0][0]+h[1][0]+h[2][0]+h[3][0]||1;for(let f=0;f<4;f++)r[c*4+f]=h[f][1],a[c*4+f]=h[f][0]/u}n.setAttribute("position",new jt(s,3));for(let c of["normal","uv","color"])t.attributes[c]&&n.setAttribute(c,t.attributes[c]);return n.setAttribute("skinIndex",new jt(r,4)),n.setAttribute("skinWeight",new jt(a,4)),n.setIndex(t.index),Cf.set(i.geometry,n),n}var zc=class{constructor(t,e,n=r=>r,s={}){this.S=s,this.r0=s.r||.305,this.root=new He,this.root.rotation.order="YXZ",this.tilt=new He,this.root.add(this.tilt);let r=this.m=t;this.tilt.add(r);let a=r.getObjectByName("bike").scale.x;this.s=a,r.position.set(0,-this.r0*a,s.base?-s.s*1.485/2:-.72*a),r.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.material.map&&(g.material.map.anisotropy=8),g.material.normalMap&&(g.material.normalMap.anisotropy=4),g.material.name==="drl"&&(g.material.emissiveIntensity=2.2))});for(let g of["chassis","swing","steer","fork","wheelF","wheelR"])this[g]=r.getObjectByName(g);this.b=r.getObjectByName("bike"),this.frontRadius=this.wheelF.userData.radius||s.rf||s.r||.3,this.rearRadius=this.wheelR.userData.radius||this.r0,this.armLength=Math.abs(this.wheelR.position.z)||.55,this.q0=this.steer.quaternion.clone(),this.sw0=this.swing.quaternion.clone(),this.fy=this.fork.position.y,this.b.updateMatrixWorld(!0),this.by=this.b.position.y,this.ch0=this.chassis.position.y,this.st0=this.steer.position.y,this.sy0=this.swing.position.y,this.grip=[1,-1].map(g=>this.steer.worldToLocal(this.b.localToWorld(s.grip?new Be(g*s.grip[0],s.grip[1],s.grip[2]):new Be(g*.338,1.128,-.291)))),this.wf=0,this.wr=0,this.r=new He,this.b.add(this.r),this.part={};let o=this.part,l=e.getObjectByName("rig"),c=JSON.parse(l.userData.bind),h=e.getObjectByName("suit");this.wrist=new Be(...JSON.parse(l.userData.wrist));let u=g=>g.traverse(y=>{y.isMesh&&(y.castShadow=y.receiveShadow=!0,y.material=n(y.material))}),f=(g,y,E,b)=>{let R=e.getObjectByName(g).clone(!0);return u(R),(E||this.r).add(R),R.position.set(0,0,0),b&&(R.scale.x*=-1),y&&(o[y]=R),R},d=Object.keys(c),p=[],x=[];this.bq={};for(let g of d){let y=new Ti,E=new kt().fromArray(c[g]);this.r.add(y),o[g]=y,p.push(y),x.push(E.clone().invert()),this.bq[g]=new ze().setFromRotationMatrix(E).invert()}h.updateWorldMatrix(!0,!0);let m=new Ki(p,x);h.traverse(g=>{if(!g.isMesh)return;let y=M1(g),E=new Yi(y,n(g.material));E.frustumCulled=!1,E.castShadow=E.receiveShadow=!0,this.r.add(E),E.bind(m,new kt),(this.suit||=[]).push(E)}),f("head","head");for(let g of[0,1])f("hand","hand"+g,null,g),f("foot","foot"+g,null,g),f("shaft",null,o["sh"+g],g);this.rot0=new ze().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert(),this.hip=new Be(0,.995,.13),this.pitchT=-.42,this.twist=0,this.foot=[0,0],this.p={}}update(t,e,n,s){let r=this,a=Math.min(1,t*9),o=e.fwd(),l=r.r0,c=r.S,h=c.sit||[0,0,0];e.crash?(r.root.position.set(e.x,e.y+l,e.z),e.comp=0):(r.root.position.set(e.hx,e.hy-.305+l,e.hz),e.comp=Es-(e.cr+e.cf)/2),r.ww=e.crash?0:gt((r.ww||0)+(e.wh?t*8:-t*4),0,1);let u=r.ww*Math.atan2(Math.sin(e.P-e.Ps),Math.cos(e.P-e.Ps));r.root.rotation.set(e.P-u,e.yaw,0);let f=e.lean;r.tilt.quaternion.setFromAxisAngle(da.set(0,0,1),-f).multiply(go.setFromAxisAngle(xo.set(1,0,0),u)),r.tilt.position.set(Math.sin(f)*-l*0+(e.air?0:-l*Math.sin(-f)*0),0,0),e.air||(r.tilt.position.y=-l+l*Math.cos(f)+(e.crash?Math.abs(Math.sin(f))*.12:0),r.tilt.position.x=l*Math.sin(f));let d=e.crash?0:e.cr-Es,p=e.crash?0:e.cf-Es;r.swing.quaternion.copy(r.sw0).premultiply(go.setFromAxisAngle(xo.set(1,0,0),-d/r.armLength)),r.fork.position.y=r.fy+gt(p,-.1,.14),r.wr=(r.wr-e.spin*t*.305/r.rearRadius)%(2*Math.PI),r.wf=(r.wf-e.spinF*t*.3/r.frontRadius)%(2*Math.PI),r.wheelR.rotation.set(r.wr,0,0),r.wheelF.rotation.set(r.wf,0,0);let x=e.crash?.5:gt(-e.beta*.85,-.6,.6)*(e.air?0:1)-e.st*gt(1-e.speed/12,.05,1)*.5+(e.air?e.lean*.5:0)+(e.wh?e.st*.5*gt(1-e.speed/12,.05,1)-e.lean*.22:0);if(r.sa=Ht(r.sa||0,x,a),r.steer.quaternion.copy(r.q0).multiply(go.setFromAxisAngle(fa.set(0,1,0),r.sa)),e.crash&&e.bail)return this.ragdoll(t,e);r.r.parent!==r.b&&(r.b.add(r.r),r.r.position.set(0,0,0),r.r.rotation.set(0,0,0));let m=gt((e.P-e.Ps)*2.2,0,1),g=e.air?1:0,y=e.surf!=="asphalt"&&e.speed>5?1:0,E=Math.max(g,y*.8,e.stop*2>1?1:e.stop*2),b=gt(Math.abs(e.beta)*2.2-.25,0,1)*(1-g),R=gt(Math.abs(e.lean)*1.8-.75,0,1)*(1-g)*(1-m),C=n.body,_=.995+E*.16-m*.02,M=.13+m*.07+E*.1+Math.max(0,-C)*-.1+Math.max(0,C)*(.04+g*.08)+e.stop*.25,D=(e.lean*.13+m*(e.st*.07+e.lean*.1))*(1-g),A=-.4-E*.38+m*.13+Math.max(0,C)*.08-Math.max(0,-C)*.25+e.stop*.35,P=e.wh?ee(1,1.45,e.P-e.Ps):0;P&&(_=Ht(_,1.13,P),M=Ht(M,.05,P),A=Ht(A,-.78,P));let F=e.pose,q=e.poseK;F>0&&(q==="super"&&(_=Ht(_,1.42,F),M=Ht(M,.62,F),A=Ht(A,-1.38,F)),q==="nohand"&&(A=Ht(A,.22,F),_=Ht(_,1.04,F),M=Ht(M,.16,F)),q==="nacnac"&&(_=Ht(_,1.2,F),D=Ht(D,-.16,F)),q==="heel"&&(_=Ht(_,1.22,F))),_+=h[0],M+=h[1],A+=h[2],s&&(D-=.075,_-=.022,_+=Math.sin(performance.now()/900)*.004),r.hip.x+=(D-r.hip.x)*a,r.hip.y+=(_-e.comp*.5-r.hip.y)*a,r.hip.z+=(M-r.hip.z)*a,r.pitchT+=(A-r.pitchT)*a,r.twist+=(gt(r.sa*.5+e.st*-.1,-.4,.4)-r.twist)*a;let L=r.part,$=new ze().setFromEuler(new hn(r.pitchT,r.twist,(e.lean*(.28-.16*m)-(r.sl=Ht(r.sl||0,e.st*m,a*.6))*.13)*(1-g),"YXZ"));L.torso.position.copy(r.hip),L.torso.quaternion.copy($);let it=(V,Z,ut)=>new Be(V,Z,ut).applyQuaternion($).add(r.hip);L.head.position.copy(it(0,.6,-.02)),L.head.quaternion.setFromEuler(new hn(gt(-r.pitchT*0-(e.P-e.Ps)*.55-.05-P*.25,-.75-P*.4,.3)+(F>0&&q==="super"?.3*F:0),r.twist+gt(-e.st*.3+e.beta*-.5,-.6,.6),e.lean*.55*(1-g),"YXZ")),r.b.updateWorldMatrix(!1,!0);let K=r.b.matrixWorld.clone().invert(),ft=K.multiply(r.steer.matrixWorld);for(let V of[0,1]){let Z=V?-1:1,ut=r.grip[V].clone().applyMatrix4(ft),Et=new ze().setFromRotationMatrix(ft).multiply(r.rot0),Tt=Qm(r.wrist,Z),lt=F>0&&q==="nohand"?ee(0,1,F):0;ut.add(Tt.clone().applyQuaternion(Et)),lt&&ut.lerp(it(Z*.66,.7,.05),lt),dr(L["ua"+V],L["fa"+V],it(Z*.188,.467,-.025),ut,Ym,wf,ti.set(Z*.9,.3+e.lean*-Z*.3,.35).clone()),r.setHand(V,Et,lt,Z);let xt=e.slideV>0&&(b>.05||R>.05)&&Math.sign(e.lean||-e.beta)===Z?Math.max(b,R):0;r.foot[V]+=((xt>.2?1:0)-r.foot[V])*Math.min(1,t*7);let At=c.ft?new Be(Z*c.ft[0],c.ft[1],c.ft[2]):new Be(Z*.172,.468,.15),Lt=r.foot[V];At.lerp(ti.set(Z*.5,.4+0,-.42),Lt);let bt=new Be(Z*(.24+Lt*.5+Math.max(0,r.sl*Z)*.75),.35,-1);s&&V&&(At.set(-.235,.104,.075),bt.set(-.35,.2,-1));let qt=Lt*.6;if(F>0){let we=ee(0,1,F);q!=="nohand"&&!(q==="nacnac"&&V)&&(qt=we),q==="super"&&(At.lerp(ti.set(Z*.13,1.35,1.42),we),bt.set(Z*.2,-1,0)),q==="nacnac"&&!V&&At.lerp(ti.set(-.62,1.02,.62),we),q==="heel"&&(At.lerp(ti.set(Z*.1,1.3,-.62),we),bt.set(Z*1,.3,0))}dr(L["th"+V],L["sh"+V],it(Z*.11,0,0),At,Km,Ef,bt),r.setFoot(V,Z,qt)}}setHand(t,e,n,s){let r=this.part,a=r["fa"+t],o=r["hand"+t],l=a.quaternion.clone().multiply(this.bq["fa"+t]);o.quaternion.copy(e).slerp(l,n),o.position.set(0,-wf,0).applyQuaternion(a.quaternion).add(a.position).sub(Qm(this.wrist,s).applyQuaternion(o.quaternion))}setFoot(t,e,n){let s=this.part,r=s["sh"+t],a=s["foot"+t];a.quaternion.setFromEuler(v1.set(-.14,-e*.1,0,"YXZ")),go.copy(r.quaternion).multiply(jm.setFromAxisAngle(xo.set(1,0,0),-.42)),a.quaternion.slerp(go,n),a.position.set(0,-Ef,0).applyQuaternion(r.quaternion).add(r.position)}ragdoll(t,e){let n=this,s=e.bail,r=n.part,a=n.root.parent;n.r.parent!==a&&a.add(n.r),n.r.position.copy(s.p),n.r.rotation.copy(s.r);let o=(1-s.rest)*1,l=e.crash*9;r.torso.position.set(0,0,0),r.torso.rotation.set(0,0,0),r.head.position.set(0,.6,-.02),r.head.rotation.set(Math.sin(l)*.25*o,0,0);for(let c of[0,1]){let h=c?-1:1;dr(r["ua"+c],r["fa"+c],new Be(h*.188,.467,-.025),new Be(h*(.5+.1*Math.sin(l+c)),.55+Math.sin(l*1.1+c*2)*.35*o,-.22*o),Ym,wf,new Be(h,-.5,.4)),n.setHand(c,jm.identity(),1,h),dr(r["th"+c],r["sh"+c],new Be(h*.11,0,0),new Be(h*.26,-.78+.2*o,(Math.sin(l+c*3)*.4-.1)*o),Km,Ef,new Be(h*.2,0,-1)),n.setFoot(c,h,1)}}};var t0={foehn:6436944,gams:4560899,gelse:3409752,hornisse:4573179,krampus:4437234,lawine:4562265,props:321692,rider:2116832,trees:62348,rr555:1557817,rr50:1400840,radical:1472568,voca:1572982,rr125:1444098,rr125fmf:1659950,puch:1351935,puchti:1464106,yz429:1525819,yzfmf:1876671,ruby:1938304,midnight:1917449,factory:1927336,classic:1881236};var b1={gelse:1,gams:.6,hornisse:.75,krampus:1,lawine:1,foehn:1.25},S1=[["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Edelstahl",350,"Zwei Kammern, dumpfer Schlag"],A:["DONNER Titan",450,"Leichter und bissiger"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",500,"Tief und richtig laut"],A:["DONNER Titan",600,"Hell, scharf, am meisten Leistung"]}],["luft","Luftfilter",{S:["Serie",0],A:["Offener Sportfilter",180,"Mehr Luft, man h\xF6rt ihn ansaugen"]}],["map","Motorabstimmung",{S:["Serie",0],A:["Rennabstimmung",380,"Mehr Druck und viel mehr Geknalle"]}],["kit","Zylinder",{S:["Serie",0],A:["Rennzylinder mit Kolben",1400,"Der gro\xDFe Brocken"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",160,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",160,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",260,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",260,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],w1=[["kit","Zylinder",{S:["50 ccm Serie",0],A:["70 ccm Sportzylinder",320,"Dreht viel h\xF6her, geht endlich bergauf"],B:["100 ccm Rennmotor",900,"Wassergek\xFChlt, mit K\xFChler hinterm Beinschild"]}],["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Fetter Sportkr\xFCmmer",120,"Richtig dicke Birne, viel Druck"],A:["DONNER Titan Reso",170,"Dreht am h\xF6chsten, schreit am meisten"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",90,"Tiefer und laut"],A:["DONNER Titan",120,"Hell und scharf"]}],["luft","Vergaser",{S:["Serie",0],A:["Rennvergaser, offener Filter",80,"Man h\xF6rt ihn richtig ansaugen"]}],["map","Z\xFCndung",{S:["Serie",0],A:["Rennz\xFCndung",90,"Mehr Drehzahl und mehr Geknalle"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",40,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",40,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",70,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",70,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],e0={A:{asphalt:1.09,grass:.86,dirt:.88,gravel:.92},C:{asphalt:.88,grass:1.6,dirt:1.3,gravel:1.34}},Pf=i=>{let t=gn(i)==="gelse"?w1:S1;return mi[i]?t.filter(([e])=>e!=="esd"&&e!=="hdr"):t},E1={hdrA:.4,hdrB:.34,esdA:.1,esdB:.08,luftA:.12,mapA:.12},T1={S:2.2,A:5.2,B:9.6},A1={gelse:2.2,gams:15,hornisse:36,krampus:54,lawine:60,foehn:65},R1={hdrA:.035,hdrB:.028,esdA:.045,esdB:.038,luftA:.02,mapA:.045,kitA:.11},Lf=(i,t,e)=>Math.round(Pf(i).find(n=>n[0]===t)[2][e][1]*b1[gn(i)]/10)*10,pr=(i,t,e)=>Object.assign({hdr:"S",esd:"S",luft:"S",map:"S",kit:"S",ritz:"S",reif:"S"},i.fit?.[t],e),kc=(i,t,e,n)=>n==="S"||!!i.own?.[t]?.includes(e+n),s0=i=>1+Object.keys(i).reduce((t,e)=>t+(R1[e+i[e]]||0),0),_o=(i,t)=>gn(i)==="gelse"?Math.round(T1[t.kit]*(ei[i].boost||1)*(1+Object.keys(t).reduce((e,n)=>e+(E1[n+t[n]]||0),0))*10)/10:Math.round((ei[i].psBase||A1[gn(i)]*(ei[i].boost||1))*s0(t)*10)/10;function Nf(i,t){if(gn(i)==="gelse"){let o=ei[i],l=_o(i,t),c=l*5.1,h=o.c*(t.ritz==="L"?.88:1),u=t.ritz==="K"?.9:1,f=(c*.87/h)**(1/3)*1.05*u,d={S:50,A:70,B:100}[t.kit];return{...o,id:i,cc:d,name:o.base?o.name:o.name+" "+d,typ:`Zweitakt, ${d} ccm`,a:Math.min(2.6+(l-2.2)*.5,8.8)*(t.ritz==="K"?1.1:t.ritz==="L"?.94:1),p:c,c:h,g:[f*.52,f],mu:e0[t.reif],knob:t.reif==="C",ps:l}}let e=ei[i],n=s0(t),s=(t.ritz==="K"?.91:t.ritz==="L"?1.08:1)*(1+(n-1)*.28),r=t.ritz==="K"?1.07:t.ritz==="L"?.94:1,a=e.pb&&[...e.pb];return a&&(t.hdr==="B"&&(a[1]-=.05,a[2]-=.05),t.hdr==="A"&&(a[3]+=.05),t.map==="A"&&(a[4]+=.03)),{...e,id:i,pb:a,a:e.a*(1+(n-1)*.65)*r,p:e.p*n,g:e.g.map(o=>o*s),c:e.c*(t.ritz==="L"?.86:1),mu:e0[t.reif],knob:t.reif==="C",flame:i==="foehn"&&t.esd!=="S",ps:_o(i,t)}}function r0(i,t){let e=t.esd,n=t.hdr;return gn(i)==="gelse"?{vol:(e==="S"?.62:e==="A"?1:1.08)*(n==="S"?.85:1.05)*{S:.8,A:1,B:1.15}[t.kit],lp:e==="S"?3400:2e4,bas:e==="B"?5:1,mid:n==="B"?[340,4]:n==="A"?[620,3]:[460,0],pk:e==="A"?[2900,3]:e==="B"?[1100,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:(t.kit==="S"?0:n==="S"?.2:.55)+(t.map==="A"&&n!=="S"?.3:0),deep:1}:{vol:(e==="S"?i==="foehn"?.46:.6:e==="A"?1:1.1)*(n==="S"?1:1.05),lp:e==="S"?2900:2e4,bas:e==="B"?5:e==="S"?1.5:0,mid:n==="A"?[460,3]:n==="B"?[270,4]:[460,0],pk:e==="A"?[2700,3]:e==="B"?[950,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:Math.min(1.35,(e==="S"?.1:e==="A"?.72:.85)+(n==="S"?0:.06)+(t.map==="A"?e==="S"?.25:.42:0)),deep:e==="B"?.87:e==="S"?.95:1.03}}var a0=i=>i<8?0:Math.round(Math.min(i,100)/6+Math.max(0,Math.min(i,400)-100)/4+Math.max(0,i-400)/6),ni={gelse:{main:"#79b7a2",acc:"#f6f1e4",dark:"#1c1d20",frame:"#2a2c30",rim:"#c4c8cc",hub:"#8e9297",fork:"#b9bdc2",anod:"#b9bdc2",spring:"#d8dadc",cover:"#8c8f92",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#8e9297",suit:"#3f7d6b"},gams:{main:"#c8101a",acc:"#c8101a",dark:"#141518",light:"#f3f2ee",num:"#f1f1ee",frame:"#b9bcc0",rim:"#15161a",hub:"#2a2b2f",fork:"#1c1d20",anod:"#1b1c1f",spring:"#c8101a",cover:"#3a3c40",seat:"#1b1c1f",kette:"#777a7e",ritzel:"#2a2b2f",suit:"#c8101a"},krampus:{main:"#121316",acc:"#00b8a6",dark:"#1d1f23",light:"#e9ecea",frame:"#00a594",rim:"#0b0c0e",hub:"#00a594",fork:"#b27c22",anod:"#00a594",spring:"#e8eceb",cover:"#4a4c50",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#00b8a6",suit:"#00a896"},hornisse:{main:"#f2b705",acc:"#0b5d6b",dark:"#141518",light:"#f6f4ec",num:"#f1f1ee",frame:"#0b5d6b",rim:"#17181b",hub:"#0b5d6b",fork:"#b9bdc2",anod:"#2a2c30",spring:"#f2b705",cover:"#55585c",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#0b5d6b",suit:"#e0a800"},lawine:{main:"#eeeff0",acc:"#1440b8",dark:"#15171c",num:"#f4f4f2",frame:"#9ea2a8",rim:"#1440b8",hub:"#1a1b1f",fork:"#b27c22",anod:"#1440b8",spring:"#f0c000",cover:"#4d463d",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#1440b8",suit:"#1440b8"},foehn:{main:"#8f9499",acc:"#6a22e0",dark:"#141518",light:"#f2f2ef",num:"#f2f2ef",frame:"#6a22e0",rim:"#6a22e0",hub:"#1b1c20",fork:"#b9bdc2",anod:"#24272b",spring:"#f2f2ef",cover:"#2c2d31",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#6a22e0",suit:"#6a22e0"}};for(let i of Object.keys(mi))ni[i]=Xm(i);var Df=[["main","Plastik"],["acc","Dekor"],["dark","Dunkles"],["light","Schrift"],["num","Nummer"],["frame","Rahmen"],["rim","Felgen"],["hub","Naben"],["fork","Gabel"],["anod","Fr\xE4steile"],["spring","Feder"],["cover","Motor"],["ritzel","Kettenrad"],["kette","Kette"],["seat","Sitzbank"],["suit","Fahrer"]],o0=[["Wei\xDF","#f2f2ef"],["Silber","#b9bdc2"],["Grau","#5f646a"],["Schwarz","#141518"],["Rot","#d0111c"],["Orange","#ff6a00"],["Gelb","#ffc800"],["Gold","#b98a2e"],["Giftgr\xFCn","#5ed11a"],["Dunkelgr\xFCn","#14532d"],["Mint","#79b7a2"],["T\xFCrkis","#00a896"],["Hellblau","#3aa7f0"],["Blau","#1440b8"],["Lila","#6a22e0"],["Pink","#ff2d95"]],l0=60,c0={glanz:"Glanz",matt:"Matt",metallic:"Metallic"},yo=(i,t,e)=>({...ni[t],fin:"glanz",...i.paint?.[t],...e}),n0=i=>new Pt(i),Bc={main:"main",accp:"acc",dark:"dark",frame:"frame",rim:"rim",hub:"hub",fork:"fork",anod:"anod",spring:"spring",cover:"cover",sprocket:"ritzel",chain:"kette"};function C1(i,t){let e=ni[t],n=i.name,s=o=>[e[o],o],r;for(n==="pad"?r=[[t==="krampus"?"#17181b":e.acc,t==="krampus"?"dark":"acc"],["#ffffff",null]]:n==="seat"?r=[["#1b1c1f","seat"],["#111214","seat2"],[t==="lawine"?"#e9ebee":e.acc,t==="lawine"?null:"acc"]]:(r=[s("main"),s("dark")],e.acc!==e.main&&r.push(s("acc")),e.light?r.push(s("light"),["#ffffff","light"]):r.push(["#ffffff",null]),n.startsWith("side")&&e.num&&(r=r.filter(o=>o[1]!=="light"),r.push(s("num"))));r.length<5;)r.push(r[0]);let a={pO:{value:r.map(o=>n0(o[0]))},pN:{value:r.map(o=>n0(o[0]))}};i.userData.pal={L:r,u:a},i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pO[5];uniform vec3 pN[5];`).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}`)},i.customProgramCacheKey=()=>"pal",i.needsUpdate=!0}function h0(i,t,e,n){if(mi[t])return qm(i,ni[t],e,n);i.mats||=(()=>{let s=new Set;i.m.traverse(a=>{a.isMesh&&s.add(a.material)});let r=[...s].filter(a=>Bc[a.name]||/^(shroud|side|mask|pad|seat)/.test(a.name));for(let a of r)a.userData.o={r:a.roughness,m:a.metalness,c:a.clearcoat||0},Bc[a.name]||C1(a,t);return r})();for(let s of i.mats){let r=Bc[s.name];if(r)s.color.set(e[r]);else{let{L:a,u:o}=s.userData.pal;a.forEach((l,c)=>{let h=o.pN.value[c];l[1]?l[1]==="seat2"?h.set(e.seat).multiplyScalar(.55):h.set(e[l[1]]):h.set(l[0])})}if(/^(main|accp|shroud|side|mask)/.test(s.name)){let a=s.userData.o,o=e.fin;s.roughness=o==="matt"?.95:o==="metallic"?.42:a.r,s.metalness=o==="matt"?0:o==="metallic"?.72:a.m,s.clearcoat!==void 0&&(s.clearcoat=!n||o==="matt"?0:o==="metallic"?1:a.c)}}}function u0(i,t){for(let[e,n]of[["h",t.hdr],["e",t.esd],["z",t.kit]])for(let s of"SAB"){let r=i.m.getObjectByName(e+s);r&&(r.visible=s===n)}if(t.reif==="C"&&!i.knob&&(i.knob=[i0(i.wheelF,!0,i.S),i0(i.wheelR,!1,i.S)]),i.knob)for(let e of i.knob)e.visible=t.reif==="C"}function i0(i,t,e){let n=i.userData.radius||e.r||(t?.3:.305),s=e.auto?.052:e.base?t?.055:.069:e.pro?t?.066:.088:t?.06:.08,r=34,a=Math.PI*2/r,o=[],l=new Ze(1,1,1),c=new Ae;c.rotation.order="XYZ";for(let d=0;d<r;d++){let p=d*a,x=d&1;for(let[m,g,y,E,b]of x?[[-.17,8e-4,.03,.3,.62],[.17,8e-4,.03,.3,.62],[-.8,.0225,.62,.26,.6],[.8,.0225,.62,.26,.6]]:[[0,0,0,.34,.62],[-.52,.0088,.3,.3,.66],[.52,.0088,.3,.3,.66]])o.push([p,m*s,n-g,Math.sign(m)*y,E*s,b*a*n])}let h=new Nn(l,new me({color:"#1a1b1d",roughness:.92}),o.length),u=new kt,f=new kt;return o.forEach(([d,p,x,m,g,y],E)=>{u.makeRotationX(d),c.position.set(p,x-.001,0),c.rotation.set(0,0,-m),c.scale.set(g,.022,y),c.updateMatrix(),h.setMatrixAt(E,f.multiplyMatrices(u,c.matrix))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h),h}var f0=i=>Bc[i]||(/^(shroud|side|mask)/.test(i)?"main":i==="seat"?"seat":i==="pad"?"acc":null);var ii=(i,t,e)=>new O(i,t,e),d0=["leg","torso","head","ua0","fa0","ua1","fa1","prop","th0","sh0","th1","sh1"],I1={laut:["Ruhe do, es Rotzbuam!","Geh ham mit dera Krachn!","I hob Mittagsruh!","Bist deppert, so laut!","Mei H\xF6rger\xE4t pfeift scho!","Do foit ma jo der Kaffee oba!","I ruaf de Polizei!","Dreh des Glumpat o!"],schnell:["Do is a Drei\xDFger!","Langsaumer, du W\xFCda!","Is des a Rennbahn, oda wos?","I hob dei Nummer aufgschriem!","Do sp\xFCn Kinder!","Zu meiner Zeit h\xE4tt's des ned gebn!","Den F\xFChrerschein gh\xF6rt da gnumma!"],knall:["Jessas Maria, wer schia\xDFt do?","Is scho Silvester?","Mei Herz! Mei Herz!","Des Trumm is hi, hearst!"],wheelie:["A Radl is vorn a no dran!","Mit zwoa Radl foahrt ma!","Der bricht si no's Gnack!"],sturz:["Des host davon!","I hob's da jo gsogt!","Recht gschiachts da!"],hallo:["Gria\xDF di!","Servas, Bua!","Schens Wetta heit, g\xF6?","Brav foahrst!","Moizeit!","Schene Maschin!","So is recht, schee langsam."],ruhig:["Na oiso, geht jo.","So, jetzt is wieda a Ruah.","De Jugend vo heit..."]},Ff;async function x0(){let i=atob((await(await fetch("models/leute.json")).json()).base64),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);Ff=JSON.parse(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}var Uf=new me({vertexColors:!0,roughness:.82,side:Le}),Hc=(i,t,e)=>{let n=i.clone().sub(t).normalize(),s=e.clone().negate();return s.addScaledVector(n,-s.dot(n)).normalize(),new kt().makeBasis(n.clone().cross(s),n,s).setPosition(i)};function _0(i){if(i.geo)return i;let t=(c,h)=>{let u=atob(c),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return new h(f.buffer)},e=i.geo=new fe,n=(c,h)=>Float32Array.from(c,u=>u*h),s=t(i.col,Uint8Array),r=Float32Array.from(s,c=>(c/255)**2);e.setAttribute("position",new jt(n(t(i.pos,Int16Array),2.2/32767),3)),e.setAttribute("normal",new jt(n(t(i.nor,Int8Array),1/127),3)),e.setAttribute("color",new jt(r,3)),e.setIndex(new jt(t(i.idx,Uint16Array),1)),e.setAttribute("skinIndex",new jt(t(i.si,Uint8Array),4));let a=t(i.sw,Uint8Array),o=new Float32Array(a.length);for(let c=0;c<a.length;c+=4){let h=a[c]+a[c+1]+a[c+2]+a[c+3];for(let u=0;u<4;u++)o[c+u]=a[c+u]/h}e.setAttribute("skinWeight",new jt(o,4)),e.morphTargetsRelative=!0,e.morphAttributes.position=[new jt(n(t(i.dp,Int16Array),.08/32767),3)],e.morphAttributes.normal=[new jt(n(t(i.dn,Int8Array),1/63),3)],e.morphAttributes.color=[new jt(n(t(i.dc,Int8Array),1/127),3)],e.boundingSphere=new bn(ii(0,1,0),1.5);let l={};for(let c in i.j)l[c]=Array.isArray(i.j[c][0])?i.j[c].map(h=>ii(...h)):ii(...i.j[c]);return i.J=l,i.arm=["ru","lu"].map(c=>{let[h,u,f]=l[c],d=f.clone().sub(h).normalize(),p=u.clone().sub(h);return p.addScaledVector(d,-p.dot(d)).normalize(),{s:h,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[Hc(h,u,p),Hc(u,f,p)]}}),i.leg=["rl","ll"].map(c=>{let[h,u,f]=l[c],d=ii(0,0,-1);return{s:h,f,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[Hc(h,u,d),Hc(u,f,d)]}}),i.gl=l.grip.clone().applyMatrix4(i.arm[0].m[1].clone().invert()),i}var pa=new hn,P1=new kt,_i=new O,p0=new ze,m0=new O,Of=class{constructor(t,e,n,s,r){this.d=_0(t),this.zone=e,this.ph=s()*9,this.k=.97+s()*.06,this.look=[0,0],this.root=new He,this.root.scale.setScalar(this.k),this.root.visible=!1,Object.assign(this,{x:0,y:-99,z:0,yaw:0,g:0,up:0,wave:0,cool:0,wt:0,dd:999,wk:0,st:0,in:0,state:"weg",wait:0,at:"",hold:""}),this.b=d0.map(()=>new Ti);let a=d0.map((l,c)=>c===7?new kt().makeTranslation(t.J.grip).invert():c>7?t.leg[c>9?1:0].m[c%2].clone().invert():c>2?t.arm[c>4?1:0].m[(c-3)%2].clone().invert():new kt),o=this.me=new Yi(t.geo,Uf);o.castShadow=o.receiveShadow=!0,this.b.forEach(l=>this.root.add(l)),this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new Ki(this.b,a),new kt),o.boundingSphere=t.geo.boundingSphere,r&&(this.roll=new Qt(r,Uf),this.roll.castShadow=!0,this.root.add(this.roll)),n.add(this.root),this.c={x:0,z:0,r:.34,h:-99,kind:"rentner"}}get head(){return _i.copy(this.d.J.eye).add(m0.set(0,.28,0)).multiplyScalar(this.k).applyAxisAngle(m0.set(0,1,0),this.yaw).add(this.root.position)}pose(t,e,n,s){let r=this.d,a=r.J,o=this.b,l=e+this.ph,c=this.g,h=this.up,u=this.at!=="weg",f=this.wk,d=n.x-this.x,p=n.z-this.z,x=Math.cos(this.yaw),m=Math.sin(this.yaw),g=d*x-p*m,y=d*m+p*x,E=s<34?1:0,b=gt(Math.atan2(-g,-y),-1.5,1.5)*E*(Math.abs(Math.atan2(-g,-y))<2.3?1:0),R=E*gt(Math.atan2(n.y+1.2-this.y-1.5,Math.max(s,2)),-.7,.4);this.look[0]+=(b-this.look[0])*Math.min(1,t*5),this.look[1]+=(R-this.look[1])*Math.min(1,t*4);let C=(u?.3:.14)+h*.1+Math.sin(l*1.3)*.01,_=this.look[0]*(u?.25:.42)+h*Math.sin(l*9)*.05,M=o[1];M.quaternion.setFromEuler(pa.set(-C,_,Math.sin(l*.7)*.012,"YXZ")),M.position.copy(a.spine).sub(_i.copy(a.spine).applyQuaternion(M.quaternion)),M.position.y+=Math.sin(l*1.5)*.003+(h>.5?Math.abs(Math.sin(l*9))*.006:0);let D=(L,$=new O)=>$.copy(L).applyQuaternion(M.quaternion).add(M.position),A=o[2];A.quaternion.setFromEuler(pa.set(this.look[1]*.8+(u?.02:0)-h*.04+Math.sin(l*.9)*.02,_+(this.look[0]-_)*.85+h*Math.sin(l*7.3)*.1+(c>.3&&h<.4?Math.sin(l*4)*.12:0),Math.sin(l*1.1)*.03,"YXZ")),A.position.copy(D(a.neck)).sub(_i.copy(a.neck).applyQuaternion(A.quaternion));for(let L of[0,1]){let $=L?-1:1,it=r.arm[L],K=D(it.s),ft=this.hold==="rail"?_i.set($*.27,this.rail,this.at==="fenster"?-.2:-.36):this.hold==="stick"&&!L?_i.set(.27,.98,-.22-Math.sin(this.st*6.283)*.1*f):this.hold==="roll"?_i.set($*.245,.955,-.285):_i.set($*(Math.abs(it.s.x)+.1),.83+(L?0:.02),-.05+Math.sin(this.st*6.283)*$*.13*f),V=ii(0,0,0).copy(ft);if(L)!u&&this.hold!=="roll"&&V.lerp(ii(-.27,.98,-.04),h);else{let Z=ii(.26+Math.sin(l*11)*.05,1.66+Math.sin(l*11+.6)*.085,-.3+Math.cos(l*11)*.07);V.lerp(Z,ee(0,1,h));let ut=ii(.36+Math.sin(l*7)*.09,1.6,-.22);V.lerp(ut,ee(0,1,this.wave)*(1-h))}dr(o[3+L*2],o[4+L*2],K,V,it.l1,it.l2,ii($*(L&&!u?1.4:.8),-.5-(1-h)*.4,.75))}for(let L of[0,1]){let $=r.leg[L],it=o[8+L*2],K=o[9+L*2];if(this.at==="fenster"){for(let Tt of[it,K])Tt.scale.setScalar(.001),Tt.position.set(0,1,.45);continue}it.scale.setScalar(1),K.scale.setScalar(1);let ft=(this.st+L*.5)%1,V=this.hold==="roll"?.13:.18,Z=ft<.6,ut=Z?-V+2*V*ft/.6:V-2*V*ee(0,1,(ft-.6)/.4),Et=Z?0:Math.sin((ft-.6)/.4*Math.PI)*.055;dr(it,K,ii(0,-.012*f,0).add($.s),ii($.f.x*.72,$.f.y+Et*f,$.f.z+ut*f),$.l1,$.l2,ii(0,0,-1))}let P=o[0];this.at==="fenster"?(P.scale.setScalar(.001),P.position.set(0,1,.45)):(P.scale.setScalar(1),P.position.set(0,-.012*f,0)),this.roll&&(this.roll.visible=this.hold==="roll");let F=o[7],q=o[4];F.position.copy(r.gl).applyQuaternion(q.quaternion).add(q.position),F.quaternion.setFromEuler(pa.set(0,0,0)),this.d.name==="hut"?(p0.setFromEuler(pa.set(-2.2+Math.sin(l*11)*.35,0,-.25)),F.quaternion.slerp(p0,ee(0,1,Math.max(h,0)))):F.quaternion.setFromEuler(pa.set(Ht(2.7,-.35+Math.sin(l*11)*.4,ee(0,1,h)),0,-.2)),this.me.morphTargetInfluences[0]=gt(c*.42+h*(.38+.3*Math.sin(l*13)*Math.sin(l*5.1)),0,1)}};function y0(i){let t=[],e=[],n=[],s=[],r=new Pt;for(let[o,l,c,h,u,f=0,d=0]of i){o.applyMatrix4(P1.makeRotationFromEuler(pa.set(f,d,0,"YXZ")).setPosition(c,h,u)),r.set(l);let p=t.length/3,x=o.attributes.position;for(let m=0;m<x.count;m++)t.push(x.getX(m),x.getY(m),x.getZ(m)),e.push(o.attributes.normal.getX(m),o.attributes.normal.getY(m),o.attributes.normal.getZ(m)),n.push(r.r,r.g,r.b);for(let m of o.index.array)s.push(m+p)}let a=new fe;return a.setAttribute("position",new Yt(t,3)),a.setAttribute("normal",new Yt(e,3)),a.setAttribute("color",new Yt(n,3)),a.setIndex(s),a}var vo=(i,t,e)=>new Ze(i,t,e),Gc=(i,t)=>new Hn(i,i,t,8),L1=i=>{let t=[[vo(.98,i-.02,.012),"#17130f",0,0,-.083]];for(let n of[1,-1]){let s=n*1.25,r=n*(.5+Math.cos(1.25)*.23),a=-.09-Math.sin(1.25)*.23;for(let[o,l,c,h]of[[.05,i,-.205,0],[.05,i,.205,0],[.46,.05,0,i/2-.025],[.46,.05,0,-i/2+.025],[.4,.03,0,.1]])t.push([vo(o,l,.035),"#f1ede4",r+Math.cos(1.25)*c*n,h,a-Math.sin(1.25)*c,0,s])}let e=new Wa(.085,.72,6,12).rotateZ(Math.PI/2).scale(1,.62,1.25);return t.push([e,"#b9444a",0,-i/2+.045,-.15],[vo(1.12,.05,.24),"#e9e4d8",0,-i/2-.025,-.13]),y0(t)},N1=()=>{let i=[];for(let t of[1,-1]){let e=t*.25;i.push([Gc(.013,.84),"#8f1f2a",e,.5,-.4,.16],[Gc(.013,.62),"#8f1f2a",e,.4,-.62,-.38],[Gc(.019,.13),"#17181a",e,.925,-.36,Math.PI/2],[new $i(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.33],[new $i(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.74])}return i.push([vo(.44,.03,.24),"#22242a",0,.6,-.5],[vo(.4,.2,.2),"#6b5a48",0,.46,-.56],[Gc(.011,.5).rotateZ(Math.PI/2),"#8f1f2a",0,.78,-.44]),y0(i)},g0={houseA:[9,11,3,2.7],houseB:[10.5,13,3.1,2.8],houseC:[8,9.5,2.9,2.5],gasthaus:[13,19,3.5,3.2]},Vc=class{constructor(t,e,n){let s=this.R=ws(41),r=Object.fromEntries(Ff.map(d=>[d.name,d]));this.w=t,this.mute=0,this.t=0,Ff.forEach(_0),this.bub=[0,1].map(()=>{let d=document.createElement("div");return d.className="sag",document.body.appendChild(d),{e:d,t:0,p:null}});let a=d=>t.roads.find(p=>p.id===d),o=(d,p,x)=>{let m=1e9,g;for(let y of t.roads)y!==x&&y.id!=="kart"&&y.id!=="cross"&&y.s.forEach((E,b)=>{let R=Math.hypot(E.x-d,E.z-p)-y.w/2;R<m&&(m=R,g=[y.id,b/y.s.length])});return[m,g]},l=([d,p])=>d==="gasse"||d==="dorf"||d==="ring"||d==="tal"&&(p<.125||p>.885),c=this.spots=[],h=(d,p,x)=>({x:d.x+p*Math.cos(d.yaw)+x*Math.sin(d.yaw),z:d.z-p*Math.sin(d.yaw)+x*Math.cos(d.yaw)}),u=[[],[]];for(let d of t.houses){if(!g0[d.n])continue;let[p,x,m,g]=g0[d.n],y=o(d.x,d.z);if(y[0]>30)continue;let E=l(y[1])?"ort":"land";for(let b of[1,-1]){c.push({zone:E,at:"balkon",...h(d,b*p*.24,-(x/2+.88)),y:d.y+m+.19,yaw:d.yaw,rail:1.02});let R=d.y+m*.55-.625,C={zone:E,at:"fenster",...h(d,b*p*.3,-(x/2+.1)),y:R-.95,yaw:d.yaw,rail:1.07,w:[0,u[0].length]};c.push(C),u[0].push({...h(d,b*p*.3,-x/2),y:d.y+m*.55,yaw:d.yaw});let _=Math.max(2,x/3.2|0);for(let M=0;M<_;M++){let D=(M-(_-1)/2)*x/_,A=d.yaw-b*Math.PI/2,P=m+g*.5;c.push({zone:E,at:"fenster",...h(d,b*(p/2+.16),-D),y:d.y+P-1.475,yaw:A,rail:1.07,w:[1,u[1].length]}),u[1].push({...h(d,b*(p/2+.06),-D),y:d.y+P,yaw:A})}}}this.win=u.map((d,p)=>{let x=new Nn(L1(p?1.05:1.25),Uf,d.length),m=new Ae;d.forEach((y,E)=>{m.position.set(y.x,y.y,y.z),m.rotation.y=y.yaw,m.updateMatrix(),y.m=m.matrix.clone(),x.setMatrixAt(E,y.m)}),x.computeBoundingSphere();let g=new kt().makeScale(0,0,0);return d.forEach((y,E)=>x.setMatrixAt(E,g)),x.castShadow=x.receiveShadow=!0,e.add(x),{im:x,l:d,z:g}}),this.ways=[];for(let[d,p,x,m]of[["gasse",.05,.95,.95],["tal",0,.115,.95],["tal",.895,.995,.95],["tal",.2,.5,.8],["tal",.55,.85,.8],["pass",.04,.34,.75],["pass",.85,.97,.75],["seeweg",.1,.9,.8],["dorf",.05,.95,.95],["ring",.85,.99,.85],["ring",.01,.33,.85]]){let g=a(d),y=g.s.length;for(let E of[1,-1]){let b=[],R=()=>{b.length*g.step>14&&this.ways.push({p:b,step:g.step,zone:l([d,p])?"ort":"land"}),b=[]};for(let C=p*y|0;C<x*y;C++){let _=g.s[Math.min(C,y-1)],M=g.w/2+m,D=_.x-_.dz*M*E,A=_.z+_.dx*M*E,P=o(D,A,g)[0]>.5&&t.boxes.every(F=>Math.hypot(F.x-D,F.z-A)>Math.min(F.r,Math.max(F.hw,F.hd)+.4)+.2);t.near(D,A,F=>{Math.hypot(F.x-D,F.z-A)<F.r+.42&&(P=!1)}),P?b.push({x:D,z:A}):R()}R()}}let f=N1();this.all=[["hut","ort"],["dutt","ort",1],["tuch","ort"],["kappe","ort"],["leiberl","ort"],["hut","land"],["tuch","land"],["kappe","land"]].map(([d,p,x])=>new Of(r[d],p,e,s,x&&f)),this.all.forEach((d,p)=>d.wait=p%4*.5),t.movers=this.all.map(d=>d.c),this.far=[70,95,125][n],this.bang=0}openWin(t,e){if(!t?.w)return;let n=this.win[t.w[0]];n.im.setMatrixAt(t.w[1],e?n.l[t.w[1]].m:n.z),n.im.instanceMatrix.needsUpdate=!0}seen(t,e,n,s){return Math.hypot(t-s.position.x,n-s.position.z)>this.far?!1:(_i.set(t,e+1,n).project(s),_i.z<1&&Math.abs(_i.x)<1.15&&Math.abs(_i.y)<1.3)}place(t,e,n,s,r){let a=!r&&t.d.name!=="leiberl"&&Math.random()<(t.zone==="ort"?.5:.7),o=(u,f)=>this.all.every(d=>d===t||d.state==="weg"||Math.hypot(d.x-u,d.z-f)>14),l=u=>u>230?1e8:Math.abs(u-38)+Math.random()*(t.zone==="ort"?90:160),c=1e9,h=null;if(a){for(let u of this.ways)if(u.zone===t.zone)for(let f=0;f<4;f++){let d=Math.random()*(u.p.length-1)|0,p=u.p[d],x=Math.hypot(p.x-e.x,p.z-e.z);if(!o(p.x,p.z)||x<14||!s&&x<75&&this.seen(p.x,e.y,p.z,n))continue;let m=l(x);m<c&&(c=m,h={w:u,i:d})}}else for(let u of this.spots){if(u.zone!==t.zone||u===t.last||!o(u.x,u.z))continue;let f=l(Math.hypot(u.x-e.x,u.z-e.z))+(u.at==="balkon"?-8:0);f<c&&(c=f,h={s:u})}if(!h)return a?this.place(t,e,n,s,!0):!1;if(Object.assign(t,{g:0,up:0,mad:!1,wave:0,wt:0,hi:0,wk:0,st:0,stay:16+Math.random()*26}),t.ph=Math.random()*9,h.s){let u=h.s;Object.assign(t,{spot:u,way:null,at:u.at,hold:"rail",rail:u.rail,x:u.x,y:u.y,z:u.z,yaw:u.yaw,yaw0:u.yaw,state:"kommt",in:1}),t.c.h=-99,this.openWin(u,!0)}else{let u=h.w.p[h.i];Object.assign(t,{spot:null,way:h.w,u:h.i,dir:Math.random()<.5?1:-1,at:"weg",hold:t.roll?"roll":t.d.name==="hut"?"stick":"",x:u.x,z:u.z,y:this.w.ground(u.x,u.z,!0).h,state:"da",in:0,pause:0,stay:45+Math.random()*40}),t.yaw=this.heading(t),t.c.h=t.y+1.8}return t.last=t.spot,!0}heading(t){let e=t.way.p,n=gt(Math.floor(t.u),0,e.length-2),s=e[n],r=e[n+1];return Math.atan2(-(r.x-s.x)*t.dir,-(r.z-s.z)*t.dir)}live(t,e,n,s){if(t.state==="weg"){(t.wait-=e)<0&&!this.place(t,n,s,this.t<3)&&(t.wait=1.5);return}if(Math.hypot(t.x-n.x,t.z-n.z)>260){t.spot&&this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.c.h=-99,t.wait=Math.random()*2;return}t.stay-=e,t.stay<0&&t.state==="da"&&t.zone==="ort"&&this.all.filter(o=>o.zone==="ort"&&o.state==="da").length<4&&(t.stay=4+Math.random()*6);let a=t.mad||t.g>.25||this.bub.some(o=>o.p===t&&o.t>0);if(t.spot){if(t.state==="kommt")t.in=Math.max(0,t.in-e/1.3),t.in||(t.state="da");else if(t.state==="da")t.stay<0&&!a&&(t.state="geht");else if(t.in+=e/1.5,t.in>=1){this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.wait=1+Math.random()*4;return}let o=t.spot,l=ee(0,1,t.in)*(o.at==="balkon"?1.25:.85);t.x=o.x+Math.sin(o.yaw)*l,t.z=o.z+Math.cos(o.yaw)*l}else{let o=Math.hypot(t.x-n.x,t.z-n.z);if(t.stay<0&&!a&&o>25&&!this.seen(t.x,t.y,t.z,s)){t.state="weg",t.y=-99,t.c.h=-99,t.wait=1+Math.random()*3;return}let l=a||t.wt>0||(t.pause-=e)>0;!l&&Math.random()<e*.05&&(t.pause=2+Math.random()*4),t.wk+=((l?0:1)-t.wk)*Math.min(1,e*5);let c=(t.hold==="roll"?.42:t.hold==="stick"?.55:.68)*t.wk;t.u+=t.dir*c*e/t.way.step;let h=t.way.p.length-1;(t.u<=.02||t.u>=h-.02)&&(t.u=gt(t.u,.03,h-.03),t.dir*=-1),t.st=(t.st+c*e*.6/(t.hold==="roll"?.26:.36))%1;let u=Math.floor(t.u),f=t.u-u,d=t.way.p[u],p=t.way.p[u+1];t.x=Ht(d.x,p.x,f),t.z=Ht(d.z,p.z,f),t.y=this.w.ground(t.x,t.z,!0).h;let x=(t.mad||t.wt>0)&&o<50?Math.atan2(-(n.x-t.x),-(n.z-t.z)):this.heading(t),m=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));t.yaw+=gt(m,-e*3.2,e*3.2),t.c.x=t.x,t.c.z=t.z,t.c.h=t.y+1.8}t.root.position.set(t.x,t.y,t.z),t.root.rotation.y=t.yaw}say(t,e,n){let s=I1[e],r;do r=s[Math.random()*s.length|0];while(r===this.last);this.last=r;let a=this.bub.find(o=>o.t<=0)||this.bub.find(o=>o.p!==t)||this.bub[0];a.t=3.2+r.length*.05,a.p=t,a.e.textContent=r,a.e.className="sag on"+(e==="hallo"||e==="ruhig"?" nett":""),t.cool=a.t+1.5,this.mute=.9,n.rede(r,t.d.name==="dutt"||t.d.name==="tuch",e!=="hallo"&&e!=="ruhig",t.dd,t.me.id)}update(t,e,n,s,r,a){this.t+=t,this.mute-=t,this.bang*=Math.exp(-t*1.6);let o=e.speed*3.6;for(let l of this.all){if(this.live(l,t,e,r),l.state==="weg"){l.root.visible=!1,l.dd=999;continue}let c=Math.hypot(l.x-r.position.x,l.z-r.position.z);l.root.visible=c<this.far;let h=l.dd=Math.hypot(l.x-e.x,l.z-e.z,(l.y-e.y)*.6);if(l.cool-=t,h>60&&c>this.far){l.g=Math.max(0,l.g-t*.12),l.up=0;continue}let u=n?s*gt(11/(h+4),0,1):0,f=n&&h<24+e.speed*.9?gt((o-48)/22,0,1.6):0,d=n&&h<34?this.bang:0,p=n&&h<22&&e.wh&&e.P-e.Ps>.35?.5:0,x=e.crash&&h<30?1:0,m=Math.max(0,u-.34)*3.2+f*3.4+d*1.5+p,g=l.g;l.g=gt(l.g+m*t-(m<.02?t*.11:0),0,1),m>.02&&(l.why=x?"sturz":d*1.5>Math.max(f*3.4,.5)?"knall":f*3.4>Math.max(0,u-.34)*3.2&&f*3.4>p?"schnell":p>Math.max(0,u-.34)*3.2?"wheelie":"laut"),x&&!l.cr&&l.cool<1&&(l.cr=1,this.mute<0&&this.say(l,"sturz",a),l.g=Math.max(l.g,.4)),e.crash||(l.cr=0);let y=l.g>.5&&h<55;l.mad=y||l.mad&&l.g>.28&&h<60,l.up+=((l.mad?1:0)-l.up)*Math.min(1,t*(l.mad?7:2.5)),l.mad&&h<46&&l.cool<0&&this.mute<0&&m>.02&&this.say(l,l.why||"laut",a),g>.15&&l.g<=.15&&h<20&&l.cool<0&&this.mute<0&&n&&this.say(l,"ruhig",a),n&&!e.crash&&l.g<.1&&h<13&&!l.hi&&l.cool<0&&o>2&&(l.hi=1,l.wt=2.6,this.mute<0&&this.say(l,"hallo",a)),h>30&&(l.hi=0),l.wt=Math.max(0,(l.wt||0)-t),l.wave+=((l.wt>0&&!l.mad?1:0)-l.wave)*Math.min(1,t*6),l.root.visible&&l.pose(t,this.t,e,h)}for(let l of this.bub){if(l.t-=t,l.t<=0||!n||!l.p){l.e.classList.remove("on");continue}let c=l.p.head.clone().project(r),h=c.z<1&&l.p.dd<65,u=gt((c.x*.5+.5)*innerWidth,110,innerWidth-110),f=gt((-c.y*.5+.5)*innerHeight,90,innerHeight-60);l.e.style.visibility=h?"visible":"hidden",l.e.style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-100%)`}}};var D1=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],F1=[-1,-1,-1,-1,2,4,6,8];function U1(i){let t=atob(i.d),e=i.n+i.pre,n=new Float32Array(i.n),s=0,r=0;for(let a=0;a<e;a++){let o=t.charCodeAt(a>>1),l=a&1?o>>4:o&15,c=D1[r],h=c>>3;l&4&&(h+=c),l&2&&(h+=c>>1),l&1&&(h+=c>>2),s=gt(l&8?s-h:s+h,-32768,32767),r=gt(r+F1[l&7],0,88),a>=i.pre&&(n[a-i.pre]=s/32768)}return n}var v0={},mr=i=>v0[i]||=fetch(`sounds/${{foehn:"foehn-v4",fx:"fx-v8",krampus:"krampus-v7"}[i]||i}.json`).then(t=>{if(!t.ok)throw new Error(i);return t.json()}).then(t=>{let e=t.loops||Object.entries(t.fx).map(([n,s])=>({k:n,...s}));return{rate:t.rate,list:e.map(n=>({...n,d:null,data:U1(n)}))}}).catch(t=>{throw delete v0[i],t}),M0=i=>i==="krampus"||i==="hornisse",zf={hornisse:{vol:.95,pop:0,max:12400},gelse50:{vol:.62,pop:0,max:7300},gelse70:{vol:.8,pop:0,max:11400},gelse100:{vol:.95,pop:0,max:11800},gams:{vol:.62,pop:.25,max:11e3},krampus:{vol:1,pop:0,max:9500},lawine:{vol:1,pop:1,max:11e3},foehn:{vol:1.95,pop:0,max:10400}},b0=.72,S0={hornisse:.8,gelse50:.25,gelse70:.6,gelse100:.85,gams:.5,krampus:.85,lawine:.9,foehn:1.35},Wc=class{constructor(){this.on=!0,this.lp=0,this.rev=1,this.eng=[],this.fx={},this.next={bird:2,cow:3,church:20,pop:0},this.alive=0,this.hit=0}start(t){if(this.ac){this.ac.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;let n=this.ac=t||new e;t||n.resume?.().catch(()=>{});let s=(d,p)=>{let x=n.createGain();return x.gain.value=d,p&&x.connect(p),x};this.G=s;let r=n.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=10,r.attack.value=.004,r.release.value=.16;let a=n.createWaveShaper(),o=new Float32Array(2049);for(let d=0;d<2049;d++){let p=(d/1024-1)*2,x=Math.abs(p);o[d]=Math.sign(p)*(x<.6?x:.6+.36*Math.tanh((x-.6)/.36))}a.curve=o;let l=s(.5);r.connect(l).connect(a).connect(n.destination);try{window.speechSynthesis?.getVoices()}catch{}this.master=s(this.on?b0:0,r),this.bb=s(this.on?1:0,l),this.duck=0;let c=n.sampleRate,h=n.createBuffer(2,c*2.2|0,c);for(let d=0;d<2;d++){let p=h.getChannelData(d),x=0;for(let[m,g]of[[.011,.5],[.019,.42],[.031,.34],[.047,.28],[.068,.2],[.39,.15],[.62,.11],[.97,.07]]){let y=m*(d?1.07:1)*c|0,E=(m>.2?.05:.004)*c|0;for(let b=0;b<E;b++)p[y+b]+=(Math.random()*2-1)*g*Math.exp(-b/E*3)*(m>.2?.5:1)}for(let m=0;m<p.length;m++){let g=m/c,y=(Math.random()*2-1)*(.1*Math.exp(-g/.16)+.022*Math.exp(-g/.75));x+=(p[m]+y-x)*(.42-.3*Math.min(1,g)),p[m]=x}}this.conv=n.createConvolver(),this.conv.buffer=h,this.wet=s(.8,this.master),this.conv.connect(this.wet),this.send=s(.16,this.conv),this.bus=s(1,this.master),this.eb=s(0),this.tone=n.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.Q.value=.4,this.eb.connect(this.tone);let u=(d,p,x)=>{let m=n.createBiquadFilter();return m.type=d,m.frequency.value=p,m.Q.value=x,m.gain.value=0,m};this.tq={bas:u("lowshelf",170,.7),mid:u("peaking",460,1.1),pk:u("peaking",2700,.9),hi:u("highshelf",3600,.7),lp:u("lowpass",2e4,.5)};let f=this.tone;for(let d of["bas","mid","pk","hi","lp"])f.connect(this.tq[d]),f=this.tq[d];f.connect(this.master),f.connect(this.send),this.tn&&this.setTone(this.tn),this.bus.connect(this.send),this.ready=mr("fx").then(d=>{for(let p of d.list){let x=n.createBuffer(1,p.data.length,d.rate);x.copyToChannel(p.data,0),this.fx[p.k]=x}this.loops={};for(let p of["skid","gravel","dirt","scrape","wind","roll","air"])this.loops[p]=this.loop(p);this.cars=[0,1].map(()=>{let p=n.createStereoPanner(),x=this.loop("car",p);return p.connect(this.bus),{...x,p}})}).catch(()=>{}),this.id&&this.setBike(this.spec,this.id)}loop(t,e){let n=this.ac,s=n.createBufferSource(),r=this.G(0,e||this.bus);return s.buffer=this.fx[t],s.loop=!0,s.connect(r),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0,a=0){if(!this.ac||!this.fx[t])return;let o=this.ac,l=o.createBufferSource(),c=this.G(e),h=o.createStereoPanner();if(l.buffer=this.fx[t],l.playbackRate.value=n,h.pan.value=gt(s,-1,1),l.connect(c).connect(h),h.connect(this.bus),a){let u=this.G(a,this.conv);h.connect(u)}l.start(o.currentTime+r)}setBike(t,e){return this.spec=t,this.id=e,this.ac?this.bikeReady=mr(e).then(n=>{if(this.id!==e)return;let s=this.ac,r=s.currentTime+.03,a=this.eng;for(let o of a)o.g.gain.setTargetAtTime(0,s.currentTime,.01),o.s.stop(r+.1);this.eng=n.list.map(o=>{let l=s.createBuffer(1,o.data.length,n.rate);l.copyToChannel(o.data,0);let c=s.createBufferSource(),h=this.G(0,this.eb);return c.buffer=l,c.loop=!0,c.playbackRate.value=2e3/o.rpm,c.connect(h),c.start(r),{s:c,g:h,rpm:o.rpm,load:o.load}}),this.rpms=[...new Set(this.eng.map(o=>o.rpm))]}).catch(()=>{}):(mr(e).catch(()=>{}),Promise.resolve())}setTone(t){if(this.tn=t,!this.ac)return;let e=this.ac.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.03),s=this.tq;n(s.bas.gain,t.bas),n(s.mid.frequency,t.mid[0]),n(s.mid.gain,t.mid[1]),n(s.pk.frequency,t.pk[0]),n(s.pk.gain,t.pk[1]),n(s.hi.gain,t.hi),n(s.lp.frequency,t.lp)}ignite(){this.alive||(this.alive=1,this.play("starter",.5,1),this.on0=this.ac.currentTime+.62,this.delay=.62)}update(t,e,n=1/60,s={}){if(!this.ac)return;let r=this.ac,a=r.currentTime,o=(R,C,_=.03)=>R.setTargetAtTime(C,a,_),l=t.speed,c=zf[this.id]||zf.lawine,h=this.tn||{vol:1,pop:1},u={max:c.max,vol:c.vol*h.vol,pop:c.pop*h.pop};if(this.delay=Math.max(0,(this.on0||0)-a),this.blip=this.on0?Math.max(0,this.on0+.28-a):0,this.eng.length){let R=t.crash?0:t.thr,C=t.shift>0?0:1,_=t.rpm;this.blip>0&&this.delay<=0&&(_=Math.max(_,.16+.22*Math.sin(Math.min(1,(.28-Math.max(0,this.blip-0))/.28)*Math.PI)));let M=M0(this.id)&&R<.05&&l<1.5&&this.delay<=0?1:0;this.idl=(this.idl||0)+(M-(this.idl||0))*Math.min(1,n*6),M&&(this.hunt=(this.hunt||0)+(Math.random()-.5)*n*1.1,this.hunt*=1-n*5,(this.bl=(this.bl??2)-n)<0&&(this.bl=1.1+Math.random()*2.2,this.kick=.05+Math.random()*.07),this.kick=(this.kick||0)*Math.exp(-n*7),_+=.035+this.hunt+this.kick);let D=gt(_*u.max*(1+(R<.05&&l<.5?.025*Math.sin(a*2.3)+.015*Math.sin(a*5.1):0)),1250,u.max*(t.man&&!t.air?1.36:1.03));this.lp+=(R*C-this.lp)*Math.min(1,n*22);let A=this.rpms,P=0;for(;P<A.length-2&&D>A[P+1];)P++;let F=gt((D-A[P])/(A[P+1]-A[P]),0,1),q=Math.cos(F*Math.PI/2),L=Math.sin(F*Math.PI/2),$=gt(Math.max(this.lp*1.15,(this.idl||0)*(.3+(this.kick||0)*3.5)),0,1),it=Math.cos($*Math.PI/2),K=Math.sin($*Math.PI/2);for(let Z of this.eng){let ut=Z.rpm===A[P]?q:Z.rpm===A[P+1]?L:0;o(Z.s.playbackRate,D/Z.rpm,.022),o(Z.g.gain,ut*(Z.load?K:it*.52),.022)}let ft=D/u.max,V=(.34+.66*ft**.9+(this.idl||0)*.2)*u.vol;if(t.rpm>.985&&R>.5&&!t.crash&&(this.lim=(this.lim||0)+n,!M0(this.id)&&!this.id.startsWith("gelse")&&this.lim%.085<.038&&(V*=.12),Math.random()<n*5*u.pop&&this.pop(.5)),this.spec?.pb){let Z=t.band||0;V*=Ht(1,.6+.62*Z+.22*(t.hitT||0),gt(R*1.5,0,1)),e&&R>.5&&Z<.25&&l>1&&!(this.miss>0)&&Math.random()<n*11&&(this.miss=.012+Math.random()*.022)}this.miss>0&&(this.miss-=n,V*=.06),this.duck>0&&(V*=1-.6*Math.min(1,this.duck/.05),this.duck-=n),e||(V=this.alive?.16*u.vol:0),(this.delay>0||t.crash>.55)&&(V=0),o(this.eb.gain,V*.95,t.crash?.12:.018),o(this.tone.frequency,s.helmet?2300:Ht(5200,this.spec?.pb?Ht(2600,15500,(t.band||0)**1.4):12500,$),.05),o(this.tone.Q,this.spec?.pb?.4+5*$*gt((t.band||0)*(1-(t.band||0))*4,0,1)+(t.hitT||0)*3:.4,.04),this.was>.6&&R<.25&&ft>.42&&(this.over=.9+ft*.5),this.was=Math.max(R,(this.was||0)-n*5),this.over>0&&e&&(this.over-=n,R>.3?this.over=0:Math.random()<n*8*u.pop*ft&&this.pop(.35+Math.random()*.55))}let f=this.loops;if(!f)return;let d=e&&!t.air&&!t.crash,p=t.surf==="asphalt",x=t.slideV||0,m=d&&t.spin<l*1.4&&l>4,g=d&&p?Math.max(gt((x-1.6)/7,0,1),m?.35:0,(t.ov||0)*.75):0,y=gt(l/20,0,1),E=d?gt(x/8,0,1):0;o(f.skid.g.gain,g*.62,g?.04:.07),o(f.skid.s.playbackRate,.8+gt(x,0,12)*.02+l*.003,.08),o(f.roll.g.gain,d&&p?y**1.3*(this.spec?.knob?.62:.34):0,.06),o(f.roll.s.playbackRate,.55+l*.022,.1),o(f.gravel.g.gain,d&&t.surf==="gravel"?y*.62+E*.5:0,.05),o(f.gravel.s.playbackRate,.72+l*.014,.1),o(f.dirt.g.gain,d&&(t.surf==="grass"||t.surf==="dirt")?y*.75+E*.4:0,.05),o(f.dirt.s.playbackRate,.6+l*.025,.1),o(f.scrape.g.gain,e&&t.scr>.05||t.crash&&l>1.5&&t.crash>.4?(.35+gt(l/22,0,1)*.45)*(t.crash?.5:1):0,.03),o(f.scrape.s.playbackRate,.72+l*.016,.06);let b=gt(l/42,0,1.1);if(o(f.wind.g.gain,e?b**1.7*(s.helmet?1.5:.8):0,.12),o(f.wind.s.playbackRate,.7+b*.75,.15),o(f.air.g.gain,.3*(1-.6*y),.4),s.cam){let R=(M,D)=>{let A=M-s.cam.x,P=D-s.cam.z,F=Math.hypot(A,P),q=(A*Math.cos(s.yaw)-P*Math.sin(s.yaw))/Math.max(F,.1);return[F,q]},C=(s.cars||[]).map(M=>[M,...R(M.box.x,M.box.z)]).sort((M,D)=>M[1]-D[1]);this.cars.forEach((M,D)=>{let A=C[D];if(!A)return;let[P,F,q]=A,L=((P.box.vx-t.vx)*(s.cam.x-P.box.x)+(P.box.vz-t.vz)*(s.cam.z-P.box.z))/Math.max(F,1);o(M.g.gain,gt(5/(F+2),0,1)**1.35*.62*(F<90?1:0),.08),o(M.s.playbackRate,(.62+P.sp*.03)*340/(340-gt(L,-60,60)),.08),o(M.p.pan,q*.85,.08)});let _=this.next;for(let M in _)_[M]-=n;if(_.bird<0&&(_.bird=2.5+Math.random()*7,this.play("bird"+(Math.random()*4|0),.1+Math.random()*.13,.9+Math.random()*.25,Math.random()*1.8-.9,0,.25)),_.cow<0&&s.cows){_.cow=.9+Math.random()*2.2;let M=null,D=75;for(let A of s.cows){let P=R(A.x,A.z);P[0]<D&&Math.random()<.5&&(D=P[0],M=[A,...P])}M&&this.play("bell",gt(7/(M[1]+5),0,.8)*.55,.72+Math.abs(M[0].x*7+M[0].z)%10*.055,M[2]*.8,0,.12)}if(_.church<0){_.church=70;let[M,D]=R(-34,118);if(M<380)for(let A=0;A<4;A++)this.play("church",gt(60/(M+40),.12,.9)*.5,1,D*.6,A*1.9,.3)}if((this.rt=(this.rt||0)-n)<0&&s.boxes){this.rt=.3;let M=0;for(let D of s.boxes)Math.abs(D.x-t.x)<28&&Math.abs(D.z-t.z)<28&&M++;o(this.send.gain,t.tun?.95:.13+Math.min(M,5)*.06,t.tun?.12:.4)}}this.hit=Math.max(0,this.hit-n)}bang(t,e,n=0){let s=this.ac,r=this.fx[["crk","pow","boom"][t]+(Math.random()*4|0)];if(!s||!r||this.delay>0)return;let a=s.createBufferSource(),o=this.G(e*[.75,1.15,1.5][t],this.bb),l=this.G([.25,.5,.7][t],this.conv);a.buffer=r,a.playbackRate.value=(.86+Math.random()*.3)*(this.tn?.deep||1),a.connect(o),o.connect(l),a.start(s.currentTime+n),this.duck=Math.max(this.duck,[.02,.05,.09][t])}crack(t,e=0){let n=this.ac,s=this.fx["two"+(Math.random()*8|0)];if(!n||!s||this.delay>0)return;let r=n.createBufferSource(),a=this.G(t*1.45,this.bb),o=this.G(.45,this.conv);r.buffer=s,r.playbackRate.value=(.84+Math.random()*.24)*(this.tn?.deep||1),r.connect(a),a.connect(o),r.start(n.currentTime+e),this.duck=Math.max(this.duck,.075)}pop(t){this.play("pop"+(Math.random()*3|0),t,.85+Math.random()*.35,0,0,.35)}shift(){this.play("shift",this.id==="foehn"?.6:.34,.95+Math.random()*.12),this.lp>.6&&Math.random()<.55*(zf[this.id]?.pop||0)*(this.tn?.pop??1)&&this.pop(.4)}rede(t,e,n,s,r){let a=window.speechSynthesis;if(!(!this.on||!a||!window.SpeechSynthesisUtterance||s>30))try{let o=a.getVoices().filter(f=>/^de/i.test(f.lang));if(!o.length)return;let l=o.filter(f=>/AT/i.test(f.lang)),c=l.length?l:o,h=new SpeechSynthesisUtterance(t),u=c.filter(f=>/female|frau|katja|hedda|ingrid|anna|petra|google deutsch|amala|seraphina/i.test(f.name)===e);h.voice=(u.length?u:c)[r%(u.length||c.length)],h.lang=h.voice.lang,h.pitch=(e?1.05:.55)+(n?.18:0),h.rate=n?1.18:.92,h.volume=gt(1.25-s/32,.25,1),a.speaking&&a.cancel(),a.speak(h)}catch{}}thump(t){this.hit>.09||(this.hit=.12,this.play("land",gt(t,.06,1)*.95,Ht(1.25,.85,gt(t,0,1))*(.94+Math.random()*.12),0,0,.06))}crash(){this.over=0,this.play("crash",.95,.94+Math.random()*.12,0,0,.3)}bell(){this.play("bell",.75,1.12,0,0,.3)}bank(t){if(!this.ac)return;let e=this.ac;[0,4,7,12].slice(0,t>5e3?4:t>1500?3:2).forEach((n,s)=>{let r=e.currentTime+s*.07,a=e.createOscillator(),o=this.G(0,this.master);a.type="sine",a.frequency.value=523*2**(n/12),o.gain.setValueAtTime(.07,r),o.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(o),a.start(r),a.stop(r+.32)})}toggle(){if(this.on=!this.on,!this.on)try{window.speechSynthesis?.cancel()}catch{}return this.master&&this.bb.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.02),this.master&&this.master.gain.setTargetAtTime(this.on?b0:0,this.ac.currentTime,.02),this.on}};var Xc=class{constructor(){this.q=[],this.reset()}reset(){this.q.length=0,this.was=0,this.over=0,this.lim=0,this.cool=0,this.n=0}at(t,e,n){this.q.push({t,k:e,v:n})}shift(t,e,n){if(t&&e>.35)this.at(.015,2,1),Math.random()<.6&&this.at(.07+Math.random()*.03,1,.7),Math.random()<.4&&this.at(.12+Math.random()*.04,0,.6);else if(!t&&n>.3){this.at(.03,1,.85);for(let s=0,r=1+Math.random()*3|0;s<r;s++)this.at(.09+s*.055+Math.random()*.03,0,.5+Math.random()*.4)}}step(t,e,n,s){if(s?(this.lim-=t,this.n++,this.lim<=0&&(this.lim=.078,this.beat=!this.beat,this.at(0,this.beat?2:1,.75+Math.random()*.25),Math.random()<.5&&this.at(.03+Math.random()*.02,0,.6))):this.lim=0,e>this.was?this.was=e:this.was=Math.max(e,this.was-t*4),this.was>.55&&e<.2&&n>.34&&this.over<=0&&this.cool<=0&&(this.over=.7+n*1.5,this.cool=.35,this.at(.05,2,.7+n*.3),n>.55&&this.at(.13+Math.random()*.04,2,.8),this.gap=.2),this.cool-=t,this.over>0){if(this.over-=t,e>.3)this.over=0;else if((this.gap-=t)<=0){let a=Math.random()<.22+.22*n,o=a?1:2+Math.random()*4|0;for(let l=0;l<o;l++)this.at(l*(.034+Math.random()*.022),a?2:Math.random()<.3?1:0,a?.85:.45+Math.random()*.5);this.gap=o*.045+.05+Math.random()*.16*(1.5-n)}}else e<.1&&n>.5&&Math.random()<t*3&&this.at(0,0,.5);let r=[];for(let a=this.q.length;a--;)(this.q[a].t-=t)<=0&&r.push(this.q.splice(a,1)[0]);return r}},qc=class{constructor(){this.reset()}reset(){this.was=0,this.over=0,this.q=[],this.lim=0}step(t,e,n,s){let r=[];if(s){if(this.over=0,this.q.length=0,(this.lim-=t)<=0){let a=Math.random()<.8,o=.03+Math.random()*.045;r.push({cut:o,v:0,when:0}),a&&r.push({v:.85+Math.random()*.45,when:o*.8}),this.lim=o+.045+Math.random()*(Math.random()<.25?.15:.05)}return this.was=e,r}if(this.lim=0,this.was=Math.max(e,this.was-t*4),this.was>.5&&e<.2&&n>.34&&!this.over){this.over=1;let a=.07,o=1.25,l=2+Math.round(n*2.4);for(let c=0;c<l;c++){let h=c?1+Math.random()*3|0:1;for(let u=0;u<h;u++)this.q.push({t:a,v:o*(u?.78+Math.random()*.2:1)}),a+=.085+Math.random()*.045+c*.006;a+=.1+Math.random()*.14+c*.02,o*=.86}}e>.25&&(this.over=0,this.q.length=0);for(let a of this.q)a.t-=t,a.t<0&&r.push({v:a.v*(.55+.45*Math.min(1,n*1.3)),when:Math.max(0,a.t+t)});return this.q=this.q.filter(a=>a.t>=0),!this.q.length&&e<.05&&this.was<.1&&(this.over=0),r}},E0=`uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`,O1="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",z1=E0+`void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`,B1=E0+"void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}",w0=i=>new Sn({vertexShader:O1,fragmentShader:i,uniforms:{t:{value:0},seed:{value:0},a:{value:0}},transparent:!0,depthWrite:!1,side:Le,blending:Fl,blendSrc:Ul,blendDst:eo}),Yc=class{constructor(t){let e=new un(1,1).translate(.5,0,0),n=new un(1,1);this.i=0,this.P=new O,this.D=new O,this.X=new O(1,0,0),this.f=[0,1,2,3].map(()=>{let s=w0(z1),r=w0(B1),a=new He,o=new Qt(n,r);for(let l of[0,Math.PI/3,-Math.PI/3]){let c=new Qt(e,s);c.rotation.x=l,c.frustumCulled=!1,c.renderOrder=5,a.add(c)}return o.frustumCulled=!1,o.renderOrder=6,a.visible=o.visible=!1,t.add(a,o),{o:a,s:o,j:s,k:r,l:0,L:1,z:1}})}fire(t,e){let n=this.f[this.i=(this.i+1)%4];n.L=n.l=[.055,.085,.13][t]*(.85+Math.random()*.4),n.z=[.26,.48,.85][t]*(.7+e*.4)*(.85+Math.random()*.3),n.j.uniforms.seed.value=n.k.uniforms.seed.value=Math.random()*90,n.fresh=!0}tip(t){return t.updateWorldMatrix(!0,!1),this.P.set(.182,.822,.735).applyMatrix4(t.matrixWorld),this.D.set(0,.33,.944).transformDirection(t.matrixWorld),this}step(t,e,n){if(!this.f.some(s=>s.l>0)){for(let s of this.f)s.o.visible=s.s.visible=!1;return}this.tip(e);for(let s of this.f){s.fresh||(s.l-=t),s.fresh=!1;let r=s.l>0;if(s.o.visible=s.s.visible=r,!r)continue;let a=1-s.l/s.L,o=s.z*(.55+.6*Math.sqrt(a)),l=1-gt((a-.45)/.55,0,1)**1.5;s.o.position.copy(this.P),s.o.quaternion.setFromUnitVectors(this.X,this.D),s.o.scale.set(o,s.z*.46,s.z*.46),s.s.position.copy(this.P).addScaledVector(this.D,o*.34),s.s.quaternion.copy(n.quaternion),s.s.scale.setScalar(s.z*(.62+.25*a));for(let c of[s.j,s.k])c.uniforms.t.value=a*s.L,c.uniforms.a.value=l}}};var mt=i=>document.getElementById(i),Je=i=>Math.round(i).toLocaleString("de-AT"),T0=matchMedia("(pointer:coarse)").matches;var k1=["Niedrig","Mittel","Hoch"],Ps=(()=>{try{let i=localStorage.getItem("gatsch-q");return i===null?T0?0:2:+i}catch{return T0?0:2}})(),Qf=["gelse","gams","hornisse","krampus","lawine","foehn"],Cs=[...Object.keys(mi),...Qf],dt=Object.assign({bike:"rr555",pts:0,best:0,bells:[],done:[],rec:{},coins:0,own:{},fit:{},paint:{}},(()=>{try{return JSON.parse(localStorage.getItem("gatsch-v1"))||{}}catch{return{}}})());Cs.includes(dt.bike)||(dt.bike="rr555");var qn=()=>{try{localStorage.setItem("gatsch-v1",JSON.stringify(dt))}catch{}};dt.gschenk||(dt.coins+=1e5,dt.gschenk=1,qn());var qf=[["w50","Wheelie \xFCber 50 m"],["w200","Wheelie \xFCber 200 m"],["sch","Wheelie 10 m schleifen"],["sch50","Wheelie 50 m schleifen"],["st","Stoppie \xFCber 8 m"],["dr","Drift \xFCber 40 m"],["j25","Sprung \xFCber 25 m"],["air","2,2 Sekunden in der Luft"],["flip","Backflip landen"],["sup","Superman landen"],["spin","360 landen"],["c5","Combo mit 5.000 Punkten"],["c20","Combo mit 20.000 Punkten"],["alm","Rauf zur Alm"],["v","140 km/h fahren"],["car","5 Autos knapp \xFCberholen"],["bell","Alle 15 Kuhglocken finden"],["kart","Kartbahn unter 38 Sekunden"],["cross","Crossstrecke unter 80 Sekunden"],["drag","400 Meter unter 13 Sekunden"],["tun","Durch den langen Tunnel"],["ok","Nach Oberkrach fahren"],["j50","Sprung \xFCber 50 m"]],ai;try{ai=new Rc({canvas:mt("c"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw mt("msg").textContent="Dein Browser kann kein WebGL. Probier Chrome oder Firefox.",i}ai.shadowMap.enabled=!0;ai.shadowMap.type=er;ai.toneMapping=no;ai.toneMappingExposure=.92;var wo=Math.min(devicePixelRatio,[1.25,1.5,1.75][Ps]);ai.setPixelRatio(wo);var ri=new Xs,ge=new en(58,1,.12,2600),td=()=>{let i=innerWidth,t=innerHeight;ai.setSize(i,t,!1),ge.aspect=i/t,ge.updateProjectionMatrix()};addEventListener("resize",td);td();try{window.createImageBitmap=void 0}catch{}var _r={},A0={},Kc=t0;async function Eo(i){let t=await fetch(`models/${Cs.includes(i)?i+"-v4":i}.json`);if(!t.ok)throw new Error(i+" "+t.status);let e=[],n=0,s=t.body.getReader();for(;;){let{done:l,value:c}=await s.read();if(l)break;if(e.push(c),Xe!=="load")continue;A0[i]=n+=c.length;let h=Object.values(A0).reduce((f,d)=>f+d,0),u=Kc.props+Kc.trees+Kc.rider+Kc[dt.bike];mt("bar").style.width=Math.min(96,h/u*96)+"%"}let r=atob(JSON.parse(await new Blob(e).text()).base64),a=new Uint8Array(r.length);for(let l=0;l<r.length;l++)a[l]=r.charCodeAt(l);let o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();_r[i]=(await new Pc().parseAsync(o,"")).scene}var ve=new Wc,ma=new Xc,th=new qc,Zc=new Yc(ri),Ui=null,Fe,I,Co={},We,xa,F0,gr=[],eh=[],Xe="load",U0,tn={steer:0,gas:0,brake:0,rear:0,body:0};U0=(async()=>{await Promise.all([Eo("props"),Eo("rider"),Eo("trees"),x0().catch(i=>console.error(i)),km(),mr("fx").catch(()=>{}),mr(Sf(dt.bike)).catch(()=>{}),Eo(dt.bike),document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>{})]),mt("msg").textContent="Stra\xDFen werden asphaltiert",await new Promise(i=>setTimeout(i,30)),F0=Vm(ri,ai,Ps),Fe=new Uc,xa=Gm(Fe,_r.props,ri,Ps,_r.trees);try{Ui=new Vc(Fe,ri,Ps)}catch(i){console.error(i)}I=new Oc(Fe),await ih(dt.bike),I.man=!!dt.man,document.body.classList.toggle("man",I.man),H1(),G1(),tb(),No(dt.bike,!0),mt("load").remove(),Do(),requestAnimationFrame($0);for(let i of Qf)mr(Sf(i)).catch(()=>{})})().catch(i=>{console.error(i),mt("msg").textContent="Laden hat nicht geklappt. Lad die Seite neu."});var xr={};function O0(i){let t=yo(dt,i).suit,e=t===ni.gams.suit?null:t;return n=>{let s=i+n.uuid;if(xr[s])return xr[s];let r=n;if(["suit","helmet","strap","peak","baccent"].includes(n.name)&&(r=n.clone(),r.name=n.name,r.userData={src:n},e))if(!n.map)r.color.set(e);else{let a=n.map.image,o=document.createElement("canvas");o.width=a.width,o.height=a.height;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0);let c=l.getImageData(0,0,o.width,o.height),h=c.data,u=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16));for(let d=0;d<h.length;d+=4){let p=Math.max(0,Math.min(1.15,(h[d]-Math.max(h[d+1],h[d+2]))/174));p>.02&&(h[d]+=p*(u[0]-200),h[d+1]+=p*(u[1]-16),h[d+2]+=p*(u[2]-26))}l.putImageData(c,0,0);let f=new Zs(o);for(let d of["colorSpace","flipY","wrapS","wrapT","channel"])f[d]=n.map[d];f.offset.copy(n.map.offset),f.repeat.copy(n.map.repeat),r.map=f}return r.map&&(r.map.anisotropy=8),xr[s]=r}}var R0={};function ih(i){return R0[i]||=(async()=>{_r[i]||await Eo(i);let t=new zc(_r[i],_r.rider,O0(i),ei[i]);return Ps<2&&t.root.traverse(e=>{e.material?.clearcoat&&(e.material.clearcoat=0)}),Co[i]=t,Ls(i),t})().catch(t=>{throw delete R0[i],t})}function H1(){["#b3262c","#e8e8e6","#2c4f7c","#1f2226","#d9a520","#6b7f74","#f2f2f0","#7c8790","#4a5a3a","#b3262c","#d8d8d4","#31506e","#8a5a2c"].forEach((t,e)=>{let n=new He,[s,r]=Hm(_r.props.getObjectByName("auto"),t);for(let[c,h]of[[s,Mf],[r,bf]])if(c){let u=new Qt(c,h);u.castShadow=!0,n.add(u)}ri.add(n);let a=e>8,o=Fe.roads.find(c=>c.id===(a?"ring":"tal")),l=o.s.length;gr.push({g:n,r:o,u:a?(e-8.5)/4*l:(e+.5)/9*l,dir:e%2?1:-1,v:12+e%3*1.5,sp:12,box:{kind:"auto",hw:.88,hd:2.1,r:2.3,vx:0,vz:0},near:0})}),I.boxesNow=null}function C0(i){for(let t of gr){let e=t.r.s.length,n=Math.floor(t.u),s=t.u-n,r=t.r.s[(n%e+e)%e],a=t.r.s[((n+1)%e+e)%e],o=Ht(r.dx,a.dx,s)*t.dir,l=Ht(r.dz,a.dz,s)*t.dir,c=Ht(r.x,a.x,s)-l*2,h=Ht(r.z,a.z,s)+o*2,u=Ht(r.h,a.h,s),f=t.v,d=I.x-c,p=I.z-h,x=d*o+p*l,m=Math.abs(d*-l+p*o);x>0&&x<16&&m<2.3&&(f=x<6?0:Math.min(f,I.speed*.9));for(let R of gr)if(R!==t&&R.dir===t.dir&&R.r===t.r){let C=(R.u-t.u)*t.dir;C=(C%e+e)%e,C<5&&(f=Math.min(f,R.sp*.7))}t.sp+=gt(f-t.sp,-9*i,3*i),t.u=((t.u+t.dir*t.sp/t.r.step*i)%e+e)%e;let g=Math.atan2(-o,-l),y=t.r.s[((n+1)%e+e)%e];t.g.position.set(c,u,h),t.g.rotation.set(Math.atan2((y.h-r.h)*t.dir,t.r.step),g,0,"YXZ"),Object.assign(t.box,{x:c,z:h,c:Math.cos(g),s:Math.sin(g),top:u+1.35,vx:o*t.sp,vz:l*t.sp}),t.near=Math.max(0,t.near-i);let E=Math.hypot(d,p),b=Math.hypot(I.vx-t.box.vx,I.vz-t.box.vz);Xe==="ride"&&!t.near&&!I.crash&&m<2.5&&Math.abs(x)<2&&b>7&&E<3&&(t.near=4,Xn.add("Knapp vorbei",250,"car"),dt.cars=(dt.cars||0)+1,dt.cars>=5&&Ve("car"))}I.boxesNow=I.boxesNow&&I.boxesNow.length===Fe.boxes.length+gr.length?I.boxesNow:[...Fe.boxes,...gr.map(t=>t.box)]}function G1(){let i=[];for(let r of Fe.ramps)r.t==="L"&&i.push([r.x+r.fx*14,r.a+4.6,r.z+r.fz*14]);let t=(r,a)=>{let o=Fe.roads.find(c=>c.id===r),l=o.s[Math.floor(a*(o.s.length-1))];i.push([l.x,l.h+1.1,l.z])};t("pass",.5),t("pass",.72),t("pass",.28),t("schotter",.35),t("schotter",.75),t("seeweg",.5),t("gasse",.55),t("tal",.42),i.length=15;let e=[[0,.42],[.05,.42],[.16,.36],[.2,.2],[.26,-.2],[.34,-.34],[.31,-.36],[.22,-.2],[0,-.2]].map(r=>new Kt(...r)),n=new $s(e,18),s=new me({color:"#f0b428",metalness:.9,roughness:.22,emissive:"#7a4a00",emissiveIntensity:.5,side:Le});eh=i.map(([r,a,o],l)=>{let c=new Qt(n,s);return c.scale.setScalar(1.5),c.position.set(r,a,o),c.castShadow=!0,c.visible=!dt.bells.includes(l),ri.add(c),{o:c,i:l,y:a}})}var Bf={super:["Superman",900],nohand:["No Hander",450],heel:["Heel Clicker",600],nacnac:["Nac Nac",500]},Xn={list:[],mult:0,sum:0,timer:0,act:{},pose:{},add(i,t,e){this.sum+=t;let n=this.list.find(s=>s.n===i);n?n.k++:this.list.push({n:i,k:1}),this.mult=Math.min(12,this.mult+1),this.timer=2.6,this.draw()},run(i,t,e,n){let s=this.act[i];return t?(s?(s.d+=e,s.t+=n):this.act[i]={d:e,t:n},this.timer=2.6,null):s&&(s.off=(s.off||0)+n,s.off>.18)?(delete this.act[i],s):null},end(i,t){let e=Math.round(t.d);i==="w"&&N0(a0(t.d)),i==="k"&&N0(Math.round(t.d/3)),i==="w"&&t.d>5&&(this.add(`Wheelie ${e} m`,t.d*9+(t.d>100?t.d*6:0)),Mo("wheelie",t.d),e>=50&&Ve("w50"),e>=200&&Ve("w200")),i==="k"&&t.d>1&&(this.add(`Geschliffen ${e} m`,200+t.d*32),Mo("schliff",t.d),t.d>=10&&Ve("sch"),t.d>=50&&Ve("sch50")),i==="s"&&t.d>1.5&&(this.add(`Stoppie ${e} m`,t.d*55),Mo("stoppie",t.d),t.d>=8&&Ve("st")),i==="d"&&t.d>6&&(this.add(`Drift ${e} m`,t.d*14),Mo("drift",t.d),e>=40&&Ve("dr"))},step(i){if(I.crash)return;let t=I.speed,e=this.act;for(let[n,s]of[["w",I.wh&&I.P-I.Ps>.22&&t>3],["k",I.scr>0&&t>1.5],["s",!I.air&&I.stop>.13&&t>1],["d",!I.air&&Math.abs(I.beta)>.2&&t>6]]){let r=this.run(n,s,t*i,i);r&&this.end(n,r)}this.timer>0&&!I.air&&!e.w&&!e.s&&!e.d&&(this.timer-=i,this.timer<=0&&this.bank()),this.draw()},land(i){if(i.t<.55)return;let t=[],e=i.t*i.t*130+i.dist*5;this.add(i.dist>14?`Sprung ${Math.round(i.dist)} m`:"Hupfer",e),Mo("sprung",i.dist),i.dist>=25&&Ve("j25"),i.dist>=50&&Ve("j50"),i.t>=2.2&&Ve("air"),i.flips>0&&(this.add((i.flips>1?{2:"Doppel-",3:"Dreifach-"}[i.flips]||"Mega-":"")+(i.back?"Backflip":"Frontflip"),1500*i.flips*i.flips),i.back&&Ve("flip")),i.spin>=360&&(this.add(i.spin+"",i.spin*4),Ve("spin"));for(let n in this.pose)this.pose[n]>.25&&(this.add(Bf[n][0],Bf[n][1]*Math.min(2.5,.6+this.pose[n])),n==="super"&&Ve("sup"));this.pose={},i.clean&&this.add("Saubere Landung",120)},total(){let i=this.sum,t=this.act;return t.w&&(i+=t.w.d*9),t.k&&(i+=200+t.k.d*32),t.s&&(i+=t.s.d*55),t.d&&(i+=t.d.d*14),i},bank(){let i=Math.round(this.sum*this.mult);i>0&&(dt.pts+=i,i>dt.best&&(dt.best=i,i>800&&Ns("Neue beste Combo: "+Je(i))),i>=5e3&&Ve("c5"),i>=2e4&&Ve("c20"),qn(),ve.bank(i),mt("combo").classList.add("ok"),mt("pts").textContent=Je(dt.pts),setTimeout(()=>mt("combo").classList.remove("ok","on"),700)),this.clear()},lose(){this.total()>40&&mt("combo").classList.add("lost"),setTimeout(()=>mt("combo").classList.remove("lost","on"),900),this.clear()},clear(){this.list=[],this.mult=0,this.sum=0,this.timer=0,this.act={},this.pose={},this.last=""},draw(){let i=this.act,t=i.k?`Schleift ${i.k.d|0} m`:i.w?`Wheelie ${i.w.d|0} m`:i.s?`Stoppie ${i.s.d.toFixed(1).replace(".",",")} m`:i.d?`Drift ${i.d.d|0} m`:I.air&&I.airT>.45?Math.abs(I.flip)>4.2?I.flip>0?"Backflip":"Frontflip":I.pose>.3?Bf[I.poseK][0]:`Luft ${I.airT.toFixed(1).replace(".",",")} s`:"",e=this.total(),n=mt("combo");if(!t&&!this.sum){!n.classList.contains("ok")&&!n.classList.contains("lost")&&n.classList.remove("on");return}i.w&&i.w.d<4&&!this.sum||(n.classList.add("on"),n.classList.remove("ok","lost"),mt("cl").textContent=[...this.list.slice(-3).map(s=>s.n+(s.k>1?` \xD7${s.k}`:"")),t].filter(Boolean).join("  +  "),mt("cp").textContent=Je(e),mt("cm").textContent="\xD7"+Math.max(1,this.mult+(t?1:0)),mt("ct").style.width=gt(this.timer/2.6,0,1)*100+"%")}},ga=i=>i.toFixed(1).replace(".",",")+" s",V1={r:null,last:-1,acc:0,t:0,on:!1,out:0,msg:0};function W1(i){let t=V1,e=1e9,n=-1,s=null;for(let o of Fe.roads)if(o.id==="kart"||o.id==="cross")for(let l=0;l<o.s.length;l++){let c=o.s[l],h=(c.x-I.x)**2+(c.z-I.z)**2;h<e&&(e=h,n=l,s=o)}let r=Math.sqrt(e)>s.w/2+3.5;if(t.r!==s||r?(t.out+=i,(t.r!==s&&!r||t.out>4)&&Object.assign(t,{r:r?null:s,last:n,acc:0,on:!1,out:0})):t.out=0,t.r===s&&!r&&t.last>=0){let o=s.s.length,l=n-t.last;if(l>o/2&&(l-=o),l<-o/2&&(l+=o),Math.abs(l)>o*.07&&(t.on=!1),t.acc+=l,t.last>o*.8&&n<o*.2&&l>0){if(t.on&&t.acc>o*.9){let c=dt.rec[s.id];dt.pts+=1500,mt("pts").textContent=Je(dt.pts),!c||t.t<c?(dt.rec[s.id]=t.t,Ns(`${s.name}: neue Bestzeit ${ga(t.t)}`)):Ns(`${s.name}: ${ga(t.t)}`),qn(),ve.bank(3e3),s.id==="kart"&&t.t<38&&Ve("kart"),s.id==="cross"&&t.t<80&&Ve("cross")}t.on=!0,t.t=0,t.acc=0}t.last=n}t.on&&(t.t+=i);let a=mt("lap");a.classList.toggle("on",!!t.r),t.r&&(a.textContent=`${t.r.name}  ${t.on?ga(t.t):"\xDCber den Start fahren"}${dt.rec[t.r.id]?"  Best "+ga(dt.rec[t.r.id]):""}`)}var $e={on:0,t:0,msg:0};function X1(i){let t=Math.abs(I.z-Qn.z)<13&&I.x>-235&&I.x<200,e=mt("lap");if(!t||I.crash){$e.on=0;return}if(I.x<-212&&I.speed<.6&&($e.on=1),$e.on===1&&I.x>=-212&&($e.on=2,$e.t=0),$e.on===2&&($e.t+=i,I.x<-216&&($e.on=0),I.x>=188)){$e.on=3;let s=dt.rec.drag,r=Math.round(I.speed*3.6);dt.pts+=1e3,mt("pts").textContent=Je(dt.pts),(!s||$e.t<s)&&(dt.rec.drag=$e.t),qn(),ve.bank(3e3),$e.txt=`400 m: ${$e.t.toFixed(2).replace(".",",")} s mit ${r} km/h`,Ns((!s||$e.t<s?"Neue Bestzeit! ":"")+$e.txt),$e.t<13&&Ve("drag")}e.classList.add("on"),e.textContent=$e.on===1?"Bereit. Vollgas!":$e.on===2?`400 m  ${$e.t.toFixed(1).replace(".",",")} s`:$e.on===3?$e.txt:"Vor der Startlinie stehen bleiben"+(dt.rec.drag?`  Best ${dt.rec.drag.toFixed(2).replace(".",",")} s`:"")}var I0=new kt,q1=new ze,Y1=new hn,K1=new O(1,1,1),Z1=new O;function $1(i){let t=!1;if(Fe.cones.forEach((e,n)=>{if(!e.v)if(!I.crash&&Math.hypot(e.x-I.x-I.fwd().x*.7,e.z-I.z-I.fwd().z*.7)<.75&&I.y<e.y+.5&&I.speed>1.5)e.v=[I.vx*1.1+(Math.random()-.5)*3,1.5+I.speed*.18,I.vz*1.1+(Math.random()-.5)*3],e.r=[0,0,0],e.w=[(Math.random()-.5)*12,3,(Math.random()-.5)*12],e.t=0,ve.thump(.25);else return;if(e.t>4)return;t=!0,e.t+=i,e.v[1]-=9.8*i,e.x+=e.v[0]*i,e.z+=e.v[2]*i,e.y+=e.v[1]*i;let s=Fe.ground(e.x,e.z,!0).h+.06;if(e.y<s){e.y=s,e.v[1]=Math.abs(e.v[1])*.35;for(let r of[0,2])e.v[r]*=1-4*i;for(let r=0;r<3;r++)e.w[r]*=1-5*i}for(let r=0;r<3;r++)e.r[r]+=e.w[r]*i;I0.compose(Z1.set(e.x,e.y,e.z),q1.setFromEuler(Y1.set(...e.r)),K1);for(let r of xa.cones)r.setMatrixAt(n,I0)}),t)for(let e of xa.cones)e.instanceMatrix.needsUpdate=!0}function Mo(i,t){t>(dt.rec[i]||0)&&(dt.rec[i]=t,qn())}function Ve(i){dt.done.includes(i)||(dt.done.push(i),dt.pts+=2500,qn(),Ns("Geschafft: "+qf.find(t=>t[0]===i)[1]),mt("pts").textContent=Je(dt.pts))}var To=[];function Ns(i){To.push(i),To.length===1&&z0()}function z0(){let i=mt("toast");To.length&&(i.textContent=To[0],i.classList.add("on"),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{To.shift(),z0()},250)},2300))}var Io={},rs={},xn=i=>i.code,vi=null,as=0,Yf=0;addEventListener("keydown",i=>{if(Xe!=="load"&&!["INPUT","SELECT"].includes(i.target.tagName)&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","Enter","NumpadEnter"].includes(xn(i))&&!(i.target.tagName==="BUTTON"&&Xe!=="ride")&&i.preventDefault(),!i.repeat)){if(Io[xn(i)]=1,Xe==="garage"){if(zt.on){xn(i)==="Escape"&&mt("back").click();return}xn(i)==="ArrowLeft"&&va(-1),xn(i)==="ArrowRight"&&va(1),xn(i)==="Enter"&&i.target.tagName!=="BUTTON"&&bi();return}Xe==="ride"&&(xn(i)==="KeyR"&&rh(),(xn(i)==="Enter"||xn(i)==="NumpadEnter")&&P0(1),xn(i)==="ShiftRight"&&P0(-1),xn(i)==="KeyG"&&B0(!I.man),xn(i)==="KeyC"&&(si=(si+1)%3),xn(i)==="KeyM"&&q0(),(xn(i)==="Escape"||xn(i)==="KeyP")&&Do(),xn(i)==="KeyH"&&mt("help").classList.toggle("on"))}});addEventListener("keyup",i=>{Io[xn(i)]=0});addEventListener("blur",()=>{for(let i in Io)Io[i]=0});mt("c").addEventListener("pointerdown",i=>{vi={x:i.clientX,y:i.clientY,l:as}});addEventListener("pointermove",i=>{vi&&(as=vi.l-(i.clientX-vi.x)*.006,Yf=2)});addEventListener("pointerup",i=>{vi&&Math.hypot(i.clientX-vi.x,i.clientY-vi.y)<6&&sb(i),vi=null});addEventListener("pointercancel",()=>vi=null);document.querySelectorAll("[data-t]").forEach(i=>{let t=i.dataset.t,e=n=>s=>{if(s.preventDefault(),s.stopPropagation(),rs[t]=n,i.classList.toggle("dn",!!n),n)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0));i.addEventListener("contextmenu",n=>n.preventDefault())});function B0(i){I.man=dt.man=i,I.want=0,qn(),document.body.classList.toggle("man",i),Ns(i?"Selber schalten: Enter rauf, Shift rechts runter":"Automatik")}function P0(i){if(I.spec.auto)return Ns("Die Gelse schaltet von selber");I.man||B0(!0),!I.crash&&(I.want=gt((I.want||0)+i,-5,5))}var L0={};function J1(){let i=l=>Io[l]?1:0,t=Math.max(i("KeyD"),i("ArrowRight"),rs.r||0)-Math.max(i("KeyA"),i("ArrowLeft"),rs.l||0),e=Math.max(i("KeyW"),rs.gas||0),n=Math.max(i("KeyS"),rs.br||0),s=Math.max(i("Space"),rs.rear||0),r=Math.max(i("ArrowDown"),i("ShiftLeft"),rs.back||0)-Math.max(i("ArrowUp"),rs.fw||0),a=i("KeyE")?"super":i("KeyQ")?"nohand":i("KeyF")?"heel":i("KeyX")?"nacnac":rs.trick?"super":"",o=navigator.getGamepads?.()?.[0]||null;if(o){let l=u=>Math.abs(u)<.14?0:u,c=u=>o.buttons[u]?.value||0,h=u=>{let f=c(u)>.5,d=f&&!L0[u];return L0[u]=f,d};t=t||l(o.axes[0]),r=r||l(o.axes[3]||0)||l(o.axes[1]||0)*(I.air?1:0),e=Math.max(e,c(7)),n=Math.max(n,c(6)),s=Math.max(s,c(0)),a||(a=c(2)>.5?"super":c(1)>.5?"nohand":c(3)>.5?"heel":c(5)>.5?"nacnac":""),Xe==="ride"?(h(8)&&rh(),h(9)&&Do(),h(11)&&(si=(si+1)%3)):Xe==="garage"&&(h(14)&&va(-1),h(15)&&va(1),h(0)&&bi())}Kf?Object.assign(tn,Kf):(tn.steer=t,tn.gas=e,tn.brake=n,tn.rear=s,tn.body=gt(r,-1,1),tn.pose=a)}var Kf=null,si=0,Ma=520,Lo=new fe,Ao=new Float32Array(Ma*3),ed=new Float32Array(Ma*4),Zf=new Float32Array(Ma),k0=Array.from({length:Ma},()=>({t:0,v:new O})),$c=0;Lo.setAttribute("position",new jt(Ao,3));Lo.setAttribute("col",new jt(ed,4));Lo.setAttribute("sz",new jt(Zf,1));var nd=new Ks(Lo,new Sn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
}`}));nd.frustumCulled=!1;ri.add(nd);function os(i,t,e,n,s,r,a,o,l,c,h=0){let u=k0[$c],f=$c;u.g=h,$c=($c+1)%Ma,u.t=u.l=c,u.a=o,u.s=l,u.v.set(n,s,r),Ao.set([i,t,e],f*3),ed.set([...a,o],f*4)}function j1(i){for(let t=0;t<Ma;t++){let e=k0[t];if(e.t<=0){Zf[t]=0;continue}e.t-=i;let n=Math.max(0,e.t/e.l);e.v.multiplyScalar(1-(e.g?.4:1.6)*i),e.v.y-=e.g*i,Ao[t*3]+=e.v.x*i,Ao[t*3+1]+=e.v.y*i,Ao[t*3+2]+=e.v.z*i,ed[t*4+3]=e.a*n,Zf[t]=e.g?e.s*(.4+.6*n):e.s*(1+(1-n)*2.6)}for(let t of["position","col","sz"])Lo.attributes[t].needsUpdate=!0;nd.material.uniforms.h.value=ai.domElement.height*.9}var id=700,sh=new fe,H0=new Float32Array(id*12),G0=[];for(let i=0;i<id;i++){let t=i*4;G0.push(t,t+1,t+2,t+1,t+3,t+2)}sh.setAttribute("position",new jt(H0,3));sh.setIndex(G0);var V0=new Qt(sh,new Cn({color:"#111214",transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Le}));V0.frustumCulled=!1;ri.add(V0);var kf=0,Ts=null;function Q1(i){if(!i){Ts=null;return}let t=Math.cos(I.yaw)*.055,e=-Math.sin(I.yaw)*.055,n=I.y+.022,s=[I.x-t,n,I.z-e,I.x+t,n,I.z+e];if(Ts){if(Math.hypot(Ts[0]-s[0],Ts[2]-s[2])<.22)return;Math.hypot(Ts[0]-s[0],Ts[2]-s[2])<4&&(H0.set([...Ts,...s],kf*12),kf=(kf+1)%id,sh.attributes.position.needsUpdate=!0)}Ts=s}var W0;function tb(){let i=W0=document.createElement("canvas"),t=i.width=i.height=1225,e=i.getContext("2d"),n=e.createImageData(t,t),s=En+1,r=Fi/t;for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=l*r-Ot,h=o*r-Ot,u=Fe.terrain(c,h),f=u-Fe.terrain(c-4,h-4),d=Fe.forest(c,h)>.55&&u<150,p=u<Vn||Math.hypot(c-Oe.x,h-Oe.z)<Oe.r*1.5&&u<Oe.y,x=(o*t+l)*4,m=gt(1+f*.1,.6,1.35),g=p?[92,158,188]:u>165?[240,243,246]:u>130?[176,174,168]:d?[126,160,104]:[190,208,146];for(let y=0;y<3;y++)n.data[x+y]=g[y]*(p?1:m);n.data[x+3]=255}e.putImageData(n,0,0);let a=o=>[(o.x+Ot)/r,(o.z+Ot)/r];for(let[o,l]of[[2.2,"#3b3f45"],[0,"#fff"]])for(let c of Fe.roads)e.beginPath(),c.s.forEach((h,u)=>e[u?"lineTo":"moveTo"](...a(h))),c.closed&&e.closePath(),e.lineWidth=c.w/r+1+o,e.strokeStyle=o?l:c.type==="gravel"?"#e6cf9f":c.type==="dirt"?"#b98450":l,e.lineJoin="round",e.stroke();e.fillStyle="#6a6e74",e.fillRect((Zt.x-Zt.w/2+Ot)/r,(Zt.z-Zt.d/2+Ot)/r,Zt.w/r,Zt.d/r),e.fillStyle="#c4161d";for(let o of Fe.ramps)e.save(),e.translate(...a(o)),e.rotate(-o.yaw),e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.fill(),e.restore();e.fillStyle="#7d3b2b";for(let o of Fe.boxes)e.fillRect((o.x+Ot)/r-2.5,(o.z+Ot)/r-2.5,5,5)}function eb(){let i=mt("map"),t=i.getContext("2d"),e=i.width,n=e/360,s=Fi/700;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#b0aea8",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(I.yaw),t.scale(n,n),t.translate(-I.x,-I.z),t.drawImage(W0,-Ot,-Ot,Fi,Fi);for(let r of eh)r.o.visible&&(t.fillStyle="#f0b428",t.strokeStyle="#3a2a00",t.lineWidth=1.5,t.beginPath(),t.arc(r.o.position.x,r.o.position.z,5.5,0,7),t.fill(),t.stroke());t.fillStyle="#1742c8";for(let r of gr)t.fillRect(r.box.x-3,r.box.z-3,6,6);t.restore(),t.fillStyle="#e0141c",t.strokeStyle="#fff",t.lineWidth=e/70,t.beginPath(),t.moveTo(e/2,e/2-e*.055),t.lineTo(e/2+e*.04,e/2+e*.045),t.lineTo(e/2,e/2+e*.02),t.lineTo(e/2-e*.04,e/2+e*.045),t.closePath(),t.stroke(),t.fill()}function Ro(i,t,e=1){let n=1e9,s;for(let r of Fe.roads)for(let a of r.s){let o=Math.hypot(a.x-i,a.z-t);o<n&&(n=o,s=a)}return{x:s.x-s.dz*1.8*e,z:s.z+s.dx*1.8*e,yaw:Math.atan2(-s.dx,-s.dz)}}var ya=!1;function X0(){mt("riderSwitch").textContent=ya?"Fahrer ausblenden":"Fahrer anzeigen",We&&Xe==="garage"&&!zt.on&&(We.r.visible=ya)}mt("riderSwitch").onclick=()=>{ya=!ya,X0()};var _a=mt("family"),Rs=mt("variant"),yr=new Map;for(let[i,[t]]of Object.entries(mi))yr.has(t)||yr.set(t,[]),yr.get(t).push(i);yr.set("Originale",Qf);for(let[i]of yr)_a.add(new Option(i,i));function $f(i){_a.value=mi[i]?.[0]||"Originale",Rs.replaceChildren();for(let t of yr.get(_a.value))Rs.add(new Option(mi[t]?.[1]||ei[t].name,t));Rs.value=i,Rs.disabled=Rs.length<2,mt("bikeIndex").textContent=String(Cs.indexOf(i)+1).padStart(2,"0")+" / "+Cs.length}_a.onchange=()=>{sd(yr.get(_a.value)[0]),_a.blur()};Rs.onchange=()=>{sd(Rs.value),Rs.blur()};function sd(i){$f(i),No(i),I.reset(yi.x,yi.z,yi.yaw)}var nh=i=>i.cc?"gelse"+i.cc:gn(i.id),Is=null;function No(i,t){if(Is=i,$f(i),!Co[i]){mt("shopB").disabled=!0,mt("bt").textContent="Bike wird geladen",ih(i).then(()=>{Is===i&&Xe==="garage"&&No(i)}).catch(()=>{Is===i&&(mt("shopB").disabled=!1,Is=dt.bike,$f(dt.bike),mt("bt").textContent="Laden hat nicht geklappt")});return}mt("shopB").disabled=!1,dt.bike=i,qn(),We&&ri.remove(We.root),We=Co[i],We.r.visible=ya&&!zt.on,ri.add(We.root),zt.try={},zt.draft={},Oi=0,I.spec=Nf(i,pr(dt,i)),I.L=1.485*I.spec.s,I.XF=I.L-.7,ve.setBike(I.spec,nh(I.spec)),Ls(i),mt("bn").textContent=I.spec.name,mt("bx").textContent=I.spec.txt,rd(),zt.on&&Mi(),document.querySelectorAll("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===i))}function rd(){let i=dt.bike,t=I.spec,e=ei[i],n=ve.tn;mt("bt").textContent=`${t.typ}, ${String(t.ps).replace(".",",")} PS`;let s=[["Leistung",t.p/305],["Wendigkeit",{gelse:.95,gams:1,hornisse:.96,krampus:.86,lawine:.74,foehn:.68}[gn(i)]],["Topspeed",Math.min(t.g.at(-1),(t.p*.87/t.c)**(1/3))/54],["Wheelie",{gelse:.35,gams:.5,hornisse:.66,krampus:.78,lawine:.86,foehn:.9}[gn(i)]*Math.min(1.1,t.a/e.a)],["Lautst\xE4rke",{gelse:.42,gams:.42,hornisse:.64,krampus:.68,lawine:.7,foehn:.92}[gn(i)]*n.vol]];mt("bars").innerHTML=s.map(([r,a])=>`<li><span>${r}</span><i><b style="width:${Math.min(100,a*100)}%"></b></i></li>`).join("")}function va(i){zt.on||sd(Cs[(Cs.indexOf(Is||dt.bike)+i+Cs.length)%Cs.length])}var yi={},Hf=0;function Do(){I.man=!!dt.man,Xe==="ride"&&(nb={x:I.x,z:I.z},Xn.act.w&&Xn.end("w",Xn.act.w),Xn.bank()),ah(!1),mt("c2").textContent=Je(dt.coins),Xe="garage",X0(),document.body.className="garage",yi.x===void 0&&Object.assign(yi,Ro(34,160)),I.reset(yi.x,yi.z,yi.yaw),tn.gas=tn.steer=tn.brake=tn.rear=tn.body=0,mt("goals").innerHTML=qf.map(([t,e])=>`<li class="${dt.done.includes(t)?"d":""}">${e}</li>`).join(""),mt("gs").textContent=`${dt.done.length} von ${qf.length}`;let i=dt.rec;mt("rec").innerHTML=[["Punkte",Je(dt.pts)],["Beste Combo",Je(dt.best)],["Wheelie",Je(i.wheelie||0)+" m"],["Geschliffen",Je(i.schliff||0)+" m"],["Sprung",Je(i.sprung||0)+" m"],["Drift",Je(i.drift||0)+" m"],["Glocken",`${dt.bells.length} von 15`],["Kartbahn",i.kart?ga(i.kart):"offen"],["Cross",i.cross?ga(i.cross):"offen"],["400 Meter",i.drag?i.drag.toFixed(2).replace(".",",")+" s":"offen"]].map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}var nb=null;function bi(i){if(Is!==dt.bike){let e=Is;ih(e).then(()=>{Xe==="garage"&&Is===e&&dt.bike===e&&bi(i)}).catch(()=>{});return}ah(!1),We.r.visible=!0,mt("coins").textContent=Je(dt.coins),ve.start(),ve.ready&&ve.ready.then(()=>ve.ignite());let t=i==="park"?{x:Zt.x-52,z:Zt.z-26.5,yaw:-Math.PI/2}:i==="kart"||i==="cross"?(()=>{let e=Fe.roads.find(n=>n.id===i).s.at(i==="kart"?-6:-11);return{x:e.x,z:e.z,yaw:Math.atan2(-e.dx,-e.dz)}})():i==="feld"?{x:-218,z:Qn.z+3,yaw:-Math.PI/2}:i==="ost"?Ro(960,-122):i==="alm"?Ro(15,-350):Ro(-14,154);I.reset(t.x,t.z,t.yaw),Xe="ride",document.body.className="ride",document.activeElement?.blur(),As=null,as=0,Xn.clear(),mt("combo").classList.remove("on","ok","lost"),mt("why").classList.remove("on"),mt("pts").textContent=Je(dt.pts),mt("bells").textContent=dt.bells.length,dt.seen||(dt.seen=1,qn(),mt("help").classList.add("on"),setTimeout(()=>mt("help").classList.remove("on"),9e3))}function rh(){let i=Math.abs(I.x-Zt.x)<Zt.w/2&&Math.abs(I.z-Zt.z)<Zt.d/2?{x:Zt.x-52,z:Zt.z-26.5,yaw:-Math.PI/2}:Ro(I.x,I.z);Xn.lose(),I.reset(i.x,i.z,i.yaw),As=null,mt("why").classList.remove("on")}function q0(){mt("snd").textContent=ve.toggle()?"Ton aus":"Ton an"}mt("go").onclick=()=>bi();mt("go2").onclick=()=>bi("park");mt("go3").onclick=()=>bi("alm");mt("go4").onclick=()=>bi("kart");mt("go5").onclick=()=>bi("cross");mt("go6").onclick=()=>bi("feld");mt("go7").onclick=()=>bi("ost");mt("ql").textContent="Grafik: "+k1[Ps];mt("ql").onclick=()=>{try{localStorage.setItem("gatsch-q",(Ps+1)%3)}catch{}mt("ql").textContent="Wird neu geladen",location.reload()};mt("prev").onclick=()=>va(-1);mt("next").onclick=()=>va(1);mt("menu").onclick=Do;mt("snd").onclick=q0;mt("rst").onclick=rh;mt("cam").onclick=()=>si=(si+1)%3;mt("hb").onclick=()=>mt("help").classList.toggle("on");document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{No(i.dataset.b),I.reset(yi.x,yi.z,yi.yaw)});var Oi=0,zt={on:!1,tab:"teile",try:{},draft:{},area:"main"};function N0(i){if(i<=0)return;dt.coins+=i,qn(),mt("coins").textContent=Je(dt.coins);let t=mt("cplus");t.textContent="+"+i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function Ls(i){let t=Co[i];if(!t)return;let e=pr(dt,i,i===dt.bike?zt.try:null);u0(t,e),h0(t,i,yo(dt,i,i===dt.bike?zt.draft:null),Ps>1),i===dt.bike&&I&&(I.spec=Nf(i,e),ve.setTone(r0(i,e)),ve.spec=I.spec,ve.id!==nh(I.spec)&&ve.setBike(I.spec,nh(I.spec)),mt("bn").textContent=I.spec.name)}function ah(i){zt.on=i,zt.try={},zt.draft={},Oi=0,as=0,I&&(I.thr=0),document.body.classList.toggle("shop",i),We&&(We.r.visible=ya&&!i,Ls(dt.bike),rd(),i&&(Mi(),mt("garage").scrollTop=0))}function ad(i){let t=Co[i];for(let e in xr)if(e.startsWith(i)&&xr[e].userData.src){let n=xr[e];delete xr[e];let s=O0(i)(n.userData.src);t.root.traverse(r=>{r.material===n&&(r.material=s)})}}function Mi(){let i=dt.bike,t=pr(dt,i),e=pr(dt,i,zt.try),n=(r,a)=>r?`${r>0?"+":""}${String(Math.round(r*10)/10).replace(".",",")} ${a}`:"";document.body.classList.toggle("farben",zt.tab==="farben"),mt("c2").textContent=Je(dt.coins),mt("tabT").setAttribute("aria-pressed",zt.tab==="teile"),mt("tabF").setAttribute("aria-pressed",zt.tab==="farben"),We.r.visible=zt.tab==="farben"&&zt.area==="suit";let s="";if(zt.tab==="teile")for(let[r,a,o]of Pf(i)){s+=`<h3>${a}</h3><div class="opts">`;for(let l in o){let[c,,h]=o[l],u=kc(dt,i,r,l),f=Lf(i,r,l),d=_o(i,{...e,[r]:l})-_o(i,{...e,[r]:"S"});s+=`<button data-s="${r}" data-o="${l}" aria-pressed="${e[r]===l}"><b>${c}</b><span>${[h,n(d,"PS")].filter(Boolean).join(". ")||"Wie ab Werk"}</span><em>${t[r]===l?"Montiert":u?"Geh\xF6rt dir":Je(f)+" M\xFCnzen"}</em></button>`}s+="</div>"}else{let r=yo(dt,i,zt.draft),a=Df.filter(c=>ni[i][c[0]]);ni[i][zt.area]||(zt.area="main");let o=r[zt.area],l=(c,h)=>c.toLowerCase()===h.toLowerCase();s+=`<div class="sw">${a.map(([c,h])=>`<button data-a="${c}" aria-pressed="${c===zt.area}"><i style="background:${r[c]}"></i>${h}</button>`).join("")}</div><h3>Farbe f\xFCr: ${Df.find(c=>c[0]===zt.area)[1]}</h3><div class="cols">${[["Original",ni[i][zt.area]],...o0].map(([c,h],u)=>`<button data-h="${h}" data-i="${u}" aria-label="${c}" title="${c}" style="background:${h};color:${parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11>140?"#14161b":"#fff"}" aria-pressed="${l(h,o)&&(!u||!l(h,ni[i][zt.area]))}">${u?"":c}</button>`).join("")}</div><h3>Lack</h3><div class="sw fin">${Object.entries(c0).map(([c,h])=>`<button data-f="${c}" aria-pressed="${r.fin===c}">${h}</button>`).join("")}</div><button id="orig">Alles wieder original</button>`}mt("shopIn").innerHTML=s,ib()}function Y0(){let i=dt.bike;return zt.tab==="farben"?K0().length*l0:Object.entries(zt.try).reduce((t,[e,n])=>t+(kc(dt,i,e,n)?0:Lf(i,e,n)),0)}var K0=()=>{let i=yo(dt,dt.bike);return Object.keys(zt.draft).filter(t=>zt.draft[t].toLowerCase()!==i[t].toLowerCase())};function ib(){let i=Y0(),t=mt("buy"),e=zt.tab==="farben"?K0().length:Object.entries(zt.try).some(([s,r])=>pr(dt,dt.bike)[s]!==r),n=i-dt.coins;t.disabled=!e||n>0,t.textContent=e?n>0?`Dir fehlen ${Je(n)} M\xFCnzen`:i?`Kaufen um ${Je(i)} M\xFCnzen`:zt.tab==="farben"?"Lackieren":"Montieren":zt.tab==="farben"?"Such dir eine Farbe aus":"Such dir ein Teil aus",rd()}function Jf(i){zt.draft[zt.area]=i.toLowerCase(),Ls(dt.bike),zt.area==="suit"&&(clearTimeout(Jf.t),Jf.t=setTimeout(()=>{let t=dt.paint[dt.bike];dt.paint[dt.bike]={...t,suit:i},ad(dt.bike),t?dt.paint[dt.bike]=t:delete dt.paint[dt.bike]},60)),Mi()}mt("shopIn").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.s){pr(dt,dt.bike)[e.s]===e.o?delete zt.try[e.s]:zt.try[e.s]=e.o;let n=mt("garage").scrollTop;Ls(dt.bike),Mi(),mt("garage").scrollTop=n,(e.s==="esd"||e.s==="hdr"||e.s==="map"||e.s==="luft")&&od(),document.querySelector(`[data-s="${e.s}"][data-o="${e.o}"]`)?.focus({preventScroll:!0})}if(e.a){zt.area=e.a;let n=mt("garage").scrollTop;Mi(),mt("garage").scrollTop=n}if(e.h){let n=mt("garage").scrollTop;Jf(e.h),mt("garage").scrollTop=n,document.querySelector(`[data-i="${e.i}"]`)?.focus({preventScroll:!0})}if(e.f&&(zt.draft.fin=e.f,Ls(dt.bike),Mi()),t.id==="orig"){let n=ni[dt.bike];zt.draft={},delete dt.paint[dt.bike],qn(),ad(dt.bike),Ls(dt.bike),Mi(),Po("Originalfarben, kostet nix")}});function sb(i){if(!zt.on||zt.tab!=="farben"||!We)return;let t=new to;ge.updateMatrixWorld(),t.setFromCamera(new Kt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ge);for(let e of t.intersectObject(We.m,!0)){let n=e.object,s=!0;for(;n;n=n.parent)n.visible||(s=!1);if(!s)continue;let r=We.trim?.find(a=>a.m===e.object.material)?.area||f0(e.object.material.name);r&&ni[dt.bike][r]&&(zt.area=r,Mi());return}}function od(){ve.start();let i=()=>{ve.alive||(ve.alive=1),I.thr=0,Oi=3.4};(ve.ready||Promise.resolve()).then(()=>ve.bikeReady).then(i)}function Po(i){mt("note").textContent=i,clearTimeout(Po.t),Po.t=setTimeout(()=>mt("note").textContent="",2600)}mt("buy").onclick=()=>{let i=dt.bike,t=Y0();if(t>dt.coins)return;if(dt.coins-=t,zt.tab==="farben")dt.paint[i]={...dt.paint[i],...zt.draft},zt.draft={},Po("Frisch lackiert");else{dt.own[i]||=[];for(let[n,s]of Object.entries(zt.try))kc(dt,i,n,s)||dt.own[i].push(n+s);dt.fit[i]={...dt.fit[i],...zt.try},zt.try={},Po(t?"Gekauft und montiert":"Montiert"),od()}qn(),t&&ve.bank(3e3),Ls(i);let e=mt("garage").scrollTop;Mi(),mt("garage").scrollTop=e};mt("shopB").onclick=()=>ah(!0);mt("back").onclick=()=>{zt.draft.suit&&(zt.draft={},ad(dt.bike)),ah(!1)};mt("tabT").onclick=()=>{zt.tab="teile",Mi()};mt("tabF").onclick=()=>{zt.tab="farben",Mi()};mt("hear").onclick=od;function rb(i){let t=Xe==="ride"&&!I.crash||Oi>0,e=ve.tn?.pop??1;if((I.spec.pb||I.spec.cc>50)&&t){for(let n of th.step(i,I.thr,I.rpm,I.rpm>.985&&I.thr>.5))if(!(Math.random()>e*1.1)){if(n.v*=.45+.55*Math.min(1.15,e),n.cut){ve.miss=n.cut;continue}dn=Math.max(dn,n.v*.07),ve.crack(n.v*(I.spec.cc?.55:1),n.when),Ui&&(Ui.bang=Math.min(1,Ui.bang+n.v*.2))}}else th.reset();if(gn(I.spec.id)!=="foehn"||!t){ma.reset(),Zc.step(i,We.b,ge);return}for(let n of ma.step(i,I.thr,I.rpm,I.rpm>.985&&I.thr>.5)){if(Math.random()>e*1.1||(n.v*=.45+.55*Math.min(1.15,e),ve.bang(I.spec.flame?n.k:Math.min(n.k,1),n.v),!I.spec.flame))continue;Zc.fire(n.k,n.v),Ui&&(Ui.bang=Math.min(1,Ui.bang+n.k*.16)),n.k&&(dn=Math.max(dn,n.k*.07));let{P:s,D:r}=Zc.tip(We.b);for(let a=0;a<n.k*4;a++){let o=3+Math.random()*6;os(s.x,s.y,s.z,I.vx+r.x*o+(Math.random()-.5)*2.4,r.y*o+(Math.random()-.5)*2,I.vz+r.z*o+(Math.random()-.5)*2.4,[1,.5+Math.random()*.4,.12],1,.018+Math.random()*.02,.12+Math.random()*.22,6)}n.k===2&&os(s.x+r.x*.4,s.y+.1,s.z+r.z*.4,I.vx*.6+r.x*2,.5,I.vz*.6+r.z*2,[.16,.15,.15],.22,.16,.55)}Zc.step(i,We.b,ge)}function ab(){for(let[i,t]of I.ev){if(i==="thump"&&(ve.thump(t),dn=Math.max(dn,t*.5)),(i==="shift"||i==="down"&&I.man)&&ve.shift(),i==="ueberdreht"&&(th.was=ma.was=1,th.over=0,ma.over=ma.cool=0,dn=Math.max(dn,.25+Math.min(t,1)*.35)),gn(I.spec.id)==="foehn"&&(i==="shift"||i==="down")&&ma.shift(i==="shift",I.thr,I.rpm),i==="land"){if(t.vn>2.5){ve.thump(t.vn/10),dn=Math.max(dn,t.vn*.05);for(let e=0;e<12;e++)os(I.x,I.y+.1,I.z,(Math.random()-.5)*6+I.vx*.3,Math.random()*1.6,(Math.random()-.5)*6+I.vz*.3,I.surf==="asphalt"?[.5,.5,.5]:[.45,.36,.22],.35,.3,.7)}Xn.land(t)}if(i==="band"){dn=Math.max(dn,.75*t),We.b.updateWorldMatrix(!0,!1);let e=We.b.localToWorld(jf.set(.15,.83,.72));for(let n=0;n<9*t;n++)os(e.x,e.y,e.z,I.vx*.7+(Math.random()-.5)*1.6,.4+Math.random()*.8,I.vz*.7+(Math.random()-.5)*1.6,[.74,.77,.82],.16,.16,.8)}if(i==="scrape"&&(ve.thump(.35),dn=Math.max(dn,.25)),i==="crash"){ve.crash(),Xn.lose(),dn=1,mt("why").textContent=t,mt("why").classList.add("on");for(let e=0;e<22;e++)os(I.x,I.y+.4,I.z,(Math.random()-.5)*8+I.vx*.4,Math.random()*4,(Math.random()-.5)*8+I.vz*.4,[.42,.38,.3],.5,.4,1.1)}}I.ev.length=0}var As=null;var bo=0,dn=0,So=58,jf=new O,Gf=new O;function ob(i){let t=I.fwd(),e=I.speed;if(Xe==="garage"){Hf+=i;let s=innerWidth<820,r=zt.on&&!vi?I.yaw+(zt.tab==="teile"?1.18:1.5)+as+Math.sin(Hf*.25)*(zt.tab==="teile"?.16:.5):I.yaw+1.98+as*(zt.on?1:0)+Math.sin(Hf*.22)*.4,a=(s?innerWidth<innerHeight*.7?6.6:4.6:3.7)*(zt.on&&zt.tab==="teile"?.82:1),o=I.x+t.x*.75,l=I.z+t.z*.75,c=I.y+(s?innerWidth<innerHeight*.7?-.15:.25:.72);ge.position.set(o+Math.sin(r)*a,I.y+1,l+Math.cos(r)*a),ge.position.y=Math.max(ge.position.y,Fe.ground(ge.position.x,ge.position.z).h+.5),ge.fov=42,ge.updateProjectionMatrix(),ge.lookAt(o,c,l),s?ge.clearViewOffset():ge.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);return}ge.clearViewOffset();let n=I.crash?jf.copy(I.bail.p).lerp(Gf.set(I.x,I.y+.5,I.z),.4):jf.set(I.x+t.x*.6,I.y+.95,I.z+t.z*.6);if(si===2&&!I.crash){We.root.updateWorldMatrix(!0,!0);let s=We.part.head;s.getWorldPosition(Gf),ge.position.copy(Gf),ge.position.y-=.02,ge.position.x+=t.x*.06,ge.position.z+=t.z*.06,s.visible=!1,ge.rotation.set((I.P-I.Ps)*.35+I.Pg*.8-.17-I.stop*.5,I.yaw+as-I.yawV*.02,-I.lean*.55,"YXZ"),So=84}else{We.part.head.visible=!0;let s=e>2.5&&!I.crash?Math.atan2(-I.vx,-I.vz):I.yaw;I.vx*t.x+I.vz*t.z<0&&!I.air&&(s=I.yaw),As===null&&(As=I.yaw,bo=n.y),As+=Math.atan2(Math.sin(s-As),Math.cos(s-As))*Math.min(1,i*(I.air?1.5:4.2)),vi||(Yf-=i,Yf<0&&(as*=1-Math.min(1,i*2.5)));let r=(si?2.9:4.3)+e*.028+(I.air?.9:0),a=gt((e-8)/30,0,1),o=(si?.62:1.12)+(I.air?.35:0)+a*(si?.35:.85),l=As+as;bo+=(n.y-bo)*Math.min(1,i*11);let c=n.x+Math.sin(l)*r,h=n.z+Math.cos(l)*r,u=bo+o;u=Math.max(u,Fe.ground(c,h).h+.55);let f=Fe.tunnelAt(I.x,I.z);if(I.tun=!!f,f){let p=Fe.tunnelAt(c,h);if(p){let x=(c-p.q.x)*-p.q.dz+(h-p.q.z)*p.q.dx,m=p.w-.7,g=gt(x,-m,m)-x;c+=-p.q.dz*g,h+=p.q.dx*g,u=Math.min(u,p.q.h+4.6-Math.abs(gt(x,-m,m))*.35)}}ge.position.set(c,u,h),dn=Math.max(0,dn-i*2.4);let d=dn*.1*(1-.6*gt(e/30,0,1));ge.position.x+=(Math.random()-.5)*d,ge.position.y+=(Math.random()-.5)*d,ge.lookAt(n.x+t.x*(1.2+a*7),bo+.22+a*.25,n.z+t.z*(1.2+a*7)),ge.rotateZ(-I.lean*.1),So+=(58+Math.min(e,45)*.28+(I.band||0)*7+(I.hitT||0)*8-So)*Math.min(1,i*4)}Math.abs(ge.fov-So)>.05&&(ge.fov=So,ge.updateProjectionMatrix())}var Vf={d:0},Wf=0;function lb(i){if(Wf-=i,mt("rpm").style.transform=`scaleX(${gt(I.rpm,0,1)})`,mt("rpm").classList.toggle("red",I.rpm>.93),mt("rpm").classList.toggle("pb",!!I.inBand&&I.rpm<=.93),mt("pbz").style.left=I.spec.pb?I.spec.pb[1]*100+4+"%":"100%",Wf>0)return;Wf=.06,mt("kmh").textContent=Math.round(I.speed*3.6),mt("gear").textContent=I.speed<.4&&!tn.gas&&!I.man?"N":I.gear+1;let t=gt((I.P-I.Ps)/1.6,0,1);mt("bal").classList.toggle("on",t>.07&&I.wh&&!I.air&&!I.crash),mt("ba").style.background=I.scr>0?I.press>.55?"#fff":"#ffd23a":"",mt("bal").classList.toggle("hot",I.press>.55),mt("ba").style.left=gt(t*100,0,100)+"%",eb()}var Xf=0,D0=0,Jc=0,jc=0,Qc=1/120;function Z0(i){if(J1(),Xe==="ride"){tn.pose&&I.air&&(!I.poseK||I.pose<.05)&&(I.poseK=tn.pose);let t=I.air&&tn.pose&&tn.pose===I.poseK;for(I.pose=gt(I.pose+(t?i*5:-i*5.5),0,1),t&&I.pose>.6&&(Xn.pose[I.poseK]=(Xn.pose[I.poseK]||0)+i),!I.air&&I.pose<=0&&(I.poseK=""),Xf+=i;Xf>=Qc;)C0(Qc),I.step(Qc,tn),Xf-=Qc;ab(),Xn.step(i),W1(i),X1(i),I.tun?(Vf.d+=I.speed*i,Vf.d>330&&Ve("tun")):Vf.d=0,Math.hypot(I.x-840,I.z-75)<40&&Ve("ok"),$1(i),I.crash>2.6&&rh();let e=I.speed;e*3.6>=140&&Ve("v"),Math.hypot(I.x-15,I.z+350)<45&&Ve("alm");for(let s of eh)s.o.visible&&Math.hypot(s.o.position.x-I.x,s.o.position.y-I.y-.9,s.o.position.z-I.z)<2.7&&(s.o.visible=!1,dt.bells.push(s.i),dt.pts+=500,qn(),ve.bell(),Ns(`Kuhglocke ${dt.bells.length} von 15`),mt("bells").textContent=dt.bells.length,mt("pts").textContent=Je(dt.pts),dt.bells.length>=15&&Ve("bell"));if(I.scr>.05&&e>2){let s=I.fwd(),r=I.surf==="asphalt"||I.surf==="gravel";for(let a=0;a<(r?10:1);a++){let o=Math.random(),l=2.5+e*.35;r?os(I.tx+(Math.random()-.5)*.14,I.ty+.03,I.tz+(Math.random()-.5)*.14,I.vx*.45-s.x*l*o+(Math.random()-.5)*3,.6+Math.random()*2.6,I.vz*.45-s.z*l*o+(Math.random()-.5)*3,o<.3?[1,.95,.7]:[1,.55+o*.25,.12],1,.028+Math.random()*.035,.25+Math.random()*.5,9):os(I.tx,I.ty+.05,I.tz,I.vx*.2,1,I.vz*.2,[.36,.3,.2],.3,.25,.7)}}let n=!I.air&&!I.crash&&(Math.abs(I.beta)>.14&&e>5||tn.rear&&e>4||I.ov>.12);if(Q1(n&&I.surf==="asphalt"),jc-=i,jc<0&&!I.air&&!I.crash){if(n&&I.surf==="asphalt"&&(I.slideV>3||I.ov>.25))os(I.x,I.y+.1,I.z,I.vx*.2,.5,I.vz*.2,[.72,.73,.75],.2,.28,1),jc=.035;else if(I.surf!=="asphalt"&&e>5){let s=I.fwd();os(I.x,I.y+.1,I.z,-s.x*2+(Math.random()-.5)*2+I.vx*.25,.7+Math.random(),-s.z*2+(Math.random()-.5)*2+I.vz*.25,I.surf==="gravel"?[.62,.55,.42]:[.36,.34,.2],I.surf==="gravel"?.3:.2,.3,.9),jc=.04}}lb(i)}else{if(Oi>0){Oi-=i;let t=3.4-Oi,e=t<.5?1:t<.8?0:t<1.7?1:0;I.thr+=gt(e-I.thr,-i*9,i*7),I.rpm+=((e?1.03:I.spec.idle)-I.rpm)*Math.min(1,i*(e?5:1.9)),Oi<=0&&(Oi=0,I.thr=0)}else I.rpm=I.spec.idle+.015*Math.sin(performance.now()/300);C0(Math.min(i,.05))}for(let t of eh)t.o.rotation.y+=i*1.6,t.o.position.y=t.y+Math.sin(performance.now()/500+t.i)*.12;We.update(i,I,tn,Xe==="garage"||I.speed<.6&&!I.air),ob(i),rb(i),j1(i),F0(I.x,I.y,I.z),xa.lod(ge.position.x,ge.position.z),xa.grass(I.x+I.vx*.5,I.z+I.vz*.5),xa.tick(i),Ui&&Ui.update(i,I,Xe==="ride",S0[nh(I.spec)]*(ve.tn?.vol??1)*(.12+.88*I.thr*I.rpm)*(I.rpm*.6+.4),ge,ve),ve.update(I,Xe==="ride"||Oi>0,i,{helmet:si===2&&Xe==="ride",cam:ge.position,yaw:Math.atan2(-(I.x-ge.position.x),-(I.z-ge.position.z)),cars:gr,cows:Fe.cows,boxes:Fe.boxes})}function $0(i){if(requestAnimationFrame($0),window.__hold)return;let t=(i-D0)/1e3;D0=i;let e=gt(t,.001,.05);t<.2&&(Jc=Jc*.97+t*.03,Jc>.027&&wo>.75&&Xe==="ride"&&(wo=Math.max(.75,wo-.15),ai.setPixelRatio(wo),td(),Jc=.016)),Z0(e),ai.render(ri,ge)}window.__sm={get B(){return I},get world(){return Fe},get leute(){return Ui},getBike:ih,scene:ri,cam:ge,renderer:ai,save:dt,T:Xn,ready:U0,ride:bi,garage:Do,select:No,tick:Z0,set in(i){Kf=i},set cam2(i){si=i},get mode(){return Xe},sound:ve};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
