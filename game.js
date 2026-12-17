(()=>{var li={rr555:["Beta RR 125 2T","555 \xB7 Carbon","Beta-RR-555-Carbon","hornisse","Carbonbirne, kurzer D\xE4mpfer und geteilte Felgen. Kr\xE4ftiger Zweitakter."],rr50:["Beta RR 50","Track \xB7 Original","Beta-RR-50-Track-Original","hornisse","Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf."],radical:["Beta RR 50","Radical Upper Chrome","Beta-RR-50-Track-Radical-Upper-Chrome","hornisse","Verchromter Upper und Carbon-Endtopf. Dreht oben raus l\xE4nger."],voca:["Beta RR 50","VOCA Lower Titan","Beta-RR-50-Track-Voca-Lower","hornisse","Tiefer Titankr\xFCmmer mit blauen Schwei\xDFn\xE4hten und rotem VOCA-Endtopf."],rr125:["Beta RR 125 4T","Wei\xDF \xB7 Serie","Beta-RR-125-Weiss-Serie","gams","Viertakter in Wei\xDF und Rot mit Gussfelgen und Serienanlage."],rr125fmf:["Beta RR 125 4T","Wei\xDF \xB7 Titan + FMF","Beta-RR-125-Weiss-Titan-FMF","gams","Polierter Titankr\xFCmmer und blauer FMF-Endtopf."],puch:["Puch Turbo","Serie","Puch-Turbo-Serie","gelse","Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch."],puchti:["Puch Turbo","Titan Sport","Puch-Turbo-Zweitakt","gelse","Zweitakter mit geschwei\xDFter Titanbirne und mehr Durchzug."],yz429:["Yamaha YZ450F","429 \xB7 Serie","YZ450F-429-Serie","lawine","Blaue 429 mit goldener Gabel und Serienauspuff."],yzfmf:["Yamaha YZ450F","429 \xB7 Titan + FMF","YZ450F-429-Titan-FMF","lawine","Startnummer 429, Titananlage und FMF Factory 4.1."],ruby:["KTM 500 EXC","Ruby \xB7 DBR Titan","EXC-500-Supermoto-v04","foehn","Rotes Chromdekor, geschwei\xDFter DBR-Titankr\xFCmmer und FMF."],midnight:["KTM 500 EXC","Midnight","EXC-500-Supermoto-Midnight","foehn","Dunkles Dekor und blaue Sitzbank auf der 500er."],factory:["KTM 500 EXC","Factory","EXC-500-Supermoto-Factory","foehn","Schwarz und Orange im Factory-Dekor."],classic:["KTM 500 EXC","Classic","EXC-500-Supermoto-Classic","foehn","Klassische orange Verkleidung mit hellem Tank."]},ci=i=>li[i]?.[3]||i,xh=i=>ci(i)==="gelse"?"gelse50":ci(i);function Ad(i){for(let[t,[e,n,s,r,a]]of Object.entries(li)){let o=r==="gelse",c=s.startsWith("Beta"),l=r==="hornisse"&&t!=="rr555",h=o?1.136:c?1.425:1.489,u=i[t]={...i[r],base:r,name:e,variant:n,txt:a,s:h/1.485,r:o?.258:c?.307:.312,rf:o?.258:c?.304:.3,grip:o?[.275,1.027,-.288]:[.338,1.158,c?-.264:-.296],ft:o?[.177,.26,.064]:[.166,.424,.141],sit:o?[-.166,.084,.13]:c?[-.042,.022,-.025]:r==="lawine"?[-.028,.01,-.025]:[.008,.015,-.02],tail:o?[[-.43,.23],[-.377,.49]]:c&&t!=="rr555"?[[-.395,.41],[-.298,.65]]:[[-.3,.65]]};l&&Object.assign(u,{pop:9.4,typ:"Zweitakt \xB7 50 cm\xB3",slip:.42}),t==="rr50"&&(delete u.pb,u.slip=.36),t==="rr555"&&(u.typ="Zweitakt \xB7 125 cm\xB3")}}function Rd(i){let t=ci(i),e=t==="gelse",n=t==="lawine",s=t==="foehn",r=["classic","factory"].includes(i),a=i==="midnight",o=r?"#ff6000":n?"#214de6":a?"#f2f2f2":"#ee1222";return{main:e?"#ebe4d4":t==="gams"?"#fcfcff":a?"#161f35":r?"#ff6000":n?"#234dd2":"#111216",acc:o,seat:e?"#131418":a?"#203779":t==="gams"||t==="hornisse"?"#eb1023":"#19191e",rim:e?"#c3c6c7":"#14161b",suit:e?"#263049":a?"#203777":o}}function Cd(i,t,e,n){if(!i.trim){let s=i.trim=[];i.m.traverse(r=>{if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,""),o=(r.parent?.name||"")+" "+r.name,c;if(/Sella|Sattel|Kunstleder/.test(a)?c="seat":a.includes("Felge")||a==="Leichtmetall"?c="rim":/Elfenbein|Midnight|Racing Orange/.test(a)?c="main":/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(a)?c="acc":a.includes("Yamaha \u2022 Racing Blue")?c=/13/.test(o)?"acc":"main":/11|13|15|16/.test(o)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(a)&&(c="main"),!c)return;let l=r.material=r.material.clone();s.push({m:l,area:c,color:l.color.clone(),rough:l.roughness,metal:l.metalness,coat:l.clearcoat})})}for(let{m:s,area:r,color:a,rough:o,metal:c,coat:l}of i.trim){e[r]===t[r]?s.color.copy(a):s.color.set(e[r]);let h=e.fin==="matt",u=e.fin==="metallic";s.roughness=h?.88:u?.28:o,s.metalness=h?0:u?.72:c,l!==void 0&&(s.clearcoat=n&&!h?u?1:l:0)}}var Vo={key:"dbr",name:"DBR Titan + FMF",price:1350},gg={puchti:{key:"puchti",name:"Titan Sport",price:350},radical:{key:"radical",name:"Radical Upper Chrome",price:450},voca:{key:"voca",name:"VOCA Lower Titan",price:650},rr125fmf:{key:"rr125fmf",name:"Titan + FMF",price:850},yzfmf:{key:"yzfmf",name:"Titan + FMF",price:1150},ruby:Vo,midnight:Vo,factory:Vo,classic:Vo};function Bs(i,t){let e=gg[t];return e&&!i.exhausts?.[e.key]?e:null}function Pd(i,t){let e=Bs(i,t);return!e||!Number.isFinite(i.coins)||i.coins<e.price?!1:(i.exhausts||={},i.coins-=e.price,i.exhausts[e.key]=!0,!0)}function Id(i,t){i.distanceCredit=(i.distanceCredit||0)+t;let e=Math.floor(i.distanceCredit/250);return i.distanceCredit-=e*250,10*e}function Ei(i,t,e,n,s){return{kg:i,area:t,gears:e,eta:n,points:s}}var xg={puch:Ei(56,.59,[25,45],.88,[[1e3,1.5],[2400,2.95],[3500,3.55],[4600,3.21],[5200,2.55]]),puchti:Ei(55,.59,[31,56],.88,[[1100,1.4],[2700,2.8],[4450,3.9],[5700,3.65],[6500,2.8]]),rr50:Ei(93,.545,[17,24,31,37,42,45],.9,[[1250,.75],[3e3,1.42],[4600,1.96],[6e3,1.78],[6700,1.56]]),radical:Ei(92,.59,[27,39,50,62,72,83],.91,[[1450,1.1],[4300,2.7],[6700,3.65],[8200,5.25],[9500,5.05],[10900,3.8]]),voca:Ei(92,.59,[29,42,54,67,78,90],.91,[[1450,1],[4400,2.4],[7200,3.35],[9e3,5.55],[10500,5.15],[11800,3.6]]),rr125:Ei(112,.55,[37,54,71,87,101,115],.91,[[1500,5.4],[4e3,8.5],[6200,10.6],[8e3,12],[9600,11],[11e3,8.6]]),rr555:Ei(105,.59,[51,71,90,110,128,148],1,[[1550,3.9],[4200,6.6],[6600,9.1],[8050,15.7],[9900,20.6],[11e3,20.33],[12100,13.8]]),yz429:Ei(111,.61,[65,88,111,135,162],1,[[1800,21],[3400,33],[5100,40.5],[7200,45.83],[8650,44.5],[9600,41.02],[10800,32]]),exc:Ei(118,.59,[59,84,107,131,155,183],1,[[1550,28.7],[3200,45.2],[5e3,51.5],[7e3,54.3],[8200,49.2],[9450,37.5]]),krampus:Ei(111,.6,[54,78,98,118,138,159],1,[[1300,11],[3100,18],[4900,22],[6500,35],[7400,39.3],[8250,35.5],[9300,22]])},_g={gelse:["puch",1.045],gams:["rr125",.97],hornisse:["rr555",.96],lawine:["yz429",.98],foehn:["exc",1],ruby:["exc",1.055],midnight:["exc",1.055],factory:["exc",1.055],classic:["exc",1.055],yzfmf:["yz429",1.035],rr125fmf:["rr125",1.035]},Ld=Math.PI/30,Nd=.015*9.81;function yg(i,t){let e=i.curve;for(let n=1;n<e.length;n++){let[s,r]=e[n],[a,o]=e[n-1];if(t<=s)return o+(r-o)*Math.max(0,(t-a)/(s-a))}return e.at(-1)[1]}function _h(i,t,e){return yg(i,e)*i.pull[t]}function vg(i){let t=i.g.length-1,e=i.g[t],n=s=>Nd+i.c*s*s+(i.knob?.25:0);for(let s=1e3;s>0;s--){let r=e*s/1e3;if(_h(i,t,i.limit*s/1e3)>=n(r))return Math.round(r*3.6)}return 0}function Wo(i,t,e,n=!1){let[s,r]=_g[i]||[i,1],a=xg[s],o=a.kg+80,c=t.ritz==="K"?.91:t.ritz==="L"?1.08:1,h=s==="puch"||s==="puchti"?{S:1,A:1.26,B:1.47}[t.kit]||1:t.kit==="A"?1.035:1,u=a.points.map(([M,A],R)=>[Math.round(M*h),A*r*e/h*(t.hdr==="B"&&R<a.points.length-2?1.035:1)]),f=u.at(-1)[0],d=a.gears.map(M=>M*c*h/3.6),p=.5*1.225*a.area/o,x=d.map(M=>Ld*f*a.eta/(o*M)),[g,m]=u.reduce((M,A)=>A[1]>M[1]?A:M),y=Math.max(...u.map(([M,A])=>M*A*Ld)),w={curve:u,limit:f,mass:o,c:p,g:d,pull:x,torque:m,rpmPeak:g,rolling:Nd,knob:n,idle:u[0][0]/f,p:y*a.eta/o,ps:Math.round(y/73.549875)/10,a:Math.min(11.5,x[0]*m),red:f.toLocaleString("de-AT")};return w.vmax=vg(w),w}function Xo(i,t,e,n=!1){if(!(e&&!i.crash&&(n||i.rpm>=.984)&&i.thr>.56&&i.shift<=0)){i.cutTimer=0,i.cut=!1;return}i.cutTimer<=0&&(i.cutTimer=.112,i.cutCount++),i.cut=i.cutTimer>.064,i.cutTimer-=t}var wp=0,ru=1,Ep=2;var sr=1,Tp=2,ea=3,Zn=0,mn=1,Pe=2,rr=0,na=1,au=2,ou=3,cu=4,Wc=5;var ar=100,Ap=101,Rp=102,Cp=103,Pp=104,Ip=200,Xc=201,Lp=202,Np=203,lu=204,ro=205,Dp=206,Fp=207,Up=208,Op=209,zp=210,Bp=211,kp=212,Hp=213,Gp=214,yc=0,vc=1,Mc=2,Br=3,bc=4,Sc=5,wc=6,Ec=7,hu=0,Vp=1,Wp=2,Li=0,uu=1,fu=2,du=3,ao=4,pu=5,mu=6,gu=7,qh="attached",Xp="detached",xu=300,or=301,ia=302,qc=303,Yc=304,pi=1e3,Pn=1001,kr=1002,Ze=1003,Kc=1004;var cr=1005;var sn=1006,sa=1007;var $n=1008;var Dn=1009,_u=1010,yu=1011,ra=1012,Zc=1013,mi=1014,Gn=1015,gi=1016,$c=1017,Jc=1018,lr=1020,vu=35902,Mu=35899,bu=1021,Su=1022,Jn=1023,Yi=1026,is=1027,jc=1028,Qc=1029,Ss=1030,tl=1031;var el=1033,oo=33776,co=33777,lo=33778,ho=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,cl=37496,ll=37488,hl=37489,uo=37490,ul=37491,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,xl=37813,_l=37814,yl=37815,vl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,El=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,fo=36285,Il=36286;var Xs=2300,qs=2301,xc=2302,Yh=2303,Kh=2400,Zh=2401,$h=2402,qp=2500;var wu=0,po=1,aa=2,Yp=3200;var Ll=0,Kp=1,ss="",Ye="srgb",An="srgb-linear",za="linear",Ae="srgb";var _c=7680;var Zp=519,$p=512,Jp=513,jp=514,Eu=515,Qp=516,tm=517,Tu=518,Au=519,Ru=35044;var Cu="300 es",Kn=2e3,Hr=2001;function Mg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Gr("canvas");return i.style.display="block",i}var Dd={},Vr=null;function Ba(...i){let t="THREE."+i.shift();Vr?Vr("log",t,...i):console.log(t,...i)}function nm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=nm(i);let t="THREE."+i.shift();if(Vr)Vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=nm(i);let t="THREE."+i.shift();if(Vr)Vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ws(...i){let t=i.join(" ");t in Dd||(Dd[t]=!0,Vt(...i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sm={[yc]:yc,[Mc]:wc,[bc]:bc,[Br]:Sc,[vc]:vc,[wc]:Mc,[Ec]:Ec,[Sc]:Br},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Ua=Math.PI/180,Ys=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function Sg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wg(i,t,e){return i!==t?(e-i)/(t-i):0}function Oa(i,t,e){return(1-e)*i+e*t}function Eg(i,t,e,n){return Oa(i,t,1-Math.exp(-e*n))}function Tg(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function Ag(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pg(i,t){return i+Math.random()*(t-i)}function Ig(i){return i*(.5-Math.random())}function Lg(i){i!==void 0&&(Fd=i);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ng(i){return i*Ua}function Dg(i){return i*Ys}function Fg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Og(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dl={DEG2RAD:Ua,RAD2DEG:Ys,generateUUID:Ni,clamp:ae,euclideanModulo:Pu,mapLinear:Sg,inverseLerp:wg,lerp:Oa,damp:Eg,pingpong:Tg,smoothstep:Ag,smootherstep:Rg,randInt:Cg,randFloat:Pg,randFloatSpread:Ig,seededRandom:Lg,degToRad:Ng,radToDeg:Dg,isPowerOfTwo:Fg,ceilPowerOfTwo:Ug,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Og,normalize:Nu,denormalize:Lu},Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new O,Ud=new ke,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],w=s[4],M=s[7],A=s[2],R=s[5],_=s[8];return r[0]=a*x+o*y+c*A,r[3]=a*g+o*w+c*R,r[6]=a*m+o*M+c*_,r[1]=l*x+h*y+u*A,r[4]=l*g+h*w+u*R,r[7]=l*m+h*M+u*_,r[2]=f*x+d*y+p*A,r[5]=f*g+d*w+p*R,r[8]=f*m+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,e)),this}rotate(t){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new te,Od=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:t,whitePoint:n,transfer:za,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var ce=zg();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wr===void 0&&(wr=Gr("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mh(s[a].image)):r.push(Mh(s[a]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var kg=0,bh=new O,rn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=sn,a=$n,o=Jn,c=Dn,l=i.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ni(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pi:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pi:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=xu;rn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,M=(d+1)/2,A=(m+1)/2,R=(h+f)/4,_=(u+x)/4,b=(p+g)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ac=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hg,t,Gg)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),us.crossVectors(n,Un),us.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),us.crossVectors(n,Un)),us.normalize(),qo.crossVectors(Un,us),s[0]=us.x,s[4]=qo.x,s[8]=Un.x,s[1]=us.y,s[5]=qo.y,s[9]=Un.y,s[2]=us.z,s[6]=qo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],w=n[7],M=n[11],A=n[15],R=s[0],_=s[4],b=s[8],F=s[12],C=s[1],I=s[5],D=s[9],Z=s[13],L=s[2],j=s[6],nt=s[10],Q=s[14],pt=s[3],B=s[7],$=s[11],ut=s[15];return r[0]=a*R+o*C+c*L+l*pt,r[4]=a*_+o*I+c*j+l*B,r[8]=a*b+o*D+c*nt+l*$,r[12]=a*F+o*Z+c*Q+l*ut,r[1]=h*R+u*C+f*L+d*pt,r[5]=h*_+u*I+f*j+d*B,r[9]=h*b+u*D+f*nt+d*$,r[13]=h*F+u*Z+f*Q+d*ut,r[2]=p*R+x*C+g*L+m*pt,r[6]=p*_+x*I+g*j+m*B,r[10]=p*b+x*D+g*nt+m*$,r[14]=p*F+x*Z+g*Q+m*ut,r[3]=y*R+w*C+M*L+A*pt,r[7]=y*_+w*I+M*j+A*B,r[11]=y*b+w*D+M*nt+A*$,r[15]=y*F+w*Z+M*Q+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=c*d-l*f,w=o*d-l*u,M=o*f-c*u,A=a*d-l*h,R=a*f-c*h,_=a*u-o*h;return e*(x*y-g*w+m*M)-n*(p*y-g*A+m*R)+s*(p*w-x*A+m*_)-r*(p*M-x*R+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-n*a,w=e*c-s*a,M=e*l-r*a,A=n*c-s*o,R=n*l-r*o,_=s*l-r*c,b=h*x-u*p,F=h*g-f*p,C=h*m-d*p,I=u*g-f*x,D=u*m-d*x,Z=f*m-d*g,L=y*Z-w*D+M*I+A*C-R*F+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/L;return t[0]=(o*Z-c*D+l*I)*j,t[1]=(s*D-n*Z-r*I)*j,t[2]=(x*_-g*R+m*A)*j,t[3]=(f*R-u*_-d*A)*j,t[4]=(c*C-a*Z-l*F)*j,t[5]=(e*Z-s*C+r*F)*j,t[6]=(g*M-p*_-m*w)*j,t[7]=(h*_-f*M+d*w)*j,t[8]=(a*D-o*C+l*b)*j,t[9]=(n*C-e*D-r*b)*j,t[10]=(p*R-x*M+m*y)*j,t[11]=(u*M-h*R-d*y)*j,t[12]=(o*F-a*I-c*b)*j,t[13]=(e*I-n*F+s*b)*j,t[14]=(x*w-p*A-g*y)*j,t[15]=(h*A-u*w+f*y)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,y=c*l,w=c*h,M=c*u,A=n.x,R=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+M)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(f+m))*R,s[6]=(g+y)*R,s[7]=0,s[8]=(p+w)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),c=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let l=1/a,h=1/o,u=1/c;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Kn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Er=new O,hi=new kt,Hg=new O(0,0,0),Gg=new O(1,1,1),us=new O,qo=new O,Un=new O,Bd=new kt,kd=new ke,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vg=0,Hd=new O,Tr=new ke,ki=new kt,Yo=new O,Aa=new O,Wg=new O,Xg=new ke,Gd=new O(1,0,0),Vd=new O(0,1,0),Wd=new O(0,0,1),Xd={type:"added"},qg={type:"removed"},Ar={type:"childadded",child:null},Sh={type:"childremoved",child:null},Te=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new un,n=new ke,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new te}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Aa,Yo,this.up):ki.lookAt(Yo,Aa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ki),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Te.DEFAULT_UP=new O(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Pu(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.workingToColorSpace(vn.copy(this),t),Math.round(ae(vn.r*255,0,255))*65536+Math.round(ae(vn.g*255,0,255))*256+Math.round(ae(vn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Ye){ce.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Ko);let n=Oa(fs.h,Ko.h,e),s=Oa(fs.s,Ko.s,e),r=Oa(fs.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Lt;Lt.NAMES=rm;var Ha=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new O,Hi=new O,Eh=new O,Gi=new O,Rr=new O,Cr=new O,qd=new O,Th=new O,Ah=new O,Rh=new O,Ch=new Ce,Ph=new Ce,Ih=new Ce,xs=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),Hi.subVectors(n,e),Eh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(Hi),c=ui.dot(Eh),l=Hi.dot(Hi),h=Hi.dot(Eh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),Hi.subVectors(t,e),ui.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),ui.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,n),Cr.subVectors(r,n),Th.subVectors(t,n);let c=Rr.dot(Th),l=Cr.dot(Th);if(c<=0&&l<=0)return e.copy(n);Ah.subVectors(t,s);let h=Rr.dot(Ah),u=Cr.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Rr,a);Rh.subVectors(t,r);let d=Rr.dot(Rh),p=Cr.dot(Rh);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Cr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return qd.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(qd,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ra),$o.subVectors(this.max,Ra),Pr.subVectors(t.a,Ra),Ir.subVectors(t.b,Ra),Lr.subVectors(t.c,Ra),ds.subVectors(Ir,Pr),ps.subVectors(Lr,Ir),ks.subVectors(Pr,Lr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-ks.z,ks.y,ds.z,0,-ds.x,ps.z,0,-ps.x,ks.z,0,-ks.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-ks.y,ks.x,0];return!Lh(e,Pr,Ir,Lr,$o)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,Pr,Ir,Lr,$o))?!1:(Jo.crossVectors(ds,ps),e=[Jo.x,Jo.y,Jo.z],Lh(e,Pr,Ir,Lr,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new O,new O,new O,new O,new O,new O,new O,new O],fi=new O,Zo=new Bn,Pr=new O,Ir=new O,Lr=new O,ds=new O,ps=new O,ks=new O,Ra=new O,$o=new O,Jo=new O,Hs=new O;function Lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hs.fromArray(i,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),l=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qe=new O,jo=new Zt,Kg=0,jt=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var Ga=class extends jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zg=new Bn,Ca=new O,Nh=new O,Mn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(Nh)),this.expandByPoint(Ca.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$g=0,Yn=new kt,Dh=new Te,Nr=new O,On=new Bn,Pa=new Bn,hn=new O,le=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?Va:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(On.min,Pa.min),On.expandByPoint(hn),hn.addVectors(On.max,Pa.max),On.expandByPoint(hn)):(On.expandByPoint(Pa.min),On.expandByPoint(Pa.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)hn.fromBufferAttribute(o,l),c&&(Nr.fromBufferAttribute(t,l),hn.add(Nr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new O,c[F]=new O;let h=new O,u=new O,f=new O,d=new Zt,p=new Zt,x=new Zt,g=new O,m=new O;function y(F,C,I){l[F]=l[C]=l[I]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[F].add(g),o[C].add(g),o[I].add(g),c[F].add(m),c[C].add(m),c[I].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,C=w.length;F<C;++F){let I=w[F],D=I.start,Z=I.count;for(let L=D,j=D+Z;L<j;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new O,A=new O,R=new O,_=new O;function b(F){R.fromBufferAttribute(s,F),_.copy(R);let C=o[F];M.copy(C),M.sub(R.multiplyScalar(R.dot(C))).normalize(),A.crossVectors(_,C);let D=A.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,D)}for(let F=0,C=n.count;F<C;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new jt(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new O,Kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new jt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.data.array)}},Fh=new O,Jg=new O,jg=new te,di=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qg=0,In=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=na,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=ro,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new O,Uh=new O,Qo=new O,tc=new O,_s=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uh.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=tc.dot(this.direction),c=-tc.dot(Qo),l=tc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uh).addScaledVector(Qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,M=Math.abs(c),A=Math.abs(l),R=Math.abs(h),_,b,F,C,I,D,Z,L,j,nt,Q,pt;if(M>=A&&M>=R?(F=c,D=u,j=p,pt=m,c>=0?(_=l,b=h,C=f,I=d,Z=x,L=g,nt=y,Q=w):(_=h,b=l,C=d,I=f,Z=g,L=x,nt=w,Q=y)):A>=R?(F=l,D=f,j=x,pt=y,l>=0?(_=h,b=c,C=d,I=u,Z=g,L=p,nt=w,Q=m):(_=c,b=h,C=u,I=d,Z=p,L=g,nt=m,Q=w)):(F=h,D=d,j=g,pt=w,h>=0?(_=c,b=l,C=u,I=f,Z=p,L=x,nt=m,Q=y):(_=l,b=c,C=f,I=u,Z=x,L=p,nt=y,Q=m)),F===0)return null;let B=_/F,$=b/F,ut=1/F,St=C-B*D,Nt=I-$*D,lt=Z-B*j,xt=L-$*j,Tt=nt-B*pt,At=Q-$*pt,bt=Tt*xt-At*lt,Yt=St*At-Nt*Tt,Se=lt*Nt-xt*St;if(s){if(bt<0||Yt<0||Se<0)return null}else if((bt<0||Yt<0||Se<0)&&(bt>0||Yt>0||Se>0))return null;let Wt=bt+Yt+Se;if(Wt===0)return null;let me=ut*(bt*D+Yt*j+Se*pt);return(Wt>0?me<0:me>0)?null:this.at(me/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kd=new kt,Gs=new _s,ec=new Mn,Zd=new O,nc=new O,ic=new O,sc=new O,Oh=new O,rc=new O,$d=new O,ac=new O,Qt=class extends Te{constructor(t=new le,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Oh.fromBufferAttribute(u,t),a?rc.addScaledVector(Oh,h):rc.addScaledVector(Oh.sub(e),h))}e.add(rc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(ec.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ec,Zd)===null||Gs.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let R=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=oc(this,m,t,n,l,h,u,R,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=oc(this,a,t,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,A=w;M<A;M+=3){let R=M,_=M+1,b=M+2;s=oc(this,m,t,n,l,h,u,R,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,w=g+1,M=g+2;s=oc(this,a,t,n,l,h,u,y,w,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function tx(i,t,e,n,s,r,a,o){let c;if(t.side===mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Zn,o),c===null)return null;ac.copy(o),ac.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ac);return l<e.near||l>e.far?null:{distance:l,point:ac.clone(),object:i}}function oc(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,nc),i.getVertexPosition(c,ic),i.getVertexPosition(l,sc);let h=tx(i,t,e,n,nc,ic,sc,$d);if(h){let u=new O;xs.getBarycoord($d,nc,ic,sc,u),s&&(h.uv=xs.getInterpolatedAttribute(s,o,c,l,u,new Zt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,c,l,u,new Zt)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};xs.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var Ia=new Ce,Jd=new Ce,jd=new Ce,ex=new Ce,Qd=new kt,cc=new O,zh=new Mn,tp=new kt,Bh=new _s,Ki=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cc),this.boundingSphere.expandByPoint(cc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(s),t.ray.intersectsSphere(zh)!==!1&&(tp.copy(s).invert(),Bh.copy(t.ray).applyMatrix4(tp),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,t),jd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jd.getComponent(r);if(a!==0){let o=Jd.getComponent(r);Qd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ex.copy(Ia).applyMatrix4(Qd),a)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},Ci=class extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new kt,nx=new kt,Zi=class i{constructor(t=[],e=[]){this.uuid=Ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:nx;ep.multiplyMatrices(o,e[r]),ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zr(e,t,t,Jn,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Vt("Skeleton: No bone found with UUID:",r),a=new Ci),this.bones.push(a),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},kn=class extends jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new kt,np=new kt,lc=[],ip=new Bn,ix=new kt,La=new Qt,Na=new Mn,Ln=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),ip.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(ip)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Na.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),np.multiplyMatrices(n,Dr),La.matrixWorld=np,La.raycast(t,lc);for(let a=0,o=lc.length;a<o;a++){let c=lc[a];c.instanceId=r,c.object=this,e.push(c)}lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,jc,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Mn,sx=new Zt(.5,.5),hc=new O,ys=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,m-p,A-y).normalize(),s[1].setComponents(l+a,d+h,m+p,A+y).normalize(),s[2].setComponents(l+o,d+u,m+x,A+w).normalize(),s[3].setComponents(l-o,d-u,m-x,A-w).normalize(),n)s[4].setComponents(c,f,g,M).normalize(),s[5].setComponents(l-c,d-f,m-g,A-M).normalize();else if(s[4].setComponents(l-c,d-f,m-g,A-M).normalize(),e===Kn)s[5].setComponents(l+c,d+f,m+g,A+M).normalize();else if(e===Hr)s[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=sx.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new kt,Cc=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vs=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new O,Ic=new O,rp=new kt,Da=new _s,uc=new Mn,kh=new O,ap=new O,Zs=class extends Te{constructor(t=new le,e=new vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Ic.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Ic);t.setAttribute("lineDistance",new Kt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,t.ray.intersectsSphere(uc)===!1)return;rp.copy(s).invert(),Da.copy(t.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),w=fc(this,t,Da,c,m,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=fc(this,t,Da,c,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=fc(this,t,Da,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=fc(this,t,Da,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Pc.fromBufferAttribute(o,s),Ic.fromBufferAttribute(o,r),e.distanceSqToSegment(Pc,Ic,kh,ap)>n)return;kh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:ap.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var op=new O,cp=new O,$s=class extends Zs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)op.fromBufferAttribute(e,s),cp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+op.distanceTo(cp);t.setAttribute("lineDistance",new Kt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Zs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lp=new kt,Jh=new _s,dc=new Mn,pc=new O,Js=class extends Te{constructor(t=new le,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;lp.copy(s).invert(),Jh.copy(t.ray).applyMatrix4(lp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);pc.fromBufferAttribute(u,g),hp(pc,g,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)pc.fromBufferAttribute(u,p),hp(pc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hp(i,t,e,n,s,r,a){let o=Jh.distanceSqToPoint(i);if(o<e){let c=new O;Jh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xa=class extends rn{constructor(t=[],e=or,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},js=class extends rn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends rn{constructor(t,e,n=mi,s,r,a,o=Ze,c=Ze,l,h=Yi,u=1){if(h!==Yi&&h!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends $i{constructor(t,e=mi,n=or,s,r,a=Ze,o=Ze,c,l=Yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(x,g,m,y,w,M,A,R,_,b,F){let C=M/_,I=A/b,D=M/2,Z=A/2,L=R/2,j=_+1,nt=b+1,Q=0,pt=0,B=new O;for(let $=0;$<nt;$++){let ut=$*I-Z;for(let St=0;St<j;St++){let Nt=St*C-D;B[x]=Nt*y,B[g]=ut*w,B[m]=L,l.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[m]=R>0?1:-1,h.push(B.x,B.y,B.z),u.push(St/_),u.push(1-$/b),Q+=1}}for(let $=0;$<b;$++)for(let ut=0;ut<_;ut++){let St=f+ut+j*$,Nt=f+ut+j*($+1),lt=f+(ut+1)+j*($+1),xt=f+(ut+1)+j*$;c.push(St,Nt,xt),c.push(Nt,lt,xt),pt+=6}o.addGroup(d,pt,F),d+=pt,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ka=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=s+1,g=new O,m=new O;for(let y=0;y<=p;y++){let w=0,M=0,A=0,R=0;if(y<=n){let F=y/n,C=F*Math.PI/2;M=-h-t*Math.cos(C),A=t*Math.sin(C),R=-t*Math.cos(C),w=F*u}else if(y<=n+r){let F=(y-n)/r;M=-h+F*e,A=t,R=0,w=u+F*f}else{let F=(y-n-r)/n,C=F*Math.PI/2;M=h+t*Math.sin(C),A=t*Math.cos(C),R=t*Math.sin(C),w=u+f+F*u}let _=Math.max(0,Math.min(1,w/d)),b=0;y===0?b=.5/s:y===p&&(b=-.5/s);for(let F=0;F<=s;F++){let C=F/s,I=C*Math.PI*2,D=Math.sin(I),Z=Math.cos(I);m.x=-A*Z,m.y=M,m.z=A*D,o.push(m.x,m.y,m.z),g.set(-A*Z,R,A*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+b,_)}if(y>0){let F=(y-1)*x;for(let C=0;C<s;C++){let I=F+C,D=F+C+1,Z=y*x+C,L=y*x+C+1;a.push(I,D,Z),a.push(D,L,Z)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ms=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new Zt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function y(){let M=new O,A=new O,R=0,_=(e-t)/n;for(let b=0;b<=r;b++){let F=[],C=b/r,I=C*(e-t)+t;for(let D=0;D<=s;D++){let Z=D/s,L=Z*c+o,j=Math.sin(L),nt=Math.cos(L);A.x=I*j,A.y=-C*n+g,A.z=I*nt,u.push(A.x,A.y,A.z),M.set(j,_,nt).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-C),F.push(p++)}x.push(F)}for(let b=0;b<s;b++)for(let F=0;F<r;F++){let C=x[F][b],I=x[F+1][b],D=x[F+1][b+1],Z=x[F][b+1];(t>0||F!==0)&&(h.push(C,I,Z),R+=3),(e>0||F!==r-1)&&(h.push(I,D,Z),R+=3)}l.addGroup(m,R,0),m+=R}function w(M){let A=p,R=new Zt,_=new O,b=0,F=M===!0?t:e,C=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let I=p;for(let D=0;D<=s;D++){let L=D/s*c+o,j=Math.cos(L),nt=Math.sin(L);_.x=F*nt,_.y=g*C,_.z=F*j,u.push(_.x,_.y,_.z),f.push(0,C,0),R.x=j*.5+.5,R.y=nt*.5*C+.5,d.push(R.x,R.y),p++}for(let D=0;D<s;D++){let Z=A+D,L=I+D;M===!0?h.push(L,L+1,Z):h.push(L+1,L,Z),b+=3}l.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Zt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new kt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Du(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var up=new O,fp=new O,Hh=new Du,Gh=new Du,Vh=new Du,Za=class extends Lc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(fp.subVectors(s[0],s[1]).add(s[0]),l=fp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Hh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),Gh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),Vh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Gh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Vh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Hh.calc(c),Gh.calc(c),Vh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Qs=class i extends le{constructor(t=[new Zt(0,-.5),new Zt(.5,0),new Zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new O,f=new Zt,d=new O,p=new O,x=new O,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let w=n+y*h*s,M=Math.sin(w),A=Math.cos(w);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*A,a.push(u.x,u.y,u.z),f.x=y/e,f.y=R/(t.length-1),o.push(f.x,f.y);let _=c[3*R+0]*M,b=c[3*R+1],F=c[3*R+0]*A;l.push(_,b,F)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let M=w+y*t.length,A=M,R=M+t.length,_=M+t.length+1,b=M+1;r.push(A,R,b),r.push(_,b,R)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let w=0;w<l;w++){let M=w*u-r;p.push(M,-y,0),x.push(0,0,1),g.push(w/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let w=y+l*m,M=y+l*(m+1),A=y+1+l*(m+1),R=y+1+l*m;d.push(w,M,R),d.push(M,A,R)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Jr=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,f=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],w=m/n,M=a+w*o,A=t*Math.cos(M),R=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let F=b/e,C=s+F*r;u.x=-R*Math.cos(C),u.y=A,u.z=R*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(F+_,1-w),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let w=h[m][y+1],M=h[m][y],A=h[m+1][y],R=h[m+1][y+1];(m!==0||a>0)&&d.push(w,M,R),(m!==n-1||c<Math.PI)&&d.push(M,A,R)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ji=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,w=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(m,y,M),c.push(y,w,M)}this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dp(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var am={clone:hr,merge:Sn},ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nc=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},de=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cn=class extends de{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Dc=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fc=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function cx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function pp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function lx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,o=2*e-n;break;case $h:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:a=t,c=2*n-e;break;case $h:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,w=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[l+A]+w*a[c+A]+M*a[u+A];return r}},Oc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},zc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bc=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=d*f+p*2,y=u[m],w=u[m+1],M=t*f+p*2,A=h[M],R=h[M+1],_=ux(n,e,y,A,s);r[p]=om(_,x,w,R,g)}return r}};function om(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ux(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=om(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=hx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case qs:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(gp(this.settings.inTangents,t),gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&bg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=qs;var ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Xs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var Qi=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Qi.prototype.ValueTypeName="number";var kc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ke.slerpFlat(r,0,a,l-o,a,l,c);return r}},ts=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Nn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Xs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};bs.prototype.ValueTypeName="vector";var Ja=class{constructor(t="",e=-1,n=[],s=qp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(dx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=cx(c);c=pp(c,1,h),l=pp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Qi(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function fx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return $a;case"quaternion":return ts;case"bool":case"boolean":return ji;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=fx(i.type);if(i.times===void 0){let n=[],s=[];lx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Fa(i.settings)&&(e.settings={inTangents:gs(i.settings.inTangents,Float32Array),outTangents:gs(i.settings.outTangents,Float32Array)}),e}var Ai={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Hc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cm=new Hc,Ii=class{constructor(t){this.manager=t!==void 0?t:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},jh=class extends Error{constructor(t,e){super(t),this.response=e}},jr=class extends Ii{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ai.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Xi[t]!==void 0){Xi[t].push({onLoad:e,onProgress:n,onError:s});return}Xi[t]=[],Xi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Xi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:w,value:M})=>{if(w)m.close();else{x+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let R=0,_=h.length;R<_;R++){let b=h[R];b.onProgress&&b.onProgress(A)}m.enqueue(M),y()}},w=>{m.error(w)})}}});return new Response(g)}else throw new jh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ai.add(`file:${t}`,l);let h=Xi[t];delete Xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Xi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Xi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,Gc=class extends Ii{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Fr.get(a);u===void 0&&(u=[],Fr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Gr("img");function c(){h(),e&&e(this);let u=Fr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Ai.remove(`image:${t}`);let f=Fr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var tr=class extends Ii{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new Gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},er=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ja=class extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new kt,_p=new O,yp=new O,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mc=new O,gc=new ke,Ti=new O,Qa=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mc,gc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(mc,gc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new O,vp=new Zt,Mp=new Zt,nn=class extends Qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,vp,Mp),e.subVectors(Mp,vp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Qr{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ys*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},to=class extends er{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},tu=class extends Qr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},nr=class extends Qa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends Qr{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ns=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},no=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xh=new WeakMap,io=class extends Ii{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{Xh.has(a)===!0?(s&&s(Xh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Xh.set(c,l),Ai.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ai.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=-90,Or=1,ta=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ur,Or,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ur,Or,t,e);r.layers=this.layers,this.add(r);let a=new nn(Ur,Or,t,e);a.layers=this.layers,this.add(a);let o=new nn(Ur,Or,t,e);o.layers=this.layers,this.add(o);let c=new nn(Ur,Or,t,e);c.layers=this.layers,this.add(c);let l=new nn(Ur,Or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vc=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",px=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",mx="[^"+Uu.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",Ou),xx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),vx=new RegExp("^"+gx+xx+_x+yx+"$"),Mx=["material","materials","bones","map"],nu=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=nu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);var bp=new kt,so=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,n=[]){return iu(t,this,n,e),n.sort(Sp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)iu(t[s],this,n,e);return n.sort(Sp),n}};function Sp(i,t){return i.distance-t.distance}function iu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)iu(r[a],t,e,!0)}}var su=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function zu(i,t,e,n){let s=bx(n);switch(e){case bu:return i*t;case jc:return i*t/s.components*s.byteLength;case Qc:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case oo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case al:case ol:case ll:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cl:case uo:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bx(i){switch(i){case Dn:case _u:return{byteLength:1,components:1};case ra:case yu:case gi:return{byteLength:2,components:1};case $c:case Jc:return{byteLength:2,components:4};case mi:case Zc:case Gn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wx(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tx=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ix=`#ifdef USE_AOMAP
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
#endif`,Lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Bx=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kx=`#define PI 3.141592653589793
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
} // validated`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t_="gl_FragColor = linearToOutputTexel( gl_FragColor );",e_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u_=`#ifdef USE_GRADIENTMAP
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
}`,f_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M_=`PhysicalMaterial material;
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
#endif`,b_=`uniform sampler2D dfgLUT;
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
}`,S_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,B_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,my=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform float backgroundBlurriness;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`#include <common>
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
}`,Iy=`#if DEPTH_PACKING == 3200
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
}`,Ly=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,By=`uniform vec3 diffuse;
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
}`,ky=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Jy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Ex,alphahash_pars_fragment:Tx,alphamap_fragment:Ax,alphamap_pars_fragment:Rx,alphatest_fragment:Cx,alphatest_pars_fragment:Px,aomap_fragment:Ix,aomap_pars_fragment:Lx,batching_pars_vertex:Nx,batching_vertex:Dx,begin_vertex:Fx,beginnormal_vertex:Ux,bsdfs:Ox,iridescence_fragment:zx,bumpmap_pars_fragment:Bx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Vx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:qx,color_vertex:Yx,common:Kx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:$x,displacementmap_vertex:Jx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:t_,colorspace_pars_fragment:e_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:s_,envmap_pars_vertex:r_,envmap_physical_pars_fragment:g_,envmap_vertex:a_,fog_vertex:o_,fog_pars_vertex:c_,fog_fragment:l_,fog_pars_fragment:h_,gradientmap_pars_fragment:u_,lightmap_pars_fragment:f_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:x_,lights_toon_pars_fragment:__,lights_phong_fragment:y_,lights_phong_pars_fragment:v_,lights_physical_fragment:M_,lights_physical_pars_fragment:b_,lights_fragment_begin:S_,lights_fragment_maps:w_,lights_fragment_end:E_,lightprobes_pars_fragment:T_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:R_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:P_,map_fragment:I_,map_pars_fragment:L_,map_particle_fragment:N_,map_particle_pars_fragment:D_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:U_,morphinstance_vertex:O_,morphcolor_vertex:z_,morphnormal_vertex:B_,morphtarget_pars_vertex:k_,morphtarget_vertex:H_,normal_fragment_begin:G_,normal_fragment_maps:V_,normal_pars_fragment:W_,normal_pars_vertex:X_,normal_vertex:q_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:J_,opaque_fragment:j_,packing:Q_,premultiplied_alpha_fragment:ty,project_vertex:ey,dithering_fragment:ny,dithering_pars_fragment:iy,roughnessmap_fragment:sy,roughnessmap_pars_fragment:ry,shadowmap_pars_fragment:ay,shadowmap_pars_vertex:oy,shadowmap_vertex:cy,shadowmask_pars_fragment:ly,skinbase_vertex:hy,skinning_pars_vertex:uy,skinning_vertex:fy,skinnormal_vertex:dy,specularmap_fragment:py,specularmap_pars_fragment:my,tonemapping_fragment:gy,tonemapping_pars_fragment:xy,transmission_fragment:_y,transmission_pars_fragment:yy,uv_pars_fragment:vy,uv_pars_vertex:My,uv_vertex:by,worldpos_vertex:Sy,background_vert:wy,background_frag:Ey,backgroundCube_vert:Ty,backgroundCube_frag:Ay,cube_vert:Ry,cube_frag:Cy,depth_vert:Py,depth_frag:Iy,distance_vert:Ly,distance_frag:Ny,equirect_vert:Dy,equirect_frag:Fy,linedashed_vert:Uy,linedashed_frag:Oy,meshbasic_vert:zy,meshbasic_frag:By,meshlambert_vert:ky,meshlambert_frag:Hy,meshmatcap_vert:Gy,meshmatcap_frag:Vy,meshnormal_vert:Wy,meshnormal_frag:Xy,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:Ky,meshphysical_frag:Zy,meshtoon_vert:$y,meshtoon_frag:Jy,points_vert:jy,points_frag:Qy,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},Ct={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Fi={basic:{uniforms:Sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Sn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Sn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Sn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Sn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Sn([Ct.points,Ct.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Sn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Sn([Ct.common,Ct.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Sn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Sn([Ct.sprite,Ct.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Sn([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Sn([Ct.lights,Ct.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Fi.physical={uniforms:Sn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Fl={r:0,b:0,g:0},sv=new kt,Im=new te;Im.set(-1,0,0,0,1,0,0,0,1);function rv(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(y){let w=!1,M=d(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,w){let M=d(w);M&&M.isCubeTexture?(l===void 0&&(l=new Qt(new $e(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:hr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Im),l.material.toneMapped=ce.getTransfer(M.colorSpace)!==Ae,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qt(new fn(2,2),new bn({name:"BackgroundMaterial",uniforms:hr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ce.getTransfer(M.colorSpace)!==Ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,w){y.getRGB(Fl,Fu(i)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,w,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function av(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,D,Z,L,j){let nt=!1,Q=u(I,L,Z,D);r!==Q&&(r=Q,l(r.object)),nt=d(I,L,Z,j),nt&&p(I,L,Z,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,M(I,D,Z,L),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,D,Z,L){let j=L.wireframe===!0,nt=n[D.id];nt===void 0&&(nt={},n[D.id]=nt);let Q=I.isInstancedMesh===!0?I.id:0,pt=nt[Q];pt===void 0&&(pt={},nt[Q]=pt);let B=pt[Z.id];B===void 0&&(B={},pt[Z.id]=B);let $=B[j];return $===void 0&&($=f(c()),B[j]=$),$}function f(I){let D=[],Z=[],L=[];for(let j=0;j<e;j++)D[j]=0,Z[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Z,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,D,Z,L){let j=r.attributes,nt=D.attributes,Q=0,pt=Z.getAttributes();for(let B in pt)if(pt[B].location>=0){let ut=j[B],St=nt[B];if(St===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;Q++}return r.attributesNum!==Q||r.index!==L}function p(I,D,Z,L){let j={},nt=D.attributes,Q=0,pt=Z.getAttributes();for(let B in pt)if(pt[B].location>=0){let ut=nt[B];ut===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor));let St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),j[B]=St,Q++}r.attributes=j,r.attributesNum=Q,r.index=L}function x(){let I=r.newAttributes;for(let D=0,Z=I.length;D<Z;D++)I[D]=0}function g(I){m(I,0)}function m(I,D){let Z=r.newAttributes,L=r.enabledAttributes,j=r.attributeDivisors;Z[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),j[I]!==D&&(i.vertexAttribDivisor(I,D),j[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let Z=0,L=D.length;Z<L;Z++)D[Z]!==I[Z]&&(i.disableVertexAttribArray(Z),D[Z]=0)}function w(I,D,Z,L,j,nt,Q){Q===!0?i.vertexAttribIPointer(I,D,Z,j,nt):i.vertexAttribPointer(I,D,Z,L,j,nt)}function M(I,D,Z,L){x();let j=L.attributes,nt=Z.getAttributes(),Q=D.defaultAttributeValues;for(let pt in nt){let B=nt[pt];if(B.location>=0){let $=j[pt];if($===void 0&&(pt==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),pt==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let ut=$.normalized,St=$.itemSize,Nt=t.get($);if(Nt===void 0)continue;let lt=Nt.buffer,xt=Nt.type,Tt=Nt.bytesPerElement,At=xt===i.INT||xt===i.UNSIGNED_INT||$.gpuType===Zc;if($.isInterleavedBufferAttribute){let bt=$.data,Yt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Se=$.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Wt=0;Wt<B.locationSize;Wt++)m(B.location+Wt,bt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Wt=0;Wt<B.locationSize;Wt++)g(B.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Wt=0;Wt<B.locationSize;Wt++)w(B.location+Wt,St/B.locationSize,xt,ut,Yt*Tt,(Se+St/B.locationSize*Wt)*Tt,At)}else{if($.isInstancedBufferAttribute){for(let bt=0;bt<B.locationSize;bt++)m(B.location+bt,$.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let bt=0;bt<B.locationSize;bt++)g(B.location+bt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let bt=0;bt<B.locationSize;bt++)w(B.location+bt,St/B.locationSize,xt,ut,St*Tt,St/B.locationSize*bt*Tt,At)}}else if(Q!==void 0){let ut=Q[pt];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(B.location,ut);break;case 3:i.vertexAttrib3fv(B.location,ut);break;case 4:i.vertexAttrib4fv(B.location,ut);break;default:i.vertexAttrib1fv(B.location,ut)}}}}y()}function A(){F();for(let I in n){let D=n[I];for(let Z in D){let L=D[Z];for(let j in L){let nt=L[j];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete L[j]}}delete n[I]}}function R(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let Z in D){let L=D[Z];for(let j in L){let nt=L[j];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete L[j]}}delete n[I.id]}function _(I){for(let D in n){let Z=n[D];for(let L in Z){let j=Z[L];if(j[I.id]===void 0)continue;let nt=j[I.id];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete j[I.id]}}}function b(I){for(let D in n){let Z=n[D],L=I.isInstancedMesh===!0?I.id:0,j=Z[L];if(j!==void 0){for(let nt in j){let Q=j[nt];for(let pt in Q)h(Q[pt].object),delete Q[pt];delete j[nt]}delete Z[L],Object.keys(Z).length===0&&delete n[D]}}}function F(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function ov(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==Gn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:R}}function lv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new di,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,w=y*4,M=m.clippingState||null;c.value=M,M=h(p,f,w,d);for(let A=0;A!==w;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=d;w!==x;++w,M+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var xo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:rr});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=sn),new ta(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lm=256,hv=3,uv=20,Lm=256,Nm=16,fv=3,dv=new O,pv=new Lt,ca=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new Qt(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(pv));let g=new ta(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lm,Iu(t))}_fromTexture(t,e){t.mapping===or||t.mapping===ia?this._setSize(t.image.length===0?lm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hm(t,!1,!1),n=Math.log2(t)-hv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===or||t.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=fm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=um()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-fv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Lm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hm(i,t,e){return new xo(i,{minFilter:$n,generateMipmaps:t,type:gi,colorSpace:An,depthBuffer:e})}function _o(i,t,e){return new bn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:mn,blending:rr,depthTest:!1,depthWrite:!1})}function mv(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lm}u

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
	`)}function gv(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function xv(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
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
	`)}function um(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fm(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _v(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qc||d===Yc)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new xo(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===qc||d===Yc,x=d===or||d===ia;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ca(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new ca(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===qc?f.mapping=or:d===Yc&&(f.mapping=ia),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ws("WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?Va:Ga,M=new w(Math.ceil(y/3)*6,1),A=M.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,F=0;b<y;b+=3){let C=_[b+0],I=_[b+1],D=_[b+2];A[F++]=C,A[F++]=I,A[F++]=I,A[F++]=D,A[F++]=D,A[F++]=C}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){let F=_+0,C=_+1,I=_+2;A[b++]=F,A[b++]=C,A[b++]=C,A[b++]=I,A[b++]=I,A[b++]=F}}M.version=m;let R=r.get(p);R&&t.remove(R),r.set(p,M)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Mv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function bv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*A*4*u),_=new ka(R,M,A,u);_.type=Gn,_.needsUpdate=!0;let b=w*4;for(let C=0;C<u;C++){let I=g[C],D=m[C],Z=y[C],L=M*A*4*C;for(let j=0;j<I.count;j++){let nt=j*b;d===!0&&(s.fromBufferAttribute(I,j),R[L+nt+0]=s.x,R[L+nt+1]=s.y,R[L+nt+2]=s.z,R[L+nt+3]=0),p===!0&&(s.fromBufferAttribute(D,j),R[L+nt+4]=s.x,R[L+nt+5]=s.y,R[L+nt+6]=s.z,R[L+nt+7]=0),x===!0&&(s.fromBufferAttribute(Z,j),R[L+nt+8]=s.x,R[L+nt+9]=s.y,R[L+nt+10]=s.z,R[L+nt+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Zt(M,A)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ev={[uu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Tv(i,t,e,n,s,r){let a=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new le;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,u),d=new nr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,w=[],M=!1;this.setSize=function(A,R){a.setSize(A,R),o!==null&&o.setSize(A,R),c!==null&&c.setSize(A,R);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(A,R)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let R=a.width,_=a.height;w.length>0&&o===null&&(o=new zn(R,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new zn(R,_,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new $i(R,_),r===!0&&(l.format=is,l.type=lr)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<w.length;F++){let C=w[F];C.setSize&&C.setSize(R,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(A,R){if(g||A.toneMapping===Li&&w.length===0)return!1;if(y=R,R!==null){let _=R.width,b=R.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(A,R){A.toneMapping=m,g=!0;let _=a,b=o;for(let F=0;F<w.length;F++){let C=w[F];C.enabled!==!1&&(C.render(A,b,_,R),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,u.defines={},ce.getTransfer(p)===Ae&&(u.defines.SRGB_TRANSFER="");let F=Ev[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Dm=new rn,Fm=new $i(1,1),Um=new qa(1),Om=new ka,zm=new Rc,Bm=new Xa,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),on(e,n)}}function Lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;gm.set(n),i.uniformMatrix3fv(this.addr,!1,gm),on(e,n)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,n))return;mm.set(n),i.uniformMatrix4fv(this.addr,!1,mm),on(e,n)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function Bl(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(Fm):r=Dm,e.setTexture2D(t||r,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zm,s)}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Um):r=Bm,e.setTextureCube(t||r,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Om,s)}function qv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Nv;case 5124:case 35670:return Dv;case 35667:case 35671:return Fv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return Bv;case 36295:return kv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(i,t){i.uniform1fv(this.addr,t)}function Kv(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function Zv(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function $v(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function Jv(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jv(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qv(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tM(i,t){i.uniform1iv(this.addr,t)}function eM(i,t){i.uniform2iv(this.addr,t)}function nM(i,t){i.uniform3iv(this.addr,t)}function iM(i,t){i.uniform4iv(this.addr,t)}function sM(i,t){i.uniform1uiv(this.addr,t)}function rM(i,t){i.uniform2uiv(this.addr,t)}function aM(i,t){i.uniform3uiv(this.addr,t)}function oM(i,t){i.uniform4uiv(this.addr,t)}function cM(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bl(Fm):a=Dm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lM(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zm,r[a])}function hM(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bl(Um):a=Bm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function uM(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Om,r[a])}function fM(i){switch(i){case 5126:return Yv;case 35664:return Kv;case 35665:return Zv;case 35666:return $v;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qv(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fM(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function _m(i,t){i.seq.push(t),i.map[t.id]=t}function dM(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_m(e,l===void 0?new Hu(o,i,t):new Gu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vu(o),_m(e,u)),e=u}}}var oa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);dM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ym(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pM=37297,mM=0;function gM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vm=new te;function xM(i){ce._getMatrix(vm,ce.workingColorSpace,i);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gM(i.getShaderSource(t),o)}else return r}function _M(i,t){let e=xM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yM={[uu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[ao]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function vM(i,t){let e=yM[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new O;function MM(){ce.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function SM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function go(i){return i!==""}function bm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(EM,TM)}function TM(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(i){return i.replace(AM,RM)}function RM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var CM={[sr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function PM(i){return CM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IM={[ia]:"ENVMAP_MODE_REFRACTION"};function LM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":IM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Wp]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":NM[i.combine]||"ENVMAP_BLENDING_NONE"}function FM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=PM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LM(e),u=DM(e),f=bM(e),d=SM(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),g.length>0&&(g+=`
`)):(x=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),g=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?oe.tonemapping_pars_fragment:"",e.toneMapping!==Li?vM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),MM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),a=Wu(a),a=bm(a,e),a=Sm(a,e),o=Wu(o),o=bm(o,e),o=Sm(o,e),a=wm(a),o=wm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,w=m+g+o,M=ym(s,s.VERTEX_SHADER,y),A=ym(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(A)||"",L=I.trim(),j=D.trim(),nt=Z.trim(),Q=!0,pt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let B=Mm(s,M,"vertex"),$=Mm(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+$)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(j===""||nt==="")&&(pt=!1);pt&&(C.diagnostics={runnable:Q,programLog:L,vertexShader:{log:j,prefix:x},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(M),s.deleteShader(A),_=new oa(s,p),b=wM(s,p)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,pM)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var UM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=UM++,this.code=t,this.usedTimes=0}};function OM(i){return i===Ss||i===uo||i===fo}function zM(i,t,e,n,s,r){let a=new Xr,o=new Xu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,F,C,I,D){let Z=C.fog,L=I.geometry,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Q=t.get(_.envMap||j,nt),pt=f[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=$!==void 0?$.length:0,St=0;L.morphAttributes.position!==void 0&&(St=1),L.morphAttributes.normal!==void 0&&(St=2),L.morphAttributes.color!==void 0&&(St=3);let Nt,lt,xt,Tt;if(pt){let Rt=Fi[pt];Nt=Rt.vertexShader,lt=Rt.fragmentShader}else{Nt=_.vertexShader,lt=_.fragmentShader;let Rt=o.getVertexShaderStage(_),Re=o.getFragmentShaderStage(_);o.update(_,Rt,Re),xt=Rt.id,Tt=Re.id}let At=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Yt=I.isInstancedMesh===!0,Se=I.isBatchedMesh===!0,Wt=!!_.map,me=!!_.matcap,ve=!!Q,ee=ve&&Q.isPMREMTexture===!0,qe=!!_.aoMap,Be=!!_.lightMap,Pt=!!_.bumpMap&&_.wireframe===!1,Xt=!!_.normalMap,Me=!!_.displacementMap,ge=!!_.emissiveMap,we=!!_.metalnessMap,fe=!!_.roughnessMap,k=_.anisotropy>0,S=_.clearcoat>0,J=_.diffuseRoughness>0,Y=_.dispersion>0,K=_.retroreflectivity>0,H=_.iridescence>0,X=_.sheen>0,V=_.transmission>0,st=k&&!!_.anisotropyMap,E=S&&!!_.clearcoatMap,v=S&&!!_.clearcoatNormalMap,U=S&&!!_.clearcoatRoughnessMap,et=J&&!!_.diffuseRoughnessMap,q=H&&!!_.iridescenceMap,at=H&&!!_.iridescenceThicknessMap,ft=X&&!!_.sheenColorMap,G=X&&!!_.sheenRoughnessMap,W=!!_.specularMap,gt=!!_.specularColorMap,N=!!_.specularIntensityMap,ct=V&&!!_.transmissionMap,rt=V&&!!_.thicknessMap,vt=!!_.gradientMap,_t=!!_.alphaMap,Mt=_.alphaTest>0,Bt=!!_.alphaHash,re=!!_.extensions,yt=Li;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(yt=i.toneMapping);let qt=ee?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,se={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:lt,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Se,batchingColor:Se&&I._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&I.instanceColor!==null,instancingMorph:Yt&&I.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Wt,matcap:me,envMap:ve,envMapMode:ve&&Q.mapping,envMapPMREM:ee,envMapMaxLod:ee?qt.length-1:null,envMapSize:ee?qt[0].width:null,aoMap:qe,lightMap:Be,bumpMap:Pt,normalMap:Xt,displacementMap:Me,emissiveMap:ge,normalMapObjectSpace:Xt&&_.normalMapType===Kp,normalMapTangentSpace:Xt&&_.normalMapType===Ll,packedNormalMap:Xt&&_.normalMapType===Ll&&OM(_.normalMap.format),metalnessMap:we,roughnessMap:fe,anisotropy:k,anisotropyMap:st,clearcoat:S,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:J,diffuseRoughnessMap:et,dispersion:Y,retroreflection:K,iridescence:H,iridescenceMap:q,iridescenceThicknessMap:at,sheen:X,sheenColorMap:ft,sheenRoughnessMap:G,specularMap:W,specularColorMap:gt,specularIntensityMap:N,transmission:V,transmissionMap:ct,thicknessMap:rt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===na&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Bt,combine:_.combine,mapUv:Wt&&d(_.map.channel),aoMapUv:qe&&d(_.aoMap.channel),lightMapUv:Be&&d(_.lightMap.channel),bumpMapUv:Pt&&d(_.bumpMap.channel),normalMapUv:Xt&&d(_.normalMap.channel),displacementMapUv:Me&&d(_.displacementMap.channel),emissiveMapUv:ge&&d(_.emissiveMap.channel),metalnessMapUv:we&&d(_.metalnessMap.channel),roughnessMapUv:fe&&d(_.roughnessMap.channel),anisotropyMapUv:st&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:G&&d(_.sheenRoughnessMap.channel),specularMapUv:W&&d(_.specularMap.channel),specularColorMapUv:gt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:ct&&d(_.transmissionMap.channel),thicknessMapUv:rt&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xt||k),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Wt||_t),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Wt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:ge&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)b.push(F),b.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=f[_.type],F;if(b){let C=Fi[b];F=am.clone(C.uniforms)}else F=_.uniforms;return F}function w(_,b){let F=h.get(b);return F!==void 0?++F.usedTimes:(F=new FM(i,b,_,s),l.push(F),h.set(b,F)),F}function M(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:R}}function BM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function c(f,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let w=o(f,d,p,x,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function l(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||kM),n.length>1&&n.sort(d||Tm),s.length>1&&s.sort(d||Tm)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function HM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Am,i.set(n,[a])):s>=r.length?(a=new Am,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function GM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function VM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var WM=0;function XM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qM(i){let t=new GM,e=VM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new kt,a=new kt;function o(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,w=0,M=0,A=0,R=0,_=0,b=0,F=0,C=0;l.sort(XM);for(let D=0,Z=l.length;D<Z;D++){let L=l[D],j=L.color,nt=L.intensity,Q=L.distance,pt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?pt=L.shadow.map.texture:pt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=j.r*nt,u+=j.g*nt,f+=j.b*nt;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],nt);C++}else if(L.isSunLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,ut=e.get(L);ut.shadowIntensity=$.intensity,ut.shadowBias=$.bias,ut.shadowNormalBias=$.normalBias,ut.shadowRadius=$.radius,ut.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[p]=ut,n.sunShadowMap[p]=pt;let St=$.getViewportCount();for(let Nt=0;Nt<St;Nt++)n.sunShadowMatrix[x+Nt]=$.getMatrix(Nt),n.sunShadowCascade[x+Nt]=$._cascadeData[Nt];x+=St,p++}n.sun[d]=B,d++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,ut=e.get(L);ut.shadowIntensity=$.intensity,ut.shadowBias=$.bias,ut.shadowNormalBias=$.normalBias,ut.shadowRadius=$.radius,ut.shadowMapSize=$.mapSize,n.directionalShadow[g]=ut,n.directionalShadowMap[g]=pt,n.directionalShadowMatrix[g]=L.shadow.matrix,A++}n.directional[g]=B,g++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(j).multiplyScalar(nt),B.distance=Q,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[y]=B;let $=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,$.updateMatrices(L),L.castShadow&&F++),n.spotLightMatrix[y]=$.matrix,L.castShadow){let ut=e.get(L);ut.shadowIntensity=$.intensity,ut.shadowBias=$.bias,ut.shadowNormalBias=$.normalBias,ut.shadowRadius=$.radius,ut.shadowMapSize=$.mapSize,n.spotShadow[y]=ut,n.spotShadowMap[y]=pt,_++}y++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(j).multiplyScalar(nt),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=B,w++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let $=L.shadow,ut=e.get(L);ut.shadowIntensity=$.intensity,ut.shadowBias=$.bias,ut.shadowNormalBias=$.normalBias,ut.shadowRadius=$.radius,ut.shadowMapSize=$.mapSize,ut.shadowCameraNear=$.camera.near,ut.shadowCameraFar=$.camera.far,n.pointShadow[m]=ut,n.pointShadowMap[m]=pt,n.pointShadowMatrix[m]=L.shadow.matrix,R++}n.point[m]=B,m++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(nt),B.groundColor.copy(L.groundColor).multiplyScalar(nt),n.hemi[M]=B,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==A||I.numPointShadows!==R||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=A,I.numPointShadows=R,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=C,n.version=WM++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let M=l[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Rm(i){let t=new qM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function YM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rm(i),t.set(s,[o])):r>=a.length?(o=new Rm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`,$M=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],JM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cm=new kt,mo=new O,ku=new O;function jM(i,t,e){let n=new ys,s=new Zt,r=new Zt,a=new Ce,o=new Dc,c=new Fc,l={},h=e.maxTextureSize,u={[Zn]:mn,[mn]:Zn,[Pe]:Pe},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:KM,fragmentShader:ZM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(R,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Tp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(rr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let Z=m!==this.type;Z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(j=>j.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,j=R.length;L<j;L++){let nt=R[L],Q=nt.shadow;if(Q===void 0){Vt("WebGLShadowMap:",nt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let pt=Q.getFrameExtents();s.multiply(pt),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Q.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=B,Q.map===null||Z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===ea){if(nt.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new zn(s.x,s.y,{format:Ss,type:gi,minFilter:sn,magFilter:sn,generateMipmaps:!1}),Q.map.texture.name=nt.name+".shadowMap",Q.map.depthTexture=new $i(s.x,s.y,Gn),Q.map.depthTexture.name=nt.name+".shadowMapDepth",Q.map.depthTexture.format=Yi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ze,Q.map.depthTexture.magFilter=Ze}else nt.isPointLight?(Q.map=new xo(s.x),Q.map.depthTexture=new qa(s.x,mi)):(Q.map=new zn(s.x,s.y),Q.map.depthTexture=new $i(s.x,s.y,mi)),Q.map.depthTexture.name=nt.name+".shadowMap",Q.map.depthTexture.format=Yi,this.type===sr?(Q.map.depthTexture.compareFunction=B?Tu:Eu,Q.map.depthTexture.minFilter=sn,Q.map.depthTexture.magFilter=sn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ze,Q.map.depthTexture.magFilter=Ze);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let $=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();nt.isPointLight!==!0&&Q.updateMatrices(nt,b);let ut=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let St=0;St<$;St++){let Nt=Q.getCamera(St);if(nt.isPointLight){let lt=Q.camera,xt=Q.matrix,Tt=nt.distance||lt.far;Tt!==lt.far&&(lt.far=Tt,lt.updateProjectionMatrix()),mo.setFromMatrixPosition(nt.matrixWorld),lt.position.copy(mo),ku.copy(lt.position),ku.add($M[St]),lt.up.copy(JM[St]),lt.lookAt(ku),lt.updateMatrixWorld(),xt.makeTranslation(-mo.x,-mo.y,-mo.z),Cm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Cm,lt.coordinateSystem,lt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,St),i.clear();else{St===0&&(i.setRenderTarget(Q.map),i.clear());let lt=Q.getViewport(St);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),D.viewport(a)}n=Q.getFrustum(St),M(_,b,Nt,nt,ut,this.type)}Q.isPointLightShadow!==!0&&this.type===ea&&y(Q,b),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,C,I)};function y(R,_){let b=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new zn(s.x,s.y,{format:Ss,type:gi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function w(R,_,b,F){let C=null,I=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=C.uuid,Z=_.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let j=L[Z];j===void 0&&(j=C.clone(),L[Z]=j,_.addEventListener("dispose",A)),C=j}if(C.visible=_.visible,C.wireframe=_.wireframe,F===ea?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=b}return C}function M(R,_,b,F,C,I){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===ea)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let L=t.update(R),j=R.material;if(Array.isArray(j)){let nt=L.groups;for(let Q=0,pt=nt.length;Q<pt;Q++){let B=nt[Q],$=j[B.materialIndex];if($&&$.visible){let ut=w(R,$,F,I);R.onBeforeShadow(i,R,_,b,L,ut,B),i.renderBufferDirect(b,null,L,ut,R,B),R.onAfterShadow(i,R,_,b,L,ut,B)}}}else if(j.visible){let nt=w(R,j,F,I);R.onBeforeShadow(i,R,_,b,L,nt,null),i.renderBufferDirect(b,null,L,nt,R,null),R.onAfterShadow(i,R,_,b,L,nt,null)}}let Z=R.children;for(let L=0,j=Z.length;L<j;L++)M(Z[L],_,b,F,C,I)}function A(R){R.target.removeEventListener("dispose",A);for(let b in l){let F=l[b],C=R.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function QM(i,t){function e(){let N=!1,ct=new Ce,rt=null,vt=new Ce(0,0,0,0);return{setMask:function(_t){rt!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),rt=_t)},setLocked:function(_t){N=_t},setClear:function(_t,Mt,Bt,re,yt){yt===!0&&(_t*=re,Mt*=re,Bt*=re),ct.set(_t,Mt,Bt,re),vt.equals(ct)===!1&&(i.clearColor(_t,Mt,Bt,re),vt.copy(ct))},reset:function(){N=!1,rt=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,rt=null,vt=null,_t=null;return{setReversed:function(Mt){if(ct!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),ct=Mt;let re=_t;_t=null,this.setClear(re)}},getReversed:function(){return ct},setTest:function(Mt){Mt?bt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Mt){rt!==Mt&&!N&&(i.depthMask(Mt),rt=Mt)},setFunc:function(Mt){if(ct&&(Mt=sm[Mt]),vt!==Mt){switch(Mt){case yc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case wc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,ct&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,rt=null,vt=null,_t=null,ct=!1}}}function s(){let N=!1,ct=null,rt=null,vt=null,_t=null,Mt=null,Bt=null,re=null,yt=null;return{setTest:function(qt){N||(qt?bt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(qt){ct!==qt&&!N&&(i.stencilMask(qt),ct=qt)},setFunc:function(qt,se,Rt){(rt!==qt||vt!==se||_t!==Rt)&&(i.stencilFunc(qt,se,Rt),rt=qt,vt=se,_t=Rt)},setOp:function(qt,se,Rt){(Mt!==qt||Bt!==se||re!==Rt)&&(i.stencilOp(qt,se,Rt),Mt=qt,Bt=se,re=Rt)},setLocked:function(qt){N=qt},setClear:function(qt){yt!==qt&&(i.clearStencil(qt),yt=qt)},reset:function(){N=!1,ct=null,rt=null,vt=null,_t=null,Mt=null,Bt=null,re=null,yt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,w=null,M=null,A=null,R=null,_=null,b=new Lt(0,0,0),F=0,C=!1,I=null,D=null,Z=null,L=null,j=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pt=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(B)[1]),Q=pt>=1):B.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Q=pt>=2);let $=null,ut={},St=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),lt=new Ce().fromArray(St),xt=new Ce().fromArray(Nt);function Tt(N,ct,rt,vt){let _t=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<rt;Bt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return Mt}let At={};At[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Br),Pt(!1),Xt(ru),bt(i.CULL_FACE),qe(rr);function bt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Yt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Se(N,ct){return f[N]!==ct?(i.bindFramebuffer(N,ct),f[N]=ct,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Wt(N,ct){let rt=p,vt=!1;if(N){rt=d.get(ct),rt===void 0&&(rt=[],d.set(ct,rt));let _t=N.textures;if(rt.length!==_t.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Bt=_t.length;Mt<Bt;Mt++)rt[Mt]=i.COLOR_ATTACHMENT0+Mt;rt.length=_t.length,vt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(rt)}function me(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let ve={[ar]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};ve[Cp]=i.MIN,ve[Pp]=i.MAX;let ee={[Ip]:i.ZERO,[Xc]:i.ONE,[Lp]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(N,ct,rt,vt,_t,Mt,Bt,re,yt,qt){if(N===rr){g===!0&&(Yt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),N!==Wc){if(N!==m||qt!==C){if((y!==ar||A!==ar)&&(i.blendEquation(i.FUNC_ADD),y=ar,A=ar),qt)switch(N){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}w=null,M=null,R=null,_=null,b.set(0,0,0),F=0,m=N,C=qt}return}_t=_t||ct,Mt=Mt||rt,Bt=Bt||vt,(ct!==y||_t!==A)&&(i.blendEquationSeparate(ve[ct],ve[_t]),y=ct,A=_t),(rt!==w||vt!==M||Mt!==R||Bt!==_)&&(i.blendFuncSeparate(ee[rt],ee[vt],ee[Mt],ee[Bt]),w=rt,M=vt,R=Mt,_=Bt),(re.equals(b)===!1||yt!==F)&&(i.blendColor(re.r,re.g,re.b,yt),b.copy(re),F=yt),m=N,C=!1}function Be(N,ct){N.side===Pe?Yt(i.CULL_FACE):bt(i.CULL_FACE);let rt=N.side===mn;ct&&(rt=!rt),Pt(rt),N.blending===na&&N.transparent===!1?qe(rr):qe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ge(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Xt(N){N!==wp?(bt(i.CULL_FACE),N!==D&&(N===ru?i.cullFace(i.BACK):N===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),D=N}function Me(N){N!==Z&&(Q&&i.lineWidth(N),Z=N)}function ge(N,ct,rt){N?(bt(i.POLYGON_OFFSET_FILL),(L!==ct||j!==rt)&&(L=ct,j=rt,a.getReversed()&&(ct=-ct,rt=-rt),i.polygonOffset(ct,rt))):Yt(i.POLYGON_OFFSET_FILL)}function we(N){N?bt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function fe(N){N===void 0&&(N=i.TEXTURE0+nt-1),$!==N&&(i.activeTexture(N),$=N)}function k(N,ct,rt){rt===void 0&&($===null?rt=i.TEXTURE0+nt-1:rt=$);let vt=ut[rt];vt===void 0&&(vt={type:void 0,texture:void 0},ut[rt]=vt),(vt.type!==N||vt.texture!==ct)&&($!==rt&&(i.activeTexture(rt),$=rt),i.bindTexture(N,ct||At[N]),vt.type=N,vt.texture=ct)}function S(){let N=ut[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function H(){try{i.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function st(){try{i.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function v(){try{i.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function U(){try{i.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function q(N,ct){u[N]!==ct&&(i.pixelStorei(N,ct),u[N]=ct)}function at(N){lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ft(N){xt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),xt.copy(N))}function G(N,ct){let rt=l.get(ct);rt===void 0&&(rt=new WeakMap,l.set(ct,rt));let vt=rt.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(ct,N.name),i.uniformBlockBinding(ct,vt,vt),rt.set(N,vt))}function W(N,ct,rt){let _t=l.get(ct).get(N);c[_t]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,rt),c[_t]=rt)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ut={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,w=null,M=null,A=null,R=null,_=null,b=new Lt(0,0,0),F=0,C=!1,I=null,D=null,Z=null,L=null,j=null,lt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Yt,bindFramebuffer:Se,drawBuffers:Wt,useProgram:me,setBlending:qe,setMaterial:Be,setFlipSided:Pt,setCullFace:Xt,setLineWidth:Me,setPolygonOffset:ge,setScissorTest:we,activeTexture:fe,bindTexture:k,unbindTexture:S,compressedTexImage2D:J,compressedTexImage3D:Y,texImage2D:v,texImage3D:U,pixelStorei:q,getParameter:et,updateUBOMapping:G,uniformBlockBinding:W,texStorage2D:st,texStorage3D:E,texSubImage2D:K,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:V,scissor:at,viewport:ft,reset:gt}}function t1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return g?new OffscreenCanvas(E,v):Gr("canvas")}function y(E,v,U){let et=1,q=st(E);if((q.width>U||q.height>U)&&(et=U/Math.max(q.width,q.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let at=Math.floor(et*q.width),ft=Math.floor(et*q.height);f===void 0&&(f=m(at,ft));let G=v?m(at,ft):f;return G.width=at,G.height=ft,G.getContext("2d").drawImage(E,0,0,at,ft),Vt("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+at+"x"+ft+")."),G}else return"data"in E&&Vt("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function w(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(E,v,U,et,q,at=!1){if(E!==null){if(i[E]!==void 0)return i[E];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ft;et&&(ft=t.get("EXT_texture_norm16"),ft||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=v;if(v===i.RED&&(U===i.FLOAT&&(G=i.R32F),U===i.HALF_FLOAT&&(G=i.R16F),U===i.UNSIGNED_BYTE&&(G=i.R8),U===i.UNSIGNED_SHORT&&ft&&(G=ft.R16_EXT),U===i.SHORT&&ft&&(G=ft.R16_SNORM_EXT)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.R8UI),U===i.UNSIGNED_SHORT&&(G=i.R16UI),U===i.UNSIGNED_INT&&(G=i.R32UI),U===i.BYTE&&(G=i.R8I),U===i.SHORT&&(G=i.R16I),U===i.INT&&(G=i.R32I)),v===i.RG&&(U===i.FLOAT&&(G=i.RG32F),U===i.HALF_FLOAT&&(G=i.RG16F),U===i.UNSIGNED_BYTE&&(G=i.RG8),U===i.UNSIGNED_SHORT&&ft&&(G=ft.RG16_EXT),U===i.SHORT&&ft&&(G=ft.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RG8UI),U===i.UNSIGNED_SHORT&&(G=i.RG16UI),U===i.UNSIGNED_INT&&(G=i.RG32UI),U===i.BYTE&&(G=i.RG8I),U===i.SHORT&&(G=i.RG16I),U===i.INT&&(G=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGB8UI),U===i.UNSIGNED_SHORT&&(G=i.RGB16UI),U===i.UNSIGNED_INT&&(G=i.RGB32UI),U===i.BYTE&&(G=i.RGB8I),U===i.SHORT&&(G=i.RGB16I),U===i.INT&&(G=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),U===i.UNSIGNED_INT&&(G=i.RGBA32UI),U===i.BYTE&&(G=i.RGBA8I),U===i.SHORT&&(G=i.RGBA16I),U===i.INT&&(G=i.RGBA32I)),v===i.RGB&&(U===i.UNSIGNED_SHORT&&ft&&(G=ft.RGB16_EXT),U===i.SHORT&&ft&&(G=ft.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),v===i.RGBA){let W=at?za:ce.getTransfer(q);U===i.FLOAT&&(G=i.RGBA32F),U===i.HALF_FLOAT&&(G=i.RGBA16F),U===i.UNSIGNED_BYTE&&(G=W===Ae?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ft&&(G=ft.RGBA16_EXT),U===i.SHORT&&ft&&(G=ft.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(E,v){let U;return E?v===null||v===mi||v===lr?U=i.DEPTH24_STENCIL8:v===Gn?U=i.DEPTH32F_STENCIL8:v===ra&&(U=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===mi||v===lr?U=i.DEPTH_COMPONENT24:v===Gn?U=i.DEPTH_COMPONENT32F:v===ra&&(U=i.DEPTH_COMPONENT16),U}function b(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ze&&E.minFilter!==sn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function F(E){let v=new WeakRef(E);n.get(E).__ref=v,p.add(v),x.register(E,v,v)}function C(E){let v=n.get(E).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function I(E){Z(E.target)}function D(E){L(E.target)}function Z(E){E.removeEventListener("dispose",I),C(E),nt(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function L(E){E.removeEventListener("dispose",D),C(E),pt(E)}function j(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):Z(v))}p.clear(),u.clear()}function nt(E){let v=n.get(E);if(v.__webglInit===void 0)return;let U=E.source,et=d.get(U);if(et){let q=et[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&Q(E),Object.keys(et).length===0&&d.delete(U)}n.remove(E)}function Q(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let U=E.source,et=d.get(U);delete et[v.__cacheKey],a.memory.textures--}function pt(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&Z(U),E.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let at=0;at<v.__webglFramebuffer[q].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[q][at]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=E.textures;for(let q=0,at=et.length;q<at;q++){let ft=n.get(et[q]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(et[q])}n.remove(E)}let B=0;function $(){B=0}function ut(){return B}function St(E){B=E}function Nt(){let E=B;return E>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function lt(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function xt(E,v){let U=n.get(E);if(E.isVideoTexture&&X(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let et=E.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(U,E,v);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function Tt(E,v){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Be(U,E,v);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function At(E,v){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Be(U,E,v);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function bt(E,v){let U=n.get(E);if(E.version>0&&U.__version!==E.version){Pt(U,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}let Yt={[pi]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},Se={[Ze]:i.NEAREST,[Kc]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[sa]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Wt={[$p]:i.NEVER,[Au]:i.ALWAYS,[Jp]:i.LESS,[Eu]:i.LEQUAL,[jp]:i.EQUAL,[Tu]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function me(E,v){if(v.type===Gn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===sn||v.magFilter===sa||v.magFilter===cr||v.magFilter===$n||v.minFilter===sn||v.minFilter===sa||v.minFilter===cr||v.minFilter===$n)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Yt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Yt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Yt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Se[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ze||v.minFilter!==cr&&v.minFilter!==$n||v.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ve(E,v){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",I),F(v));let et=v.source,q=d.get(et);q===void 0&&(q={},d.set(et,q));let at=lt(v);if(at!==E.__cacheKey){q[at]===void 0&&(q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),q[at].usedTimes++;let ft=q[E.__cacheKey];ft!==void 0&&(q[E.__cacheKey].usedTimes--,ft.usedTimes===0&&Q(v)),E.__cacheKey=at,E.__webglTexture=q[at].texture}return U}function ee(E,v,U){return Math.floor(Math.floor(E/U)/v)}function qe(E,v,U,et){let at=E.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,U,et,v.data);else{at.sort((N,ct)=>N.start-ct.start);let ft=0;for(let N=1;N<at.length;N++){let ct=at[ft],rt=at[N],vt=ct.start+ct.count,_t=ee(rt.start,v.width,4),Mt=ee(ct.start,v.width,4);rt.start<=vt+1&&_t===Mt&&ee(rt.start+rt.count-1,v.width,4)===_t?ct.count=Math.max(ct.count,rt.start+rt.count-ct.start):(++ft,at[ft]=rt)}at.length=ft+1;let G=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let N=0,ct=at.length;N<ct;N++){let rt=at[N],vt=Math.floor(rt.start/4),_t=Math.ceil(rt.count/4),Mt=vt%v.width,Bt=Math.floor(vt/v.width),re=_t,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Bt,re,yt,U,et,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,G),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Be(E,v,U){let et=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=i.TEXTURE_3D);let q=ve(E,v),at=v.source;e.bindTexture(et,E.__webglTexture,i.TEXTURE0+U);let ft=n.get(at);if(at.version!==ft.__version||q===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let yt=ce.getPrimaries(ce.workingColorSpace),qt=v.colorSpace===ss?null:ce.getPrimaries(v.colorSpace),se=v.colorSpace===ss||yt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let W=y(v.image,!1,s.maxTextureSize);W=V(v,W);let gt=r.convert(v.format,v.colorSpace),N=r.convert(v.type),ct=R(v.internalFormat,gt,N,v.normalized,v.colorSpace,v.isVideoTexture);me(et,v);let rt,vt=v.mipmaps,_t=v.isVideoTexture!==!0,Mt=ft.__version===void 0||q===!0,Bt=at.dataReady,re=b(v,W);if(v.isDepthTexture)ct=_(v.format===is,v.type),Mt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,ct,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,ct,W.width,W.height,0,gt,N,null));else if(v.isDataTexture)if(vt.length>0){_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,re,ct,vt[0].width,vt[0].height);for(let yt=0,qt=vt.length;yt<qt;yt++)rt=vt[yt],_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,gt,N,rt.data):e.texImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,gt,N,rt.data);v.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(i.TEXTURE_2D,re,ct,W.width,W.height),Bt&&qe(v,W,gt,N)):e.texImage2D(i.TEXTURE_2D,0,ct,W.width,W.height,0,gt,N,W.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,ct,vt[0].width,vt[0].height,W.depth);for(let yt=0,qt=vt.length;yt<qt;yt++)if(rt=vt[yt],v.format!==Jn)if(gt!==null)if(_t){if(Bt)if(v.layerUpdates.size>0){let se=zu(rt.width,rt.height,v.format,v.type);for(let Rt of v.layerUpdates){let Re=rt.data.subarray(Rt*se/rt.data.BYTES_PER_ELEMENT,(Rt+1)*se/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Rt,rt.width,rt.height,1,gt,Re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,W.depth,gt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ct,rt.width,rt.height,W.depth,0,rt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,W.depth,gt,N,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ct,rt.width,rt.height,W.depth,0,gt,N,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(i.TEXTURE_2D,re,ct,vt[0].width,vt[0].height);for(let yt=0,qt=vt.length;yt<qt;yt++)rt=vt[yt],v.format!==Jn?gt!==null?_t?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,rt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,gt,N,rt.data):e.texImage2D(i.TEXTURE_2D,yt,ct,rt.width,rt.height,0,gt,N,rt.data)}else if(v.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,ct,W.width,W.height,W.depth),Bt)if(v.layerUpdates.size>0){let yt=zu(W.width,W.height,v.format,v.type);for(let qt of v.layerUpdates){let se=W.data.subarray(qt*yt/W.data.BYTES_PER_ELEMENT,(qt+1)*yt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,W.width,W.height,1,gt,N,se)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,gt,N,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,W.width,W.height,W.depth,0,gt,N,W.data);else if(v.isData3DTexture)_t?(Mt&&e.texStorage3D(i.TEXTURE_3D,re,ct,W.width,W.height,W.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,gt,N,W.data)):e.texImage3D(i.TEXTURE_3D,0,ct,W.width,W.height,W.depth,0,gt,N,W.data);else if(v.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(i.TEXTURE_2D,re,ct,W.width,W.height);else{let yt=W.width,qt=W.height;for(let se=0;se<re;se++)e.texImage2D(i.TEXTURE_2D,se,ct,yt,qt,0,gt,N,null),yt>>=1,qt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),W.parentNode!==yt){yt.appendChild(W),u.add(v),yt.onpaint=qt=>{let se=qt.changedElements;for(let Rt of u)se.includes(Rt.image)&&(Rt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let se=i.RGBA,Rt=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Rt,Re,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(_t&&Mt){let yt=st(vt[0]);e.texStorage2D(i.TEXTURE_2D,re,ct,yt.width,yt.height)}for(let yt=0,qt=vt.length;yt<qt;yt++)rt=vt[yt],_t?Bt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,gt,N,rt):e.texImage2D(i.TEXTURE_2D,yt,ct,gt,N,rt);v.generateMipmaps=!1}else if(_t){if(Mt){let yt=st(W);e.texStorage2D(i.TEXTURE_2D,re,ct,yt.width,yt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,N,W)}else e.texImage2D(i.TEXTURE_2D,0,ct,gt,N,W);w(v)&&v.mipmapsAutoUpdate===!0&&M(et),ft.__version=at.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Pt(E,v,U){if(v.image.length!==6)return;let et=ve(E,v),q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);let at=n.get(q);if(q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+U);let ft=ce.getPrimaries(ce.workingColorSpace),G=v.colorSpace===ss?null:ce.getPrimaries(v.colorSpace),W=v.colorSpace===ss||ft===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let gt=v.isCompressedTexture||v.image[0].isCompressedTexture,N=v.image[0]&&v.image[0].isDataTexture,ct=[];for(let Rt=0;Rt<6;Rt++)!gt&&!N?ct[Rt]=y(v.image[Rt],!0,s.maxCubemapSize):ct[Rt]=N?v.image[Rt].image:v.image[Rt],ct[Rt]=V(v,ct[Rt]);let rt=ct[0],vt=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),Mt=R(v.internalFormat,vt,_t,v.normalized,v.colorSpace),Bt=v.isVideoTexture!==!0,re=at.__version===void 0||et===!0,yt=q.dataReady,qt=b(v,rt);me(i.TEXTURE_CUBE_MAP,v);let se;if(v.isDepthTexture){if(Mt=_(v.format===is,v.type),re)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,rt.width,rt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,rt.width,rt.height,0,vt,_t,null)}else if(gt){Bt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Mt,rt.width,rt.height);for(let Rt=0;Rt<6;Rt++){se=ct[Rt].mipmaps;for(let Re=0;Re<se.length;Re++){let cn=se[Re];v.format!==Jn?vt!==null?Bt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re,0,0,cn.width,cn.height,vt,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re,Mt,cn.width,cn.height,0,cn.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re,0,0,cn.width,cn.height,vt,_t,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re,Mt,cn.width,cn.height,0,vt,_t,cn.data)}}}else{if(se=v.mipmaps,Bt&&re){se.length>0&&qt++;let Rt=st(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Mt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(N){Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct[Rt].width,ct[Rt].height,vt,_t,ct[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,ct[Rt].width,ct[Rt].height,0,vt,_t,ct[Rt].data);for(let Re=0;Re<se.length;Re++){let ls=se[Re].image[Rt].image;Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re+1,0,0,ls.width,ls.height,vt,_t,ls.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re+1,Mt,ls.width,ls.height,0,vt,_t,ls.data)}}else{Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,vt,_t,ct[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Mt,vt,_t,ct[Rt]);for(let Re=0;Re<se.length;Re++){let cn=se[Re];Bt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re+1,0,0,vt,_t,cn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Re+1,Mt,vt,_t,cn.image[Rt])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Xt(E,v,U,et,q,at){let ft=r.convert(U.format,U.colorSpace),G=r.convert(U.type),W=R(U.internalFormat,ft,G,U.normalized,U.colorSpace),gt=n.get(v),N=n.get(U);if(N.__renderTarget=v,!gt.__hasExternalTextures){let ct=Math.max(1,v.width>>at),rt=Math.max(1,v.height>>at);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?e.texImage3D(q,at,W,ct,rt,v.depth,0,ft,G,null):e.texImage2D(q,at,W,ct,rt,0,ft,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),H(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,q,N.__webglTexture,0,K(v)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,q,N.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(E,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let et=v.depthTexture,q=et&&et.isDepthTexture?et.type:null,at=_(v.stencilBuffer,q),ft=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;H(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K(v),at,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,K(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,E)}else{let et=v.textures;for(let q=0;q<et.length;q++){let at=et[q],ft=r.convert(at.format,at.colorSpace),G=r.convert(at.type),W=R(at.internalFormat,ft,G,at.normalized,at.colorSpace);H(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K(v),W,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,K(v),W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(E,v,U){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(v.depthTexture);q.__renderTarget=v;let at=et?v.depthTexture.image[0]:v.depthTexture.image;(!q.__webglTexture||at.width!==v.width||at.height!==v.height)&&(at.width=v.width,at.height=v.height,v.depthTexture.needsUpdate=!0),et?bt(v.depthTexture,0):xt(v.depthTexture,0);let ft=q.__webglTexture,G=K(v),W=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,gt=v.depthTexture.format===is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Yi)H(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,W,ft,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,gt,W,ft,0);else if(v.depthTexture.format===is)H(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,W,ft,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,gt,W,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(E){let v=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",q)};et.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=et}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let et=0;et<6;et++)ge(v.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?ge(v.__webglFramebuffer[0],E,0):ge(v.__webglFramebuffer,E,0);else if(U){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=i.createRenderbuffer(),Me(v.__webglDepthbuffer[et],E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,at)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Me(v.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(E,v,U){let et=n.get(E);v!==void 0&&Xt(et.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&we(E)}function k(E){let v=E.texture,U=n.get(E),et=n.get(v);E.addEventListener("dispose",D),F(E);let q=E.textures,at=E.isWebGLCubeRenderTarget===!0,ft=q.length>1;if(ft||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=v.version,a.memory.textures++),at){U.__webglFramebuffer=[];for(let G=0;G<6;G++)if(v.mipmaps.length>0){U.__webglFramebuffer[G]=[];for(let W=0;W<v.mipmaps.length;W++)U.__webglFramebuffer[G][W]=i.createFramebuffer()}else U.__webglFramebuffer[G]=i.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let G=0;G<v.mipmaps.length;G++)U.__webglFramebuffer[G]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ft)for(let G=0,W=q.length;G<W;G++){let gt=n.get(q[G]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&H(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let G=0;G<q.length;G++){let W=q[G];U.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[G]);let gt=r.convert(W.format,W.colorSpace),N=r.convert(W.type),ct=R(W.internalFormat,gt,N,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),rt=K(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,U.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(U.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),me(i.TEXTURE_CUBE_MAP,v);for(let G=0;G<6;G++)if(v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)Xt(U.__webglFramebuffer[G][W],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,W);else Xt(U.__webglFramebuffer[G],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);w(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let G=0,W=q.length;G<W;G++){let gt=q[G],N=n.get(gt),ct=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,N.__webglTexture),me(ct,gt),Xt(U.__webglFramebuffer,E,gt,i.COLOR_ATTACHMENT0+G,ct,0),w(gt)&&M(ct)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(G=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,et.__webglTexture),me(G,v),v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)Xt(U.__webglFramebuffer[W],E,v,i.COLOR_ATTACHMENT0,G,W);else Xt(U.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,G,0);w(v)?M(G):v.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&we(E)}function S(E){let v=E.textures;for(let U=0,et=v.length;U<et;U++){let q=v[U];if(w(q)&&q.mipmapsAutoUpdate===!0){let at=A(E),ft=n.get(q).__webglTexture;e.bindTexture(at,ft),M(at),e.unbindTexture()}}}let J=[];function Y(E){if(E.samples>0){if(H(E)===!1){let v=E.textures,U=E.width,et=E.height,q=i.COLOR_BUFFER_BIT,at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(E),G=v.length>1;if(G)for(let gt=0;gt<v.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<v.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let N=n.get(v[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,U,et,0,0,U,et,q,i.NEAREST),c===!0&&(J.length=0,J.push(i.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&J.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let gt=0;gt<v.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let N=n.get(v[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function K(E){return Math.min(s.maxSamples,E.samples)}function H(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function X(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function V(E,v){let U=E.colorSpace,et=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==An&&U!==ss&&(ce.getTransfer(U)===Ae?(et!==Jn||q!==Dn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",U)),v}function st(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Nt,this.resetTextureUnits=$,this.getTextureUnits=ut,this.setTextureUnits=St,this.setTexture2D=xt,this.setTexture2DArray=Tt,this.setTexture3D=At,this.setTextureCube=bt,this.rebindTextures=fe,this.setupRenderTarget=k,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=H,this.dispose=j}function e1(i,t){function e(n,s=ss){let r,a=ce.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===Jn)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===oo||n===co||n===lo||n===ho)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===cl||n===ll||n===hl||n===uo||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===fo||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Yu,m={},y=e.getContextAttributes(),w=null,M=null,A=[],R=[],_=new Zt,b=null,F=null,C=new nn;C.viewport=new Ce;let I=new nn;I.viewport=new Ce;let D=[C,I],Z=new Vc,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=A[lt];return xt===void 0&&(xt=new qr,A[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=A[lt];return xt===void 0&&(xt=new qr,A[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=A[lt];return xt===void 0&&(xt=new qr,A[lt]=xt),xt.getHandSpace()};function nt(lt){let xt=R.indexOf(lt.inputSource);if(xt===-1)return;let Tt=A[xt];Tt!==void 0&&(Tt.update(lt.inputSource,lt.frame,l||a),Tt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Q(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",pt);for(let lt=0;lt<A.length;lt++){let xt=R[lt];xt!==null&&(R[lt]=null,A[lt].disconnect(xt))}L=null,j=null,g.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),F!==null){let lt=F.camera;lt.fov=F.fov,lt.zoom=F.zoom,lt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",pt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,At=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=y.stencil?is:Yi,At=y.stencil?lr:mi);let Yt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new zn(f.textureWidth,f.textureHeight,{format:Jn,type:Dn,depthTexture:new $i(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new zn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(lt){for(let xt=0;xt<lt.removed.length;xt++){let Tt=lt.removed[xt],At=R.indexOf(Tt);At>=0&&(R[At]=null,A[At].disconnect(Tt))}for(let xt=0;xt<lt.added.length;xt++){let Tt=lt.added[xt],At=R.indexOf(Tt);if(At===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=R.length){R.push(Tt),At=Yt;break}else if(R[Yt]===null){R[Yt]=Tt,At=Yt;break}if(At===-1)break}let bt=A[At];bt&&bt.connect(Tt)}}function B(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let xt=lt.near,Tt=lt.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),Z.near=I.near=C.near=xt,Z.far=I.far=C.far=Tt,(L!==Z.near||j!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),L=Z.near,j=Z.far),Z.layers.mask=lt.layers.mask|6,C.layers.mask=Z.layers.mask&-5,I.layers.mask=Z.layers.mask&-3;let At=lt.parent,bt=Z.cameras;B(Z,At);for(let Yt=0;Yt<bt.length;Yt++)B(bt[Yt],At);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&lt.isPerspectiveCamera&&(F={camera:lt,fov:lt.fov,zoom:lt.zoom}),$(lt,Z,At)};function $(lt,xt,Tt){Tt===null?lt.matrix.copy(xt.matrixWorld):(lt.matrix.copy(Tt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(xt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(xt.projectionMatrix),lt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Ys*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(lt){return m[lt]};let ut=null;function St(lt,xt){if(h=xt.getViewerPose(l||a),p=xt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;Tt.length!==Z.cameras.length&&(Z.cameras.length=0,At=!0);for(let Wt=0;Wt<Tt.length;Wt++){let me=Tt[Wt],ve=null;if(d!==null)ve=d.getViewport(me);else{let qe=u.getViewSubImage(f,me);ve=qe.viewport,Wt===0&&(t.setRenderTargetTextures(M,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(M))}let ee=D[Wt];ee===void 0&&(ee=new nn,ee.layers.enable(Wt),ee.viewport=new Ce,D[Wt]=ee),ee.matrix.fromArray(me.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(me.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ve.x,ve.y,ve.width,ve.height),Wt===0&&(Z.matrix.copy(ee.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),At===!0&&Z.cameras.push(ee)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Wt=u.getDepthInformation(Tt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<Tt.length;Wt++){let me=Tt[Wt].camera;if(me){let ve=m[me];ve||(ve=new Ya,m[me]=ve);let ee=u.getCameraImage(me);ve.sourceTexture=ee}}}}for(let Tt=0;Tt<A.length;Tt++){let At=R[Tt],bt=A[Tt];At!==null&&bt!==void 0&&bt.update(At,xt,l||a)}ut&&ut(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Nt=new Pm;Nt.setAnimationLoop(St),this.setAnimationLoop=function(lt){ut=lt},this.dispose=function(){}}},s1=new kt,km=new te;km.set(-1,0,0,0,1,0,0,0,1);function r1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Fu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,M=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(km),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a1(i,t,e,n){let s={},r={};function a(y,w){let M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(y,A);let R=t.render.frame;r[y.id]!==R&&(l(y),r[y.id]=R)}function c(y){let w=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,_=M.length;R<_;R++){let b=M[R];if(Array.isArray(b))for(let F=0,C=b.length;F<C;F++)h(b[F],R,F,A);else h(b,R,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,M,A){if(f(y,w,M,A)===!0){let R=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let F=0;F<_.length;F++){let C=_[F],I=x(C,!0);u(C,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}function u(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,A){let R=y.value,_=w+"_"+M;if(Array.isArray(R)){A[_]===void 0&&(A[_]=[]);let b=A[_],F=!1;for(let C=0;C<R.length;C++)d(R[C],b,C)===!0&&(F=!0);return F}return d(R,A,_)}function d(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let A=w[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let w=y.uniforms,M=0,A=16;for(let _=0,b=w.length;_<b;_++){let F=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,I=F.length;C<I;C++){let D=F[C],Z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(w[_])||Array.isArray(D.value),j=M;for(let Q=0,pt=Z.length;Q<pt;Q++){let B=Z[Q],$=x(B,L),ut=M%A,St=ut%$.boundary,Nt=ut+St;M+=St,Nt!==0&&A-Nt<$.storage&&(M+=A-Nt),Q===0&&(j=M),M+=$.storage}let nt=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new nt((M-j)/Float32Array.BYTES_PER_ELEMENT),D.__offset=j}}let R=M%A;return R>0&&(M+=A-R),y.__size=M,y.__cache={},this}function x(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function c1(){return Di===null&&(Di=new Zr(o1,16,16,Ss,gi),Di.name="DFG_LUT",Di.minFilter=sn,Di.magFilter=sn,Di.wrapS=Pn,Di.wrapT=Pn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ol=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([el,tl,Qc]),m=new Set([Dn,mi,ra,lr,$c,Jc]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,R=null,_=[],b=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,D=null,Z=null,L=null,j=null;this._outputColorSpace=Ye;let nt=0,Q=0,pt=null,B=-1,$=null,ut=new Ce,St=new Ce,Nt=null,lt=new Lt(0),xt=0,Tt=e.width,At=e.height,bt=1,Yt=null,Se=null,Wt=new Ce(0,0,Tt,At),me=new Ce(0,0,Tt,At),ve=!1,ee=new ys,qe=new Cc,Be=!1,Pt=!1,Xt=new kt,Me=new O,ge=new Ce,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function k(){return pt===null?bt:1}let S=n;function J(T,z){return e.getContext(T,z)}let Y,K,H,X,V,st,E,v,U,et,q,at,ft,G,W,gt,N,ct,rt,vt,_t,Mt,Bt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),S===null){let z="webgl2";if(S=J(z,T),S===null)throw J(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(T){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+T.message),T}function re(){Y=new yv(S),Y.init(),_t=new e1(S,Y),K=new cv(S,Y,t,_t),H=new QM(S,Y),K.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),Z=S.createFramebuffer(),L=S.createFramebuffer(),j=S.createFramebuffer(),X=new bv(S),V=new BM,st=new t1(S,Y,H,V,K,_t,X),E=new _v(C),v=new wx(S),Mt=new av(S,v),U=new vv(S,v,X,Mt),et=new wv(S,U,v,Mt,X),ct=new Sv(S,K,st),W=new lv(V),q=new zM(C,E,Y,K,Mt,W),at=new r1(C,V),ft=new HM,G=new YM(Y),N=new rv(C,E,H,et,p,c),gt=new jM(C,et,K),Bt=new a1(S,X,K,H),rt=new ov(S,Y,X),vt=new Mv(S,Y,X),X.programs=q.programs,C.capabilities=K,C.extensions=Y,C.properties=V,C.renderLists=ft,C.shadowMap=gt,C.state=H,C.info=X}x!==Dn&&(F=new Tv(x,e.width,e.height,o,s,r));let yt=new Ku(C,S);this.xr=yt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let T=Y.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Y.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T!==void 0&&(bt=T,this.setSize(Tt,At,!1))},this.getSize=function(T){return T.set(Tt,At)},this.setSize=function(T,z,ot=!0){if(yt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=T,At=z,e.width=Math.floor(T*bt),e.height=Math.floor(z*bt),ot===!0&&(e.style.width=T+"px",e.style.height=z+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Tt*bt,At*bt).floor()},this.setDrawingBufferSize=function(T,z,ot){Tt=T,At=z,bt=ot,e.width=Math.floor(T*ot),e.height=Math.floor(z*ot),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===Dn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ut)},this.getViewport=function(T){return T.copy(Wt)},this.setViewport=function(T,z,ot,tt){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,z,ot,tt),H.viewport(ut.copy(Wt).multiplyScalar(k()).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,z,ot,tt){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,z,ot,tt),H.scissor(St.copy(me).multiplyScalar(k()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){H.setScissorTest(ve=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,ot=!0){let tt=0;if(T){let it=!1;if(pt!==null){let Et=pt.texture.format;it=g.has(Et)}if(it){let Et=pt.texture.type,Dt=m.has(Et),wt=N.getClearColor(),It=N.getClearAlpha(),Ht=wt.r,ne=wt.g,xe=wt.b;Dt?(y[0]=Ht,y[1]=ne,y[2]=xe,y[3]=It,S.clearBufferuiv(S.COLOR,0,y)):(w[0]=Ht,w[1]=ne,w[2]=xe,w[3]=It,S.clearBufferiv(S.COLOR,0,w))}else tt|=S.COLOR_BUFFER_BIT}z&&(tt|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&S.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),N.dispose(),ft.dispose(),G.dispose(),st.dispose(),V.dispose(),E.dispose(),et.dispose(),U.dispose(),Mt.dispose(),Bt.dispose(),q.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",xd),yt.removeEventListener("sessionend",_d),Us.stop()};function qt(T){T.preventDefault(),Ba("WebGLRenderer: Context Lost."),I=!0}function se(){Ba("WebGLRenderer: Context Restored."),I=!1;let T=X.autoReset,z=gt.enabled,ot=gt.autoUpdate,tt=gt.needsUpdate,it=gt.type;re(),X.autoReset=T,gt.enabled=z,gt.autoUpdate=ot,gt.needsUpdate=tt,gt.type=it}function Rt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Re(T){let z=T.target;z.removeEventListener("dispose",Re),cn(z)}function cn(T){ls(T),V.remove(T)}function ls(T){let z=V.get(T).programs;z!==void 0&&(z.forEach(function(ot){q.releaseProgram(ot)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,ot,tt,it,Et){z===null&&(z=we);let Dt=it.isMesh&&it.matrixWorld.determinantAffine()<0,wt=dg(T,z,ot,tt,it);H.setMaterial(tt,Dt);let It=ot.index,Ht=1;if(tt.wireframe===!0){if(It=U.getWireframeAttribute(ot),It===void 0)return;Ht=2}let ne=ot.drawRange,xe=ot.attributes.position,Ut=ne.start*Ht,_e=(ne.start+ne.count)*Ht;Et!==null&&(Ut=Math.max(Ut,Et.start*Ht),_e=Math.min(_e,(Et.start+Et.count)*Ht)),It!==null?(Ut=Math.max(Ut,0),_e=Math.min(_e,It.count)):xe!=null&&(Ut=Math.max(Ut,0),_e=Math.min(_e,xe.count));let je=_e-Ut;if(je<0||je===1/0)return;Mt.setup(it,tt,wt,ot,It);let Fe,Ie=rt;if(It!==null&&(Fe=v.get(It),Ie=vt,Ie.setIndex(Fe)),it.isMesh)tt.wireframe===!0?(H.setLineWidth(tt.wireframeLinewidth*k()),Ie.setMode(S.LINES)):Ie.setMode(S.TRIANGLES);else if(it.isLine){let xn=tt.linewidth;xn===void 0&&(xn=1),H.setLineWidth(xn*k()),it.isLineSegments?Ie.setMode(S.LINES):it.isLineLoop?Ie.setMode(S.LINE_LOOP):Ie.setMode(S.LINE_STRIP)}else it.isPoints?Ie.setMode(S.POINTS):it.isSprite&&Ie.setMode(S.TRIANGLES);if(it.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))Ie.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let xn=it._multiDrawStarts,Ot=it._multiDrawCounts,En=it._multiDrawCount,Ee=It?v.get(It).bytesPerElement:1,Os=V.get(tt).currentProgram.getUniforms();for(let _n=0;_n<En;_n++)Os.setValue(S,"_gl_DrawID",_n),Ie.render(xn[_n]/Ee,Ot[_n])}else if(it.isInstancedMesh)Ie.renderInstances(Ut,je,it.count);else if(ot.isInstancedBufferGeometry){let xn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ot=Math.min(ot.instanceCount,xn);Ie.renderInstances(Ut,je,Ot)}else Ie.render(Ut,je)};function gd(T,z,ot,tt){D!==null&&T.isNodeMaterial&&D.setObject(tt,T),Be===!0&&W.setState(T,ot,!1),T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=mn,T.needsUpdate=!0,Ta(T,z,tt),T.side=Zn,T.needsUpdate=!0,Ta(T,z,tt),T.side=Pe):Ta(T,z,tt)}this.compile=function(T,z,ot=null){ot===null&&(ot=T),D!==null&&D.renderStart(T,z,ot),R=G.get(ot),R.init(z),b.push(R),ot.traverseVisible(function(it){it.isLight&&it.layers.test(z.layers)&&(R.pushLight(it),it.castShadow&&R.pushShadow(it))}),T!==ot&&T.traverseVisible(function(it){it.isLight&&it.layers.test(z.layers)&&(R.pushLight(it),it.castShadow&&R.pushShadow(it))}),R.setupLights(),D!==null&&D.updateLights(R.state.lightsArray),Pt=this.localClippingEnabled,Be=W.init(this.clippingPlanes,Pt),Be===!0&&W.setGlobalState(this.clippingPlanes,z),D!==null&&gt.render(R.state.shadowsArray,ot,z);let tt=new Set;return T.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Et=it.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){let wt=Et[Dt];gd(wt,ot,z,it),tt.add(wt)}else gd(Et,ot,z,it),tt.add(Et)}),R=b.pop(),D!==null&&D.renderEnd(),tt},this.compileAsync=function(T,z,ot=null){let tt=this.compile(T,z,ot);return new Promise(it=>{function Et(){if(tt.forEach(function(Dt){let It=V.get(Dt).currentProgram;(It===void 0||It.isReady())&&tt.delete(Dt)}),tt.size===0){it(T);return}setTimeout(Et,10)}Y.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let mh=null;function ug(T){mh&&mh(T)}function xd(){Us.stop()}function _d(){Us.start()}let Us=new Pm;Us.setAnimationLoop(ug),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(T){mh=T,yt.setAnimationLoop(T),T===null?Us.stop():Us.start()},yt.addEventListener("sessionstart",xd),yt.addEventListener("sessionend",_d),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,z);let ot=yt.enabled===!0&&yt.isPresenting===!0,tt=F!==null&&(pt===null||ot)&&F.begin(C,pt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,z,pt),R=G.get(T,b.length),R.init(z),R.state.textureUnits=st.getTextureUnits(),b.push(R),Xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?qe.setFromArrayCamera(z):ee.setFromProjectionMatrix(Xt,Kn,z.reversedDepth),Pt=this.localClippingEnabled,Be=W.init(this.clippingPlanes,Pt),A=ft.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&gh(Dt,z,-1/0,C.sortObjects)}gh(T,z,0,C.sortObjects),A.finish(),D!==null&&D.updateLights(R.state.lightsArray),C.sortObjects===!0&&A.sort(Yt,Se),fe=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,fe&&N.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Be===!0&&W.beginShadows();let it=R.state.shadowsArray;if(gt.render(it,T,z),Be===!0&&W.endShadows(),(tt&&F.hasRenderPass())===!1){let Dt=A.opaque,wt=A.transmissive;if(R.setupLights(),z.isArrayCamera){let It=z.cameras;if(wt.length>0)for(let Ht=0,ne=It.length;Ht<ne;Ht++){let xe=It[Ht];vd(Dt,wt,T,xe)}fe&&N.render(T);for(let Ht=0,ne=It.length;Ht<ne;Ht++){let xe=It[Ht];yd(A,T,xe,xe.viewport)}}else wt.length>0&&vd(Dt,wt,T,z),fe&&N.render(T),yd(A,T,z)}pt!==null&&Q===0&&(st.updateMultisampleRenderTarget(pt),st.updateRenderTargetMipmap(pt)),tt&&F.end(C),T.isScene===!0&&T.onAfterRender(C,T,z),Mt.resetDefaultState(),B=-1,$=null,b.pop(),b.length>0?(R=b[b.length-1],st.setTextureUnits(R.state.textureUnits),Be===!0&&W.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,D!==null&&D.renderEnd()};function gh(T,z,ot,tt){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)ot=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Dt=z.isArrayCamera?qe:ee;if(!T.frustumCulled||T.intersectsFrustum(Dt)){tt&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xt);let wt=et.update(T),It=T.material;It.visible&&A.push(T,wt,It,ot,ge.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=z.isArrayCamera?qe:ee;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let wt=et.update(T),It=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ge.copy(wt.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(Xt)),Array.isArray(It)){let Ht=wt.groups;for(let ne=0,xe=Ht.length;ne<xe;ne++){let Ut=Ht[ne],_e=It[Ut.materialIndex];_e&&_e.visible&&A.push(T,wt,_e,ot,ge.z,Ut,z)}}else It.visible&&A.push(T,wt,It,ot,ge.z,null,z)}}}let Et=T.children;for(let Dt=0,wt=Et.length;Dt<wt;Dt++)gh(Et[Dt],z,ot,tt)}function yd(T,z,ot,tt){let{opaque:it,transmissive:Et,transparent:Dt}=T;R.setupLightsView(ot),Be===!0&&W.setGlobalState(C.clippingPlanes,ot),tt&&H.viewport(ut.copy(tt)),it.length>0&&Ho(it,z,ot),Et.length>0&&Ho(Et,z,ot),Dt.length>0&&Ho(Dt,z,ot),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function vd(T,z,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[tt.id]===void 0){let Ut=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[tt.id]=new zn(1,1,{generateMipmaps:!0,type:Ut?gi:Dn,minFilter:$n,samples:Math.max(4,K.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=R.state.transmissionRenderTarget[tt.id],Dt=tt.viewport||ut;Et.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let wt=C.getRenderTarget(),It=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(lt),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),fe&&N.render(ot);let ne=C.toneMapping;C.toneMapping=Li;let xe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),R.setupLightsView(tt),Be===!0&&W.setGlobalState(C.clippingPlanes,tt),Ho(T,ot,tt),st.updateMultisampleRenderTarget(Et),st.updateRenderTargetMipmap(Et),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let _e=0,je=z.length;_e<je;_e++){let Fe=z[_e],{object:Ie,geometry:xn,material:Ot,group:En}=Fe;if(Ot.side===Pe&&Ie.layers.test(tt.layers)){let Ee=Ot.side;Ot.side=mn,Ot.needsUpdate=!0,Md(Ie,ot,tt,xn,Ot,En),Ot.side=Ee,Ot.needsUpdate=!0,Ut=!0}}Ut===!0&&(st.updateMultisampleRenderTarget(Et),st.updateRenderTargetMipmap(Et))}C.setRenderTarget(wt,It,Ht),C.setClearColor(lt,xt),xe!==void 0&&(tt.viewport=xe),C.toneMapping=ne}function Ho(T,z,ot){let tt=z.isScene===!0?z.overrideMaterial:null;for(let it=0,Et=T.length;it<Et;it++){let Dt=T[it],{object:wt,geometry:It,group:Ht}=Dt,ne=Dt.material;ne.allowOverride===!0&&tt!==null&&(ne=tt),wt.layers.test(ot.layers)&&Md(wt,z,ot,It,ne,Ht)}}function Md(T,z,ot,tt,it,Et){D!==null&&it.isNodeMaterial&&D.setObject(T,it),T.onBeforeRender(C,z,ot,tt,it,Et),T.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),it.onBeforeRender(C,z,ot,tt,T,Et),it.transparent===!0&&it.side===Pe&&it.forceSinglePass===!1?(it.side=mn,it.needsUpdate=!0,C.renderBufferDirect(ot,z,tt,it,T,Et),it.side=Zn,it.needsUpdate=!0,C.renderBufferDirect(ot,z,tt,it,T,Et),it.side=Pe):C.renderBufferDirect(ot,z,tt,it,T,Et),T.onAfterRender(C,z,ot,tt,it,Et)}function bd(T){let z=0;for(let ot of T)ot.texture!==null&&z++;return z}function Ta(T,z,ot){z.isScene!==!0&&(z=we);let tt=V.get(T),it=R.state.lights,Et=R.state.shadowsArray,Dt=it.state.version,wt=q.getParameters(T,it.state,Et,z,ot,R.state.lightProbeGridArray),It=q.getProgramCacheKey(wt),Ht=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,tt.fog=z.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=E.get(T.envMap||tt.environment,ne),tt.envMapRotation=tt.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",Re),Ht=new Map,tt.programs=Ht,tt.programVariants=new Map);let xe=Ht.get(It);if(xe!==void 0){if(tt.currentProgram===xe&&tt.lightsStateVersion===Dt)return wd(T,wt),xe}else wt.uniforms=q.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,ot,wt),T.onBeforeCompile(wt,C),xe=q.acquireProgram(wt,It),Ht.set(It,xe),tt.uniforms=wt.uniforms;let Ut=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=W.uniform),wd(T,wt),tt.needsLights=mg(T),tt.lightsStateVersion=Dt,tt.needsLights&&(Ut.ambientLightColor.value=it.state.ambient,Ut.lightProbe.value=it.state.probe,Ut.sunLights.value=it.state.sun,Ut.sunLightShadows.value=it.state.sunShadow,Ut.directionalLights.value=it.state.directional,Ut.directionalLightShadows.value=it.state.directionalShadow,Ut.spotLights.value=it.state.spot,Ut.spotLightShadows.value=it.state.spotShadow,Ut.rectAreaLights.value=it.state.rectArea,Ut.ltc_1.value=it.state.rectAreaLTC1,Ut.ltc_2.value=it.state.rectAreaLTC2,Ut.pointLights.value=it.state.point,Ut.pointLightShadows.value=it.state.pointShadow,Ut.hemisphereLights.value=it.state.hemi,Ut.sunShadowMatrix.value=it.state.sunShadowMatrix,Ut.sunShadowCascade.value=it.state.sunShadowCascade,Ut.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ut.spotLightMatrix.value=it.state.spotLightMatrix,Ut.spotLightMap.value=it.state.spotLightMap,Ut.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=bd(R.state.lightProbeGridArray),tt.currentProgram=xe,tt.uniformsList=null,xe}function fg(T,z,ot,tt,it){let Et=V.get(T),Dt=Et.currentProgram.id+","+tt+","+it,wt=Et.programVariants.get(Dt);return wt===void 0?(wt=Ta(T,z,ot),Et.programVariants.set(Dt,wt)):(Et.currentProgram=wt,Et.uniformsList=null,Et.outputColorSpace=tt,Et.toneMapping=it),wt}function Sd(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=oa.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function wd(T,z){let ot=V.get(T);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function dg(T,z,ot,tt,it){z.isScene!==!0&&(z=we),st.resetTextureUnits();let Et=z.fog,Dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?z.environment:null,wt=pt===null?C.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ce.workingColorSpace,It=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Ht=E.get(tt.envMap||Dt,It),ne=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ut=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,je=!!ot.morphAttributes.color,Fe=Li;tt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Fe=C.toneMapping);let Ie=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,xn=Ie!==void 0?Ie.length:0,Ot=V.get(tt),En=R.state.lights;if(Be===!0&&(Pt===!0||T!==$)){let Ge=T===$&&tt.id===B;W.setState(tt,T,Ge)}let Ee=!1,Os=!1;tt.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==En.state.version||it.isBatchedMesh&&Ot.batching===!1||!it.isBatchedMesh&&Ot.batching===!0||it.isBatchedMesh&&Ot.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ot.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ot.instancing===!1||!it.isInstancedMesh&&Ot.instancing===!0||it.isSkinnedMesh&&Ot.skinning===!1||!it.isSkinnedMesh&&Ot.skinning===!0||it.isInstancedMesh&&Ot.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ot.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ot.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ot.instancingMorph===!1&&it.morphTexture!==null||Ot.envMap!==Ht||tt.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==W.numPlanes||Ot.numIntersection!==W.numIntersection)||Ot.vertexAlphas!==ne||Ot.vertexTangents!==xe||Ot.morphTargets!==Ut||Ot.morphNormals!==_e||Ot.morphColors!==je||Ot.morphTargetsCount!==xn||Ot.numLightProbeGrids!==bd(R.state.lightProbeGridArray)?Ee=!0:(Ot.outputColorSpace!==wt||Ot.toneMapping!==Fe)&&(Os=!0):(Ee=!0,Ot.__version=tt.version);let _n=Ot.currentProgram;(Ee===!0||Os===!0)&&(_n=Os===!0?fg(tt,z,it,wt,Fe):Ta(tt,z,it),D&&tt.isNodeMaterial&&D.onUpdateProgram(tt,_n,Ot));let Go=!1,hs=!1,zs=!1,be=_n.getUniforms(),pn=Ot.uniforms;if(H.useProgram(_n.program)&&(Go=!0,hs=!0,zs=!0),tt.id!==B&&(B=tt.id,hs=!0),Go||$!==T){H.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(S,"projectionMatrix",T.projectionMatrix),be.setValue(S,"viewMatrix",T.matrixWorldInverse);let ln=be.map.cameraPosition;ln!==void 0&&ln.setValue(S,Me.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&be.setValue(S,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&be.setValue(S,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,hs=!0,zs=!0)}if(Ot.needsLights&&(En.state.sunShadowMap.length>0&&be.setValue(S,"sunShadowMap",En.state.sunShadowMap,st),En.state.directionalShadowMap.length>0&&be.setValue(S,"directionalShadowMap",En.state.directionalShadowMap,st),En.state.spotShadowMap.length>0&&be.setValue(S,"spotShadowMap",En.state.spotShadowMap,st),En.state.pointShadowMap.length>0&&be.setValue(S,"pointShadowMap",En.state.pointShadowMap,st)),it.isSkinnedMesh){be.setOptional(S,it,"bindMatrix"),be.setOptional(S,it,"bindMatrixInverse");let Ge=it.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),be.setValue(S,"boneTexture",Ge.boneTexture,st))}it.isBatchedMesh&&(be.setOptional(S,it,"batchingTexture"),be.setValue(S,"batchingTexture",it._matricesTexture,st),be.setOptional(S,it,"batchingIdTexture"),be.setValue(S,"batchingIdTexture",it._indirectTexture,st),be.setOptional(S,it,"batchingColorTexture"),it._colorsTexture!==null&&be.setValue(S,"batchingColorTexture",it._colorsTexture,st));let oi=ot.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ct.update(it,ot,_n),(hs||Ot.receiveShadow!==it.receiveShadow)&&(Ot.receiveShadow=it.receiveShadow,be.setValue(S,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=c1()),hs){if(be.setValue(S,"toneMappingExposure",C.toneMappingExposure),Ot.needsLights&&pg(pn,zs),Et&&tt.fog===!0&&at.refreshFogUniforms(pn,Et),at.refreshMaterialUniforms(pn,tt,bt,At,R.state.transmissionRenderTarget[T.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ge=M,ln=0;for(let Bi of R.state.lightProbeGridArray)Bi.texture!==null&&(Ge.textures[ln]=Bi.texture,Ge.min[ln]=Bi.boundingBox.min,Ge.max[ln]=Bi.boundingBox.max,Ge.resolution[ln]=Bi.resolution,ln++);for(let Bi in Ge)Ge[Bi].length=ln;pn.probesSH.value=Ge.textures,pn.probesMin.value=Ge.min,pn.probesMax.value=Ge.max,pn.probesResolution.value=Ge.resolution}oa.upload(S,Sd(Ot),pn,st)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(oa.upload(S,Sd(Ot),pn,st),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&be.setValue(S,"center",it.center),be.setValue(S,"modelViewMatrix",it.modelViewMatrix),be.setValue(S,"normalMatrix",it.normalMatrix),be.setValue(S,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let Ge=tt.uniformsGroups;for(let ln=0,Bi=Ge.length;ln<Bi;ln++){let Td=Ge[ln];Bt.update(Td,_n),Bt.bind(Td,_n)}}return _n}function pg(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function mg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(T,z,ot){let tt=V.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),V.get(T.texture).__webglTexture=z,V.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let ot=V.get(T);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,ot=0){pt=T,nt=z,Q=ot;let tt=null,it=!1,Et=!1;if(T){let wt=V.get(T);if(wt.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(S.FRAMEBUFFER,wt.__webglFramebuffer),ut.copy(T.viewport),St.copy(T.scissor),Nt=T.scissorTest,H.viewport(ut),H.scissor(St),H.setScissorTest(Nt),B=-1;return}else if(wt.__webglFramebuffer===void 0)st.setupRenderTarget(T);else if(wt.__hasExternalTextures)st.rebindTextures(T,V.get(T.texture).__webglTexture,V.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(wt.__boundDepthTexture!==ne){if(ne!==null&&V.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Et=!0);let Ht=V.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ht[z])?tt=Ht[z][ot]:tt=Ht[z],it=!0):T.samples>0&&st.useMultisampledRTT(T)===!1?tt=V.get(T).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[ot]:tt=Ht,ut.copy(T.viewport),St.copy(T.scissor),Nt=T.scissorTest}else ut.copy(Wt).multiplyScalar(bt).floor(),St.copy(me).multiplyScalar(bt).floor(),Nt=ve;if(ot!==0&&(tt=Z),H.bindFramebuffer(S.FRAMEBUFFER,tt)&&H.drawBuffers(T,tt),H.viewport(ut),H.scissor(St),H.setScissorTest(Nt),it){let wt=V.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,ot)}else if(Et){let wt=z;for(let It=0;It<T.textures.length;It++){let Ht=V.get(T.textures[It]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+It,Ht.__webglTexture,ot,wt)}}else if(T!==null&&ot!==0){let wt=V.get(T.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,wt.__webglTexture,ot)}B=-1};function Ed(T){let z=V.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=K.textureFormatReadable(T.format),z.__typeReadable=K.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,ot,tt,it,Et,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It){H.bindFramebuffer(S.FRAMEBUFFER,It);try{let Ht=T.textures[wt],ne=Ht.format,xe=Ht.type;T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+wt);let Ut=Ed(Ht);if(Ut.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-tt&&ot>=0&&ot<=T.height-it&&S.readPixels(z,ot,tt,it,_t.convert(ne),_t.convert(xe),Et)}finally{let Ht=pt!==null?V.get(pt).__webglFramebuffer:null;H.bindFramebuffer(S.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,z,ot,tt,it,Et,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt],Array.isArray(It)&&(It=It[0])),It)if(z>=0&&z<=T.width-tt&&ot>=0&&ot<=T.height-it){H.bindFramebuffer(S.FRAMEBUFFER,It);let Ht=T.textures[wt],ne=Ht.format,xe=Ht.type;T.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+wt);let Ut=Ed(Ht);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,_e),S.bufferData(S.PIXEL_PACK_BUFFER,Et.byteLength,S.STREAM_READ),S.readPixels(z,ot,tt,it,_t.convert(ne),_t.convert(xe),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null);let je=pt!==null?V.get(pt).__webglFramebuffer:null;H.bindFramebuffer(S.FRAMEBUFFER,je);let Fe=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await im(S,Fe,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,_e),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Et),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(_e),S.deleteSync(Fe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,ot=0){let tt=Math.pow(2,-ot),it=Math.floor(T.image.width*tt),Et=Math.floor(T.image.height*tt),Dt=z!==null?z.x:0,wt=z!==null?z.y:0;st.setTexture2D(T,0),S.copyTexSubImage2D(S.TEXTURE_2D,ot,0,0,Dt,wt,it,Et),H.unbindTexture()},this.copyTextureToTexture=function(T,z,ot=null,tt=null,it=0,Et=0){let Dt,wt,It,Ht,ne,xe,Ut,_e,je,Fe=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(ot!==null)Dt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Ht=ot.min.x,ne=ot.min.y,xe=ot.isBox3?ot.min.z:0;else{let be=Math.pow(2,-it);Dt=Math.floor(Fe.width*be),wt=Math.floor(Fe.height*be),T.isDataArrayTexture?It=Fe.depth:T.isData3DTexture?It=Math.floor(Fe.depth*be):It=1,Ht=0,ne=0,xe=0}tt!==null?(Ut=tt.x,_e=tt.y,je=tt.z):(Ut=0,_e=0,je=0);let Ie=_t.convert(z.format),xn=_t.convert(z.type),Ot;z.isData3DTexture?(st.setTexture3D(z,0),Ot=S.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(st.setTexture2DArray(z,0),Ot=S.TEXTURE_2D_ARRAY):(st.setTexture2D(z,0),Ot=S.TEXTURE_2D),H.activeTexture(S.TEXTURE0),H.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(S.UNPACK_ALIGNMENT,z.unpackAlignment);let En=H.getParameter(S.UNPACK_ROW_LENGTH),Ee=H.getParameter(S.UNPACK_IMAGE_HEIGHT),Os=H.getParameter(S.UNPACK_SKIP_PIXELS),_n=H.getParameter(S.UNPACK_SKIP_ROWS),Go=H.getParameter(S.UNPACK_SKIP_IMAGES);H.pixelStorei(S.UNPACK_ROW_LENGTH,Fe.width),H.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Fe.height),H.pixelStorei(S.UNPACK_SKIP_PIXELS,Ht),H.pixelStorei(S.UNPACK_SKIP_ROWS,ne),H.pixelStorei(S.UNPACK_SKIP_IMAGES,xe);let hs=T.isDataArrayTexture||T.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let be=V.get(T),pn=V.get(z),oi=V.get(be.__renderTarget),Ge=V.get(pn.__renderTarget);H.bindFramebuffer(S.READ_FRAMEBUFFER,oi.__webglFramebuffer),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ln=0;ln<It;ln++)hs&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,V.get(T).__webglTexture,it,xe+ln),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,V.get(z).__webglTexture,Et,je+ln)),S.blitFramebuffer(Ht,ne,Ht+Dt,ne+wt,Ut,_e,Ut+Dt,_e+wt,S.DEPTH_BUFFER_BIT,S.NEAREST);H.bindFramebuffer(S.READ_FRAMEBUFFER,null),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(it!==0||T.isRenderTargetTexture||V.has(T)){let be=V.get(T),pn=V.get(z);H.bindFramebuffer(S.READ_FRAMEBUFFER,L),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,j);for(let oi=0;oi<It;oi++)hs?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,be.__webglTexture,it,xe+oi):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,be.__webglTexture,it),zs?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pn.__webglTexture,Et,je+oi):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,pn.__webglTexture,Et),it!==0?S.blitFramebuffer(Ht,ne,Ht+Dt,ne+wt,Ut,_e,Ut+Dt,_e+wt,S.COLOR_BUFFER_BIT,S.NEAREST):zs?S.copyTexSubImage3D(Ot,Et,Ut,_e,je+oi,Ht,ne,Dt,wt):S.copyTexSubImage2D(Ot,Et,Ut,_e,Ht,ne,Dt,wt);H.bindFramebuffer(S.READ_FRAMEBUFFER,null),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else zs?T.isDataTexture||T.isData3DTexture?S.texSubImage3D(Ot,Et,Ut,_e,je,Dt,wt,It,Ie,xn,Fe.data):z.isCompressedArrayTexture?S.compressedTexSubImage3D(Ot,Et,Ut,_e,je,Dt,wt,It,Ie,Fe.data):S.texSubImage3D(Ot,Et,Ut,_e,je,Dt,wt,It,Ie,xn,Fe):T.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,Et,Ut,_e,Dt,wt,Ie,xn,Fe.data):T.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,Et,Ut,_e,Fe.width,Fe.height,Ie,Fe.data):S.texSubImage2D(S.TEXTURE_2D,Et,Ut,_e,Dt,wt,Ie,xn,Fe);H.pixelStorei(S.UNPACK_ROW_LENGTH,En),H.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ee),H.pixelStorei(S.UNPACK_SKIP_PIXELS,Os),H.pixelStorei(S.UNPACK_SKIP_ROWS,_n),H.pixelStorei(S.UNPACK_SKIP_IMAGES,Go),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&S.generateMipmap(Ot),H.unbindTexture()},this.initRenderTarget=function(T){V.get(T).__webglFramebuffer===void 0&&st.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?st.setTextureCube(T,0):T.isData3DTexture?st.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?st.setTexture2DArray(T,0):st.setTexture2D(T,0),H.unbindTexture()},this.resetState=function(){nt=0,Q=0,pt=null,H.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function Zu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new le;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Hm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Hm(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new jt(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function $u(i,t){if(t===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===aa||t===po){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===aa)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Gm(i){let t=new Map,e=new Map,n=i.clone();return Vm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Vm(i.children[n],t.children[n],e)}var kl=class extends Ii{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new Hl(e,he.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Hl(e,he.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _f(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ns.extractUrlBase(t);a=ns.resolveURL(l,this.path)}else a=ns.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new jr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Km){try{a[he.KHR_BINARY_GLTF]=new yf(t)}catch(u){s&&s(u);return}r=JSON.parse(a[he.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Tf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case he.KHR_MATERIALS_UNLIT:a[u]=new ef;break;case he.KHR_DRACO_MESH_COMPRESSION:a[u]=new vf(r,this.dracoLoader);break;case he.KHR_TEXTURE_TRANSFORM:a[u]=new Mf;break;case he.KHR_MESH_QUANTIZATION:a[u]=new bf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function l1(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function We(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var he={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(t){this.parser=t,this.name=he.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Lt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],An);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ir(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new eo(h),l.distance=u;break;case"spot":l=new to(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},ef=class{constructor(){this.name=he.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(t,e,n){let s=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],An),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ye))}return Promise.all(s)}},nf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Zt(r,r)}return Promise.all(s)}},rf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_DISPERSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},of=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},cf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SHEEN}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],An)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ye)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},lf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_VOLUME}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(r[0],r[1],r[2],An),Promise.all(s)}},uf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_IOR}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ff=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_SPECULAR}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(r[0],r[1],r[2],An),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ye)),Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=he.EXT_MATERIALS_BUMP}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=he.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return We(this.parser,t,this.name)!==null?Cn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=he.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},gf=class{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},xf=class{constructor(t){this.parser=t,this.name=he.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Hl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},_f=class{constructor(t){this.name=he.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let x=new kt,g=new O,m=new ke,y=new O(1,1,1),w=new Ln(p.geometry,p.material,f);for(let A=0;A<f;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,A),c.SCALE&&y.fromBufferAttribute(c.SCALE,A),w.setMatrixAt(A,x.compose(g,m,y));let M=null;for(let A in c)if(A==="_COLOR_0"){let R=c[A];w.instanceColor=new kn(R.array,R.itemSize,R.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let _=w.geometry;M=new le,M.name=_.name;for(let b in _.attributes)M.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),w.geometry=M}let R=c[A];M.setAttribute(A,new kn(R.array,R.itemSize,R.normalized))}Te.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Km="glTF",yo=12,Wm={JSON:1313821514,BIN:5130562},yf=class{constructor(t){this.name=he.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-yo,r=new DataView(t,yo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Wm.JSON){let l=new Uint8Array(t,yo+a,o);this.content=n.decode(l)}else if(c===Wm.BIN){let l=yo+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=he.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=wf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=wf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=ua[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(d)},o,l,An,f)})})}},Mf=class{constructor(){this.name=he.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},bf=class{constructor(){this.name=he.KHR_MESH_QUANTIZATION}},Gl=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,p=t*l,x=p-l,g=-2*d+3*f,m=d-f,y=1-g,w=m-f+u;for(let M=0;M!==o;M++){let A=a[x+M+o],R=a[x+M+c]*h,_=a[p+M+o],b=a[p+M]*h;r[M]=y*A+w*R+g*_+m*b}return r}},h1=new ke,Sf=class extends Gl{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return h1.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:Ze,9729:sn,9984:Kc,9985:sa,9986:cr,9987:$n},qm={33071:Pn,33648:kr,10497:pi},Ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u1={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new de({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),i.DefaultMaterial}function ur(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ui(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function d1(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function p1(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m1(i){let t,e=i.extensions&&i.extensions[he.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Qu(e.attributes):t=i.indices+":"+Qu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Qu(i.targets[n]);return t}function Qu(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var x1=new kt,Tf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new tr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ur(r,o,s),Ui(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[he.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ns.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ju[s.type],o=ua[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new jt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ju[s.type],l=ua[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=e.cache.get(y);w||(x=new l(o,m*d,s.count*d/h),w=new Yr(x,d/h),e.cache.add(y,w)),g=new Kr(w,c,f%d/h,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),g=new jt(x,c,p);if(s.sparse!==void 0){let m=Ju.SCALAR,y=ua[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new y(a[1],w,s.sparse.count*m),R=new l(a[2],M,s.sparse.count*c);o!==null&&(g=new jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=A.length;_<b;_++){let F=A[_];if(g.setX(F,R[_*c]),c>=2&&g.setY(F,R[_*c+1]),c>=3&&g.setZ(F,R[_*c+2]),c>=4&&g.setW(F,R[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Xm[f.magFilter]||sn,h.minFilter=Xm[f.minFilter]||$n,h.wrapS=qm[f.wrapS]||pi,h.wrapT=qm[f.wrapT]||pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ze&&h.minFilter!==sn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){e.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;e.isImageBitmapLoader===!0&&(x=function(g){let m=new rn(g);m.needsUpdate=!0,d(m)}),e.load(ns.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Ui(f,a),f.userData.mimeType=a.mimeType||g1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[he.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[he.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[he.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $r,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new vs,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return de}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[he.KHR_MATERIALS_UNLIT]){let u=s[he.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Lt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],An),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,Ye)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Pe);let h=r.alphaMode||ju.OPAQUE;if(h===ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ju.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Rn&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Zt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Rn&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Rn){let u=r.emissiveFactor;o.emissive=new Lt().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&a!==Rn&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ui(u,r),e.associations.set(u,{materials:t}),r.extensions&&ur(s,u,r),u})}createUniqueName(t){let e=Le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[he.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Ym(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],h=m1(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[he.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ym(new le,l,e),l.mode===jn.TRIANGLE_STRIP?f=f.then(d=>$u(d,po)):l.mode===jn.TRIANGLE_FAN&&(f=f.then(d=>$u(d,aa))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?f1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,y=l[d];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&M?new Ki(x,y):new Qt(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===jn.LINES)m=new $s(x,y);else if(g.mode===jn.LINE_STRIP)m=new Zs(x,y);else if(g.mode===jn.LINE_LOOP)m=new Wa(x,y);else if(g.mode===jn.POINTS)m=new Js(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&p1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Ui(m,r),g.extensions&&ur(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&ur(s,u[0],r),u[0];let f=new Ve;r.extensions&&ur(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new nn(Dl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ui(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new kt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Zi(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let w=0,M=f.length;w<M;w++){let A=f[w],R=d[w],_=p[w],b=x[w],F=g[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,R,_,b,F);if(C)for(let I=0;I<C.length;I++)m.push(C[I])}let y=new Ja(r,void 0,m);return Ui(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,x1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ci:l.length>1?h=new Ve:l.length===1?h=l[0]:h=new Te,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ui(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){let u=new kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Ve;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&ur(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(Gm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ws[r.path]===ws.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(ws[r.path]){case ws.weights:h=Qi;break;case ws.rotation:h=ts;break;case ws.translation:case ws.scale:h=bs;break;default:n.itemSize===1?h=Qi:h=bs;break}let u=s.interpolation!==void 0?u1[s.interpolation]:qs,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new h(c[d]+"."+ws[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Ef(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof ts?Sf:Gl;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _1(i,t,e){let n=t.attributes,s=new Bn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=Ef(ua[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Ef(ua[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ym(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=wf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return ce.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ce.workingColorSpace}" not supported.`),Ui(i,t),_1(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?d1(i,t.targets,e):i})}var mt=(i,t,e)=>i<t?t:i>e?e:i,Gt=(i,t,e)=>i+(t-i)*e,ie=(i,t,e)=>{let n=mt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Es(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var fa=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function y1(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Gt(Gt(fa(e,n),fa(e+1,n),a),Gt(fa(e,n+1),fa(e+1,n+1),a),o)}function Wn(i,t,e=4){let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*y1(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var zi=2450,wn=700,ye=zi/wn,zt=zi/2,Vn=-2.2,$t={x:-165,z:222,w:120,d:84},Oi={x:126,z:233,w:146,d:134},da={x:325,z:190,r:78},dr={x:885,z:45,r:285,h:25},dn={x:905,z:-32,w:190,d:124,t:10.5},Qn={x:0,z:458,w:590,d:62},Ue={x:985,z:128,r:46,y:18.6},Qm=(i,t)=>Math.max(Math.abs(i-dn.x)-dn.w/2,Math.abs(t-dn.z)-dn.d/2)+(Wn(i/26+4,t/26,2)-.5)*13,t0=(i,t)=>Math.abs(i-dn.x)<110&&Math.abs(t-dn.z)<76&&Qm(i,t)<3;function Af(i,t){let e=Math.hypot(i,t),n=(Wn(i/150,t/150,3)-.5)*13+3,s=122*Math.exp(-(((i-20)/225)**2+((t+335)/180)**2));n+=s+(Wn(i/70+40,t/70,3)-.5)*s*.22;let r=ie(470,690,e+(Wn(i/120+9,t/120,2)-.5)*120),a=Math.hypot((i-dr.x)/1.02,(t-dr.z)/1)+(Wn(i/110+21,t/110+5,2)-.5)*90,o=1-ie(dr.r*.92,dr.r*1.3,a);if(n+=r*(95+Wn(i/95+3,t/95,4)*175)*(1-o),o>0&&(n=Gt(n,dr.h+(Wn(i/130+7,t/130+3,3)-.5)*15,o)),o>.5){let l=Math.hypot(i-Ue.x,(t-Ue.z)/1.1)+(Wn(i/30,t/30+8,2)-.5)*16;n=Gt(Ue.y-6,n,ie(Ue.r*.55,Ue.r*1.3,l))}let c=Math.hypot((i-da.x)/1.15,t-da.z)+(Wn(i/40,t/40,2)-.5)*26;return n=Gt(-8,n,ie(da.r*.55,da.r*1.25,c)),n}var v1=[{id:"tal",w:8,closed:!0,type:"asphalt",p:[[-40,150],[60,165],[150,130],[225,70],[330,60],[430,110],[455,200],[420,290],[320,320],[200,300],[110,330],[0,370],[-130,360],[-250,320],[-330,250],[-350,150],[-300,60],[-210,40],[-130,90]]},{id:"pass",w:7.2,type:"asphalt",p:[[-210,40],[-232,-20],[-190,-80],[-90,-95],[20,-88],[95,-105],[105,-150],[35,-172],[-80,-165],[-160,-185],[-165,-235],[-85,-257],[20,-245],[88,-275],[75,-325],[15,-350],[35,-400],[120,-410],[195,-365],[235,-295],[215,-225],[262,-165],[325,-115],[300,-50],[252,10],[225,70]]},{id:"gasse",w:6,type:"asphalt",p:[[5,158],[12,205],[40,250],[20,310],[0,370]]},{id:"zufahrt",w:6,type:"asphalt",p:[[-130,90],[-150,130],[-162,185]]},{id:"schotter",w:4.6,type:"gravel",p:[[-350,150],[-395,60],[-385,-40],[-330,-120],[-310,-210],[-235,-295],[-130,-325],[-50,-322],[15,-350]]},{id:"kart",w:9,closed:!0,type:"asphalt",kerb:!0,step:2,name:"Kartbahn",p:[[112,183],[150,180],[180,190],[186,210],[166,224],[130,214],[112,228],[128,246],[166,242],[186,258],[172,284],[126,290],[90,280],[92,252],[78,228],[72,200]]},{id:"kartzu",w:5.5,type:"asphalt",p:[[30,229],[52,222],[76,220]]},{id:"cross",w:8,closed:!0,type:"dirt",step:1,name:"Crossstrecke",p:[[-120,-62],[-60,-62],[0,-58],[60,-60],[120,-62],[168,-56],[196,-36],[194,-8],[170,4],[125,-8],[80,-26],[40,-30],[6,-22],[-8,-4],[12,16],[60,16],[110,22],[150,34],[176,50],[140,64],[80,62],[20,60],[-40,52],[-92,46],[-138,34],[-164,6],[-158,-30]]},{id:"crosszu",w:4.6,type:"gravel",p:[[-130,90],[-118,66],[-98,50]]},{id:"seeweg",w:4.2,type:"gravel",p:[[225,70],[215,140],[200,200],[215,260],[200,300]]},{id:"ring",w:7.4,closed:!0,type:"asphalt",name:"Osttal",p:[[757,142],[800,212],[885,248],[985,226],[1052,160],[1072,60],[1040,-50],[960,-122],[860,-134],[772,-88],[728,-8],[727,75]]},{id:"tunnel",w:8,type:"asphalt",lin:!0,tun:1,p:[[455,200],[482,196],[520,182],[570,168],[620,160],[670,158],[715,152],[757,142]]},{id:"dorf",w:6,type:"asphalt",p:[[727,75],[775,62],[830,72],[880,96],[915,150],[920,200],[930,242]]},{id:"hoch",w:7,type:"asphalt",sm:40,mx:.2,tun:1,p:[[860,-134],[838,-182],[780,-205],[712,-198],[655,-232],[662,-290],[712,-330],[690,-382],[618,-392],[560,-352],[505,-322],[452,-346],[395,-382],[335,-384],[288,-346],[264,-310],[235,-295]]},{id:"bruchzu",w:5.4,type:"gravel",p:[[960,-122],[955,-94],[928,-62],[890,-44],[856,-26]]},{id:"feldzu",w:6,type:"asphalt",p:[[0,370],[4,402],[0,446]]},{id:"feld",w:24,type:"asphalt",lin:!0,cw:34,name:"Flugplatz",p:[[-275,458],[0,458],[275,458]]},{id:"wald",w:3.6,type:"gravel",p:[[-395,60],[-438,78],[-462,20],[-440,-30],[-470,-86],[-436,-134],[-458,-190],[-408,-222],[-392,-272],[-340,-262],[-310,-210]]}],M1=[[-205,238,90,"L"],[-140,206,270,"L"],[-178,252,90,"S"],[-135,245,270,"S"],[-60,345,100,"S",1],[-262,-95,10,"L"],[-268,240,150,"L"],[-20,-300,170,"L"],[60,-205,180,"S"],[-285,180,60,"L"],[270,-20,160,"S"],[270,35,270,"L"],[868,-60,90,"XL"],[940,-4,270,"XL"],[905,12,90,"L"],[846,-16,100,"L"],[972,-42,180,"S"],[760,20,350,"L"]],b1={S:{L:4.5,W:3.4,H:1.15},L:{L:8,W:4.4,H:2.5},XL:{L:12,W:6.6,H:3.75}};function S1(i,t,e=3){let n=new Za(i.map(o=>new O(o[0],0,o[1])),t,"centripetal"),s=n.getLength();n.arcLengthDivisions=600,n.updateArcLengths();let r=Math.round(s/e),a=[];for(let o=0;o<(t?r:r+1);o++){let c=n.getPointAt(o/r);a.push({x:c.x,z:c.z,h:0})}return{s:a,len:s,step:s/r}}var fr=10,Zm=Math.ceil(zi/fr),Xl=class{constructor(){this.roads=[];for(let t of v1)this.roads.push({...t,...S1(this.square(t),t.closed,t.step)});this.joins(),this.hashGrid=new Map,this.kartH=Af(Oi.x,Oi.z)*.4+2.2,this.parkH=Af($t.x,$t.z)*.5+1.5,this.feldH=4.6,this.bruchH=dr.h-dn.t,this.profile(),this.carve(),this.under(),this.index(),this.ramps=M1.map(([t,e,n,s,r])=>{let a=-n*Math.PI/180,o=b1[s],c=-Math.sin(a),l=-Math.cos(a),h=this.ground(t-c*o.L/2,e-l*o.L/2,!0).h,u=this.ground(t+c*o.L/2,e+l*o.L/2,!0).h;return{x:t,z:e,yaw:a,t:s,...o,fx:c,fz:l,a:h,b:u}}),this.circles=[],this.boxes=[],this.cgrid=new Map}square(t){if(!["tunnel","hoch","dorf","bruchzu","feldzu","wald"].includes(t.id))return t.p;let e=t.p.map(n=>[...n]);for(let n of[0,1]){n&&e.reverse();let s=this.parent(e[0][0],e[0][1]);if(s){let{o:r,i:a}=s,o=r.s,c=o.length,l=o[a],h=o[(a+c-1)%c],u=o[(a+1)%c],f=Math.hypot(u.x-h.x,u.z-h.z),d=-(u.z-h.z)/f,p=(u.x-h.x)/f,x=1;for(;x<e.length-2&&Math.hypot(e[x][0]-l.x,e[x][1]-l.z)<30;)x++;(e[x][0]-l.x)*d+(e[x][1]-l.z)*p<0&&(d=-d,p=-p),e=[[l.x,l.z],[l.x+d*11,l.z+p*11],[l.x+d*22,l.z+p*22],...e.slice(x)]}n&&e.reverse()}return e}parent(t,e,n){let s=8,r=null;for(let a of this.roads)a!==n&&a.s.forEach((o,c)=>{let l=Math.hypot(o.x-t,o.z-e);l<s&&(a.closed||c>3&&c<a.s.length-4)&&(s=l,r={o:a,i:c})});return r}joins(){this.J=[];for(let t of this.roads)if(!t.closed)for(let e of[0,1]){let n=t.s,s=n[e?n.length-1:0],r=this.parent(s.x,s.z,t);r&&r.o.type!=="dirt"&&this.J.push({r:t,e,o:r.o,i:r.i})}}flat(t,e){let n=e.length;for(let s of this.J){if(s.o!==t)continue;let r=e[s.i],a=e.slice();for(let o=0;o<n;o++){let c=Math.abs(o-s.i);t.closed&&(c=Math.min(c,n-c));let l=c*t.step;l<60&&(a[o]=Gt(r+(e[o]-r)*.25,e[o],ie(8,60,l)))}for(let o=0;o<n;o++)e[o]=a[o]}}mouths(){for(let t of this.J){let e=t.e?[...t.r.s].reverse():t.r.s,n=t.o.s[t.i],s=e[Math.min(e.length-1,Math.round(9/t.r.step))],r=Math.hypot(s.x-e[0].x,s.z-e[0].z),a=(s.x-e[0].x)/r,o=(s.z-e[0].z)/r,c=-n.dz,l=n.dx;c*a+l*o<0&&(c=-c,l=-l),Object.assign(t,{x:e[0].x,z:e[0].z,q:n,ux:a,uz:o,vx:-o,vz:a,un:a*c+o*l,vn:-o*c+a*l,nx:c,nz:l,s:e,st:t.r.step,hw:t.r.w/2,D0:t.o.w/2-.42,R:t.r.type==="asphalt"?7:0});let h=t.o.s,u=h.length;t.plane=(f,d)=>{let p=mt(((f-n.x)*n.dx+(d-n.z)*n.dz)/t.o.step,-9,9),x=Math.floor(p),g=m=>h[t.o.closed?(t.i+m+u)%u:mt(t.i+m,0,u-1)].h;return Gt(g(x),g(x+1),p-x)},t.w=(f,d)=>ie(0,15,Math.abs((f-n.x)*c+(d-n.z)*l)-t.o.w/2-1);for(let f=0;f<Math.min(e.length,34/t.st);f++)e[f].j||(e[f].j=t)}}side(t,e,n,s){return t.j?Gt(t.j.plane(e,n),s,t.j.w(e,n)):s}mouth(t,e,n){let s=e-t.x,r=n-t.z;if(s*s+r*r>420)return null;let a=s*t.ux+r*t.uz,o=s*t.vx+r*t.vz,c=a-(t.D0-o*t.vn)/t.un;return c<0||c>9?null:Math.abs(o)<t.hw+this.flare(t,c)?c:null}flare(t,e){let n=mt(1-e/t.R,0,1);return t.R?t.R*(1-Math.sqrt(1-n*n))*.9:0}mouthH(t,e,n){let s=mt((e-t.x)*t.ux+(n-t.z)*t.uz,0,30)/t.st,r=Math.min(t.s.length-2,s|0);return Gt(t.plane(e,n),Gt(t.s[r].h,t.s[r+1].h,Math.min(1,s-r)),t.w(e,n))}roadH0(t,e){let n=this.roadH1(t,e),s=Math.max(Math.abs(t-Qn.x)-Qn.w/2,Math.abs(e-Qn.z)-Qn.d/2);if(s<46&&(n=Gt(this.feldH,n,ie(2,46,s))),Math.abs(t-dn.x)<140&&Math.abs(e-dn.z)<106){let r=-Qm(t,e);if(r>-4){let a=r/13,o=Math.floor(a),c=mt(o+ie(.52,.98,a-o),0,3);n=Gt(n,dr.h-dn.t*c/3,ie(-4,1,r))}}return n}roadH1(t,e){let n=Math.max(Math.abs(t-$t.x)-$t.w/2,Math.abs(e-$t.z)-$t.d/2),s=Math.max(Math.abs(t-Oi.x)-Oi.w/2,Math.abs(e-Oi.z)-Oi.d/2),r=Af(t,e);return s<26&&(r=Gt(this.kartH+Math.sin(t*.03)*.7+Math.cos(e*.04)*.5,r,ie(0,26,s))),Gt(this.parkH,r,ie(4,34,n))}profile(){let t=[];for(let e of this.roads){let n=e.s,s=n.length,r=n.map(o=>Math.max(this.roadH0(o.x,o.z),Vn+2.2)),a=o=>e.closed?r[(o+s)%s]:r[mt(o,0,s-1)];for(let o=0;o<3;o++){let c=Math.round((e.sm||(e.type==="gravel"?12:e.type==="dirt"?16:24))/e.step);r=r.map((l,h)=>{let u=0;for(let f=-c;f<=c;f++)u+=a(h+f);return u/(2*c+1)})}if(e.mx)for(let o=0;o<4;o++){let c=e.mx*e.step,l=r.slice(),h=r.slice();for(let u=1;u<s;u++)l[u]=mt(l[u],l[u-1]-c,l[u-1]+c);for(let u=s-2;u>=0;u--)h[u]=mt(h[u],h[u+1]-c,h[u+1]+c);r=l.map((u,f)=>{let d=f/(s-1);return u*(1-d)+h[f]*d}),r=r.map((u,f)=>{let d=0;for(let p=-8;p<=8;p++)d+=a(f+p);return d/17})}if(this.flat(e,r),e.lin){let o=h=>{let u=1e9,f=r[h];for(let d of t)for(let p of d.s){let x=Math.hypot(p.x-n[h].x,p.z-n[h].z);x<u&&(u=x,f=p.h)}return u<8?f:e.id==="feld"?this.feldH:r[h]},c=o(0),l=o(s-1);r=r.map((h,u)=>Gt(c,l,e.id==="feld"?u/(s-1):ie(0,1,u/(s-1))))}if(!e.closed)for(let o of[0,s-1]){let c=1e9,l=null;for(let h of t)for(let u of h.s){let f=Math.hypot(u.x-n[o].x,u.z-n[o].z);f<c&&(c=f,l=u.h)}if(c<8){let h=3/e.step,u=l-r[o];for(let f=0;f<s;f++)r[f]+=u*(1-ie(3*h,34*h,Math.abs(f-o)))}}if(n.forEach((o,c)=>{o.h=r[c];let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)],u=Math.hypot(h.x-l.x,h.z-l.z);o.dx=(h.x-l.x)/u,o.dz=(h.z-l.z)/u,o.hb=o.h}),e.tun){let o=n.map(c=>this.roadH0(c.x,c.z)-c.h);e.tuns=[];for(let c=0;c<s;c++)if(o[c]>10){let l=c;for(;l+1<s&&(o[l+1]>8.5||o[l+2]>10);)l++;(l-c)*e.step>24&&e.tuns.push([c,l]),c=l}n.forEach((c,l)=>{let h=e.tuns.some(([u,f])=>l>=u-1&&l<=f+1);c.cw=h?12:mt(26+Math.max(0,o[l])*.4,26,38),c.tu=e.tuns.some(([u,f])=>l>=u&&l<=f)})}e.type==="dirt"&&this.jumps(e),n.forEach((o,c)=>{let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)];o.sl=(h.h-l.h)/(2*e.step)}),t.push(e)}this.mouths()}jumps(t){let e=t.s,n=e.length,s=l=>{let h=e[l%n],u=e[(l+9)%n];return Math.abs(h.dx*u.dz-h.dz*u.dx)},r=(l,h,u)=>{for(let f=0;f<=h;f++){let d=e[(l+f)%n];d.h=d.hb+Math.max(d.h-d.hb,u(f))}},a=l=>l*l*(3-2*l),o=[[26,l=>1.75*a(mt(l/7,0,1))*a(mt((26-l)/11,0,1))],[30,l=>l<4||l>28?0:.42*Math.sin((l-4)/24*Math.PI*10-1.57)+.42],[24,l=>1.35*Math.max(a(mt(l/5,0,1))*a(mt((9-l)/4,0,1)),a(mt((l-13)/4,0,1))*a(mt((24-l)/6,0,1)))],[20,l=>1.1*Math.sin(Math.PI*l/20)**2],[30,l=>2.2*a(mt(l/8,0,1))*a(mt((30-l)/13,0,1))],[38,l=>2.6*Math.max(a(mt(l/7,0,1))*a(mt((11-l)/3,0,1)),a(mt((l-21)/4,0,1))*a(mt((38-l)/11,0,1)))],[44,l=>l<4||l>40?0:.55*Math.sin((l-4)/36*Math.PI*12-1.57)+.55],[32,l=>Math.max(1.5*a(mt(l/6,0,1))*a(mt((10-l)/3,0,1)),1.9*a(mt((l-13)/3,0,1))*a(mt((32-l)/10,0,1)))]],c=0;t.feat=[];for(let l=14;l<n-30;){let h=o[c%o.length][0],u=!0;for(let f=-6;f<h+4;f++)s(l+f+n)>.3&&(u=!1);u?(r(l,h,o[c%o.length][1]),t.feat.push(l),c++,l+=h+14):l+=3}}carve(){let t=wn+1,e=this.H=new Float32Array(t*t),n=this.D=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Float32Array(t*t).fill(26),a=this.TU=new Uint8Array(t*t);for(let c=0;c<t;c++)for(let l=0;l<t;l++)e[c*t+l]=this.roadH0(l*ye-zt,c*ye-zt);this.H0=e.slice();let o=38;for(let c of this.roads)for(let l of c.s){let h=Math.max(0,Math.ceil((l.x-o+zt)/ye)),u=Math.min(wn,Math.floor((l.x+o+zt)/ye)),f=Math.max(0,Math.ceil((l.z-o+zt)/ye)),d=Math.min(wn,Math.floor((l.z+o+zt)/ye));for(let p=f;p<=d;p++)for(let x=h;x<=u;x++){let g=x*ye-zt-l.x,m=p*ye-zt-l.z,y=Math.hypot(g,m)-c.w/2,w=p*t+x;y<n[w]&&(n[w]=y,s[w]=l.hb,r[w]=l.cw||c.cw||26,a[w]=l.tu?1:0)}}for(let c=0;c<t;c++)for(let l=0;l<t;l++)Math.abs(l*ye-zt-$t.x)<$t.w/2+ye&&Math.abs(c*ye-zt-$t.z)<$t.d/2+ye&&(e[c*t+l]=this.parkH-.16);for(let c=0;c<e.length;c++)n[c]<30&&(e[c]=Gt(s[c]-.2,e[c],ie(r[c]<20?2.5:4.5,r[c],n[c])));for(let c of this.roads){let l=c.s,h=l.length,u=c.w/2+ye*1.25;for(let f=0;f<h;f++){let d=l[f],p=l[c.closed?(f+h-1)%h:Math.max(0,f-1)],x=l[c.closed?(f+1)%h:Math.min(h-1,f+1)],g=(x.hb-p.hb)/(2*c.step);for(let m=Math.ceil((d.z-u+zt)/ye);m<=(d.z+u+zt)/ye;m++)for(let y=Math.ceil((d.x-u+zt)/ye);y<=(d.x+u+zt)/ye;y++){let w=y*ye-zt-d.x,M=m*ye-zt-d.z,A=w*d.dx+M*d.dz;if(w*w+M*M>u*u||Math.abs(A)>c.step+.6)continue;let R=m*t+y,_=d.hb+g*A-.2;e[R]>_&&(e[R]=_)}}}}under(){let t=wn+1;for(let e of this.J)for(let n=Math.ceil((e.z-22+zt)/ye);n<=(e.z+22+zt)/ye;n++)for(let s=Math.ceil((e.x-22+zt)/ye);s<=(e.x+22+zt)/ye;s++){let r=s*ye-zt,a=n*ye-zt,o=(r-e.x)*e.ux+(a-e.z)*e.uz,c=Math.abs((r-e.x)*e.vx+(a-e.z)*e.vz),l=Math.abs((r-e.q.x)*e.nx+(a-e.q.z)*e.nz);if(o>0&&o<22&&c<e.hw+11||l<e.o.w/2+4&&c<18){let h=n*t+s,u=this.mouthH(e,r,a)-.22;this.H[h]>u?this.H[h]=u:c<e.hw+8&&o<14&&(this.H[h]=Math.max(this.H[h],u-.25))}}}index(){this.roads.forEach((t,e)=>{let n=t.s.length,s=t.closed?n:n-1;for(let r=0;r<s;r++){let a=t.s[r],o=t.s[(r+1)%n],c=t.w/2+3;for(let l=Math.floor((Math.min(a.z,o.z)-c+zt)/fr);l<=Math.floor((Math.max(a.z,o.z)+c+zt)/fr);l++)for(let h=Math.floor((Math.min(a.x,o.x)-c+zt)/fr);h<=Math.floor((Math.max(a.x,o.x)+c+zt)/fr);h++){let u=l*Zm+h,f=this.hashGrid.get(u);f||this.hashGrid.set(u,f=[]),f.push([e,r])}}})}terrain(t,e){let n=mt((t+zt)/ye,0,wn-.001),s=mt((e+zt)/ye,0,wn-.001),r=n|0,a=s|0,o=n-r,c=s-a,l=wn+1,h=this.H,u=a*l+r;return o+c<1?h[u]+(h[u+1]-h[u])*o+(h[u+l]-h[u])*c:h[u+l+1]+(h[u+l]-h[u+l+1])*(1-o)+(h[u+1]-h[u+l+1])*(1-c)}top(t,e){let n=this.H;this.H=this.H0;let s=this.terrain(t,e);return this.H=n,s}tunnelAt(t,e){let n=null,s=1e9;for(let r of this.roads)for(let[a,o]of r.tuns||[])for(let c=a;c<=o;c++){let l=r.s[c],h=(l.x-t)**2+(l.z-e)**2;h<s&&(s=h,n={q:l,w:r.w/2+1.5})}return n&&s<(n.w+2)**2?n:null}ground(t,e,n){let s=this.terrain(t,e),r="grass",a=9,o=this.hashGrid.get(Math.floor((e+zt)/fr)*Zm+Math.floor((t+zt)/fr));if(o)for(let[l,h]of o){let u=this.roads[l],f=u.s[h],d=u.s[(h+1)%u.s.length],p=d.x-f.x,x=d.z-f.z,g=mt(((t-f.x)*p+(e-f.z)*x)/(p*p+x*x),0,1),m=Math.hypot(t-f.x-p*g,e-f.z-x*g)-u.w/2;if(m<a){a=m;let y=u.type==="dirt"?2.4:1.2;if(m<y){let w=Gt(f.h,d.h,g);(f.j||d.j)&&(w=this.side(f.j?f:d,t,e,w)),s=m<0?w:Gt(w,this.terrain(t,e),m/y),m<.3&&(r=u.type)}}}Math.abs(t-$t.x)<$t.w/2&&Math.abs(e-$t.z)<$t.d/2&&(s=this.parkH,r="asphalt");for(let l of this.J)r!=="asphalt"&&l.R&&this.mouth(l,t,e)!==null&&(s=this.mouthH(l,t,e),r="asphalt",a=-.1);r==="grass"&&t>780&&t0(t,e)&&(r="gravel");let c=null;if(!n)for(let l of this.ramps){let h=t-l.x,u=e-l.z;if(h*h+u*u>60)continue;let f=h*l.fx+u*l.fz,d=h*-l.fz+u*l.fx;if(Math.abs(f)<l.L/2&&Math.abs(d)<l.W/2){let p=f/l.L+.5,x=Gt(l.a,l.b,p)+l.H*p**1.6+.035;x>s&&(s=x,r="asphalt",c=l)}}return{h:s,type:r,ramp:c,d:a}}addCircle(t,e,n,s,r){let a={x:t,z:e,r:n,h:s,kind:r},o=Math.floor((e+zt)/12)*400+Math.floor((t+zt)/12),c=this.cgrid.get(o);return c||this.cgrid.set(o,c=[]),c.push(a),a}near(t,e,n){for(let a of this.movers||[])Math.abs(a.x-t)<3&&Math.abs(a.z-e)<3&&n(a);let s=Math.floor((t+zt)/12),r=Math.floor((e+zt)/12);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.cgrid.get((r+a)*400+s+o);if(c)for(let l of c)n(l)}}addBox(t,e,n,s,r,a,o){this.boxes.push({x:t,z:e,c:Math.cos(n),s:Math.sin(n),hw:s,hd:r,top:a,kind:o,r:Math.hypot(s,r)})}};function rs(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new js(s);return r.colorSpace=Ye,r.anisotropy=8,n&&(r.wrapS=r.wrapT=pi),r}function w1(i,t,e,n,s,r,a,o=1.5,c=Es(3)){for(let l=0;l<n;l++){let h=s+c()*(r-s)|0;i.fillStyle=`rgba(${h},${h},${h},${a})`;let u=.5+c()*o;i.fillRect(c()*t,c()*e,u,u)}}var Ke={},Wl={value:0},$m={value:new O},Jm={value:100};async function e0(i){let t=new tr,e=["grass.jpg","rock.jpg","dirt.jpg","asphalt.jpg","plaster.jpg","wood.jpg","roof.jpg","stone.jpg","plants.webp","far.webp"],n=["rock_n.jpg","dirt_n.jpg","asphalt_n.jpg","plaster_n.jpg","wood_n.jpg","roof_n.jpg","stone_n.jpg","water_n.jpg"];await Promise.all([...e,...n].map(async s=>{let r=await t.loadAsync("textures/"+s);r.wrapS=r.wrapT=pi,r.anisotropy=8,e.includes(s)&&(r.colorSpace=Ye),s.endsWith("webp")&&(r.flipY=!1,r.wrapS=r.wrapT=Pn,r.anisotropy=4),Ke[s.split(".")[0]]=r,i?.()}))}var Pf=(i,t,e,n,s,r)=>{let a=Ke[n].image,o=t/r*s;for(let c=0;c<e;c+=o)for(let l=0;l<t;l+=o)i.drawImage(a,l,c,o+1,o+1)},Rf=(i,t,e,n,s,r,a=.12)=>{for(let o of n){let c=i.createLinearGradient(t*(o-a),0,t*(o+a),0);c.addColorStop(0,s+"00"),c.addColorStop(.5,s+r),c.addColorStop(1,s+"00"),i.fillStyle=c,i.fillRect(0,0,t,e)}};function E1(i,t){return rs(1024,1536,(e,n,s)=>{let r=Es(8+t),a=n/t;if(Pf(e,n,s,"asphalt",3,t),Rf(e,n,s,i==="kerb"?[.5]:[.2,.33,.67,.8],"#1b1c1e",i==="kerb"?"66":"40",i==="kerb"?.3:.08),i!=="kerb"){for(let c=0;c<4;c++)e.fillStyle=`rgba(28,29,31,${.14+r()*.14})`,e.fillRect((.08+r()*.6)*n,r()*s,(1+r()*1.6)*a,(.7+r()*2)*a);e.strokeStyle="#1c1d1f99";for(let c=0;c<11;c++){e.lineWidth=1+r()*2;let l=r()*n,h=r()*s,u=r()*6;e.beginPath(),e.moveTo(l,h);for(let f=0;f<60;f++)u+=(r()-.5)*1.1,e.lineTo(l+=Math.cos(u)*7,h+=Math.sin(u)*7+2);e.stroke()}}let o=(c,l,h,u)=>{e.fillStyle="#e6e5de",e.globalAlpha=.86,e.fillRect(c,l,h,u),e.globalAlpha=1;for(let f=0;f<u*h/55;f++)e.fillStyle=`rgba(70,71,74,${r()*.6})`,e.fillRect(c+r()*h,l+r()*u,1+r()*3,1+r()*3)};if(i==="kerb"){for(let c of[0,n-.62*a])for(let l=0;l<12;l++)e.fillStyle=l%2?"#b8222a":"#dedcd4",e.fillRect(c,l*s/12,.62*a,s/12);w1(e,.62*a,s,1500,20,90,.3,3),o(.68*a,0,.1*a,s),o(n-.78*a,0,.1*a,s)}else o(.18*a,0,.12*a,s),o(n-.3*a,0,.12*a,s),i==="line"&&(o(n/2-.06*a,0,.12*a,s*.25),o(n/2-.06*a,s*.5,.12*a,s*.25))})}var T1=(i,t)=>rs(1024,1536,(e,n,s)=>{let r=Es(5),a=n/i;if(Pf(e,n,s,"dirt",2.6,i),t){e.fillStyle="#4a321caa",e.fillRect(0,0,n,s);for(let o=0;o<26;o++){let c=(.12+r()*.76)*n;e.strokeStyle=`rgba(${r()<.6?"30,19,10":"150,112,74"},${.16+r()*.25})`,e.lineWidth=(.05+r()*.13)*a,e.beginPath();for(let l=-20;l<=s+20;l+=32)e.lineTo(c+Math.sin(l/s*Math.PI*2+o)*.35*a,l);e.stroke()}}else Rf(e,n,s,[.28,.72],"#cdbb98","88",.15),Rf(e,n,s,[.5],"#5f7038","aa",.1);if(!t)for(let o of[0,1])for(let c=0;c<900;c++){let l=r()**2*.5*a,h=r()*s;e.strokeStyle=["#5d7433","#6f8840","#4c612c"][c%3],e.lineWidth=2.5,e.beginPath(),e.moveTo(o?n-l:l,h),e.lineTo((o?n-l:l)+(r()-.5)*16,h-10-r()*12),e.stroke()}});function Cf(i,t){let e=new de({vertexColors:!0,roughness:.96,side:t?Pe:Zn});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:Ke.grass},tR:{value:Ke.rock},tD:{value:Ke.dirt},nR:{value:Ke.rock_n}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=mud;wP=position;wN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`).replace("#include <normal_fragment_maps>",i?"#include <normal_fragment_maps>":`#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`)},e}function jm(i,t={}){let e=new de({map:i,alphaTest:t.at||.42,side:Pe,roughness:.92,color:t.color||"#ffffff"});return e.onBeforeCompile=n=>{n.uniforms.uT=Wl,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${t.sway||".012*max(position.y-1.,0.)"}*vec2(1.,.6);
#endif`).replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>"),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},e}var A1=()=>rs(2048,1434,(i,t,e)=>{let n=t/$t.w;Pf(i,t,e,"asphalt",6,$t.w),i.strokeStyle="#f1f1ec",i.lineWidth=.18*n,i.strokeRect(1*n,1*n,t-2*n,e-2*n);for(let r=0;r<t/n/2;r++)for(let a of[0,e-1*n])i.fillStyle=r%2?"#c9242b":"#f0efe9",i.fillRect(r*2*n,a,2*n,1*n);i.fillStyle="#f1f1ec",i.font=`italic 800 ${2.6*n}px "Barlow Condensed",Arial Narrow,Arial`,i.textAlign="center",i.textBaseline="middle",i.fillRect(6*n,12*n,108*n,.14*n),i.fillRect(6*n,19*n,108*n,.14*n);for(let r=0;r<=100;r+=10)i.fillRect((10+r)*n,12*n,.14*n,7*n),r&&i.fillText(r,(10+r)*n,10*n);i.fillText("WHEELIE",16*n,22*n),i.lineWidth=.16*n,i.strokeStyle="#ffffff99";for(let[r,a]of[[30,9],[90,9]])i.beginPath(),i.arc(r*n,70*n>e?e-12*n:70*n,a*n,0,7),i.stroke();i.strokeStyle="#1c1c1e66",i.lineWidth=.22*n;let s=Es(12);for(let r=0;r<46;r++){let a=s()*6,o=(4+s()*10)*n;i.beginPath(),i.arc((12+s()*96)*n,(28+s()*46)*n,o,a,a+1+s()*2),i.stroke()}},!1),If=new de({vertexColors:!0,roughness:.88}),Lf=new de({vertexColors:!0,roughness:.16,metalness:.25});function n0(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[[],[]];return i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld)),a=s.material.color.clone();s.material.emissiveIntensity&&s.material.emissive.r>.1&&a.copy(s.material.emissive),t&&s.material.name==="body"&&a.set(t);let o=r.attributes.position.count,c=new Float32Array(o*3);for(let l=0;l<o;l++)a.toArray(c,l*3);r.setAttribute("color",new jt(c,3));for(let l of Object.keys(r.attributes))["position","normal","color"].includes(l)||r.deleteAttribute(l);n[s.material.roughness<.35?1:0].push(r)}),n.map(s=>s.length?Zu(s):null)}var R1,C1=()=>R1||=Object.fromEntries(["plaster","wood","roof","stone"].map(i=>[i,new de({vertexColors:!0,map:Ke[i],normalMap:Ke[i+"_n"],roughness:i==="roof"?.8:.92})])),P1=i=>/^wall_|churchw/.test(i)?"plaster":/^(wood|ply)/.test(i)?"wood":/^(tile|slate)/.test(i)?"roof":i==="stone"?"stone":null;function I1(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e={};return i.traverse(n=>{if(!n.isMesh)return;let s=P1(n.material.name)||(n.material.roughness<.35?"gloss":"vc"),r=!["gloss","vc"].includes(s),a=n.geometry.clone().applyMatrix4(t.clone().multiply(n.matrixWorld)),o=n.material.color.clone();r&&o.multiplyScalar(1.45),n.material.emissive?.r>.1&&o.copy(n.material.emissive);let c=a.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)o.toArray(l,h*3);a.setAttribute("color",new jt(l,3)),r&&!a.attributes.uv&&a.setAttribute("uv",new jt(new Float32Array(c*2),2));for(let h of Object.keys(a.attributes))(r?["position","normal","color","uv"]:["position","normal","color"]).includes(h)||a.deleteAttribute(h);(e[s]||=[]).push(a)}),Object.entries(e).map(([n,s])=>[Zu(s),n==="gloss"?Lf:n==="vc"?If:C1()[n]])}function i0(i,t,e,n,s){let r=n===0,a=k=>t.getObjectByName(k),o=Es(77),c=new Te,l={tiles:[],water:null},h=(k,S,J={})=>{if(!S.length)return[];let Y=[];for(let[K,H]of I1(a(k))){let X=new Ln(K,H,S.length);S.forEach((V,st)=>{c.position.set(V.x,V.y,V.z),c.rotation.set(V.pitch||0,V.yaw||0,0,"YXZ");let E=V.s||1;c.scale.set(E,E*(V.sy||1),E),c.updateMatrix(),X.setMatrixAt(st,c.matrix),J.vary&&X.setColorAt(st,new Lt().setHSL(.25+V.c*.06,.1*V.c,.82+V.c*.18))}),X.castShadow=J.shadow!==!1,X.receiveShadow=!0,X.computeBoundingSphere(),e.add(X),Y.push(X)}return Y},u=(k,S)=>i.ground(k,S,!0).h,f=Cf(r),d=wn+1,p=i.H,x=50,g=new Lt,m=new Lt,y=(k,S)=>{let J=p[S*d+Math.max(0,k-1)],Y=p[S*d+Math.min(wn,k+1)],K=p[Math.max(0,S-1)*d+k],H=p[Math.min(wn,S+1)*d+k];return new O(J-Y,2*ye,K-H).normalize()},w={a:new Lt("#6b8a3d"),b:new Lt("#547433"),c:new Lt("#94a052"),rock:new Lt("#8b8a84"),rock2:new Lt("#6e6c68"),snow:new Lt("#f3f6fa"),dirt:new Lt("#8d7a55"),forest:new Lt("#3f5c2b")};i.forest=(k,S)=>Wn(k/90+31,S/90+5,3);for(let k=0;k<wn/x;k++)for(let S=0;S<wn/x;S++){let J=(()=>{let et=(S+.5)*x*ye-zt,q=(k+.5)*x*ye-zt;for(let at of i.roads)for(let ft=0;ft<at.s.length;ft+=6)if(Math.abs(at.s[ft].x-et)<235&&Math.abs(at.s[ft].z-q)<235)return!1;return!0})(),Y=J?2:1,K=x/Y+1,H=new Float32Array(K*K*3),X=new Float32Array(K*K*3),V=new Float32Array(K*K*3),st=new Float32Array(K*K),E=[];for(let et=0;et<K;et++)for(let q=0;q<K;q++){let at=S*x+q*Y,ft=k*x+et*Y,G=et*K+q,W=at*ye-zt,gt=ft*ye-zt,N=p[ft*d+at],ct=y(at,ft);H.set([W,J&&(!q||!et||q===K-1||et===K-1)?N-2:N,gt],G*3),X.set([ct.x,ct.y,ct.z],G*3);let rt=Wn(W/60,gt/60,3),vt=fa(Math.floor((W+gt*.3)/46),Math.floor((gt-W*.3)/62));g.copy(w.a).lerp(w.b,ie(.35,.65,rt)),N<25&&g.lerp(w.c,vt>.62?.5:vt>.4?.18:0),i.forest(W,gt)>.56&&g.lerp(w.forest,.55);let _t=1-ct.y;g.lerp(m.copy(w.rock).lerp(w.rock2,rt),ie(.17,.33,_t+(rt-.5)*.1)),g.lerp(w.rock,ie(125,165,N+rt*30)*.8),g.lerp(w.snow,ie(165,200,N+rt*40)*ie(.55,.3,_t)),N<Vn+1.4&&g.lerp(w.dirt,ie(Vn+1.4,Vn+.2,N));let Mt=i.D[ft*d+at];st[G]=Math.max(ie(3.2,.2,Mt)*.75,N<Vn+1.6?ie(Vn+1.6,Vn+.3,N):0,i.forest(W,gt)>.58&&N<130?.24:0,W>780&&t0(W,gt)?.95:0,Math.hypot(W-Ue.x,gt-Ue.z)<Ue.r*1.5?ie(Ue.y+1.5,Ue.y+.3,N):0);let Bt=.9+fa(at,ft)*.16;V.set([g.r*Bt,g.g*Bt,g.b*Bt],G*3),q<K-1&&et<K-1&&E.push(G,G+K,G+1,G+1,G+K,G+K+1)}let v=new le;v.setAttribute("position",new jt(H,3)),v.setAttribute("normal",new jt(X,3)),v.setAttribute("color",new jt(V,3)),v.setAttribute("mud",new jt(st,1)),v.setIndex(E);let U=new Qt(v,f);U.receiveShadow=!0,e.add(U)}{let J=[],Y=[],K=[];for(let V=0;V<20;V++)for(let st=0;st<=300;st++){let E=st/300*Math.PI*2,v=Math.cos(E),U=Math.sin(E),et=V/19,q=1245+et*900,at=Wn(v*5+20,U*5+20,4),ft=1-Math.abs(Wn(v*q/130,U*q/130,5)*2-1)*2,G=-20+Math.sin(Math.min(1,et*1.35)*Math.PI/2)*(230+at*620)*(et>.8?.9:1)+ft*120*et;if(J.push(v*q,G,U*q),g.copy(w.forest).lerp(w.rock,Math.max(ie(90,210,G),ie(.02,.14,et))).lerp(w.snow,ie(230,330,G+ft*60)),Y.push(g.r,g.g,g.b),V<19&&st<300){let W=V*301+st;K.push(W,W+300+1,W+1,W+1,W+300+1,W+300+2)}}let H=new le;H.setAttribute("position",new Kt(J,3)),H.setAttribute("color",new Kt(Y,3)),H.setAttribute("mud",new Kt(new Float32Array(J.length/3),1)),H.setIndex(K),H.computeVertexNormals();let X=H.attributes.normal;for(let V=0;V<X.count;V++)X.getY(V)<0&&X.setXYZ(V,-X.getX(V),-X.getY(V),-X.getZ(V));e.add(new Qt(H,Cf(!0,!0)))}let M=(k,S)=>{let J=Ke[S].clone();return J.repeat.set(k/2.2,12/2.2),J.needsUpdate=!0,J},A={},R=k=>{let S=k.kerb?"kerb":k.w>20?"bahn":k.type==="asphalt"?k.w>7||k.id==="hoch"?"line":"plain":k.type;return A[S]||=new de({map:k.type==="asphalt"?E1(S==="bahn"?"line":S,k.w):T1(k.w,k.type==="dirt"),normalMap:r?null:M(k.w,k.type==="asphalt"?"asphalt_n":"dirt_n"),roughness:k.type==="asphalt"?.84:.97})};i.roads.forEach((k,S)=>{let J=k.s,Y=J.length,K=[],H=[],X=[],V=[],st=k.closed?Y+1:Y,E=Math.round(k.len/12),v=k.w/2;for(let q=0;q<st;q++){let at=J[q%Y],ft=q/(st-1)*E,G=k.type==="dirt"?2.4:.5,W=at.hb-at.h-.3;for(let[gt,N,ct]of[[-v-G,W,-G/k.w],[-v,0,0],[0,0,.5],[v,0,1],[v+G,W,1+G/k.w]]){let rt=at.x-at.dz*gt,vt=at.z+at.dx*gt,_t=at.h;at.j&&(_t=i.side(at,rt,vt,_t),Math.abs((rt-at.j.q.x)*at.j.nx+(vt-at.j.q.z)*at.j.nz)<at.j.o.w/2-.1&&(_t-=.14)),K.push(rt,_t+N-(k.step<3?0:S*.006),vt),H.push(ct,ft);let Mt=Math.hypot(at.sl,1);V.push(-at.dx*at.sl/Mt,1/Mt,-at.dz*at.sl/Mt)}if(q<st-1)for(let gt=0;gt<4;gt++){let N=q*5+gt;X.push(N,N+1,N+5,N+1,N+6,N+5)}}let U=new le;U.setAttribute("position",new Kt(K,3)),U.setAttribute("normal",new Kt(V,3)),U.setAttribute("uv",new Kt(H,2)),U.setIndex(X);let et=new Qt(U,R(k));et.receiveShadow=!0,e.add(et)});{let k=Ke.asphalt_n.clone();k.needsUpdate=!0;let S=new de({map:Ke.asphalt,normalMap:r?null:k,roughness:.85}),J=[],Y=[];for(let X of i.J){if(!X.R)continue;let V=[],st=[],E=[],v=14,U=12,et=(G,W)=>{let gt=G+(X.D0-W*X.vn)/X.un,N=X.x+X.ux*gt+X.vx*W,ct=X.z+X.uz*gt+X.vz*W;return[N,i.mouthH(X,N,ct),ct]};for(let G=0;G<=v;G++){let W=9*(G/v)**1.6,gt=X.hw+i.flare(X,W)-.02;for(let N=0;N<=U;N++){let ct=et(W,(N/U*2-1)*gt);if(V.push(ct[0],ct[1]+.012,ct[2]),st.push(ct[0]/3,ct[2]/3),G<v&&N<U){let rt=G*(U+1)+N;E.push(rt,rt+1,rt+U+1,rt+1,rt+U+2,rt+U+1)}}}let q=new le;if(q.setAttribute("position",new Kt(V,3)),q.setAttribute("uv",new Kt(st,2)),q.setIndex(E),q.computeVertexNormals(),q.attributes.normal.getY(0)<0){for(let G=0;G<E.length;G+=3)[E[G],E[G+1]]=[E[G+1],E[G]];q.setIndex(E),q.computeVertexNormals()}let at=new Qt(q,S);at.receiveShadow=!0,e.add(at);let ft=X.hw+i.flare(X,.2)*.8;for(let G=-ft;G<ft-.6;G+=1.5){let W=J.length/3;for(let[gt,N]of[[.12,G],[.12,G+.8],[.27,G+.8],[.27,G]]){let ct=et(gt,N);J.push(ct[0],ct[1]+.02,ct[2])}Y.push(W,W+1,W+2,W,W+2,W+3)}}let K=new le;K.setAttribute("position",new Kt(J,3)),K.setIndex(Y),K.computeVertexNormals();let H=new Qt(K,new de({color:"#d9d8d0",roughness:.85,side:Pe}));H.receiveShadow=!0,e.add(H)}{let k=new Qt(new fn($t.w,$t.d).rotateX(-Math.PI/2),new de({map:A1(),normalMap:r?null:(()=>{let S=Ke.asphalt_n.clone();return S.repeat.set(50,35),S.needsUpdate=!0,S})(),roughness:.86}));k.position.set($t.x,i.parkH+.015,$t.z),k.receiveShadow=!0,e.add(k)}l.water=new Qt(new Ms(120,40).rotateX(-Math.PI/2),new de({color:"#1f5a5e",roughness:.06,metalness:.25,transparent:!0,opacity:.9,normalMap:Ke.water_n,normalScale:new Zt(.16,.16),envMapIntensity:1.6})),l.water.position.set(da.x,Vn,da.z),Ke.water_n.repeat.set(9,9),e.add(l.water);{let k=new Qt(new Ms(Ue.r*1.7,40).rotateX(-Math.PI/2),l.water.material);k.position.set(Ue.x,Ue.y,Ue.z),e.add(k)}L1(i,e);let _={houseA:[],houseB:[],houseC:[],gasthaus:[],stadl:[],kirche:[]},b={houseA:[4.6,6.2],houseB:[5.4,7.2],houseC:[4.1,5.5],gasthaus:[6.6,10.2],stadl:[4.2,5.7],kirche:[5.1,11.3]},F=(k,S,J,Y)=>{let K=1e9;for(let[V,st]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])K=Math.min(K,u(S+V*4,J+st*4));K+=.25,_[k].push({x:S,y:K,z:J,yaw:Y});let[H,X]=b[k];if(k==="kirche"){let V=Math.cos(Y),st=Math.sin(Y);i.addBox(S,J,Y,5.1,9.1,K+12,"haus"),i.addBox(S-11*st,J-11*V,Y,2.6,2.6,K+18,"haus")}else i.addBox(S,J,Y,H,X,K+6,"haus")},C=(k,S,J)=>i.ramps.some(Y=>{let K=(k-Y.x)*Y.fx+(S-Y.z)*Y.fz;return K>-45&&K<62&&Math.abs((k-Y.x)*-Y.fz+(S-Y.z)*Y.fx)<J}),I=(k,S,J)=>i.boxes.every(Y=>Math.hypot(Y.x-k,Y.z-S)>Y.r+J),D=(k,S)=>{let J=99;for(let Y of i.roads)for(let K of Y.s)J=Math.min(J,Math.hypot(K.x-k,K.z-S)-Y.w/2);return J};F("kirche",-34,118,Math.PI*.5+.2),F("gasthaus",32,138,Math.PI+.12);let Z=["houseA","houseB","houseC","houseA","houseB"],L=(k,S,J,Y,K,H,X)=>{let V=i.roads.find(v=>v.id===k),st=V.s.length,E=0;for(let v=S*st|0;v<J*st;v+=Math.round(Y/V.step))for(let U of H){let et=V.s[v%st],q=K+o()*4,at=et.x-et.dz*q*U,ft=et.z+et.dx*q*U;if(E++,!I(at,ft,9)||C(at,ft,12)||D(at,ft)<7.5||i.terrain(at,ft)<Vn+1.5||Math.hypot(at-Ue.x,ft-Ue.z)<Ue.r*1.55||at>780&&Math.abs(at-dn.x)<dn.w/2+16&&Math.abs(ft-dn.z)<dn.d/2+16)continue;let G=Math.atan2(et.dz*U,-et.dx*U)+Math.PI+(o()-.5)*.16;F(X||Z[(E+(o()*2|0))%5],at,ft,G)}};L("gasse",.08,.92,21,13,[1,-1]),L("tal",0,.12,22,15,[1,-1]),L("tal",.9,.995,24,15,[1,-1]),L("tal",.3,.52,62,19,[-1],"houseC"),L("tal",.55,.85,90,24,[1,-1],"stadl"),L("pass",.02,.12,50,20,[1,-1],"stadl"),F("gasthaus",-22,-362,.9),F("stadl",62,-372,2.2),F("stadl",-70,-292,.5),F("houseC",120,-380,.4),F("kirche",846,172,Math.PI*.5-.25),F("gasthaus",812,100,.12),L("dorf",.05,.95,21,13,[1,-1]),L("ring",0,.34,36,17,[1,-1]),L("ring",.84,.98,30,16,[1,-1]),L("ring",.4,.62,64,20,[-1],"stadl");for(let k in _)h(k,_[k]);i.houses=Object.entries(_).flatMap(([k,S])=>S.map(J=>({n:k,...J})));let j=(k,S)=>{let J=rs(512,80,(K,H,X)=>{K.fillStyle="#23482f",K.fillRect(0,0,H,X),K.fillStyle="#f4e9c9",K.font="700 52px Georgia,serif",K.textAlign="center",K.textBaseline="middle",K.fillText(k,H/2,X/2+2)},!1),Y=new Qt(new fn(5.3,.82),new de({map:J,roughness:.6}));Y.rotation.y=S.yaw+Math.PI,Y.position.set(S.x-Math.sin(S.yaw)*9.7,S.y+2.95,S.z-Math.cos(S.yaw)*9.7),e.add(Y)};j("Gasthof Vollgas",_.gasthaus[0]),j("Almh\xFCtte Einsechsa",_.gasthaus[1]),j("Zum lauten Auspuff",_.gasthaus[2]);for(let k of["S","L"])h("ramp"+k,i.ramps.filter(S=>S.t===k||k==="L"&&S.t==="XL").map(S=>({x:S.x,y:(S.a+S.b)/2,z:S.z,yaw:S.yaw,pitch:Math.atan2(S.b-S.a,S.L),s:S.t==="XL"?1.5:1})));N1(i,e,h);let nt=[];for(let k=0;k<30;k++)for(let S of[1,-1]){let J=$t.x+(k-14.5)*4,Y=$t.z+S*($t.d/2-.8);S<0&&Math.abs(J+162)<9||(nt.push({x:J,z:Y,y:i.parkH}),i.addCircle(J,Y,.45,i.parkH+.7,"reifen"))}h("reifen",nt),i.cones=[];for(let k=0;k<9;k++)i.cones.push({x:$t.x-34+k*8,z:$t.z-14+k%2*2.4,y:i.parkH});l.cones=h("pylone",i.cones),h("tor",[{x:-162,z:$t.z-$t.d/2+.5,y:i.parkH,yaw:0}]);for(let k of[1,-1])i.addCircle(-162+k*5.5,$t.z-$t.d/2+.5,.4,99,"mast");{let k=rs(1024,96,(S,J,Y)=>{S.fillStyle="#15161a",S.fillRect(0,0,J,Y),S.fillStyle="#fff",S.font='italic 800 78px "Barlow Condensed",Arial',S.textAlign="center",S.textBaseline="middle",S.fillText("SUPERMOTO TRICKPLATZ",J/2,Y/2+4)},!1);for(let S of[1,-1]){let J=new Qt(new fn(11,1),new de({map:k}));J.position.set(-162,i.parkH+5,$t.z-$t.d/2+.5+S*.22),J.rotation.y=S>0?0:Math.PI,e.add(J)}}let Q=[],pt=[];for(let k of i.roads){if(!["tal","pass","hoch","ring","tunnel"].includes(k.id))continue;let S=k.s.length;for(let J=4;J<S-4;J++)for(let Y of[1,-1]){if(k.s[J].tu)continue;let K=k.s[J],H=k.w/2+1.1,X=K.x-K.dz*H*Y,V=K.z+K.dx*H*Y,st=Math.atan2(-K.dx,-K.dz),E=K.h-i.terrain(K.x-K.dz*(H+13)*Y,K.z+K.dx*(H+13)*Y);if(!(i.ground(X,V,!0).d<.8))if((k.id==="pass"||k.id==="hoch")&&E>3.6){let U=st+Math.PI/2;pt.push({x:X,z:V,y:K.h-.12,yaw:U,pitch:0}),J%2===0&&i.addCircle(X,V,.5,K.h+.85,"leit"),i.addCircle(X+K.dx*1.5,V+K.dz*1.5,.5,K.h+.85,"leit")}else J%11===0&&Q.push({x:X,z:V,y:i.terrain(X,V)+.05,yaw:st+(Y>0?0:Math.PI)})}}h("pflock",Q,{shadow:!1}),h("leit",pt.map(k=>({...k,s:.78})));let B=(k,S,J,Y,K)=>{let H=rs(1024,96,(X,V,st)=>{X.fillStyle="#15161a",X.fillRect(0,0,V,st),X.fillStyle="#fff",X.font='italic 800 78px "Barlow Condensed",Arial',X.textAlign="center",X.textBaseline="middle",X.fillText(k,V/2,st/2+4)},!1);for(let X of[1,-1]){let V=new Qt(new fn(11,1),new de({map:H}));V.position.set(S+Math.sin(K)*X*.22,J,Y+Math.cos(K)*X*.22),V.rotation.y=K+(X>0?0:Math.PI),e.add(V)}},$=[],ut=[],St=[];for(let k of["kart","cross"]){let S=i.roads.find(X=>X.id===k),J=S.s.length,Y=S.s[0],K=Math.atan2(-Y.dx,-Y.dz);$.push({x:Y.x,z:Y.z,y:Y.h-.1,yaw:K}),B(S.name.toUpperCase(),Y.x,Y.h+4.9,Y.z,K);for(let X of[1,-1])i.addCircle(Y.x-Y.dz*5.5*X,Y.z+Y.dx*5.5*X,.4,99,"mast");let H=k==="kart"?1:2;for(let X=0;X<J;X+=H){let V=S.s[X],st=S.s[(X+Math.round(8/S.step))%J],E=V.dx*st.dz-V.dz*st.dx;if(Math.abs(E)<.24)continue;let v=E>0?-1:1,U=S.w/2+(k==="kart"?2.6:3),et=V.x-V.dz*U*v,q=V.z+V.dx*U*v;if(D(et,q)<(k==="kart"?2:2.4))continue;let at=i.terrain(et,q);(k==="kart"?ut:St).push({x:et,z:q,y:at,yaw:Math.atan2(-V.dx,-V.dz)+Math.PI/2,s:k==="kart"?1:1.5}),i.addCircle(et,q,k==="kart"?.42:.7,at+.75,"reifen")}}h("tor",$),h("reifen",ut),h("strohq",St);let Nt=[],lt=[],xt=[];for(let[k,S,J,Y]of[["dorf",.05,.95,9],["gasse",.05,.95,9],["tal",0,.11,10],["tal",.91,.99,10]]){let K=i.roads.find(V=>V.id===k),H=K.s.length,X=1;for(let V=S*H|0;V<J*H;V+=Y){let st=K.s[V],E=K.w/2+1.5,v=st.x-st.dz*E*X,U=st.z+st.dx*E*X;D(v,U)>1.2&&I(v,U,1)&&(Nt.push({x:v,z:U,y:u(v,U),yaw:Math.atan2(-st.dz*-X,-st.dx*X)+0}),i.addCircle(v,U,.18,u(v,U)+4,"mast")),X=-X}}h("laterne",Nt);for(let k of["pass","hoch"]){let S=i.roads.find(Y=>Y.id===k),J=S.s.length;for(let Y=6;Y<J-6;Y+=3){let K=S.s[Y-4],H=S.s[Y+4],X=S.s[Y],V=K.dx*H.dz-K.dz*H.dx;if(Math.abs(V)<.55||X.tu)continue;let st=V>0?-1:1,E=S.w/2+2.4,v=X.x-X.dz*E*st,U=X.z+X.dx*E*st;D(v,U)<1.8||lt.push({x:v,z:U,y:Math.max(i.terrain(v,U),X.h-1.1),yaw:Math.atan2(X.dz*st,-X.dx*st)})}}h("kurve",lt,{shadow:!1});{let k=[[-330,205],[-262,150],[-205,108],[-160,62],[-120,72],[-20,82],[70,88],[150,72],[235,22],[300,10]].filter(([Y,K])=>D(Y,K)>2&&I(Y,K,2)),S=[];k.forEach(([Y,K],H)=>{let X=k[Math.max(0,H-1)],V=k[Math.min(k.length-1,H+1)],st=Math.atan2(-(V[0]-X[0]),-(V[1]-X[1]));xt.push({x:Y,z:K,y:u(Y,K),yaw:st}),i.addCircle(Y,K,.2,u(Y,K)+8,"mast")}),h("mast",xt);for(let Y=0;Y+1<xt.length;Y++)for(let K of[-.95,0,.95]){let H=st=>[st.x+Math.cos(st.yaw)*K,st.y+8.25,st.z-Math.sin(st.yaw)*K],X=H(xt[Y]),V=H(xt[Y+1]);for(let st=0;st<10;st++)for(let E of[st/10,(st+1)/10])S.push(Gt(X[0],V[0],E),Gt(X[1],V[1],E)-2.4*4*E*(1-E)*.7,Gt(X[2],V[2],E))}let J=new le;J.setAttribute("position",new Kt(S,3)),e.add(new $s(J,new vs({color:"#22252a"})))}{let k=[["tal",.125,1],["tal",.885,-1],["gasse",.97,-1],["dorf",.02,-1,1],["dorf",.98,1,1],["ring",.99,1,1],["ring",.35,1,1]].map(([Y,K,H,X])=>{let V=i.roads.find(et=>et.id===Y),st=V.s[Math.floor(K*(V.s.length-1))],E=V.w/2+1.9,v=st.x-st.dz*E*-H,U=st.z+st.dx*E*-H;return{x:v,z:U,ok:X,y:u(v,U),yaw:Math.atan2(st.dx*H,st.dz*H)+Math.PI}});h("tafel",k);let[S,J]=["Vollgasing","Oberkrach"].map(Y=>rs(512,176,(K,H,X)=>{K.fillStyle="#f4f4f0",K.fillRect(0,0,H,X),K.strokeStyle="#1b3f96",K.lineWidth=12,K.strokeRect(8,8,H-16,X-16),K.fillStyle="#15161a",K.font='700 86px "Barlow Condensed",Arial',K.textAlign="center",K.textBaseline="middle",K.fillText(Y,H/2,X/2+4)},!1));for(let Y of k)for(let K of[1,-1]){let H=new Qt(new fn(2.08,.7),new de({map:Y.ok?J:S,roughness:.5}));H.position.set(Y.x+Math.sin(Y.yaw)*.035*K,Y.y+2,Y.z+Math.cos(Y.yaw)*.035*K),H.rotation.y=Y.yaw+(K>0?0:Math.PI),e.add(H),i.addCircle(Y.x,Y.z,.3,Y.y+2.4,"mast")}}let Tt=[];for(let[k,S,J,Y]of[["pass",.6,.71,1],["pass",.62,.72,-1],["schotter",.8,.97,1],["tal",.6,.72,1],["tal",.72,.8,-1],["crosszu",.1,.8,1]]){let K=i.roads.find(X=>X.id===k),H=K.s.length;for(let X=S*H|0;X<J*H;X++){let V=K.s[X],st=K.w/2+3.2,E=V.x-V.dz*st*Y,v=V.z+V.dx*st*Y;if(D(E,v)<2.5||!I(E,v,3)||C(E,v,5))continue;let U=u(E,v),et=E+V.dx*1.5,q=v+V.dz*1.5;Tt.push({x:E,z:v,y:U,yaw:Math.atan2(-V.dz,V.dx)}),i.addCircle(E,v,.45,U+.9,"zaun"),i.addCircle(et,q,.45,U+.9,"zaun")}}h("zaun",Tt);let At=[];for(let k=0;k<34&&At.length<24;k++){let S=k<18,J=S?-30+(o()-.5)*120:40+(o()-.5)*110,Y=S?-330+(o()-.5)*70:85+(o()-.5)*50;D(J,Y)<5||!I(J,Y,3)||i.ramps.some(K=>Math.hypot(K.x-J,K.z-Y)<26)||(At.push({x:J,z:Y,y:u(J,Y)-.03,yaw:o()*6.3}),i.addCircle(J,Y,.75,u(J,Y)+1.5,"kuh"))}h("kuh",At),i.cows=At;let bt=[];for(let k=0;k<90&&bt.length<34;k++){let S=-260+o()*420,J=60+o()*300;D(S,J)<6||!I(S,J,4)||Math.hypot(S-$t.x,(J-$t.z)*1.4)<78||i.ramps.some(Y=>Math.hypot(Y.x-S,Y.z-J)<24)||(bt.push({x:S,z:J,y:u(S,J),yaw:o()*3}),i.addCircle(S,J,.75,u(S,J)+1.2,"heu"))}h("ballen",bt);let Yt=[];for(let k=0;k<260;k++){let S=(o()-.5)*1150,J=(o()-.5)*1150;if(D(S,J)<5||!I(S,J,4)||i.ramps.some(H=>Math.hypot(H.x-S,H.z-J)<26)||Math.hypot(S-$t.x,J-$t.z)<80)continue;let Y=u(S,J);if(Y<30&&o()<.75)continue;let K=.5+o()*1.6;Yt.push({x:S,z:J,y:Y-.1,yaw:o()*6,s:K}),i.addCircle(S,J,K*.85,Y+K*.6,"fels")}h("fels",Yt),h("bank",[[14,149,3],[-8,141,3],[250,160,1.8],[248,220,1.2],[-2,-345,2.4],[30,-335,.4]].filter(k=>D(k[0],k[1])>1).map(([k,S,J])=>({x:k,z:S,yaw:J,y:u(k,S)})));let Se=["fichteA","fichteB","laubA","laubB"],Wt=[14.6,10.5,11.6,8.4],me=[[],[],[],[]],ve=[5200,10500,17e3][n],ee=0;for(let k=0;k<141e3&&ee<ve;k++){let S=(o()-.5)*(zi-30),J=(o()-.5)*(zi-30),Y=i.forest(S,J);if(Y<.55&&o()>(Y<.42?.012:.07))continue;let K=Math.round((S+zt)/ye),H=Math.round((J+zt)/ye),X=i.terrain(S,J);if(i.D[H*d+K]<5.5||i.TU[H*d+K]&&i.D[H*d+K]<22||Math.abs(S-Qn.x)<Qn.w/2+8&&Math.abs(J-Qn.z)<Qn.d/2+6||S>780&&Math.abs(S-dn.x)<dn.w/2+8&&Math.abs(J-dn.z)<dn.d/2+8||Math.hypot(S-Ue.x,J-Ue.z)<Ue.r*1.6&&X<Ue.y+1.6||X<Vn+2||X>158||y(K,H).y<.74||Math.abs(S-$t.x)<72&&Math.abs(J-$t.z)<54||Math.abs(S-Oi.x)<Oi.w/2&&Math.abs(J-Oi.z)<Oi.d/2||!I(S,J,4)||i.ramps.some(E=>Math.hypot(E.x-S,E.z-J)<12||(v=>v>-42&&v<80&&Math.abs((S-E.x)*-E.fz+(J-E.z)*E.fx)<7)((S-E.x)*E.fx+(J-E.z)*E.fz)))continue;let V=X<30&&o()<(Y<.55?.6:.14),st=(V?2:0)+(o()<.45?1:0);me[st].push({x:S,y:X-.12,z:J,yaw:o()*6.3,s:.72+o()*.55,sy:.9+o()*.25,c:o()}),i.addCircle(S,J,V?.26:.24,X+6,"baum"),ee++}let qe=jm(Ke.plants),Be=(k,S)=>S.setRGB(1+k*.5,1.05+k*.4,.95+k*.3),Pt=new Lt,Xt=[420,700,1e3][n],Me=[62,95,125][n],ge=Se.map((k,S)=>{let J;s.getObjectByName(k).traverse(st=>{st.isMesh&&(J=st.geometry.clone())});let Y=J.attributes.position,K=new Float32Array(Y.count*3),H=new O;J.computeBoundingBox();let X=J.boundingBox.max.y;for(let st=0;st<Y.count;st++)H.fromBufferAttribute(Y,st),S<2?H.set(H.x,.55+Math.hypot(H.x,H.z)*.2,H.z).normalize():(H.y-=X*.56,H.normalize(),H.y+=.45,H.normalize()),H.toArray(K,st*3);J.setAttribute("normal",new jt(K,3));for(let st of Object.keys(J.attributes))["position","normal","uv"].includes(st)||J.deleteAttribute(st);let V=new Ln(J,qe,Xt);return V.count=0,V.frustumCulled=!1,V.castShadow=!0,V.receiveShadow=!r,V.setColorAt(0,Pt),e.add(V),V});{let k=new fn(1,1);k.translate(0,.5,0);let S=new no;S.index=k.index,S.setAttribute("position",k.attributes.position),S.setAttribute("uv",k.attributes.uv),S.setAttribute("normal",k.attributes.normal);let J=[],Y=[],K=[];me.forEach((V,st)=>V.forEach(E=>{J.push(E.x,E.y+.1,E.z),Y.push(Wt[st]*E.s/2,Wt[st]*E.s*E.sy,st,E.c),Be(E.c,Pt),K.push(Pt.r,Pt.g,Pt.b)})),S.setAttribute("ip",new kn(new Float32Array(J),3)),S.setAttribute("iq",new kn(new Float32Array(Y),4)),S.setAttribute("ic",new kn(new Float32Array(K),3)),S.instanceCount=J.length/3;let H=new de({map:Ke.far,alphaTest:.4,roughness:1,side:Pe});H.onBeforeCompile=V=>{V.uniforms.nC=$m,V.uniforms.nR=Jm,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;`).replace("#include <beginnormal_vertex>","vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);").replace("#include <begin_vertex>","float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);"),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vT;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let X=new Qt(S,H);X.frustumCulled=!1,e.add(X)}Jm.value=Me;let we=1e9,fe=1e9;l.lod=(k,S)=>{Math.hypot(k-we,S-fe)<9||(we=k,fe=S,$m.value.set(k,0,S),me.forEach((J,Y)=>{let K=ge[Y],H=0;for(let X of J)Math.hypot(X.x-k,X.z-S)>=Me||H>=Xt||(c.position.set(X.x,X.y,X.z),c.rotation.set(0,X.yaw,0),c.scale.set(X.s,X.s*X.sy,X.s),c.updateMatrix(),K.setMatrixAt(H,c.matrix),Be(X.c,Pt),K.setColorAt(H++,Pt));K.count=H,K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0}))};{let k=[1500,4600,9e3][n],S=[26,36,48][n],J=(X,V)=>{let st=new le,E=[],v=[],U=[],et=[];for(let q=0;q<2;q++){let at=q*Math.PI/2+.4,ft=Math.cos(at)*.42,G=Math.sin(at)*.42,W=q*4;E.push(-ft,0,-G,ft,0,G,ft,V,G,-ft,V,-G),v.push(X+.01,.5,X+.24,.5,X+.24,.256,X+.01,.256);for(let gt=0;gt<4;gt++)U.push(0,1,0);et.push(W,W+1,W+2,W,W+2,W+3)}return st.setAttribute("position",new Kt(E,3)),st.setAttribute("normal",new Kt(U,3)),st.setAttribute("uv",new Kt(v,2)),st.setIndex(et),st},Y=jm(Ke.plants,{sway:".06*position.y",at:.35}),K=Es(6),H=[];for(let[X,V,st]of[[.5,.4,k*.86|0],[.75,.46,k*.14|0]]){let E=new Ln(J(X,V),Y,st);E.frustumCulled=!1,E.receiveShadow=!0,E.setColorAt(0,Pt),e.add(E),H.push([E,Array.from({length:st},()=>({u:K()*S,v:K()*S,r:K()*6.3,s:.55+K()*.75,c:K(),kx:1e9,kz:1e9}))])}l.grass=(X,V)=>{for(let[st,E]of H){let v=!1;for(let U=0;U<E.length;U++){let et=E[U],q=Math.round((X-et.u)/S),at=Math.round((V-et.v)/S);if(q===et.kx&&at===et.kz)continue;et.kx=q,et.kz=at,v=!0;let ft=et.u+q*S,G=et.v+at*S,W=i.ground(ft,G,!0),gt=W.type==="grass"&&W.d>.5&&!(W.d<8&&i.TU[Math.round((G+zt)/ye)*(wn+1)+Math.round((ft+zt)/ye)])&&W.h>Vn+.5&&W.h<145&&!(i.forest(ft,G)>.6&&et.c>.4);c.position.set(ft,W.h-.03,G),c.rotation.set(0,et.r,0),c.scale.setScalar(gt?et.s*(W.d<1.4?.6:1):0),c.updateMatrix(),st.setMatrixAt(U,c.matrix),Pt.setRGB(1.45+et.c*.5,1.5+et.c*.4,1.15+et.c*.4),st.setColorAt(U,Pt)}v&&(st.instanceMatrix.needsUpdate=!0,st.instanceColor.needsUpdate=!0)}}}return l.tick=k=>{Wl.value+=k,Ke.water_n.offset.set(Wl.value*.006,Wl.value*.009)},l}function s0(i,t,e=2){let n=new O(-.45,.62,.5).normalize(),s=new bn({side:mn,depthWrite:!1,fog:!1,uniforms:{s:{value:n}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),r=new Qt(new Jr(50,24,16),s);r.frustumCulled=!1,r.renderOrder=-1;let a=new Ks;a.add(r);let o=new Qt(new Ms(45,20).rotateX(-Math.PI/2),new Rn({color:"#59683f"}));o.position.y=-3,a.add(o);let c=new ca(t);i.environment=c.fromScene(a,.02).texture,i.environmentIntensity=.8,c.dispose(),i.add(r),i.fog=new Ha("#a9c6dd",220,1500);let l=new ir("#fff1d8",3.3);l.castShadow=!0;let h=l.shadow.camera;return h.left=h.bottom=-34,h.right=h.top=34,h.near=1,h.far=190,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.035,i.add(l,l.target),e===0&&l.shadow.mapSize.set(1024,1024),i.add(new ja("#bcd8f5","#6b7a45",.55)),(u,f,d)=>{let p=.1328125;u=Math.round(u/p)*p,d=Math.round(d/p)*p,l.target.position.set(u,f,d),l.position.set(u+n.x*95,f+n.y*95,d+n.z*95)}}function Vl(i,t,e){let n=[],s=[],r=[],a=i[0].length;i.forEach((c,l)=>c.forEach((h,u)=>{if(n.push(...h),s.push(...t(l,u,h)),l<i.length-1&&u<a-1){let f=l*a+u;e?r.push(f,f+a,f+1,f+1,f+a,f+a+1):r.push(f,f+1,f+a,f+1,f+a+1,f+a)}}));let o=new le;return o.setAttribute("position",new Kt(n,3)),o.setAttribute("uv",new Kt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function L1(i,t){let e=new de({color:"#b9b4a8",map:Ke.plaster,normalMap:Ke.plaster_n,roughness:.95,side:Pe,emissive:"#3a3122",emissiveIntensity:.55}),n=new de({map:Ke.stone,normalMap:Ke.stone_n,color:"#d8d4cb",roughness:.95,side:Pe}),s=Cf(!1,!0),r=[];for(let c of i.roads)for(let[l,h]of c.tuns||[]){let u=c.w/2+1.5,f=c.s.slice(l,h+1),d=(C,I,D)=>[C.x-C.dz*I,D,C.z+C.dx*I],p=[];p.push([-u,-.4],[-u,1.4],[-u,2.9]);for(let C=1;C<10;C++){let I=Math.PI*(1-C/10);p.push([Math.cos(I)*u,2.9+Math.sin(I)*3.1])}p.push([u,2.9],[u,1.4],[u,-.4]);let x=new Qt(Vl(f.map(C=>p.map(([I,D])=>d(C,I,C.h+D))),(C,I)=>[C*c.step/3,I*.55]),e);x.castShadow=!0,x.receiveShadow=!0,t.add(x),f.forEach((C,I)=>{I%3===1&&r.push([...d(C,0,C.h+5.78),Math.atan2(-C.dx,-C.dz)]);for(let D of[1,-1])I%1===0&&i.addCircle(...(Z=>[Z[0],Z[2]])(d(C,D*(u+.55),0)),.62,C.h+5,"tunnel")});let g=[];for(let C=-22;C<=22.1;C+=2)g.push(C);let m=Vl(f.map(C=>g.map(I=>{let D=d(C,I,0),Z=Math.abs(I)>21;return D[1]=i.top(D[0],D[2])+(Z?-1.2:.14),D})),()=>[0,0]),y=m.attributes.position.count,w=new Float32Array(y*3),M=m.attributes.normal,A=new Lt,R=new Lt("#547433"),_=new Lt("#8b8a84"),b=new Lt("#f3f6fa");for(let C=0;C<y;C++){M.getY(C)<0&&M.setXYZ(C,-M.getX(C),-M.getY(C),-M.getZ(C));let I=m.attributes.position.getY(C);A.copy(R).lerp(_,Math.max(ie(.17,.33,1-M.getY(C)),ie(125,165,I)*.8)).lerp(b,ie(165,205,I)*ie(.55,.3,1-M.getY(C))),A.toArray(w,C*3)}m.setAttribute("color",new jt(w,3)),m.setAttribute("mud",new jt(new Float32Array(y),1));let F=new Qt(m,s);F.receiveShadow=!0,t.add(F);for(let[C,I]of[[f[0],-1],[f.at(-1),1]]){let D=[[],[]];for(let B=-21;B<=21.01;B+=.5){let $=d(C,B,0),ut=i.top($[0],$[2])+.55,St=Math.abs(B)<u,Nt=St?C.h+2.9+3.1*Math.sqrt(1-(B/u)**2):Math.min(i.terrain($[0],$[2]),i.terrain($[0]+C.dx*I*5,$[2]+C.dz*I*5))-1.5,lt=I*.05;D[0].push([$[0]+C.dx*lt,Math.min(Nt,ut),$[2]+C.dz*lt]),D[1].push([$[0]+C.dx*lt,ut,$[2]+C.dz*lt]),Math.abs(Math.abs(B)-u)<.26&&(D[0].at(-1)[1]=C.h-1)}let Z=Vl(D,(B,$,ut)=>[$*.5/3.2,ut[1]/3.2],!1),L=new Qt(Z,n);L.receiveShadow=L.castShadow=!0,t.add(L);let j=[0,.7].map(B=>[[u,0],[u+.75,.45]].map(([$,ut])=>[B,$,ut])).flat(),nt=(B,$,ut)=>{let St=[];St.push(d(C,-$,C.h-.5));for(let Nt=0;Nt<=12;Nt++){let lt=Math.PI*(1-Nt/12);St.push(d(C,Math.cos(lt)*$,C.h+2.9+Math.sin(lt)*(3.1+ut)))}return St.push(d(C,$,C.h-.5)),St.map(Nt=>[Nt[0]+C.dx*I*B,Nt[1],Nt[2]+C.dz*I*B])},Q=[nt(0,u,0),nt(.7,u,0),nt(.7,u+.8,.7),nt(0,u+.8,.7)],pt=new Qt(Vl(Q,(B,$)=>[$*.5,B*.4]),e);pt.castShadow=!0,t.add(pt)}}let a=new Ln(new $e(.28,.09,1.7),new Rn({color:"#fff0c9"}),r.length),o=new Te;r.forEach((c,l)=>{o.position.set(c[0],c[1],c[2]),o.rotation.y=c[3],o.updateMatrix(),a.setMatrixAt(l,o.matrix)}),a.computeBoundingSphere(),t.add(a)}function N1(i,t,e){let n=i.feldH,s=Qn.z,r=(g,m=.85,y=0)=>new de({color:g,roughness:m,metalness:y}),a=(g,m,y,w,M,A=0)=>{let R=new Qt(g,m);return R.position.set(y,w,M),R.rotation.y=A,R.castShadow=R.receiveShadow=!0,t.add(R),R},o=new de({color:"#e6e5de",roughness:.8}),c=(g,m,y,w,M=o)=>{let A=new Qt(new fn(y,w).rotateX(-Math.PI/2),M);A.position.set(g,n+.022,m),A.receiveShadow=!0,t.add(A)};for(let g of[1,-1])for(let m=0;m<8;m++)c(g*258,s-9.6+m*2.75,16,1.25);let l=(g,m,y,w,M,A=-Math.PI/2)=>{let R=rs(512,160,(b,F,C)=>{b.fillStyle="#e6e5de",b.font='800 130px "Barlow Condensed",Arial',b.textAlign="center",b.textBaseline="middle",b.fillText(g,F/2,C/2+6)},!1),_=new Qt(new fn(w,M).rotateX(-Math.PI/2),new de({map:R,transparent:!0,roughness:.8}));_.position.set(m,n+.026,y),_.rotation.y=A,t.add(_)};c(-212,s,.7,22),l("START",-206,s,12,4),c(188,s,.7,22),c(190,s,.7,22),l("ZIEL",181,s,12,4);for(let g of[100,200,300])c(-212+g,s,.25,22),l(g+" m",-216+g,s+7.4,5,2);let h=r("#9aa3a8",.55,.5),u=r("#23272b",.9),f=r("#c9ccc8",.8);for(let[g,m]of[[-92,"#b3262c"],[-58,"#2c4f7c"],[58,"#3f6b47"]]){let y=s+27,w=11,M=18,A=a(new Hn(w,w,M,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),new de({color:m,roughness:.6,metalness:.3,side:Pe}),g,n,y+4);a(new Ms(w,24,0,Math.PI).scale(1,.62,1),f,g,n,y+4-M/2+.05,Math.PI),a(new $e(13,4.6,.1),u,g,n+2.3,y+4-M/2-.03);for(let R of[-1,1])a(new $e(3.4,4.6,.16),h,g+R*4.9,n+2.3,y+4-M/2-.12);i.addBox(g,y+4,0,w,M/2,n+6,"haus")}let d=(g,m,y,w)=>{let M=new Ve,A=r(w,.35,.1),R=r("#f2f1ec",.4),_=new de({color:"#223038",roughness:.1,metalness:.4}),b=(C,I,D,Z,L,j=0,nt=0,Q=0)=>{let pt=new Qt(C,I);pt.position.set(D,Z,L),pt.rotation.set(j,nt,Q),pt.castShadow=!0,M.add(pt)},F=[[.02,3.6],[.16,3.3],[.34,2.2],[.5,1],[.56,0],[.55,-.9],[.48,-1.5],[.4,-1.9],[.16,-2.05],[0,-2.1]].map(C=>new Zt(C[0],C[1]));b(new Qs(F,18).rotateX(Math.PI/2).scale(.95,1.15,1),R,0,1.25,0),b(new Jr(.52,16,10).scale(.92,.8,1.5),_,0,1.62,-.35),b(new $e(9.4,.14,1.35),R,0,2.12,-.35),b(new $e(9.42,.15,.3),A,0,2.12,-.95),b(new $e(2.9,.08,.75),R,0,1.38,3.2),b(new $e(.09,1.25,.85),A,0,1.95,3.25),b(new Hn(.16,.05,.35,12).rotateX(Math.PI/2),A,0,1.25,-2.2),b(new $e(1.75,.12,.04),r("#17181a"),0,1.25,-2.28,0,0,.5);for(let C of[1,-1])b(new Hn(.03,.03,1.75,6),A,C*1.25,1.55,-.35,0,0,C*-1),b(new Hn(.035,.035,.95,6),R,C*.55,.66,-.2,0,0,C*.75),b(new Ji(.17,.075,8,16).rotateY(Math.PI/2),r("#17181a"),C*.88,.25,-.2);b(new Hn(.03,.03,.7,6),R,0,.6,-1.5),b(new Ji(.14,.065,8,16).rotateY(Math.PI/2),r("#17181a"),0,.21,-1.5),M.position.set(g,n,m),M.rotation.y=y,t.add(M),i.addBox(g,m,y,1.1,3,n+2.4,"haus");for(let C of[-1,1])for(let I of[2,3.2,4.3])i.addCircle(g+Math.cos(y)*I*C,m-Math.sin(y)*I*C,.35,0,"mast")};d(-28,s+22,.5,"#c4161d"),d(24,s+21,-.35,"#1742c8"),d(88,s+22,2.6,"#d9a520"),a(new Hn(.05,.07,6,8),o,120,n+3,s+18);let p=a(new Hn(.42,.22,2.3,12,3,!0).rotateZ(Math.PI/2),new de({side:Pe,color:"#f0641e",roughness:.9}),121.2,n+5.8,s+18);p.rotation.z=-.16,i.addCircle(120,s+18,.15,n+6,"mast");let x=rs(1024,200,(g,m,y)=>{g.fillStyle="#15161a",g.fillRect(0,0,m,y),g.fillStyle="#fff",g.font='italic 800 120px "Barlow Condensed",Arial',g.textAlign="center",g.textBaseline="middle",g.fillText("400 METER",m/2,y/2+6)},!1);for(let g of[-212,189]){for(let m of[1,-1])a(new $e(.4,7,.4),r("#c4161d"),g,n+3.5,s+m*13),i.addCircle(g,s+m*13,.35,99,"mast");for(let m of[1,-1])a(new fn(26,2),new de({map:x,roughness:.6}),g+m*.22,n+6.6,s,m*Math.PI/2);a(new $e(.4,2.1,26),r("#15161a"),g,n+6.6,s)}}var xi=9.81,r0=.2545,Nf=.262,a0=.43,Df=.437,He=O,As={gelse:{name:"Gelse",typ:"Moped",txt:"Zwei G\xE4nge, schaltet von selber. Serie f\xE4hrt sie 45 km/h. Mit dem Sportzylinder zieht sie kr\xE4ftiger an.",pop:12.5,two:!0,s:.795,auto:!0,r:.268,sit:[-.185,.24,.16],ft:[.135,.345,-.08],grip:[.3,1.02,-.155],tail:[[-.325,.134],[-.322,.19],[-.2,.5]],tune:[.4,.4,.9]},gams:{name:"Gams 125",typ:"Viertakt",txt:"Leicht und gutm\xFCtig. F\xFCrn Wheelie musst ordentlich am Lenker rei\xDFen.",pop:8.2,two:!1,s:.97,tune:[.38,.42,.95]},krampus:{name:"Krampus 300",typ:"Zweitakt",txt:"Unten rum brav, dann rei\xDFt das Powerband an und h\xF6rt nimmer auf. Nix f\xFCr Nerv\xF6se.",pop:6.6,two:!0,pb:[.32,.46,.62,1.22,.93],s:1,tune:[.86,.82,.78]},hornisse:{name:"Hornisse 125",typ:"Zweitakt",txt:"Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.",pop:7.4,two:!0,pb:[.3,.6,.73,1.2,.95],s:.97,slip:.535,tune:[.9,.8,.9]},lawine:{name:"Lawine 450",typ:"Viertakt",txt:"Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.",pop:5.6,two:!1,s:1,tune:[1,1,.6]},foehn:{name:"F\xF6hn 500",pro:!0,typ:"Viertakt",txt:"Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.",pop:5.4,two:!1,s:1,qs:.085}};Ad(As);for(let[i,t]of Object.entries(As))Object.assign(t,Wo(i,{kit:"S"},1));var Bf=.8,o0=1,Ff=1.32,D1=Math.PI/2-Bf,_i=.7,F1=.64,mr=.305,Ts=.1,pa=.27,ma=F1-mr,pr=ma+Ts,Uf=.3,U1=52,O1=46,z1={asphalt:1,gravel:.66,dirt:.74,grass:.56},ql=class{constructor(t){this.w=t,this.ev=[],this.spec=As.gams,this.reset(-12,154,-1.35)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,P:0,om:0,stop:0,som:0,lean:0,st:0,thr:0,gear:0,rpm:.16,air:!1,airT:0,vy:0,crash:0,beta:0,spin:0,spinF:0,cutTimer:0,cutCount:0,cut:!1,limiterHold:0,flip:0,rot:0,yawV:0,surf:"asphalt",shift:0,pose:0,poseK:"",slideV:0,lrV:0,bail:null,cr:Ts,cf:Ts,Fr:5,Ff:5,off:0,fT:0,acc:0,wh:!1,scr:0,press:0,hitOm:0}),this.L=1.485*this.spec.s,this.XF=this.L-_i,this.y=this.gh(t,e);let s=this.fwd();this.Pg=this.Ps=this.P=Math.atan2(this.gh(t+s.x*this.L,e+s.z*this.L)-this.y,this.L);let r=Math.cos(this.P),a=Math.sin(this.P);this.cx=t+s.x*(_i*r-ma*a),this.cz=e+s.z*(_i*r-ma*a),this.Y=this.y+mr+_i*a+ma*r,this.place()}place(){let t=this.fwd(),e=Math.cos(this.P),n=Math.sin(this.P),s=_i*e-ma*n;this.hx=this.cx-t.x*s,this.hz=this.cz-t.z*s,this.hy=this.Y-_i*n-ma*e;let r=this.cr-Ts;this.x=this.hx-t.x*n*r,this.z=this.hz-t.z*n*r,this.y=this.hy+e*r-mr}emit(t,e){this.ev.push([t,e])}gh(t,e){return this.w.ground(t,e).h}slope(){let t=this.fwd();return Math.atan2(this.gh(this.x+t.x*this.L,this.z+t.z*this.L)-this.y,this.L)}fwd(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e){let n=this.spec,s=this.w;if(n.auto&&(this.man=!1),this.gear>=n.g.length&&(this.gear=n.g.length-1),this.crash){this.stepCrash(t);return}let r=this.fwd(),a={x:-r.z,z:r.x},o=this.vx*r.x+this.vz*r.z,c=this.vx*a.x+this.vz*a.z,l=Math.hypot(o,c);this.st+=mt(e.steer-this.st,-t*5.5,t*5.5),this.thr+=mt(e.gas-this.thr,-t*9,t*5);let h=s.ground(this.x,this.z);this.surf=h.type;let u=z1[h.type]*(n.mu&&n.mu[h.type]||1),f=n.g;if(this.shift>0)this.shift-=t;else if(this.man){let Pt=Math.sign(this.want||0);if(this.want=(this.want||0)-Pt,Pt>0&&this.gear<f.length-1)this.gear++,this.shift=n.qs||.12,this.emit("shift");else if(Pt<0&&this.gear){this.gear--,this.shift=.07;let Xt=o/f[this.gear]-1;Xt>.04&&!this.air&&(this.emit("ueberdreht",Xt),this.kick=(Math.abs(this.st)>.15?Math.sign(this.st):Math.abs(this.lean)>.08?Math.sign(this.lean):Math.random()<.5?1:-1)*Math.min(1,.45+Xt*1.1)),this.emit("down")}}else{let Pt=n.hard&&this.thr>.88&&!this.air&&this.gear<f.length-1;Pt?(o>=f[this.gear]*.984||this.limiterHold>0)&&(this.limiterHold+=t):this.limiterHold=0,(Pt?this.limiterHold>=.075:o>f[this.gear]*.97)&&this.gear<f.length-1&&!this.air?(this.limiterHold=0,this.gear++,this.shift=n.qs||.16,this.emit("shift")):this.gear&&o<f[this.gear-1]*(n.pb&&this.thr>.8?n.pb[2]+.03:.62)&&(this.gear--,this.shift=n.qs||.1,this.emit("down"))}let d=Math.max(n.idle,o/f[this.gear]);if(d<(n.slip&&!this.gear?.72:.5)&&(d=Math.max(d,n.idle+this.thr*(n.slip&&!this.gear?n.slip:n.pb?.39:.42))),this.air)d=Math.max(d,.25+this.thr*.75);else{let Pt=mt((this.slideV-1.5)/5,0,1)*this.thr;d+=Math.max(0,.93-d)*Pt,(Math.abs(this.lean)>.1||Pt>0)&&(d=Math.min(d,this.man?Math.max(.965,o/f[this.gear]):.965))}this.hitT>0&&d<.9&&(d=Math.min(.93,d+.1*this.hitT/.5*(this.hs||0)));let p=!this.air&&e.brake>.5&&o<1.5&&this.thr>.1&&!this.wh;p&&(d=Math.max(d,n.idle+this.thr*(1.04-n.idle))),this.rpm+=(Math.min(d,this.man&&!this.air?1.42:1.03)-this.rpm)*Math.min(1,t*(this.air?6:14));let x=this.rpm;Xo(this,t,n.hard,!this.air&&(this.limiterHold>0||o/f[this.gear]>=.984)),n.pb&&this.shift>0&&this.inBand&&(this.inBand=!1,this.re=1),this.hitT=Math.max(0,(this.hitT||0)-t);let g=this.hitT/.5*(this.hs||0);if(this.band=n.pb?ie(n.pb[1],n.pb[2],x)*(x<1.01?1:.6)*this.thr:0,this.band>.75&&!this.inBand&&!p&&this.shift<=0){let Pt=this.re?.45:1;this.re=0,this.hitT=.5,this.hs=Pt,this.emit("band",Pt),!this.wh&&!this.air&&Math.abs(this.lean)<.35&&this.gear<3&&(this.om+=.75*Pt)}this.band<.3&&this.shift<=0&&(this.re=0),this.inBand=this.band>(this.inBand?.4:.75);let m=n.limit*Math.min(1,Math.max(n.idle,o/f[this.gear])),y=this.gear===0?Math.max(m,Math.min(x,.79)*n.limit):m,w=_h(n,this.gear,y),M=this.shift>0||p||this.cut||o>=f[this.gear]?0:this.thr*Math.min(11.5,w);if(this.man){this.limiterHold=0;let Pt=o/f[this.gear];this.gear&&(M*=Gt(.36,1,ie(.12,.52,Pt))*(Pt>.5?1:Math.min(1,2.4*f[0]/f[this.gear]))),Pt>1?(M=0,o-=Math.min(2.5+6.5*mt((Pt-1)/.5,0,1),(Pt-1)*60)*(this.air?0:u)*t):this.thr<.05&&o>2&&(o-=Pt*Pt*1.6*t)}let A=this.ov=this.man&&!this.air&&l>5?mt((o/f[this.gear]-1.02)/.42,0,1):0;this.ot=A?(this.ot||0)+t:0,this.kick&&A&&!this.wh&&(c-=this.kick*Math.min(.7,l*.03)),this.kick=0;let R=this.air?0:e.brake,_=this.air?0:e.rear,b=this.wh,F=this.stop>.02,C=!this.air&&Math.abs(c)>2&&l>5,I=mt((this.Fr+this.Ff)/xi,.25,1.5),D=0,Z=0;if(this.air){if(this.yawV+=(-e.steer*(e.rear?5.2:1.1)-this.yawV)*Math.min(1,t*4),this.yaw+=this.yawV*t,this.rot+=this.yawV*t,this.lean+=(e.steer*(e.rear?.35:.75)-this.lean)*Math.min(1,t*5),!e.rear&&!e.steer&&Math.abs(this.rot)<1.2){let Pt=-this.rot*3.2*t;this.yaw+=Pt,this.rot+=Pt}}else{let Pt=12.5*u*I;_&&l>3?Pt*=.34:A>.05?Pt*=Gt(.95,.72,A):C&&this.thr>.35?Pt*=.46:C&&(Pt*=.72),this.thr>.8&&n.a>8&&Math.abs(this.st)>.75&&l<17&&l>5&&!b&&(Pt*=.72),this.hitT>0&&(Pt*=1-.22*this.hitT/.5*(this.hs||0));let Xt=s.ground(this.x+a.x*.5,this.z+a.z*.5).h-s.ground(this.x-a.x*.5,this.z-a.z*.5).h;h.type!=="asphalt"&&Math.abs(Xt)<1.2&&(c-=xi*Xt*.55*t);let Me=Math.hypot(o,c);c+=mt(-c*9,-Pt,Pt)*t,C&&(o+=(Me-Math.hypot(o,c))*.62*Math.sign(o)),this.scr>.05&&(o-=Math.sign(o)*Math.min(Math.abs(o),1)*(2.3+(h.type==="asphalt"?0:2.5))*t);let ge=n.rolling+(this.thr<.05&&o>1?(n.two?.55:1.04)*(.6+this.rpm):0);{let S=n.knob?.5:1;h.type==="grass"?ge+=(1.1+Math.abs(o)*.085)*S:h.type==="gravel"?ge+=.6*S:h.type==="dirt"?ge+=(.5+Math.abs(o)*.02)*S:n.knob&&(ge+=.25)}o-=(Math.sign(o)*Math.min(Math.abs(o),1)*ge+n.c*o*Math.abs(o))*t;let we=(b?5.5:F?3:10.8)*Gt(1,u,.8)*Math.min(1,I+.15),fe=Math.min(Math.abs(o)*.36,we/Math.max(l,1));if(D=-this.st*fe*Math.sign(o||1),_&&l>4&&!b?D-=this.st*1.5:A>.05&&!b&&(D+=Math.sin(this.ot*21)*.16*A*Math.exp(-this.ot*1.6)),C&&(D+=mt(-c/l,-1,1)*1.35,D-=this.st*.72*this.thr),b){let S=this.st*Gt(.1,.36,ie(2,9,l));this.lrV+=((S-this.lean)*16-this.lrV*7.5)*t,this.lean+=this.lrV*t,this.yawV+=(-xi*Math.tan(this.lean)/Math.max(l,5.5)*Math.sign(o||1)-this.yawV)*Math.min(1,t*7)}else this.lrV=0,this.yawV+=(D-this.yawV)*Math.min(1,t*9*Math.min(1,I+.2));this.yaw+=this.yawV*t,this.beta=l>4?Math.atan2(c,Math.abs(o)):0,this.slideV=Math.abs(c);let k=mt(-Math.atan(l*this.yawV/xi)*.95,-.92,.92);if(b||(this.lean+=(k-this.lean)*Math.min(1,t*8)),Math.abs(this.beta)>1.32&&l>9)return this.doCrash("Lowside")}R&&o<.6&&this.thr<.05&&(o=Math.max(o-3*t,-2));let L=o,j=this.air?this.vx:r.x*o+a.x*c,nt=this.air?this.vz:r.z*o+a.z*c;this.cx+=j*t,this.cz+=nt*t;let Q=this.fwd(),pt=this.XF,B=e.body,$=.1*B,ut=(Pt,Xt)=>{let Me=Math.cos(this.P),ge=Math.sin(this.P),we=Pt*Me+(pr-Xt)*ge,fe=this.cx+Q.x*we,k=this.cz+Q.z*we,S=this.gh(fe,k),J=this.gh(fe+Q.x*.22,k+Q.z*.22),Y=this.gh(fe-Q.x*.22,k-Q.z*.22),K=J-S>.6||S-Y>.6;return{h:S,s:K?0:Math.atan2(J-Y,.44)}},St=ut(-_i,this.cr),Nt=ut(pt,this.cf),lt=Math.cos(this.P);this.Pg=lt<.45&&!this.air?St.s:Math.atan2(Nt.h-St.h,Math.max(this.L*Math.abs(lt),.6)),this.Ps+=mt(this.Pg-this.Ps,-1.1*t,9*t);let xt=this.P-this.Ps,Tt=4,At=t/Tt,bt=0,Yt=0,Se=0,Wt=0,me=M*Gt(1,u,.25);for(let Pt=0;Pt<Tt;Pt++){let Xt=Math.cos(this.P),Me=Math.sin(this.P),ge=-xi,we=0,fe=[];for(let[H,X,V,st]of[[-_i,St,"cr",U1],[pt,Nt,"cf",O1]]){if(V==="cr"&&this.wh&&!this.air&&Me>.8){let W=this.cr+(.05+Ts*.9*Xt-this.cr)*Math.min(1,At*8),gt=X.h+mr+_i*Me+(pr-W)*Xt;if(gt>this.Y-.12){this.cr=W,this.Y=gt,this.vy=Math.tan(X.s)*o,fe.push([V,X,-_i*Xt+(pr-W)*Me,-_i*Me-(pr-W)*Xt-mr,-Math.sin(X.s),Math.cos(X.s),xi]),Se+=xi/Tt;continue}}if(V==="cf"&&this.wh&&Me>.8){this.cf=0;continue}let E=this[V],v=Xt>.3?pr-(this.Y+H*Me-X.h-mr)/Xt:this.Y-X.h<.55?9:-1;if(v<=0){this[V]=Math.max(0,E-2.2*At);continue}if(v>pa+.3){if((this.air||l<8)&&!this.air&&l<8){this.vx*=-.3,this.vz*=-.3,this.cx-=j*t*2,this.cz-=nt*t*2,this.place();return}if(this.air&&Xt<.3||!this.air||v>1.2)return this.doCrash(this.air?"Verlandet":"Wand")}let U=H*Xt+(pr-Math.min(v,pa))*Me,et=H*Me-(pr-Math.min(v,pa))*Xt-mr,q=-Math.sin(X.s),at=Math.cos(X.s),ft=(o-this.om*et)*q+(this.vy+this.om*U)*at;this.air&&(Yt=Math.max(Yt,-ft));let G=st*v-ft*(ft<0?5:7)+(v>.2?420*(v-.2):0);if(G=mt(G,0,130),v>pa){let W=ft<0?-ft/(1+(U*at-et*q)**2/Uf):0;this.vy+=W*at,o+=W*q*.35,this.om+=W*(U*at-et*q)/Uf*.55,this.Y+=(v-pa)*.5,v=pa}this[V]=v,fe.push([V,X,U,et,q,at,G]),V==="cr"?Se+=G/Tt:Wt+=G/Tt}let k=fe.find(H=>H[0]==="cr"),S=fe.find(H=>H[0]==="cf"),J=0;for(let[H,X,V,st,E,v,U]of fe){let et=u*1.55*Math.max(U,1.5),q=0,at=Math.sign(o)*Math.min(1,Math.abs(o)*2);H==="cr"?(q+=mt(me,-et,et),q-=at*Math.min(et*.9,(C?2.6:4.2)*u*_)):q-=at*Math.min(et,7.6*u*R*(b?0:1)),H==="cr"&&R&&!b&&(q-=at*Math.min(et*.5,1.9*u*R));let ft=q*v+U*E*.9,G=U*v-q*E;bt+=ft/Tt,ge+=G;let W=V+$;we+=(W*G-st*q*v-st*U*E*.4)/Uf,o+=ft*At}let Y=k&&!S,K=S&&!k;if(Y&&!this.air&&(Xt>.2||this.wh)){let H=o0*Math.cos(Bf+xt),X=o0*Math.sin(Bf+xt);J=(me*X*1.08-xi*H)/Ff+B*(B>0?n.pop:6)*(xt<.35?1:.5)-(_?11*_*mt(xt*3,0,1):0),B>.1&&xt>.34?(J=2.1*(xt-D1+.06)+(this.thr-.42)*3.6*Gt(.85,1.15,n.a/11)-(1-B)*2-(_?8*_:0),this.om*=1-2.7*At):B<=.1&&xt>.1&&(J-=(xt-.1)*34+1.5,this.om*=1-3*At),xt>.05&&xt<.34&&B>.1&&(this.om=Math.min(this.om,1.75)),l<2.2&&xt<.2&&(J=Math.min(J,0)),this.vy+=J*.62*Math.max(0,Xt)*At}else if(K&&!this.air&&(this.stop>.015||R)&&l>.5){let H=Math.max(0,-xt),X=-xi*.62/Ff*Math.cos(H)*1.2;R&&l>1.2&&(X+=(9.2*u*R*.6+Math.max(0,-B)*5.2)/Ff-Math.max(0,B)*5),H>.4&&(X-=(H-.4)*7),J=-X,this.om*=1-2*At,this.vy+=X*.7*At}else J=we,!this.air&&fe.length&&(B>0&&this.thr>.3&&l>1.5&&(J+=B*n.pop*1.15),B<0&&R&&(J+=B*7),B>0&&!R&&l>4&&(J+=B*2.2)),this.om*=1-(fe.length?3.2:0)*At;if(!fe.length&&this.air){let H=Math.atan2(this.vy,Math.max(l,3))*(this.vy<0?.8:.55),X=Math.abs(this.flip)>2.2;if(Math.abs(B)>.1)J=mt(B*6.2-this.om*1.05,-9,9)*1.15;else{let V=Math.atan2(Math.sin(H-this.P),Math.cos(H-this.P));J=(X&&Math.abs(V)>1?0:mt(V,-.8,.8)*7)-this.om*2.6}}this.om=mt(this.om+J*At,-9,9),this.vy+=ge*At,this.P+=this.om*At,this.Y+=this.vy*At,this.air&&(this.flip+=this.om*At)}if(this.Fr+=(Se-this.Fr)*Math.min(1,t*20),this.Ff+=(Wt-this.Ff)*Math.min(1,t*20),this.acc=bt,this.air){let Pt=o-L;this.vx+=r.x*Pt,this.vz+=r.z*Pt}else Math.abs(o)<.3&&!this.thr&&!R&&Math.abs(Math.sin(this.Pg))<.12&&(o*=1-4*t),this.vx=r.x*o+a.x*c,this.vz=r.z*o+a.z*c;let ve=Se>0,ee=Wt>0;if(this.wh=!this.air&&ve&&!ee&&xt>.05,this.fT=ee&&!ve&&!this.air?this.fT+t:0,this.stop=this.fT>.03&&(R||this.stop>.02)?Math.max(0,this.Ps-this.P):0,this.stop>1.1)return this.doCrash("\xDCberschlag");if(this.wh&&xt>2)return this.doCrash("Hintn obi");if(!this.air&&!this.wh&&lt<.25&&Math.abs(xt)>1.25)return this.doCrash("Hintn obi");this.place();let qe=!1;if(this.wh&&xt>1){let Pt=this.fwd();for(let[Xt,Me]of n.tail||[[-.285,.49],[-.237,.655]]){let ge=n.tail?1:n.s,we=Xt*ge,fe=Me*ge,k=Math.cos(this.P),S=Math.sin(this.P),J=we*k-fe*S,Y=this.hy+we*S+fe*k-this.gh(this.hx+Pt.x*J,this.hz+Pt.z*J);Y<.006&&(qe=!0,this.tx=this.hx+Pt.x*J,this.tz=this.hz+Pt.z*J,this.ty=this.hy+we*S+fe*k-Y,Y<0&&(this.P+=mt(Y/Math.max(.3,fe*S-we*k),-.08,0)))}}if(qe){if(!this.scr&&(this.hitOm=this.om,this.emit("scrape",this.om),this.om>1.95))return this.doCrash("Hintn obi");if(this.om=Math.min(this.om,0),this.scr=.12,this.press=mt(this.press+(this.thr>.7?.24+Math.max(0,Math.min(me,12)-5.2)*.11:-.6)*t,0,1.01),this.press>=1)return this.doCrash("Z'v\xFC Gas");l<2&&(this.om-=.9),this.place()}else this.scr=Math.max(0,this.scr-t),this.scr||(this.press=0);if(!ve&&!ee)this.off+=t,!this.air&&this.off>.05&&(this.air=!0,this.airT=this.off,this.flip=0,this.rot=0,this.yawV*=.3,this.stop=0,this.wh=!1,this.om=mt(this.om,-1.2,1.6),this.x0=this.x,this.z0=this.z,this.emit("jump")),this.air&&(this.airT+=t);else if(this.off=0,this.air){let Pt=ve&&ee?this.Pg:ve?St.s:Nt.s,Xt=Math.atan2(Math.sin(this.P-this.Pg),Math.cos(this.P-this.Pg)),Me=this.fwd(),ge=this.vx*Me.x+this.vz*Me.z,we=Math.abs(Math.atan2(this.vx*-Me.z+this.vz*Me.x,ge)),fe=Yt;if(Xt>1||Xt<-.75||fe>21||this.pose>.55&&this.airT>.25)return this.doCrash(this.pose>.55?"Haxn no oben":"Verlandet");if(we>1&&l>4&&we<2.3)return this.doCrash("Quer aufkemma");if(this.air=!1,this.Ps=this.Pg,this.P=this.Pg+Xt,this.om=mt(this.om*.35,-3,B>.1?1:.2),we>2.3){this.yaw+=Math.PI,this.P=-this.P;let k=this.fwd();this.cx=this.x-k.x*0,this.cz=this.z,this.Pg=this.Ps=-this.Pg,this.place()}this.emit("land",{t:this.airT,vn:fe,flips:Math.round(Math.abs(this.flip)/6.283+(Math.abs(this.flip)>4.6?.12:-.2)),back:this.flip>0,spin:Math.round(Math.abs(this.rot)/Math.PI)*180,dist:Math.hypot(this.x-this.x0,this.z-this.z0),clean:Math.abs(Xt)<.25}),this.airT=0}(Math.abs(this.x)>zt-12||Math.abs(this.z)>zt-12)&&(this.vx*=-.4,this.vz*=-.4,this.x=mt(this.x,13-zt,zt-13),this.cx=mt(this.cx,13-zt,zt-13),this.cz=mt(this.cz,13-zt,zt-13),this.place());let Be=this.air?this.spin:o/.305+(this.slideV>2?this.thr*14:0);this.spin=this.air?Gt(this.spin,o/.305+this.thr*30,t*3):e.rear&&l>3?this.spin*(1-8*t):Be,this.spinF=this.Ff<.05||this.air?this.spinF*(1-.5*t):o/.3,this.collide()}collide(){let t=this.fwd();for(let e of[.15,1.35]){let n=this.x+t.x*e,s=this.z+t.z*e,r=this.y+(this.air?Math.sin(this.P)*e:0),a=(c,l,h,u)=>{let f=-(this.vx*c+this.vz*l);if(this.x+=c*h,this.z+=l*h,this.cx+=c*h,this.cz+=l*h,this.hx+=c*h,this.hz+=l*h,f>0){if(f>(u==="leit"?8.5:u==="reifen"?9:u==="zaun"||u==="tunnel"?8:6))return this.vx+=c*f*1.35,this.vz+=l*f*1.35,this.doCrash({kuh:"Muuuh!",baum:"Baum",haus:"Hauswand",auto:"Blechschaden",heu:"Heuballen",leit:"Leitschiene",zaun:"Weidezaun",mast:"Mast",rentner:"Hoit aus, Bua!",tunnel:"Tunnelwand"}[u]||"Eini grennt"),!0;this.vx+=c*f*1.15,this.vz+=l*f*1.15,f>2&&this.emit("thump",f/8)}},o=!1;if(this.w.near(n,s,c=>{if(o||r>c.h)return;let l=n-c.x,h=s-c.z,u=c.r+.28,f=Math.hypot(l,h);f<u&&f>.001&&(o=a(l/f,h/f,u-f,c.kind))}),o)return;for(let c of this.boxesNow||this.w.boxes){let l=n-c.x,h=s-c.z;if(Math.abs(l)>c.r+1||Math.abs(h)>c.r+1||r>c.top)continue;let u=l*c.c-h*c.s,f=l*c.s+h*c.c,d=c.hw+.28-Math.abs(u),p=c.hd+.28-Math.abs(f);if(d<=0||p<=0)continue;let[x,g,m]=d<p?[Math.sign(u)*c.c,-Math.sign(u)*c.s,d]:[Math.sign(f)*c.s,Math.sign(f)*c.c,p];if(c.kind==="auto"&&-(this.vx*x+this.vz*g-(c.vx*x+c.vz*g))>6)return this.vx=c.vx*.6+x*3,this.vz=c.vz*.6+g*3,this.x+=x*m,this.z+=g*m,this.doCrash("Blechschaden");if(a(x,g,m,c.kind))return}}}doCrash(t){if(this.crash)return;this.crash=.001,this.why=t;let e=this.speed;this.emit("crash",t),this.gy=this.y,this.slideSide=Math.sign(this.lean||this.beta||1)||1,this.cp=this.P,this.stop=0,this.cvy=this.air?this.vy:1+e*.05,this.air=!1,this.bail={p:new He(this.x-Math.sin(this.yaw)*.6,this.y+1.2,this.z-Math.cos(this.yaw)*.6),v:new He(this.vx*.95,2.6+e*.1,this.vz*.95),r:new un(0,this.yaw,0),w:new He(-2-e*.22,(Math.random()-.5)*3,(Math.random()-.5)*4),rest:0}}stepCrash(t){this.crash+=t;let e=this.bail,n=this.x+this.vx*t,s=this.z+this.vz*t,r=!1;this.w.near(n,s,u=>{this.y<u.h&&Math.hypot(n-u.x,s-u.z)<u.r+.5&&(r=!0)});for(let u of this.w.boxes){let f=n-u.x,d=s-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.5&&Math.abs(f*u.s+d*u.c)<u.hd+.5&&this.y<u.top&&(r=!0)}r?(this.vx*=-.25,this.vz*=-.25):(this.x=n,this.z=s);let a=this.gh(this.x,this.z);if(this.cvy-=xi*t,this.y+=this.cvy*t,this.y<a){this.cvy<-3&&this.emit("thump",Math.min(1,-this.cvy/10)),this.y=a,this.cvy=Math.max(0,-this.cvy*.25);let u=Math.max(0,1-7.5*t/Math.max(this.speed,.1));this.vx*=u,this.vz*=u}let o=Math.atan2(Math.sin(this.cp),Math.cos(this.cp));this.cp=o+(this.slope()-o)*Math.min(1,t*4),this.P=this.cp,this.lean+=(this.slideSide*1.42-this.lean)*Math.min(1,t*5),this.yaw+=this.slideSide*-.25*this.speed*t*.4,this.spin*=1-t,this.spinF*=1-t,this.thr=0,this.rpm+=(this.spec.idle-this.rpm)*t*3,e.v.y-=xi*t;let c=e.p.clone().addScaledVector(e.v,t),l=!1;for(let u of this.w.boxes){let f=c.x-u.x,d=c.z-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.4&&Math.abs(f*u.s+d*u.c)<u.hd+.4&&c.y<u.top&&(l=!0)}this.w.near(c.x,c.z,u=>{c.y<u.h&&Math.hypot(c.x-u.x,c.z-u.z)<u.r+.35&&(l=!0)}),l?(e.v.x*=-.3,e.v.z*=-.3):e.p.copy(c);let h=this.gh(e.p.x,e.p.z)+.2;if(e.p.y<h){e.p.y=h,e.v.y<-2&&this.emit("thump",Math.min(1,-e.v.y/9)),e.v.y=Math.abs(e.v.y)*.28;let u=Math.max(0,1-9*t/Math.max(Math.hypot(e.v.x,e.v.z),.1));e.v.x*=u,e.v.z*=u,e.w.multiplyScalar(1-5*t),e.rest=Math.min(1,e.rest+t*1.6)}if(e.r.x+=e.w.x*t,e.r.y+=e.w.y*t*.5,e.r.z+=e.w.z*t,e.rest>0){let u=Math.round((e.r.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.r.x+=(u-e.r.x)*Math.min(1,t*6*e.rest),e.r.z*=1-t*3}}},vo=new ke,c0=new kt,Mo=new He,ga=new He,xa=new He,ti=new He,Of=new He;function l0(i,t,e,n){ga.subVectors(t,e).normalize(),xa.copy(n).negate(),xa.addScaledVector(ga,-xa.dot(ga)).normalize(),Mo.crossVectors(ga,xa),c0.makeBasis(Mo,ga,xa),i.quaternion.setFromRotationMatrix(c0),i.position.copy(t)}function gr(i,t,e,n,s,r,a){ti.subVectors(n,e);let o=ti.length(),c=n.clone();o>(s+r)*.999&&(o=(s+r)*.999,c.copy(e).addScaledVector(ti.normalize(),o)),ti.subVectors(c,e).normalize();let l=mt((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-l*l);Of.copy(a).addScaledVector(ti,-a.dot(ti)).normalize();let u=e.clone().addScaledVector(ti,s*l).addScaledVector(Of,s*h),f=Of.clone();l0(i,e,u,f),l0(t,u,c,f)}var h0=new ke,B1=new un,u0=(i,t)=>new He(i.x*t,i.y,i.z),zf=new WeakMap;function k1(i){if(zf.has(i.geometry))return zf.get(i.geometry);let t=i.geometry,e=t.attributes.position.count,n=new le,s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new He,c=[0,1,2].map(l=>t.attributes["_w"+l]);for(let l=0;l<e;l++){o.fromBufferAttribute(t.attributes.position,l).applyMatrix4(i.matrixWorld).toArray(s,l*3);let h=[];c.forEach((f,d)=>h.push([f.getX(l),d*3],[f.getY(l),d*3+1],[f.getZ(l),d*3+2])),h.sort((f,d)=>d[0]-f[0]);let u=h[0][0]+h[1][0]+h[2][0]+h[3][0]||1;for(let f=0;f<4;f++)r[l*4+f]=h[f][1],a[l*4+f]=h[f][0]/u}n.setAttribute("position",new jt(s,3));for(let l of["normal","uv","color"])t.attributes[l]&&n.setAttribute(l,t.attributes[l]);return n.setAttribute("skinIndex",new jt(r,4)),n.setAttribute("skinWeight",new jt(a,4)),n.setIndex(t.index),zf.set(i.geometry,n),n}var Yl=class{constructor(t,e,n=r=>r,s={}){this.S=s,this.r0=s.r||.305,this.root=new Ve,this.root.rotation.order="YXZ",this.tilt=new Ve,this.root.add(this.tilt);let r=this.m=t;this.tilt.add(r);let a=r.getObjectByName("bike").scale.x;this.s=a,r.position.set(0,-this.r0*a,s.base?-s.s*1.485/2:-.72*a),r.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0,m.material.map&&(m.material.map.anisotropy=8),m.material.normalMap&&(m.material.normalMap.anisotropy=4),m.material.name==="drl"&&(m.material.emissiveIntensity=2.2))});for(let m of["chassis","swing","steer","fork","wheelF","wheelR"])this[m]=r.getObjectByName(m);this.b=r.getObjectByName("bike"),s.base==="foehn"&&r.traverse(m=>{if(!/Seitenst/.test(m.name)||/Seitenst/.test(m.parent?.name||""))return;let y=-.11,w=.205,M=-1.48,A=Math.cos(M),R=Math.sin(M);m.rotation.x=M,m.position.set(0,y-(y*A-w*R),w-(y*R+w*A))}),this.frontRadius=this.wheelF.userData.radius||s.rf||s.r||.3,this.rearRadius=this.wheelR.userData.radius||this.r0,this.armLength=Math.abs(this.wheelR.position.z)||.55,this.q0=this.steer.quaternion.clone(),this.sw0=this.swing.quaternion.clone(),this.fy=this.fork.position.y,this.b.updateMatrixWorld(!0),this.by=this.b.position.y,this.ch0=this.chassis.position.y,this.st0=this.steer.position.y,this.sy0=this.swing.position.y,this.grip=[1,-1].map(m=>this.steer.worldToLocal(this.b.localToWorld(s.grip?new He(m*s.grip[0],s.grip[1],s.grip[2]):new He(m*.338,1.128,-.291)))),this.wf=0,this.wr=0,this.r=new Ve,this.b.add(this.r),this.part={};let o=this.part,c=e.getObjectByName("rig"),l=JSON.parse(c.userData.bind),h=e.getObjectByName("suit");this.wrist=new He(...JSON.parse(c.userData.wrist));let u=m=>m.traverse(y=>{y.isMesh&&(y.castShadow=y.receiveShadow=!0,y.material=n(y.material))}),f=(m,y,w,M)=>{let A=e.getObjectByName(m).clone(!0);return u(A),(w||this.r).add(A),A.position.set(0,0,0),M&&(A.scale.x*=-1),y&&(o[y]=A),A},d=Object.keys(l),p=[],x=[];this.bq={};for(let m of d){let y=new Ci,w=new kt().fromArray(l[m]);this.r.add(y),o[m]=y,p.push(y),x.push(w.clone().invert()),this.bq[m]=new ke().setFromRotationMatrix(w).invert()}h.updateWorldMatrix(!0,!0);let g=new Zi(p,x);h.traverse(m=>{if(!m.isMesh)return;let y=k1(m),w=new Ki(y,n(m.material));w.frustumCulled=!1,w.castShadow=w.receiveShadow=!0,this.r.add(w),w.bind(g,new kt),(this.suit||=[]).push(w)}),f("head","head");for(let m of[0,1])f("hand","hand"+m,null,m),f("foot","foot"+m,null,m),f("shaft",null,o["sh"+m],m);this.rot0=new ke().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert(),this.hip=new He(0,.995,.13),this.pitchT=-.42,this.twist=0,this.foot=[0,0],this.p={}}update(t,e,n,s){let r=this,a=Math.min(1,t*9),o=e.fwd(),c=r.r0,l=r.S,h=l.sit||[0,0,0];e.crash?(r.root.position.set(e.x,e.y+c,e.z),e.comp=0):(r.root.position.set(e.hx,e.hy-.305+c,e.hz),e.comp=Ts-(e.cr+e.cf)/2),r.ww=e.crash?0:mt((r.ww||0)+(e.wh?t*8:-t*4),0,1);let u=r.ww*Math.atan2(Math.sin(e.P-e.Ps),Math.cos(e.P-e.Ps));r.root.rotation.set(e.P-u,e.yaw,0);let f=e.lean;r.tilt.quaternion.setFromAxisAngle(xa.set(0,0,1),-f).multiply(vo.setFromAxisAngle(Mo.set(1,0,0),u)),r.tilt.position.set(Math.sin(f)*-c*0+(e.air?0:-c*Math.sin(-f)*0),0,0),e.air||(r.tilt.position.y=-c+c*Math.cos(f)+(e.crash?Math.abs(Math.sin(f))*.12:0),r.tilt.position.x=c*Math.sin(f));let d=e.crash?0:e.cr-Ts,p=e.crash?0:e.cf-Ts;r.swing.quaternion.copy(r.sw0).premultiply(vo.setFromAxisAngle(Mo.set(1,0,0),-d/r.armLength)),r.fork.position.y=r.fy+mt(p,-.1,.14),r.wr=(r.wr-e.spin*t*.305/r.rearRadius)%(2*Math.PI),r.wf=(r.wf-e.spinF*t*.3/r.frontRadius)%(2*Math.PI),r.wheelR.rotation.set(r.wr,0,0),r.wheelF.rotation.set(r.wf,0,0);let x=e.crash?.5:mt(-e.beta*.85,-.6,.6)*(e.air?0:1)-e.st*mt(1-e.speed/12,.05,1)*.5+(e.air?e.lean*.5:0)+(e.wh?e.st*.5*mt(1-e.speed/12,.05,1)-e.lean*.22:0);if(r.sa=Gt(r.sa||0,x,a),r.steer.quaternion.copy(r.q0).multiply(vo.setFromAxisAngle(ga.set(0,1,0),r.sa)),e.crash&&e.bail)return this.ragdoll(t,e);r.r.parent!==r.b&&(r.b.add(r.r),r.r.position.set(0,0,0),r.r.rotation.set(0,0,0));let g=mt((e.P-e.Ps)*2.2,0,1),m=e.air?1:0,y=e.surf!=="asphalt"&&e.speed>5?1:0,w=Math.max(m,y*.8,e.stop*2>1?1:e.stop*2),M=mt(Math.abs(e.beta)*2.2-.25,0,1)*(1-m),A=mt(Math.abs(e.lean)*1.8-.75,0,1)*(1-m)*(1-g),R=n.body,_=.995+w*.16-g*.02,b=.13+g*.07+w*.1+Math.max(0,-R)*-.1+Math.max(0,R)*(.04+m*.08)+e.stop*.25,F=(e.lean*.13+g*(e.st*.07+e.lean*.1))*(1-m),C=-.4-w*.38+g*.13+Math.max(0,R)*.08-Math.max(0,-R)*.25+e.stop*.35,I=e.wh?ie(1,1.45,e.P-e.Ps):0;I&&(_=Gt(_,1.13,I),b=Gt(b,.05,I),C=Gt(C,-.78,I));let D=e.pose,Z=e.poseK;D>0&&(Z==="super"&&(_=Gt(_,1.42,D),b=Gt(b,.62,D),C=Gt(C,-1.38,D)),Z==="nohand"&&(C=Gt(C,.22,D),_=Gt(_,1.04,D),b=Gt(b,.16,D)),Z==="nacnac"&&(_=Gt(_,1.2,D),F=Gt(F,-.16,D)),Z==="heel"&&(_=Gt(_,1.22,D))),_+=h[0],b+=h[1],C+=h[2],s&&(F-=.075,_-=.022,_+=Math.sin(performance.now()/900)*.004),r.hip.x+=(F-r.hip.x)*a,r.hip.y+=(_-e.comp*.5-r.hip.y)*a,r.hip.z+=(b-r.hip.z)*a,r.pitchT+=(C-r.pitchT)*a,r.twist+=(mt(r.sa*.5+e.st*-.1,-.4,.4)-r.twist)*a;let L=r.part,j=new ke().setFromEuler(new un(r.pitchT,r.twist,(e.lean*(.28-.16*g)-(r.sl=Gt(r.sl||0,e.st*g,a*.6))*.13)*(1-m),"YXZ"));L.torso.position.copy(r.hip),L.torso.quaternion.copy(j);let nt=(B,$,ut)=>new He(B,$,ut).applyQuaternion(j).add(r.hip);L.head.position.copy(nt(0,.6,-.02)),L.head.quaternion.setFromEuler(new un(mt(-r.pitchT*0-(e.P-e.Ps)*.55-.05-I*.25,-.75-I*.4,.3)+(D>0&&Z==="super"?.3*D:0),r.twist+mt(-e.st*.3+e.beta*-.5,-.6,.6),e.lean*.55*(1-m),"YXZ")),r.b.updateWorldMatrix(!1,!0);let Q=r.b.matrixWorld.clone().invert(),pt=Q.multiply(r.steer.matrixWorld);for(let B of[0,1]){let $=B?-1:1,ut=r.grip[B].clone().applyMatrix4(pt),St=new ke().setFromRotationMatrix(pt).multiply(r.rot0),Nt=u0(r.wrist,$),lt=D>0&&Z==="nohand"?ie(0,1,D):0;ut.add(Nt.clone().applyQuaternion(St)),lt&&ut.lerp(nt($*.66,.7,.05),lt),gr(L["ua"+B],L["fa"+B],nt($*.188,.467,-.025),ut,r0,Nf,ti.set($*.9,.3+e.lean*-$*.3,.35).clone()),r.setHand(B,St,lt,$);let xt=e.slideV>0&&(M>.05||A>.05)&&Math.sign(e.lean||-e.beta)===$?Math.max(M,A):0;r.foot[B]+=((xt>.2?1:0)-r.foot[B])*Math.min(1,t*7);let Tt=l.ft?new He($*l.ft[0],l.ft[1],l.ft[2]):new He($*.172,.468,.15),At=r.foot[B];Tt.lerp(ti.set($*.5,.4+0,-.42),At);let bt=new He($*(.24+At*.5+Math.max(0,r.sl*$)*.75),.35,-1);s&&B&&(Tt.set(-.235,.104,.075),bt.set(-.35,.2,-1));let Yt=At*.6;if(D>0){let Se=ie(0,1,D);Z!=="nohand"&&!(Z==="nacnac"&&B)&&(Yt=Se),Z==="super"&&(Tt.lerp(ti.set($*.13,1.35,1.42),Se),bt.set($*.2,-1,0)),Z==="nacnac"&&!B&&Tt.lerp(ti.set(-.62,1.02,.62),Se),Z==="heel"&&(Tt.lerp(ti.set($*.1,1.3,-.62),Se),bt.set($*1,.3,0))}gr(L["th"+B],L["sh"+B],nt($*.11,0,0),Tt,a0,Df,bt),r.setFoot(B,$,Yt)}}setHand(t,e,n,s){let r=this.part,a=r["fa"+t],o=r["hand"+t],c=a.quaternion.clone().multiply(this.bq["fa"+t]);o.quaternion.copy(e).slerp(c,n),o.position.set(0,-Nf,0).applyQuaternion(a.quaternion).add(a.position).sub(u0(this.wrist,s).applyQuaternion(o.quaternion))}setFoot(t,e,n){let s=this.part,r=s["sh"+t],a=s["foot"+t];a.quaternion.setFromEuler(B1.set(-.14,-e*.1,0,"YXZ")),vo.copy(r.quaternion).multiply(h0.setFromAxisAngle(Mo.set(1,0,0),-.42)),a.quaternion.slerp(vo,n),a.position.set(0,-Df,0).applyQuaternion(r.quaternion).add(r.position)}ragdoll(t,e){let n=this,s=e.bail,r=n.part,a=n.root.parent;n.r.parent!==a&&a.add(n.r),n.r.position.copy(s.p),n.r.rotation.copy(s.r);let o=(1-s.rest)*1,c=e.crash*9;r.torso.position.set(0,0,0),r.torso.rotation.set(0,0,0),r.head.position.set(0,.6,-.02),r.head.rotation.set(Math.sin(c)*.25*o,0,0);for(let l of[0,1]){let h=l?-1:1;gr(r["ua"+l],r["fa"+l],new He(h*.188,.467,-.025),new He(h*(.5+.1*Math.sin(c+l)),.55+Math.sin(c*1.1+l*2)*.35*o,-.22*o),r0,Nf,new He(h,-.5,.4)),n.setHand(l,h0.identity(),1,h),gr(r["th"+l],r["sh"+l],new He(h*.11,0,0),new He(h*.26,-.78+.2*o,(Math.sin(c+l*3)*.4-.1)*o),a0,Df,new He(h*.2,0,-1)),n.setFoot(l,h,1)}}};var f0={foehn:6436944,gams:4560899,gelse:3409752,hornisse:4573179,krampus:4437234,lawine:4562265,props:321692,rider:2116832,trees:62348,rr555:1557817,rr50:1400840,radical:1472568,voca:1572982,rr125:1444098,rr125fmf:1659950,puch:1351935,puchti:1464106,yz429:1525819,yzfmf:1876671,ruby:1938304,midnight:1917449,factory:1927336,classic:1881236};var H1={gelse:1,gams:.6,hornisse:.75,krampus:1,lawine:1,foehn:1.25},G1=[["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Edelstahl",350,"Zwei Kammern, dumpfer Schlag"],A:["DONNER Titan",450,"Leichter und bissiger"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",500,"Tief und richtig laut"],A:["DONNER Titan",600,"Hell, scharf, am meisten Leistung"]}],["luft","Luftfilter",{S:["Serie",0],A:["Offener Sportfilter",180,"Mehr Luft, man h\xF6rt ihn ansaugen"]}],["map","Motorabstimmung",{S:["Serie",0],A:["Rennabstimmung",380,"Mehr Druck und viel mehr Geknalle"]}],["kit","Zylinder",{S:["Serie",0],A:["Rennzylinder mit Kolben",1400,"Der gro\xDFe Brocken"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",160,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",160,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",260,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",260,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],V1=[["kit","Zylinder",{S:["50 ccm Serie",0],A:["70 ccm Sportzylinder",320,"Dreht viel h\xF6her, geht endlich bergauf"],B:["100 ccm Rennmotor",900,"Wassergek\xFChlt, mit K\xFChler hinterm Beinschild"]}],["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Fetter Sportkr\xFCmmer",120,"Richtig dicke Birne, viel Druck"],A:["DONNER Titan Reso",170,"Dreht am h\xF6chsten, schreit am meisten"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",90,"Tiefer und laut"],A:["DONNER Titan",120,"Hell und scharf"]}],["luft","Vergaser",{S:["Serie",0],A:["Rennvergaser, offener Filter",80,"Man h\xF6rt ihn richtig ansaugen"]}],["map","Z\xFCndung",{S:["Serie",0],A:["Rennz\xFCndung",90,"Mehr Drehzahl und mehr Geknalle"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",40,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",40,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",70,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",70,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],W1={A:{asphalt:1.09,grass:.86,dirt:.88,gravel:.92},C:{asphalt:.88,grass:1.6,dirt:1.3,gravel:1.34}},kf=i=>{let t=ci(i)==="gelse"?V1:G1,e=li[i]?t.filter(([n])=>n!=="esd"&&n!=="hdr"):t;return[["pops","Pops & Bangs",{S:["Serie",0,"Normaler Motorsound"],A:["Pops & Bangs",200,"Knallen und kurze Flammen beim Gaswegnehmen"]}],["hard","Drehzahlbegrenzer",{S:["Serie",0,"Normaler Begrenzer"],A:["Hardcut",300,"Harte Z\xFCndaussetzer und Knallen am Drehzahllimit"]}],...e]},X1={hdrA:.4,hdrB:.34,esdA:.1,esdB:.08,luftA:.12,mapA:.12},d0={S:2.2,A:5.2,B:9.6},q1={hdrA:.035,hdrB:.028,esdA:.045,esdB:.038,luftA:.02,mapA:.045,kitA:.11},Hf=(i,t,e)=>Math.round(kf(i).find(n=>n[0]===t)[2][e][1]*(t==="pops"||t==="hard"?1:H1[ci(i)])/10)*10,xr=(i,t,e)=>Object.assign({pops:"S",hard:"S",hdr:"S",esd:"S",luft:"S",map:"S",kit:"S",ritz:"S",reif:"S"},i.fit?.[t],e),Zl=(i,t,e,n)=>n==="S"||!!i.own?.[t]?.includes(e+n),Y1=i=>1+Object.keys(i).reduce((t,e)=>t+(q1[e+i[e]]||0),0);function g0(i,t){let n=ci(i)==="gelse"?d0[t.kit]/d0.S*(1+Object.keys(t).reduce((s,r)=>s+(X1[r+t[r]]||0),0)):Y1(t);return Wo(i,t,n,t.reif==="C")}var Gf=(i,t)=>g0(i,t).ps;function Vf(i,t){let e=As[i],n=e.pb&&[...e.pb];n&&t.hdr==="B"&&(n[1]-=.05,n[2]-=.05);let s={};if(ci(i)==="gelse"){let r={S:50,A:70,B:100}[t.kit];Object.assign(s,{cc:r,name:e.base?e.name:e.name+" "+r,typ:"Zweitakt \xB7 "+r+" cm\xB3"})}return{...e,id:i,pb:n,...s,...g0(i,t),mu:W1[t.reif],pops:t.pops==="A",hard:t.hard==="A",flame:i==="foehn"&&t.esd!=="S"}}function x0(i,t){let e=["voca","radical","puchti","yzfmf","rr125fmf","ruby","midnight","classic","factory"].includes(i),n=e?"A":t.esd,s=e?"A":t.hdr;return ci(i)==="gelse"?{vol:(n==="S"?.62:n==="A"?1:1.08)*(s==="S"?.85:1.05)*{S:.8,A:1,B:1.15}[t.kit],lp:n==="S"?3400:2e4,bas:n==="B"?5:1,mid:s==="B"?[340,4]:s==="A"?[620,3]:[460,0],pk:n==="A"?[2900,3]:n==="B"?[1100,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:(t.kit==="S"?0:s==="S"?.2:.55)+(t.map==="A"&&s!=="S"?.3:0),deep:1}:{vol:(n==="S"?i==="foehn"?.46:.6:n==="A"?1:1.1)*(s==="S"?1:1.05),lp:n==="S"?2900:2e4,bas:n==="B"?5:n==="S"?1.5:0,mid:s==="A"?[460,3]:s==="B"?[270,4]:[460,0],pk:n==="A"?[2700,3]:n==="B"?[950,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:Math.min(1.35,(n==="S"?.1:n==="A"?.72:.85)+(s==="S"?0:.06)+(t.map==="A"?n==="S"?.25:.42:0)),deep:n==="B"?.87:n==="S"?.95:1.03}}var _0=i=>i<8?0:Math.round(Math.min(i,100)/6+Math.max(0,Math.min(i,400)-100)/4+Math.max(0,i-400)/6),ei={gelse:{main:"#79b7a2",acc:"#f6f1e4",dark:"#1c1d20",frame:"#2a2c30",rim:"#c4c8cc",hub:"#8e9297",fork:"#b9bdc2",anod:"#b9bdc2",spring:"#d8dadc",cover:"#8c8f92",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#8e9297",suit:"#3f7d6b"},gams:{main:"#c8101a",acc:"#c8101a",dark:"#141518",light:"#f3f2ee",num:"#f1f1ee",frame:"#b9bcc0",rim:"#15161a",hub:"#2a2b2f",fork:"#1c1d20",anod:"#1b1c1f",spring:"#c8101a",cover:"#3a3c40",seat:"#1b1c1f",kette:"#777a7e",ritzel:"#2a2b2f",suit:"#c8101a"},krampus:{main:"#121316",acc:"#00b8a6",dark:"#1d1f23",light:"#e9ecea",frame:"#00a594",rim:"#0b0c0e",hub:"#00a594",fork:"#b27c22",anod:"#00a594",spring:"#e8eceb",cover:"#4a4c50",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#00b8a6",suit:"#00a896"},hornisse:{main:"#f2b705",acc:"#0b5d6b",dark:"#141518",light:"#f6f4ec",num:"#f1f1ee",frame:"#0b5d6b",rim:"#17181b",hub:"#0b5d6b",fork:"#b9bdc2",anod:"#2a2c30",spring:"#f2b705",cover:"#55585c",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#0b5d6b",suit:"#e0a800"},lawine:{main:"#eeeff0",acc:"#1440b8",dark:"#15171c",num:"#f4f4f2",frame:"#9ea2a8",rim:"#1440b8",hub:"#1a1b1f",fork:"#b27c22",anod:"#1440b8",spring:"#f0c000",cover:"#4d463d",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#1440b8",suit:"#1440b8"},foehn:{main:"#8f9499",acc:"#6a22e0",dark:"#141518",light:"#f2f2ef",num:"#f2f2ef",frame:"#6a22e0",rim:"#6a22e0",hub:"#1b1c20",fork:"#b9bdc2",anod:"#24272b",spring:"#f2f2ef",cover:"#2c2d31",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#6a22e0",suit:"#6a22e0"}};for(let i of Object.keys(li))ei[i]=Rd(i);var Wf=[["main","Plastik"],["acc","Dekor"],["dark","Dunkles"],["light","Schrift"],["num","Nummer"],["frame","Rahmen"],["rim","Felgen"],["hub","Naben"],["fork","Gabel"],["anod","Fr\xE4steile"],["spring","Feder"],["cover","Motor"],["ritzel","Kettenrad"],["kette","Kette"],["seat","Sitzbank"],["suit","Fahrer"]],y0=[["Wei\xDF","#f2f2ef"],["Silber","#b9bdc2"],["Grau","#5f646a"],["Schwarz","#141518"],["Rot","#d0111c"],["Orange","#ff6a00"],["Gelb","#ffc800"],["Gold","#b98a2e"],["Giftgr\xFCn","#5ed11a"],["Dunkelgr\xFCn","#14532d"],["Mint","#79b7a2"],["T\xFCrkis","#00a896"],["Hellblau","#3aa7f0"],["Blau","#1440b8"],["Lila","#6a22e0"],["Pink","#ff2d95"]],v0=60,M0={glanz:"Glanz",matt:"Matt",metallic:"Metallic"},bo=(i,t,e)=>({...ei[t],fin:"glanz",...i.paint?.[t],...e}),p0=i=>new Lt(i),Kl={main:"main",accp:"acc",dark:"dark",frame:"frame",rim:"rim",hub:"hub",fork:"fork",anod:"anod",spring:"spring",cover:"cover",sprocket:"ritzel",chain:"kette"};function K1(i,t){let e=ei[t],n=i.name,s=o=>[e[o],o],r;for(n==="pad"?r=[[t==="krampus"?"#17181b":e.acc,t==="krampus"?"dark":"acc"],["#ffffff",null]]:n==="seat"?r=[["#1b1c1f","seat"],["#111214","seat2"],[t==="lawine"?"#e9ebee":e.acc,t==="lawine"?null:"acc"]]:(r=[s("main"),s("dark")],e.acc!==e.main&&r.push(s("acc")),e.light?r.push(s("light"),["#ffffff","light"]):r.push(["#ffffff",null]),n.startsWith("side")&&e.num&&(r=r.filter(o=>o[1]!=="light"),r.push(s("num"))));r.length<5;)r.push(r[0]);let a={pO:{value:r.map(o=>p0(o[0]))},pN:{value:r.map(o=>p0(o[0]))}};i.userData.pal={L:r,u:a},i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pO[5];uniform vec3 pN[5];`).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}`)},i.customProgramCacheKey=()=>"pal",i.needsUpdate=!0}function b0(i,t,e,n){if(li[t])return Cd(i,ei[t],e,n);i.mats||=(()=>{let s=new Set;i.m.traverse(a=>{a.isMesh&&s.add(a.material)});let r=[...s].filter(a=>Kl[a.name]||/^(shroud|side|mask|pad|seat)/.test(a.name));for(let a of r)a.userData.o={r:a.roughness,m:a.metalness,c:a.clearcoat||0},Kl[a.name]||K1(a,t);return r})();for(let s of i.mats){let r=Kl[s.name];if(r)s.color.set(e[r]);else{let{L:a,u:o}=s.userData.pal;a.forEach((c,l)=>{let h=o.pN.value[l];c[1]?c[1]==="seat2"?h.set(e.seat).multiplyScalar(.55):h.set(e[c[1]]):h.set(c[0])})}if(/^(main|accp|shroud|side|mask)/.test(s.name)){let a=s.userData.o,o=e.fin;s.roughness=o==="matt"?.95:o==="metallic"?.42:a.r,s.metalness=o==="matt"?0:o==="metallic"?.72:a.m,s.clearcoat!==void 0&&(s.clearcoat=!n||o==="matt"?0:o==="metallic"?1:a.c)}}}function S0(i,t){for(let[e,n]of[["h",t.hdr],["e",t.esd],["z",t.kit]])for(let s of"SAB"){let r=i.m.getObjectByName(e+s);r&&(r.visible=s===n)}if(t.reif==="C"&&!i.knob&&(i.knob=[m0(i.wheelF,!0,i.S),m0(i.wheelR,!1,i.S)]),i.knob)for(let e of i.knob)e.visible=t.reif==="C"}function m0(i,t,e){let n=i.userData.radius||e.r||(t?.3:.305),s=e.auto?.052:e.base?t?.055:.069:e.pro?t?.066:.088:t?.06:.08,r=34,a=Math.PI*2/r,o=[],c=new $e(1,1,1),l=new Te;l.rotation.order="XYZ";for(let d=0;d<r;d++){let p=d*a,x=d&1;for(let[g,m,y,w,M]of x?[[-.17,8e-4,.03,.3,.62],[.17,8e-4,.03,.3,.62],[-.8,.0225,.62,.26,.6],[.8,.0225,.62,.26,.6]]:[[0,0,0,.34,.62],[-.52,.0088,.3,.3,.66],[.52,.0088,.3,.3,.66]])o.push([p,g*s,n-m,Math.sign(g)*y,w*s,M*a*n])}let h=new Ln(c,new de({color:"#1a1b1d",roughness:.92}),o.length),u=new kt,f=new kt;return o.forEach(([d,p,x,g,m,y],w)=>{u.makeRotationX(d),l.position.set(p,x-.001,0),l.rotation.set(0,0,-g),l.scale.set(m,.022,y),l.updateMatrix(),h.setMatrixAt(w,f.multiplyMatrices(u,l.matrix))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h),h}var w0=i=>Kl[i]||(/^(shroud|side|mask)/.test(i)?"main":i==="seat"?"seat":i==="pad"?"acc":null);var ni=(i,t,e)=>new O(i,t,e),E0=["leg","torso","head","ua0","fa0","ua1","fa1","prop","th0","sh0","th1","sh1"],Z1={laut:["Ruhe do, es Rotzbuam!","Geh ham mit dera Krachn!","I hob Mittagsruh!","Bist deppert, so laut!","Mei H\xF6rger\xE4t pfeift scho!","Do foit ma jo der Kaffee oba!","I ruaf de Polizei!","Dreh des Glumpat o!"],schnell:["Do is a Drei\xDFger!","Langsaumer, du W\xFCda!","Is des a Rennbahn, oda wos?","I hob dei Nummer aufgschriem!","Do sp\xFCn Kinder!","Zu meiner Zeit h\xE4tt's des ned gebn!","Den F\xFChrerschein gh\xF6rt da gnumma!"],knall:["Jessas Maria, wer schia\xDFt do?","Is scho Silvester?","Mei Herz! Mei Herz!","Des Trumm is hi, hearst!"],wheelie:["A Radl is vorn a no dran!","Mit zwoa Radl foahrt ma!","Der bricht si no's Gnack!"],sturz:["Des host davon!","I hob's da jo gsogt!","Recht gschiachts da!"],hallo:["Gria\xDF di!","Servas, Bua!","Schens Wetta heit, g\xF6?","Brav foahrst!","Moizeit!","Schene Maschin!","So is recht, schee langsam."],ruhig:["Na oiso, geht jo.","So, jetzt is wieda a Ruah.","De Jugend vo heit..."]},Xf;async function C0(){let i=atob((await(await fetch("models/leute.json")).json()).base64),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);Xf=JSON.parse(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}var qf=new de({vertexColors:!0,roughness:.82,side:Pe}),$l=(i,t,e)=>{let n=i.clone().sub(t).normalize(),s=e.clone().negate();return s.addScaledVector(n,-s.dot(n)).normalize(),new kt().makeBasis(n.clone().cross(s),n,s).setPosition(i)};function P0(i){if(i.geo)return i;let t=(l,h)=>{let u=atob(l),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return new h(f.buffer)},e=i.geo=new le,n=(l,h)=>Float32Array.from(l,u=>u*h),s=t(i.col,Uint8Array),r=Float32Array.from(s,l=>(l/255)**2);e.setAttribute("position",new jt(n(t(i.pos,Int16Array),2.2/32767),3)),e.setAttribute("normal",new jt(n(t(i.nor,Int8Array),1/127),3)),e.setAttribute("color",new jt(r,3)),e.setIndex(new jt(t(i.idx,Uint16Array),1)),e.setAttribute("skinIndex",new jt(t(i.si,Uint8Array),4));let a=t(i.sw,Uint8Array),o=new Float32Array(a.length);for(let l=0;l<a.length;l+=4){let h=a[l]+a[l+1]+a[l+2]+a[l+3];for(let u=0;u<4;u++)o[l+u]=a[l+u]/h}e.setAttribute("skinWeight",new jt(o,4)),e.morphTargetsRelative=!0,e.morphAttributes.position=[new jt(n(t(i.dp,Int16Array),.08/32767),3)],e.morphAttributes.normal=[new jt(n(t(i.dn,Int8Array),1/63),3)],e.morphAttributes.color=[new jt(n(t(i.dc,Int8Array),1/127),3)],e.boundingSphere=new Mn(ni(0,1,0),1.5);let c={};for(let l in i.j)c[l]=Array.isArray(i.j[l][0])?i.j[l].map(h=>ni(...h)):ni(...i.j[l]);return i.J=c,i.arm=["ru","lu"].map(l=>{let[h,u,f]=c[l],d=f.clone().sub(h).normalize(),p=u.clone().sub(h);return p.addScaledVector(d,-p.dot(d)).normalize(),{s:h,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[$l(h,u,p),$l(u,f,p)]}}),i.leg=["rl","ll"].map(l=>{let[h,u,f]=c[l],d=ni(0,0,-1);return{s:h,f,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[$l(h,u,d),$l(u,f,d)]}}),i.gl=c.grip.clone().applyMatrix4(i.arm[0].m[1].clone().invert()),i}var _a=new un,$1=new kt,yi=new O,T0=new ke,A0=new O,Yf=class{constructor(t,e,n,s,r){this.d=P0(t),this.zone=e,this.ph=s()*9,this.k=.97+s()*.06,this.look=[0,0],this.root=new Ve,this.root.scale.setScalar(this.k),this.root.visible=!1,Object.assign(this,{x:0,y:-99,z:0,yaw:0,g:0,up:0,wave:0,cool:0,wt:0,dd:999,wk:0,st:0,in:0,state:"weg",wait:0,at:"",hold:""}),this.b=E0.map(()=>new Ci);let a=E0.map((c,l)=>l===7?new kt().makeTranslation(t.J.grip).invert():l>7?t.leg[l>9?1:0].m[l%2].clone().invert():l>2?t.arm[l>4?1:0].m[(l-3)%2].clone().invert():new kt),o=this.me=new Ki(t.geo,qf);o.castShadow=o.receiveShadow=!0,this.b.forEach(c=>this.root.add(c)),this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new Zi(this.b,a),new kt),o.boundingSphere=t.geo.boundingSphere,r&&(this.roll=new Qt(r,qf),this.roll.castShadow=!0,this.root.add(this.roll)),n.add(this.root),this.c={x:0,z:0,r:.34,h:-99,kind:"rentner"}}get head(){return yi.copy(this.d.J.eye).add(A0.set(0,.28,0)).multiplyScalar(this.k).applyAxisAngle(A0.set(0,1,0),this.yaw).add(this.root.position)}pose(t,e,n,s){let r=this.d,a=r.J,o=this.b,c=e+this.ph,l=this.g,h=this.up,u=this.at!=="weg",f=this.wk,d=n.x-this.x,p=n.z-this.z,x=Math.cos(this.yaw),g=Math.sin(this.yaw),m=d*x-p*g,y=d*g+p*x,w=s<34?1:0,M=mt(Math.atan2(-m,-y),-1.5,1.5)*w*(Math.abs(Math.atan2(-m,-y))<2.3?1:0),A=w*mt(Math.atan2(n.y+1.2-this.y-1.5,Math.max(s,2)),-.7,.4);this.look[0]+=(M-this.look[0])*Math.min(1,t*5),this.look[1]+=(A-this.look[1])*Math.min(1,t*4);let R=(u?.3:.14)+h*.1+Math.sin(c*1.3)*.01,_=this.look[0]*(u?.25:.42)+h*Math.sin(c*9)*.05,b=o[1];b.quaternion.setFromEuler(_a.set(-R,_,Math.sin(c*.7)*.012,"YXZ")),b.position.copy(a.spine).sub(yi.copy(a.spine).applyQuaternion(b.quaternion)),b.position.y+=Math.sin(c*1.5)*.003+(h>.5?Math.abs(Math.sin(c*9))*.006:0);let F=(L,j=new O)=>j.copy(L).applyQuaternion(b.quaternion).add(b.position),C=o[2];C.quaternion.setFromEuler(_a.set(this.look[1]*.8+(u?.02:0)-h*.04+Math.sin(c*.9)*.02,_+(this.look[0]-_)*.85+h*Math.sin(c*7.3)*.1+(l>.3&&h<.4?Math.sin(c*4)*.12:0),Math.sin(c*1.1)*.03,"YXZ")),C.position.copy(F(a.neck)).sub(yi.copy(a.neck).applyQuaternion(C.quaternion));for(let L of[0,1]){let j=L?-1:1,nt=r.arm[L],Q=F(nt.s),pt=this.hold==="rail"?yi.set(j*.27,this.rail,this.at==="fenster"?-.2:-.36):this.hold==="stick"&&!L?yi.set(.27,.98,-.22-Math.sin(this.st*6.283)*.1*f):this.hold==="roll"?yi.set(j*.245,.955,-.285):yi.set(j*(Math.abs(nt.s.x)+.1),.83+(L?0:.02),-.05+Math.sin(this.st*6.283)*j*.13*f),B=ni(0,0,0).copy(pt);if(L)!u&&this.hold!=="roll"&&B.lerp(ni(-.27,.98,-.04),h);else{let $=ni(.26+Math.sin(c*11)*.05,1.66+Math.sin(c*11+.6)*.085,-.3+Math.cos(c*11)*.07);B.lerp($,ie(0,1,h));let ut=ni(.36+Math.sin(c*7)*.09,1.6,-.22);B.lerp(ut,ie(0,1,this.wave)*(1-h))}gr(o[3+L*2],o[4+L*2],Q,B,nt.l1,nt.l2,ni(j*(L&&!u?1.4:.8),-.5-(1-h)*.4,.75))}for(let L of[0,1]){let j=r.leg[L],nt=o[8+L*2],Q=o[9+L*2];if(this.at==="fenster"){for(let Nt of[nt,Q])Nt.scale.setScalar(.001),Nt.position.set(0,1,.45);continue}nt.scale.setScalar(1),Q.scale.setScalar(1);let pt=(this.st+L*.5)%1,B=this.hold==="roll"?.13:.18,$=pt<.6,ut=$?-B+2*B*pt/.6:B-2*B*ie(0,1,(pt-.6)/.4),St=$?0:Math.sin((pt-.6)/.4*Math.PI)*.055;gr(nt,Q,ni(0,-.012*f,0).add(j.s),ni(j.f.x*.72,j.f.y+St*f,j.f.z+ut*f),j.l1,j.l2,ni(0,0,-1))}let I=o[0];this.at==="fenster"?(I.scale.setScalar(.001),I.position.set(0,1,.45)):(I.scale.setScalar(1),I.position.set(0,-.012*f,0)),this.roll&&(this.roll.visible=this.hold==="roll");let D=o[7],Z=o[4];D.position.copy(r.gl).applyQuaternion(Z.quaternion).add(Z.position),D.quaternion.setFromEuler(_a.set(0,0,0)),this.d.name==="hut"?(T0.setFromEuler(_a.set(-2.2+Math.sin(c*11)*.35,0,-.25)),D.quaternion.slerp(T0,ie(0,1,Math.max(h,0)))):D.quaternion.setFromEuler(_a.set(Gt(2.7,-.35+Math.sin(c*11)*.4,ie(0,1,h)),0,-.2)),this.me.morphTargetInfluences[0]=mt(l*.42+h*(.38+.3*Math.sin(c*13)*Math.sin(c*5.1)),0,1)}};function I0(i){let t=[],e=[],n=[],s=[],r=new Lt;for(let[o,c,l,h,u,f=0,d=0]of i){o.applyMatrix4($1.makeRotationFromEuler(_a.set(f,d,0,"YXZ")).setPosition(l,h,u)),r.set(c);let p=t.length/3,x=o.attributes.position;for(let g=0;g<x.count;g++)t.push(x.getX(g),x.getY(g),x.getZ(g)),e.push(o.attributes.normal.getX(g),o.attributes.normal.getY(g),o.attributes.normal.getZ(g)),n.push(r.r,r.g,r.b);for(let g of o.index.array)s.push(g+p)}let a=new le;return a.setAttribute("position",new Kt(t,3)),a.setAttribute("normal",new Kt(e,3)),a.setAttribute("color",new Kt(n,3)),a.setIndex(s),a}var So=(i,t,e)=>new $e(i,t,e),Jl=(i,t)=>new Hn(i,i,t,8),J1=i=>{let t=[[So(.98,i-.02,.012),"#17130f",0,0,-.083]];for(let n of[1,-1]){let s=n*1.25,r=n*(.5+Math.cos(1.25)*.23),a=-.09-Math.sin(1.25)*.23;for(let[o,c,l,h]of[[.05,i,-.205,0],[.05,i,.205,0],[.46,.05,0,i/2-.025],[.46,.05,0,-i/2+.025],[.4,.03,0,.1]])t.push([So(o,c,.035),"#f1ede4",r+Math.cos(1.25)*l*n,h,a-Math.sin(1.25)*l,0,s])}let e=new Ka(.085,.72,6,12).rotateZ(Math.PI/2).scale(1,.62,1.25);return t.push([e,"#b9444a",0,-i/2+.045,-.15],[So(1.12,.05,.24),"#e9e4d8",0,-i/2-.025,-.13]),I0(t)},j1=()=>{let i=[];for(let t of[1,-1]){let e=t*.25;i.push([Jl(.013,.84),"#8f1f2a",e,.5,-.4,.16],[Jl(.013,.62),"#8f1f2a",e,.4,-.62,-.38],[Jl(.019,.13),"#17181a",e,.925,-.36,Math.PI/2],[new Ji(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.33],[new Ji(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.74])}return i.push([So(.44,.03,.24),"#22242a",0,.6,-.5],[So(.4,.2,.2),"#6b5a48",0,.46,-.56],[Jl(.011,.5).rotateZ(Math.PI/2),"#8f1f2a",0,.78,-.44]),I0(i)},R0={houseA:[9,11,3,2.7],houseB:[10.5,13,3.1,2.8],houseC:[8,9.5,2.9,2.5],gasthaus:[13,19,3.5,3.2]},jl=class{constructor(t,e,n){let s=this.R=Es(41),r=Object.fromEntries(Xf.map(d=>[d.name,d]));this.w=t,this.mute=0,this.t=0,Xf.forEach(P0),this.bub=[0,1].map(()=>{let d=document.createElement("div");return d.className="sag",document.body.appendChild(d),{e:d,t:0,p:null}});let a=d=>t.roads.find(p=>p.id===d),o=(d,p,x)=>{let g=1e9,m;for(let y of t.roads)y!==x&&y.id!=="kart"&&y.id!=="cross"&&y.s.forEach((w,M)=>{let A=Math.hypot(w.x-d,w.z-p)-y.w/2;A<g&&(g=A,m=[y.id,M/y.s.length])});return[g,m]},c=([d,p])=>d==="gasse"||d==="dorf"||d==="ring"||d==="tal"&&(p<.125||p>.885),l=this.spots=[],h=(d,p,x)=>({x:d.x+p*Math.cos(d.yaw)+x*Math.sin(d.yaw),z:d.z-p*Math.sin(d.yaw)+x*Math.cos(d.yaw)}),u=[[],[]];for(let d of t.houses){if(!R0[d.n])continue;let[p,x,g,m]=R0[d.n],y=o(d.x,d.z);if(y[0]>30)continue;let w=c(y[1])?"ort":"land";for(let M of[1,-1]){l.push({zone:w,at:"balkon",...h(d,M*p*.24,-(x/2+.88)),y:d.y+g+.19,yaw:d.yaw,rail:1.02});let A=d.y+g*.55-.625,R={zone:w,at:"fenster",...h(d,M*p*.3,-(x/2+.1)),y:A-.95,yaw:d.yaw,rail:1.07,w:[0,u[0].length]};l.push(R),u[0].push({...h(d,M*p*.3,-x/2),y:d.y+g*.55,yaw:d.yaw});let _=Math.max(2,x/3.2|0);for(let b=0;b<_;b++){let F=(b-(_-1)/2)*x/_,C=d.yaw-M*Math.PI/2,I=g+m*.5;l.push({zone:w,at:"fenster",...h(d,M*(p/2+.16),-F),y:d.y+I-1.475,yaw:C,rail:1.07,w:[1,u[1].length]}),u[1].push({...h(d,M*(p/2+.06),-F),y:d.y+I,yaw:C})}}}this.win=u.map((d,p)=>{let x=new Ln(J1(p?1.05:1.25),qf,d.length),g=new Te;d.forEach((y,w)=>{g.position.set(y.x,y.y,y.z),g.rotation.y=y.yaw,g.updateMatrix(),y.m=g.matrix.clone(),x.setMatrixAt(w,y.m)}),x.computeBoundingSphere();let m=new kt().makeScale(0,0,0);return d.forEach((y,w)=>x.setMatrixAt(w,m)),x.castShadow=x.receiveShadow=!0,e.add(x),{im:x,l:d,z:m}}),this.ways=[];for(let[d,p,x,g]of[["gasse",.05,.95,.95],["tal",0,.115,.95],["tal",.895,.995,.95],["tal",.2,.5,.8],["tal",.55,.85,.8],["pass",.04,.34,.75],["pass",.85,.97,.75],["seeweg",.1,.9,.8],["dorf",.05,.95,.95],["ring",.85,.99,.85],["ring",.01,.33,.85]]){let m=a(d),y=m.s.length;for(let w of[1,-1]){let M=[],A=()=>{M.length*m.step>14&&this.ways.push({p:M,step:m.step,zone:c([d,p])?"ort":"land"}),M=[]};for(let R=p*y|0;R<x*y;R++){let _=m.s[Math.min(R,y-1)],b=m.w/2+g,F=_.x-_.dz*b*w,C=_.z+_.dx*b*w,I=o(F,C,m)[0]>.5&&t.boxes.every(D=>Math.hypot(D.x-F,D.z-C)>Math.min(D.r,Math.max(D.hw,D.hd)+.4)+.2);t.near(F,C,D=>{Math.hypot(D.x-F,D.z-C)<D.r+.42&&(I=!1)}),I?M.push({x:F,z:C}):A()}A()}}let f=j1();this.all=[["hut","ort"],["dutt","ort",1],["tuch","ort"],["kappe","ort"],["leiberl","ort"],["hut","land"],["tuch","land"],["kappe","land"]].map(([d,p,x])=>new Yf(r[d],p,e,s,x&&f)),this.all.forEach((d,p)=>d.wait=p%4*.5),t.movers=this.all.map(d=>d.c),this.far=[70,95,125][n],this.bang=0}openWin(t,e){if(!t?.w)return;let n=this.win[t.w[0]];n.im.setMatrixAt(t.w[1],e?n.l[t.w[1]].m:n.z),n.im.instanceMatrix.needsUpdate=!0}seen(t,e,n,s){return Math.hypot(t-s.position.x,n-s.position.z)>this.far?!1:(yi.set(t,e+1,n).project(s),yi.z<1&&Math.abs(yi.x)<1.15&&Math.abs(yi.y)<1.3)}place(t,e,n,s,r){let a=!r&&t.d.name!=="leiberl"&&Math.random()<(t.zone==="ort"?.5:.7),o=(u,f)=>this.all.every(d=>d===t||d.state==="weg"||Math.hypot(d.x-u,d.z-f)>14),c=u=>u>230?1e8:Math.abs(u-38)+Math.random()*(t.zone==="ort"?90:160),l=1e9,h=null;if(a){for(let u of this.ways)if(u.zone===t.zone)for(let f=0;f<4;f++){let d=Math.random()*(u.p.length-1)|0,p=u.p[d],x=Math.hypot(p.x-e.x,p.z-e.z);if(!o(p.x,p.z)||x<14||!s&&x<75&&this.seen(p.x,e.y,p.z,n))continue;let g=c(x);g<l&&(l=g,h={w:u,i:d})}}else for(let u of this.spots){if(u.zone!==t.zone||u===t.last||!o(u.x,u.z))continue;let f=c(Math.hypot(u.x-e.x,u.z-e.z))+(u.at==="balkon"?-8:0);f<l&&(l=f,h={s:u})}if(!h)return a?this.place(t,e,n,s,!0):!1;if(Object.assign(t,{g:0,up:0,mad:!1,wave:0,wt:0,hi:0,wk:0,st:0,stay:16+Math.random()*26}),t.ph=Math.random()*9,h.s){let u=h.s;Object.assign(t,{spot:u,way:null,at:u.at,hold:"rail",rail:u.rail,x:u.x,y:u.y,z:u.z,yaw:u.yaw,yaw0:u.yaw,state:"kommt",in:1}),t.c.h=-99,this.openWin(u,!0)}else{let u=h.w.p[h.i];Object.assign(t,{spot:null,way:h.w,u:h.i,dir:Math.random()<.5?1:-1,at:"weg",hold:t.roll?"roll":t.d.name==="hut"?"stick":"",x:u.x,z:u.z,y:this.w.ground(u.x,u.z,!0).h,state:"da",in:0,pause:0,stay:45+Math.random()*40}),t.yaw=this.heading(t),t.c.h=t.y+1.8}return t.last=t.spot,!0}heading(t){let e=t.way.p,n=mt(Math.floor(t.u),0,e.length-2),s=e[n],r=e[n+1];return Math.atan2(-(r.x-s.x)*t.dir,-(r.z-s.z)*t.dir)}live(t,e,n,s){if(t.state==="weg"){(t.wait-=e)<0&&!this.place(t,n,s,this.t<3)&&(t.wait=1.5);return}if(Math.hypot(t.x-n.x,t.z-n.z)>260){t.spot&&this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.c.h=-99,t.wait=Math.random()*2;return}t.stay-=e,t.stay<0&&t.state==="da"&&t.zone==="ort"&&this.all.filter(o=>o.zone==="ort"&&o.state==="da").length<4&&(t.stay=4+Math.random()*6);let a=t.mad||t.g>.25||this.bub.some(o=>o.p===t&&o.t>0);if(t.spot){if(t.state==="kommt")t.in=Math.max(0,t.in-e/1.3),t.in||(t.state="da");else if(t.state==="da")t.stay<0&&!a&&(t.state="geht");else if(t.in+=e/1.5,t.in>=1){this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.wait=1+Math.random()*4;return}let o=t.spot,c=ie(0,1,t.in)*(o.at==="balkon"?1.25:.85);t.x=o.x+Math.sin(o.yaw)*c,t.z=o.z+Math.cos(o.yaw)*c}else{let o=Math.hypot(t.x-n.x,t.z-n.z);if(t.stay<0&&!a&&o>25&&!this.seen(t.x,t.y,t.z,s)){t.state="weg",t.y=-99,t.c.h=-99,t.wait=1+Math.random()*3;return}let c=a||t.wt>0||(t.pause-=e)>0;!c&&Math.random()<e*.05&&(t.pause=2+Math.random()*4),t.wk+=((c?0:1)-t.wk)*Math.min(1,e*5);let l=(t.hold==="roll"?.42:t.hold==="stick"?.55:.68)*t.wk;t.u+=t.dir*l*e/t.way.step;let h=t.way.p.length-1;(t.u<=.02||t.u>=h-.02)&&(t.u=mt(t.u,.03,h-.03),t.dir*=-1),t.st=(t.st+l*e*.6/(t.hold==="roll"?.26:.36))%1;let u=Math.floor(t.u),f=t.u-u,d=t.way.p[u],p=t.way.p[u+1];t.x=Gt(d.x,p.x,f),t.z=Gt(d.z,p.z,f),t.y=this.w.ground(t.x,t.z,!0).h;let x=(t.mad||t.wt>0)&&o<50?Math.atan2(-(n.x-t.x),-(n.z-t.z)):this.heading(t),g=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));t.yaw+=mt(g,-e*3.2,e*3.2),t.c.x=t.x,t.c.z=t.z,t.c.h=t.y+1.8}t.root.position.set(t.x,t.y,t.z),t.root.rotation.y=t.yaw}say(t,e,n){let s=Z1[e],r;do r=s[Math.random()*s.length|0];while(r===this.last);this.last=r;let a=this.bub.find(o=>o.t<=0)||this.bub.find(o=>o.p!==t)||this.bub[0];a.t=3.2+r.length*.05,a.p=t,a.e.textContent=r,a.e.className="sag on"+(e==="hallo"||e==="ruhig"?" nett":""),t.cool=a.t+1.5,this.mute=.9,n.rede(r,t.d.name==="dutt"||t.d.name==="tuch",e!=="hallo"&&e!=="ruhig",t.dd,t.me.id)}update(t,e,n,s,r,a){this.t+=t,this.mute-=t,this.bang*=Math.exp(-t*1.6);let o=e.speed*3.6;for(let c of this.all){if(this.live(c,t,e,r),c.state==="weg"){c.root.visible=!1,c.dd=999;continue}let l=Math.hypot(c.x-r.position.x,c.z-r.position.z);c.root.visible=l<this.far;let h=c.dd=Math.hypot(c.x-e.x,c.z-e.z,(c.y-e.y)*.6);if(c.cool-=t,h>60&&l>this.far){c.g=Math.max(0,c.g-t*.12),c.up=0;continue}let u=n?s*mt(11/(h+4),0,1):0,f=n&&h<24+e.speed*.9?mt((o-48)/22,0,1.6):0,d=n&&h<34?this.bang:0,p=n&&h<22&&e.wh&&e.P-e.Ps>.35?.5:0,x=e.crash&&h<30?1:0,g=Math.max(0,u-.34)*3.2+f*3.4+d*1.5+p,m=c.g;c.g=mt(c.g+g*t-(g<.02?t*.11:0),0,1),g>.02&&(c.why=x?"sturz":d*1.5>Math.max(f*3.4,.5)?"knall":f*3.4>Math.max(0,u-.34)*3.2&&f*3.4>p?"schnell":p>Math.max(0,u-.34)*3.2?"wheelie":"laut"),x&&!c.cr&&c.cool<1&&(c.cr=1,this.mute<0&&this.say(c,"sturz",a),c.g=Math.max(c.g,.4)),e.crash||(c.cr=0);let y=c.g>.5&&h<55;c.mad=y||c.mad&&c.g>.28&&h<60,c.up+=((c.mad?1:0)-c.up)*Math.min(1,t*(c.mad?7:2.5)),c.mad&&h<46&&c.cool<0&&this.mute<0&&g>.02&&this.say(c,c.why||"laut",a),m>.15&&c.g<=.15&&h<20&&c.cool<0&&this.mute<0&&n&&this.say(c,"ruhig",a),n&&!e.crash&&c.g<.1&&h<13&&!c.hi&&c.cool<0&&o>2&&(c.hi=1,c.wt=2.6,this.mute<0&&this.say(c,"hallo",a)),h>30&&(c.hi=0),c.wt=Math.max(0,(c.wt||0)-t),c.wave+=((c.wt>0&&!c.mad?1:0)-c.wave)*Math.min(1,t*6),c.root.visible&&c.pose(t,this.t,e,h)}for(let c of this.bub){if(c.t-=t,c.t<=0||!n||!c.p){c.e.classList.remove("on");continue}let l=c.p.head.clone().project(r),h=l.z<1&&c.p.dd<65,u=mt((l.x*.5+.5)*innerWidth,110,innerWidth-110),f=mt((-l.y*.5+.5)*innerHeight,90,innerHeight-60);c.e.style.visibility=h?"visible":"hidden",c.e.style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-100%)`}}};var Q1=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],tb=[-1,-1,-1,-1,2,4,6,8];function eb(i){let t=atob(i.d),e=i.n+i.pre,n=new Float32Array(i.n),s=0,r=0;for(let a=0;a<e;a++){let o=t.charCodeAt(a>>1),c=a&1?o>>4:o&15,l=Q1[r],h=l>>3;c&4&&(h+=l),c&2&&(h+=l>>1),c&1&&(h+=l>>2),s=mt(c&8?s-h:s+h,-32768,32767),r=mt(r+tb[c&7],0,88),a>=i.pre&&(n[a-i.pre]=s/32768)}return n}var L0={},_r=i=>L0[i]||=fetch(`sounds/${{foehn:"foehn-v4",fx:"fx-v8",krampus:"krampus-v7"}[i]||i}.json`).then(t=>{if(!t.ok)throw new Error(i);return t.json()}).then(t=>{let e=t.loops||Object.entries(t.fx).map(([n,s])=>({k:n,...s}));return{rate:t.rate,list:e.map(n=>({...n,d:null,data:eb(n)}))}}).catch(t=>{throw delete L0[i],t}),N0=i=>i==="krampus"||i==="hornisse",Kf={hornisse:{vol:.95,pop:0,max:12400},gelse50:{vol:.62,pop:0,max:7300},gelse70:{vol:.8,pop:0,max:11400},gelse100:{vol:.95,pop:0,max:11800},gams:{vol:.62,pop:.25,max:11e3},krampus:{vol:1,pop:0,max:9500},lawine:{vol:1,pop:1,max:11e3},foehn:{vol:1.95,pop:0,max:10400}},D0=.72,F0={hornisse:.8,gelse50:.25,gelse70:.6,gelse100:.85,gams:.5,krampus:.85,lawine:.9,foehn:1.35},Ql=class{constructor(){this.on=!0,this.lp=0,this.rev=1,this.eng=[],this.fx={},this.next={bird:2,cow:3,church:20,pop:0},this.alive=0,this.hit=0}start(t){if(this.ac){this.ac.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;let n=this.ac=t||new e;t||n.resume?.().catch(()=>{});let s=(d,p)=>{let x=n.createGain();return x.gain.value=d,p&&x.connect(p),x};this.G=s;let r=n.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=10,r.attack.value=.004,r.release.value=.16;let a=n.createWaveShaper(),o=new Float32Array(2049);for(let d=0;d<2049;d++){let p=(d/1024-1)*2,x=Math.abs(p);o[d]=Math.sign(p)*(x<.6?x:.6+.36*Math.tanh((x-.6)/.36))}a.curve=o;let c=s(.5);r.connect(c).connect(a).connect(n.destination);try{window.speechSynthesis?.getVoices()}catch{}this.master=s(this.on?D0:0,r),this.bb=s(this.on?1:0,c),this.duck=0;let l=n.sampleRate,h=n.createBuffer(2,l*2.2|0,l);for(let d=0;d<2;d++){let p=h.getChannelData(d),x=0;for(let[g,m]of[[.011,.5],[.019,.42],[.031,.34],[.047,.28],[.068,.2],[.39,.15],[.62,.11],[.97,.07]]){let y=g*(d?1.07:1)*l|0,w=(g>.2?.05:.004)*l|0;for(let M=0;M<w;M++)p[y+M]+=(Math.random()*2-1)*m*Math.exp(-M/w*3)*(g>.2?.5:1)}for(let g=0;g<p.length;g++){let m=g/l,y=(Math.random()*2-1)*(.1*Math.exp(-m/.16)+.022*Math.exp(-m/.75));x+=(p[g]+y-x)*(.42-.3*Math.min(1,m)),p[g]=x}}this.conv=n.createConvolver(),this.conv.buffer=h,this.wet=s(.8,this.master),this.conv.connect(this.wet),this.send=s(.16,this.conv),this.bus=s(1,this.master),this.eb=s(0),this.tone=n.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.Q.value=.4,this.eb.connect(this.tone);let u=(d,p,x)=>{let g=n.createBiquadFilter();return g.type=d,g.frequency.value=p,g.Q.value=x,g.gain.value=0,g};this.tq={bas:u("lowshelf",170,.7),mid:u("peaking",460,1.1),pk:u("peaking",2700,.9),hi:u("highshelf",3600,.7),lp:u("lowpass",2e4,.5)};let f=this.tone;for(let d of["bas","mid","pk","hi","lp"])f.connect(this.tq[d]),f=this.tq[d];f.connect(this.master),f.connect(this.send),this.tn&&this.setTone(this.tn),this.bus.connect(this.send),this.ready=_r("fx").then(d=>{for(let p of d.list){let x=n.createBuffer(1,p.data.length,d.rate);x.copyToChannel(p.data,0),this.fx[p.k]=x}this.loops={};for(let p of["skid","gravel","dirt","scrape","wind","roll","air"])this.loops[p]=this.loop(p);this.cars=[0,1].map(()=>{let p=n.createStereoPanner(),x=this.loop("car",p);return p.connect(this.bus),{...x,p}})}).catch(()=>{}),this.id&&this.setBike(this.spec,this.id)}loop(t,e){let n=this.ac,s=n.createBufferSource(),r=this.G(0,e||this.bus);return s.buffer=this.fx[t],s.loop=!0,s.connect(r),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0,a=0){if(!this.ac||!this.fx[t])return;let o=this.ac,c=o.createBufferSource(),l=this.G(e),h=o.createStereoPanner();if(c.buffer=this.fx[t],c.playbackRate.value=n,h.pan.value=mt(s,-1,1),c.connect(l).connect(h),h.connect(this.bus),a){let u=this.G(a,this.conv);h.connect(u)}c.start(o.currentTime+r)}setBike(t,e){return this.spec=t,this.id=e,this.ac?this.bikeReady=_r(e).then(n=>{if(this.id!==e)return;let s=this.ac,r=s.currentTime+.03,a=this.eng;for(let o of a)o.g.gain.setTargetAtTime(0,s.currentTime,.01),o.s.stop(r+.1);this.eng=n.list.map(o=>{let c=s.createBuffer(1,o.data.length,n.rate);c.copyToChannel(o.data,0);let l=s.createBufferSource(),h=this.G(0,this.eb);return l.buffer=c,l.loop=!0,l.playbackRate.value=2e3/o.rpm,l.connect(h),l.start(r),{s:l,g:h,rpm:o.rpm,load:o.load}}),this.rpms=[...new Set(this.eng.map(o=>o.rpm))]}).catch(()=>{}):(_r(e).catch(()=>{}),Promise.resolve())}setTone(t){if(this.tn=t,!this.ac)return;let e=this.ac.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.03),s=this.tq;n(s.bas.gain,t.bas),n(s.mid.frequency,t.mid[0]),n(s.mid.gain,t.mid[1]),n(s.pk.frequency,t.pk[0]),n(s.pk.gain,t.pk[1]),n(s.hi.gain,t.hi),n(s.lp.frequency,t.lp)}ignite(){this.alive||(this.alive=1,this.play("starter",.5,1),this.on0=this.ac.currentTime+.62,this.delay=.62)}update(t,e,n=1/60,s={}){if(!this.ac)return;let r=this.ac,a=r.currentTime,o=(A,R,_=.03)=>A.setTargetAtTime(R,a,_),c=t.speed,l=Kf[this.id]||Kf.lawine,h=this.tn||{vol:1,pop:1},u={max:l.max,vol:l.vol*h.vol,pop:l.pop*h.pop};if(this.delay=Math.max(0,(this.on0||0)-a),this.blip=this.on0?Math.max(0,this.on0+.28-a):0,this.eng.length){let A=t.crash?0:t.thr,R=t.shift>0?0:1,_=t.rpm;this.blip>0&&this.delay<=0&&(_=Math.max(_,.16+.22*Math.sin(Math.min(1,(.28-Math.max(0,this.blip-0))/.28)*Math.PI)));let b=N0(this.id)&&A<.05&&c<1.5&&this.delay<=0?1:0;this.idl=(this.idl||0)+(b-(this.idl||0))*Math.min(1,n*6),b&&(this.hunt=(this.hunt||0)+(Math.random()-.5)*n*1.1,this.hunt*=1-n*5,(this.bl=(this.bl??2)-n)<0&&(this.bl=1.1+Math.random()*2.2,this.kick=.05+Math.random()*.07),this.kick=(this.kick||0)*Math.exp(-n*7),_+=.035+this.hunt+this.kick);let F=t.spec.limit||u.max,C=mt(_*F*(1+(A<.05&&c<.5?.025*Math.sin(a*2.3)+.015*Math.sin(a*5.1):0)),1050,F*(t.man&&!t.air?1.36:1.03));this.lp+=(A*R-this.lp)*Math.min(1,n*22);let I=this.rpms,D=0;for(;D<I.length-2&&C>I[D+1];)D++;let Z=mt((C-I[D])/(I[D+1]-I[D]),0,1),L=Math.cos(Z*Math.PI/2),j=Math.sin(Z*Math.PI/2),nt=mt(Math.max(this.lp*1.15,(this.idl||0)*(.3+(this.kick||0)*3.5)),0,1),Q=Math.cos(nt*Math.PI/2),pt=Math.sin(nt*Math.PI/2);for(let ut of this.eng){let St=ut.rpm===I[D]?L:ut.rpm===I[D+1]?j:0;o(ut.s.playbackRate,C/ut.rpm,.022),o(ut.g.gain,St*(ut.load?pt:Q*.52),.022)}let B=C/F,$=(.34+.66*B**.9+(this.idl||0)*.2)*u.vol;if(t.spec.hard&&t.cut?$*=.018:!t.spec.hard&&t.rpm>.985&&A>.5&&!t.crash&&(this.lim=(this.lim||0)+n,!N0(this.id)&&!this.id.startsWith("gelse")&&this.lim%.085<.038&&($*=.12),Math.random()<n*5*u.pop&&this.pop(.5)),this.spec?.pb){let ut=t.band||0;$*=Gt(1,.6+.62*ut+.22*(t.hitT||0),mt(A*1.5,0,1)),e&&A>.5&&ut<.25&&c>1&&!(this.miss>0)&&Math.random()<n*11&&(this.miss=.012+Math.random()*.022)}this.miss>0&&(this.miss-=n,$*=.06),this.duck>0&&($*=1-.6*Math.min(1,this.duck/.05),this.duck-=n),e||($=this.alive?.16*u.vol:0),(this.delay>0||t.crash>.55)&&($=0),o(this.eb.gain,$*.95,t.crash?.12:.018),o(this.tone.frequency,s.helmet?2300:Gt(5200,this.spec?.pb?Gt(2600,15500,(t.band||0)**1.4):12500,nt),.05),o(this.tone.Q,this.spec?.pb?.4+5*nt*mt((t.band||0)*(1-(t.band||0))*4,0,1)+(t.hitT||0)*3:.4,.04),this.was>.6&&A<.25&&B>.42&&(this.over=.9+B*.5),this.was=Math.max(A,(this.was||0)-n*5),t.spec.pops&&(this.over=0),this.over>0&&e&&(this.over-=n,A>.3?this.over=0:Math.random()<n*8*u.pop*B&&this.pop(.35+Math.random()*.55))}let f=this.loops;if(!f)return;let d=e&&!t.air&&!t.crash,p=t.surf==="asphalt",x=t.slideV||0,g=d&&t.spin<c*1.4&&c>4,m=d&&p?Math.max(mt((x-1.6)/7,0,1),g?.35:0,(t.ov||0)*.75):0,y=mt(c/20,0,1),w=d?mt(x/8,0,1):0;o(f.skid.g.gain,m*.62,m?.04:.07),o(f.skid.s.playbackRate,.8+mt(x,0,12)*.02+c*.003,.08),o(f.roll.g.gain,d&&p?y**1.3*(this.spec?.knob?.62:.34):0,.06),o(f.roll.s.playbackRate,.55+c*.022,.1),o(f.gravel.g.gain,d&&t.surf==="gravel"?y*.62+w*.5:0,.05),o(f.gravel.s.playbackRate,.72+c*.014,.1),o(f.dirt.g.gain,d&&(t.surf==="grass"||t.surf==="dirt")?y*.75+w*.4:0,.05),o(f.dirt.s.playbackRate,.6+c*.025,.1),o(f.scrape.g.gain,e&&t.scr>.05||t.crash&&c>1.5&&t.crash>.4?(.35+mt(c/22,0,1)*.45)*(t.crash?.5:1):0,.03),o(f.scrape.s.playbackRate,.72+c*.016,.06);let M=mt(c/42,0,1.1);if(o(f.wind.g.gain,e?M**1.7*(s.helmet?1.5:.8):0,.12),o(f.wind.s.playbackRate,.7+M*.75,.15),o(f.air.g.gain,.3*(1-.6*y),.4),s.cam){let A=(b,F)=>{let C=b-s.cam.x,I=F-s.cam.z,D=Math.hypot(C,I),Z=(C*Math.cos(s.yaw)-I*Math.sin(s.yaw))/Math.max(D,.1);return[D,Z]},R=(s.cars||[]).map(b=>[b,...A(b.box.x,b.box.z)]).sort((b,F)=>b[1]-F[1]);this.cars.forEach((b,F)=>{let C=R[F];if(!C)return;let[I,D,Z]=C,L=((I.box.vx-t.vx)*(s.cam.x-I.box.x)+(I.box.vz-t.vz)*(s.cam.z-I.box.z))/Math.max(D,1);o(b.g.gain,mt(5/(D+2),0,1)**1.35*.62*(D<90?1:0),.08),o(b.s.playbackRate,(.62+I.sp*.03)*340/(340-mt(L,-60,60)),.08),o(b.p.pan,Z*.85,.08)});let _=this.next;for(let b in _)_[b]-=n;if(_.bird<0&&(_.bird=2.5+Math.random()*7,this.play("bird"+(Math.random()*4|0),.1+Math.random()*.13,.9+Math.random()*.25,Math.random()*1.8-.9,0,.25)),_.cow<0&&s.cows){_.cow=.9+Math.random()*2.2;let b=null,F=75;for(let C of s.cows){let I=A(C.x,C.z);I[0]<F&&Math.random()<.5&&(F=I[0],b=[C,...I])}b&&this.play("bell",mt(7/(b[1]+5),0,.8)*.55,.72+Math.abs(b[0].x*7+b[0].z)%10*.055,b[2]*.8,0,.12)}if(_.church<0){_.church=70;let[b,F]=A(-34,118);if(b<380)for(let C=0;C<4;C++)this.play("church",mt(60/(b+40),.12,.9)*.5,1,F*.6,C*1.9,.3)}if((this.rt=(this.rt||0)-n)<0&&s.boxes){this.rt=.3;let b=0;for(let F of s.boxes)Math.abs(F.x-t.x)<28&&Math.abs(F.z-t.z)<28&&b++;o(this.send.gain,t.tun?.95:.13+Math.min(b,5)*.06,t.tun?.12:.4)}}this.hit=Math.max(0,this.hit-n)}bang(t,e,n=0){let s=this.ac,r=this.fx[["crk","pow","boom"][t]+(Math.random()*4|0)];if(!s||!r||this.delay>0)return;let a=s.createBufferSource(),o=this.G(e*[.75,1.15,1.5][t],this.bb),c=this.G([.25,.5,.7][t],this.conv);a.buffer=r,a.playbackRate.value=(.86+Math.random()*.3)*(this.tn?.deep||1),a.connect(o),o.connect(c),a.start(s.currentTime+n),this.duck=Math.max(this.duck,[.02,.05,.09][t])}crack(t,e=0){let n=this.ac,s=this.fx["two"+(Math.random()*8|0)];if(!n||!s||this.delay>0)return;let r=n.createBufferSource(),a=this.G(t*1.45,this.bb),o=this.G(.45,this.conv);r.buffer=s,r.playbackRate.value=(.84+Math.random()*.24)*(this.tn?.deep||1),r.connect(a),a.connect(o),r.start(n.currentTime+e),this.duck=Math.max(this.duck,.075)}pop(t){this.play("pop"+(Math.random()*3|0),t,.85+Math.random()*.35,0,0,.35)}shift(){this.play("shift",this.id==="foehn"?.6:.34,.95+Math.random()*.12),this.lp>.6&&Math.random()<.55*(Kf[this.id]?.pop||0)*(this.tn?.pop??1)&&this.pop(.4)}rede(t,e,n,s,r){let a=window.speechSynthesis;if(!(!this.on||!a||!window.SpeechSynthesisUtterance||s>30))try{let o=a.getVoices().filter(f=>/^de/i.test(f.lang));if(!o.length)return;let c=o.filter(f=>/AT/i.test(f.lang)),l=c.length?c:o,h=new SpeechSynthesisUtterance(t),u=l.filter(f=>/female|frau|katja|hedda|ingrid|anna|petra|google deutsch|amala|seraphina/i.test(f.name)===e);h.voice=(u.length?u:l)[r%(u.length||l.length)],h.lang=h.voice.lang,h.pitch=(e?1.05:.55)+(n?.18:0),h.rate=n?1.18:.92,h.volume=mt(1.25-s/32,.25,1),a.speaking&&a.cancel(),a.speak(h)}catch{}}thump(t){this.hit>.09||(this.hit=.12,this.play("land",mt(t,.06,1)*.95,Gt(1.25,.85,mt(t,0,1))*(.94+Math.random()*.12),0,0,.06))}crash(){this.over=0,this.play("crash",.95,.94+Math.random()*.12,0,0,.3)}bell(){this.play("bell",.75,1.12,0,0,.3)}bank(t){if(!this.ac)return;let e=this.ac;[0,4,7,12].slice(0,t>5e3?4:t>1500?3:2).forEach((n,s)=>{let r=e.currentTime+s*.07,a=e.createOscillator(),o=this.G(0,this.master);a.type="sine",a.frequency.value=523*2**(n/12),o.gain.setValueAtTime(.07,r),o.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(o),a.start(r),a.stop(r+.32)})}toggle(){if(this.on=!this.on,!this.on)try{window.speechSynthesis?.cancel()}catch{}return this.master&&this.bb.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.02),this.master&&this.master.gain.setTargetAtTime(this.on?D0:0,this.ac.currentTime,.02),this.on}};var th=class{constructor(){this.q=[],this.reset()}reset(){this.q.length=0,this.was=0,this.over=0,this.lim=0,this.cool=0,this.n=0}at(t,e,n){this.q.push({t,k:e,v:n})}shift(t,e,n){if(t&&e>.35)this.at(.015,2,1),Math.random()<.6&&this.at(.07+Math.random()*.03,1,.7),Math.random()<.4&&this.at(.12+Math.random()*.04,0,.6);else if(!t&&n>.3){this.at(.03,1,.85);for(let s=0,r=1+Math.random()*3|0;s<r;s++)this.at(.09+s*.055+Math.random()*.03,0,.5+Math.random()*.4)}}step(t,e,n,s){if(s?(this.lim-=t,this.n++,this.lim<=0&&(this.lim=.078,this.beat=!this.beat,this.at(0,this.beat?2:1,.75+Math.random()*.25),Math.random()<.5&&this.at(.03+Math.random()*.02,0,.6))):this.lim=0,e>this.was?this.was=e:this.was=Math.max(e,this.was-t*4),this.was>.55&&e<.2&&n>.34&&this.over<=0&&this.cool<=0&&(this.over=.7+n*1.5,this.cool=.35,this.at(.05,2,.7+n*.3),n>.55&&this.at(.13+Math.random()*.04,2,.8),this.gap=.2),this.cool-=t,this.over>0){if(this.over-=t,e>.3)this.over=0;else if((this.gap-=t)<=0){let a=Math.random()<.22+.22*n,o=a?1:2+Math.random()*4|0;for(let c=0;c<o;c++)this.at(c*(.034+Math.random()*.022),a?2:Math.random()<.3?1:0,a?.85:.45+Math.random()*.5);this.gap=o*.045+.05+Math.random()*.16*(1.5-n)}}else e<.1&&n>.5&&Math.random()<t*3&&this.at(0,0,.5);let r=[];for(let a=this.q.length;a--;)(this.q[a].t-=t)<=0&&r.push(this.q.splice(a,1)[0]);return r}},eh=class{constructor(){this.reset()}reset(){this.was=0,this.over=0,this.q=[],this.lim=0}step(t,e,n,s){let r=[];if(s){if(this.over=0,this.q.length=0,(this.lim-=t)<=0){let a=Math.random()<.8,o=.03+Math.random()*.045;r.push({cut:o,v:0,when:0}),a&&r.push({v:.85+Math.random()*.45,when:o*.8}),this.lim=o+.045+Math.random()*(Math.random()<.25?.15:.05)}return this.was=e,r}if(this.lim=0,this.was=Math.max(e,this.was-t*4),this.was>.5&&e<.2&&n>.34&&!this.over){this.over=1;let a=.07,o=1.25,c=2+Math.round(n*2.4);for(let l=0;l<c;l++){let h=l?1+Math.random()*3|0:1;for(let u=0;u<h;u++)this.q.push({t:a,v:o*(u?.78+Math.random()*.2:1)}),a+=.085+Math.random()*.045+l*.006;a+=.1+Math.random()*.14+l*.02,o*=.86}}e>.25&&(this.over=0,this.q.length=0);for(let a of this.q)a.t-=t,a.t<0&&r.push({v:a.v*(.55+.45*Math.min(1,n*1.3)),when:Math.max(0,a.t+t)});return this.q=this.q.filter(a=>a.t>=0),!this.q.length&&e<.05&&this.was<.1&&(this.over=0),r}},O0=`uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`,nb="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",ib=O0+`void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`,sb=O0+"void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}",U0=i=>new bn({vertexShader:nb,fragmentShader:i,uniforms:{t:{value:0},seed:{value:0},a:{value:0}},transparent:!0,depthWrite:!1,side:Pe,blending:Wc,blendSrc:Xc,blendDst:ro}),nh=class{constructor(t){let e=new fn(1,1).translate(.5,0,0),n=new fn(1,1);this.i=0,this.P=new O,this.D=new O,this.X=new O(1,0,0),this.f=[0,1,2,3].map(()=>{let s=U0(ib),r=U0(sb),a=new Ve,o=new Qt(n,r);for(let c of[0,Math.PI/3,-Math.PI/3]){let l=new Qt(e,s);l.rotation.x=c,l.frustumCulled=!1,l.renderOrder=5,a.add(l)}return o.frustumCulled=!1,o.renderOrder=6,a.visible=o.visible=!1,t.add(a,o),{o:a,s:o,j:s,k:r,l:0,L:1,z:1}})}fire(t,e){let n=this.f[this.i=(this.i+1)%4];n.L=n.l=[.055,.085,.13][t]*(.85+Math.random()*.4),n.z=[.26,.48,.85][t]*(.7+e*.4)*(.85+Math.random()*.3),n.j.uniforms.seed.value=n.k.uniforms.seed.value=Math.random()*90,n.fresh=!0}tip(t){t.updateWorldMatrix(!0,!1);let[e,n,s,r]=t.userData.exhaustTip||[.182,.822,.735,.37];return this.P.set(e,n,s).applyMatrix4(t.matrixWorld),this.D.set(0,r,1).transformDirection(t.matrixWorld),this}step(t,e,n){if(!this.f.some(s=>s.l>0)){for(let s of this.f)s.o.visible=s.s.visible=!1;return}this.tip(e);for(let s of this.f){s.fresh||(s.l-=t),s.fresh=!1;let r=s.l>0;if(s.o.visible=s.s.visible=r,!r)continue;let a=1-s.l/s.L,o=s.z*(.55+.6*Math.sqrt(a)),c=1-mt((a-.45)/.55,0,1)**1.5;s.o.position.copy(this.P),s.o.quaternion.setFromUnitVectors(this.X,this.D),s.o.scale.set(o,s.z*.46,s.z*.46),s.s.position.copy(this.P).addScaledVector(this.D,o*.34),s.s.quaternion.copy(n.quaternion),s.s.scale.setScalar(s.z*(.62+.25*a));for(let l of[s.j,s.k])l.uniforms.t.value=a*s.L,l.uniforms.a.value=c}}};function z0(i){switch(i){case"puch":return[.144,.152,.805,.053];case"puchti":return[.144,.201,.854,.235];case"voca":return[.194,.492,.832,.38];case"rr555":return[.119,.782,.751,.525];case"radical":case"rr50":return[.119,.798,.775,.64];case"rr125":case"rr125fmf":return[.08,.872,.922,.51];case"gelse":return[.15,.341,.925,.2];case"krampus":case"hornisse":return[.15,.825,.696,.22];case"gams":case"lawine":return[.172,.796,.678,.325];case"foehn":return[.182,.822,.735,.37];default:return[.075,.917,.984,.505]}}var ih=class{reset(t){this.bike=t.spec.id,this.pulses=t.cutCount,this.loaded=!1,this.queue=[],this.peak=0}step(t,e,n){if((!n||this.bike!==e.spec.id||this.pulses>e.cutCount)&&this.reset(e),!n)return[];let s=[];if(e.spec.hard&&e.cutCount!==this.pulses&&(this.pulses=e.cutCount,s.push({k:e.cutCount%3===0?2:1,v:.76})),!e.spec.pops)return this.queue=[],this.loaded=!1,s;e.thr>.56&&e.rpm>.47&&!e.shift&&(this.loaded=!0,this.peak=e.rpm,this.queue=[]),this.loaded&&e.thr<.18&&(this.loaded=!1,this.queue=this.peak>.74?[.025,.115,.26,.44]:[.036,.16]),(e.thr>.32||e.rpm<.22)&&(this.queue=[]);for(let r=0;r<this.queue.length;r++)this.queue[r]-=t;for(;this.queue.length&&this.queue[0]<=0;){let r=this.queue.length;this.queue.shift(),s.push({k:r>=4?2:r>=2?1:0,v:.38+.11*r})}return s}};var dt=i=>document.getElementById(i),Oe=i=>Math.round(i).toLocaleString("de-AT"),B0=matchMedia("(pointer:coarse)").matches;var rb=["Niedrig","Mittel","Hoch"],Ns=(()=>{try{let i=localStorage.getItem("gatsch-q");return i===null?B0?0:2:+i}catch{return B0?0:2}})(),od=["gelse","gams","hornisse","krampus","lawine","foehn"],Is=[...Object.keys(li),...od],ht=Object.assign({bike:"rr555",pts:0,best:0,bells:[],done:[],rec:{},coins:0,own:{},fit:{},paint:{}},(()=>{try{return JSON.parse(localStorage.getItem("gatsch-v1"))||{}}catch{return{}}})());Is.includes(ht.bike)||(ht.bike="rr555");var Fn=()=>{try{localStorage.setItem("gatsch-v1",JSON.stringify(ht))}catch{}};ht.gschenk||(ht.coins+=500,ht.gschenk=1,Fn());var nd=[["w50","Wheelie \xFCber 50 m"],["w200","Wheelie \xFCber 200 m"],["sch","Wheelie 10 m schleifen"],["sch50","Wheelie 50 m schleifen"],["st","Stoppie \xFCber 8 m"],["dr","Drift \xFCber 40 m"],["j25","Sprung \xFCber 25 m"],["air","2,2 Sekunden in der Luft"],["flip","Backflip landen"],["sup","Superman landen"],["spin","360 landen"],["c5","Combo mit 5.000 Punkten"],["c20","Combo mit 20.000 Punkten"],["alm","Rauf zur Alm"],["v","140 km/h fahren"],["car","5 Autos knapp \xFCberholen"],["bell","Alle 15 Kuhglocken finden"],["kart","Kartbahn unter 38 Sekunden"],["cross","Crossstrecke unter 150 Sekunden"],["drag","400 Meter unter 13 Sekunden"],["tun","Durch den langen Tunnel"],["ok","Nach Oberkrach fahren"],["j50","Sprung \xFCber 50 m"]],ai;try{ai=new Ol({canvas:dt("c"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw dt("msg").textContent="Dein Browser kann kein WebGL. Probier Chrome oder Firefox.",i}ai.shadowMap.enabled=!0;ai.shadowMap.type=sr;ai.toneMapping=ao;ai.toneMappingExposure=.92;var Ro=Math.min(devicePixelRatio,[1.25,1.5,1.75][Ns]);ai.setPixelRatio(Ro);var ri=new Ks,ue=new nn(58,1,.12,2600),cd=()=>{let i=innerWidth,t=innerHeight;ai.setSize(i,t,!1),ue.aspect=i/t,ue.updateProjectionMatrix()};addEventListener("resize",cd);cd();try{window.createImageBitmap=void 0}catch{}var br={},k0={},sh=f0;async function Co(i){let t=await fetch(`models/${Is.includes(i)?i+"-v4":i}.json`);if(!t.ok)throw new Error(i+" "+t.status);let e=[],n=0,s=t.body.getReader();for(;;){let{done:c,value:l}=await s.read();if(c)break;if(e.push(l),De!=="load")continue;k0[i]=n+=l.length;let h=Object.values(k0).reduce((f,d)=>f+d,0),u=sh.props+sh.trees+sh.rider+sh[ht.bike];dt("bar").style.width=Math.min(96,h/u*96)+"%"}let r=atob(JSON.parse(await new Blob(e).text()).base64),a=new Uint8Array(r.length);for(let c=0;c<r.length;c++)a[c]=r.charCodeAt(c);let o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();br[i]=(await new kl().parseAsync(o,"")).scene}var ab=new ih,pe=new Ql,Ls=new th,Po=new eh,yr=new nh(ri),Xn=null,Ne,P,ba={},ze,va,Z0,vr=[],ch=[],De="load",$0,en={steer:0,gas:0,brake:0,rear:0,body:0};$0=(async()=>{await Promise.all([Co("props"),Co("rider"),Co("trees"),C0().catch(i=>console.error(i)),e0(),_r("fx").catch(()=>{}),_r(xh(ht.bike)).catch(()=>{}),Co(ht.bike),document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>{})]),dt("msg").textContent="Stra\xDFen werden asphaltiert",await new Promise(i=>setTimeout(i,30)),Z0=s0(ri,ai,Ns),Ne=new Xl,va=i0(Ne,br.props,ri,Ns,br.trees);try{Xn=new jl(Ne,ri,Ns)}catch(i){console.error(i)}P=new ql(Ne),await uh(ht.bike),P.man=!!ht.man,document.body.classList.toggle("man",P.man),ob(),cb(),vb(),Bo(ht.bike,!0),dt("load").remove(),ko(),requestAnimationFrame(hg);for(let i of od)_r(xh(i)).catch(()=>{})})().catch(i=>{console.error(i),dt("msg").textContent="Laden hat nicht geklappt. Lad die Seite neu."});var Mr={};function J0(i){let t=bo(ht,i).suit,e=t===ei.gams.suit?null:t;return n=>{let s=i+n.uuid;if(Mr[s])return Mr[s];let r=n;if(["suit","helmet","strap","peak","baccent"].includes(n.name)&&(r=n.clone(),r.name=n.name,r.userData={src:n},e))if(!n.map)r.color.set(e);else{let a=n.map.image,o=document.createElement("canvas");o.width=a.width,o.height=a.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0);let l=c.getImageData(0,0,o.width,o.height),h=l.data,u=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16));for(let d=0;d<h.length;d+=4){let p=Math.max(0,Math.min(1.15,(h[d]-Math.max(h[d+1],h[d+2]))/174));p>.02&&(h[d]+=p*(u[0]-200),h[d+1]+=p*(u[1]-16),h[d+2]+=p*(u[2]-26))}c.putImageData(l,0,0);let f=new js(o);for(let d of["colorSpace","flipY","wrapS","wrapT","channel"])f[d]=n.map[d];f.offset.copy(n.map.offset),f.repeat.copy(n.map.repeat),r.map=f}return r.map&&(r.map.anisotropy=8),Mr[s]=r}}var H0={};function uh(i){return H0[i]||=(async()=>{br[i]||await Co(i);let t=new Yl(br[i],br.rider,J0(i),As[i]);return Ns<2&&t.root.traverse(e=>{e.material?.clearcoat&&(e.material.clearcoat=0)}),ba[i]=t,Ds(i),t})().catch(t=>{throw delete H0[i],t})}function ob(){["#b3262c","#e8e8e6","#2c4f7c","#1f2226","#d9a520","#6b7f74","#f2f2f0","#7c8790","#4a5a3a","#b3262c","#d8d8d4","#31506e","#8a5a2c"].forEach((t,e)=>{let n=new Ve,[s,r]=n0(br.props.getObjectByName("auto"),t);for(let[l,h]of[[s,If],[r,Lf]])if(l){let u=new Qt(l,h);u.castShadow=!0,n.add(u)}ri.add(n);let a=e>8,o=Ne.roads.find(l=>l.id===(a?"ring":"tal")),c=o.s.length;vr.push({g:n,r:o,u:a?(e-8.5)/4*c:(e+.5)/9*c,dir:e%2?1:-1,v:12+e%3*1.5,sp:12,box:{kind:"auto",hw:.88,hd:2.1,r:2.3,vx:0,vz:0},near:0})}),P.boxesNow=null}function G0(i){for(let t of vr){let e=t.r.s.length,n=Math.floor(t.u),s=t.u-n,r=t.r.s[(n%e+e)%e],a=t.r.s[((n+1)%e+e)%e],o=Gt(r.dx,a.dx,s)*t.dir,c=Gt(r.dz,a.dz,s)*t.dir,l=Gt(r.x,a.x,s)-c*2,h=Gt(r.z,a.z,s)+o*2,u=Gt(r.h,a.h,s),f=t.v,d=P.x-l,p=P.z-h,x=d*o+p*c,g=Math.abs(d*-c+p*o);x>0&&x<16&&g<2.3&&(f=x<6?0:Math.min(f,P.speed*.9));for(let A of vr)if(A!==t&&A.dir===t.dir&&A.r===t.r){let R=(A.u-t.u)*t.dir;R=(R%e+e)%e,R<5&&(f=Math.min(f,A.sp*.7))}t.sp+=mt(f-t.sp,-9*i,3*i),t.u=((t.u+t.dir*t.sp/t.r.step*i)%e+e)%e;let m=Math.atan2(-o,-c),y=t.r.s[((n+1)%e+e)%e];t.g.position.set(l,u,h),t.g.rotation.set(Math.atan2((y.h-r.h)*t.dir,t.r.step),m,0,"YXZ"),Object.assign(t.box,{x:l,z:h,c:Math.cos(m),s:Math.sin(m),top:u+1.35,vx:o*t.sp,vz:c*t.sp}),t.near=Math.max(0,t.near-i);let w=Math.hypot(d,p),M=Math.hypot(P.vx-t.box.vx,P.vz-t.box.vz);De==="ride"&&!t.near&&!P.crash&&g<2.5&&Math.abs(x)<2&&M>7&&w<3&&(t.near=4,qn.add("Knapp vorbei",250,"car"),ht.cars=(ht.cars||0)+1,ht.cars>=5&&Xe("car"))}P.boxesNow=P.boxesNow&&P.boxesNow.length===Ne.boxes.length+vr.length?P.boxesNow:[...Ne.boxes,...vr.map(t=>t.box)]}function cb(){let i=[];for(let r of Ne.ramps)r.t==="L"&&i.push([r.x+r.fx*14,r.a+4.6,r.z+r.fz*14]);let t=(r,a)=>{let o=Ne.roads.find(l=>l.id===r),c=o.s[Math.floor(a*(o.s.length-1))];i.push([c.x,c.h+1.1,c.z])};t("pass",.5),t("pass",.72),t("pass",.28),t("schotter",.35),t("schotter",.75),t("seeweg",.5),t("gasse",.55),t("tal",.42),i.length=15;let e=[[0,.42],[.05,.42],[.16,.36],[.2,.2],[.26,-.2],[.34,-.34],[.31,-.36],[.22,-.2],[0,-.2]].map(r=>new Zt(...r)),n=new Qs(e,18),s=new de({color:"#f0b428",metalness:.9,roughness:.22,emissive:"#7a4a00",emissiveIntensity:.5,side:Pe});ch=i.map(([r,a,o],c)=>{let l=new Qt(n,s);return l.scale.setScalar(1.5),l.position.set(r,a,o),l.castShadow=!0,l.visible=!ht.bells.includes(c),ri.add(l),{o:l,i:c,y:a}})}var Zf={super:["Superman",900],nohand:["No Hander",450],heel:["Heel Clicker",600],nacnac:["Nac Nac",500]},qn={list:[],mult:0,sum:0,timer:0,act:{},pose:{},add(i,t,e){this.sum+=t;let n=this.list.find(s=>s.n===i);n?n.k++:this.list.push({n:i,k:1}),this.mult=Math.min(12,this.mult+1),this.timer=2.6,this.draw()},run(i,t,e,n){let s=this.act[i];return t?(s?(s.d+=e,s.t+=n):this.act[i]={d:e,t:n},this.timer=2.6,null):s&&(s.off=(s.off||0)+n,s.off>.18)?(delete this.act[i],s):null},end(i,t){let e=Math.round(t.d);i==="w"&&Fo(_0(t.d)),i==="k"&&Fo(Math.round(t.d/3)),i==="w"&&t.d>5&&(this.add(`Wheelie ${e} m`,t.d*9+(t.d>100?t.d*6:0)),wo("wheelie",t.d),e>=50&&Xe("w50"),e>=200&&Xe("w200")),i==="k"&&t.d>1&&(this.add(`Geschliffen ${e} m`,200+t.d*32),wo("schliff",t.d),t.d>=10&&Xe("sch"),t.d>=50&&Xe("sch50")),i==="s"&&t.d>1.5&&(this.add(`Stoppie ${e} m`,t.d*55),wo("stoppie",t.d),t.d>=8&&Xe("st")),i==="d"&&t.d>6&&(this.add(`Drift ${e} m`,t.d*14),wo("drift",t.d),e>=40&&Xe("dr"))},step(i){if(P.crash)return;let t=P.speed,e=this.act;for(let[n,s]of[["w",P.wh&&P.P-P.Ps>.22&&t>3],["k",P.scr>0&&t>1.5],["s",!P.air&&P.stop>.13&&t>1],["d",!P.air&&Math.abs(P.beta)>.2&&t>6]]){let r=this.run(n,s,t*i,i);r&&this.end(n,r)}this.timer>0&&!P.air&&!e.w&&!e.s&&!e.d&&(this.timer-=i,this.timer<=0&&this.bank()),this.draw()},land(i){if(i.t<.55)return;let t=[],e=i.t*i.t*130+i.dist*5;this.add(i.dist>14?`Sprung ${Math.round(i.dist)} m`:"Hupfer",e),wo("sprung",i.dist),i.dist>=25&&Xe("j25"),i.dist>=50&&Xe("j50"),i.t>=2.2&&Xe("air"),i.flips>0&&(this.add((i.flips>1?{2:"Doppel-",3:"Dreifach-"}[i.flips]||"Mega-":"")+(i.back?"Backflip":"Frontflip"),1500*i.flips*i.flips),i.back&&Xe("flip")),i.spin>=360&&(this.add(i.spin+"",i.spin*4),Xe("spin"));for(let n in this.pose)this.pose[n]>.25&&(this.add(Zf[n][0],Zf[n][1]*Math.min(2.5,.6+this.pose[n])),n==="super"&&Xe("sup"));this.pose={},i.clean&&this.add("Saubere Landung",120)},total(){let i=this.sum,t=this.act;return t.w&&(i+=t.w.d*9),t.k&&(i+=200+t.k.d*32),t.s&&(i+=t.s.d*55),t.d&&(i+=t.d.d*14),i},bank(){let i=Math.round(this.sum*this.mult);i>0&&(Fo(Math.floor(i/50)),ht.pts+=i,i>ht.best&&(ht.best=i,i>800&&Fs("Neue beste Combo: "+Oe(i))),i>=5e3&&Xe("c5"),i>=2e4&&Xe("c20"),Fn(),pe.bank(i),dt("combo").classList.add("ok"),dt("pts").textContent=Oe(ht.pts),setTimeout(()=>dt("combo").classList.remove("ok","on"),700)),this.clear()},lose(){this.total()>40&&dt("combo").classList.add("lost"),setTimeout(()=>dt("combo").classList.remove("lost","on"),900),this.clear()},clear(){this.list=[],this.mult=0,this.sum=0,this.timer=0,this.act={},this.pose={},this.last=""},draw(){let i=this.act,t=i.k?`Schleift ${i.k.d|0} m`:i.w?`Wheelie ${i.w.d|0} m`:i.s?`Stoppie ${i.s.d.toFixed(1).replace(".",",")} m`:i.d?`Drift ${i.d.d|0} m`:P.air&&P.airT>.45?Math.abs(P.flip)>4.2?P.flip>0?"Backflip":"Frontflip":P.pose>.3?Zf[P.poseK][0]:`Luft ${P.airT.toFixed(1).replace(".",",")} s`:"",e=this.total(),n=dt("combo");if(!t&&!this.sum){!n.classList.contains("ok")&&!n.classList.contains("lost")&&n.classList.remove("on");return}i.w&&i.w.d<4&&!this.sum||(n.classList.add("on"),n.classList.remove("ok","lost"),dt("cl").textContent=[...this.list.slice(-3).map(s=>s.n+(s.k>1?` \xD7${s.k}`:"")),t].filter(Boolean).join("  +  "),dt("cp").textContent=Oe(e),dt("cm").textContent="\xD7"+Math.max(1,this.mult+(t?1:0)),dt("ct").style.width=mt(this.timer/2.6,0,1)*100+"%")}},ya=i=>i.toFixed(1).replace(".",",")+" s",lb={r:null,last:-1,acc:0,t:0,on:!1,out:0,msg:0};function hb(i){let t=lb,e=1e9,n=-1,s=null;for(let o of Ne.roads)if(o.id==="kart"||o.id==="cross")for(let c=0;c<o.s.length;c++){let l=o.s[c],h=(l.x-P.x)**2+(l.z-P.z)**2;h<e&&(e=h,n=c,s=o)}let r=Math.sqrt(e)>s.w/2+3.5;if(t.r!==s||r?(t.out+=i,(t.r!==s&&!r||t.out>4)&&Object.assign(t,{r:r?null:s,last:n,acc:0,on:!1,out:0})):t.out=0,t.r===s&&!r&&t.last>=0){let o=s.s.length,c=n-t.last;if(c>o/2&&(c-=o),c<-o/2&&(c+=o),Math.abs(c)>o*.07&&(t.on=!1),t.acc+=c,t.last>o*.8&&n<o*.2&&c>0){if(t.on&&t.acc>o*.9){let l=ht.rec[s.id];ht.pts+=1500,dt("pts").textContent=Oe(ht.pts),!l||t.t<l?(ht.rec[s.id]=t.t,Fs(`${s.name}: neue Bestzeit ${ya(t.t)}`)):Fs(`${s.name}: ${ya(t.t)}`),Fn(),pe.bank(3e3),s.id==="kart"&&t.t<38&&Xe("kart"),s.id==="cross"&&t.t<150&&Xe("cross")}t.on=!0,t.t=0,t.acc=0}t.last=n}t.on&&(t.t+=i);let a=dt("lap");a.classList.toggle("on",!!t.r),t.r&&(a.textContent=`${t.r.name}  ${t.on?ya(t.t):"\xDCber den Start fahren"}${ht.rec[t.r.id]?"  Best "+ya(ht.rec[t.r.id]):""}`)}var Je={on:0,t:0,msg:0};function ub(i){let t=Math.abs(P.z-Qn.z)<13&&P.x>-235&&P.x<200,e=dt("lap");if(!t||P.crash){Je.on=0;return}if(P.x<-212&&P.speed<.6&&(Je.on=1),Je.on===1&&P.x>=-212&&(Je.on=2,Je.t=0),Je.on===2&&(Je.t+=i,P.x<-216&&(Je.on=0),P.x>=188)){Je.on=3;let s=ht.rec.drag,r=Math.round(P.speed*3.6);ht.pts+=1e3,dt("pts").textContent=Oe(ht.pts),(!s||Je.t<s)&&(ht.rec.drag=Je.t),Fn(),pe.bank(3e3),Je.txt=`400 m: ${Je.t.toFixed(2).replace(".",",")} s mit ${r} km/h`,Fs((!s||Je.t<s?"Neue Bestzeit! ":"")+Je.txt),Je.t<13&&Xe("drag")}e.classList.add("on"),e.textContent=Je.on===1?"Bereit. Vollgas!":Je.on===2?`400 m  ${Je.t.toFixed(1).replace(".",",")} s`:Je.on===3?Je.txt:"Vor der Startlinie stehen bleiben"+(ht.rec.drag?`  Best ${ht.rec.drag.toFixed(2).replace(".",",")} s`:"")}var V0=new kt,fb=new ke,db=new un,pb=new O(1,1,1),mb=new O;function gb(i){let t=!1;if(Ne.cones.forEach((e,n)=>{if(!e.v)if(!P.crash&&Math.hypot(e.x-P.x-P.fwd().x*.7,e.z-P.z-P.fwd().z*.7)<.75&&P.y<e.y+.5&&P.speed>1.5)e.v=[P.vx*1.1+(Math.random()-.5)*3,1.5+P.speed*.18,P.vz*1.1+(Math.random()-.5)*3],e.r=[0,0,0],e.w=[(Math.random()-.5)*12,3,(Math.random()-.5)*12],e.t=0,pe.thump(.25);else return;if(e.t>4)return;t=!0,e.t+=i,e.v[1]-=9.8*i,e.x+=e.v[0]*i,e.z+=e.v[2]*i,e.y+=e.v[1]*i;let s=Ne.ground(e.x,e.z,!0).h+.06;if(e.y<s){e.y=s,e.v[1]=Math.abs(e.v[1])*.35;for(let r of[0,2])e.v[r]*=1-4*i;for(let r=0;r<3;r++)e.w[r]*=1-5*i}for(let r=0;r<3;r++)e.r[r]+=e.w[r]*i;V0.compose(mb.set(e.x,e.y,e.z),fb.setFromEuler(db.set(...e.r)),pb);for(let r of va.cones)r.setMatrixAt(n,V0)}),t)for(let e of va.cones)e.instanceMatrix.needsUpdate=!0}function wo(i,t){t>(ht.rec[i]||0)&&(ht.rec[i]=t,Fn())}function Xe(i){ht.done.includes(i)||(ht.done.push(i),Fo(100),ht.pts+=2500,Fn(),Fs("Geschafft: "+nd.find(t=>t[0]===i)[1]),dt("pts").textContent=Oe(ht.pts))}var Io=[];function Fs(i){Io.push(i),Io.length===1&&j0()}function j0(){let i=dt("toast");Io.length&&(i.textContent=Io[0],i.classList.add("on"),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{Io.shift(),j0()},250)},2300))}var Uo={},as={},gn=i=>i.code,Mi=null,os=0,id=0;addEventListener("keydown",i=>{if(De!=="load"&&!["INPUT","SELECT"].includes(i.target.tagName)&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","Enter","NumpadEnter"].includes(gn(i))&&!(i.target.tagName==="BUTTON"&&De!=="ride")&&i.preventDefault(),!i.repeat)){if(Uo[gn(i)]=1,De==="garage"){if(Ft.on){gn(i)==="Escape"&&dt("back").click();return}gn(i)==="ArrowLeft"&&wa(-1),gn(i)==="ArrowRight"&&wa(1),gn(i)==="Enter"&&i.target.tagName!=="BUTTON"&&wi();return}De==="ride"&&(gn(i)==="KeyR"&&dh(),(gn(i)==="Enter"||gn(i)==="NumpadEnter")&&W0(1),gn(i)==="ShiftRight"&&W0(-1),gn(i)==="KeyG"&&Q0(!P.man),gn(i)==="KeyC"&&(si=(si+1)%3),gn(i)==="KeyM"&&ag(),(gn(i)==="Escape"||gn(i)==="KeyP")&&ko(),gn(i)==="KeyH"&&dt("help").classList.toggle("on"))}});addEventListener("keyup",i=>{Uo[gn(i)]=0});addEventListener("blur",()=>{for(let i in Uo)Uo[i]=0});dt("c").addEventListener("pointerdown",i=>{Mi={x:i.clientX,y:i.clientY,l:os}});addEventListener("pointermove",i=>{Mi&&(os=Mi.l-(i.clientX-Mi.x)*.006,id=2)});addEventListener("pointerup",i=>{Mi&&Math.hypot(i.clientX-Mi.x,i.clientY-Mi.y)<6&&wb(i),Mi=null});addEventListener("pointercancel",()=>Mi=null);document.querySelectorAll("[data-t]").forEach(i=>{let t=i.dataset.t,e=n=>s=>{if(s.preventDefault(),s.stopPropagation(),as[t]=n,i.classList.toggle("dn",!!n),n)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0));i.addEventListener("contextmenu",n=>n.preventDefault())});function Q0(i){P.man=ht.man=i,P.want=0,Fn(),document.body.classList.toggle("man",i),Fs(i?"Selber schalten: Enter rauf, Shift rechts runter":"Automatik")}function W0(i){if(P.spec.auto)return Fs(P.spec.name+" schaltet von selber");P.man||Q0(!0),!P.crash&&(P.want=mt((P.want||0)+i,-5,5))}var X0={};function xb(){let i=c=>Uo[c]?1:0,t=Math.max(i("KeyD"),i("ArrowRight"),as.r||0)-Math.max(i("KeyA"),i("ArrowLeft"),as.l||0),e=Math.max(i("KeyW"),as.gas||0),n=Math.max(i("KeyS"),as.br||0),s=Math.max(i("Space"),as.rear||0),r=Math.max(i("ArrowDown"),i("ShiftLeft"),as.back||0)-Math.max(i("ArrowUp"),as.fw||0),a=i("KeyE")?"super":i("KeyQ")?"nohand":i("KeyF")?"heel":i("KeyX")?"nacnac":as.trick?"super":"",o=navigator.getGamepads?.()?.[0]||null;if(o){let c=u=>Math.abs(u)<.14?0:u,l=u=>o.buttons[u]?.value||0,h=u=>{let f=l(u)>.5,d=f&&!X0[u];return X0[u]=f,d};t=t||c(o.axes[0]),r=r||c(o.axes[3]||0)||c(o.axes[1]||0)*(P.air?1:0),e=Math.max(e,l(7)),n=Math.max(n,l(6)),s=Math.max(s,l(0)),a||(a=l(2)>.5?"super":l(1)>.5?"nohand":l(3)>.5?"heel":l(5)>.5?"nacnac":""),De==="ride"?(h(8)&&dh(),h(9)&&ko(),h(11)&&(si=(si+1)%3)):De==="garage"&&(h(14)&&wa(-1),h(15)&&wa(1),h(0)&&wi())}sd?Object.assign(en,sd):(en.steer=t,en.gas=e,en.brake=n,en.rear=s,en.body=mt(r,-1,1),en.pose=a)}var sd=null,si=0,Ea=520,zo=new le,Lo=new Float32Array(Ea*3),ld=new Float32Array(Ea*4),rd=new Float32Array(Ea),tg=Array.from({length:Ea},()=>({t:0,v:new O})),rh=0;zo.setAttribute("position",new jt(Lo,3));zo.setAttribute("col",new jt(ld,4));zo.setAttribute("sz",new jt(rd,1));var hd=new Js(zo,new bn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
}`}));hd.frustumCulled=!1;ri.add(hd);function cs(i,t,e,n,s,r,a,o,c,l,h=0){let u=tg[rh],f=rh;u.g=h,rh=(rh+1)%Ea,u.t=u.l=l,u.a=o,u.s=c,u.v.set(n,s,r),Lo.set([i,t,e],f*3),ld.set([...a,o],f*4)}function _b(i){for(let t=0;t<Ea;t++){let e=tg[t];if(e.t<=0){rd[t]=0;continue}e.t-=i;let n=Math.max(0,e.t/e.l);e.v.multiplyScalar(1-(e.g?.4:1.6)*i),e.v.y-=e.g*i,Lo[t*3]+=e.v.x*i,Lo[t*3+1]+=e.v.y*i,Lo[t*3+2]+=e.v.z*i,ld[t*4+3]=e.a*n,rd[t]=e.g?e.s*(.4+.6*n):e.s*(1+(1-n)*2.6)}for(let t of["position","col","sz"])zo.attributes[t].needsUpdate=!0;hd.material.uniforms.h.value=ai.domElement.height*.9}var ud=700,fh=new le,eg=new Float32Array(ud*12),ng=[];for(let i=0;i<ud;i++){let t=i*4;ng.push(t,t+1,t+2,t+1,t+3,t+2)}fh.setAttribute("position",new jt(eg,3));fh.setIndex(ng);var ig=new Qt(fh,new Rn({color:"#111214",transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Pe}));ig.frustumCulled=!1;ri.add(ig);var $f=0,Rs=null;function yb(i){if(!i){Rs=null;return}let t=Math.cos(P.yaw)*.055,e=-Math.sin(P.yaw)*.055,n=P.y+.022,s=[P.x-t,n,P.z-e,P.x+t,n,P.z+e];if(Rs){if(Math.hypot(Rs[0]-s[0],Rs[2]-s[2])<.22)return;Math.hypot(Rs[0]-s[0],Rs[2]-s[2])<4&&(eg.set([...Rs,...s],$f*12),$f=($f+1)%ud,fh.attributes.position.needsUpdate=!0)}Rs=s}var sg;function vb(){let i=sg=document.createElement("canvas"),t=i.width=i.height=1225,e=i.getContext("2d"),n=e.createImageData(t,t),s=wn+1,r=zi/t;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=c*r-zt,h=o*r-zt,u=Ne.terrain(l,h),f=u-Ne.terrain(l-4,h-4),d=Ne.forest(l,h)>.55&&u<150,p=u<Vn||Math.hypot(l-Ue.x,h-Ue.z)<Ue.r*1.5&&u<Ue.y,x=(o*t+c)*4,g=mt(1+f*.1,.6,1.35),m=p?[92,158,188]:u>165?[240,243,246]:u>130?[176,174,168]:d?[126,160,104]:[190,208,146];for(let y=0;y<3;y++)n.data[x+y]=m[y]*(p?1:g);n.data[x+3]=255}e.putImageData(n,0,0);let a=o=>[(o.x+zt)/r,(o.z+zt)/r];for(let[o,c]of[[2.2,"#3b3f45"],[0,"#fff"]])for(let l of Ne.roads)e.beginPath(),l.s.forEach((h,u)=>e[u?"lineTo":"moveTo"](...a(h))),l.closed&&e.closePath(),e.lineWidth=l.w/r+1+o,e.strokeStyle=o?c:l.type==="gravel"?"#e6cf9f":l.type==="dirt"?"#b98450":c,e.lineJoin="round",e.stroke();e.fillStyle="#6a6e74",e.fillRect(($t.x-$t.w/2+zt)/r,($t.z-$t.d/2+zt)/r,$t.w/r,$t.d/r),e.fillStyle="#c4161d";for(let o of Ne.ramps)e.save(),e.translate(...a(o)),e.rotate(-o.yaw),e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.fill(),e.restore();e.fillStyle="#7d3b2b";for(let o of Ne.boxes)e.fillRect((o.x+zt)/r-2.5,(o.z+zt)/r-2.5,5,5)}function Mb(){let i=dt("map"),t=i.getContext("2d"),e=i.width,n=e/360,s=zi/700;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#b0aea8",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(P.yaw),t.scale(n,n),t.translate(-P.x,-P.z),t.drawImage(sg,-zt,-zt,zi,zi);for(let r of ch)r.o.visible&&(t.fillStyle="#f0b428",t.strokeStyle="#3a2a00",t.lineWidth=1.5,t.beginPath(),t.arc(r.o.position.x,r.o.position.z,5.5,0,7),t.fill(),t.stroke());t.fillStyle="#1742c8";for(let r of vr)t.fillRect(r.box.x-3,r.box.z-3,6,6);t.restore(),t.fillStyle="#e0141c",t.strokeStyle="#fff",t.lineWidth=e/70,t.beginPath(),t.moveTo(e/2,e/2-e*.055),t.lineTo(e/2+e*.04,e/2+e*.045),t.lineTo(e/2,e/2+e*.02),t.lineTo(e/2-e*.04,e/2+e*.045),t.closePath(),t.stroke(),t.fill()}function No(i,t,e=1){let n=1e9,s;for(let r of Ne.roads)for(let a of r.s){let o=Math.hypot(a.x-i,a.z-t);o<n&&(n=o,s=a)}return{x:s.x-s.dz*1.8*e,z:s.z+s.dx*1.8*e,yaw:Math.atan2(-s.dx,-s.dz)}}var Sa=!1;function rg(){dt("riderSwitch").textContent=Sa?"Fahrer ausblenden":"Fahrer anzeigen",ze&&De==="garage"&&!Ft.on&&(ze.r.visible=Sa)}dt("riderSwitch").onclick=()=>{Sa=!Sa,rg()};var Ma=dt("family"),Ps=dt("variant"),Sr=new Map;for(let[i,[t]]of Object.entries(li))Sr.has(t)||Sr.set(t,[]),Sr.get(t).push(i);Sr.set("Originale",od);for(let[i]of Sr)Ma.add(new Option(i,i));function lh(i){Ma.value=li[i]?.[0]||"Originale",Ps.replaceChildren();for(let t of Sr.get(Ma.value)){let e=Bs(ht,t);Ps.add(new Option((li[t]?.[1]||As[t].name)+(e?" \xB7 "+Oe(e.price)+" Cr":""),t))}Ps.value=i,Ps.disabled=Ps.length<2,dt("bikeIndex").textContent=String(Is.indexOf(i)+1).padStart(2,"0")+" / "+Is.length}Ma.onchange=()=>{fd(Sr.get(Ma.value)[0]),Ma.blur()};Ps.onchange=()=>{fd(Ps.value),Ps.blur()};function Do(i){let t=Bs(ht,i),e=bi!==ht.bike||!ba[i];if(dt("shopB").disabled=e||!!t,dt("garage").classList.toggle("locked",!!t),dt("exhaust").hidden=!t,dt("c2").textContent=Oe(ht.coins),!t)return;let n=t.price-ht.coins;dt("exName").textContent=t.name,dt("exCost").textContent=Oe(t.price)+" Credits",dt("exBuy").disabled=e||n>0,dt("exBuy").textContent=n>0?"Noch "+Oe(n)+" Credits n\xF6tig":"Auspuff kaufen",dt("exNote").textContent=n>0?"10 Credits pro 250 m. Tricks und Ziele bringen extra Credits.":t.key==="dbr"?"Ein Kauf f\xFCr alle vier KTM-Dekore.":"Einmal kaufen und dauerhaft freischalten."}dt("exBuy").onclick=()=>{De!=="garage"||bi!==ht.bike||!Pd(ht,ht.bike)||(Fn(),lh(ht.bike),Do(ht.bike),pe.bank(1800))};function fd(i){lh(i),Bo(i),P.reset(vi.x,vi.z,vi.yaw)}var hh=i=>i.cc?"gelse"+i.cc:ci(i.id),bi=null;function Bo(i,t){if(bi=i,lh(i),Do(i),!ba[i]){dt("shopB").disabled=!0,dt("bt").textContent="Bike wird geladen",uh(i).then(()=>{bi===i&&De==="garage"&&Bo(i)}).catch(()=>{bi===i&&(dt("shopB").disabled=!1,bi=ht.bike,lh(ht.bike),Do(ht.bike),dt("bt").textContent="Laden hat nicht geklappt")});return}dt("shopB").disabled=!1,ht.bike=i,Do(i),Fn(),ze&&ri.remove(ze.root),ze=ba[i],ze.b.userData.exhaustTip=z0(i),ze.r.visible=Sa&&!Ft.on,ri.add(ze.root),Ft.try={},Ft.draft={},ii=0,P.spec=Vf(i,xr(ht,i)),P.L=1.485*P.spec.s,P.XF=P.L-.7,pe.setBike(P.spec,hh(P.spec)),Ds(i),dt("bn").textContent=P.spec.name,dt("bx").textContent=P.spec.txt,dd(),Ft.on&&Si(),document.querySelectorAll("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===i))}function dd(){let i=P.spec,t=n=>n.toLocaleString("de-AT",{maximumFractionDigits:1});dt("bt").textContent=i.typ;let e=[["Leistung",t(i.ps),"PS"],["Drehmoment",t(i.torque),"Nm"],["Vmax",i.vmax,"km/h"]];dt("bars").innerHTML=e.map(([n,s,r])=>"<li><span>"+n+"</span><strong>"+s+" <small>"+r+"</small></strong></li>").join(""),dt("bars").title="Maximales Drehmoment bei "+Oe(i.rpmPeak)+" U/min \xB7 Vmax auf ebener Strecke"}function wa(i){Ft.on||fd(Is[(Is.indexOf(bi||ht.bike)+i+Is.length)%Is.length])}var vi={},Jf=0;function ko(){P.man=!!ht.man,De==="ride"&&(bb={x:P.x,z:P.z},qn.act.w&&qn.end("w",qn.act.w),qn.bank()),ph(!1),dt("c2").textContent=Oe(ht.coins),De="garage",rg(),document.body.className="garage",vi.x===void 0&&Object.assign(vi,No(34,160)),P.reset(vi.x,vi.z,vi.yaw),en.gas=en.steer=en.brake=en.rear=en.body=0,dt("goals").innerHTML=nd.map(([t,e])=>`<li class="${ht.done.includes(t)?"d":""}">${e}</li>`).join(""),dt("gs").textContent=`${ht.done.length} von ${nd.length}`;let i=ht.rec;dt("rec").innerHTML=[["Punkte",Oe(ht.pts)],["Beste Combo",Oe(ht.best)],["Wheelie",Oe(i.wheelie||0)+" m"],["Geschliffen",Oe(i.schliff||0)+" m"],["Sprung",Oe(i.sprung||0)+" m"],["Drift",Oe(i.drift||0)+" m"],["Glocken",`${ht.bells.length} von 15`],["Kartbahn",i.kart?ya(i.kart):"offen"],["Cross",i.cross?ya(i.cross):"offen"],["400 Meter",i.drag?i.drag.toFixed(2).replace(".",",")+" s":"offen"]].map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}var bb=null;function wi(i){if(Ft.on)return;if(bi!==ht.bike){let e=bi;uh(e).then(()=>{De==="garage"&&bi===e&&ht.bike===e&&wi(i)}).catch(()=>{});return}if(Bs(ht,ht.bike)){Do(ht.bike);return}ph(!1),ze.r.visible=!0,dt("coins").textContent=Oe(ht.coins),pe.start(),pe.ready&&pe.ready.then(()=>pe.ignite());let t=i==="park"?{x:$t.x-52,z:$t.z-26.5,yaw:-Math.PI/2}:i==="kart"||i==="cross"?(()=>{let e=Ne.roads.find(n=>n.id===i).s.at(i==="kart"?-6:-11);return{x:e.x,z:e.z,yaw:Math.atan2(-e.dx,-e.dz)}})():i==="feld"?{x:-218,z:Qn.z+3,yaw:-Math.PI/2}:i==="ost"?No(960,-122):i==="alm"?No(15,-350):No(-14,154);P.reset(t.x,t.z,t.yaw),De="ride",document.body.className="ride",document.activeElement?.blur(),Cs=null,os=0,qn.clear(),dt("combo").classList.remove("on","ok","lost"),dt("why").classList.remove("on"),dt("pts").textContent=Oe(ht.pts),dt("bells").textContent=ht.bells.length,ht.seen||(ht.seen=1,Fn(),dt("help").classList.add("on"),setTimeout(()=>dt("help").classList.remove("on"),9e3))}function dh(){let i=Math.abs(P.x-$t.x)<$t.w/2&&Math.abs(P.z-$t.z)<$t.d/2?{x:$t.x-52,z:$t.z-26.5,yaw:-Math.PI/2}:No(P.x,P.z);qn.lose(),P.reset(i.x,i.z,i.yaw),Cs=null,dt("why").classList.remove("on")}function ag(){dt("snd").textContent=pe.toggle()?"Ton aus":"Ton an"}dt("go").onclick=()=>wi();dt("go2").onclick=()=>wi("park");dt("go3").onclick=()=>wi("alm");dt("go4").onclick=()=>wi("kart");dt("go5").onclick=()=>wi("cross");dt("go6").onclick=()=>wi("feld");dt("go7").onclick=()=>wi("ost");dt("ql").textContent="Grafik: "+rb[Ns];dt("ql").onclick=()=>{try{localStorage.setItem("gatsch-q",(Ns+1)%3)}catch{}dt("ql").textContent="Wird neu geladen",location.reload()};dt("prev").onclick=()=>wa(-1);dt("next").onclick=()=>wa(1);dt("menu").onclick=ko;dt("snd").onclick=ag;dt("rst").onclick=dh;dt("cam").onclick=()=>si=(si+1)%3;dt("hb").onclick=()=>dt("help").classList.toggle("on");document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{Bo(i.dataset.b),P.reset(vi.x,vi.z,vi.yaw)});var ii=0,Ft={on:!1,tab:"teile",try:{},draft:{},area:"main"};function Fo(i){if(i<=0)return;ht.coins+=i,Fn(),dt("coins").textContent=Oe(ht.coins);let t=dt("cplus");t.textContent="+"+i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function Ds(i){let t=ba[i];if(!t)return;let e=xr(ht,i,i===ht.bike?Ft.try:null);S0(t,e),b0(t,i,bo(ht,i,i===ht.bike?Ft.draft:null),Ns>1),i===ht.bike&&P&&(P.spec=Vf(i,e),pe.setTone(x0(i,e)),pe.spec=P.spec,pe.id!==hh(P.spec)&&pe.setBike(P.spec,hh(P.spec)),dt("bn").textContent=P.spec.name)}function ph(i){i&&(bi!==ht.bike||Bs(ht,ht.bike))||(Ft.on=i,Ft.try={},Ft.draft={},ii=0,os=0,P&&(P.thr=0),document.body.classList.toggle("shop",i),ze&&(ze.r.visible=Sa&&!i,Ds(ht.bike),dd(),i&&(Si(),dt("garage").scrollTop=0)))}function pd(i){let t=ba[i];for(let e in Mr)if(e.startsWith(i)&&Mr[e].userData.src){let n=Mr[e];delete Mr[e];let s=J0(i)(n.userData.src);t.root.traverse(r=>{r.material===n&&(r.material=s)})}}function Si(){let i=ht.bike,t=xr(ht,i),e=xr(ht,i,Ft.try),n=(r,a)=>r?`${r>0?"+":""}${String(Math.round(r*10)/10).replace(".",",")} ${a}`:"";document.body.classList.toggle("farben",Ft.tab==="farben"),dt("c2").textContent=Oe(ht.coins),dt("tabT").setAttribute("aria-pressed",Ft.tab==="teile"),dt("tabF").setAttribute("aria-pressed",Ft.tab==="farben"),ze.r.visible=Ft.tab==="farben"&&Ft.area==="suit";let s="";if(Ft.tab==="teile")for(let[r,a,o]of kf(i)){s+=`<h3>${a}</h3><div class="opts">`;for(let c in o){let[l,,h]=o[c],u=Zl(ht,i,r,c),f=Hf(i,r,c),d=Gf(i,{...e,[r]:c})-Gf(i,{...e,[r]:"S"});s+=`<button data-s="${r}" data-o="${c}" aria-pressed="${e[r]===c}"><b>${l}</b><span>${[h,n(d,"PS")].filter(Boolean).join(". ")||"Wie ab Werk"}</span><em>${t[r]===c?"Montiert":u?"Geh\xF6rt dir":Oe(f)+" Credits"}</em></button>`}s+="</div>"}else{let r=bo(ht,i,Ft.draft),a=Wf.filter(l=>ei[i][l[0]]);ei[i][Ft.area]||(Ft.area="main");let o=r[Ft.area],c=(l,h)=>l.toLowerCase()===h.toLowerCase();s+=`<div class="sw">${a.map(([l,h])=>`<button data-a="${l}" aria-pressed="${l===Ft.area}"><i style="background:${r[l]}"></i>${h}</button>`).join("")}</div><h3>Farbe f\xFCr: ${Wf.find(l=>l[0]===Ft.area)[1]}</h3><div class="cols">${[["Original",ei[i][Ft.area]],...y0].map(([l,h],u)=>`<button data-h="${h}" data-i="${u}" aria-label="${l}" title="${l}" style="background:${h};color:${parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11>140?"#14161b":"#fff"}" aria-pressed="${c(h,o)&&(!u||!c(h,ei[i][Ft.area]))}">${u?"":l}</button>`).join("")}</div><h3>Lack</h3><div class="sw fin">${Object.entries(M0).map(([l,h])=>`<button data-f="${l}" aria-pressed="${r.fin===l}">${h}</button>`).join("")}</div><button id="orig">Alles wieder original</button>`}dt("shopIn").innerHTML=s,Sb()}function og(){let i=ht.bike;return Ft.tab==="farben"?cg().length*v0:Object.entries(Ft.try).reduce((t,[e,n])=>t+(Zl(ht,i,e,n)?0:Hf(i,e,n)),0)}var cg=()=>{let i=bo(ht,ht.bike);return Object.keys(Ft.draft).filter(t=>Ft.draft[t].toLowerCase()!==i[t].toLowerCase())};function Sb(){let i=og(),t=dt("buy"),e=Ft.tab==="farben"?cg().length:Object.entries(Ft.try).some(([s,r])=>xr(ht,ht.bike)[s]!==r),n=i-ht.coins;t.disabled=!e||n>0,t.textContent=e?n>0?`Dir fehlen ${Oe(n)} Credits`:i?`Kaufen um ${Oe(i)} Credits`:Ft.tab==="farben"?"Lackieren":"Montieren":Ft.tab==="farben"?"Such dir eine Farbe aus":"Such dir ein Teil aus",dd()}function ad(i){Ft.draft[Ft.area]=i.toLowerCase(),Ds(ht.bike),Ft.area==="suit"&&(clearTimeout(ad.t),ad.t=setTimeout(()=>{let t=ht.paint[ht.bike];ht.paint[ht.bike]={...t,suit:i},pd(ht.bike),t?ht.paint[ht.bike]=t:delete ht.paint[ht.bike]},60)),Si()}dt("shopIn").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.s){xr(ht,ht.bike)[e.s]===e.o?delete Ft.try[e.s]:Ft.try[e.s]=e.o;let n=dt("garage").scrollTop;Ds(ht.bike),Si(),dt("garage").scrollTop=n,(e.s==="pops"||e.s==="hard"||e.s==="esd"||e.s==="hdr"||e.s==="map"||e.s==="luft")&&md(),document.querySelector(`[data-s="${e.s}"][data-o="${e.o}"]`)?.focus({preventScroll:!0})}if(e.a){Ft.area=e.a;let n=dt("garage").scrollTop;Si(),dt("garage").scrollTop=n}if(e.h){let n=dt("garage").scrollTop;ad(e.h),dt("garage").scrollTop=n,document.querySelector(`[data-i="${e.i}"]`)?.focus({preventScroll:!0})}if(e.f&&(Ft.draft.fin=e.f,Ds(ht.bike),Si()),t.id==="orig"){let n=ei[ht.bike];Ft.draft={},delete ht.paint[ht.bike],Fn(),pd(ht.bike),Ds(ht.bike),Si(),Oo("Originalfarben, kostet nix")}});function wb(i){if(!Ft.on||Ft.tab!=="farben"||!ze)return;let t=new so;ue.updateMatrixWorld(),t.setFromCamera(new Zt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ue);for(let e of t.intersectObject(ze.m,!0)){let n=e.object,s=!0;for(;n;n=n.parent)n.visible||(s=!1);if(!s)continue;let r=ze.trim?.find(a=>a.m===e.object.material)?.area||w0(e.object.material.name);r&&ei[ht.bike][r]&&(Ft.area=r,Si());return}}function md(){pe.start();let i=()=>{pe.alive||(pe.alive=1),P.thr=0,ii=3.4};(pe.ready||Promise.resolve()).then(()=>pe.bikeReady).then(i)}function Oo(i){dt("note").textContent=i,clearTimeout(Oo.t),Oo.t=setTimeout(()=>dt("note").textContent="",2600)}dt("buy").onclick=()=>{let i=ht.bike,t=og();if(t>ht.coins||!Ft.on||Bs(ht,i))return;if(ht.coins-=t,Ft.tab==="farben")ht.paint[i]={...ht.paint[i],...Ft.draft},Ft.draft={},Oo("Frisch lackiert");else{ht.own[i]||=[];for(let[n,s]of Object.entries(Ft.try))Zl(ht,i,n,s)||ht.own[i].push(n+s);ht.fit[i]={...ht.fit[i],...Ft.try},Ft.try={},Oo(t?"Gekauft und montiert":"Montiert"),md()}Fn(),t&&pe.bank(3e3),Ds(i);let e=dt("garage").scrollTop;Si(),dt("garage").scrollTop=e};dt("shopB").onclick=()=>ph(!0);dt("back").onclick=()=>{Ft.draft.suit&&(Ft.draft={},pd(ht.bike)),ph(!1)};dt("tabT").onclick=()=>{Ft.tab="teile",Si()};dt("tabF").onclick=()=>{Ft.tab="farben",Si()};dt("hear").onclick=md;function Eb(i){let t=P.spec.hard||P.spec.pops,e=De==="ride"&&!P.crash||ii>0,n=ab.step(i,P,e&&t);if(t){Po.reset();for(let{k:o,v:c}of n)P.spec.two?pe.crack(c):pe.bang(o,c),yr.fire(P.spec.two?Math.min(o,1):o,c),Xn&&(Xn.bang=Math.min(1,Xn.bang+.13)),De==="ride"&&(tn=Math.max(tn,o*.035));if(e)for(let o of Ls.step(i,1,P.rpm,!1))q0(o,1,!1);else Ls.reset();yr.step(i,ze.b,ue);return}let s=De==="ride"&&!P.crash||ii>0,r=pe.tn?.pop??1,a=(P.spec.pb||P.spec.cc>50)&&s;if(a){for(let o of Po.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))if(!(Math.random()>r*1.1)){if(o.v*=.45+.55*Math.min(1.15,r),o.cut){pe.miss=o.cut;continue}tn=Math.max(tn,o.v*.07),pe.crack(o.v*(P.spec.cc?.55:1),o.when),Xn&&(Xn.bang=Math.min(1,Xn.bang+o.v*.2))}}else Po.reset();if(!s){Ls.reset(),yr.step(i,ze.b,ue);return}for(let o of Ls.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))q0(o,r,a);yr.step(i,ze.b,ue)}function q0(i,t,e){t=Math.max(t,.85);{if(Math.random()>t*1.1)return;i.v*=.45+.55*Math.min(1.15,t),e||(P.spec.two?pe.crack(i.v*(P.spec.cc?.55:1)):pe.bang(i.k,i.v)),yr.fire(P.spec.two?Math.min(i.k,1):i.k,i.v),Xn&&(Xn.bang=Math.min(1,Xn.bang+i.k*.16)),i.k&&De==="ride"&&(tn=Math.max(tn,i.k*.07));let{P:n,D:s}=yr.tip(ze.b);for(let r=0;r<i.k*4;r++){let a=3+Math.random()*6;cs(n.x,n.y,n.z,P.vx+s.x*a+(Math.random()-.5)*2.4,s.y*a+(Math.random()-.5)*2,P.vz+s.z*a+(Math.random()-.5)*2.4,[1,.5+Math.random()*.4,.12],1,.018+Math.random()*.02,.12+Math.random()*.22,6)}i.k===2&&cs(n.x+s.x*.4,n.y+.1,n.z+s.z*.4,P.vx*.6+s.x*2,.5,P.vz*.6+s.z*2,[.16,.15,.15],.22,.16,.55)}}function Tb(){for(let[i,t]of P.ev){if(i==="thump"&&(pe.thump(t),tn=Math.max(tn,t*.5)),(i==="shift"||i==="down"&&P.man)&&pe.shift(),i==="ueberdreht"&&(Po.was=Ls.was=1,Po.over=0,Ls.over=Ls.cool=0,tn=Math.max(tn,.25+Math.min(t,1)*.35)),(i==="shift"||i==="down")&&Ls.shift(i==="shift",P.thr,P.rpm),i==="land"){if(t.vn>2.5){pe.thump(t.vn/10),tn=Math.max(tn,t.vn*.05);for(let e=0;e<12;e++)cs(P.x,P.y+.1,P.z,(Math.random()-.5)*6+P.vx*.3,Math.random()*1.6,(Math.random()-.5)*6+P.vz*.3,P.surf==="asphalt"?[.5,.5,.5]:[.45,.36,.22],.35,.3,.7)}qn.land(t)}if(i==="band"){tn=Math.max(tn,.75*t),ze.b.updateWorldMatrix(!0,!1);let e=yr.tip(ze.b).P;for(let n=0;n<9*t;n++)cs(e.x,e.y,e.z,P.vx*.7+(Math.random()-.5)*1.6,.4+Math.random()*.8,P.vz*.7+(Math.random()-.5)*1.6,[.74,.77,.82],.16,.16,.8)}if(i==="scrape"&&(pe.thump(.35),tn=Math.max(tn,.25)),i==="crash"){pe.crash(),qn.lose(),tn=1,dt("why").textContent=t,dt("why").classList.add("on");for(let e=0;e<22;e++)cs(P.x,P.y+.4,P.z,(Math.random()-.5)*8+P.vx*.4,Math.random()*4,(Math.random()-.5)*8+P.vz*.4,[.42,.38,.3],.5,.4,1.1)}}P.ev.length=0}var Cs=null;var Eo=0,tn=0,To=58,Y0=new O,jf=new O;function Ab(i){let t=P.fwd(),e=P.speed;if(De==="garage"){Jf+=i;let s=innerWidth<820,r=Ft.on&&!Mi?P.yaw+(Ft.tab==="teile"?1.18:1.5)+os+Math.sin(Jf*.25)*(Ft.tab==="teile"?.16:.5):P.yaw+1.98+os*(Ft.on?1:0)+Math.sin(Jf*.22)*.4,a=(s?innerWidth<innerHeight*.7?6.6:4.6:3.7)*(Ft.on&&Ft.tab==="teile"?.82:1),o=P.x+t.x*.75,c=P.z+t.z*.75,l=P.y+(s?innerWidth<innerHeight*.7?-.15:.25:.72);ue.position.set(o+Math.sin(r)*a,P.y+1,c+Math.cos(r)*a),ue.position.y=Math.max(ue.position.y,Ne.ground(ue.position.x,ue.position.z).h+.5),ue.fov=42,ue.updateProjectionMatrix(),ue.lookAt(o,l,c),s?ue.clearViewOffset():ue.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);return}ue.clearViewOffset();let n=P.crash?Y0.copy(P.bail.p).lerp(jf.set(P.x,P.y+.5,P.z),.4):Y0.set(P.x+t.x*.6,P.y+.95,P.z+t.z*.6);if(si===2&&!P.crash){ze.root.updateWorldMatrix(!0,!0);let s=ze.part.head;s.getWorldPosition(jf),ue.position.copy(jf),ue.position.y-=.02,ue.position.x+=t.x*.06,ue.position.z+=t.z*.06,s.visible=!1,ue.rotation.set((P.P-P.Ps)*.35+P.Pg*.8-.17-P.stop*.5,P.yaw+os-P.yawV*.02,-P.lean*.55,"YXZ"),To=84}else{ze.part.head.visible=!0;let s=e>2.5&&!P.crash?Math.atan2(-P.vx,-P.vz):P.yaw;P.vx*t.x+P.vz*t.z<0&&!P.air&&(s=P.yaw),Cs===null&&(Cs=P.yaw,Eo=n.y),Cs+=Math.atan2(Math.sin(s-Cs),Math.cos(s-Cs))*Math.min(1,i*(P.air?1.5:4.2)),Mi||(id-=i,id<0&&(os*=1-Math.min(1,i*2.5)));let r=(si?2.9:4.3)+e*.028+(P.air?.9:0),a=mt((e-8)/30,0,1),o=(si?.62:1.12)+(P.air?.35:0)+a*(si?.35:.85),c=Cs+os;Eo+=(n.y-Eo)*Math.min(1,i*11);let l=n.x+Math.sin(c)*r,h=n.z+Math.cos(c)*r,u=Eo+o;u=Math.max(u,Ne.ground(l,h).h+.55);let f=Ne.tunnelAt(P.x,P.z);if(P.tun=!!f,f){let p=Ne.tunnelAt(l,h);if(p){let x=(l-p.q.x)*-p.q.dz+(h-p.q.z)*p.q.dx,g=p.w-.7,m=mt(x,-g,g)-x;l+=-p.q.dz*m,h+=p.q.dx*m,u=Math.min(u,p.q.h+4.6-Math.abs(mt(x,-g,g))*.35)}}ue.position.set(l,u,h),tn=Math.max(0,tn-i*2.4);let d=tn*.1*(1-.6*mt(e/30,0,1));ue.position.x+=(Math.random()-.5)*d,ue.position.y+=(Math.random()-.5)*d,ue.lookAt(n.x+t.x*(1.2+a*7),Eo+.22+a*.25,n.z+t.z*(1.2+a*7)),ue.rotateZ(-P.lean*.1),To+=(58+Math.min(e,45)*.28+(P.band||0)*7+(P.hitT||0)*8-To)*Math.min(1,i*4)}Math.abs(ue.fov-To)>.05&&(ue.fov=To,ue.updateProjectionMatrix())}var Qf={d:0},td=0;function Rb(i){if(td-=i,dt("rpm").style.transform=`scaleX(${mt(P.rpm,0,1)})`,dt("rpm").classList.toggle("red",P.rpm>.93),dt("rpm").classList.toggle("pb",!!P.inBand&&P.rpm<=.93),dt("pbz").style.left=P.spec.pb?P.spec.pb[1]*100+4+"%":"100%",td>0)return;td=.06,dt("kmh").textContent=Math.round(P.speed*3.6),dt("gear").textContent=P.speed<.4&&!en.gas&&!P.man?"N":P.gear+1;let t=mt((P.P-P.Ps)/1.6,0,1);dt("bal").classList.toggle("on",t>.07&&P.wh&&!P.air&&!P.crash),dt("ba").style.background=P.scr>0?P.press>.55?"#fff":"#ffd23a":"",dt("bal").classList.toggle("hot",P.press>.55),dt("ba").style.left=mt(t*100,0,100)+"%",Mb()}var ed=0,K0=0,ah=0,oh=0,Ao=1/120;function lg(i){if(xb(),De==="ride"){en.pose&&P.air&&(!P.poseK||P.pose<.05)&&(P.poseK=en.pose);let t=P.air&&en.pose&&en.pose===P.poseK;for(P.pose=mt(P.pose+(t?i*5:-i*5.5),0,1),t&&P.pose>.6&&(qn.pose[P.poseK]=(qn.pose[P.poseK]||0)+i),!P.air&&P.pose<=0&&(P.poseK=""),ed+=i;ed>=Ao;)G0(Ao),P.step(Ao,en),!P.crash&&!P.air&&Fo(Id(ht,P.speed*Ao)),ed-=Ao;Tb(),qn.step(i),hb(i),ub(i),P.tun?(Qf.d+=P.speed*i,Qf.d>330&&Xe("tun")):Qf.d=0,Math.hypot(P.x-840,P.z-75)<40&&Xe("ok"),gb(i),P.crash>2.6&&dh();let e=P.speed;e*3.6>=140&&Xe("v"),Math.hypot(P.x-15,P.z+350)<45&&Xe("alm");for(let s of ch)s.o.visible&&Math.hypot(s.o.position.x-P.x,s.o.position.y-P.y-.9,s.o.position.z-P.z)<2.7&&(s.o.visible=!1,ht.bells.push(s.i),ht.pts+=500,Fn(),pe.bell(),Fs(`Kuhglocke ${ht.bells.length} von 15`),dt("bells").textContent=ht.bells.length,dt("pts").textContent=Oe(ht.pts),ht.bells.length>=15&&Xe("bell"));if(P.scr>.05&&e>2){let s=P.fwd(),r=P.surf==="asphalt"||P.surf==="gravel";for(let a=0;a<(r?10:1);a++){let o=Math.random(),c=2.5+e*.35;r?cs(P.tx+(Math.random()-.5)*.14,P.ty+.03,P.tz+(Math.random()-.5)*.14,P.vx*.45-s.x*c*o+(Math.random()-.5)*3,.6+Math.random()*2.6,P.vz*.45-s.z*c*o+(Math.random()-.5)*3,o<.3?[1,.95,.7]:[1,.55+o*.25,.12],1,.028+Math.random()*.035,.25+Math.random()*.5,9):cs(P.tx,P.ty+.05,P.tz,P.vx*.2,1,P.vz*.2,[.36,.3,.2],.3,.25,.7)}}let n=!P.air&&!P.crash&&(Math.abs(P.beta)>.14&&e>5||en.rear&&e>4||P.ov>.12);if(yb(n&&P.surf==="asphalt"),oh-=i,oh<0&&!P.air&&!P.crash){if(n&&P.surf==="asphalt"&&(P.slideV>3||P.ov>.25))cs(P.x,P.y+.1,P.z,P.vx*.2,.5,P.vz*.2,[.72,.73,.75],.2,.28,1),oh=.035;else if(P.surf!=="asphalt"&&e>5){let s=P.fwd();cs(P.x,P.y+.1,P.z,-s.x*2+(Math.random()-.5)*2+P.vx*.25,.7+Math.random(),-s.z*2+(Math.random()-.5)*2+P.vz*.25,P.surf==="gravel"?[.62,.55,.42]:[.36,.34,.2],P.surf==="gravel"?.3:.2,.3,.9),oh=.04}}Rb(i)}else{if(ii>0){ii-=i;let t=3.4-ii,e=t<.5?1:t<.8?0:t<1.7?1:0;P.thr+=mt(e-P.thr,-i*9,i*7),P.rpm+=((e?1.03:P.spec.idle)-P.rpm)*Math.min(1,i*(e?5:1.9)),ii<=0&&(ii=0,P.thr=0)}else P.rpm=P.spec.idle+.015*Math.sin(performance.now()/300);Xo(P,i,ii>0&&P.spec.hard),G0(Math.min(i,.05))}for(let t of ch)t.o.rotation.y+=i*1.6,t.o.position.y=t.y+Math.sin(performance.now()/500+t.i)*.12;ze.update(i,P,en,De==="garage"||P.speed<.6&&!P.air),Ab(i),Eb(i),_b(i),Z0(P.x,P.y,P.z),va.lod(ue.position.x,ue.position.z),va.grass(P.x+P.vx*.5,P.z+P.vz*.5),va.tick(i),Xn&&Xn.update(i,P,De==="ride",F0[hh(P.spec)]*(pe.tn?.vol??1)*(.12+.88*P.thr*P.rpm)*(P.rpm*.6+.4),ue,pe),pe.update(P,De==="ride"||ii>0,i,{helmet:si===2&&De==="ride",cam:ue.position,yaw:Math.atan2(-(P.x-ue.position.x),-(P.z-ue.position.z)),cars:vr,cows:Ne.cows,boxes:Ne.boxes})}function hg(i){if(requestAnimationFrame(hg),window.__hold)return;let t=(i-K0)/1e3;K0=i;let e=mt(t,.001,.05);t<.2&&(ah=ah*.97+t*.03,ah>.027&&Ro>.75&&De==="ride"&&(Ro=Math.max(.75,Ro-.15),ai.setPixelRatio(Ro),cd(),ah=.016)),lg(e),ai.render(ri,ue)}window.__sm={get B(){return P},get world(){return Ne},get leute(){return Xn},getBike:uh,scene:ri,cam:ue,renderer:ai,save:ht,T:qn,ready:$0,ride:wi,garage:ko,select:Bo,tick:lg,set in(i){sd=i},set cam2(i){si=i},get mode(){return De},sound:pe};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
