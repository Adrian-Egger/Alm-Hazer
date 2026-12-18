(()=>{var ui={rr555:["Beta RR 125 2T","555 \xB7 Carbon","Beta-RR-555-Carbon","hornisse","Rotes Hexagon Angel Eye, Carbonbirne, kurzer D\xE4mpfer und geteilte Felgen."],rr50:["Beta RR 50","Track \xB7 Original","Beta-RR-50-Track-Original","hornisse","Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf."],radical:["Beta RR 50","Radical Upper Chrome","Beta-RR-50-Track-Radical-Upper-Chrome","hornisse","Verchromter Upper und Carbon-Endtopf. Dreht oben raus l\xE4nger."],voca:["Beta RR 50","VOCA Lower Titan","Beta-RR-50-Track-Voca-Lower","hornisse","Tiefer Titankr\xFCmmer mit blauen Schwei\xDFn\xE4hten und rotem VOCA-Endtopf."],rr125:["Beta RR 125 4T","Wei\xDF \xB7 Serie","Beta-RR-125-Weiss-Serie","gams","Viertakter in Wei\xDF und Rot mit Gussfelgen und Serienanlage."],rr125fmf:["Beta RR 125 4T","Wei\xDF \xB7 Titan + FMF","Beta-RR-125-Weiss-Titan-FMF","gams","Polierter Titankr\xFCmmer und blauer FMF-Endtopf."],puch:["Puch Turbo","Serie","Puch-Turbo-Serie","gelse","Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch."],puchti:["Puch Turbo","Titan Sport","Puch-Turbo-Zweitakt","gelse","Zweitakter mit geschwei\xDFter Titanbirne und mehr Durchzug."],yz429:["Yamaha YZ450F","429 \xB7 Serie","YZ450F-429-Serie","lawine","Blaue 429 mit goldener Gabel und Serienauspuff."],yzfmf:["Yamaha YZ450F","429 \xB7 Titan + FMF","YZ450F-429-Titan-FMF","lawine","Startnummer 429, Titananlage und FMF Factory 4.1."],ruby:["KTM 500 EXC","Ruby \xB7 DBR Titan","EXC-500-Supermoto-v04","foehn","Rotes Chromdekor, geschwei\xDFter DBR-Titankr\xFCmmer und FMF."],midnight:["KTM 500 EXC","Midnight","EXC-500-Supermoto-Midnight","foehn","Dunkles Dekor und blaue Sitzbank auf der 500er."],factory:["KTM 500 EXC","Factory","EXC-500-Supermoto-Factory","foehn","Schwarz und Orange im Factory-Dekor."],classic:["KTM 500 EXC","Classic","EXC-500-Supermoto-Classic","foehn","Klassische orange Verkleidung mit hellem Tank."]},hi=i=>ui[i]?.[3]||i,bh=i=>hi(i)==="gelse"?"gelse50":hi(i);function Id(i){for(let[t,[e,n,s,r,a]]of Object.entries(ui)){let o=r==="gelse",c=s.startsWith("Beta"),l=r==="hornisse"&&t!=="rr555",h=o?1.136:c?1.425:1.489,u=i[t]={...i[r],base:r,name:e,variant:n,txt:a,s:h/1.485,r:o?.258:c?.307:.312,rf:o?.258:c?.304:.3,grip:o?[.275,1.027,-.288]:[.338,1.158,c?-.264:-.296],ft:o?[.177,.26,.064]:[.166,.424,.141],sit:o?[-.166,.084,.13]:c?[-.042,.022,-.025]:r==="lawine"?[-.028,.01,-.025]:[.008,.015,-.02],tail:o?[[-.43,.23],[-.377,.49]]:c&&t!=="rr555"?[[-.395,.41],[-.298,.65]]:[[-.3,.65]]};l&&Object.assign(u,{pop:9.4,typ:"Zweitakt \xB7 50 cm\xB3",slip:.42}),t==="rr50"&&(delete u.pb,u.slip=.36),t==="rr555"&&Object.assign(u,{typ:"Zweitakt \xB7 125 cm\xB3",angelEye:!0})}}function Ld(i){let t=hi(i),e=t==="gelse",n=t==="lawine",s=t==="foehn",r=["classic","factory"].includes(i),a=i==="midnight",o=r?"#ff6000":n?"#214de6":a?"#f2f2f2":"#ee1222";return{main:e?"#ebe4d4":t==="gams"?"#fcfcff":a?"#161f35":r?"#ff6000":n?"#234dd2":"#111216",acc:o,seat:e?"#131418":a?"#203779":t==="gams"||t==="hornisse"?"#eb1023":"#19191e",rim:e?"#c3c6c7":"#14161b",suit:e?"#263049":a?"#203777":o}}function Nd(i,t,e,n){if(!i.trim){let s=i.trim=[];i.m.traverse(r=>{if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,""),o=(r.parent?.name||"")+" "+r.name,c;if(/Sella|Sattel|Kunstleder/.test(a)?c="seat":a.includes("Felge")||a==="Leichtmetall"?c="rim":/Elfenbein|Midnight|Racing Orange/.test(a)?c="main":/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(a)?c="acc":a.includes("Yamaha \u2022 Racing Blue")?c=/13/.test(o)?"acc":"main":/11|13|15|16/.test(o)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(a)&&(c="main"),!c)return;let l=r.material=r.material.clone();s.push({m:l,area:c,color:l.color.clone(),rough:l.roughness,metal:l.metalness,coat:l.clearcoat})})}for(let{m:s,area:r,color:a,rough:o,metal:c,coat:l}of i.trim){e[r]===t[r]?s.color.copy(a):s.color.set(e[r]);let h=e.fin==="matt",u=e.fin==="metallic";s.roughness=h?.88:u?.28:o,s.metalness=h?0:u?.72:c,l!==void 0&&(s.clearcoat=n&&!h?u?1:l:0)}}var qo={key:"dbr",name:"DBR Titan + FMF",price:1350},Sg={puchti:{key:"puchti",name:"Titan Sport",price:350},radical:{key:"radical",name:"Radical Upper Chrome",price:450},voca:{key:"voca",name:"VOCA Lower Titan",price:650},rr125fmf:{key:"rr125fmf",name:"Titan + FMF",price:850},yzfmf:{key:"yzfmf",name:"Titan + FMF",price:1150},ruby:qo,midnight:qo,factory:qo,classic:qo};function ks(i,t){let e=Sg[t];return e&&!i.exhausts?.[e.key]?e:null}function Dd(i,t){let e=ks(i,t);return!e||!Number.isFinite(i.coins)||i.coins<e.price?!1:(i.exhausts||={},i.coins-=e.price,i.exhausts[e.key]=!0,!0)}function Fd(i,t){i.distanceCredit=(i.distanceCredit||0)+t;let e=Math.floor(i.distanceCredit/250);return i.distanceCredit-=e*250,10*e}function Ti(i,t,e,n,s){return{kg:i,area:t,gears:e,eta:n,points:s}}var wg={puch:Ti(56,.59,[25,45],.88,[[1e3,1.5],[2400,2.95],[3500,3.55],[4600,3.21],[5200,2.55]]),puchti:Ti(55,.59,[31,56],.88,[[1100,1.4],[2700,2.8],[4450,3.9],[5700,3.65],[6500,2.8]]),rr50:Ti(93,.545,[17,24,31,37,42,45],.9,[[1250,.75],[3e3,1.42],[4600,1.96],[6e3,1.78],[6700,1.56]]),radical:Ti(92,.59,[27,39,50,62,72,83],.91,[[1450,1.1],[4300,2.7],[6700,3.65],[8200,5.25],[9500,5.05],[10900,3.8]]),voca:Ti(92,.59,[29,42,54,67,78,90],.91,[[1450,1],[4400,2.4],[7200,3.35],[9e3,5.55],[10500,5.15],[11800,3.6]]),rr125:Ti(112,.55,[37,54,71,87,101,115],.91,[[1500,5.4],[4e3,8.5],[6200,10.6],[8e3,12],[9600,11],[11e3,8.6]]),rr555:Ti(105,.59,[51,71,90,110,128,148],1,[[1550,3.9],[4200,6.6],[6600,9.1],[8050,15.7],[9900,20.6],[11e3,20.33],[12100,13.8]]),yz429:Ti(111,.61,[65,88,111,135,162],1,[[1800,21],[3400,33],[5100,40.5],[7200,45.83],[8650,44.5],[9600,41.02],[10800,32]]),exc:Ti(118,.59,[59,84,107,131,155,183],1,[[1550,28.7],[3200,45.2],[5e3,51.5],[7e3,54.3],[8200,49.2],[9450,37.5]]),krampus:Ti(111,.6,[54,78,98,118,138,159],1,[[1300,11],[3100,18],[4900,22],[6500,35],[7400,39.3],[8250,35.5],[9300,22]])},Eg={gelse:["puch",1.045],gams:["rr125",.97],hornisse:["rr555",.96],lawine:["yz429",.98],foehn:["exc",1],ruby:["exc",1.055],midnight:["exc",1.055],factory:["exc",1.055],classic:["exc",1.055],yzfmf:["yz429",1.035],rr125fmf:["rr125",1.035]},Ud=Math.PI/30,Od=.015*9.81;function Tg(i,t){let e=i.curve;for(let n=1;n<e.length;n++){let[s,r]=e[n],[a,o]=e[n-1];if(t<=s)return o+(r-o)*Math.max(0,(t-a)/(s-a))}return e.at(-1)[1]}function Sh(i,t,e){return Tg(i,e)*i.pull[t]}function Ag(i){let t=i.g.length-1,e=i.g[t],n=s=>Od+i.c*s*s+(i.knob?.25:0);for(let s=1e3;s>0;s--){let r=e*s/1e3;if(Sh(i,t,i.limit*s/1e3)>=n(r))return Math.round(r*3.6)}return 0}function Yo(i,t,e,n=!1){let[s,r]=Eg[i]||[i,1],a=wg[s],o=a.kg+80,c=t.ritz==="K"?.91:t.ritz==="L"?1.08:1,l=s==="puch"||s==="puchti",h=l?{S:1,A:1.26,B:1.47,C:1.7}[t.kit]||1:t.kit==="A"?1.035:1,u=a.points.map(([v,P],C)=>[Math.round(v*h),P*r*e/h*(t.hdr==="B"&&C<a.points.length-2?1.035:1)]),f=l?{A:4,B:6}[t.gang]:0,d=a.gears.at(-1)*(f===6?1.45:1.25),m=f===6?.36:.42,x=f?Array.from({length:f},(v,P)=>d*m**((f-1-P)/(f-1))):a.gears,p=u.at(-1)[0],g=x.map(v=>v*c*h/3.6),M=.5*1.225*a.area/o,w=g.map(v=>Ud*p*a.eta/(o*v)),[b,A]=u.reduce((v,P)=>P[1]>v[1]?P:v),T=Math.max(...u.map(([v,P])=>v*P*Ud)),_={curve:u,limit:p,mass:o,c:M,g,pull:w,torque:A,rpmPeak:b,rolling:Od,knob:n,idle:u[0][0]/p,p:T*a.eta/o,ps:Math.round(T/73.549875)/10,a:Math.min(11.5,w[0]*A),red:p.toLocaleString("de-AT")};return _.vmax=Ag(_),_}function Ko(i,t,e,n=!1){if(!(e&&!i.crash&&(n||i.rpm>=.984)&&i.thr>.56&&i.shift<=0)){i.cutTimer=0,i.cut=!1;return}i.cutTimer<=0&&(i.cutTimer=.112,i.cutCount++),i.cut=i.cutTimer>.064,i.cutTimer-=t}var Rp=0,hu=1,Cp=2;var ar=1,Pp=2,ra=3,ei=0,_n=1,Le=2,or=0,aa=1,ho=2,uu=3,fu=4,Yc=5;var cr=100,Ip=101,Lp=102,Np=103,Dp=104,Fp=200,Kc=201,Up=202,Op=203,du=204,uo=205,zp=206,Bp=207,kp=208,Hp=209,Gp=210,Vp=211,Wp=212,Xp=213,qp=214,bc=0,Sc=1,wc=2,Xr=3,Ec=4,Tc=5,Ac=6,Rc=7,pu=0,Yp=1,Kp=2,Ni=0,mu=1,gu=2,xu=3,fo=4,_u=5,yu=6,Mu=7,Jh="attached",Zp="detached",vu=300,lr=301,oa=302,Zc=303,$c=304,ti=1e3,Nn=1001,qr=1002,Qe=1003,Jc=1004;var hr=1005;var tn=1006,ca=1007;var Un=1008;var On=1009,bu=1010,Su=1011,la=1012,jc=1013,gi=1014,Xn=1015,xi=1016,Qc=1017,tl=1018,ur=1020,wu=35902,Eu=35899,Tu=1021,Au=1022,ni=1023,Zi=1026,as=1027,el=1028,nl=1029,Es=1030,il=1031;var sl=1033,po=33776,mo=33777,go=33778,xo=33779,rl=35840,al=35841,ol=35842,cl=35843,ll=36196,hl=37492,ul=37496,fl=37488,dl=37489,_o=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,yl=37812,Ml=37813,vl=37814,bl=37815,Sl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Nl=36284,yo=36285,Dl=36286;var qs=2300,Ys=2301,Mc=2302,jh=2303,Qh=2400,tu=2401,eu=2402,$p=2500;var Ru=0,Mo=1,ha=2,Jp=3200;var Fl=0,jp=1,os="",Ke="srgb",Cn="srgb-linear",Va="linear",Ce="srgb";var vc=7680;var Qp=519,tm=512,em=513,nm=514,Cu=515,im=516,sm=517,Pu=518,Iu=519,Lu=35044;var Nu="300 es",Qn=2e3,Yr=2001;function Rg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=Kr("canvas");return i.style.display="block",i}var zd={},Zr=null;function Wa(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function am(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=am(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=am(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xs(...i){let t=i.join(" ");t in zd||(zd[t]=!0,Kt(...i))}function om(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cm={[bc]:bc,[wc]:Ac,[Ec]:Ec,[Xr]:Tc,[Sc]:Sc,[Ac]:wc,[Rc]:Rc,[Tc]:Xr},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Ha=Math.PI/180,Ks=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function Pg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ig(i,t,e){return i!==t?(e-i)/(t-i):0}function Ga(i,t,e){return(1-e)*i+e*t}function Lg(i,t,e,n){return Ga(i,t,1-Math.exp(-e*n))}function Ng(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Og(i,t){return i+Math.random()*(t-i)}function zg(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(Bd=i);let t=Bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kg(i){return i*Ha}function Hg(i){return i*Ks}function Gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ou(i,t){if(t.constructor===Float32Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ol={DEG2RAD:Ha,RAD2DEG:Ks,generateUUID:Di,clamp:fe,euclideanModulo:Du,mapLinear:Pg,inverseLerp:Ig,lerp:Ga,damp:Lg,pingpong:Ng,smoothstep:Dg,smootherstep:Fg,randInt:Ug,randFloat:Og,randFloatSpread:zg,seededRandom:Bg,degToRad:kg,radToDeg:Hg,isPowerOfTwo:Gg,ceilPowerOfTwo:Vg,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Wg,normalize:Ou,denormalize:Uu},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let M=Math.acos(p),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,c=c*g+f*o,l=l*g+d*o,h=h*g+m*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+m*o,u=u*g+x*o;let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new H,kd=new He,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],w=s[4],b=s[7],A=s[2],T=s[5],_=s[8];return r[0]=a*x+o*M+c*A,r[3]=a*p+o*w+c*T,r[6]=a*g+o*b+c*_,r[1]=l*x+h*M+u*A,r[4]=l*p+h*w+u*T,r[7]=l*g+h*b+u*_,r[2]=f*x+d*M+m*A,r[5]=f*p+d*w+m*T,r[8]=f*g+d*b+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new ie,Hd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xg(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var pe=Xg();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,Cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pr===void 0&&(Pr=Kr("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qg=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Yg=0,Ah=new H,ln=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=tn,a=Un,o=ni,c=On,l=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Di(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=vu;ln.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(d+1)/2,A=(g+1)/2,T=(h+f)/4,_=(u+x)/4,v=(m+p)/4;return w>b&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=_/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Pc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xa=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,p)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),a=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,Zg)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),fs.crossVectors(n,kn),fs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),fs.crossVectors(n,kn)),fs.normalize(),Zo.crossVectors(kn,fs),s[0]=fs.x,s[4]=Zo.x,s[8]=kn.x,s[1]=fs.y,s[5]=Zo.y,s[9]=kn.y,s[2]=fs.z,s[6]=Zo.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],w=n[7],b=n[11],A=n[15],T=s[0],_=s[4],v=s[8],P=s[12],C=s[1],N=s[5],z=s[9],J=s[13],D=s[2],K=s[6],nt=s[10],st=s[14],pt=s[3],$=s[7],Z=s[11],ut=s[15];return r[0]=a*T+o*C+c*D+l*pt,r[4]=a*_+o*N+c*K+l*$,r[8]=a*v+o*z+c*nt+l*Z,r[12]=a*P+o*J+c*st+l*ut,r[1]=h*T+u*C+f*D+d*pt,r[5]=h*_+u*N+f*K+d*$,r[9]=h*v+u*z+f*nt+d*Z,r[13]=h*P+u*J+f*st+d*ut,r[2]=m*T+x*C+p*D+g*pt,r[6]=m*_+x*N+p*K+g*$,r[10]=m*v+x*z+p*nt+g*Z,r[14]=m*P+x*J+p*st+g*ut,r[3]=M*T+w*C+b*D+A*pt,r[7]=M*_+w*N+b*K+A*$,r[11]=M*v+w*z+b*nt+A*Z,r[15]=M*P+w*J+b*st+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],M=c*d-l*f,w=o*d-l*u,b=o*f-c*u,A=a*d-l*h,T=a*f-c*h,_=a*u-o*h;return e*(x*M-p*w+g*b)-n*(m*M-p*A+g*T)+s*(m*w-x*A+g*_)-r*(m*b-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=e*o-n*a,w=e*c-s*a,b=e*l-r*a,A=n*c-s*o,T=n*l-r*o,_=s*l-r*c,v=h*x-u*m,P=h*p-f*m,C=h*g-d*m,N=u*p-f*x,z=u*g-d*x,J=f*g-d*p,D=M*J-w*z+b*N+A*C-T*P+_*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/D;return t[0]=(o*J-c*z+l*N)*K,t[1]=(s*z-n*J-r*N)*K,t[2]=(x*_-p*T+g*A)*K,t[3]=(f*T-u*_-d*A)*K,t[4]=(c*C-a*J-l*P)*K,t[5]=(e*J-s*C+r*P)*K,t[6]=(p*b-m*_-g*w)*K,t[7]=(h*_-f*b+d*w)*K,t[8]=(a*z-o*C+l*v)*K,t[9]=(n*C-e*z-r*v)*K,t[10]=(m*T-x*b+g*M)*K,t[11]=(u*b-h*T-d*M)*K,t[12]=(o*P-a*N-c*v)*K,t[13]=(e*N-n*P+s*v)*K,t[14]=(x*w-m*A-p*M)*K,t[15]=(h*A-u*w+f*M)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,p=a*u,g=o*u,M=c*l,w=c*h,b=c*u,A=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*A,s[1]=(d+b)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(f+g))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(m+w)*_,s[9]=(p-M)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let l=1/a,h=1/o,u=1/c;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Yr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Yr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ir=new H,fi=new Vt,Kg=new H(0,0,0),Zg=new H(1,1,1),fs=new H,Zo=new H,kn=new H,Vd=new Vt,Wd=new He,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$g=0,Xd=new H,Lr=new He,Gi=new Vt,$o=new H,La=new H,Jg=new H,jg=new He,qd=new H(1,0,0),Yd=new H(0,1,0),Kd=new H(0,0,1),Zd={type:"added"},Qg={type:"removed"},Nr={type:"childadded",child:null},Rh={type:"childremoved",child:null},Ae=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new pn,n=new He,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ie}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(La,$o,this.up):Gi.lookAt($o,La,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qg),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,Jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new H(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},tx={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Du(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ch(a,r,t+1/3),this.g=Ch(a,r,t),this.b=Ch(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return pe.workingToColorSpace(Sn.copy(this),t),Math.round(fe(Sn.r*255,0,255))*65536+Math.round(fe(Sn.g*255,0,255))*256+Math.round(fe(Sn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Ke){pe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Jo);let n=Ga(ds.h,Jo.h,e),s=Ga(ds.s,Jo.s,e),r=Ga(ds.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new It;It.NAMES=lm;var qa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new H,Vi=new H,Ph=new H,Wi=new H,Dr=new H,Fr=new H,$d=new H,Ih=new H,Lh=new H,Nh=new H,Dh=new Ie,Fh=new Ie,Uh=new Ie,_s=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Vi.subVectors(n,e),Ph.subVectors(t,e);let a=di.dot(di),o=di.dot(Vi),c=di.dot(Ph),l=Vi.dot(Vi),h=Vi.dot(Ph),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(a,Wi.y),c.addScaledVector(o,Wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dh.setScalar(0),Fh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Fh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Fh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Vi.subVectors(t,e),di.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Fr.subVectors(r,n),Ih.subVectors(t,n);let c=Dr.dot(Ih),l=Fr.dot(Ih);if(c<=0&&l<=0)return e.copy(n);Lh.subVectors(t,s);let h=Dr.dot(Lh),u=Fr.dot(Lh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Dr,a);Nh.subVectors(t,r);let d=Dr.dot(Nh),m=Fr.dot(Nh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Fr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return $d.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector($d,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(Dr,a).addScaledVector(Fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Na),Qo.subVectors(this.max,Na),Ur.subVectors(t.a,Na),Or.subVectors(t.b,Na),zr.subVectors(t.c,Na),ps.subVectors(Or,Ur),ms.subVectors(zr,Or),Hs.subVectors(Ur,zr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Hs.z,Hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Hs.z,0,-Hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Hs.y,Hs.x,0];return!Oh(e,Ur,Or,zr,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Oh(e,Ur,Or,zr,Qo))?!1:(tc.crossVectors(ps,ms),e=[tc.x,tc.y,tc.z],Oh(e,Ur,Or,zr,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,jo=new Vn,Ur=new H,Or=new H,zr=new H,ps=new H,ms=new H,Hs=new H,Na=new H,Qo=new H,tc=new H,Gs=new H;function Oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var rn=new H,ec=new Jt,ex=0,ne=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Ya=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ka=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},nx=new Vn,Da=new H,zh=new H,wn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Da,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(zh)),this.expandByPoint(Da.copy(t.center).sub(zh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ix=0,jn=new Vt,Bh=new Ae,Br=new H,Hn=new Vn,Fa=new Vn,dn=new H,le=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rg(t)?Ka:Ya)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Hn.min,Fa.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,Fa.max),Hn.expandByPoint(dn)):(Hn.expandByPoint(Fa.min),Hn.expandByPoint(Fa.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)dn.fromBufferAttribute(o,l),c&&(Br.fromBufferAttribute(t,l),dn.add(Br)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new H,c[P]=new H;let h=new H,u=new H,f=new H,d=new Jt,m=new Jt,x=new Jt,p=new H,g=new H;function M(P,C,N){l[P]=l[C]=l[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),o[P].add(p),o[C].add(p),o[N].add(p),c[P].add(g),c[C].add(g),c[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,C=w.length;P<C;++P){let N=w[P],z=N.start,J=N.count;for(let D=z,K=z+J;D<K;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new H,A=new H,T=new H,_=new H;function v(P){T.fromBufferAttribute(s,P),_.copy(T);let C=o[P];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(_,C);let z=A.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,z)}for(let P=0,C=n.count;P<C;++P)l[P]&&v(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new ne(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new H,ta=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ul(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.data.array)}},kh=new H,sx=new H,rx=new ie,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kh.subVectors(n,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rx.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ax=0,Dn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=aa,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=uo,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new H,Hh=new H,nc=new H,ic=new H,ys=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hh.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),ic.copy(this.origin).sub(Hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nc),o=ic.dot(this.direction),c=-ic.dot(nc),l=ic.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hh).addScaledVector(nc,f),d}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,b=Math.abs(c),A=Math.abs(l),T=Math.abs(h),_,v,P,C,N,z,J,D,K,nt,st,pt;if(b>=A&&b>=T?(P=c,z=u,K=m,pt=g,c>=0?(_=l,v=h,C=f,N=d,J=x,D=p,nt=M,st=w):(_=h,v=l,C=d,N=f,J=p,D=x,nt=w,st=M)):A>=T?(P=l,z=f,K=x,pt=M,l>=0?(_=h,v=c,C=d,N=u,J=p,D=m,nt=w,st=g):(_=c,v=h,C=u,N=d,J=m,D=p,nt=g,st=w)):(P=h,z=d,K=p,pt=w,h>=0?(_=c,v=l,C=u,N=f,J=m,D=x,nt=g,st=M):(_=l,v=c,C=f,N=u,J=x,D=m,nt=M,st=g)),P===0)return null;let $=_/P,Z=v/P,ut=1/P,bt=C-$*z,Ft=N-Z*z,ht=J-$*K,St=D-Z*K,At=nt-$*pt,Ut=st-Z*pt,Mt=At*St-Ut*ht,Pt=bt*Ut-Ft*At,Gt=ht*Ft-St*bt;if(s){if(Mt<0||Pt<0||Gt<0)return null}else if((Mt<0||Pt<0||Gt<0)&&(Mt>0||Pt>0||Gt>0))return null;let Bt=Mt+Pt+Gt;if(Bt===0)return null;let he=ut*(Mt*z+Pt*K+Gt*pt);return(Bt>0?he<0:he>0)?null:this.at(he/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new Vt,Vs=new ys,sc=new wn,Qd=new H,rc=new H,ac=new H,oc=new H,Gh=new H,cc=new H,tp=new H,lc=new H,Qt=class extends Ae{constructor(t=new le,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){cc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Gh.fromBufferAttribute(u,t),a?cc.addScaledVector(Gh,h):cc.addScaledVector(Gh.sub(e),h))}e.add(cc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(sc.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(sc,Qd)===null||Vs.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,A=w;b<A;b+=3){let T=o.getX(b),_=o.getX(b+1),v=o.getX(b+2);s=hc(this,g,t,n,l,h,u,T,_,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=hc(this,a,t,n,l,h,u,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],M=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let b=M,A=w;b<A;b+=3){let T=b,_=b+1,v=b+2;s=hc(this,g,t,n,l,h,u,T,_,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let M=p,w=p+1,b=p+2;s=hc(this,a,t,n,l,h,u,M,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ox(i,t,e,n,s,r,a,o){let c;if(t.side===_n?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ei,o),c===null)return null;lc.copy(o),lc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lc);return l<e.near||l>e.far?null:{distance:l,point:lc.clone(),object:i}}function hc(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,rc),i.getVertexPosition(c,ac),i.getVertexPosition(l,oc);let h=ox(i,t,e,n,rc,ac,oc,tp);if(h){let u=new H;_s.getBarycoord(tp,rc,ac,oc,u),s&&(h.uv=_s.getInterpolatedAttribute(s,o,c,l,u,new Jt)),r&&(h.uv1=_s.getInterpolatedAttribute(r,o,c,l,u,new Jt)),a&&(h.normal=_s.getInterpolatedAttribute(a,o,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new H,materialIndex:0};_s.getNormal(rc,ac,oc,f.normal),h.face=f,h.barycoord=u}return h}var Ua=new Ie,ep=new Ie,np=new Ie,cx=new Ie,ip=new Vt,uc=new H,Vh=new wn,sp=new Vt,Wh=new ys,$i=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uc),this.boundingSphere.expandByPoint(uc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),t.ray.intersectsSphere(Vh)!==!1&&(sp.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(sp),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Wh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ep.fromBufferAttribute(s.attributes.skinIndex,t),np.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ua.copy(e),e.set(0,0,0,0)):(Ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=np.getComponent(r);if(a!==0){let o=ep.getComponent(r);ip.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(cx.copy(Ua).applyMatrix4(ip),a)}}return e.isVector4&&(e.w=Ua.w),e.applyMatrix4(this.bindMatrixInverse)}},Pi=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ms=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Qe,h=Qe,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new Vt,lx=new Vt,Ji=class i{constructor(t=[],e=[]){this.uuid=Di(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:lx;rp.multiplyMatrices(o,e[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ms(e,t,t,ni,Xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Kt("Skeleton: No bone found with UUID:",r),a=new Pi),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Wn=class extends ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new Vt,ap=new Vt,fc=[],op=new Vn,hx=new Vt,Oa=new Qt,za=new wn,Pn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),op.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),za.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),ap.multiplyMatrices(n,kr),Oa.matrixWorld=ap,Oa.raycast(t,fc);for(let a=0,o=fc.length;a<o;a++){let c=fc[a];c.instanceId=r,c.object=this,e.push(c)}fc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,el,Xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new wn,ux=new Jt(.5,.5),dc=new H,vs=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,d-h,g-m,A-M).normalize(),s[1].setComponents(l+a,d+h,g+m,A+M).normalize(),s[2].setComponents(l+o,d+u,g+x,A+w).normalize(),s[3].setComponents(l-o,d-u,g-x,A-w).normalize(),n)s[4].setComponents(c,f,p,b).normalize(),s[5].setComponents(l-c,d-f,g-p,A-b).normalize();else if(s[4].setComponents(l-c,d-f,g-p,A-b).normalize(),e===Qn)s[5].setComponents(l+c,d+f,g+p,A+b).normalize();else if(e===Yr)s[5].setComponents(c,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=ux.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(dc.x=s.normal.x>0?t.max.x:t.min.x,dc.y=s.normal.y>0?t.max.y:t.min.y,dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Vt,Lc=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var bs=class extends Dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nc=new H,Dc=new H,lp=new Vt,Ba=new ys,pc=new wn,Xh=new H,hp=new H,$s=class extends Ae{constructor(t=new le,e=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nc.fromBufferAttribute(e,s-1),Dc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nc.distanceTo(Dc);t.setAttribute("lineDistance",new qt(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,t.ray.intersectsSphere(pc)===!1)return;lp.copy(s).invert(),Ba.copy(t.ray).applyMatrix4(lp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),M=h.getX(x+1),w=mc(this,t,Ba,c,g,M,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=mc(this,t,Ba,c,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=l){let g=mc(this,t,Ba,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=mc(this,t,Ba,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Nc.fromBufferAttribute(o,s),Dc.fromBufferAttribute(o,r),e.distanceSqToSegment(Nc,Dc,Xh,hp)>n)return;Xh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xh);if(!(l<t.near||l>t.far))return{distance:l,point:hp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var up=new H,fp=new H,Js=class extends $s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)up.fromBufferAttribute(e,s),fp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+up.distanceTo(fp);t.setAttribute("lineDistance",new qt(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends $s{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ea=class extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dp=new Vt,nu=new ys,gc=new wn,xc=new H,js=class extends Ae{constructor(t=new le,e=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,t.ray.intersectsSphere(gc)===!1)return;dp.copy(s).invert(),nu.copy(t.ray).applyMatrix4(dp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let p=l.getX(m);xc.fromBufferAttribute(u,p),pp(xc,p,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)xc.fromBufferAttribute(u,m),pp(xc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pp(i,t,e,n,s,r,a){let o=nu.distanceSqToPoint(i);if(o<e){let c=new H;nu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var $a=class extends ln{constructor(t=[],e=lr,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qs=class extends ln{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends ln{constructor(t,e,n=gi,s,r,a,o=Qe,c=Qe,l,h=Zi,u=1){if(h!==Zi&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ja=class extends ji{constructor(t,e=gi,n=lr,s,r,a=Qe,o=Qe,c,l=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ja=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function m(x,p,g,M,w,b,A,T,_,v,P){let C=b/_,N=A/v,z=b/2,J=A/2,D=T/2,K=_+1,nt=v+1,st=0,pt=0,$=new H;for(let Z=0;Z<nt;Z++){let ut=Z*N-J;for(let bt=0;bt<K;bt++){let Ft=bt*C-z;$[x]=Ft*M,$[p]=ut*w,$[g]=D,l.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(bt/_),u.push(1-Z/v),st+=1}}for(let Z=0;Z<v;Z++)for(let ut=0;ut<_;ut++){let bt=f+ut+K*Z,Ft=f+ut+K*(Z+1),ht=f+(ut+1)+K*(Z+1),St=f+(ut+1)+K*Z;c.push(bt,Ft,St),c.push(Ft,ht,St),pt+=6}o.addGroup(d,pt,P),d+=pt,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qa=class i extends le{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,x=s+1,p=new H,g=new H;for(let M=0;M<=m;M++){let w=0,b=0,A=0,T=0;if(M<=n){let P=M/n,C=P*Math.PI/2;b=-h-t*Math.cos(C),A=t*Math.sin(C),T=-t*Math.cos(C),w=P*u}else if(M<=n+r){let P=(M-n)/r;b=-h+P*e,A=t,T=0,w=u+P*f}else{let P=(M-n-r)/n,C=P*Math.PI/2;b=h+t*Math.sin(C),A=t*Math.cos(C),T=t*Math.sin(C),w=u+f+P*u}let _=Math.max(0,Math.min(1,w/d)),v=0;M===0?v=.5/s:M===m&&(v=-.5/s);for(let P=0;P<=s;P++){let C=P/s,N=C*Math.PI*2,z=Math.sin(N),J=Math.cos(N);g.x=-A*J,g.y=b,g.z=A*z,o.push(g.x,g.y,g.z),p.set(-A*J,T,A*z),p.normalize(),c.push(p.x,p.y,p.z),l.push(C+v,_)}if(M>0){let P=(M-1)*x;for(let C=0;C<s;C++){let N=P+C,z=P+C+1,J=M*x+C,D=M*x+C+1;a.push(N,z,J),a.push(z,D,J)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qi=class i extends le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,h=new Jt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function M(){let b=new H,A=new H,T=0,_=(e-t)/n;for(let v=0;v<=r;v++){let P=[],C=v/r,N=C*(e-t)+t;for(let z=0;z<=s;z++){let J=z/s,D=J*c+o,K=Math.sin(D),nt=Math.cos(D);A.x=N*K,A.y=-C*n+p,A.z=N*nt,u.push(A.x,A.y,A.z),b.set(K,_,nt).normalize(),f.push(b.x,b.y,b.z),d.push(J,1-C),P.push(m++)}x.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let C=x[P][v],N=x[P+1][v],z=x[P+1][v+1],J=x[P][v+1];(t>0||P!==0)&&(h.push(C,N,J),T+=3),(e>0||P!==r-1)&&(h.push(N,z,J),T+=3)}l.addGroup(g,T,0),g+=T}function w(b){let A=m,T=new Jt,_=new H,v=0,P=b===!0?t:e,C=b===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let N=m;for(let z=0;z<=s;z++){let D=z/s*c+o,K=Math.cos(D),nt=Math.sin(D);_.x=P*nt,_.y=p*C,_.z=P*K,u.push(_.x,_.y,_.z),f.push(0,C,0),T.x=K*.5+.5,T.y=nt*.5*C+.5,d.push(T.x,T.y),m++}for(let z=0;z<s;z++){let J=A+z,D=N+z;b===!0?h.push(D,D+1,J):h.push(D+1,D,J),v+=3}l.addGroup(g,v,b===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Jt:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,c=new Vt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function zu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mp=new H,gp=new H,qh=new zu,Yh=new zu,Kh=new zu,to=class extends Fc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(gp.subVectors(s[0],s[1]).add(s[0]),l=gp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),qh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,p),Yh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,p),Kh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(qh.calc(c),Yh.calc(c),Kh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var tr=class i extends le{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new H,f=new Jt,d=new H,m=new H,x=new H,p=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){let w=n+M*h*s,b=Math.sin(w),A=Math.cos(w);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),o.push(f.x,f.y);let _=c[3*T+0]*b,v=c[3*T+1],P=c[3*T+0]*A;l.push(_,v,P)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let b=w+M*t.length,A=b,T=b+t.length,_=b+t.length+1,v=b+1;r.push(A,T,v),r.push(_,v,T)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var an=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let M=g*f-a;for(let w=0;w<l;w++){let b=w*u-r;m.push(b,-M,0),x.push(0,0,1),p.push(w/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){let w=M+l*g,b=M+l*(g+1),A=M+1+l*(g+1),T=M+1+l*g;d.push(w,b,T),d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends le{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new H,m=new Jt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let M=g+p,w=M,b=M+n+1,A=M+n+2,T=M+1;o.push(w,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ss=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new H,f=new H,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let M=[],w=g/n,b=a+w*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A),_=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let P=v/e,C=s+P*r;u.x=-T*Math.cos(C),u.y=A,u.z=T*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+_,1-w),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let w=h[g][M+1],b=h[g][M],A=h[g+1][M],T=h[g+1][M+1];(g!==0||a>0)&&d.push(w,b,T),(g!==n-1||c<Math.PI)&&d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ts=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new H,d=new H,m=new H;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,b=(s+1)*x+p;c.push(g,M,b),c.push(M,w,b)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xp(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var hm={clone:fr,merge:Tn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uc=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ce=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xn=class extends ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Oc=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function mx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function _p(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function gx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=t,o=2*e-n;break;case eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:a=t,c=2*n-e;break;case eu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-d)*p+(1.5+d)*x+.5*m,b=d*p-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+M*a[l+A]+w*a[c+A]+b*a[u+A];return r}},kc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Hc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gc=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[l+m],p=a[c+m],g=d*f+m*2,M=u[g],w=u[g+1],b=t*f+m*2,A=h[b],T=h[b+1],_=_x(n,e,M,A,s);r[m]=um(_,x,w,T,p)}return r}};function um(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _x(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=um(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=xx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ys:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return Mc;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Cg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Ys;var es=class extends Fn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=qs;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="color";var ns=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ns.prototype.ValueTypeName="number";var Vc=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)He.slerpFlat(r,0,a,l-o,a,l,c);return r}},is=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=qs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};ws.prototype.ValueTypeName="vector";var no=class{constructor(t="",e=-1,n=[],s=$p){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Mx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=mx(c);c=_p(c,1,h),l=_p(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ns(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function yx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return eo;case"quaternion":return is;case"bool":case"boolean":return es;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Mx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=yx(i.type);if(i.times===void 0){let n=[],s=[];gx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),ka(i.settings)&&(e.settings={inTangents:xs(i.settings.inTangents,Float32Array),outTangents:xs(i.settings.outTangents,Float32Array)}),e}var Ri={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(vp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new Wc,Li=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},iu=class extends Error{constructor(t,e){super(t),this.response=e}},na=class extends Li{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ri.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Yi[t]!==void 0){Yi[t].push({onLoad:e,onProgress:n,onError:s});return}Yi[t]=[],Yi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Yi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){M();function M(){u.read().then(({done:w,value:b})=>{if(w)g.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,_=h.length;T<_;T++){let v=h[T];v.onProgress&&v.onProgress(A)}g.enqueue(b),M()}},w=>{g.error(w)})}}});return new Response(p)}else throw new iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ri.add(`file:${t}`,l);let h=Yi[t];delete Yi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Yi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Yi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hr=new WeakMap,Xc=class extends Li{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ri.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Hr.get(a);u===void 0&&(u=[],Hr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Kr("img");function c(){h(),e&&e(this);let u=Hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Hr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Ri.remove(`image:${t}`);let f=Hr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ri.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var nr=class extends Li{constructor(t){super(t)}load(t,e,n,s){let r=new ln,a=new Xc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},io=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new Vt,bp=new H,Sp=new H,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(bp),Sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_c=new H,yc=new He,Ai=new H,so=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,yc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,yc,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(_c,yc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,yc,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new H,wp=new Jt,Ep=new Jt,cn=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Ep),e.subVectors(Ep,wp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},su=class extends ia{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ks*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ro=class extends ir{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ru=class extends ia{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},ao=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sr=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},au=class extends ia{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var rs=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},oo=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $h=new WeakMap,co=class extends Li{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ri.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{$h.has(a)===!0?(s&&s($h.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ri.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),$h.set(c,l),Ri.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ri.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=-90,Vr=1,sa=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Gr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new cn(Gr,Vr,t,e);r.layers=this.layers,this.add(r);let a=new cn(Gr,Vr,t,e);a.layers=this.layers,this.add(a);let o=new cn(Gr,Vr,t,e);o.layers=this.layers,this.add(o);let c=new cn(Gr,Vr,t,e);c.layers=this.layers,this.add(c);let l=new cn(Gr,Vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qc=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",vx=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",bx="[^"+ku.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",Hu),wx=/(WCOD+)?/.source.replace("WCOD",bx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Ax=new RegExp("^"+Sx+wx+Ex+Tx+"$"),Rx=["material","materials","bones","map"],ou=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(t){let e=Ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=ou;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wb=new Float32Array(1);var Tp=new Vt,lo=class{constructor(t,e,n=0,s=1/0){this.ray=new ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,n=[]){return cu(t,this,n,e),n.sort(Ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cu(t[s],this,n,e);return n.sort(Ap),n}};function Ap(i,t){return i.distance-t.distance}function cu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cu(r[a],t,e,!0)}}var lu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gu(i,t,e,n){let s=Cx(n);switch(e){case Tu:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case _o:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(i){switch(i){case On:case bu:return{byteLength:1,components:1};case la:case Su:case xi:return{byteLength:2,components:1};case Qc:case tl:return{byteLength:2,components:4};case gi:case jc:case Xn:return{byteLength:4,components:1};case wu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ix(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zx=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,n_=`vec3 transformedNormal = objectNormal;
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
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,C_=`uniform sampler2D dfgLUT;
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
}`,P_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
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
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform float backgroundBlurriness;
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,ky=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Ky=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,t1=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Lx,alphahash_pars_fragment:Nx,alphamap_fragment:Dx,alphamap_pars_fragment:Fx,alphatest_fragment:Ux,alphatest_pars_fragment:Ox,aomap_fragment:zx,aomap_pars_fragment:Bx,batching_pars_vertex:kx,batching_vertex:Hx,begin_vertex:Gx,beginnormal_vertex:Vx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:$x,color_fragment:Jx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:t_,common:e_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:s_,emissivemap_fragment:r_,emissivemap_pars_fragment:a_,colorspace_fragment:o_,colorspace_pars_fragment:c_,envmap_fragment:l_,envmap_common_pars_fragment:h_,envmap_pars_fragment:u_,envmap_pars_vertex:f_,envmap_physical_pars_fragment:S_,envmap_vertex:d_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:g_,fog_pars_fragment:x_,gradientmap_pars_fragment:__,lightmap_pars_fragment:y_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:v_,lights_pars_begin:b_,lights_toon_fragment:w_,lights_toon_pars_fragment:E_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:R_,lights_physical_pars_fragment:C_,lights_fragment_begin:P_,lights_fragment_maps:I_,lights_fragment_end:L_,lightprobes_pars_fragment:N_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:O_,map_fragment:z_,map_pars_fragment:B_,map_particle_fragment:k_,map_particle_pars_fragment:H_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:V_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:K_,normal_fragment_begin:Z_,normal_fragment_maps:$_,normal_pars_fragment:J_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:ay,premultiplied_alpha_fragment:oy,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:yy,skinnormal_vertex:My,specularmap_fragment:vy,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:wy,transmission_fragment:Ey,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Ny,backgroundCube_frag:Dy,cube_vert:Fy,cube_frag:Uy,depth_vert:Oy,depth_frag:zy,distance_vert:By,distance_frag:ky,equirect_vert:Hy,equirect_frag:Gy,linedashed_vert:Vy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Ky,meshmatcap_vert:Zy,meshmatcap_frag:$y,meshnormal_vert:Jy,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:t1,meshphysical_vert:e1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:a1,shadow_vert:o1,shadow_frag:c1,sprite_vert:l1,sprite_frag:h1},Lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ui={basic:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Tn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Tn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Tn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new It(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Tn([Lt.points,Lt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Tn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Tn([Lt.common,Lt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Tn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Tn([Lt.sprite,Lt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Tn([Lt.common,Lt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Tn([Lt.lights,Lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ui.physical={uniforms:Tn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var zl={r:0,b:0,g:0},u1=new Vt,Fm=new ie;Fm.set(-1,0,0,0,1,0,0,0,1);function f1(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let b=M.backgroundBlurriness>0;w=t.get(w,b)}return w}function m(M){let w=!1,b=d(M);b===null?p(a,o):b&&b.isColor&&(p(b,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,w){let b=d(w);b&&b.isCubeTexture?(l===void 0&&(l=new Qt(new Ze(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:fr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=pe.getTransfer(b.colorSpace)!==Ce,(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Qt(new an(2,2),new En({name:"BackgroundMaterial",uniforms:fr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pe.getTransfer(b.colorSpace)!==Ce,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,w){M.getRGB(zl,Bu(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,w,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:m,addToRenderList:x,dispose:g}}function d1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,z,J,D,K){let nt=!1,st=u(N,D,J,z);r!==st&&(r=st,l(r.object)),nt=d(N,D,J,K),nt&&m(N,D,J,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,b(N,z,J,D),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,z,J,D){let K=D.wireframe===!0,nt=n[z.id];nt===void 0&&(nt={},n[z.id]=nt);let st=N.isInstancedMesh===!0?N.id:0,pt=nt[st];pt===void 0&&(pt={},nt[st]=pt);let $=pt[J.id];$===void 0&&($={},pt[J.id]=$);let Z=$[K];return Z===void 0&&(Z=f(c()),$[K]=Z),Z}function f(N){let z=[],J=[],D=[];for(let K=0;K<e;K++)z[K]=0,J[K]=0,D[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:J,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,z,J,D){let K=r.attributes,nt=z.attributes,st=0,pt=J.getAttributes();for(let $ in pt)if(pt[$].location>=0){let ut=K[$],bt=nt[$];if(bt===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),ut===void 0||ut.attribute!==bt||bt&&ut.data!==bt.data)return!0;st++}return r.attributesNum!==st||r.index!==D}function m(N,z,J,D){let K={},nt=z.attributes,st=0,pt=J.getAttributes();for(let $ in pt)if(pt[$].location>=0){let ut=nt[$];ut===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor));let bt={};bt.attribute=ut,ut&&ut.data&&(bt.data=ut.data),K[$]=bt,st++}r.attributes=K,r.attributesNum=st,r.index=D}function x(){let N=r.newAttributes;for(let z=0,J=N.length;z<J;z++)N[z]=0}function p(N){g(N,0)}function g(N,z){let J=r.newAttributes,D=r.enabledAttributes,K=r.attributeDivisors;J[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),K[N]!==z&&(i.vertexAttribDivisor(N,z),K[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let J=0,D=z.length;J<D;J++)z[J]!==N[J]&&(i.disableVertexAttribArray(J),z[J]=0)}function w(N,z,J,D,K,nt,st){st===!0?i.vertexAttribIPointer(N,z,J,K,nt):i.vertexAttribPointer(N,z,J,D,K,nt)}function b(N,z,J,D){x();let K=D.attributes,nt=J.getAttributes(),st=z.defaultAttributeValues;for(let pt in nt){let $=nt[pt];if($.location>=0){let Z=K[pt];if(Z===void 0&&(pt==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),pt==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let ut=Z.normalized,bt=Z.itemSize,Ft=t.get(Z);if(Ft===void 0)continue;let ht=Ft.buffer,St=Ft.type,At=Ft.bytesPerElement,Ut=St===i.INT||St===i.UNSIGNED_INT||Z.gpuType===jc;if(Z.isInterleavedBufferAttribute){let Mt=Z.data,Pt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Gt=Z.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Bt=0;Bt<$.locationSize;Bt++)g($.location+Bt,Mt.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Bt=0;Bt<$.locationSize;Bt++)p($.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Bt=0;Bt<$.locationSize;Bt++)w($.location+Bt,bt/$.locationSize,St,ut,Pt*At,(Gt+bt/$.locationSize*Bt)*At,Ut)}else{if(Z.isInstancedBufferAttribute){for(let Mt=0;Mt<$.locationSize;Mt++)g($.location+Mt,Z.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Mt=0;Mt<$.locationSize;Mt++)p($.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Mt=0;Mt<$.locationSize;Mt++)w($.location+Mt,bt/$.locationSize,St,ut,bt*At,bt/$.locationSize*Mt*At,Ut)}}else if(st!==void 0){let ut=st[pt];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv($.location,ut);break;case 3:i.vertexAttrib3fv($.location,ut);break;case 4:i.vertexAttrib4fv($.location,ut);break;default:i.vertexAttrib1fv($.location,ut)}}}}M()}function A(){P();for(let N in n){let z=n[N];for(let J in z){let D=z[J];for(let K in D){let nt=D[K];for(let st in nt)h(nt[st].object),delete nt[st];delete D[K]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let J in z){let D=z[J];for(let K in D){let nt=D[K];for(let st in nt)h(nt[st].object),delete nt[st];delete D[K]}}delete n[N.id]}function _(N){for(let z in n){let J=n[z];for(let D in J){let K=J[D];if(K[N.id]===void 0)continue;let nt=K[N.id];for(let st in nt)h(nt[st].object),delete nt[st];delete K[N.id]}}}function v(N){for(let z in n){let J=n[z],D=N.isInstancedMesh===!0?N.id:0,K=J[D];if(K!==void 0){for(let nt in K){let st=K[nt];for(let pt in st)h(st[pt].object),delete st[pt];delete K[nt]}delete J[D],Object.keys(J).length===0&&delete n[z]}}}function P(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function p1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==On&&_!==Xn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function g1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let M=r?0:n,w=M*4,b=g.clippingState||null;c.value=b,b=h(m,f,w,d);for(let A=0;A!==w;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=d;w!==x;++w,b+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var So=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:or});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=tn),new sa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},dm=256,x1=3,_1=20,Um=256,Om=16,y1=3,M1=new H,v1=new It,fa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sa(1,10,null),this._boxMesh=new Qt(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(v1));let p=new sa(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,Fu(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===oa?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pm(t,!1,!1),n=Math.log2(t)-x1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=S1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Om);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pm(i,t,e){return new So(i,{minFilter:Un,generateMipmaps:t,type:xi,colorSpace:Cn,depthBuffer:e})}function wo(i,t,e){return new En({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:_n,blending:or,depthTest:!1,depthWrite:!1})}function b1(){return wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function S1(){return wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function w1(){return wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_1}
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
	`)}function mm(){return wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Zc||d===$c)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new So(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Zc||d===$c,x=d===lr||d===oa;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new fa(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new fa(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Zc?f.mapping=lr:d===$c&&(f.mapping=oa),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function T1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xs("WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=x!==null?x.array.length:p.array.length/3-1,w=p.count>=65535?Ka:Ya,b=new w(Math.ceil(M/3)*6,1),A=b.array;if(x!==null){let _=x.array;g=x.version;for(let v=0,P=0;v<M;v+=3){let C=_[v+0],N=_[v+1],z=_[v+2];A[P++]=C,A[P++]=N,A[P++]=N,A[P++]=z,A[P++]=z,A[P++]=C}}else{g=p.version;for(let _=0,v=0;_<M;_+=3){let P=_+0,C=_+1,N=_+2;A[v++]=P,A[v++]=C,A[v++]=C,A[v++]=N,A[v++]=N,A[v++]=P}}b.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,b)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function R1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function C1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*A*4*u),_=new Xa(T,b,A,u);_.type=Xn,_.needsUpdate=!0;let v=w*4;for(let C=0;C<u;C++){let N=p[C],z=g[C],J=M[C],D=b*A*4*C;for(let K=0;K<N.count;K++){let nt=K*v;d===!0&&(s.fromBufferAttribute(N,K),T[D+nt+0]=s.x,T[D+nt+1]=s.y,T[D+nt+2]=s.z,T[D+nt+3]=0),m===!0&&(s.fromBufferAttribute(z,K),T[D+nt+4]=s.x,T[D+nt+5]=s.y,T[D+nt+6]=s.z,T[D+nt+7]=0),x===!0&&(s.fromBufferAttribute(J,K),T[D+nt+8]=s.x,T[D+nt+9]=s.y,T[D+nt+10]=s.z,T[D+nt+11]=J.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Jt(b,A)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function I1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var L1={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[xu]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[_u]:"CUSTOM_TONE_MAPPING"};function N1(i,t,e,n,s,r){let a=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new le;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new Uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,u),d=new sr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,M=null,w=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),c!==null&&c.setSize(A,T);for(let _=0;_<w.length;_++){let v=w[_];v.setSize&&v.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let T=a.width,_=a.height;w.length>0&&o===null&&(o=new Gn(T,_,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new Gn(T,_,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&w.some(P=>P.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&l===null&&(l=new ji(T,_),r===!0&&(l.format=as,l.type=ur)),a.dispose(),a.depthTexture=v?l:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let P=0;P<w.length;P++){let C=w[P];C.setSize&&C.setSize(T,_),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(A,T){if(p||A.toneMapping===Ni&&w.length===0)return!1;if(M=T,T!==null){let _=T.width,v=T.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return b===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Ni,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=g,p=!0;let _=a,v=o;for(let P=0;P<w.length;P++){let C=w[P];C.enabled!==!1&&(C.render(A,v,_,T),C.needsSwap!==!1&&(_=v,v=v===o?c:o))}if(m!==A.outputColorSpace||x!==A.toneMapping){m=A.outputColorSpace,x=A.toneMapping,u.defines={},pe.getTransfer(m)===Ce&&(u.defines.SRGB_TRANSFER="");let P=L1[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(f,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zm=new ln,Bm=new ji(1,1),km=new Ja(1),Hm=new Xa,Gm=new Ic,Vm=new $a,xm=[],_m=[],ym=new Float32Array(16),Mm=new Float32Array(9),vm=new Float32Array(4);function da(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=_m[t];e===void 0&&(e=new Int32Array(t),_m[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;vm.set(n),i.uniformMatrix2fv(this.addr,!1,vm),un(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),un(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),un(e,n)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function X1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function Gl(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(Bm):r=zm,e.setTexture2D(t||r,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gm,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(km):r=Vm,e.setTextureCube(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hm,s)}function Q1(i){switch(i){case 5126:return D1;case 35664:return F1;case 35665:return U1;case 35666:return O1;case 35674:return z1;case 35675:return B1;case 35676:return k1;case 5124:case 35670:return H1;case 35667:case 35671:return G1;case 35668:case 35672:return V1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}function tM(i,t){i.uniform1fv(this.addr,t)}function eM(i,t){let e=da(t,this.size,2);i.uniform2fv(this.addr,e)}function nM(i,t){let e=da(t,this.size,3);i.uniform3fv(this.addr,e)}function iM(i,t){let e=da(t,this.size,4);i.uniform4fv(this.addr,e)}function sM(i,t){let e=da(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rM(i,t){let e=da(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function aM(i,t){let e=da(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oM(i,t){i.uniform1iv(this.addr,t)}function cM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function hM(i,t){i.uniform4iv(this.addr,t)}function uM(i,t){i.uniform1uiv(this.addr,t)}function fM(i,t){i.uniform2uiv(this.addr,t)}function dM(i,t){i.uniform3uiv(this.addr,t)}function pM(i,t){i.uniform4uiv(this.addr,t)}function mM(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(Bm):a=zm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gM(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gm,r[a])}function xM(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl(km):a=Vm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _M(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hm,r[a])}function yM(i){switch(i){case 5126:return tM;case 35664:return eM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return cM;case 35668:case 35672:return lM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return _M}}var Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function bm(i,t){i.seq.push(t),i.map[t.id]=t}function MM(i,t,e){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bm(e,l===void 0?new Xu(o,i,t):new qu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Yu(o),bm(e,u)),e=u}}}var ua=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);MM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vM=37297,bM=0;function SM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wm=new ie;function wM(i){pe._getMatrix(wm,pe.workingColorSpace,i);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+SM(i.getShaderSource(t),o)}else return r}function EM(i,t){let e=wM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TM={[mu]:"Linear",[gu]:"Reinhard",[xu]:"Cineon",[fo]:"ACESFilmic",[yu]:"AgX",[Mu]:"Neutral",[_u]:"Custom"};function AM(i,t){let e=TM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new H;function RM(){pe.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function PM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function IM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bo(i){return i!==""}function Tm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Am(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(LM,NM)}function NM(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ku(e)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(DM,FM)}function FM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var UM={[ar]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function OM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zM={[oa]:"ENVMAP_MODE_REFRACTION"};function BM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[pu]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function HM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kM[i.combine]||"ENVMAP_BLENDING_NONE"}function GM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=OM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=BM(e),u=HM(e),f=CM(e),d=PM(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),p.length>0&&(p+=`
`)):(x=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),p=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?de.tonemapping_pars_fragment:"",e.toneMapping!==Ni?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),RM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=Ku(a),a=Tm(a,e),a=Am(a,e),o=Ku(o),o=Tm(o,e),o=Am(o,e),a=Rm(a),o=Rm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+x+a,w=g+p+o,b=Sm(s,s.VERTEX_SHADER,M),A=Sm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(b)||"",J=s.getShaderInfoLog(A)||"",D=N.trim(),K=z.trim(),nt=J.trim(),st=!0,pt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,A);else{let $=Em(s,b,"vertex"),Z=Em(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+$+`
`+Z)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(K===""||nt==="")&&(pt=!1);pt&&(C.diagnostics={runnable:st,programLog:D,vertexShader:{log:K,prefix:x},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(b),s.deleteShader(A),_=new ua(s,m),v=IM(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,vM)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var VM=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=VM++,this.code=t,this.usedTimes=0}};function WM(i){return i===Es||i===_o||i===yo}function XM(i,t,e,n,s,r){let a=new Jr,o=new Zu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,v,P,C,N,z){let J=C.fog,D=N.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,st=t.get(_.envMap||K,nt),pt=f[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ut=Z!==void 0?Z.length:0,bt=0;D.morphAttributes.position!==void 0&&(bt=1),D.morphAttributes.normal!==void 0&&(bt=2),D.morphAttributes.color!==void 0&&(bt=3);let Ft,ht,St,At;if(pt){let Rt=Ui[pt];Ft=Rt.vertexShader,ht=Rt.fragmentShader}else{Ft=_.vertexShader,ht=_.fragmentShader;let Rt=o.getVertexShaderStage(_),be=o.getFragmentShaderStage(_);o.update(_,Rt,be),St=Rt.id,At=be.id}let Ut=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Pt=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,Bt=!!_.map,he=!!_.matcap,_e=!!st,Zt=_e&&st.isPMREMTexture===!0,Re=!!_.aoMap,Ee=!!_.lightMap,ke=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,se=!!_.displacementMap,ae=!!_.emissiveMap,xe=!!_.metalnessMap,ve=!!_.roughnessMap,ue=_.anisotropy>0,E=_.clearcoat>0,B=_.diffuseRoughness>0,q=_.dispersion>0,k=_.retroreflectivity>0,F=_.iridescence>0,tt=_.sheen>0,O=_.transmission>0,G=ue&&!!_.anisotropyMap,S=E&&!!_.clearcoatMap,y=E&&!!_.clearcoatNormalMap,U=E&&!!_.clearcoatRoughnessMap,Q=B&&!!_.diffuseRoughnessMap,Y=F&&!!_.iridescenceMap,ct=F&&!!_.iridescenceThicknessMap,it=tt&&!!_.sheenColorMap,X=tt&&!!_.sheenRoughnessMap,V=!!_.specularMap,ot=!!_.specularColorMap,L=!!_.specularIntensityMap,j=O&&!!_.transmissionMap,et=O&&!!_.thicknessMap,xt=!!_.gradientMap,_t=!!_.alphaMap,mt=_.alphaTest>0,wt=!!_.alphaHash,jt=!!_.extensions,yt=Ni;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Wt=Zt?st.isCompressedCubeTexture?st.image[0].mipmaps:st.mipmaps:null,re={shaderID:pt,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:ht,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Gt,batchingColor:Gt&&N._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&N.instanceColor!==null,instancingMorph:Pt&&N.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:he,envMap:_e,envMapMode:_e&&st.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Wt.length-1:null,envMapSize:Zt?Wt[0].width:null,aoMap:Re,lightMap:Ee,bumpMap:ke,normalMap:vt,displacementMap:se,emissiveMap:ae,normalMapObjectSpace:vt&&_.normalMapType===jp,normalMapTangentSpace:vt&&_.normalMapType===Fl,packedNormalMap:vt&&_.normalMapType===Fl&&WM(_.normalMap.format),metalnessMap:xe,roughnessMap:ve,anisotropy:ue,anisotropyMap:G,clearcoat:E,clearcoatMap:S,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:B,diffuseRoughnessMap:Q,dispersion:q,retroreflection:k,iridescence:F,iridescenceMap:Y,iridescenceThicknessMap:ct,sheen:tt,sheenColorMap:it,sheenRoughnessMap:X,specularMap:V,specularColorMap:ot,specularIntensityMap:L,transmission:O,transmissionMap:j,thicknessMap:et,gradientMap:xt,opaque:_.transparent===!1&&_.blending===aa&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:mt,alphaHash:wt,combine:_.combine,mapUv:Bt&&d(_.map.channel),aoMapUv:Re&&d(_.aoMap.channel),lightMapUv:Ee&&d(_.lightMap.channel),bumpMapUv:ke&&d(_.bumpMap.channel),normalMapUv:vt&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:ae&&d(_.emissiveMap.channel),metalnessMapUv:xe&&d(_.metalnessMap.channel),roughnessMapUv:ve&&d(_.roughnessMap.channel),anisotropyMapUv:G&&d(_.anisotropyMap.channel),clearcoatMapUv:S&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:it&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(_.sheenRoughnessMap.channel),specularMapUv:V&&d(_.specularMap.channel),specularColorMapUv:ot&&d(_.specularColorMap.channel),specularIntensityMapUv:L&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:et&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||ue),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Bt||_t),fog:!!J,useFog:_.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:bt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:z.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Ce,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Le,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)v.push(P),v.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(v,_),g(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let v=f[_.type],P;if(v){let C=Ui[v];P=hm.clone(C.uniforms)}else P=_.uniforms;return P}function w(_,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new GM(i,v,_,s),l.push(P),h.set(v,P)),P}function b(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:T}}function qM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function YM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Im(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=m,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=p,M.group=g),t++,M}function c(f,d,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);let w=o(f,d,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function l(f,d,m,x,p,g){let M=o(f,d,m,x,p,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||YM),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function KM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Im,i.set(n,[a])):s>=r.length?(a=new Im,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new It};break;case"SpotLight":e={position:new H,direction:new H,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function $M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var JM=0;function jM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function QM(i){let t=new ZM,e=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Vt,a=new Vt;function o(l){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,M=0,w=0,b=0,A=0,T=0,_=0,v=0,P=0,C=0;l.sort(jM);for(let z=0,J=l.length;z<J;z++){let D=l[z],K=D.color,nt=D.intensity,st=D.distance,pt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Es?pt=D.shadow.map.texture:pt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=K.r*nt,u+=K.g*nt,f+=K.b*nt;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],nt);C++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,ut=e.get(D);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=ut,n.sunShadowMap[m]=pt;let bt=Z.getViewportCount();for(let Ft=0;Ft<bt;Ft++)n.sunShadowMatrix[x+Ft]=Z.getMatrix(Ft),n.sunShadowCascade[x+Ft]=Z._cascadeData[Ft];x+=bt,m++}n.sun[d]=$,d++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,ut=e.get(D);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=pt,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=$,p++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(K).multiplyScalar(nt),$.distance=st,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[M]=$;let Z=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,Z.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[M]=Z.matrix,D.castShadow){let ut=e.get(D);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.spotShadow[M]=ut,n.spotShadowMap[M]=pt,_++}M++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(K).multiplyScalar(nt),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=$,w++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let Z=D.shadow,ut=e.get(D);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,ut.shadowCameraNear=Z.camera.near,ut.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=pt,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=$,g++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(nt),$.groundColor.copy(D.groundColor).multiplyScalar(nt),n.hemi[b]=$,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==M||N.rectAreaLength!==w||N.hemiLength!==b||N.numSunShadows!==m||N.numDirectionalShadows!==A||N.numPointShadows!==T||N.numSpotShadows!==_||N.numSpotMaps!==v||N.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,N.sunLength=d,N.directionalLength=p,N.pointLength=g,N.spotLength=M,N.rectAreaLength=w,N.hemiLength=b,N.numSunShadows=m,N.numDirectionalShadows=A,N.numPointShadows=T,N.numSpotShadows=_,N.numSpotMaps=v,N.numLightProbes=C,n.version=JM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let b=l[M];if(b.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(b.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Lm(i){let t=new QM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function tv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lm(i),t.set(s,[o])):r>=a.length?(o=new Lm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,iv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],sv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Nm=new Vt,vo=new H,Wu=new H;function rv(i,t,e){let n=new vs,s=new Jt,r=new Jt,a=new Ie,o=new Oc,c=new zc,l={},h=e.maxTextureSize,u={[ei]:_n,[_n]:ei,[Le]:Le},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ev,fragmentShader:nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new le;m.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(T,_,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Pp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(or),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let J=g!==this.type;J&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(K=>K.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,K=T.length;D<K;D++){let nt=T[D],st=nt.shadow;if(st===void 0){Kt("WebGLShadowMap:",nt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let pt=st.getFrameExtents();s.multiply(pt),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,st.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(st.camera._reversedDepth=$,st.map===null||J===!0){if(st.map!==null&&(st.map.depthTexture!==null&&(st.map.depthTexture.dispose(),st.map.depthTexture=null),st.map.dispose()),this.type===ra){if(nt.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}st.map=new Gn(s.x,s.y,{format:Es,type:xi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),st.map.texture.name=nt.name+".shadowMap",st.map.depthTexture=new ji(s.x,s.y,Xn),st.map.depthTexture.name=nt.name+".shadowMapDepth",st.map.depthTexture.format=Zi,st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=Qe,st.map.depthTexture.magFilter=Qe}else nt.isPointLight?(st.map=new So(s.x),st.map.depthTexture=new Ja(s.x,gi)):(st.map=new Gn(s.x,s.y),st.map.depthTexture=new ji(s.x,s.y,gi)),st.map.depthTexture.name=nt.name+".shadowMap",st.map.depthTexture.format=Zi,this.type===ar?(st.map.depthTexture.compareFunction=$?Pu:Cu,st.map.depthTexture.minFilter=tn,st.map.depthTexture.magFilter=tn):(st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=Qe,st.map.depthTexture.magFilter=Qe);st.camera.updateProjectionMatrix()}st.map.isWebGLCubeRenderTarget!==!0&&(st.map.width!==s.x||st.map.height!==s.y)&&st.map.setSize(s.x,s.y);let Z=st.map.isWebGLCubeRenderTarget?6:st.getViewportCount();nt.isPointLight!==!0&&st.updateMatrices(nt,v);let ut=(st.camera.layers.mask&4294967294)!==0?st.camera.layers:v.layers;for(let bt=0;bt<Z;bt++){let Ft=st.getCamera(bt);if(nt.isPointLight){let ht=st.camera,St=st.matrix,At=nt.distance||ht.far;At!==ht.far&&(ht.far=At,ht.updateProjectionMatrix()),vo.setFromMatrixPosition(nt.matrixWorld),ht.position.copy(vo),Wu.copy(ht.position),Wu.add(iv[bt]),ht.up.copy(sv[bt]),ht.lookAt(Wu),ht.updateMatrixWorld(),St.makeTranslation(-vo.x,-vo.y,-vo.z),Nm.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),st._frustum.setFromProjectionMatrix(Nm,ht.coordinateSystem,ht.reversedDepth)}if(st.map.isWebGLCubeRenderTarget)i.setRenderTarget(st.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(st.map),i.clear());let ht=st.getViewport(bt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),z.viewport(a)}n=st.getFrustum(bt),b(_,v,Ft,nt,ut,this.type)}st.isPointLightShadow!==!0&&this.type===ra&&M(st,v),st.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,N)};function M(T,_){let v=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Gn(s.x,s.y,{format:Es,type:xi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,v,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,v,d,x,null)}function w(T,_,v,P){let C=null,N=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=v.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=C.uuid,J=_.uuid,D=l[z];D===void 0&&(D={},l[z]=D);let K=D[J];K===void 0&&(K=C.clone(),D[J]=K,_.addEventListener("dispose",A)),C=K}if(C.visible=_.visible,C.wireframe=_.wireframe,P===ra?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=v}return C}function b(T,_,v,P,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===ra)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let D=t.update(T),K=T.material;if(Array.isArray(K)){let nt=D.groups;for(let st=0,pt=nt.length;st<pt;st++){let $=nt[st],Z=K[$.materialIndex];if(Z&&Z.visible){let ut=w(T,Z,P,N);T.onBeforeShadow(i,T,_,v,D,ut,$),i.renderBufferDirect(v,null,D,ut,T,$),T.onAfterShadow(i,T,_,v,D,ut,$)}}}else if(K.visible){let nt=w(T,K,P,N);T.onBeforeShadow(i,T,_,v,D,nt,null),i.renderBufferDirect(v,null,D,nt,T,null),T.onAfterShadow(i,T,_,v,D,nt,null)}}let J=T.children;for(let D=0,K=J.length;D<K;D++)b(J[D],_,v,P,C,N)}function A(T){T.target.removeEventListener("dispose",A);for(let v in l){let P=l[v],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function av(i,t){function e(){let L=!1,j=new Ie,et=null,xt=new Ie(0,0,0,0);return{setMask:function(_t){et!==_t&&!L&&(i.colorMask(_t,_t,_t,_t),et=_t)},setLocked:function(_t){L=_t},setClear:function(_t,mt,wt,jt,yt){yt===!0&&(_t*=jt,mt*=jt,wt*=jt),j.set(_t,mt,wt,jt),xt.equals(j)===!1&&(i.clearColor(_t,mt,wt,jt),xt.copy(j))},reset:function(){L=!1,et=null,xt.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,et=null,xt=null,_t=null;return{setReversed:function(mt){if(j!==mt){let wt=t.get("EXT_clip_control");mt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),j=mt;let jt=_t;_t=null,this.setClear(jt)}},getReversed:function(){return j},setTest:function(mt){mt?Mt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(mt){et!==mt&&!L&&(i.depthMask(mt),et=mt)},setFunc:function(mt){if(j&&(mt=cm[mt]),xt!==mt){switch(mt){case bc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=mt}},setLocked:function(mt){L=mt},setClear:function(mt){_t!==mt&&(_t=mt,j&&(mt=1-mt),i.clearDepth(mt))},reset:function(){L=!1,et=null,xt=null,_t=null,j=!1}}}function s(){let L=!1,j=null,et=null,xt=null,_t=null,mt=null,wt=null,jt=null,yt=null;return{setTest:function(Wt){L||(Wt?Mt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Wt){j!==Wt&&!L&&(i.stencilMask(Wt),j=Wt)},setFunc:function(Wt,re,Rt){(et!==Wt||xt!==re||_t!==Rt)&&(i.stencilFunc(Wt,re,Rt),et=Wt,xt=re,_t=Rt)},setOp:function(Wt,re,Rt){(mt!==Wt||wt!==re||jt!==Rt)&&(i.stencilOp(Wt,re,Rt),mt=Wt,wt=re,jt=Rt)},setLocked:function(Wt){L=Wt},setClear:function(Wt){yt!==Wt&&(i.clearStencil(Wt),yt=Wt)},reset:function(){L=!1,j=null,et=null,xt=null,_t=null,mt=null,wt=null,jt=null,yt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,b=null,A=null,T=null,_=null,v=new It(0,0,0),P=0,C=!1,N=null,z=null,J=null,D=null,K=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,pt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec($)[1]),st=pt>=1):$.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),st=pt>=2);let Z=null,ut={},bt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ht=new Ie().fromArray(bt),St=new Ie().fromArray(Ft);function At(L,j,et,xt){let _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(L,mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<et;wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(j+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}let Ut={};Ut[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Xr),ke(!1),vt(hu),Mt(i.CULL_FACE),Re(or);function Mt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Pt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Gt(L,j){return f[L]!==j?(i.bindFramebuffer(L,j),f[L]=j,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=j),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Bt(L,j){let et=m,xt=!1;if(L){et=d.get(j),et===void 0&&(et=[],d.set(j,et));let _t=L.textures;if(et.length!==_t.length||et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,wt=_t.length;mt<wt;mt++)et[mt]=i.COLOR_ATTACHMENT0+mt;et.length=_t.length,xt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,xt=!0);xt&&i.drawBuffers(et)}function he(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let _e={[cr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};_e[Np]=i.MIN,_e[Dp]=i.MAX;let Zt={[Fp]:i.ZERO,[Kc]:i.ONE,[Up]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(L,j,et,xt,_t,mt,wt,jt,yt,Wt){if(L===or){p===!0&&(Pt(i.BLEND),p=!1);return}if(p===!1&&(Mt(i.BLEND),p=!0),L!==Yc){if(L!==g||Wt!==C){if((M!==cr||A!==cr)&&(i.blendEquation(i.FUNC_ADD),M=cr,A=cr),Wt)switch(L){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",L);break}else switch(L){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",L);break}w=null,b=null,T=null,_=null,v.set(0,0,0),P=0,g=L,C=Wt}return}_t=_t||j,mt=mt||et,wt=wt||xt,(j!==M||_t!==A)&&(i.blendEquationSeparate(_e[j],_e[_t]),M=j,A=_t),(et!==w||xt!==b||mt!==T||wt!==_)&&(i.blendFuncSeparate(Zt[et],Zt[xt],Zt[mt],Zt[wt]),w=et,b=xt,T=mt,_=wt),(jt.equals(v)===!1||yt!==P)&&(i.blendColor(jt.r,jt.g,jt.b,yt),v.copy(jt),P=yt),g=L,C=!1}function Ee(L,j){L.side===Le?Pt(i.CULL_FACE):Mt(i.CULL_FACE);let et=L.side===_n;j&&(et=!et),ke(et),L.blending===aa&&L.transparent===!1?Re(or):Re(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let xt=L.stencilWrite;o.setTest(xt),xt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function vt(L){L!==Rp?(Mt(i.CULL_FACE),L!==z&&(L===hu?i.cullFace(i.BACK):L===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),z=L}function se(L){L!==J&&(st&&i.lineWidth(L),J=L)}function ae(L,j,et){L?(Mt(i.POLYGON_OFFSET_FILL),(D!==j||K!==et)&&(D=j,K=et,a.getReversed()&&(j=-j,et=-et),i.polygonOffset(j,et))):Pt(i.POLYGON_OFFSET_FILL)}function xe(L){L?Mt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function ve(L){L===void 0&&(L=i.TEXTURE0+nt-1),Z!==L&&(i.activeTexture(L),Z=L)}function ue(L,j,et){et===void 0&&(Z===null?et=i.TEXTURE0+nt-1:et=Z);let xt=ut[et];xt===void 0&&(xt={type:void 0,texture:void 0},ut[et]=xt),(xt.type!==L||xt.texture!==j)&&(Z!==et&&(i.activeTexture(et),Z=et),i.bindTexture(L,j||Ut[L]),xt.type=L,xt.texture=j)}function E(){let L=ut[Z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function B(){try{i.compressedTexImage2D(...arguments)}catch(L){ee("WebGLState:",L)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(L){ee("WebGLState:",L)}}function k(){try{i.texSubImage2D(...arguments)}catch(L){ee("WebGLState:",L)}}function F(){try{i.texSubImage3D(...arguments)}catch(L){ee("WebGLState:",L)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ee("WebGLState:",L)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ee("WebGLState:",L)}}function G(){try{i.texStorage2D(...arguments)}catch(L){ee("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){ee("WebGLState:",L)}}function y(){try{i.texImage2D(...arguments)}catch(L){ee("WebGLState:",L)}}function U(){try{i.texImage3D(...arguments)}catch(L){ee("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Y(L,j){u[L]!==j&&(i.pixelStorei(L,j),u[L]=j)}function ct(L){ht.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ht.copy(L))}function it(L){St.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),St.copy(L))}function X(L,j){let et=l.get(j);et===void 0&&(et=new WeakMap,l.set(j,et));let xt=et.get(L);xt===void 0&&(xt=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,xt,xt),et.set(L,xt))}function V(L,j,et){let _t=l.get(j).get(L);c[_t]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,et),c[_t]=et)}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ut={},f={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,M=null,w=null,b=null,A=null,T=null,_=null,v=new It(0,0,0),P=0,C=!1,N=null,z=null,J=null,D=null,K=null,ht.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Pt,bindFramebuffer:Gt,drawBuffers:Bt,useProgram:he,setBlending:Re,setMaterial:Ee,setFlipSided:ke,setCullFace:vt,setLineWidth:se,setPolygonOffset:ae,setScissorTest:xe,activeTexture:ve,bindTexture:ue,unbindTexture:E,compressedTexImage2D:B,compressedTexImage3D:q,texImage2D:y,texImage3D:U,pixelStorei:Y,getParameter:Q,updateUBOMapping:X,uniformBlockBinding:V,texStorage2D:G,texStorage3D:S,texSubImage2D:k,texSubImage3D:F,compressedTexSubImage2D:tt,compressedTexSubImage3D:O,scissor:ct,viewport:it,reset:ot}}function ov(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(S=>m.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,y){return p?new OffscreenCanvas(S,y):Kr("canvas")}function M(S,y,U){let Q=1,Y=G(S);if((Y.width>U||Y.height>U)&&(Q=U/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ct=Math.floor(Q*Y.width),it=Math.floor(Q*Y.height);f===void 0&&(f=g(ct,it));let X=y?g(ct,it):f;return X.width=ct,X.height=it,X.getContext("2d").drawImage(S,0,0,ct,it),Kt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ct+"x"+it+")."),X}else return"data"in S&&Kt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),S;return S}function w(S){return S.generateMipmaps}function b(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,y,U,Q,Y,ct=!1){if(S!==null){if(i[S]!==void 0)return i[S];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let it;Q&&(it=t.get("EXT_texture_norm16"),it||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=y;if(y===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8),U===i.UNSIGNED_SHORT&&it&&(X=it.R16_EXT),U===i.SHORT&&it&&(X=it.R16_SNORM_EXT)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),y===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8),U===i.UNSIGNED_SHORT&&it&&(X=it.RG16_EXT),U===i.SHORT&&it&&(X=it.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_SHORT&&it&&(X=it.RGB16_EXT),U===i.SHORT&&it&&(X=it.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let V=ct?Va:pe.getTransfer(Y);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=V===Ce?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&it&&(X=it.RGBA16_EXT),U===i.SHORT&&it&&(X=it.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(S,y){let U;return S?y===null||y===gi||y===ur?U=i.DEPTH24_STENCIL8:y===Xn?U=i.DEPTH32F_STENCIL8:y===la&&(U=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===gi||y===ur?U=i.DEPTH_COMPONENT24:y===Xn?U=i.DEPTH_COMPONENT32F:y===la&&(U=i.DEPTH_COMPONENT16),U}function v(S,y){return w(S)===!0||S.isFramebufferTexture&&S.minFilter!==Qe&&S.minFilter!==tn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function P(S){let y=new WeakRef(S);n.get(S).__ref=y,m.add(y),x.register(S,y,y)}function C(S){let y=n.get(S).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function N(S){J(S.target)}function z(S){D(S.target)}function J(S){S.removeEventListener("dispose",N),C(S),nt(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function D(S){S.removeEventListener("dispose",z),C(S),pt(S)}function K(){for(let S of m){let y=S.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):J(y))}m.clear(),u.clear()}function nt(S){let y=n.get(S);if(y.__webglInit===void 0)return;let U=S.source,Q=d.get(U);if(Q){let Y=Q[y.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&st(S),Object.keys(Q).length===0&&d.delete(U)}n.remove(S)}function st(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let U=S.source,Q=d.get(U);delete Q[y.__cacheKey],a.memory.textures--}function pt(S){let y=n.get(S);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=S.depthTexture;if(U&&U.renderTarget===S&&J(U),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let ct=0;ct<y.__webglFramebuffer[Y].length;ct++)i.deleteFramebuffer(y.__webglFramebuffer[Y][ct]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Q=S.textures;for(let Y=0,ct=Q.length;Y<ct;Y++){let it=n.get(Q[Y]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(Q[Y])}n.remove(S)}let $=0;function Z(){$=0}function ut(){return $}function bt(S){$=S}function Ft(){let S=$;return S>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,S}function ht(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.mipmapsAutoUpdate),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function St(S,y){let U=n.get(S);if(S.isVideoTexture&&tt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let Q=S.image;if(Q===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(U,S,y);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function At(S,y){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Ee(U,S,y);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function Ut(S,y){let U=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Ee(U,S,y);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function Mt(S,y){let U=n.get(S);if(S.version>0&&U.__version!==S.version){ke(U,S,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}let Pt={[ti]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},Gt={[Qe]:i.NEAREST,[Jc]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},Bt={[tm]:i.NEVER,[Iu]:i.ALWAYS,[em]:i.LESS,[Cu]:i.LEQUAL,[nm]:i.EQUAL,[Pu]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function he(S,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===tn||y.magFilter===ca||y.magFilter===hr||y.magFilter===Un||y.minFilter===tn||y.minFilter===ca||y.minFilter===hr||y.minFilter===Un)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Pt[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Pt[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Pt[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Gt[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Gt[y.minFilter]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qe||y.minFilter!==hr&&y.minFilter!==Un||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(S,y){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",N),P(y));let Q=y.source,Y=d.get(Q);Y===void 0&&(Y={},d.set(Q,Y));let ct=ht(y);if(ct!==S.__cacheKey){Y[ct]===void 0&&(Y[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Y[ct].usedTimes++;let it=Y[S.__cacheKey];it!==void 0&&(Y[S.__cacheKey].usedTimes--,it.usedTimes===0&&st(y)),S.__cacheKey=ct,S.__webglTexture=Y[ct].texture}return U}function Zt(S,y,U){return Math.floor(Math.floor(S/U)/y)}function Re(S,y,U,Q){let ct=S.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,Q,y.data);else{ct.sort((L,j)=>L.start-j.start);let it=0;for(let L=1;L<ct.length;L++){let j=ct[it],et=ct[L],xt=j.start+j.count,_t=Zt(et.start,y.width,4),mt=Zt(j.start,y.width,4);et.start<=xt+1&&_t===mt&&Zt(et.start+et.count-1,y.width,4)===_t?j.count=Math.max(j.count,et.start+et.count-j.start):(++it,ct[it]=et)}ct.length=it+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),V=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let L=0,j=ct.length;L<j;L++){let et=ct[L],xt=Math.floor(et.start/4),_t=Math.ceil(et.count/4),mt=xt%y.width,wt=Math.floor(xt/y.width),jt=_t,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,mt,wt,jt,yt,U,Q,y.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,V),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function Ee(S,y,U){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);let Y=_e(S,y),ct=y.source;e.bindTexture(Q,S.__webglTexture,i.TEXTURE0+U);let it=n.get(ct);if(ct.version!==it.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let yt=pe.getPrimaries(pe.workingColorSpace),Wt=y.colorSpace===os?null:pe.getPrimaries(y.colorSpace),re=y.colorSpace===os||yt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let V=M(y.image,!1,s.maxTextureSize);V=O(y,V);let ot=r.convert(y.format,y.colorSpace),L=r.convert(y.type),j=T(y.internalFormat,ot,L,y.normalized,y.colorSpace,y.isVideoTexture);he(Q,y);let et,xt=y.mipmaps,_t=y.isVideoTexture!==!0,mt=it.__version===void 0||Y===!0,wt=ct.dataReady,jt=v(y,V);if(y.isDepthTexture)j=_(y.format===as,y.type),mt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,j,V.width,V.height):e.texImage2D(i.TEXTURE_2D,0,j,V.width,V.height,0,ot,L,null));else if(y.isDataTexture)if(xt.length>0){_t&&mt&&e.texStorage2D(i.TEXTURE_2D,jt,j,xt[0].width,xt[0].height);for(let yt=0,Wt=xt.length;yt<Wt;yt++)et=xt[yt],_t?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,ot,L,et.data):e.texImage2D(i.TEXTURE_2D,yt,j,et.width,et.height,0,ot,L,et.data);y.generateMipmaps=!1}else _t?(mt&&e.texStorage2D(i.TEXTURE_2D,jt,j,V.width,V.height),wt&&Re(y,V,ot,L)):e.texImage2D(i.TEXTURE_2D,0,j,V.width,V.height,0,ot,L,V.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_t&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,j,xt[0].width,xt[0].height,V.depth);for(let yt=0,Wt=xt.length;yt<Wt;yt++)if(et=xt[yt],y.format!==ni)if(ot!==null)if(_t){if(wt)if(y.layerUpdates.size>0){let re=Gu(et.width,et.height,y.format,y.type);for(let Rt of y.layerUpdates){let be=et.data.subarray(Rt*re/et.data.BYTES_PER_ELEMENT,(Rt+1)*re/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Rt,et.width,et.height,1,ot,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,V.depth,ot,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,j,et.width,et.height,V.depth,0,et.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,et.width,et.height,V.depth,ot,L,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,j,et.width,et.height,V.depth,0,ot,L,et.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_t&&mt&&e.texStorage2D(i.TEXTURE_2D,jt,j,xt[0].width,xt[0].height);for(let yt=0,Wt=xt.length;yt<Wt;yt++)et=xt[yt],y.format!==ni?ot!==null?_t?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,ot,et.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,j,et.width,et.height,0,et.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,et.width,et.height,ot,L,et.data):e.texImage2D(i.TEXTURE_2D,yt,j,et.width,et.height,0,ot,L,et.data)}else if(y.isDataArrayTexture)if(_t){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,j,V.width,V.height,V.depth),wt)if(y.layerUpdates.size>0){let yt=Gu(V.width,V.height,y.format,y.type);for(let Wt of y.layerUpdates){let re=V.data.subarray(Wt*yt/V.data.BYTES_PER_ELEMENT,(Wt+1)*yt/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,V.width,V.height,1,ot,L,re)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ot,L,V.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,V.width,V.height,V.depth,0,ot,L,V.data);else if(y.isData3DTexture)_t?(mt&&e.texStorage3D(i.TEXTURE_3D,jt,j,V.width,V.height,V.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ot,L,V.data)):e.texImage3D(i.TEXTURE_3D,0,j,V.width,V.height,V.depth,0,ot,L,V.data);else if(y.isFramebufferTexture){if(mt)if(_t)e.texStorage2D(i.TEXTURE_2D,jt,j,V.width,V.height);else{let yt=V.width,Wt=V.height;for(let re=0;re<jt;re++)e.texImage2D(i.TEXTURE_2D,re,j,yt,Wt,0,ot,L,null),yt>>=1,Wt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),V.parentNode!==yt){yt.appendChild(V),u.add(y),yt.onpaint=Wt=>{let re=Wt.changedElements;for(let Rt of u)re.includes(Rt.image)&&(Rt.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,V);else{let re=i.RGBA,Rt=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Rt,be,V)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(_t&&mt){let yt=G(xt[0]);e.texStorage2D(i.TEXTURE_2D,jt,j,yt.width,yt.height)}for(let yt=0,Wt=xt.length;yt<Wt;yt++)et=xt[yt],_t?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ot,L,et):e.texImage2D(i.TEXTURE_2D,yt,j,ot,L,et);y.generateMipmaps=!1}else if(_t){if(mt){let yt=G(V);e.texStorage2D(i.TEXTURE_2D,jt,j,yt.width,yt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,L,V)}else e.texImage2D(i.TEXTURE_2D,0,j,ot,L,V);w(y)&&y.mipmapsAutoUpdate===!0&&b(Q),it.__version=ct.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function ke(S,y,U){if(y.image.length!==6)return;let Q=_e(S,y),Y=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+U);let ct=n.get(Y);if(Y.version!==ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+U);let it=pe.getPrimaries(pe.workingColorSpace),X=y.colorSpace===os?null:pe.getPrimaries(y.colorSpace),V=y.colorSpace===os||it===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let ot=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,j=[];for(let Rt=0;Rt<6;Rt++)!ot&&!L?j[Rt]=M(y.image[Rt],!0,s.maxCubemapSize):j[Rt]=L?y.image[Rt].image:y.image[Rt],j[Rt]=O(y,j[Rt]);let et=j[0],xt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),mt=T(y.internalFormat,xt,_t,y.normalized,y.colorSpace),wt=y.isVideoTexture!==!0,jt=ct.__version===void 0||Q===!0,yt=Y.dataReady,Wt=v(y,et);he(i.TEXTURE_CUBE_MAP,y);let re;if(y.isDepthTexture){if(mt=_(y.format===as,y.type),jt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,et.width,et.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,mt,et.width,et.height,0,xt,_t,null)}else if(ot){wt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,et.width,et.height);for(let Rt=0;Rt<6;Rt++){re=j[Rt].mipmaps;for(let be=0;be<re.length;be++){let Ye=re[be];y.format!==ni?xt!==null?wt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be,0,0,Ye.width,Ye.height,xt,Ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be,mt,Ye.width,Ye.height,0,Ye.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be,0,0,Ye.width,Ye.height,xt,_t,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be,mt,Ye.width,Ye.height,0,xt,_t,Ye.data)}}}else{if(re=y.mipmaps,wt&&jt){re.length>0&&Wt++;let Rt=G(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(L){wt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,j[Rt].width,j[Rt].height,xt,_t,j[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,mt,j[Rt].width,j[Rt].height,0,xt,_t,j[Rt].data);for(let be=0;be<re.length;be++){let Jn=re[be].image[Rt].image;wt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be+1,0,0,Jn.width,Jn.height,xt,_t,Jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be+1,mt,Jn.width,Jn.height,0,xt,_t,Jn.data)}}else{wt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,xt,_t,j[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,mt,xt,_t,j[Rt]);for(let be=0;be<re.length;be++){let Ye=re[be];wt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be+1,0,0,xt,_t,Ye.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,be+1,mt,xt,_t,Ye.image[Rt])}}}w(y)&&y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=Y.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function vt(S,y,U,Q,Y,ct){let it=r.convert(U.format,U.colorSpace),X=r.convert(U.type),V=T(U.internalFormat,it,X,U.normalized,U.colorSpace),ot=n.get(y),L=n.get(U);if(L.__renderTarget=y,!ot.__hasExternalTextures){let j=Math.max(1,y.width>>ct),et=Math.max(1,y.height>>ct);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,ct,V,j,et,y.depth,0,it,X,null):e.texImage2D(Y,ct,V,j,et,0,it,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),F(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,L.__webglTexture,0,k(y)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,L.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(S,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let Q=y.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,ct=_(y.stencilBuffer,Y),it=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;F(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(y),ct,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(y),ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,S)}else{let Q=y.textures;for(let Y=0;Y<Q.length;Y++){let ct=Q[Y],it=r.convert(ct.format,ct.colorSpace),X=r.convert(ct.type),V=T(ct.internalFormat,it,X,ct.normalized,ct.colorSpace);F(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k(y),V,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,k(y),V,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,V,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(S,y,U){let Q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(y.depthTexture);Y.__renderTarget=y;let ct=Q?y.depthTexture.image[0]:y.depthTexture.image;(!Y.__webglTexture||ct.width!==y.width||ct.height!==y.height)&&(ct.width=y.width,ct.height=y.height,y.depthTexture.needsUpdate=!0),Q?Mt(y.depthTexture,0):St(y.depthTexture,0);let it=Y.__webglTexture,X=k(y),V=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ot=y.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zi)F(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,V,it,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ot,V,it,0);else if(y.depthTexture.format===as)F(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,V,it,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ot,V,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(S){let y=n.get(S),U=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let Q=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){let Y=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),y.__depthDisposeCallback=Y}y.__boundDepthTexture=Q}if(S.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let Q=0;Q<6;Q++)ae(y.__webglFramebuffer[Q],S,Q);else S.texture.mipmaps.length>0?ae(y.__webglFramebuffer[0],S,0):ae(y.__webglFramebuffer,S,0);else if(U){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),se(y.__webglDepthbuffer[Q],S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ct)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),se(y.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(S,y,U){let Q=n.get(S);y!==void 0&&vt(Q.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&xe(S)}function ue(S){let y=S.texture,U=n.get(S),Q=n.get(y);S.addEventListener("dispose",z),P(S);let Y=S.textures,ct=S.isWebGLCubeRenderTarget===!0,it=Y.length>1;if(it||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),ct){U.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){U.__webglFramebuffer[X]=[];for(let V=0;V<y.mipmaps.length;V++)U.__webglFramebuffer[X][V]=i.createFramebuffer()}else U.__webglFramebuffer[X]=i.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)U.__webglFramebuffer[X]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(it)for(let X=0,V=Y.length;X<V;X++){let ot=n.get(Y[X]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&F(S)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let X=0;X<Y.length;X++){let V=Y[X];U.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[X]);let ot=r.convert(V.format,V.colorSpace),L=r.convert(V.type),j=T(V.internalFormat,ot,L,V.normalized,V.colorSpace,S.isXRRenderTarget===!0),et=k(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,U.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),se(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),he(i.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let V=0;V<y.mipmaps.length;V++)vt(U.__webglFramebuffer[X][V],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,V);else vt(U.__webglFramebuffer[X],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);w(y)?b(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(it){for(let X=0,V=Y.length;X<V;X++){let ot=Y[X],L=n.get(ot),j=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(j=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,L.__webglTexture),he(j,ot),vt(U.__webglFramebuffer,S,ot,i.COLOR_ATTACHMENT0+X,j,0),w(ot)&&b(j)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,Q.__webglTexture),he(X,y),y.mipmaps.length>0)for(let V=0;V<y.mipmaps.length;V++)vt(U.__webglFramebuffer[V],S,y,i.COLOR_ATTACHMENT0,X,V);else vt(U.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,X,0);w(y)?b(X):y.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&xe(S)}function E(S){let y=S.textures;for(let U=0,Q=y.length;U<Q;U++){let Y=y[U];if(w(Y)&&Y.mipmapsAutoUpdate===!0){let ct=A(S),it=n.get(Y).__webglTexture;e.bindTexture(ct,it),b(ct),e.unbindTexture()}}}let B=[];function q(S){if(S.samples>0){if(F(S)===!1){let y=S.textures,U=S.width,Q=S.height,Y=i.COLOR_BUFFER_BIT,ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(S),X=y.length>1;if(X)for(let ot=0;ot<y.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ot=0;ot<y.length;ot++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ot]);let L=n.get(y[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,U,Q,0,0,U,Q,Y,i.NEAREST),c===!0&&(B.length=0,B.push(i.COLOR_ATTACHMENT0+ot),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&B.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ot=0;ot<y.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,it.__webglColorRenderbuffer[ot]);let L=n.get(y[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function k(S){return Math.min(s.maxSamples,S.samples)}function F(S){let y=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tt(S){let y=a.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())}function O(S,y){let U=S.colorSpace,Q=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==Cn&&U!==os&&(pe.getTransfer(U)===Ce?(Q!==ni||Y!==On)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",U)),y}function G(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=Ft,this.resetTextureUnits=Z,this.getTextureUnits=ut,this.setTextureUnits=bt,this.setTexture2D=St,this.setTexture2DArray=At,this.setTexture3D=Ut,this.setTextureCube=Mt,this.rebindTextures=ve,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=F,this.dispose=K}function cv(i,t){function e(n,s=os){let r,a=pe.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===Su)return i.SHORT;if(n===la)return i.UNSIGNED_SHORT;if(n===jc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===ni)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul||n===fl||n===dl||n===_o||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===hl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===yl||n===Ml||n===vl||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Nl||n===yo||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:lv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Ju,g={},M=e.getContextAttributes(),w=null,b=null,A=[],T=[],_=new Jt,v=null,P=null,C=new cn;C.viewport=new Ie;let N=new cn;N.viewport=new Ie;let z=[C,N],J=new qc,D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=A[ht];return St===void 0&&(St=new jr,A[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=A[ht];return St===void 0&&(St=new jr,A[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=A[ht];return St===void 0&&(St=new jr,A[ht]=St),St.getHandSpace()};function nt(ht){let St=T.indexOf(ht.inputSource);if(St===-1)return;let At=A[St];At!==void 0&&(At.update(ht.inputSource,ht.frame,l||a),At.dispatchEvent({type:ht.type,data:ht.inputSource}))}function st(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",pt);for(let ht=0;ht<A.length;ht++){let St=T[ht];St!==null&&(T[ht]=null,A[ht].disconnect(St))}D=null,K=null,p.reset();for(let ht in g)delete g[ht];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),P!==null){let ht=P.camera;ht.fov=P.fov,ht.zoom=P.zoom,ht.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",st),s.addEventListener("inputsourceschange",pt),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ut=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=M.stencil?as:Zi,Ut=M.stencil?ur:gi);let Pt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Gn(f.textureWidth,f.textureHeight,{format:ni,type:On,depthTexture:new ji(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:On,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pt(ht){for(let St=0;St<ht.removed.length;St++){let At=ht.removed[St],Ut=T.indexOf(At);Ut>=0&&(T[Ut]=null,A[Ut].disconnect(At))}for(let St=0;St<ht.added.length;St++){let At=ht.added[St],Ut=T.indexOf(At);if(Ut===-1){for(let Pt=0;Pt<A.length;Pt++)if(Pt>=T.length){T.push(At),Ut=Pt;break}else if(T[Pt]===null){T[Pt]=At,Ut=Pt;break}if(Ut===-1)break}let Mt=A[Ut];Mt&&Mt.connect(At)}}function $(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let St=ht.near,At=ht.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(At=p.depthFar)),J.near=N.near=C.near=St,J.far=N.far=C.far=At,(D!==J.near||K!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),D=J.near,K=J.far),J.layers.mask=ht.layers.mask|6,C.layers.mask=J.layers.mask&-5,N.layers.mask=J.layers.mask&-3;let Ut=ht.parent,Mt=J.cameras;$(J,Ut);for(let Pt=0;Pt<Mt.length;Pt++)$(Mt[Pt],Ut);J.projectionMatrix.copy(C.projectionMatrix),J.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&ht.isPerspectiveCamera&&(P={camera:ht,fov:ht.fov,zoom:ht.zoom}),Z(ht,J,Ut)};function Z(ht,St,At){At===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy(At.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Ks*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ht){c=ht,f!==null&&(f.fixedFoveation=ht),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ht)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(ht){return g[ht]};let ut=null;function bt(ht,St){if(h=St.getViewerPose(l||a),m=St,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ut=!1;At.length!==J.cameras.length&&(J.cameras.length=0,Ut=!0);for(let Bt=0;Bt<At.length;Bt++){let he=At[Bt],_e=null;if(d!==null)_e=d.getViewport(he);else{let Re=u.getViewSubImage(f,he);_e=Re.viewport,Bt===0&&(t.setRenderTargetTextures(b,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(b))}let Zt=z[Bt];Zt===void 0&&(Zt=new cn,Zt.layers.enable(Bt),Zt.viewport=new Ie,z[Bt]=Zt),Zt.matrix.fromArray(he.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(he.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(_e.x,_e.y,_e.width,_e.height),Bt===0&&(J.matrix.copy(Zt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Ut===!0&&J.cameras.push(Zt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Bt=u.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<At.length;Bt++){let he=At[Bt].camera;if(he){let _e=g[he];_e||(_e=new ja,g[he]=_e);let Zt=u.getCameraImage(he);_e.sourceTexture=Zt}}}}for(let At=0;At<A.length;At++){let Ut=T[At],Mt=A[At];Ut!==null&&Mt!==void 0&&Mt.update(Ut,St,l||a)}ut&&ut(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),m=null}let Ft=new Dm;Ft.setAnimationLoop(bt),this.setAnimationLoop=function(ht){ut=ht},this.dispose=function(){}}},uv=new Vt,Wm=new ie;Wm.set(-1,0,0,0,1,0,0,0,1);function fv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Bu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,M,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===_n&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===_n&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),w=M.envMap,b=M.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,M,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,t,e,n){let s={},r={};function a(M,w){let b=w.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,w){let b=s[M.id];b===void 0&&(m(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(M,A);let T=t.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let w=i.createBuffer(),b=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],b=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,_=b.length;T<_;T++){let v=b[T];if(Array.isArray(v))for(let P=0,C=v.length;P<C;P++)h(v[P],T,P,A);else h(v,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,b,A){if(f(M,w,b,A)===!0){let T=M.__offset,_=M.value;if(Array.isArray(_)){let v=0;for(let P=0;P<_.length;P++){let C=_[P],N=x(C,!0);u(C,M.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function u(M,w,b){typeof M=="number"||typeof M=="boolean"?w[b]=M:M.isMatrix3?(w[b]=M.elements[0],w[b+1]=M.elements[1],w[b+2]=M.elements[2],w[b+3]=0,w[b+4]=M.elements[3],w[b+5]=M.elements[4],w[b+6]=M.elements[5],w[b+7]=0,w[b+8]=M.elements[6],w[b+9]=M.elements[7],w[b+10]=M.elements[8],w[b+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-b),b):M.toArray(w,b)}function f(M,w,b,A){let T=M.value,_=w+"_"+b;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let v=A[_],P=!1;for(let C=0;C<T.length;C++)d(T[C],v,C)===!0&&(P=!0);return P}return d(T,A,_)}function d(M,w,b){if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:ArrayBuffer.isView(M)?w[b]=M.slice():w[b]=M.clone(),!0;{let A=w[b];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return w[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){let w=M.uniforms,b=0,A=16;for(let _=0,v=w.length;_<v;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,N=P.length;C<N;C++){let z=P[C],J=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(w[_])||Array.isArray(z.value),K=b;for(let st=0,pt=J.length;st<pt;st++){let $=J[st],Z=x($,D),ut=b%A,bt=ut%Z.boundary,Ft=ut+bt;b+=bt,Ft!==0&&A-Ft<Z.storage&&(b+=A-Ft),st===0&&(K=b),b+=Z.storage}let nt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new nt((b-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}let T=b%A;return T>0&&(b+=A-T),M.__size=b,M.__cache={},this}function x(M,w){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){let w=M.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function mv(){return Fi===null&&(Fi=new Ms(pv,16,16,Es,xi),Fi.name="DFG_LUT",Fi.minFilter=tn,Fi.magFilter=tn,Fi.wrapS=Nn,Fi.wrapT=Nn,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var kl=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=On}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([sl,il,nl]),g=new Set([On,gi,la,ur,Qc,tl]),M=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],v=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,z=null,J=null,D=null,K=null;this._outputColorSpace=Ke;let nt=0,st=0,pt=null,$=-1,Z=null,ut=new Ie,bt=new Ie,Ft=null,ht=new It(0),St=0,At=e.width,Ut=e.height,Mt=1,Pt=null,Gt=null,Bt=new Ie(0,0,At,Ut),he=new Ie(0,0,At,Ut),_e=!1,Zt=new vs,Re=new Lc,Ee=!1,ke=!1,vt=new Vt,se=new H,ae=new Ie,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ue(){return pt===null?Mt:1}let E=n;function B(R,W){return e.getContext(R,W)}let q,k,F,tt,O,G,S,y,U,Q,Y,ct,it,X,V,ot,L,j,et,xt,_t,mt,wt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),E===null){let W="webgl2";if(E=B(W,R),E===null)throw B(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(R){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ee("WebGLRenderer: "+R.message),R}function jt(){q=new T1(E),q.init(),_t=new cv(E,q),k=new m1(E,q,t,_t),F=new av(E,q),k.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),J=E.createFramebuffer(),D=E.createFramebuffer(),K=E.createFramebuffer(),tt=new C1(E),O=new qM,G=new ov(E,q,F,O,k,_t,tt),S=new E1(C),y=new Ix(E),mt=new d1(E,y),U=new A1(E,y,tt,mt),Q=new I1(E,U,y,mt,tt),j=new P1(E,k,G),V=new g1(O),Y=new XM(C,S,q,k,mt,V),ct=new fv(C,O),it=new KM,X=new tv(q),L=new f1(C,S,F,Q,m,c),ot=new rv(C,Q,k),wt=new dv(E,tt,k,F),et=new p1(E,q,tt),xt=new R1(E,q,tt),tt.programs=Y.programs,C.capabilities=k,C.extensions=q,C.properties=O,C.renderLists=it,C.shadowMap=ot,C.state=F,C.info=tt}x!==On&&(P=new N1(x,e.width,e.height,o,s,r));let yt=new ju(C,E);this.xr=yt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let R=q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R!==void 0&&(Mt=R,this.setSize(At,Ut,!1))},this.getSize=function(R){return R.set(At,Ut)},this.setSize=function(R,W,lt=!0){if(yt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=R,Ut=W,e.width=Math.floor(R*Mt),e.height=Math.floor(W*Mt),lt===!0&&(e.style.width=R+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(At*Mt,Ut*Mt).floor()},this.setDrawingBufferSize=function(R,W,lt){At=R,Ut=W,Mt=lt,e.width=Math.floor(R*lt),e.height=Math.floor(W*lt),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(x===On){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,W,lt,rt){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,W,lt,rt),F.viewport(ut.copy(Bt).multiplyScalar(ue()).round())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,W,lt,rt){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,W,lt,rt),F.scissor(bt.copy(he).multiplyScalar(ue()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){F.setScissorTest(_e=R)},this.setOpaqueSort=function(R){Pt=R},this.setTransparentSort=function(R){Gt=R},this.getClearColor=function(R){return R.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,lt=!0){let rt=0;if(R){let at=!1;if(pt!==null){let Tt=pt.texture.format;at=p.has(Tt)}if(at){let Tt=pt.texture.type,Ot=g.has(Tt),Et=L.getClearColor(),Nt=L.getClearAlpha(),Xt=Et.r,oe=Et.g,ye=Et.b;Ot?(M[0]=Xt,M[1]=oe,M[2]=ye,M[3]=Nt,E.clearBufferuiv(E.COLOR,0,M)):(w[0]=Xt,w[1]=oe,w[2]=ye,w[3]=Nt,E.clearBufferiv(E.COLOR,0,w))}else rt|=E.COLOR_BUFFER_BIT}W&&(rt|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(rt|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&E.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),z=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),L.dispose(),it.dispose(),X.dispose(),G.dispose(),O.dispose(),S.dispose(),Q.dispose(),U.dispose(),mt.dispose(),wt.dispose(),Y.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",vd),yt.removeEventListener("sessionend",bd),Os.stop()};function Wt(R){R.preventDefault(),Wa("WebGLRenderer: Context Lost."),N=!0}function re(){Wa("WebGLRenderer: Context Restored."),N=!1;let R=tt.autoReset,W=ot.enabled,lt=ot.autoUpdate,rt=ot.needsUpdate,at=ot.type;jt(),tt.autoReset=R,ot.enabled=W,ot.autoUpdate=lt,ot.needsUpdate=rt,ot.type=at}function Rt(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function be(R){let W=R.target;W.removeEventListener("dispose",be),Ye(W)}function Ye(R){Jn(R),O.remove(R)}function Jn(R){let W=O.get(R).programs;W!==void 0&&(W.forEach(function(lt){Y.releaseProgram(lt)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,lt,rt,at,Tt){W===null&&(W=xe);let Ot=at.isMesh&&at.matrixWorld.determinantAffine()<0,Et=Mg(R,W,lt,rt,at);F.setMaterial(rt,Ot);let Nt=lt.index,Xt=1;if(rt.wireframe===!0){if(Nt=U.getWireframeAttribute(lt),Nt===void 0)return;Xt=2}let oe=lt.drawRange,ye=lt.attributes.position,kt=oe.start*Xt,Me=(oe.start+oe.count)*Xt;Tt!==null&&(kt=Math.max(kt,Tt.start*Xt),Me=Math.min(Me,(Tt.start+Tt.count)*Xt)),Nt!==null?(kt=Math.max(kt,0),Me=Math.min(Me,Nt.count)):ye!=null&&(kt=Math.max(kt,0),Me=Math.min(Me,ye.count));let sn=Me-kt;if(sn<0||sn===1/0)return;mt.setup(at,rt,Et,lt,Nt);let Ue,De=et;if(Nt!==null&&(Ue=y.get(Nt),De=xt,De.setIndex(Ue)),at.isMesh)rt.wireframe===!0?(F.setLineWidth(rt.wireframeLinewidth*ue()),De.setMode(E.LINES)):De.setMode(E.TRIANGLES);else if(at.isLine){let Mn=rt.linewidth;Mn===void 0&&(Mn=1),F.setLineWidth(Mn*ue()),at.isLineSegments?De.setMode(E.LINES):at.isLineLoop?De.setMode(E.LINE_LOOP):De.setMode(E.LINE_STRIP)}else at.isPoints?De.setMode(E.POINTS):at.isSprite&&De.setMode(E.TRIANGLES);if(at.isBatchedMesh)if(q.get("WEBGL_multi_draw"))De.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Mn=at._multiDrawStarts,Ht=at._multiDrawCounts,An=at._multiDrawCount,Te=Nt?y.get(Nt).bytesPerElement:1,zs=O.get(rt).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)zs.setValue(E,"_gl_DrawID",vn),De.render(Mn[vn]/Te,Ht[vn])}else if(at.isInstancedMesh)De.renderInstances(kt,sn,at.count);else if(lt.isInstancedBufferGeometry){let Mn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ht=Math.min(lt.instanceCount,Mn);De.renderInstances(kt,sn,Ht)}else De.render(kt,sn)};function ki(R,W,lt,rt){z!==null&&R.isNodeMaterial&&z.setObject(rt,R),Ee===!0&&V.setState(R,lt,!1),R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,Ia(R,W,rt),R.side=ei,R.needsUpdate=!0,Ia(R,W,rt),R.side=Le):Ia(R,W,rt)}this.compile=function(R,W,lt=null){lt===null&&(lt=R),z!==null&&z.renderStart(R,W,lt),T=X.get(lt),T.init(W),v.push(T),lt.traverseVisible(function(at){at.isLight&&at.layers.test(W.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),R!==lt&&R.traverseVisible(function(at){at.isLight&&at.layers.test(W.layers)&&(T.pushLight(at),at.castShadow&&T.pushShadow(at))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),ke=this.localClippingEnabled,Ee=V.init(this.clippingPlanes,ke),Ee===!0&&V.setGlobalState(this.clippingPlanes,W),z!==null&&ot.render(T.state.shadowsArray,lt,W);let rt=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Tt=at.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){let Et=Tt[Ot];ki(Et,lt,W,at),rt.add(Et)}else ki(Tt,lt,W,at),rt.add(Tt)}),T=v.pop(),z!==null&&z.renderEnd(),rt},this.compileAsync=function(R,W,lt=null){let rt=this.compile(R,W,lt);return new Promise(at=>{function Tt(){if(rt.forEach(function(Ot){let Nt=O.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&rt.delete(Ot)}),rt.size===0){at(R);return}setTimeout(Tt,10)}q.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ei=null;function _g(R){Ei&&Ei(R)}function vd(){Os.stop()}function bd(){Os.start()}let Os=new Dm;Os.setAnimationLoop(_g),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(R){Ei=R,yt.setAnimationLoop(R),R===null?Os.stop():Os.start()},yt.addEventListener("sessionstart",vd),yt.addEventListener("sessionend",bd),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(R,W);let lt=yt.enabled===!0&&yt.isPresenting===!0,rt=P!==null&&(pt===null||lt)&&P.begin(C,pt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(W),W=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,W,pt),T=X.get(R,v.length),T.init(W),T.state.textureUnits=G.getTextureUnits(),v.push(T),vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Re.setFromArrayCamera(W):Zt.setFromProjectionMatrix(vt,Qn,W.reversedDepth),ke=this.localClippingEnabled,Ee=V.init(this.clippingPlanes,ke),A=it.get(R,_.length),A.init(),_.push(A),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ot=C.xr.getDepthSensingMesh();Ot!==null&&vh(Ot,W,-1/0,C.sortObjects)}vh(R,W,0,C.sortObjects),A.finish(),z!==null&&z.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Pt,Gt),ve=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ve&&L.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&V.beginShadows();let at=T.state.shadowsArray;if(ot.render(at,R,W),Ee===!0&&V.endShadows(),(rt&&P.hasRenderPass())===!1){let Ot=A.opaque,Et=A.transmissive;if(T.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(Et.length>0)for(let Xt=0,oe=Nt.length;Xt<oe;Xt++){let ye=Nt[Xt];wd(Ot,Et,R,ye)}ve&&L.render(R);for(let Xt=0,oe=Nt.length;Xt<oe;Xt++){let ye=Nt[Xt];Sd(A,R,ye,ye.viewport)}}else Et.length>0&&wd(Ot,Et,R,W),ve&&L.render(R),Sd(A,R,W)}pt!==null&&st===0&&(G.updateMultisampleRenderTarget(pt),G.updateRenderTargetMipmap(pt)),rt&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,W),mt.resetDefaultState(),$=-1,Z=null,v.pop(),v.length>0?(T=v[v.length-1],G.setTextureUnits(T.state.textureUnits),Ee===!0&&V.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function vh(R,W,lt,rt){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let Ot=W.isArrayCamera?Re:Zt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){rt&&ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let Et=Q.update(R),Nt=R.material;Nt.visible&&A.push(R,Et,Nt,lt,ae.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ot=W.isArrayCamera?Re:Zt;if(!R.frustumCulled||R.intersectsFrustum(Ot)){let Et=Q.update(R),Nt=R.material;if(rt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ae.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ae.copy(Et.boundingSphere.center)),ae.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Nt)){let Xt=Et.groups;for(let oe=0,ye=Xt.length;oe<ye;oe++){let kt=Xt[oe],Me=Nt[kt.materialIndex];Me&&Me.visible&&A.push(R,Et,Me,lt,ae.z,kt,W)}}else Nt.visible&&A.push(R,Et,Nt,lt,ae.z,null,W)}}}let Tt=R.children;for(let Ot=0,Et=Tt.length;Ot<Et;Ot++)vh(Tt[Ot],W,lt,rt)}function Sd(R,W,lt,rt){let{opaque:at,transmissive:Tt,transparent:Ot}=R;T.setupLightsView(lt),Ee===!0&&V.setGlobalState(C.clippingPlanes,lt),rt&&F.viewport(ut.copy(rt)),at.length>0&&Wo(at,W,lt),Tt.length>0&&Wo(Tt,W,lt),Ot.length>0&&Wo(Ot,W,lt),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wd(R,W,lt,rt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[rt.id]===void 0){let kt=q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[rt.id]=new Gn(1,1,{generateMipmaps:!0,type:kt?xi:On,minFilter:Un,samples:Math.max(4,k.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[rt.id],Ot=rt.viewport||ut;Tt.setSize(Ot.z*C.transmissionResolutionScale,Ot.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(ht),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),ve&&L.render(lt);let oe=C.toneMapping;C.toneMapping=Ni;let ye=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),T.setupLightsView(rt),Ee===!0&&V.setGlobalState(C.clippingPlanes,rt),Wo(R,lt,rt),G.updateMultisampleRenderTarget(Tt),G.updateRenderTargetMipmap(Tt),q.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Me=0,sn=W.length;Me<sn;Me++){let Ue=W[Me],{object:De,geometry:Mn,material:Ht,group:An}=Ue;if(Ht.side===Le&&De.layers.test(rt.layers)){let Te=Ht.side;Ht.side=_n,Ht.needsUpdate=!0,Ed(De,lt,rt,Mn,Ht,An),Ht.side=Te,Ht.needsUpdate=!0,kt=!0}}kt===!0&&(G.updateMultisampleRenderTarget(Tt),G.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Nt,Xt),C.setClearColor(ht,St),ye!==void 0&&(rt.viewport=ye),C.toneMapping=oe}function Wo(R,W,lt){let rt=W.isScene===!0?W.overrideMaterial:null;for(let at=0,Tt=R.length;at<Tt;at++){let Ot=R[at],{object:Et,geometry:Nt,group:Xt}=Ot,oe=Ot.material;oe.allowOverride===!0&&rt!==null&&(oe=rt),Et.layers.test(lt.layers)&&Ed(Et,W,lt,Nt,oe,Xt)}}function Ed(R,W,lt,rt,at,Tt){z!==null&&at.isNodeMaterial&&z.setObject(R,at),R.onBeforeRender(C,W,lt,rt,at,Tt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(C,W,lt,rt,R,Tt),at.transparent===!0&&at.side===Le&&at.forceSinglePass===!1?(at.side=_n,at.needsUpdate=!0,C.renderBufferDirect(lt,W,rt,at,R,Tt),at.side=ei,at.needsUpdate=!0,C.renderBufferDirect(lt,W,rt,at,R,Tt),at.side=Le):C.renderBufferDirect(lt,W,rt,at,R,Tt),R.onAfterRender(C,W,lt,rt,at,Tt)}function Td(R){let W=0;for(let lt of R)lt.texture!==null&&W++;return W}function Ia(R,W,lt){W.isScene!==!0&&(W=xe);let rt=O.get(R),at=T.state.lights,Tt=T.state.shadowsArray,Ot=at.state.version,Et=Y.getParameters(R,at.state,Tt,W,lt,T.state.lightProbeGridArray),Nt=Y.getProgramCacheKey(Et),Xt=rt.programs;rt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,rt.fog=W.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;rt.envMap=S.get(R.envMap||rt.environment,oe),rt.envMapRotation=rt.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",be),Xt=new Map,rt.programs=Xt,rt.programVariants=new Map);let ye=Xt.get(Nt);if(ye!==void 0){if(rt.currentProgram===ye&&rt.lightsStateVersion===Ot)return Rd(R,Et),ye}else Et.uniforms=Y.getUniforms(R),z!==null&&R.isNodeMaterial&&z.build(R,lt,Et),R.onBeforeCompile(Et,C),ye=Y.acquireProgram(Et,Nt),Xt.set(Nt,ye),rt.uniforms=Et.uniforms;let kt=rt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=V.uniform),Rd(R,Et),rt.needsLights=bg(R),rt.lightsStateVersion=Ot,rt.needsLights&&(kt.ambientLightColor.value=at.state.ambient,kt.lightProbe.value=at.state.probe,kt.sunLights.value=at.state.sun,kt.sunLightShadows.value=at.state.sunShadow,kt.directionalLights.value=at.state.directional,kt.directionalLightShadows.value=at.state.directionalShadow,kt.spotLights.value=at.state.spot,kt.spotLightShadows.value=at.state.spotShadow,kt.rectAreaLights.value=at.state.rectArea,kt.ltc_1.value=at.state.rectAreaLTC1,kt.ltc_2.value=at.state.rectAreaLTC2,kt.pointLights.value=at.state.point,kt.pointLightShadows.value=at.state.pointShadow,kt.hemisphereLights.value=at.state.hemi,kt.sunShadowMatrix.value=at.state.sunShadowMatrix,kt.sunShadowCascade.value=at.state.sunShadowCascade,kt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,kt.spotLightMatrix.value=at.state.spotLightMatrix,kt.spotLightMap.value=at.state.spotLightMap,kt.pointShadowMatrix.value=at.state.pointShadowMatrix),rt.numLightProbeGrids=Td(T.state.lightProbeGridArray),rt.currentProgram=ye,rt.uniformsList=null,ye}function yg(R,W,lt,rt,at){let Tt=O.get(R),Ot=Tt.currentProgram.id+","+rt+","+at,Et=Tt.programVariants.get(Ot);return Et===void 0?(Et=Ia(R,W,lt),Tt.programVariants.set(Ot,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=rt,Tt.toneMapping=at),Et}function Ad(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=ua.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Rd(R,W){let lt=O.get(R);lt.outputColorSpace=W.outputColorSpace,lt.batching=W.batching,lt.batchingColor=W.batchingColor,lt.instancing=W.instancing,lt.instancingColor=W.instancingColor,lt.instancingMorph=W.instancingMorph,lt.skinning=W.skinning,lt.morphTargets=W.morphTargets,lt.morphNormals=W.morphNormals,lt.morphColors=W.morphColors,lt.morphTargetsCount=W.morphTargetsCount,lt.numClippingPlanes=W.numClippingPlanes,lt.numIntersection=W.numClipIntersection,lt.vertexAlphas=W.vertexAlphas,lt.vertexTangents=W.vertexTangents,lt.toneMapping=W.toneMapping}function Mg(R,W,lt,rt,at){W.isScene!==!0&&(W=xe),G.resetTextureUnits();let Tt=W.fog,Ot=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?W.environment:null,Et=pt===null?C.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:pe.workingColorSpace,Nt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,Xt=S.get(rt.envMap||Ot,Nt),oe=rt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ye=!!lt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),kt=!!lt.morphAttributes.position,Me=!!lt.morphAttributes.normal,sn=!!lt.morphAttributes.color,Ue=Ni;rt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ue=C.toneMapping);let De=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Mn=De!==void 0?De.length:0,Ht=O.get(rt),An=T.state.lights;if(Ee===!0&&(ke===!0||R!==Z)){let Ve=R===Z&&rt.id===$;V.setState(rt,R,Ve)}let Te=!1,zs=!1;rt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==An.state.version||at.isBatchedMesh&&Ht.batching===!1||!at.isBatchedMesh&&Ht.batching===!0||at.isBatchedMesh&&Ht.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Ht.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Ht.instancing===!1||!at.isInstancedMesh&&Ht.instancing===!0||at.isSkinnedMesh&&Ht.skinning===!1||!at.isSkinnedMesh&&Ht.skinning===!0||at.isInstancedMesh&&Ht.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Ht.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Ht.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Ht.instancingMorph===!1&&at.morphTexture!==null||Ht.envMap!==Xt||rt.fog===!0&&Ht.fog!==Tt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==V.numPlanes||Ht.numIntersection!==V.numIntersection)||Ht.vertexAlphas!==oe||Ht.vertexTangents!==ye||Ht.morphTargets!==kt||Ht.morphNormals!==Me||Ht.morphColors!==sn||Ht.morphTargetsCount!==Mn||Ht.numLightProbeGrids!==Td(T.state.lightProbeGridArray)?Te=!0:(Ht.outputColorSpace!==Et||Ht.toneMapping!==Ue)&&(zs=!0):(Te=!0,Ht.__version=rt.version);let vn=Ht.currentProgram;(Te===!0||zs===!0)&&(vn=zs===!0?yg(rt,W,at,Et,Ue):Ia(rt,W,at),z&&rt.isNodeMaterial&&z.onUpdateProgram(rt,vn,Ht));let Xo=!1,us=!1,Bs=!1,Se=vn.getUniforms(),gn=Ht.uniforms;if(F.useProgram(vn.program)&&(Xo=!0,us=!0,Bs=!0),rt.id!==$&&($=rt.id,us=!0),Xo||Z!==R){F.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(E,"projectionMatrix",R.projectionMatrix),Se.setValue(E,"viewMatrix",R.matrixWorldInverse);let fn=Se.map.cameraPosition;fn!==void 0&&fn.setValue(E,se.setFromMatrixPosition(R.matrixWorld)),k.logarithmicDepthBuffer&&Se.setValue(E,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Se.setValue(E,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,us=!0,Bs=!0)}if(Ht.needsLights&&(An.state.sunShadowMap.length>0&&Se.setValue(E,"sunShadowMap",An.state.sunShadowMap,G),An.state.directionalShadowMap.length>0&&Se.setValue(E,"directionalShadowMap",An.state.directionalShadowMap,G),An.state.spotShadowMap.length>0&&Se.setValue(E,"spotShadowMap",An.state.spotShadowMap,G),An.state.pointShadowMap.length>0&&Se.setValue(E,"pointShadowMap",An.state.pointShadowMap,G)),at.isSkinnedMesh){Se.setOptional(E,at,"bindMatrix"),Se.setOptional(E,at,"bindMatrixInverse");let Ve=at.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Se.setValue(E,"boneTexture",Ve.boneTexture,G))}at.isBatchedMesh&&(Se.setOptional(E,at,"batchingTexture"),Se.setValue(E,"batchingTexture",at._matricesTexture,G),Se.setOptional(E,at,"batchingIdTexture"),Se.setValue(E,"batchingIdTexture",at._indirectTexture,G),Se.setOptional(E,at,"batchingColorTexture"),at._colorsTexture!==null&&Se.setValue(E,"batchingColorTexture",at._colorsTexture,G));let li=lt.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&j.update(at,lt,vn),(us||Ht.receiveShadow!==at.receiveShadow)&&(Ht.receiveShadow=at.receiveShadow,Se.setValue(E,"receiveShadow",at.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&W.environment!==null&&(gn.envMapIntensity.value=W.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=mv()),us){if(Se.setValue(E,"toneMappingExposure",C.toneMappingExposure),Ht.needsLights&&vg(gn,Bs),Tt&&rt.fog===!0&&ct.refreshFogUniforms(gn,Tt),ct.refreshMaterialUniforms(gn,rt,Mt,Ut,T.state.transmissionRenderTarget[R.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ve=b,fn=0;for(let Hi of T.state.lightProbeGridArray)Hi.texture!==null&&(Ve.textures[fn]=Hi.texture,Ve.min[fn]=Hi.boundingBox.min,Ve.max[fn]=Hi.boundingBox.max,Ve.resolution[fn]=Hi.resolution,fn++);for(let Hi in Ve)Ve[Hi].length=fn;gn.probesSH.value=Ve.textures,gn.probesMin.value=Ve.min,gn.probesMax.value=Ve.max,gn.probesResolution.value=Ve.resolution}ua.upload(E,Ad(Ht),gn,G)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ua.upload(E,Ad(Ht),gn,G),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Se.setValue(E,"center",at.center),Se.setValue(E,"modelViewMatrix",at.modelViewMatrix),Se.setValue(E,"normalMatrix",at.normalMatrix),Se.setValue(E,"modelMatrix",at.matrixWorld),rt.uniformsGroups!==void 0){let Ve=rt.uniformsGroups;for(let fn=0,Hi=Ve.length;fn<Hi;fn++){let Pd=Ve[fn];wt.update(Pd,vn),wt.bind(Pd,vn)}}return vn}function vg(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function bg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(R,W,lt){let rt=O.get(R);rt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),O.get(R.texture).__webglTexture=W,O.get(R.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:lt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let lt=O.get(R);lt.__webglFramebuffer=W,lt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,lt=0){pt=R,nt=W,st=lt;let rt=null,at=!1,Tt=!1;if(R){let Et=O.get(R);if(Et.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(E.FRAMEBUFFER,Et.__webglFramebuffer),ut.copy(R.viewport),bt.copy(R.scissor),Ft=R.scissorTest,F.viewport(ut),F.scissor(bt),F.setScissorTest(Ft),$=-1;return}else if(Et.__webglFramebuffer===void 0)G.setupRenderTarget(R);else if(Et.__hasExternalTextures)G.rebindTextures(R,O.get(R.texture).__webglTexture,O.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Et.__boundDepthTexture!==oe){if(oe!==null&&O.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Xt=O.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?rt=Xt[W][lt]:rt=Xt[W],at=!0):R.samples>0&&G.useMultisampledRTT(R)===!1?rt=O.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?rt=Xt[lt]:rt=Xt,ut.copy(R.viewport),bt.copy(R.scissor),Ft=R.scissorTest}else ut.copy(Bt).multiplyScalar(Mt).floor(),bt.copy(he).multiplyScalar(Mt).floor(),Ft=_e;if(lt!==0&&(rt=J),F.bindFramebuffer(E.FRAMEBUFFER,rt)&&F.drawBuffers(R,rt),F.viewport(ut),F.scissor(bt),F.setScissorTest(Ft),at){let Et=O.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+W,Et.__webglTexture,lt)}else if(Tt){let Et=W;for(let Nt=0;Nt<R.textures.length;Nt++){let Xt=O.get(R.textures[Nt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Nt,Xt.__webglTexture,lt,Et)}}else if(R!==null&&lt!==0){let Et=O.get(R.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Et.__webglTexture,lt)}$=-1};function Cd(R){let W=O.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=k.textureFormatReadable(R.format),W.__typeReadable=k.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,lt,rt,at,Tt,Ot,Et=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){F.bindFramebuffer(E.FRAMEBUFFER,Nt);try{let Xt=R.textures[Et],oe=Xt.format,ye=Xt.type;R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Et);let kt=Cd(Xt);if(kt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-rt&&lt>=0&&lt<=R.height-at&&E.readPixels(W,lt,rt,at,_t.convert(oe),_t.convert(ye),Tt)}finally{let Xt=pt!==null?O.get(pt).__webglFramebuffer:null;F.bindFramebuffer(E.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,W,lt,rt,at,Tt,Ot,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=O.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(W>=0&&W<=R.width-rt&&lt>=0&&lt<=R.height-at){F.bindFramebuffer(E.FRAMEBUFFER,Nt);let Xt=R.textures[Et],oe=Xt.format,ye=Xt.type;R.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Et);let kt=Cd(Xt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Me),E.bufferData(E.PIXEL_PACK_BUFFER,Tt.byteLength,E.STREAM_READ),E.readPixels(W,lt,rt,at,_t.convert(oe),_t.convert(ye),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let sn=pt!==null?O.get(pt).__webglFramebuffer:null;F.bindFramebuffer(E.FRAMEBUFFER,sn);let Ue=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await om(E,Ue,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Me),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Tt),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Me),E.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,lt=0){let rt=Math.pow(2,-lt),at=Math.floor(R.image.width*rt),Tt=Math.floor(R.image.height*rt),Ot=W!==null?W.x:0,Et=W!==null?W.y:0;G.setTexture2D(R,0),E.copyTexSubImage2D(E.TEXTURE_2D,lt,0,0,Ot,Et,at,Tt),F.unbindTexture()},this.copyTextureToTexture=function(R,W,lt=null,rt=null,at=0,Tt=0){let Ot,Et,Nt,Xt,oe,ye,kt,Me,sn,Ue=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(lt!==null)Ot=lt.max.x-lt.min.x,Et=lt.max.y-lt.min.y,Nt=lt.isBox3?lt.max.z-lt.min.z:1,Xt=lt.min.x,oe=lt.min.y,ye=lt.isBox3?lt.min.z:0;else{let Se=Math.pow(2,-at);Ot=Math.floor(Ue.width*Se),Et=Math.floor(Ue.height*Se),R.isDataArrayTexture?Nt=Ue.depth:R.isData3DTexture?Nt=Math.floor(Ue.depth*Se):Nt=1,Xt=0,oe=0,ye=0}rt!==null?(kt=rt.x,Me=rt.y,sn=rt.z):(kt=0,Me=0,sn=0);let De=_t.convert(W.format),Mn=_t.convert(W.type),Ht;W.isData3DTexture?(G.setTexture3D(W,0),Ht=E.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),Ht=E.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),Ht=E.TEXTURE_2D),F.activeTexture(E.TEXTURE0),F.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(E.UNPACK_ALIGNMENT,W.unpackAlignment);let An=F.getParameter(E.UNPACK_ROW_LENGTH),Te=F.getParameter(E.UNPACK_IMAGE_HEIGHT),zs=F.getParameter(E.UNPACK_SKIP_PIXELS),vn=F.getParameter(E.UNPACK_SKIP_ROWS),Xo=F.getParameter(E.UNPACK_SKIP_IMAGES);F.pixelStorei(E.UNPACK_ROW_LENGTH,Ue.width),F.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ue.height),F.pixelStorei(E.UNPACK_SKIP_PIXELS,Xt),F.pixelStorei(E.UNPACK_SKIP_ROWS,oe),F.pixelStorei(E.UNPACK_SKIP_IMAGES,ye);let us=R.isDataArrayTexture||R.isData3DTexture,Bs=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Se=O.get(R),gn=O.get(W),li=O.get(Se.__renderTarget),Ve=O.get(gn.__renderTarget);F.bindFramebuffer(E.READ_FRAMEBUFFER,li.__webglFramebuffer),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let fn=0;fn<Nt;fn++)us&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(R).__webglTexture,at,ye+fn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,O.get(W).__webglTexture,Tt,sn+fn)),E.blitFramebuffer(Xt,oe,Xt+Ot,oe+Et,kt,Me,kt+Ot,Me+Et,E.DEPTH_BUFFER_BIT,E.NEAREST);F.bindFramebuffer(E.READ_FRAMEBUFFER,null),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||O.has(R)){let Se=O.get(R),gn=O.get(W);F.bindFramebuffer(E.READ_FRAMEBUFFER,D),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,K);for(let li=0;li<Nt;li++)us?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Se.__webglTexture,at,ye+li):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Se.__webglTexture,at),Bs?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,gn.__webglTexture,Tt,sn+li):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,gn.__webglTexture,Tt),at!==0?E.blitFramebuffer(Xt,oe,Xt+Ot,oe+Et,kt,Me,kt+Ot,Me+Et,E.COLOR_BUFFER_BIT,E.NEAREST):Bs?E.copyTexSubImage3D(Ht,Tt,kt,Me,sn+li,Xt,oe,Ot,Et):E.copyTexSubImage2D(Ht,Tt,kt,Me,Xt,oe,Ot,Et);F.bindFramebuffer(E.READ_FRAMEBUFFER,null),F.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Bs?R.isDataTexture||R.isData3DTexture?E.texSubImage3D(Ht,Tt,kt,Me,sn,Ot,Et,Nt,De,Mn,Ue.data):W.isCompressedArrayTexture?E.compressedTexSubImage3D(Ht,Tt,kt,Me,sn,Ot,Et,Nt,De,Ue.data):E.texSubImage3D(Ht,Tt,kt,Me,sn,Ot,Et,Nt,De,Mn,Ue):R.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Tt,kt,Me,Ot,Et,De,Mn,Ue.data):R.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Tt,kt,Me,Ue.width,Ue.height,De,Ue.data):E.texSubImage2D(E.TEXTURE_2D,Tt,kt,Me,Ot,Et,De,Mn,Ue);F.pixelStorei(E.UNPACK_ROW_LENGTH,An),F.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Te),F.pixelStorei(E.UNPACK_SKIP_PIXELS,zs),F.pixelStorei(E.UNPACK_SKIP_ROWS,vn),F.pixelStorei(E.UNPACK_SKIP_IMAGES,Xo),Tt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&E.generateMipmap(Ht),F.unbindTexture()},this.initRenderTarget=function(R){O.get(R).__webglFramebuffer===void 0&&G.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?G.setTextureCube(R,0):R.isData3DTexture?G.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?G.setTexture2DArray(R,0):G.setTexture2D(R,0),F.unbindTexture()},this.resetState=function(){nt=0,st=0,pt=null,F.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Qu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new le;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=Xm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Xm(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ne(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function tf(i,t){if(t===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ha||t===Mo){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ha)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function qm(i){let t=new Map,e=new Map,n=i.clone();return Ym(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ym(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Ym(i.children[n],t.children[n],e)}var Vl=class extends Li{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new cf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new Wl(e,me.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Wl(e,me.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new bf(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=rs.extractUrlBase(t);a=rs.resolveURL(l,this.path)}else a=rs.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new na(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===jm){try{a[me.KHR_BINARY_GLTF]=new Sf(t)}catch(u){s&&s(u);return}r=JSON.parse(a[me.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case me.KHR_MATERIALS_UNLIT:a[u]=new af;break;case me.KHR_DRACO_MESH_COMPRESSION:a[u]=new wf(r,this.dracoLoader);break;case me.KHR_TEXTURE_TRANSFORM:a[u]=new Ef;break;case me.KHR_MESH_QUANTIZATION:a[u]=new Tf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function gv(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function We(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rf=class{constructor(t){this.parser=t,this.name=me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new It(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ao(h),l.distance=u;break;case"spot":l=new ro(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},af=class{constructor(){this.name=me.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(t,e,n){let s=[];t.color=new It(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Cn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ke))}return Promise.all(s)}},of=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},cf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(r,r)}return Promise.all(s)}},lf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},hf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DISPERSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},uf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ff=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SHEEN}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ke)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_VOLUME}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IOR}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},gf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SPECULAR}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(r[0],r[1],r[2],Cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ke)),Promise.all(s)}},xf=class{constructor(t){this.parser=t,this.name=me.EXT_MATERIALS_BUMP}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},_f=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return We(this.parser,t,this.name)!==null?xn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},Mf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},vf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Wl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},bf=class{constructor(t){this.name=me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Vt,p=new H,g=new He,M=new H(1,1,1),w=new Pn(m.geometry,m.material,f);for(let A=0;A<f;A++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,A),c.SCALE&&M.fromBufferAttribute(c.SCALE,A),w.setMatrixAt(A,x.compose(p,g,M));let b=null;for(let A in c)if(A==="_COLOR_0"){let T=c[A];w.instanceColor=new Wn(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let _=w.geometry;b=new le,b.name=_.name;for(let v in _.attributes)b.setAttribute(v,_.attributes[v]);for(let v in _.morphAttributes)b.morphAttributes[v]=_.morphAttributes[v];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let v of _.groups)b.addGroup(v.start,v.count,v.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),w.geometry=b}let T=c[A];b.setAttribute(A,new Wn(T.array,T.itemSize,T.normalized))}Ae.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},jm="glTF",Eo=12,Km={JSON:1313821514,BIN:5130562},Sf=class{constructor(t){this.name=me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Eo,r=new DataView(t,Eo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Km.JSON){let l=new Uint8Array(t,Eo+a,o);this.content=n.decode(l)}else if(c===Km.BIN){let l=Eo+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Rf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Rf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=pa[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}u(d)},o,l,Cn,f)})})}},Ef=class{constructor(){this.name=me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Tf=class{constructor(){this.name=me.KHR_MESH_QUANTIZATION}},Xl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,p=-2*d+3*f,g=d-f,M=1-p,w=g-f+u;for(let b=0;b!==o;b++){let A=a[x+b+o],T=a[x+b+c]*h,_=a[m+b+o],v=a[m+b]*h;r[b]=M*A+w*T+p*_+g*v}return r}},xv=new He,Af=class extends Xl{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return xv.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zm={9728:Qe,9729:tn,9984:Jc,9985:ca,9986:hr,9987:Un},$m={33071:Nn,33648:qr,10497:ti},ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_v={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},nf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ce({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function pr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Oi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Mv(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function vv(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bv(i){let t,e=i.extensions&&i.extensions[me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+sf(e.attributes):t=i.indices+":"+sf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+sf(i.targets[n]);return t}function sf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var wv=new Vt,Pf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new nr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new co(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new na(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return pr(r,o,s),Oi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[me.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(rs.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=ef[s.type],o=pa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ne(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ef[s.type],l=pa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==u){let g=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,w=e.cache.get(M);w||(x=new l(o,g*d,s.count*d/h),w=new Qr(x,d/h),e.cache.add(M,w)),p=new ta(w,c,f%d/h,m)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),p=new ne(x,c,m);if(s.sparse!==void 0){let g=ef.SCALAR,M=pa[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new M(a[1],w,s.sparse.count*g),T=new l(a[2],b,s.sparse.count*c);o!==null&&(p=new ne(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,v=A.length;_<v;_++){let P=A[_];if(p.setX(P,T[_*c]),c>=2&&p.setY(P,T[_*c+1]),c>=3&&p.setZ(P,T[_*c+2]),c>=4&&p.setW(P,T[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zm[f.magFilter]||tn,h.minFilter=Zm[f.minFilter]||Un,h.wrapS=$m[f.wrapS]||ti,h.wrapT=$m[f.wrapT]||ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==tn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,m){e.parse(f,d,m)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let x=d;e.isImageBitmapLoader===!0&&(x=function(p){let g=new ln(p);g.needsUpdate=!0,d(g)}),e.load(rs.resolveURL(f,r.path),x,void 0,m)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Oi(f,a),f.userData.mimeType=a.mimeType||Sv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[me.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[me.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[me.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ea,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new bs,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ce}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[me.KHR_MATERIALS_UNLIT]){let u=s[me.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new It(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Cn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,Ke)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Le);let h=r.alphaMode||nf.OPAQUE;if(h===nf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===nf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==mn&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==mn&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==mn){let u=r.emissiveFactor;o.emissive=new It().setRGB(u[0],u[1],u[2],Cn)}return r.emissiveTexture!==void 0&&a!==mn&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ke)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Oi(u,r),e.associations.set(u,{materials:t}),r.extensions&&pr(s,u,r),u})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Jm(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],h=bv(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[me.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jm(new le,l,e),l.mode===ii.TRIANGLE_STRIP?f=f.then(d=>tf(d,Mo)):l.mode===ii.TRIANGLE_FAN&&(f=f.then(d=>tf(d,ha))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?yv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=a[d],g,M=l[d];if(p.mode===ii.TRIANGLES||p.mode===ii.TRIANGLE_STRIP||p.mode===ii.TRIANGLE_FAN||p.mode===void 0){let w=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&b?new $i(x,M):new Qt(x,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===ii.LINES)g=new Js(x,M);else if(p.mode===ii.LINE_STRIP)g=new $s(x,M);else if(p.mode===ii.LINE_LOOP)g=new Za(x,M);else if(p.mode===ii.POINTS)g=new js(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&vv(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Oi(g,r),p.extensions&&pr(s,g,p),e.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&pr(s,u[0],r),u[0];let f=new Be;r.extensions&&pr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new cn(Ol.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Oi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Vt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ji(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",M)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let w=0,b=f.length;w<b;w++){let A=f[w],T=d[w],_=m[w],v=x[w],P=p[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,T,_,v,P);if(C)for(let N=0;N<C.length;N++)g.push(C[N])}let M=new no(r,void 0,g);return Oi(M,s),M})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,wv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new H().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Pi:l.length>1?h=new Be:l.length===1?h=l[0]:h=new Ae,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Oi(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let u=new Vt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Be;n.name&&(r.name=s.createUniqueName(n.name)),Oi(r,n),n.extensions&&pr(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(qm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Dn||f instanceof ln)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ts[r.path]===Ts.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(Ts[r.path]){case Ts.weights:h=ns;break;case Ts.rotation:h=is;break;case Ts.translation:case Ts.scale:h=ws;break;default:n.itemSize===1?h=ns:h=ws;break}let u=s.interpolation!==void 0?_v[s.interpolation]:Ys,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let x=new h(c[d]+"."+Ts[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Cf(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof is?Af:Xl;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ev(i,t,e){let n=t.attributes,s=new Vn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),o.normalized){let h=Cf(pa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new H,c=new H;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Cf(pa[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jm(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Rf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return pe.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Oi(i,t),Ev(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Mv(i,t.targets,e):i})}var gt=(i,t,e)=>i<t?t:i>e?e:i,Dt=(i,t,e)=>i+(t-i)*e,Yt=(i,t,e)=>{let n=gt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ls(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ma=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Tv(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Dt(Dt(ma(e,n),ma(e+1,n),a),Dt(ma(e,n+1),ma(e+1,n+1),a),o)}function on(i,t,e=4){let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*Tv(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var zn=4900,$e=1400,te=zn/$e,Ct=zn/2,qn=-2.2,$t={x:-165,z:222,w:120,d:84},Yn={x:126,z:233,w:146,d:134},ga={x:325,z:190,r:78},Qm={x:-1450,z:120,r:560,h:14,ax:0,az:-1},t0={x:250,z:1500,r:520,h:10,ax:1,az:0},Av=[{x:-1665,z:578,r:64},{x:-122,z:1862,r:58}],Rv=[{id:"wildbach",w:9,lake:0,p:[[-1250,-1210],[-1262,-1030],[-1285,-850],[-1305,-670],[-1345,-515],[-1405,-390],[-1470,-285],[-1515,-175],[-1560,-60],[-1590,60],[-1615,180],[-1640,300],[-1662,420],[-1668,530]]},{id:"suedbach",w:9,lake:1,p:[[1580,1228],[1390,1240],[1200,1255],[1020,1268],[860,1285],[720,1310],[600,1345],[490,1400],[390,1460],[300,1530],[200,1600],[100,1660],[10,1730],[-70,1800],[-112,1850]]}],gr={x:885,z:45,r:285,h:25},en={x:905,z:-32,w:190,d:124,t:10.5},Ln={x:0,z:458,w:590,d:62},Oe={x:985,z:128,r:46,y:18.6},a0=(i,t)=>Math.max(Math.abs(i-en.x)-en.w/2,Math.abs(t-en.z)-en.d/2)+(on(i/26+4,t/26,2)-.5)*13,o0=(i,t)=>Math.abs(i-en.x)<110&&Math.abs(t-en.z)<76&&a0(i,t)<3,Yl=[[[[-1600,-1080],[-1380,-1060],[-1150,-980],[-920,-860],[-720,-700],[-560,-520],[-460,-300],[-410,-140],[-385,-40]],125,98,20],[[[1470,1470],[1560,1420],[1640,1300],[1660,1120],[1600,900],[1500,700],[1380,500],[1250,320],[1140,170],[1072,60]],135,108,25],[[[-1220,380],[-1080,520],[-900,700],[-700,880],[-500,1060],[-300,1220],[-160,1330],[-100,1380]],75,11,10]].map(([i,t,e,n])=>({p:i,h:t,a:e,b:n,L:i.reduce((s,r,a)=>a?s+Math.hypot(r[0]-i[a-1][0],r[1]-i[a-1][1]):0,0),x0:Math.min(...i.map(s=>s[0]))-300,x1:Math.max(...i.map(s=>s[0]))+300,z0:Math.min(...i.map(s=>s[1]))-300,z1:Math.max(...i.map(s=>s[1]))+300}));function Cv(i,t,e){let n=1e9,s=0,r=0;for(let a=1;a<e.length;a++){let[o,c]=e[a-1],[l,h]=e[a],u=l-o,f=h-c,d=Math.hypot(u,f),m=gt(((i-o)*u+(t-c)*f)/(d*d),0,1),x=Math.hypot(i-o-u*m,t-c-f*m);x<n&&(n=x,s=r+m*d),r+=d}return[n,s]}function If(i,t){let e=Math.hypot(i,t),n=(on(i/150,t/150,3)-.5)*13+3,s=122*Math.exp(-(((i-20)/225)**2+((t+335)/180)**2));n+=s+(on(i/70+40,t/70,3)-.5)*s*.22;let r=Yt(470,690,e+(on(i/120+9,t/120,2)-.5)*120),a=Math.hypot((i-gr.x)/1.02,(t-gr.z)/1)+(on(i/110+21,t/110+5,2)-.5)*90,o=1-Yt(gr.r*.92,gr.r*1.3,a),c=x=>{let p=i-x.x,g=t-x.z,M=Math.hypot(p,g),w=Yt(.5,.88,(p*x.ax+g*x.az)/(M||1));return[1-Yt(x.r*.92,x.r*(1.3+1.15*w),M+(on(i/110+x.r,t/110-5,2)-.5)*90*(1-w*.6)),w*(1-Yt(x.r*2.3,x.r*2.9,M))]},[l,h]=c(Qm),[u,f]=c(t0),d=Dt(95+on(i/95+3,t/95,4)*175,112+(on(i/320+6,t/320+2,2)-.5)*40,Math.max(h,f));n+=r*d*(1-Math.max(o,l,u)),o>0&&(n=Dt(n,gr.h+(on(i/130+7,t/130+3,3)-.5)*15,o)),l>0&&(n=Dt(n,Qm.h+(on(i/160+2,t/160+9,3)-.5)*34,l)),u>0&&(n=Dt(n,t0.h+(on(i/180+5,t/180+1,3)-.5)*22,u));for(let x of Yl){if(i<x.x0||i>x.x1||t<x.z0||t>x.z1)continue;let[p,g]=Cv(i,t,x.p),M=1-Yt(70,250,p+(on(i/90+1,t/90+7,2)-.5)*70);M>0&&(n=Dt(n,Math.min(n,x.h+(on(i/200+4,t/200,2)-.5)*26,x.a+6+g*.1,x.b+6+(x.L-g)*.1),M))}if(o>.5){let x=Math.hypot(i-Oe.x,(t-Oe.z)/1.1)+(on(i/30,t/30+8,2)-.5)*16;n=Dt(Oe.y-6,n,Yt(Oe.r*.55,Oe.r*1.3,x))}let m=Math.hypot((i-ga.x)/1.15,t-ga.z)+(on(i/40,t/40,2)-.5)*26;return n=Dt(-8,n,Yt(ga.r*.55,ga.r*1.25,m)),n}var Pv=[{id:"tal",w:8,closed:!0,type:"asphalt",p:[[-40,150],[60,165],[150,130],[225,70],[330,60],[430,110],[455,200],[420,290],[320,320],[200,300],[110,330],[0,370],[-130,360],[-250,320],[-330,250],[-350,150],[-300,60],[-210,40],[-130,90]]},{id:"pass",w:7.2,type:"asphalt",p:[[-210,40],[-232,-20],[-190,-80],[-90,-95],[20,-88],[95,-105],[105,-150],[35,-172],[-80,-165],[-160,-185],[-165,-235],[-85,-257],[20,-245],[88,-275],[75,-325],[15,-350],[35,-400],[120,-410],[195,-365],[235,-295],[215,-225],[262,-165],[325,-115],[300,-50],[252,10],[225,70]]},{id:"gasse",w:6,type:"asphalt",p:[[5,158],[12,205],[40,250],[20,310],[0,370]]},{id:"zufahrt",w:6,type:"asphalt",p:[[-130,90],[-150,130],[-162,185]]},{id:"schotter",w:4.6,type:"gravel",p:[[-350,150],[-395,60],[-385,-40],[-330,-120],[-310,-210],[-235,-295],[-130,-325],[-50,-322],[15,-350]]},{id:"kart",w:9,closed:!0,type:"asphalt",kerb:!0,step:2,name:"Kartbahn",p:[[112,183],[150,180],[180,190],[186,210],[166,224],[130,214],[112,228],[128,246],[166,242],[186,258],[172,284],[126,290],[90,280],[92,252],[78,228],[72,200]]},{id:"kartzu",w:5.5,type:"asphalt",p:[[30,229],[52,222],[76,220]]},{id:"cross",w:8,closed:!0,type:"dirt",step:1,name:"Crossstrecke",p:[[-120,-62],[-60,-62],[0,-58],[60,-60],[120,-62],[168,-56],[196,-36],[194,-8],[170,4],[125,-8],[80,-26],[40,-30],[6,-22],[-8,-4],[12,16],[60,16],[110,22],[150,34],[176,50],[140,64],[80,62],[20,60],[-40,52],[-92,46],[-138,34],[-164,6],[-158,-30]]},{id:"crosszu",w:4.6,type:"gravel",p:[[-130,90],[-118,66],[-98,50]]},{id:"seeweg",w:4.2,type:"gravel",p:[[225,70],[215,140],[200,200],[215,260],[200,300]]},{id:"ring",w:7.4,closed:!0,type:"asphalt",name:"Osttal",p:[[757,142],[800,212],[885,248],[985,226],[1052,160],[1072,60],[1040,-50],[960,-122],[860,-134],[772,-88],[728,-8],[727,75]]},{id:"tunnel",w:8,type:"asphalt",lin:!0,tun:1,p:[[455,200],[482,196],[520,182],[570,168],[620,160],[670,158],[715,152],[757,142]]},{id:"dorf",w:6,type:"asphalt",p:[[727,75],[775,62],[830,72],[880,96],[915,150],[920,200],[930,242]]},{id:"hoch",w:7,type:"asphalt",sm:40,mx:.2,tun:1,p:[[860,-134],[838,-182],[780,-205],[712,-198],[655,-232],[662,-290],[712,-330],[690,-382],[618,-392],[560,-352],[505,-322],[452,-346],[395,-382],[335,-384],[288,-346],[264,-310],[235,-295]]},{id:"bruchzu",w:5.4,type:"gravel",p:[[960,-122],[955,-94],[928,-62],[890,-44],[856,-26]]},{id:"feldzu",w:6,type:"asphalt",p:[[0,370],[4,402],[0,446]]},{id:"feld",w:24,type:"asphalt",lin:!0,cw:34,name:"Flugplatz",p:[[-275,458],[0,458],[275,458]]},{id:"westpass",w:7.4,type:"asphalt",sm:40,mx:.2,cap:.12,tun:1,p:[[-330,250],[-420,300],[-540,330],[-680,320],[-820,280],[-960,230],[-1082,152]]},{id:"westring",w:7.6,closed:!0,type:"asphalt",name:"Westtal",p:[[-1080,150],[-1120,-80],[-1260,-200],[-1450,-230],[-1640,-180],[-1780,-40],[-1810,150],[-1740,330],[-1580,430],[-1400,440],[-1220,380],[-1110,280]]},{id:"westschotter",w:5,type:"gravel",p:[[-1260,-200],[-1330,-60],[-1420,60],[-1470,200],[-1540,330],[-1580,430]]},{id:"suedpass",w:7.4,type:"asphalt",sm:40,mx:.2,cap:.12,tun:1,p:[[320,320],[360,420],[380,560],[350,720],[300,880],[262,1010],[251,1128]]},{id:"suedring",w:7.6,closed:!0,type:"asphalt",name:"S\xFCdtal",p:[[250,1130],[480,1200],[600,1380],[590,1600],[450,1790],[250,1850],[40,1780],[-90,1600],[-100,1380],[20,1200]]},{id:"suedgerade",w:10,type:"asphalt",lin:!0,p:[[20,1200],[450,1790]]},{id:"westberg",w:6.4,type:"asphalt",sm:14,cap:.12,dead:!0,p:[[-1640,-180],[-1645,-300],[-1610,-400],[-1520,-450],[-1490,-470],[-1488,-495],[-1510,-512],[-1760,-610],[-1790,-628],[-1792,-655],[-1768,-672],[-1520,-775],[-1492,-795],[-1490,-820],[-1512,-837],[-1760,-940],[-1790,-958],[-1792,-985],[-1768,-1002],[-1600,-1080],[-1560,-1125]]},{id:"suedberg",w:6.4,type:"asphalt",sm:14,cap:.12,dead:!0,p:[[597,1490],[700,1495],[800,1505],[850,1530],[880,1620],[905,1650],[930,1652],[948,1630],[1040,1390],[1060,1360],[1085,1355],[1105,1375],[1200,1620],[1220,1650],[1245,1652],[1265,1630],[1360,1390],[1380,1360],[1405,1355],[1425,1375],[1470,1470],[1485,1520]]},{id:"hoehwest",w:6.8,type:"asphalt",sm:40,mx:.2,cap:.12,tun:1,p:Yl[0].p},{id:"hoehsued",w:6.8,type:"asphalt",sm:40,mx:.2,cap:.12,tun:1,p:Yl[1].p},{id:"panorama",w:6.8,type:"asphalt",sm:40,mx:.2,cap:.12,tun:1,p:Yl[2].p},{id:"wald",w:3.6,type:"gravel",p:[[-395,60],[-438,78],[-462,20],[-440,-30],[-470,-86],[-436,-134],[-458,-190],[-408,-222],[-392,-272],[-340,-262],[-310,-210]]}],Iv=[[-205,238,90,"L"],[-140,206,270,"L"],[-178,252,90,"S"],[-135,245,270,"S"],[-60,345,100,"S",1],[-262,-95,10,"L"],[-268,240,150,"L"],[-20,-300,170,"L"],[60,-205,180,"S"],[-285,180,60,"L"],[270,-20,160,"S"],[270,35,270,"L"],[-1500,0,90,"XL"],[-1650,100,0,"XL"],[-1380,250,200,"L"],[-1300,160,300,"L"],[150,1450,90,"XL"],[380,1550,250,"L"],[868,-60,90,"XL"],[940,-4,270,"XL"],[905,12,90,"L"],[846,-16,100,"L"],[972,-42,180,"S"],[760,20,350,"L"]],Lv={S:{L:4.5,W:3.4,H:1.15},L:{L:8,W:4.4,H:2.5},XL:{L:12,W:6.6,H:3.75}};function e0(i,t,e=3){let n=new to(i.map(o=>new H(o[0],0,o[1])),t,"centripetal"),s=n.getLength();n.arcLengthDivisions=600,n.updateArcLengths();let r=Math.round(s/e),a=[];for(let o=0;o<(t?r:r+1);o++){let c=n.getPointAt(o/r);a.push({x:c.x,z:c.z,h:0})}return{s:a,len:s,step:s/r}}var mr=10,n0=Math.ceil(zn/mr),Zl=class{constructor(){this.roads=[];for(let t of Pv)this.roads.push({...t,...e0(this.square(t),t.closed,t.step)});this.joins(),this.hashGrid=new Map,this.kartH=If(Yn.x,Yn.z)*.4+2.2,this.parkH=If($t.x,$t.z)*.5+1.5,this.feldH=4.6,this.bruchH=gr.h-en.t,this.profile(),this.carve(),this.under(),this.index(),this.water(),this.ramps=Iv.map(([t,e,n,s,r])=>{let a=-n*Math.PI/180,o=Lv[s],c=-Math.sin(a),l=-Math.cos(a),h=this.ground(t-c*o.L/2,e-l*o.L/2,!0).h,u=this.ground(t+c*o.L/2,e+l*o.L/2,!0).h;return{x:t,z:e,yaw:a,t:s,...o,fx:c,fz:l,a:h,b:u}}),this.circles=[],this.boxes=[],this.cgrid=new Map}square(t){if(!["tunnel","hoch","dorf","bruchzu","feldzu","wald","westpass","suedpass","westschotter","westberg","suedberg","hoehwest","hoehsued","panorama"].includes(t.id))return t.p;let e=t.p.map(n=>[...n]);for(let n of[0,1]){n&&e.reverse();let s=this.parent(e[0][0],e[0][1]);if(s){let{o:r,i:a}=s,o=r.s,c=o.length,l=o[a],h=o[(a+c-1)%c],u=o[(a+1)%c],f=Math.hypot(u.x-h.x,u.z-h.z),d=-(u.z-h.z)/f,m=(u.x-h.x)/f,x=1;for(;x<e.length-2&&Math.hypot(e[x][0]-l.x,e[x][1]-l.z)<30;)x++;(e[x][0]-l.x)*d+(e[x][1]-l.z)*m<0&&(d=-d,m=-m),e=[[l.x,l.z],[l.x+d*11,l.z+m*11],[l.x+d*22,l.z+m*22],...e.slice(x)]}n&&e.reverse()}return e}parent(t,e,n){let s=8,r=null;for(let a of this.roads)a!==n&&a.s.forEach((o,c)=>{let l=Math.hypot(o.x-t,o.z-e);l<s&&(a.closed||c>3&&c<a.s.length-4)&&(s=l,r={o:a,i:c})});return r}joins(){this.J=[];for(let t of this.roads)if(!t.closed)for(let e of[0,1]){let n=t.s,s=n[e?n.length-1:0],r=this.parent(s.x,s.z,t);r&&r.o.type!=="dirt"&&this.J.push({r:t,e,o:r.o,i:r.i})}}flat(t,e){let n=e.length;for(let s of this.J){if(s.o!==t)continue;let r=e[s.i],a=e.slice();for(let o=0;o<n;o++){let c=Math.abs(o-s.i);t.closed&&(c=Math.min(c,n-c));let l=c*t.step;l<60&&(a[o]=Dt(r+(e[o]-r)*.25,e[o],Yt(8,60,l)))}for(let o=0;o<n;o++)e[o]=a[o]}}mouths(){for(let t of this.J){let e=t.e?[...t.r.s].reverse():t.r.s,n=t.o.s[t.i],s=e[Math.min(e.length-1,Math.round(9/t.r.step))],r=Math.hypot(s.x-e[0].x,s.z-e[0].z),a=(s.x-e[0].x)/r,o=(s.z-e[0].z)/r,c=-n.dz,l=n.dx;c*a+l*o<0&&(c=-c,l=-l),Object.assign(t,{x:e[0].x,z:e[0].z,q:n,ux:a,uz:o,vx:-o,vz:a,un:a*c+o*l,vn:-o*c+a*l,nx:c,nz:l,s:e,st:t.r.step,hw:t.r.w/2,D0:t.o.w/2-.42,R:t.r.type==="asphalt"?7:0});let h=t.o.s,u=h.length;t.plane=(f,d)=>{let m=gt(((f-n.x)*n.dx+(d-n.z)*n.dz)/t.o.step,-9,9),x=Math.floor(m),p=g=>h[t.o.closed?(t.i+g+u)%u:gt(t.i+g,0,u-1)].h;return Dt(p(x),p(x+1),m-x)},t.w=(f,d)=>Yt(0,15,Math.abs((f-n.x)*c+(d-n.z)*l)-t.o.w/2-1);for(let f=0;f<Math.min(e.length,34/t.st);f++)e[f].j||(e[f].j=t)}}side(t,e,n,s){return t.j?Dt(t.j.plane(e,n),s,t.j.w(e,n)):s}mouth(t,e,n){let s=e-t.x,r=n-t.z;if(s*s+r*r>420)return null;let a=s*t.ux+r*t.uz,o=s*t.vx+r*t.vz,c=a-(t.D0-o*t.vn)/t.un;return c<0||c>9?null:Math.abs(o)<t.hw+this.flare(t,c)?c:null}flare(t,e){let n=gt(1-e/t.R,0,1);return t.R?t.R*(1-Math.sqrt(1-n*n))*.9:0}mouthH(t,e,n){let s=gt((e-t.x)*t.ux+(n-t.z)*t.uz,0,30)/t.st,r=Math.min(t.s.length-2,s|0);return Dt(t.plane(e,n),Dt(t.s[r].h,t.s[r+1].h,Math.min(1,s-r)),t.w(e,n))}roadH0(t,e){let n=this.roadH1(t,e),s=Math.max(Math.abs(t-Ln.x)-Ln.w/2,Math.abs(e-Ln.z)-Ln.d/2);if(s<46&&(n=Dt(this.feldH,n,Yt(2,46,s))),Math.abs(t-en.x)<140&&Math.abs(e-en.z)<106){let r=-a0(t,e);if(r>-4){let a=r/13,o=Math.floor(a),c=gt(o+Yt(.52,.98,a-o),0,3);n=Dt(n,gr.h-en.t*c/3,Yt(-4,1,r))}}return n}roadH1(t,e){let n=Math.max(Math.abs(t-$t.x)-$t.w/2,Math.abs(e-$t.z)-$t.d/2),s=Math.max(Math.abs(t-Yn.x)-Yn.w/2,Math.abs(e-Yn.z)-Yn.d/2),r=If(t,e);return s<26&&(r=Dt(this.kartH+Math.sin(t*.03)*.7+Math.cos(e*.04)*.5,r,Yt(0,26,s))),Dt(this.parkH,r,Yt(4,34,n))}profile(){let t=[];for(let e of this.roads){let n=e.s,s=n.length,r=n.map(o=>Math.max(this.roadH0(o.x,o.z),qn+2.2)),a=o=>e.closed?r[(o+s)%s]:r[gt(o,0,s-1)];for(let o=0;o<3;o++){let c=Math.round((e.sm||(e.type==="gravel"?12:e.type==="dirt"?16:24))/e.step);r=r.map((l,h)=>{let u=0;for(let f=-c;f<=c;f++)u+=a(h+f);return u/(2*c+1)})}if(e.mx)for(let o=0;o<4;o++){let c=e.mx*e.step,l=r.slice(),h=r.slice();for(let u=1;u<s;u++)l[u]=gt(l[u],l[u-1]-c,l[u-1]+c);for(let u=s-2;u>=0;u--)h[u]=gt(h[u],h[u+1]-c,h[u+1]+c);r=l.map((u,f)=>{let d=f/(s-1);return u*(1-d)+h[f]*d}),r=r.map((u,f)=>{let d=0;for(let m=-8;m<=8;m++)d+=a(f+m);return d/17})}if(this.flat(e,r),e.lin){let o=h=>{let u=1e9,f=r[h];for(let d of t)for(let m of d.s){let x=Math.hypot(m.x-n[h].x,m.z-n[h].z);x<u&&(u=x,f=m.h)}return u<8?f:e.id==="feld"?this.feldH:r[h]},c=o(0),l=o(s-1);r=r.map((h,u)=>Dt(c,l,e.id==="feld"?u/(s-1):Yt(0,1,u/(s-1))))}if(!e.closed)for(let o of[0,s-1]){let c=1e9,l=null;for(let h of t)for(let u of h.s){let f=Math.hypot(u.x-n[o].x,u.z-n[o].z);f<c&&(c=f,l=u.h)}if(c<8){let h=3/e.step,u=l-r[o];for(let f=0;f<s;f++)r[f]+=u*(1-Yt(3*h,34*h,Math.abs(f-o)))}}if(e.cap){let o=e.cap*e.step,c=r[0],l=r[s-1];for(let u=0;u<s;u++)r[u]=gt(r[u],c-o*u,c+o*u),e.dead||(r[u]=gt(r[u],l-o*(s-1-u),l+o*(s-1-u)));for(let u=0;u<3;u++){for(let f=1;f<s;f++)r[f]=gt(r[f],r[f-1]-o,r[f-1]+o);for(let f=s-2;f>=0;f--)r[f]=gt(r[f],r[f+1]-o,r[f+1]+o)}let h=r.slice();for(let u=3;u<s-3;u++){let f=0;for(let d=-3;d<=3;d++)f+=h[u+d];r[u]=f/7}}if(n.forEach((o,c)=>{o.h=r[c];let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)],u=Math.hypot(h.x-l.x,h.z-l.z);o.dx=(h.x-l.x)/u,o.dz=(h.z-l.z)/u,o.hb=o.h}),e.tun){let o=n.map(c=>this.roadH0(c.x,c.z)-c.h);e.tuns=[];for(let c=0;c<s;c++)if(o[c]>10){let l=c;for(;l+1<s&&(o[l+1]>8.5||o[l+2]>10);)l++;(l-c)*e.step>24&&e.tuns.push([c,l]),c=l}n.forEach((c,l)=>{let h=e.tuns.some(([u,f])=>l>=u-1&&l<=f+1);c.cw=h?12:gt(26+Math.max(0,o[l])*.4,26,38),c.tu=e.tuns.some(([u,f])=>l>=u&&l<=f)})}e.type==="dirt"&&this.jumps(e),n.forEach((o,c)=>{let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)];o.sl=(h.h-l.h)/(2*e.step)}),t.push(e)}this.mouths()}jumps(t){let e=t.s,n=e.length,s=l=>{let h=e[l%n],u=e[(l+9)%n];return Math.abs(h.dx*u.dz-h.dz*u.dx)},r=(l,h,u)=>{for(let f=0;f<=h;f++){let d=e[(l+f)%n];d.h=d.hb+Math.max(d.h-d.hb,u(f))}},a=l=>l*l*(3-2*l),o=[[26,l=>1.75*a(gt(l/7,0,1))*a(gt((26-l)/11,0,1))],[30,l=>l<4||l>28?0:.42*Math.sin((l-4)/24*Math.PI*10-1.57)+.42],[24,l=>1.35*Math.max(a(gt(l/5,0,1))*a(gt((9-l)/4,0,1)),a(gt((l-13)/4,0,1))*a(gt((24-l)/6,0,1)))],[20,l=>1.1*Math.sin(Math.PI*l/20)**2],[30,l=>2.2*a(gt(l/8,0,1))*a(gt((30-l)/13,0,1))],[38,l=>2.6*Math.max(a(gt(l/7,0,1))*a(gt((11-l)/3,0,1)),a(gt((l-21)/4,0,1))*a(gt((38-l)/11,0,1)))],[44,l=>l<4||l>40?0:.55*Math.sin((l-4)/36*Math.PI*12-1.57)+.55],[32,l=>Math.max(1.5*a(gt(l/6,0,1))*a(gt((10-l)/3,0,1)),1.9*a(gt((l-13)/3,0,1))*a(gt((32-l)/10,0,1)))]],c=0;t.feat=[];for(let l=14;l<n-30;){let h=o[c%o.length][0],u=!0;for(let f=-6;f<h+4;f++)s(l+f+n)>.3&&(u=!1);u?(r(l,h,o[c%o.length][1]),t.feat.push(l),c++,l+=h+14):l+=3}}carve(){let t=$e+1,e=this.H=new Float32Array(t*t),n=this.D=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Float32Array(t*t).fill(26),a=this.TU=new Uint8Array(t*t);for(let c=0;c<t;c++)for(let l=0;l<t;l++)e[c*t+l]=this.roadH0(l*te-Ct,c*te-Ct);this.H0=e.slice();let o=38;for(let c of this.roads)for(let l of c.s){let h=Math.max(0,Math.ceil((l.x-o+Ct)/te)),u=Math.min($e,Math.floor((l.x+o+Ct)/te)),f=Math.max(0,Math.ceil((l.z-o+Ct)/te)),d=Math.min($e,Math.floor((l.z+o+Ct)/te));for(let m=f;m<=d;m++)for(let x=h;x<=u;x++){let p=x*te-Ct-l.x,g=m*te-Ct-l.z,M=Math.hypot(p,g)-c.w/2,w=m*t+x;M<n[w]&&(n[w]=M,s[w]=l.hb,r[w]=l.cw||c.cw||26,a[w]=l.tu?1:0)}}for(let c=0;c<t;c++)for(let l=0;l<t;l++)Math.abs(l*te-Ct-$t.x)<$t.w/2+te&&Math.abs(c*te-Ct-$t.z)<$t.d/2+te&&(e[c*t+l]=this.parkH-.16);for(let c=0;c<e.length;c++)n[c]<30&&(e[c]=Dt(s[c]-.2,e[c],Yt(r[c]<20?2.5:4.5,r[c],n[c])));for(let c of this.roads){let l=c.s,h=l.length,u=c.w/2+te*1.25;for(let f=0;f<h;f++){let d=l[f],m=l[c.closed?(f+h-1)%h:Math.max(0,f-1)],x=l[c.closed?(f+1)%h:Math.min(h-1,f+1)],p=(x.hb-m.hb)/(2*c.step);for(let g=Math.ceil((d.z-u+Ct)/te);g<=(d.z+u+Ct)/te;g++)for(let M=Math.ceil((d.x-u+Ct)/te);M<=(d.x+u+Ct)/te;M++){let w=M*te-Ct-d.x,b=g*te-Ct-d.z,A=w*d.dx+b*d.dz;if(w*w+b*b>u*u||Math.abs(A)>c.step+.6)continue;let T=g*t+M,_=d.hb+p*A-.2;e[T]>_&&(e[T]=_)}}}}under(){let t=$e+1;for(let e of this.J)for(let n=Math.ceil((e.z-22+Ct)/te);n<=(e.z+22+Ct)/te;n++)for(let s=Math.ceil((e.x-22+Ct)/te);s<=(e.x+22+Ct)/te;s++){let r=s*te-Ct,a=n*te-Ct,o=(r-e.x)*e.ux+(a-e.z)*e.uz,c=Math.abs((r-e.x)*e.vx+(a-e.z)*e.vz),l=Math.abs((r-e.q.x)*e.nx+(a-e.q.z)*e.nz);if(o>0&&o<22&&c<e.hw+11||l<e.o.w/2+4&&c<18){let h=n*t+s,u=this.mouthH(e,r,a)-.22;this.H[h]>u?this.H[h]=u:c<e.hw+8&&o<14&&(this.H[h]=Math.max(this.H[h],u-.25))}}}water(){let t=$e+1,e=this.H,n=this.RD=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Uint8Array(t*t);this.lakes=Av.map(a=>{let o=1e9;for(let c=0;c<6.28;c+=.08)o=Math.min(o,this.terrain(a.x+Math.cos(c)*a.r*1.25,a.z+Math.sin(c)*a.r*1.25));return{...a,y:o-.5}}),this.rivers=Rv.map(a=>{let o=this.lakes[a.lake],c=e0(a.p,!1,4),l=c.s,h=l.findIndex(m=>Math.hypot(m.x-o.x,m.z-o.z)<o.r*.82);h>0&&(l=l.slice(0,h+1));let u=l.length;l.forEach((m,x)=>{let p=l[Math.max(0,x-1)],g=l[Math.min(u-1,x+1)],M=Math.hypot(g.x-p.x,g.z-p.z);m.dx=(g.x-p.x)/M,m.dz=(g.z-p.z)/M});let f=1e9;for(let m of l){let x=1e9;for(let p of[-1,-.5,0,.5,1]){let g=m.x-m.dz*p*(a.w/2+2),M=m.z+m.dx*p*(a.w/2+2),w=this.ground(g,M,!0);x=Math.min(x,this.terrain(g,M)-.5,w.d<1?w.h-2.1:1e9)}f=Math.min(f,x),m.y=Math.max(f,o.y+.05)}for(let m=0;m<2;m++){let x=l.map(p=>p.y);for(let p=1;p<u-1;p++)l[p].y=Math.min((x[p-1]+x[p]+x[p+1])/3,l[p-1].y)}let d=a.w/2+8;for(let m of l){let x=Math.max(0,Math.ceil((m.x-d+Ct)/te)),p=Math.min($e,Math.floor((m.x+d+Ct)/te)),g=Math.max(0,Math.ceil((m.z-d+Ct)/te)),M=Math.min($e,Math.floor((m.z+d+Ct)/te));for(let w=g;w<=M;w++)for(let b=x;b<=p;b++){let A=w*t+b,T=Math.hypot(b*te-Ct-m.x,w*te-Ct-m.z)-a.w/2;T<n[A]&&(n[A]=T,s[A]=m.y,r[A]=1)}}return{...a,s:l,step:c.step}});for(let a of this.lakes){let o=a.r*1.5;for(let c=Math.max(0,Math.ceil((a.z-o+Ct)/te));c<=Math.min($e,(a.z+o+Ct)/te);c++)for(let l=Math.max(0,Math.ceil((a.x-o+Ct)/te));l<=Math.min($e,(a.x+o+Ct)/te);l++){let h=l*te-Ct,u=c*te-Ct,f=c*t+l,d=Math.hypot(h-a.x,u-a.z)+(on(h/28+3,u/28,2)-.5)*18-a.r;d<n[f]&&(n[f]=d,s[f]=a.y,r[f]=2)}}for(let a=0;a<e.length;a++){let o=n[a];if(o>8||this.TU[a])continue;let c=o<0?s[a]-(r[a]===2?.6+4.4*Yt(0,-22,o):.35+.45*Yt(0,-3,o)):Dt(s[a]+.3,e[a],Yt(0,8,o));c<e[a]&&(e[a]=c)}}rdist(t,e){let n=$e+1;return this.RD?this.RD[gt(Math.round((e+Ct)/te),0,$e)*n+gt(Math.round((t+Ct)/te),0,$e)]:99}index(){this.roads.forEach((t,e)=>{let n=t.s.length,s=t.closed?n:n-1;for(let r=0;r<s;r++){let a=t.s[r],o=t.s[(r+1)%n],c=t.w/2+3;for(let l=Math.floor((Math.min(a.z,o.z)-c+Ct)/mr);l<=Math.floor((Math.max(a.z,o.z)+c+Ct)/mr);l++)for(let h=Math.floor((Math.min(a.x,o.x)-c+Ct)/mr);h<=Math.floor((Math.max(a.x,o.x)+c+Ct)/mr);h++){let u=l*n0+h,f=this.hashGrid.get(u);f||this.hashGrid.set(u,f=[]),f.push([e,r])}}})}terrain(t,e){let n=gt((t+Ct)/te,0,$e-.001),s=gt((e+Ct)/te,0,$e-.001),r=n|0,a=s|0,o=n-r,c=s-a,l=$e+1,h=this.H,u=a*l+r;return o+c<1?h[u]+(h[u+1]-h[u])*o+(h[u+l]-h[u])*c:h[u+l+1]+(h[u+l]-h[u+l+1])*(1-o)+(h[u+1]-h[u+l+1])*(1-c)}top(t,e){let n=this.H;this.H=this.H0;let s=this.terrain(t,e);return this.H=n,s}tunnelAt(t,e){let n=null,s=1e9;for(let r of this.roads)for(let[a,o]of r.tuns||[])for(let c=a;c<=o;c++){let l=r.s[c],h=(l.x-t)**2+(l.z-e)**2;h<s&&(s=h,n={q:l,w:r.w/2+1.5})}return n&&s<(n.w+2)**2?n:null}ground(t,e,n){let s=this.terrain(t,e),r="grass",a=9,o=this.hashGrid.get(Math.floor((e+Ct)/mr)*n0+Math.floor((t+Ct)/mr));if(o)for(let[l,h]of o){let u=this.roads[l],f=u.s[h],d=u.s[(h+1)%u.s.length],m=d.x-f.x,x=d.z-f.z,p=gt(((t-f.x)*m+(e-f.z)*x)/(m*m+x*x),0,1),g=Math.hypot(t-f.x-m*p,e-f.z-x*p)-u.w/2;if(g<a){a=g;let M=u.type==="dirt"?2.4:1.2;if(g<M){let w=Dt(f.h,d.h,p);(f.j||d.j)&&(w=this.side(f.j?f:d,t,e,w)),s=g<0?w:Dt(w,this.terrain(t,e),g/M),g<.3&&(r=u.type)}}}Math.abs(t-$t.x)<$t.w/2&&Math.abs(e-$t.z)<$t.d/2&&(s=this.parkH,r="asphalt");for(let l of this.J)r!=="asphalt"&&l.R&&this.mouth(l,t,e)!==null&&(s=this.mouthH(l,t,e),r="asphalt",a=-.1);r==="grass"&&t>780&&o0(t,e)&&(r="gravel"),r==="grass"&&this.rdist(t,e)<.8&&(r="gravel");let c=null;if(!n)for(let l of this.ramps){let h=t-l.x,u=e-l.z;if(h*h+u*u>60)continue;let f=h*l.fx+u*l.fz,d=h*-l.fz+u*l.fx;if(Math.abs(f)<l.L/2&&Math.abs(d)<l.W/2){let m=f/l.L+.5,x=Dt(l.a,l.b,m)+l.H*m**1.6+.035;x>s&&(s=x,r="asphalt",c=l)}}return{h:s,type:r,ramp:c,d:a}}addCircle(t,e,n,s,r){let a={x:t,z:e,r:n,h:s,kind:r},o=Math.floor((e+Ct)/12)*420+Math.floor((t+Ct)/12),c=this.cgrid.get(o);return c||this.cgrid.set(o,c=[]),c.push(a),a}near(t,e,n){for(let a of this.movers||[])Math.abs(a.x-t)<3&&Math.abs(a.z-e)<3&&n(a);let s=Math.floor((t+Ct)/12),r=Math.floor((e+Ct)/12);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.cgrid.get((r+a)*420+s+o);if(c)for(let l of c)n(l)}}addBox(t,e,n,s,r,a,o){this.boxes.push({x:t,z:e,c:Math.cos(n),s:Math.sin(n),hw:s,hd:r,top:a,kind:o,r:Math.hypot(s,r)})}};function cs(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Qs(s);return r.colorSpace=Ke,r.anisotropy=8,n&&(r.wrapS=r.wrapT=ti),r}function Nv(i,t,e,n,s,r,a,o=1.5,c=ls(3)){for(let l=0;l<n;l++){let h=s+c()*(r-s)|0;i.fillStyle=`rgba(${h},${h},${h},${a})`;let u=.5+c()*o;i.fillRect(c()*t,c()*e,u,u)}}var Xe={},Kl={value:0},i0={value:new H},s0={value:100};async function c0(i){let t=new nr,e=["grass.jpg","rock.jpg","dirt.jpg","asphalt.jpg","plaster.jpg","wood.jpg","roof.jpg","stone.jpg","plants.webp","far.webp"],n=["rock_n.jpg","dirt_n.jpg","asphalt_n.jpg","plaster_n.jpg","wood_n.jpg","roof_n.jpg","stone_n.jpg","water_n.jpg"];await Promise.all([...e,...n].map(async s=>{let r=await t.loadAsync("textures/"+s);r.wrapS=r.wrapT=ti,r.anisotropy=8,e.includes(s)&&(r.colorSpace=Ke),s.endsWith("webp")&&(r.flipY=!1,r.wrapS=r.wrapT=Nn,r.anisotropy=4),Xe[s.split(".")[0]]=r,i?.()}))}var Df=(i,t,e,n,s,r)=>{let a=Xe[n].image,o=t/r*s;for(let c=0;c<e;c+=o)for(let l=0;l<t;l+=o)i.drawImage(a,l,c,o+1,o+1)},Lf=(i,t,e,n,s,r,a=.12)=>{for(let o of n){let c=i.createLinearGradient(t*(o-a),0,t*(o+a),0);c.addColorStop(0,s+"00"),c.addColorStop(.5,s+r),c.addColorStop(1,s+"00"),i.fillStyle=c,i.fillRect(0,0,t,e)}};function Dv(i,t){return cs(1024,1536,(e,n,s)=>{let r=ls(8+t),a=n/t;if(Df(e,n,s,"asphalt",3,t),Lf(e,n,s,i==="kerb"?[.5]:[.2,.33,.67,.8],"#1b1c1e",i==="kerb"?"66":"40",i==="kerb"?.3:.08),i!=="kerb"){for(let c=0;c<4;c++)e.fillStyle=`rgba(28,29,31,${.14+r()*.14})`,e.fillRect((.08+r()*.6)*n,r()*s,(1+r()*1.6)*a,(.7+r()*2)*a);e.strokeStyle="#1c1d1f99";for(let c=0;c<11;c++){e.lineWidth=1+r()*2;let l=r()*n,h=r()*s,u=r()*6;e.beginPath(),e.moveTo(l,h);for(let f=0;f<60;f++)u+=(r()-.5)*1.1,e.lineTo(l+=Math.cos(u)*7,h+=Math.sin(u)*7+2);e.stroke()}}let o=(c,l,h,u)=>{e.fillStyle="#e6e5de",e.globalAlpha=.86,e.fillRect(c,l,h,u),e.globalAlpha=1;for(let f=0;f<u*h/55;f++)e.fillStyle=`rgba(70,71,74,${r()*.6})`,e.fillRect(c+r()*h,l+r()*u,1+r()*3,1+r()*3)};if(i==="kerb"){for(let c of[0,n-.62*a])for(let l=0;l<12;l++)e.fillStyle=l%2?"#b8222a":"#dedcd4",e.fillRect(c,l*s/12,.62*a,s/12);Nv(e,.62*a,s,1500,20,90,.3,3),o(.68*a,0,.1*a,s),o(n-.78*a,0,.1*a,s)}else o(.18*a,0,.12*a,s),o(n-.3*a,0,.12*a,s),i==="line"&&(o(n/2-.06*a,0,.12*a,s*.25),o(n/2-.06*a,s*.5,.12*a,s*.25))})}var Fv=(i,t)=>cs(1024,1536,(e,n,s)=>{let r=ls(5),a=n/i;if(Df(e,n,s,"dirt",2.6,i),t){e.fillStyle="#4a321caa",e.fillRect(0,0,n,s);for(let o=0;o<26;o++){let c=(.12+r()*.76)*n;e.strokeStyle=`rgba(${r()<.6?"30,19,10":"150,112,74"},${.16+r()*.25})`,e.lineWidth=(.05+r()*.13)*a,e.beginPath();for(let l=-20;l<=s+20;l+=32)e.lineTo(c+Math.sin(l/s*Math.PI*2+o)*.35*a,l);e.stroke()}}else Lf(e,n,s,[.28,.72],"#cdbb98","88",.15),Lf(e,n,s,[.5],"#5f7038","aa",.1);if(!t)for(let o of[0,1])for(let c=0;c<900;c++){let l=r()**2*.5*a,h=r()*s;e.strokeStyle=["#5d7433","#6f8840","#4c612c"][c%3],e.lineWidth=2.5,e.beginPath(),e.moveTo(o?n-l:l,h),e.lineTo((o?n-l:l)+(r()-.5)*16,h-10-r()*12),e.stroke()}});function Nf(i,t){let e=new ce({vertexColors:!0,roughness:.96,side:t?Le:ei});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:Xe.grass},tR:{value:Xe.rock},tD:{value:Xe.dirt},nR:{value:Xe.rock_n}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=mud;wP=position;wN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`).replace("#include <normal_fragment_maps>",i?"#include <normal_fragment_maps>":`#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`)},e}function r0(i,t={}){let e=new ce({map:i,alphaTest:t.at||.42,side:Le,roughness:.92,color:t.color||"#ffffff"});return e.onBeforeCompile=n=>{n.uniforms.uT=Kl,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${t.sway||".012*max(position.y-1.,0.)"}*vec2(1.,.6);
#endif`).replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>"),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},e}var Uv=()=>cs(2048,1434,(i,t,e)=>{let n=t/$t.w;Df(i,t,e,"asphalt",6,$t.w),i.strokeStyle="#f1f1ec",i.lineWidth=.18*n,i.strokeRect(1*n,1*n,t-2*n,e-2*n);for(let r=0;r<t/n/2;r++)for(let a of[0,e-1*n])i.fillStyle=r%2?"#c9242b":"#f0efe9",i.fillRect(r*2*n,a,2*n,1*n);i.fillStyle="#f1f1ec",i.font=`italic 800 ${2.6*n}px "Barlow Condensed",Arial Narrow,Arial`,i.textAlign="center",i.textBaseline="middle",i.fillRect(6*n,12*n,108*n,.14*n),i.fillRect(6*n,19*n,108*n,.14*n);for(let r=0;r<=100;r+=10)i.fillRect((10+r)*n,12*n,.14*n,7*n),r&&i.fillText(r,(10+r)*n,10*n);i.fillText("WHEELIE",16*n,22*n),i.lineWidth=.16*n,i.strokeStyle="#ffffff99";for(let[r,a]of[[30,9],[90,9]])i.beginPath(),i.arc(r*n,70*n>e?e-12*n:70*n,a*n,0,7),i.stroke();i.strokeStyle="#1c1c1e66",i.lineWidth=.22*n;let s=ls(12);for(let r=0;r<46;r++){let a=s()*6,o=(4+s()*10)*n;i.beginPath(),i.arc((12+s()*96)*n,(28+s()*46)*n,o,a,a+1+s()*2),i.stroke()}},!1),Ff=new ce({vertexColors:!0,roughness:.88}),Uf=new ce({vertexColors:!0,roughness:.16,metalness:.25});function l0(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[[],[]];return i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld)),a=s.material.color.clone();s.material.emissiveIntensity&&s.material.emissive.r>.1&&a.copy(s.material.emissive),t&&s.material.name==="body"&&a.set(t);let o=r.attributes.position.count,c=new Float32Array(o*3);for(let l=0;l<o;l++)a.toArray(c,l*3);r.setAttribute("color",new ne(c,3));for(let l of Object.keys(r.attributes))["position","normal","color"].includes(l)||r.deleteAttribute(l);n[s.material.roughness<.35?1:0].push(r)}),n.map(s=>s.length?Qu(s):null)}var Ov,zv=()=>Ov||=Object.fromEntries(["plaster","wood","roof","stone"].map(i=>[i,new ce({vertexColors:!0,map:Xe[i],normalMap:Xe[i+"_n"],roughness:i==="roof"?.8:.92})])),Bv=i=>/^wall_|churchw/.test(i)?"plaster":/^(wood|ply)/.test(i)?"wood":/^(tile|slate)/.test(i)?"roof":i==="stone"?"stone":null;function kv(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e={};return i.traverse(n=>{if(!n.isMesh)return;let s=Bv(n.material.name)||(n.material.roughness<.35?"gloss":"vc"),r=!["gloss","vc"].includes(s),a=n.geometry.clone().applyMatrix4(t.clone().multiply(n.matrixWorld)),o=n.material.color.clone();r&&o.multiplyScalar(1.45),n.material.emissive?.r>.1&&o.copy(n.material.emissive);let c=a.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)o.toArray(l,h*3);a.setAttribute("color",new ne(l,3)),r&&!a.attributes.uv&&a.setAttribute("uv",new ne(new Float32Array(c*2),2));for(let h of Object.keys(a.attributes))(r?["position","normal","color","uv"]:["position","normal","color"]).includes(h)||a.deleteAttribute(h);(e[s]||=[]).push(a)}),Object.entries(e).map(([n,s])=>[Qu(s),n==="gloss"?Uf:n==="vc"?Ff:zv()[n]])}function h0(i,t,e,n,s){let r=n===0,a=E=>t.getObjectByName(E),o=ls(77),c=new Ae,l={tiles:[],water:null},h=(E,B,q={})=>{if(!B.length)return[];let k=[];for(let[F,tt]of kv(a(E))){let O=new Pn(F,tt,B.length);B.forEach((G,S)=>{c.position.set(G.x,G.y,G.z),c.rotation.set(G.pitch||0,G.yaw||0,0,"YXZ");let y=G.s||1;c.scale.set(y,y*(G.sy||1),y),c.updateMatrix(),O.setMatrixAt(S,c.matrix),q.vary&&O.setColorAt(S,new It().setHSL(.25+G.c*.06,.1*G.c,.82+G.c*.18))}),O.castShadow=q.shadow!==!1,O.receiveShadow=!0,O.computeBoundingSphere(),e.add(O),k.push(O)}return k},u=(E,B)=>i.ground(E,B,!0).h,f=Nf(r),d=$e+1,m=i.H,x=50,p=new It,g=new It,M=(E,B)=>{let q=m[B*d+Math.max(0,E-1)],k=m[B*d+Math.min($e,E+1)],F=m[Math.max(0,B-1)*d+E],tt=m[Math.min($e,B+1)*d+E];return new H(q-k,2*te,F-tt).normalize()},w={a:new It("#6b8a3d"),b:new It("#547433"),c:new It("#94a052"),rock:new It("#8b8a84"),rock2:new It("#6e6c68"),snow:new It("#f3f6fa"),dirt:new It("#8d7a55"),forest:new It("#3f5c2b"),kies:new It("#9b9483")};i.forest=(E,B)=>on(E/90+31,B/90+5,3);for(let E=0;E<$e/x;E++)for(let B=0;B<$e/x;B++){let q=(()=>{let Y=(B+.5)*x*te-Ct,ct=(E+.5)*x*te-Ct;for(let it of i.roads)for(let X=0;X<it.s.length;X+=6)if(Math.abs(it.s[X].x-Y)<235&&Math.abs(it.s[X].z-ct)<235)return!1;return!0})(),k=q?2:1,F=x/k+1,tt=new Float32Array(F*F*3),O=new Float32Array(F*F*3),G=new Float32Array(F*F*3),S=new Float32Array(F*F),y=[];for(let Y=0;Y<F;Y++)for(let ct=0;ct<F;ct++){let it=B*x+ct*k,X=E*x+Y*k,V=Y*F+ct,ot=it*te-Ct,L=X*te-Ct,j=m[X*d+it],et=M(it,X);tt.set([ot,q&&(!ct||!Y||ct===F-1||Y===F-1)?j-2:j,L],V*3),O.set([et.x,et.y,et.z],V*3);let xt=on(ot/60,L/60,3),_t=ma(Math.floor((ot+L*.3)/46),Math.floor((L-ot*.3)/62));p.copy(w.a).lerp(w.b,Yt(.35,.65,xt)),j<25&&p.lerp(w.c,_t>.62?.5:_t>.4?.18:0),i.forest(ot,L)>.56&&p.lerp(w.forest,.55);let mt=1-et.y;p.lerp(g.copy(w.rock).lerp(w.rock2,xt),Yt(.17,.33,mt+(xt-.5)*.1)),p.lerp(w.rock,Yt(125,165,j+xt*30)*.8),p.lerp(w.snow,Yt(165,200,j+xt*40)*Yt(.55,.3,mt)),j<qn+1.4&&p.lerp(w.dirt,Yt(qn+1.4,qn+.2,j));let wt=i.RD[X*d+it];wt<6&&p.lerp(w.kies,Yt(6,.5,wt)*.8);let jt=i.D[X*d+it];S[V]=Math.max(Yt(2.5,-1,wt)*.55,Yt(3.2,.2,jt)*.75,j<qn+1.6?Yt(qn+1.6,qn+.3,j):0,i.forest(ot,L)>.58&&j<130?.24:0,ot>780&&o0(ot,L)?.95:0,Math.hypot(ot-Oe.x,L-Oe.z)<Oe.r*1.5?Yt(Oe.y+1.5,Oe.y+.3,j):0);let yt=.9+ma(it,X)*.16;G.set([p.r*yt,p.g*yt,p.b*yt],V*3),ct<F-1&&Y<F-1&&y.push(V,V+F,V+1,V+1,V+F,V+F+1)}let U=new le;U.setAttribute("position",new ne(tt,3)),U.setAttribute("normal",new ne(O,3)),U.setAttribute("color",new ne(G,3)),U.setAttribute("mud",new ne(S,1)),U.setIndex(y);let Q=new Qt(U,f);Q.receiveShadow=!0,e.add(Q)}{let q=[],k=[],F=[];for(let G=0;G<20;G++)for(let S=0;S<=300;S++){let y=S/300*Math.PI*2,U=Math.cos(y),Q=Math.sin(y),Y=G/19,ct=Ct*1.02+Y*1300,it=on(U*5+20,Q*5+20,4),X=1-Math.abs(on(U*ct/130,Q*ct/130,5)*2-1)*2,V=-20+Math.sin(Math.min(1,Y*1.35)*Math.PI/2)*(230+it*620)*(Y>.8?.9:1)+X*120*Y;if(q.push(U*ct,V,Q*ct),p.copy(w.forest).lerp(w.rock,Math.max(Yt(90,210,V),Yt(.02,.14,Y))).lerp(w.snow,Yt(230,330,V+X*60)),k.push(p.r,p.g,p.b),G<19&&S<300){let ot=G*301+S;F.push(ot,ot+300+1,ot+1,ot+1,ot+300+1,ot+300+2)}}let tt=new le;tt.setAttribute("position",new qt(q,3)),tt.setAttribute("color",new qt(k,3)),tt.setAttribute("mud",new qt(new Float32Array(q.length/3),1)),tt.setIndex(F),tt.computeVertexNormals();let O=tt.attributes.normal;for(let G=0;G<O.count;G++)O.getY(G)<0&&O.setXYZ(G,-O.getX(G),-O.getY(G),-O.getZ(G));e.add(new Qt(tt,Nf(!0,!0)))}let b=(E,B)=>{let q=Xe[B].clone();return q.repeat.set(E/2.2,12/2.2),q.needsUpdate=!0,q},A={},T=E=>{let B=E.kerb?"kerb":E.w>20?"bahn":E.type==="asphalt"?E.w>7||E.id==="hoch"?"line":"plain":E.type;return A[B]||=new ce({map:E.type==="asphalt"?Dv(B==="bahn"?"line":B,E.w):Fv(E.w,E.type==="dirt"),normalMap:r?null:b(E.w,E.type==="asphalt"?"asphalt_n":"dirt_n"),roughness:E.type==="asphalt"?.84:.97})};i.roads.forEach((E,B)=>{let q=E.s,k=q.length,F=[],tt=[],O=[],G=[],S=E.closed?k+1:k,y=Math.round(E.len/12),U=E.w/2;for(let ct=0;ct<S;ct++){let it=q[ct%k],X=ct/(S-1)*y,V=E.type==="dirt"?2.4:.5,ot=it.hb-it.h-.3;for(let[L,j,et]of[[-U-V,ot,-V/E.w],[-U,0,0],[0,0,.5],[U,0,1],[U+V,ot,1+V/E.w]]){let xt=it.x-it.dz*L,_t=it.z+it.dx*L,mt=it.h;it.j&&(mt=i.side(it,xt,_t,mt),Math.abs((xt-it.j.q.x)*it.j.nx+(_t-it.j.q.z)*it.j.nz)<it.j.o.w/2-.1&&(mt-=.14)),F.push(xt,mt+j-(E.step<3?0:B*.006),_t),tt.push(et,X);let wt=Math.hypot(it.sl,1);G.push(-it.dx*it.sl/wt,1/wt,-it.dz*it.sl/wt)}if(ct<S-1)for(let L=0;L<4;L++){let j=ct*5+L;O.push(j,j+1,j+5,j+1,j+6,j+5)}}let Q=new le;Q.setAttribute("position",new qt(F,3)),Q.setAttribute("normal",new qt(G,3)),Q.setAttribute("uv",new qt(tt,2)),Q.setIndex(O);let Y=new Qt(Q,T(E));Y.receiveShadow=!0,e.add(Y)});{let E=Xe.asphalt_n.clone();E.needsUpdate=!0;let B=new ce({map:Xe.asphalt,normalMap:r?null:E,roughness:.85}),q=[],k=[];for(let O of i.J){if(!O.R)continue;let G=[],S=[],y=[],U=14,Q=12,Y=(V,ot)=>{let L=V+(O.D0-ot*O.vn)/O.un,j=O.x+O.ux*L+O.vx*ot,et=O.z+O.uz*L+O.vz*ot;return[j,i.mouthH(O,j,et),et]};for(let V=0;V<=U;V++){let ot=9*(V/U)**1.6,L=O.hw+i.flare(O,ot)-.02;for(let j=0;j<=Q;j++){let et=Y(ot,(j/Q*2-1)*L);if(G.push(et[0],et[1]+.012,et[2]),S.push(et[0]/3,et[2]/3),V<U&&j<Q){let xt=V*(Q+1)+j;y.push(xt,xt+1,xt+Q+1,xt+1,xt+Q+2,xt+Q+1)}}}let ct=new le;if(ct.setAttribute("position",new qt(G,3)),ct.setAttribute("uv",new qt(S,2)),ct.setIndex(y),ct.computeVertexNormals(),ct.attributes.normal.getY(0)<0){for(let V=0;V<y.length;V+=3)[y[V],y[V+1]]=[y[V+1],y[V]];ct.setIndex(y),ct.computeVertexNormals()}let it=new Qt(ct,B);it.receiveShadow=!0,e.add(it);let X=O.hw+i.flare(O,.2)*.8;for(let V=-X;V<X-.6;V+=1.5){let ot=q.length/3;for(let[L,j]of[[.12,V],[.12,V+.8],[.27,V+.8],[.27,V]]){let et=Y(L,j);q.push(et[0],et[1]+.02,et[2])}k.push(ot,ot+1,ot+2,ot,ot+2,ot+3)}}let F=new le;F.setAttribute("position",new qt(q,3)),F.setIndex(k),F.computeVertexNormals();let tt=new Qt(F,new ce({color:"#d9d8d0",roughness:.85,side:Le}));tt.receiveShadow=!0,e.add(tt)}{let E=new Qt(new an($t.w,$t.d).rotateX(-Math.PI/2),new ce({map:Uv(),normalMap:r?null:(()=>{let B=Xe.asphalt_n.clone();return B.repeat.set(50,35),B.needsUpdate=!0,B})(),roughness:.86}));E.position.set($t.x,i.parkH+.015,$t.z),E.receiveShadow=!0,e.add(E)}l.water=new Qt(new Qi(120,40).rotateX(-Math.PI/2),new ce({color:"#1f5a5e",roughness:.06,metalness:.25,transparent:!0,opacity:.9,normalMap:Xe.water_n,normalScale:new Jt(.16,.16),envMapIntensity:1.6})),l.water.position.set(ga.x,qn,ga.z),Xe.water_n.repeat.set(9,9),e.add(l.water);{let E=new Qt(new Qi(Oe.r*1.7,40).rotateX(-Math.PI/2),l.water.material);E.position.set(Oe.x,Oe.y,Oe.z),e.add(E)}Hv(i,e);{let E=Xe.water_n.clone();E.wrapS=E.wrapT=ti,E.repeat.set(1,1),E.needsUpdate=!0,l.riverN=E;let B=new ce({vertexColors:!0,roughness:.07,metalness:.2,transparent:!0,opacity:.9,normalMap:E,normalScale:new Jt(.35,.35),envMapIntensity:1.5,side:Le}),q=[],k=[],F=[],tt=[],O=[],G=new It("#2a6366"),S=new It("#e6f0f0"),y=new It;for(let it of i.rivers){let X=it.s,V=X.length,ot=q.length/3,L=0;for(let j=0;j<V;j++){let et=X[j],xt=(X[Math.max(0,j-1)].y-X[Math.min(V-1,j+1)].y)/(2*it.step);y.copy(G).lerp(S,Yt(.035,.2,xt)*.85),j&&(L+=Math.hypot(et.x-X[j-1].x,et.z-X[j-1].z)/9);let _t=it.w/2+1.4;for(let mt of[-1,0,1])q.push(et.x-et.dz*mt*_t,et.y,et.z+et.dx*mt*_t),k.push(y.r,y.g,y.b),F.push(mt*.5+.5,L),tt.push(0,1,0);if(j<V-1)for(let mt=0;mt<2;mt++){let wt=ot+j*3+mt;O.push(wt,wt+1,wt+3,wt+1,wt+4,wt+3)}}}let U=new le;U.setAttribute("position",new qt(q,3)),U.setAttribute("color",new qt(k,3)),U.setAttribute("uv",new qt(F,2)),U.setAttribute("normal",new qt(tt,3)),U.setIndex(O);let Q=new Qt(U,B);Q.receiveShadow=!0,e.add(Q);for(let it of i.lakes){let X=new Qt(new Qi(it.r*1.3,56).rotateX(-Math.PI/2),l.water.material);X.position.set(it.x,it.y,it.z),e.add(X)}let Y=[],ct=(it,X,V,ot,L,j,et,xt)=>Y.push([it,X,V,ot,L,j,et,xt]);for(let it of i.roads){let X=it.s,V=X.length,ot=-1;for(let L=0;L<=V;L++){let j=L<V&&!X[L].tu&&i.rdist(X[L].x,X[L].z)<it.w/2+2;if(j&&ot<0&&(ot=L),j||ot<0)continue;let et=Math.max(0,ot-3),xt=Math.min(V-1,L+2);for(let _t=et;_t<xt;_t++){let mt=X[_t],wt=X[_t+1],jt=Math.hypot(wt.x-mt.x,wt.z-mt.z),yt=Math.atan2(wt.x-mt.x,wt.z-mt.z),Wt=-Math.atan2(wt.h-mt.h,jt),re=(mt.x+wt.x)/2,Rt=(mt.z+wt.z)/2,be=(mt.h+wt.h)/2,Ye=Math.cos(yt),Jn=-Math.sin(yt);ct(re,be-.56,Rt,yt,Wt,it.w+1.2,1,jt+.06);for(let ki of[1,-1]){let Ei=it.w/2+.35;ct(re+Ye*Ei*ki,be+.5,Rt+Jn*Ei*ki,yt,Wt,.4,1.05,jt+.06),i.addCircle(re+Ye*Ei*ki,Rt+Jn*Ei*ki,.5,be+1,"leit"),i.addCircle(mt.x+Ye*Ei*ki,mt.z+Jn*Ei*ki,.5,mt.h+1,"leit")}}for(let _t of[ot,L-1]){let mt=X[_t],wt=Math.atan2(mt.dx,mt.dz),jt=1e9;for(let Wt of[-1,0,1])jt=Math.min(jt,i.terrain(mt.x-mt.dz*Wt*it.w/2,mt.z+mt.dx*Wt*it.w/2));let yt=mt.h-1.04;yt-jt>.3&&ct(mt.x,(yt+jt)/2-.4,mt.z,wt,0,it.w+1.2,yt-jt+.8,1.4)}ot=-1}}if(Y.length){let it=new Pn(new Ze(1,1,1),new ce({color:"#8f8a82",roughness:.93}),Y.length);Y.forEach(([X,V,ot,L,j,et,xt,_t],mt)=>{c.position.set(X,V,ot),c.rotation.set(j,L,0,"YXZ"),c.scale.set(et,xt,_t),c.updateMatrix(),it.setMatrixAt(mt,c.matrix)}),it.castShadow=it.receiveShadow=!0,it.computeBoundingSphere(),e.add(it),i.bridges=Y.length}}let _={houseA:[],houseB:[],houseC:[],gasthaus:[],stadl:[],kirche:[]},v={houseA:[4.6,6.2],houseB:[5.4,7.2],houseC:[4.1,5.5],gasthaus:[6.6,10.2],stadl:[4.2,5.7],kirche:[5.1,11.3]},P=(E,B,q,k)=>{let F=1e9;for(let[G,S]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])F=Math.min(F,u(B+G*4,q+S*4));F+=.25,_[E].push({x:B,y:F,z:q,yaw:k});let[tt,O]=v[E];if(E==="kirche"){let G=Math.cos(k),S=Math.sin(k);i.addBox(B,q,k,5.1,9.1,F+12,"haus"),i.addBox(B-11*S,q-11*G,k,2.6,2.6,F+18,"haus")}else i.addBox(B,q,k,tt,O,F+6,"haus")},C=(E,B,q)=>i.ramps.some(k=>{let F=(E-k.x)*k.fx+(B-k.z)*k.fz;return F>-45&&F<62&&Math.abs((E-k.x)*-k.fz+(B-k.z)*k.fx)<q}),N=(E,B,q)=>i.boxes.every(k=>Math.hypot(k.x-E,k.z-B)>k.r+q),z=(E,B)=>{let q=99;for(let k of i.roads)for(let F of k.s)q=Math.min(q,Math.hypot(F.x-E,F.z-B)-k.w/2);return q};P("kirche",-34,118,Math.PI*.5+.2),P("gasthaus",32,138,Math.PI+.12);let J=["houseA","houseB","houseC","houseA","houseB"],D=(E,B,q,k,F,tt,O,G=o)=>{let S=i.roads.find(Q=>Q.id===E),y=S.s.length,U=0;for(let Q=B*y|0;Q<q*y;Q+=Math.round(k/S.step))for(let Y of tt){let ct=S.s[Q%y],it=F+G()*4,X=ct.x-ct.dz*it*Y,V=ct.z+ct.dx*it*Y;if(U++,!N(X,V,9)||C(X,V,12)||z(X,V)<7.5||i.terrain(X,V)<qn+1.5||i.rdist(X,V)<12||Math.hypot(X-Oe.x,V-Oe.z)<Oe.r*1.55||X>780&&Math.abs(X-en.x)<en.w/2+16&&Math.abs(V-en.z)<en.d/2+16)continue;let ot=Math.atan2(ct.dz*Y,-ct.dx*Y)+Math.PI+(G()-.5)*.16;P(O||J[(U+(G()*2|0))%5],X,V,ot)}};D("gasse",.08,.92,21,13,[1,-1]),D("tal",0,.12,22,15,[1,-1]),D("tal",.9,.995,24,15,[1,-1]),D("tal",.3,.52,62,19,[-1],"houseC"),D("tal",.55,.85,90,24,[1,-1],"stadl"),D("pass",.02,.12,50,20,[1,-1],"stadl"),P("gasthaus",-22,-362,.9),P("stadl",62,-372,2.2),P("stadl",-70,-292,.5),P("houseC",120,-380,.4),P("kirche",846,172,Math.PI*.5-.25),P("gasthaus",812,100,.12),D("dorf",.05,.95,21,13,[1,-1]),D("ring",0,.34,36,17,[1,-1]),D("ring",.84,.98,30,16,[1,-1]),D("ring",.4,.62,64,20,[-1],"stadl");let K=ls(4242);D("westring",0,.1,26,14,[1,-1],null,K),D("westring",.52,.64,70,19,[1,-1],"stadl",K),D("westring",.82,.92,60,18,[1],"stadl",K),D("suedring",0,.09,26,14,[1,-1],null,K),D("suedring",.3,.4,70,19,[-1],"stadl",K),D("suedring",.62,.72,60,18,[1,-1],"houseC",K);for(let[E,B]of[["westberg",1],["suedberg",-1]]){let q=i.roads.find(O=>O.id===E),k=q.s[Math.round(.985*(q.s.length-1))],F=k.x-k.dz*17*B,tt=k.z+k.dx*17*B;P("gasthaus",F,tt,Math.atan2(-k.dz*B,k.dx*B))}i.lakes.forEach((E,B)=>{let q=B?2.5:.55;P("gasthaus",E.x+Math.cos(q)*(E.r+30),E.z+Math.sin(q)*(E.r+30),Math.atan2(Math.cos(q),Math.sin(q)))});for(let E in _)h(E,_[E]);i.houses=Object.entries(_).flatMap(([E,B])=>B.map(q=>({n:E,...q})));let nt=(E,B)=>{let q=cs(512,80,(F,tt,O)=>{F.fillStyle="#23482f",F.fillRect(0,0,tt,O),F.fillStyle="#f4e9c9",F.font="700 52px Georgia,serif",F.textAlign="center",F.textBaseline="middle",F.fillText(E,tt/2,O/2+2)},!1),k=new Qt(new an(5.3,.82),new ce({map:q,roughness:.6}));k.rotation.y=B.yaw+Math.PI,k.position.set(B.x-Math.sin(B.yaw)*9.7,B.y+2.95,B.z-Math.cos(B.yaw)*9.7),e.add(k)};["Hochalm Westblick","Hochalm Sonnseite","Seewirt am Wildsee","Fischerstube am S\xFCdsee"].forEach((E,B)=>_.gasthaus[3+B]&&nt(E,_.gasthaus[3+B])),nt("Gasthof Vollgas",_.gasthaus[0]),nt("Almh\xFCtte Einsechsa",_.gasthaus[1]),nt("Zum lauten Auspuff",_.gasthaus[2]);for(let E of["S","L"])h("ramp"+E,i.ramps.filter(B=>B.t===E||E==="L"&&B.t==="XL").map(B=>({x:B.x,y:(B.a+B.b)/2,z:B.z,yaw:B.yaw,pitch:Math.atan2(B.b-B.a,B.L),s:B.t==="XL"?1.5:1})));Gv(i,e,h);let st=[];for(let E=0;E<30;E++)for(let B of[1,-1]){let q=$t.x+(E-14.5)*4,k=$t.z+B*($t.d/2-.8);B<0&&Math.abs(q+162)<9||(st.push({x:q,z:k,y:i.parkH}),i.addCircle(q,k,.45,i.parkH+.7,"reifen"))}h("reifen",st),i.cones=[];for(let E=0;E<9;E++)i.cones.push({x:$t.x-34+E*8,z:$t.z-14+E%2*2.4,y:i.parkH});l.cones=h("pylone",i.cones),h("tor",[{x:-162,z:$t.z-$t.d/2+.5,y:i.parkH,yaw:0}]);for(let E of[1,-1])i.addCircle(-162+E*5.5,$t.z-$t.d/2+.5,.4,99,"mast");{let E=cs(1024,96,(B,q,k)=>{B.fillStyle="#15161a",B.fillRect(0,0,q,k),B.fillStyle="#fff",B.font='italic 800 78px "Barlow Condensed",Arial',B.textAlign="center",B.textBaseline="middle",B.fillText("SUPERMOTO TRICKPLATZ",q/2,k/2+4)},!1);for(let B of[1,-1]){let q=new Qt(new an(11,1),new ce({map:E}));q.position.set(-162,i.parkH+5,$t.z-$t.d/2+.5+B*.22),q.rotation.y=B>0?0:Math.PI,e.add(q)}}let pt=[],$=[];for(let E of i.roads){if(!["tal","pass","hoch","ring","tunnel","westberg","suedberg","westpass","suedpass","westring","suedring","hoehwest","hoehsued","panorama"].includes(E.id))continue;let B=E.s.length;for(let q=4;q<B-4;q++)for(let k of[1,-1]){if(E.s[q].tu)continue;let F=E.s[q],tt=E.w/2+1.1,O=F.x-F.dz*tt*k,G=F.z+F.dx*tt*k,S=Math.atan2(-F.dx,-F.dz),y=F.h-i.terrain(F.x-F.dz*(tt+13)*k,F.z+F.dx*(tt+13)*k);if(!(i.ground(O,G,!0).d<.8))if(["pass","hoch","westberg","suedberg","westpass","suedpass","hoehwest","hoehsued","panorama"].includes(E.id)&&y>3.6){let Q=S+Math.PI/2;$.push({x:O,z:G,y:F.h-.12,yaw:Q,pitch:0}),q%2===0&&i.addCircle(O,G,.5,F.h+.85,"leit"),i.addCircle(O+F.dx*1.5,G+F.dz*1.5,.5,F.h+.85,"leit")}else q%11===0&&pt.push({x:O,z:G,y:i.terrain(O,G)+.05,yaw:S+(k>0?0:Math.PI)})}}h("pflock",pt,{shadow:!1}),h("leit",$.map(E=>({...E,s:.78})));let Z=(E,B,q,k,F)=>{let tt=cs(1024,96,(O,G,S)=>{O.fillStyle="#15161a",O.fillRect(0,0,G,S),O.fillStyle="#fff",O.font='italic 800 78px "Barlow Condensed",Arial',O.textAlign="center",O.textBaseline="middle",O.fillText(E,G/2,S/2+4)},!1);for(let O of[1,-1]){let G=new Qt(new an(11,1),new ce({map:tt}));G.position.set(B+Math.sin(F)*O*.22,q,k+Math.cos(F)*O*.22),G.rotation.y=F+(O>0?0:Math.PI),e.add(G)}},ut=[],bt=[],Ft=[];for(let E of["kart","cross"]){let B=i.roads.find(O=>O.id===E),q=B.s.length,k=B.s[0],F=Math.atan2(-k.dx,-k.dz);ut.push({x:k.x,z:k.z,y:k.h-.1,yaw:F}),Z(B.name.toUpperCase(),k.x,k.h+4.9,k.z,F);for(let O of[1,-1])i.addCircle(k.x-k.dz*5.5*O,k.z+k.dx*5.5*O,.4,99,"mast");let tt=E==="kart"?1:2;for(let O=0;O<q;O+=tt){let G=B.s[O],S=B.s[(O+Math.round(8/B.step))%q],y=G.dx*S.dz-G.dz*S.dx;if(Math.abs(y)<.24)continue;let U=y>0?-1:1,Q=B.w/2+(E==="kart"?2.6:3),Y=G.x-G.dz*Q*U,ct=G.z+G.dx*Q*U;if(z(Y,ct)<(E==="kart"?2:2.4))continue;let it=i.terrain(Y,ct);(E==="kart"?bt:Ft).push({x:Y,z:ct,y:it,yaw:Math.atan2(-G.dx,-G.dz)+Math.PI/2,s:E==="kart"?1:1.5}),i.addCircle(Y,ct,E==="kart"?.42:.7,it+.75,"reifen")}}h("tor",ut),h("reifen",bt),h("strohq",Ft);let ht=[],St=[],At=[];for(let[E,B,q,k]of[["dorf",.05,.95,9],["gasse",.05,.95,9],["tal",0,.11,10],["tal",.91,.99,10]]){let F=i.roads.find(G=>G.id===E),tt=F.s.length,O=1;for(let G=B*tt|0;G<q*tt;G+=k){let S=F.s[G],y=F.w/2+1.5,U=S.x-S.dz*y*O,Q=S.z+S.dx*y*O;z(U,Q)>1.2&&N(U,Q,1)&&(ht.push({x:U,z:Q,y:u(U,Q),yaw:Math.atan2(-S.dz*-O,-S.dx*O)+0}),i.addCircle(U,Q,.18,u(U,Q)+4,"mast")),O=-O}}h("laterne",ht);for(let E of["pass","hoch","westberg","suedberg","hoehwest","hoehsued","panorama"]){let B=i.roads.find(k=>k.id===E),q=B.s.length;for(let k=6;k<q-6;k+=3){let F=B.s[k-4],tt=B.s[k+4],O=B.s[k],G=F.dx*tt.dz-F.dz*tt.dx;if(Math.abs(G)<.55||O.tu)continue;let S=G>0?-1:1,y=B.w/2+2.4,U=O.x-O.dz*y*S,Q=O.z+O.dx*y*S;z(U,Q)<1.8||St.push({x:U,z:Q,y:Math.max(i.terrain(U,Q),O.h-1.1),yaw:Math.atan2(O.dz*S,-O.dx*S)})}}h("kurve",St,{shadow:!1});{let E=[[-330,205],[-262,150],[-205,108],[-160,62],[-120,72],[-20,82],[70,88],[150,72],[235,22],[300,10]].filter(([k,F])=>z(k,F)>2&&N(k,F,2)),B=[];E.forEach(([k,F],tt)=>{let O=E[Math.max(0,tt-1)],G=E[Math.min(E.length-1,tt+1)],S=Math.atan2(-(G[0]-O[0]),-(G[1]-O[1]));At.push({x:k,z:F,y:u(k,F),yaw:S}),i.addCircle(k,F,.2,u(k,F)+8,"mast")}),h("mast",At);for(let k=0;k+1<At.length;k++)for(let F of[-.95,0,.95]){let tt=S=>[S.x+Math.cos(S.yaw)*F,S.y+8.25,S.z-Math.sin(S.yaw)*F],O=tt(At[k]),G=tt(At[k+1]);for(let S=0;S<10;S++)for(let y of[S/10,(S+1)/10])B.push(Dt(O[0],G[0],y),Dt(O[1],G[1],y)-2.4*4*y*(1-y)*.7,Dt(O[2],G[2],y))}let q=new le;q.setAttribute("position",new qt(B,3)),e.add(new Js(q,new bs({color:"#22252a"})))}{let E=[["tal",.125,1],["tal",.885,-1],["gasse",.97,-1],["dorf",.02,-1,1],["dorf",.98,1,1],["ring",.99,1,1],["ring",.35,1,1]].map(([k,F,tt,O])=>{let G=i.roads.find(Y=>Y.id===k),S=G.s[Math.floor(F*(G.s.length-1))],y=G.w/2+1.9,U=S.x-S.dz*y*-tt,Q=S.z+S.dx*y*-tt;return{x:U,z:Q,ok:O,y:u(U,Q),yaw:Math.atan2(S.dx*tt,S.dz*tt)+Math.PI}});h("tafel",E);let[B,q]=["Vollgasing","Oberkrach"].map(k=>cs(512,176,(F,tt,O)=>{F.fillStyle="#f4f4f0",F.fillRect(0,0,tt,O),F.strokeStyle="#1b3f96",F.lineWidth=12,F.strokeRect(8,8,tt-16,O-16),F.fillStyle="#15161a",F.font='700 86px "Barlow Condensed",Arial',F.textAlign="center",F.textBaseline="middle",F.fillText(k,tt/2,O/2+4)},!1));for(let k of E)for(let F of[1,-1]){let tt=new Qt(new an(2.08,.7),new ce({map:k.ok?q:B,roughness:.5}));tt.position.set(k.x+Math.sin(k.yaw)*.035*F,k.y+2,k.z+Math.cos(k.yaw)*.035*F),tt.rotation.y=k.yaw+(F>0?0:Math.PI),e.add(tt),i.addCircle(k.x,k.z,.3,k.y+2.4,"mast")}}let Ut=[];for(let[E,B,q,k]of[["pass",.6,.71,1],["pass",.62,.72,-1],["schotter",.8,.97,1],["tal",.6,.72,1],["tal",.72,.8,-1],["crosszu",.1,.8,1]]){let F=i.roads.find(O=>O.id===E),tt=F.s.length;for(let O=B*tt|0;O<q*tt;O++){let G=F.s[O],S=F.w/2+3.2,y=G.x-G.dz*S*k,U=G.z+G.dx*S*k;if(z(y,U)<2.5||!N(y,U,3)||C(y,U,5))continue;let Q=u(y,U),Y=y+G.dx*1.5,ct=U+G.dz*1.5;Ut.push({x:y,z:U,y:Q,yaw:Math.atan2(-G.dz,G.dx)}),i.addCircle(y,U,.45,Q+.9,"zaun"),i.addCircle(Y,ct,.45,Q+.9,"zaun")}}h("zaun",Ut);let Mt=[];for(let E=0;E<34&&Mt.length<24;E++){let B=E<18,q=B?-30+(o()-.5)*120:40+(o()-.5)*110,k=B?-330+(o()-.5)*70:85+(o()-.5)*50;z(q,k)<5||!N(q,k,3)||i.ramps.some(F=>Math.hypot(F.x-q,F.z-k)<26)||(Mt.push({x:q,z:k,y:u(q,k)-.03,yaw:o()*6.3}),i.addCircle(q,k,.75,u(q,k)+1.5,"kuh"))}for(let[E,B,q,k]of[[-1450,60,330,14],[250,1500,320,12],[-1640,-800,170,8],[1150,1500,190,8]])for(let F=0,tt=0;F<k*4&&tt<k;F++){let O=E+(K()-.5)*2*q,G=B+(K()-.5)*2*q;z(O,G)<6||!N(O,G,3)||i.rdist(O,G)<6||i.ramps.some(S=>Math.hypot(S.x-O,S.z-G)<26)||(Mt.push({x:O,z:G,y:u(O,G)-.03,yaw:K()*6.3}),i.addCircle(O,G,.75,u(O,G)+1.5,"kuh"),tt++)}h("kuh",Mt),i.cows=Mt;let Pt=[];for(let E=0;E<90&&Pt.length<34;E++){let B=-260+o()*420,q=60+o()*300;z(B,q)<6||!N(B,q,4)||Math.hypot(B-$t.x,(q-$t.z)*1.4)<78||i.ramps.some(k=>Math.hypot(k.x-B,k.z-q)<24)||(Pt.push({x:B,z:q,y:u(B,q),yaw:o()*3}),i.addCircle(B,q,.75,u(B,q)+1.2,"heu"))}h("ballen",Pt);let Gt=[];for(let E=0;E<260;E++){let B=(o()-.5)*1150,q=(o()-.5)*1150;if(z(B,q)<5||!N(B,q,4)||i.ramps.some(tt=>Math.hypot(tt.x-B,tt.z-q)<26)||Math.hypot(B-$t.x,q-$t.z)<80)continue;let k=u(B,q);if(k<30&&o()<.75)continue;let F=.5+o()*1.6;Gt.push({x:B,z:q,y:k-.1,yaw:o()*6,s:F}),i.addCircle(B,q,F*.85,k+F*.6,"fels")}h("fels",Gt),h("bank",[[14,149,3],[-8,141,3],[250,160,1.8],[248,220,1.2],[-2,-345,2.4],[30,-335,.4]].filter(E=>z(E[0],E[1])>1).map(([E,B,q])=>({x:E,z:B,yaw:q,y:u(E,B)})));{let E=[],B=[],q=[];for(let[k,F,tt]of[[-1450,120,380],[250,1500,360]])for(let O=0,G=0;O<90&&G<18;O++){let S=k+(K()-.5)*2*tt,y=F+(K()-.5)*2*tt;z(S,y)<6||!N(S,y,4)||i.rdist(S,y)<8||i.ramps.some(U=>Math.hypot(U.x-S,U.z-y)<24)||(E.push({x:S,z:y,y:u(S,y),yaw:K()*3}),i.addCircle(S,y,.75,u(S,y)+1.2,"heu"),G++)}for(let[k,F,tt,O]of[[-2050,-900,-1350,-380],[740,1750,950,2050]])for(let G=0,S=0;G<900&&S<150;G++){let y=Dt(k,F,K()),U=Dt(tt,O,K()),Q=u(y,U);if(Q<18||z(y,U)<5||!N(y,U,4)||i.rdist(y,U)<4)continue;let Y=.5+K()**2*2.4;B.push({x:y,z:U,y:Q-.15,yaw:K()*6,s:Y}),i.addCircle(y,U,Y*.85,Q+Y*.6,"fels"),S++}for(let k of i.rivers)for(let F=3;F<k.s.length-3;F+=4){if(K()<.35)continue;let tt=k.s[F],O=(K()-.5)*(k.w+7),G=tt.x-tt.dz*O,S=tt.z+tt.dx*O;if(z(G,S)<4)continue;let y=.45+K()*1.1,U=i.terrain(G,S);B.push({x:G,z:S,y:U-.1,yaw:K()*6,s:y}),i.addCircle(G,S,y*.8,U+y*.6,"fels")}for(let k of["westberg","suedberg"]){let F=i.roads.find(G=>G.id===k),tt=F.s.at(-1),O=F.s[F.s.length-12];for(let G of[-6,6]){let S=tt.x-tt.dz*G+tt.dx*4,y=tt.z+tt.dx*G+tt.dz*4;q.push({x:S,z:y,y:u(S,y),yaw:Math.atan2(O.x-tt.x,O.z-tt.z)})}}for(let k of i.lakes)for(let F of[1.6,3.3,4.7]){let tt=k.x+Math.cos(F)*(k.r+9),O=k.z+Math.sin(F)*(k.r+9);z(tt,O)>2&&N(tt,O,2)&&q.push({x:tt,z:O,y:u(tt,O),yaw:Math.atan2(k.x-tt,k.z-O)+Math.PI})}h("ballen",E),h("fels",B),h("bank",q)}let Bt=["fichteA","fichteB","laubA","laubB"],he=[14.6,10.5,11.6,8.4],_e=[[],[],[],[]],Zt=[5200,10500,17e3][n]*(zn/2450)**2,Re=0;for(let E=0;E<141e3*(zn/2450)**2&&Re<Zt;E++){let B=(o()-.5)*(zn-30),q=(o()-.5)*(zn-30),k=i.forest(B,q);if(k<.55&&o()>(k<.42?.012:.07))continue;let F=Math.round((B+Ct)/te),tt=Math.round((q+Ct)/te),O=i.terrain(B,q);if(i.RD[tt*d+F]<5||i.D[tt*d+F]<5.5||i.TU[tt*d+F]&&i.D[tt*d+F]<22||Math.abs(B-Ln.x)<Ln.w/2+8&&Math.abs(q-Ln.z)<Ln.d/2+6||B>780&&Math.abs(B-en.x)<en.w/2+8&&Math.abs(q-en.z)<en.d/2+8||Math.hypot(B-Oe.x,q-Oe.z)<Oe.r*1.6&&O<Oe.y+1.6||O<qn+2||O>158||M(F,tt).y<.74||Math.abs(B-$t.x)<72&&Math.abs(q-$t.z)<54||Math.abs(B-Yn.x)<Yn.w/2&&Math.abs(q-Yn.z)<Yn.d/2||!N(B,q,4)||i.ramps.some(y=>Math.hypot(y.x-B,y.z-q)<12||(U=>U>-42&&U<80&&Math.abs((B-y.x)*-y.fz+(q-y.z)*y.fx)<7)((B-y.x)*y.fx+(q-y.z)*y.fz)))continue;let G=O<30&&o()<(k<.55?.6:.14),S=(G?2:0)+(o()<.45?1:0);_e[S].push({x:B,y:O-.12,z:q,yaw:o()*6.3,s:.72+o()*.55,sy:.9+o()*.25,c:o()}),i.addCircle(B,q,G?.26:.24,O+6,"baum"),Re++}let Ee=r0(Xe.plants),ke=(E,B)=>B.setRGB(1+E*.5,1.05+E*.4,.95+E*.3),vt=new It,se=[420,700,1e3][n],ae=[62,95,125][n],xe=Bt.map((E,B)=>{let q;s.getObjectByName(E).traverse(S=>{S.isMesh&&(q=S.geometry.clone())});let k=q.attributes.position,F=new Float32Array(k.count*3),tt=new H;q.computeBoundingBox();let O=q.boundingBox.max.y;for(let S=0;S<k.count;S++)tt.fromBufferAttribute(k,S),B<2?tt.set(tt.x,.55+Math.hypot(tt.x,tt.z)*.2,tt.z).normalize():(tt.y-=O*.56,tt.normalize(),tt.y+=.45,tt.normalize()),tt.toArray(F,S*3);q.setAttribute("normal",new ne(F,3));for(let S of Object.keys(q.attributes))["position","normal","uv"].includes(S)||q.deleteAttribute(S);let G=new Pn(q,Ee,se);return G.count=0,G.frustumCulled=!1,G.castShadow=!0,G.receiveShadow=!r,G.setColorAt(0,vt),e.add(G),G});{let E=new an(1,1);E.translate(0,.5,0);let B=new oo;B.index=E.index,B.setAttribute("position",E.attributes.position),B.setAttribute("uv",E.attributes.uv),B.setAttribute("normal",E.attributes.normal);let q=[],k=[],F=[];_e.forEach((G,S)=>G.forEach(y=>{q.push(y.x,y.y+.1,y.z),k.push(he[S]*y.s/2,he[S]*y.s*y.sy,S,y.c),ke(y.c,vt),F.push(vt.r,vt.g,vt.b)})),B.setAttribute("ip",new Wn(new Float32Array(q),3)),B.setAttribute("iq",new Wn(new Float32Array(k),4)),B.setAttribute("ic",new Wn(new Float32Array(F),3)),B.instanceCount=q.length/3;let tt=new ce({map:Xe.far,alphaTest:.4,roughness:1,side:Le});tt.onBeforeCompile=G=>{G.uniforms.nC=i0,G.uniforms.nR=s0,G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;`).replace("#include <beginnormal_vertex>","vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);").replace("#include <begin_vertex>","float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);"),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vT;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let O=new Qt(B,tt);O.frustumCulled=!1,e.add(O)}s0.value=ae;let ve=1e9,ue=1e9;l.lod=(E,B)=>{Math.hypot(E-ve,B-ue)<9||(ve=E,ue=B,i0.value.set(E,0,B),_e.forEach((q,k)=>{let F=xe[k],tt=0;for(let O of q)Math.hypot(O.x-E,O.z-B)>=ae||tt>=se||(c.position.set(O.x,O.y,O.z),c.rotation.set(0,O.yaw,0),c.scale.set(O.s,O.s*O.sy,O.s),c.updateMatrix(),F.setMatrixAt(tt,c.matrix),ke(O.c,vt),F.setColorAt(tt++,vt));F.count=tt,F.instanceMatrix.needsUpdate=!0,F.instanceColor.needsUpdate=!0}))};{let E=[1500,4600,9e3][n],B=[26,36,48][n],q=(O,G)=>{let S=new le,y=[],U=[],Q=[],Y=[];for(let ct=0;ct<2;ct++){let it=ct*Math.PI/2+.4,X=Math.cos(it)*.42,V=Math.sin(it)*.42,ot=ct*4;y.push(-X,0,-V,X,0,V,X,G,V,-X,G,-V),U.push(O+.01,.5,O+.24,.5,O+.24,.256,O+.01,.256);for(let L=0;L<4;L++)Q.push(0,1,0);Y.push(ot,ot+1,ot+2,ot,ot+2,ot+3)}return S.setAttribute("position",new qt(y,3)),S.setAttribute("normal",new qt(Q,3)),S.setAttribute("uv",new qt(U,2)),S.setIndex(Y),S},k=r0(Xe.plants,{sway:".06*position.y",at:.35}),F=ls(6),tt=[];for(let[O,G,S]of[[.5,.4,E*.86|0],[.75,.46,E*.14|0]]){let y=new Pn(q(O,G),k,S);y.frustumCulled=!1,y.receiveShadow=!0,y.setColorAt(0,vt),e.add(y),tt.push([y,Array.from({length:S},()=>({u:F()*B,v:F()*B,r:F()*6.3,s:.55+F()*.75,c:F(),kx:1e9,kz:1e9}))])}l.grass=(O,G)=>{for(let[S,y]of tt){let U=!1;for(let Q=0;Q<y.length;Q++){let Y=y[Q],ct=Math.round((O-Y.u)/B),it=Math.round((G-Y.v)/B);if(ct===Y.kx&&it===Y.kz)continue;Y.kx=ct,Y.kz=it,U=!0;let X=Y.u+ct*B,V=Y.v+it*B,ot=i.ground(X,V,!0),L=ot.type==="grass"&&ot.d>.5&&i.rdist(X,V)>1.5&&!(ot.d<8&&i.TU[Math.round((V+Ct)/te)*($e+1)+Math.round((X+Ct)/te)])&&ot.h>qn+.5&&ot.h<145&&!(i.forest(X,V)>.6&&Y.c>.4);c.position.set(X,ot.h-.03,V),c.rotation.set(0,Y.r,0),c.scale.setScalar(L?Y.s*(ot.d<1.4?.6:1):0),c.updateMatrix(),S.setMatrixAt(Q,c.matrix),vt.setRGB(1.45+Y.c*.5,1.5+Y.c*.4,1.15+Y.c*.4),S.setColorAt(Q,vt)}U&&(S.instanceMatrix.needsUpdate=!0,S.instanceColor.needsUpdate=!0)}}}return l.tick=E=>{Kl.value+=E,l.riverN&&(l.riverN.offset.y-=E*.5),Xe.water_n.offset.set(Kl.value*.006,Kl.value*.009)},l}function u0(i,t,e=2){let n=new H(-.45,.62,.5).normalize(),s=new En({side:_n,depthWrite:!1,fog:!1,uniforms:{s:{value:n}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),r=new Qt(new Ss(50,24,16),s);r.frustumCulled=!1,r.renderOrder=-1;let a=new Zs;a.add(r);let o=new Qt(new Qi(45,20).rotateX(-Math.PI/2),new mn({color:"#59683f"}));o.position.y=-3,a.add(o);let c=new fa(t);i.environment=c.fromScene(a,.02).texture,i.environmentIntensity=.8,c.dispose(),i.add(r),i.fog=new qa("#a9c6dd",220,1500);let l=new rr("#fff1d8",3.3);l.castShadow=!0;let h=l.shadow.camera;return h.left=h.bottom=-34,h.right=h.top=34,h.near=1,h.far=190,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.035,i.add(l,l.target),e===0&&l.shadow.mapSize.set(1024,1024),i.add(new io("#bcd8f5","#6b7a45",.55)),(u,f,d)=>{let m=.1328125;u=Math.round(u/m)*m,d=Math.round(d/m)*m,l.target.position.set(u,f,d),l.position.set(u+n.x*95,f+n.y*95,d+n.z*95)}}function ql(i,t,e){let n=[],s=[],r=[],a=i[0].length;i.forEach((c,l)=>c.forEach((h,u)=>{if(n.push(...h),s.push(...t(l,u,h)),l<i.length-1&&u<a-1){let f=l*a+u;e?r.push(f,f+a,f+1,f+1,f+a,f+a+1):r.push(f,f+1,f+a,f+1,f+a+1,f+a)}}));let o=new le;return o.setAttribute("position",new qt(n,3)),o.setAttribute("uv",new qt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Hv(i,t){let e=new ce({color:"#b9b4a8",map:Xe.plaster,normalMap:Xe.plaster_n,roughness:.95,side:Le,emissive:"#3a3122",emissiveIntensity:.55}),n=new ce({map:Xe.stone,normalMap:Xe.stone_n,color:"#d8d4cb",roughness:.95,side:Le}),s=Nf(!1,!0),r=[];for(let c of i.roads)for(let[l,h]of c.tuns||[]){let u=c.w/2+1.5,f=c.s.slice(l,h+1),d=(C,N,z)=>[C.x-C.dz*N,z,C.z+C.dx*N],m=[];m.push([-u,-.4],[-u,1.4],[-u,2.9]);for(let C=1;C<10;C++){let N=Math.PI*(1-C/10);m.push([Math.cos(N)*u,2.9+Math.sin(N)*3.1])}m.push([u,2.9],[u,1.4],[u,-.4]);let x=new Qt(ql(f.map(C=>m.map(([N,z])=>d(C,N,C.h+z))),(C,N)=>[C*c.step/3,N*.55]),e);x.castShadow=!0,x.receiveShadow=!0,t.add(x),f.forEach((C,N)=>{N%3===1&&r.push([...d(C,0,C.h+5.78),Math.atan2(-C.dx,-C.dz)]);for(let z of[1,-1])N%1===0&&i.addCircle(...(J=>[J[0],J[2]])(d(C,z*(u+.55),0)),.62,C.h+5,"tunnel")});let p=[];for(let C=-22;C<=22.1;C+=2)p.push(C);let g=ql(f.map(C=>p.map(N=>{let z=d(C,N,0),J=Math.abs(N)>21;return z[1]=i.top(z[0],z[2])+(J?-1.2:.14),z})),()=>[0,0]),M=g.attributes.position.count,w=new Float32Array(M*3),b=g.attributes.normal,A=new It,T=new It("#547433"),_=new It("#8b8a84"),v=new It("#f3f6fa");for(let C=0;C<M;C++){b.getY(C)<0&&b.setXYZ(C,-b.getX(C),-b.getY(C),-b.getZ(C));let N=g.attributes.position.getY(C);A.copy(T).lerp(_,Math.max(Yt(.17,.33,1-b.getY(C)),Yt(125,165,N)*.8)).lerp(v,Yt(165,205,N)*Yt(.55,.3,1-b.getY(C))),A.toArray(w,C*3)}g.setAttribute("color",new ne(w,3)),g.setAttribute("mud",new ne(new Float32Array(M),1));let P=new Qt(g,s);P.receiveShadow=!0,t.add(P);for(let[C,N]of[[f[0],-1],[f.at(-1),1]]){let z=[[],[]];for(let $=-21;$<=21.01;$+=.5){let Z=d(C,$,0),ut=i.top(Z[0],Z[2])+.55,bt=Math.abs($)<u,Ft=bt?C.h+2.9+3.1*Math.sqrt(1-($/u)**2):Math.min(i.terrain(Z[0],Z[2]),i.terrain(Z[0]+C.dx*N*5,Z[2]+C.dz*N*5))-1.5,ht=N*.05;z[0].push([Z[0]+C.dx*ht,Math.min(Ft,ut),Z[2]+C.dz*ht]),z[1].push([Z[0]+C.dx*ht,ut,Z[2]+C.dz*ht]),Math.abs(Math.abs($)-u)<.26&&(z[0].at(-1)[1]=C.h-1)}let J=ql(z,($,Z,ut)=>[Z*.5/3.2,ut[1]/3.2],!1),D=new Qt(J,n);D.receiveShadow=D.castShadow=!0,t.add(D);let K=[0,.7].map($=>[[u,0],[u+.75,.45]].map(([Z,ut])=>[$,Z,ut])).flat(),nt=($,Z,ut)=>{let bt=[];bt.push(d(C,-Z,C.h-.5));for(let Ft=0;Ft<=12;Ft++){let ht=Math.PI*(1-Ft/12);bt.push(d(C,Math.cos(ht)*Z,C.h+2.9+Math.sin(ht)*(3.1+ut)))}return bt.push(d(C,Z,C.h-.5)),bt.map(Ft=>[Ft[0]+C.dx*N*$,Ft[1],Ft[2]+C.dz*N*$])},st=[nt(0,u,0),nt(.7,u,0),nt(.7,u+.8,.7),nt(0,u+.8,.7)],pt=new Qt(ql(st,($,Z)=>[Z*.5,$*.4]),e);pt.castShadow=!0,t.add(pt)}}let a=new Pn(new Ze(.28,.09,1.7),new mn({color:"#fff0c9"}),r.length),o=new Ae;r.forEach((c,l)=>{o.position.set(c[0],c[1],c[2]),o.rotation.y=c[3],o.updateMatrix(),a.setMatrixAt(l,o.matrix)}),a.computeBoundingSphere(),t.add(a)}function Gv(i,t,e){let n=i.feldH,s=Ln.z,r=(p,g=.85,M=0)=>new ce({color:p,roughness:g,metalness:M}),a=(p,g,M,w,b,A=0)=>{let T=new Qt(p,g);return T.position.set(M,w,b),T.rotation.y=A,T.castShadow=T.receiveShadow=!0,t.add(T),T},o=new ce({color:"#e6e5de",roughness:.8}),c=(p,g,M,w,b=o)=>{let A=new Qt(new an(M,w).rotateX(-Math.PI/2),b);A.position.set(p,n+.022,g),A.receiveShadow=!0,t.add(A)};for(let p of[1,-1])for(let g=0;g<8;g++)c(p*258,s-9.6+g*2.75,16,1.25);let l=(p,g,M,w,b,A=-Math.PI/2)=>{let T=cs(512,160,(v,P,C)=>{v.fillStyle="#e6e5de",v.font='800 130px "Barlow Condensed",Arial',v.textAlign="center",v.textBaseline="middle",v.fillText(p,P/2,C/2+6)},!1),_=new Qt(new an(w,b).rotateX(-Math.PI/2),new ce({map:T,transparent:!0,roughness:.8}));_.position.set(g,n+.026,M),_.rotation.y=A,t.add(_)};c(-212,s,.7,22),l("START",-206,s,12,4),c(188,s,.7,22),c(190,s,.7,22),l("ZIEL",181,s,12,4);for(let p of[100,200,300])c(-212+p,s,.25,22),l(p+" m",-216+p,s+7.4,5,2);let h=r("#9aa3a8",.55,.5),u=r("#23272b",.9),f=r("#c9ccc8",.8);for(let[p,g]of[[-92,"#b3262c"],[-58,"#2c4f7c"],[58,"#3f6b47"]]){let M=s+27,w=11,b=18,A=a(new In(w,w,b,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),new ce({color:g,roughness:.6,metalness:.3,side:Le}),p,n,M+4);a(new Qi(w,24,0,Math.PI).scale(1,.62,1),f,p,n,M+4-b/2+.05,Math.PI),a(new Ze(13,4.6,.1),u,p,n+2.3,M+4-b/2-.03);for(let T of[-1,1])a(new Ze(3.4,4.6,.16),h,p+T*4.9,n+2.3,M+4-b/2-.12);i.addBox(p,M+4,0,w,b/2,n+6,"haus")}let d=(p,g,M,w)=>{let b=new Be,A=r(w,.35,.1),T=r("#f2f1ec",.4),_=new ce({color:"#223038",roughness:.1,metalness:.4}),v=(C,N,z,J,D,K=0,nt=0,st=0)=>{let pt=new Qt(C,N);pt.position.set(z,J,D),pt.rotation.set(K,nt,st),pt.castShadow=!0,b.add(pt)},P=[[.02,3.6],[.16,3.3],[.34,2.2],[.5,1],[.56,0],[.55,-.9],[.48,-1.5],[.4,-1.9],[.16,-2.05],[0,-2.1]].map(C=>new Jt(C[0],C[1]));v(new tr(P,18).rotateX(Math.PI/2).scale(.95,1.15,1),T,0,1.25,0),v(new Ss(.52,16,10).scale(.92,.8,1.5),_,0,1.62,-.35),v(new Ze(9.4,.14,1.35),T,0,2.12,-.35),v(new Ze(9.42,.15,.3),A,0,2.12,-.95),v(new Ze(2.9,.08,.75),T,0,1.38,3.2),v(new Ze(.09,1.25,.85),A,0,1.95,3.25),v(new In(.16,.05,.35,12).rotateX(Math.PI/2),A,0,1.25,-2.2),v(new Ze(1.75,.12,.04),r("#17181a"),0,1.25,-2.28,0,0,.5);for(let C of[1,-1])v(new In(.03,.03,1.75,6),A,C*1.25,1.55,-.35,0,0,C*-1),v(new In(.035,.035,.95,6),T,C*.55,.66,-.2,0,0,C*.75),v(new ts(.17,.075,8,16).rotateY(Math.PI/2),r("#17181a"),C*.88,.25,-.2);v(new In(.03,.03,.7,6),T,0,.6,-1.5),v(new ts(.14,.065,8,16).rotateY(Math.PI/2),r("#17181a"),0,.21,-1.5),b.position.set(p,n,g),b.rotation.y=M,t.add(b),i.addBox(p,g,M,1.1,3,n+2.4,"haus");for(let C of[-1,1])for(let N of[2,3.2,4.3])i.addCircle(p+Math.cos(M)*N*C,g-Math.sin(M)*N*C,.35,0,"mast")};d(-28,s+22,.5,"#c4161d"),d(24,s+21,-.35,"#1742c8"),d(88,s+22,2.6,"#d9a520"),a(new In(.05,.07,6,8),o,120,n+3,s+18);let m=a(new In(.42,.22,2.3,12,3,!0).rotateZ(Math.PI/2),new ce({side:Le,color:"#f0641e",roughness:.9}),121.2,n+5.8,s+18);m.rotation.z=-.16,i.addCircle(120,s+18,.15,n+6,"mast");let x=cs(1024,200,(p,g,M)=>{p.fillStyle="#15161a",p.fillRect(0,0,g,M),p.fillStyle="#fff",p.font='italic 800 120px "Barlow Condensed",Arial',p.textAlign="center",p.textBaseline="middle",p.fillText("400 METER",g/2,M/2+6)},!1);for(let p of[-212,189]){for(let g of[1,-1])a(new Ze(.4,7,.4),r("#c4161d"),p,n+3.5,s+g*13),i.addCircle(p,s+g*13,.35,99,"mast");for(let g of[1,-1])a(new an(26,2),new ce({map:x,roughness:.6}),p+g*.22,n+6.6,s,g*Math.PI/2);a(new Ze(.4,2.1,26),r("#15161a"),p,n+6.6,s)}}var $l=[null,["Fu\xDF links",450],["Fu\xDF rechts",450],["Side Kick",500],["Seat Stand",550]];function To(i){return i.wh&&!i.crash&&!i.air&&i.P-i.Ps>.22&&i.speed>1}var Ao=class{selected=0;key=0;age=0;weights=[0,0,0,0,0];toggle(t,e){let n=To(e);this.selected===t?this.selected=0:$l[t]&&n&&(this.selected=t),this.start(n?this.selected:0)}start(t){t!==this.key&&(this.key=t,this.age=0)}update(t,e){let n=To(e);this.start(n?this.selected:0),this.key&&(this.age+=t);let s=1-Math.exp(-t*(n?9:20));for(let r=1;r<this.weights.length;r++){let a=this.key===r?1:0;this.weights[r]+=(a-this.weights[r])*s,Math.abs(a-this.weights[r])<.001&&(this.weights[r]=a)}}};function Vv(){let t=new Uint8Array(147456);for(let n=0;n<192;n++)for(let s=0;s<192;s++){let r=Math.abs((s+.5)/192-.5)*.22,a=Math.abs((n+.5)/192-.5)*.22,o=Math.abs(Math.max(a,.8660254*r+.5*a)-.046),c=.64*Math.exp(-o/.008)+.25*Math.exp(-o/.02);t.set([255,12,4,Math.round(255*c)],4*(n*192+s))}let e=new Ms(t,192,192);return e.magFilter=tn,e.minFilter=Un,e.generateMipmaps=e.needsUpdate=!0,new mn({map:e,transparent:!0,depthWrite:!1,blending:ho,toneMapped:!1,fog:!1})}function f0(i){let t=new Be;t.name="555 \xB7 Hexagon Angel Eye",t.position.set(0,-.124,-.099),t.quaternion.copy(i.quaternion).invert(),t.rotateY(Math.PI),i.add(t);let e=(l,h,u)=>{let f=new Qt(l,h);return f.position.z=u,t.add(f),f},n=new ce({color:3158328,metalness:.8,roughness:.28}),s=new ce({color:7633025,metalness:.86,roughness:.21}),r=new ce({color:592141,metalness:.24,roughness:.44}),a=l=>new mn({color:l,toneMapped:!1}),o=(l,h,u,f,d,m=6)=>{let x=new In(h,l,f-u,m,1,!1,Math.PI/2);return x.rotateX(Math.PI/2),e(x,d,(u+f)/2)};o(.073,.069,-.032,.007,r),o(.069,.065,.007,.011,n),e(new er(.062,.064,6),s,.0112),o(.059,.058,.011,.015,a(16711698)),e(new er(.051,.055,6),a(16733766),.0152),o(.047,.044,.0153,.017,r),o(.034,.031,.017,.02,n,40),e(new er(.028,.029,40),s,.0202);let c=new xn({color:725024,metalness:.34,roughness:.15,clearcoat:1,clearcoatRoughness:.08});e(new Ss(.027,32,16),c,.02).scale.z=.35,e(new an(.22,.22),Vv(),.021)}var zi=9.81,Of=.2545,Jl=.262,d0=.43,zf=.437,Ge=H,Rs={gelse:{name:"Gelse",typ:"Moped",txt:"Zwei G\xE4nge, schaltet von selber. Serie f\xE4hrt sie 45 km/h. Mit dem Sportzylinder zieht sie kr\xE4ftiger an.",pop:12.5,two:!0,s:.795,auto:!0,r:.268,sit:[-.185,.24,.16],ft:[.135,.345,-.08],grip:[.3,1.02,-.155],tail:[[-.325,.134],[-.322,.19],[-.2,.5]],tune:[.4,.4,.9]},gams:{name:"Gams 125",typ:"Viertakt",txt:"Leicht und gutm\xFCtig. F\xFCrn Wheelie musst ordentlich am Lenker rei\xDFen.",pop:8.2,two:!1,s:.97,tune:[.38,.42,.95]},krampus:{name:"Krampus 300",typ:"Zweitakt",txt:"Unten rum brav, dann rei\xDFt das Powerband an und h\xF6rt nimmer auf. Nix f\xFCr Nerv\xF6se.",pop:6.6,two:!0,pb:[.32,.46,.62,1.22,.93],s:1,tune:[.86,.82,.78]},hornisse:{name:"Hornisse 125",typ:"Zweitakt",txt:"Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.",pop:7.4,two:!0,pb:[.3,.6,.73,1.2,.95],s:.97,slip:.535,tune:[.9,.8,.9]},lawine:{name:"Lawine 450",typ:"Viertakt",txt:"Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.",pop:5.6,two:!1,s:1,tune:[1,1,.6]},foehn:{name:"F\xF6hn 500",pro:!0,typ:"Viertakt",txt:"Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.",pop:5.4,two:!1,s:1,qs:.085}};Id(Rs);for(let[i,t]of Object.entries(Rs))Object.assign(t,Yo(i,{kit:"S"},1));var Wv=.8,p0=1.32,Gf=Math.PI/2-Wv;function Xv(i,t,e,n,s,r,a,o,c){let l=Math.max(0,s)*Yt(.15,.85,e),h=1-Yt(.14,.46,o),u=n*(1.08+11.8*h*l)*(1-r),f=(a?1.65*l:0)-3.15*(1-l)+2.4*Math.min(0,s),d=r*(3.15+6.9*Yt(.15,.38,c));return 1.85*Math.sin(i-Gf)+u+f-d-(4+3.3*Math.abs(t))*t}var _i=.7,qv=.64,_r=.305,As=.1,xa=.27,ya=qv-_r,xr=ya+As,Bf=.3,Yv=52,Kv=46,Zv={asphalt:1,gravel:.66,dirt:.74,grass:.56},jl=class{constructor(t){this.w=t,this.ev=[],this.spec=Rs.gams,this.reset(-12,154,-1.35)}reset(t,e,n){this.stunt=new Ao,this.why="",this.rearHold=0,this.pullTime=0,Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,P:0,om:0,stop:0,som:0,lean:0,st:0,thr:0,gear:0,rpm:.16,air:!1,airT:0,vy:0,crash:0,beta:0,spin:0,spinF:0,cutTimer:0,cutCount:0,cut:!1,limiterHold:0,flip:0,rot:0,yawV:0,surf:"asphalt",shift:0,pose:0,poseK:"",slideV:0,lrV:0,bail:null,cr:As,cf:As,Fr:5,Ff:5,off:0,fT:0,acc:0,wh:!1,scr:0,press:0,hitOm:0}),this.L=1.485*this.spec.s,this.XF=this.L-_i,this.y=this.gh(t,e);let s=this.fwd();this.Pg=this.Ps=this.P=Math.atan2(this.gh(t+s.x*this.L,e+s.z*this.L)-this.y,this.L);let r=Math.cos(this.P),a=Math.sin(this.P);this.cx=t+s.x*(_i*r-ya*a),this.cz=e+s.z*(_i*r-ya*a),this.Y=this.y+_r+_i*a+ya*r,this.place()}place(){let t=this.fwd(),e=Math.cos(this.P),n=Math.sin(this.P),s=_i*e-ya*n;this.hx=this.cx-t.x*s,this.hz=this.cz-t.z*s,this.hy=this.Y-_i*n-ya*e;let r=this.cr-As;this.x=this.hx-t.x*n*r,this.z=this.hz-t.z*n*r,this.y=this.hy+e*r-_r}emit(t,e){this.ev.push([t,e])}gh(t,e){return this.w.ground(t,e).h}slope(){let t=this.fwd();return Math.atan2(this.gh(this.x+t.x*this.L,this.z+t.z*this.L)-this.y,this.L)}fwd(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e){let n=this.spec,s=this.w;if(n.auto&&(this.man=!1),this.gear>=n.g.length&&(this.gear=n.g.length-1),this.crash){this.stepCrash(t);return}let r=this.fwd(),a={x:-r.z,z:r.x},o=this.vx*r.x+this.vz*r.z,c=this.vx*a.x+this.vz*a.z,l=Math.hypot(o,c);this.st+=gt(e.steer-this.st,-t*5.5,t*5.5),this.thr+=gt(e.gas-this.thr,-t*9,t*5);let h=s.ground(this.x,this.z);this.surf=h.type;let u=Zv[h.type]*(n.mu&&n.mu[h.type]||1),f=n.g;if(this.shift>0)this.shift-=t;else if(this.man){let vt=Math.sign(this.want||0);if(this.want=(this.want||0)-vt,vt>0&&this.gear<f.length-1)this.gear++,this.shift=n.qs||.12,this.emit("shift");else if(vt<0&&this.gear){this.gear--,this.shift=.07;let se=o/f[this.gear]-1;se>.04&&!this.air&&(this.emit("ueberdreht",se),this.kick=(Math.abs(this.st)>.15?Math.sign(this.st):Math.abs(this.lean)>.08?Math.sign(this.lean):Math.random()<.5?1:-1)*Math.min(1,.45+se*1.1)),this.emit("down")}}else{let vt=n.hard&&this.thr>.88&&!this.air&&this.gear<f.length-1;vt?(o>=f[this.gear]*.984||this.limiterHold>0)&&(this.limiterHold+=t):this.limiterHold=0,(vt?this.limiterHold>=.075:o>f[this.gear]*.97)&&this.gear<f.length-1&&!this.air?(this.limiterHold=0,this.gear++,this.shift=n.qs||.16,this.emit("shift")):this.gear&&o<f[this.gear-1]*(n.pb&&this.thr>.8?n.pb[2]+.03:.62)&&(this.gear--,this.shift=n.qs||.1,this.emit("down"))}let d=Math.max(n.idle,o/f[this.gear]);if(d<(n.slip&&!this.gear?.72:.5)&&(d=Math.max(d,n.idle+this.thr*(n.slip&&!this.gear?n.slip:n.pb?.39:.42))),this.air)d=Math.max(d,.25+this.thr*.75);else{let vt=gt((this.slideV-1.5)/5,0,1)*this.thr;d+=Math.max(0,.93-d)*vt,(Math.abs(this.lean)>.1||vt>0)&&(d=Math.min(d,this.man?Math.max(.965,o/f[this.gear]):.965))}this.hitT>0&&d<.9&&(d=Math.min(.93,d+.1*this.hitT/.5*(this.hs||0)));let m=!this.air&&e.brake>.5&&o<1.5&&this.thr>.1&&!this.wh;m&&(d=Math.max(d,n.idle+this.thr*(1.04-n.idle))),this.rpm+=(Math.min(d,this.man&&!this.air?1.42:1.03)-this.rpm)*Math.min(1,t*(this.air?6:14));let x=this.rpm;Ko(this,t,n.hard,!this.air&&(this.limiterHold>0||o/f[this.gear]>=.984)),n.pb&&this.shift>0&&this.inBand&&(this.inBand=!1,this.re=1),this.hitT=Math.max(0,(this.hitT||0)-t);let p=this.hitT/.5*(this.hs||0);if(this.band=n.pb?Yt(n.pb[1],n.pb[2],x)*(x<1.01?1:.6)*this.thr:0,this.band>.75&&!this.inBand&&!m&&this.shift<=0){let vt=this.re?.45:1;this.re=0,this.hitT=.5,this.hs=vt,this.emit("band",vt),!this.wh&&!this.air&&Math.abs(this.lean)<.35&&this.gear<3&&(this.om+=.75*vt)}this.band<.3&&this.shift<=0&&(this.re=0),this.inBand=this.band>(this.inBand?.4:.75);let g=n.limit*Math.min(1,Math.max(n.idle,o/f[this.gear])),M=this.gear===0?Math.max(g,Math.min(x,.79)*n.limit):g,w=Sh(n,this.gear,M),b=this.shift>0||m||this.cut||o>=f[this.gear]?0:this.thr*Math.min(11.5,w);if(this.man){this.limiterHold=0;let vt=o/f[this.gear];this.gear&&(b*=Dt(.36,1,Yt(.12,.52,vt))*(vt>.5?1:Math.min(1,2.4*f[0]/f[this.gear]))),vt>1?(b=0,o-=Math.min(2.5+6.5*gt((vt-1)/.5,0,1),(vt-1)*60)*(this.air?0:u)*t):this.thr<.05&&o>2&&(o-=vt*vt*1.6*t)}let A=this.ov=this.man&&!this.air&&l>5?gt((o/f[this.gear]-1.02)/.42,0,1):0;this.ot=A?(this.ot||0)+t:0,this.kick&&A&&!this.wh&&(c-=this.kick*Math.min(.7,l*.03)),this.kick=0;let T=this.air?0:e.brake,_=this.air?0:e.rear,v=this.wh,P=this.stop>.02,C=!this.air&&Math.abs(c)>2&&l>5,N=gt((this.Fr+this.Ff)/zi,.25,1.5);this.rearHold=v&&_>.05?this.rearHold+t:0;let z=v?_*Dt(.48,1,Yt(.15,.38,this.rearHold)):_,J=0,D=0;if(this.air){if(this.yawV+=(-e.steer*(e.rear?5.2:1.1)-this.yawV)*Math.min(1,t*4),this.yaw+=this.yawV*t,this.rot+=this.yawV*t,this.lean+=(e.steer*(e.rear?.35:.75)-this.lean)*Math.min(1,t*5),!e.rear&&!e.steer&&Math.abs(this.rot)<1.2){let vt=-this.rot*3.2*t;this.yaw+=vt,this.rot+=vt}}else{let vt=12.5*u*N;_&&l>3?vt*=.34:A>.05?vt*=Dt(.95,.72,A):C&&this.thr>.35?vt*=.46:C&&(vt*=.72),this.thr>.8&&n.a>8&&Math.abs(this.st)>.75&&l<17&&l>5&&!v&&(vt*=.72),this.hitT>0&&(vt*=1-.22*this.hitT/.5*(this.hs||0));let se=s.ground(this.x+a.x*.5,this.z+a.z*.5).h-s.ground(this.x-a.x*.5,this.z-a.z*.5).h;h.type!=="asphalt"&&Math.abs(se)<1.2&&(c-=zi*se*.55*t);let ae=Math.hypot(o,c);c+=gt(-c*9,-vt,vt)*t,C&&(o+=(ae-Math.hypot(o,c))*.62*Math.sign(o)),this.scr>.05&&(o-=Math.sign(o)*Math.min(Math.abs(o),1)*(2.3+(h.type==="asphalt"?0:2.5))*t);let xe=n.rolling+(this.thr<.05&&o>1?(n.two?.55:1.04)*(.6+this.rpm):0);{let B=n.knob?.5:1;h.type==="grass"?xe+=(1.1+Math.abs(o)*.085)*B:h.type==="gravel"?xe+=.6*B:h.type==="dirt"?xe+=(.5+Math.abs(o)*.02)*B:n.knob&&(xe+=.25)}o-=(Math.sign(o)*Math.min(Math.abs(o),1)*xe+n.c*o*Math.abs(o))*t;let ve=(v?5.5:P?3:10.8)*Dt(1,u,.8)*Math.min(1,N+.15),ue=Math.min(Math.abs(o)*.36,ve/Math.max(l,1));if(J=-this.st*ue*Math.sign(o||1),_&&l>4&&!v?J-=this.st*1.5:A>.05&&!v&&(J+=Math.sin(this.ot*21)*.16*A*Math.exp(-this.ot*1.6)),C&&(J+=gt(-c/l,-1,1)*1.35,J-=this.st*.72*this.thr),v){let B=this.st*Dt(.1,.36,Yt(2,9,l));this.lrV+=((B-this.lean)*16-this.lrV*7.5)*t,this.lean+=this.lrV*t,this.yawV+=(-zi*Math.tan(this.lean)/Math.max(l,5.5)*Math.sign(o||1)-this.yawV)*Math.min(1,t*7)}else this.lrV=0,this.yawV+=(J-this.yawV)*Math.min(1,t*9*Math.min(1,N+.2));this.yaw+=this.yawV*t,this.beta=l>4?Math.atan2(c,Math.abs(o)):0,this.slideV=Math.abs(c);let E=gt(-Math.atan(l*this.yawV/zi)*.95,-.92,.92);if(v||(this.lean+=(E-this.lean)*Math.min(1,t*8)),Math.abs(this.beta)>1.32&&l>9)return this.doCrash("Lowside")}T&&o<.6&&this.thr<.05&&(o=Math.max(o-3*t,-2));let K=o,nt=this.air?this.vx:r.x*o+a.x*c,st=this.air?this.vz:r.z*o+a.z*c;this.cx+=nt*t,this.cz+=st*t;let pt=this.fwd(),$=this.XF,Z=e.body,ut=.1*Z,bt=(vt,se)=>{let ae=Math.cos(this.P),xe=Math.sin(this.P),ve=vt*ae+(xr-se)*xe,ue=this.cx+pt.x*ve,E=this.cz+pt.z*ve,B=this.gh(ue,E),q=this.gh(ue+pt.x*.22,E+pt.z*.22),k=this.gh(ue-pt.x*.22,E-pt.z*.22),F=q-B>.6||B-k>.6;return{h:B,s:F?0:Math.atan2(q-k,.44)}},Ft=bt(-_i,this.cr),ht=bt($,this.cf),St=Math.cos(this.P);this.Pg=St<.45&&!this.air?Ft.s:Math.atan2(ht.h-Ft.h,Math.max(this.L*Math.abs(St),.6)),this.Ps+=gt(this.Pg-this.Ps,-1.1*t,9*t);let At=this.P-this.Ps,Ut=4,Mt=t/Ut,Pt=0,Gt=0,Bt=0,he=0,_e=b*Dt(1,u,.25);for(let vt=0;vt<Ut;vt++){let se=Math.cos(this.P),ae=Math.sin(this.P),xe=-zi,ve=0,ue=[];for(let[tt,O,G,S]of[[-_i,Ft,"cr",Yv],[$,ht,"cf",Kv]]){if(G==="cr"&&this.wh&&!this.air&&ae>.8){let ot=this.cr+(.05+As*.9*se-this.cr)*Math.min(1,Mt*8),L=O.h+_r+_i*ae+(xr-ot)*se;if(L>this.Y-.12){this.cr=ot,this.Y=L,this.vy=Math.tan(O.s)*o,ue.push([G,O,-_i*se+(xr-ot)*ae,-_i*ae-(xr-ot)*se-_r,-Math.sin(O.s),Math.cos(O.s),zi]),Bt+=zi/Ut;continue}}if(G==="cf"&&this.wh&&ae>.8){this.cf=0;continue}let y=this[G],U=se>.3?xr-(this.Y+tt*ae-O.h-_r)/se:this.Y-O.h<.55?9:-1;if(U<=0){this[G]=Math.max(0,y-2.2*Mt);continue}if(U>xa+.3){if((this.air||l<8)&&!this.air&&l<8){this.vx*=-.3,this.vz*=-.3,this.cx-=nt*t*2,this.cz-=st*t*2,this.place();return}if(this.air&&se<.3||!this.air||U>1.2)return this.doCrash(this.air?"Verlandet":"Wand")}let Q=tt*se+(xr-Math.min(U,xa))*ae,Y=tt*ae-(xr-Math.min(U,xa))*se-_r,ct=-Math.sin(O.s),it=Math.cos(O.s),X=(o-this.om*Y)*ct+(this.vy+this.om*Q)*it;this.air&&(Gt=Math.max(Gt,-X));let V=S*U-X*(X<0?5:7)+(U>.2?420*(U-.2):0);if(V=gt(V,0,130),U>xa){let ot=X<0?-X/(1+(Q*it-Y*ct)**2/Bf):0;this.vy+=ot*it,o+=ot*ct*.35,this.om+=ot*(Q*it-Y*ct)/Bf*.55,this.Y+=(U-xa)*.5,U=xa}this[G]=U,ue.push([G,O,Q,Y,ct,it,V]),G==="cr"?Bt+=V/Ut:he+=V/Ut}let E=ue.find(tt=>tt[0]==="cr"),B=ue.find(tt=>tt[0]==="cf"),q=0;for(let[tt,O,G,S,y,U,Q]of ue){let Y=u*1.55*Math.max(Q,1.5),ct=0,it=Math.sign(o)*Math.min(1,Math.abs(o)*2);tt==="cr"?(ct+=gt(_e,-Y,Y),ct-=it*Math.min(Y*.9,(C?2.6:4.2)*u*z)):ct-=it*Math.min(Y,7.6*u*T*(v?0:1)),tt==="cr"&&T&&!v&&(ct-=it*Math.min(Y*.5,1.9*u*T));let X=ct*U+Q*y*.9,V=Q*U-ct*y;Pt+=X/Ut,xe+=V;let ot=G+ut;ve+=(ot*V-S*ct*U-S*Q*y*.4)/Bf,o+=X*Mt}let k=E&&!B,F=B&&!E;if(k&&!this.air&&(se>.2||this.wh))q=Xv(At,this.om,l,this.thr,Z,_,e.scrape,this.pullTime,this.rearHold),Z>0&&this.thr>0&&(this.pullTime+=Mt),this.vy+=q*.62*Math.max(0,se)*Mt;else if(F&&!this.air&&(this.stop>.015||T)&&l>.5){let tt=Math.max(0,-At),O=-zi*.62/p0*Math.cos(tt)*1.2;T&&l>1.2&&(O+=(9.2*u*T*.6+Math.max(0,-Z)*5.2)/p0-Math.max(0,Z)*5),tt>.4&&(O-=(tt-.4)*7),q=-O,this.om*=1-2*Mt,this.vy+=O*.7*Mt}else q=ve,!this.air&&ue.length&&(Z>0&&this.thr>.15&&!T&&!_&&(q+=Z*(n.pop+12)*this.thr*Yt(.15,.81,o)),Z<0&&T&&(q+=Z*7),Z>0&&!T&&!_&&l>4&&(q+=Z*2.2)),this.om*=1-(ue.length?3.2:0)*Mt;if(!ue.length&&this.air){let tt=Math.atan2(this.vy,Math.max(l,3))*(this.vy<0?.8:.55),O=Math.abs(this.flip)>2.2;if(Math.abs(Z)>.1)q=gt(Z*6.2-this.om*1.05,-9,9)*1.15;else{let G=Math.atan2(Math.sin(tt-this.P),Math.cos(tt-this.P));q=(O&&Math.abs(G)>1?0:gt(G,-.8,.8)*7)-this.om*2.6}}this.om=gt(this.om+q*Mt,-9,9),this.vy+=xe*Mt,this.P+=this.om*Mt,this.Y+=this.vy*Mt,this.air&&(this.flip+=this.om*Mt)}if(this.Fr+=(Bt-this.Fr)*Math.min(1,t*20),this.Ff+=(he-this.Ff)*Math.min(1,t*20),this.acc=Pt,this.air){let vt=o-K;this.vx+=r.x*vt,this.vz+=r.z*vt}else Math.abs(o)<.3&&!this.thr&&!T&&Math.abs(Math.sin(this.Pg))<.12&&(o*=1-4*t),this.vx=r.x*o+a.x*c,this.vz=r.z*o+a.z*c;let Zt=Bt>0,Re=he>0;if(this.wh=!this.air&&Zt&&!Re&&At>.05,this.fT=Re&&!Zt&&!this.air?this.fT+t:0,this.stop=this.fT>.03&&(T||this.stop>.02)?Math.max(0,this.Ps-this.P):0,this.stop>1.1)return this.doCrash("\xDCberschlag");if(this.wh&&At>2)return this.doCrash("Hintn obi");if(!this.air&&!this.wh&&St<.25&&Math.abs(At)>1.25)return this.doCrash("Hintn obi");Re&&(this.pullTime=0),this.place();let Ee=!1;if(this.wh&&At>1){let vt=this.fwd();for(let[se,ae]of n.tail||[[-.285,.49],[-.237,.655]]){let xe=n.tail?1:n.s,ve=se*xe,ue=ae*xe,E=Math.cos(this.P),B=Math.sin(this.P),q=ve*E-ue*B,k=this.hy+ve*B+ue*E-this.gh(this.hx+vt.x*q,this.hz+vt.z*q);k<.006&&(Ee=!0,this.tx=this.hx+vt.x*q,this.tz=this.hz+vt.z*q,this.ty=this.hy+ve*B+ue*E-k,k<0&&(this.P+=gt(k/Math.max(.3,ue*B-ve*E),-.08,0)))}}if(Ee){if(!this.scr&&(this.hitOm=this.om,this.emit("scrape",this.om),this.om>1.95))return this.doCrash("Hintn obi");this.om=Math.min(this.om,0),this.scr=.12;let vt=.15+.45*this.thr+.03*_e+(e.scrape?.18:0)-2.5*_;if(this.press=gt(this.press+vt*t,0,1),this.press>=1)return this.doCrash("Hintn obi");l<2&&(this.om-=.9),this.place()}else this.scr=Math.max(0,this.scr-t),this.scr||(this.press=0);if(!Zt&&!Re)this.off+=t,!this.air&&this.off>.05&&(this.air=!0,this.airT=this.off,this.flip=0,this.rot=0,this.yawV*=.3,this.stop=0,this.wh=!1,this.om=gt(this.om,-1.2,1.6),this.x0=this.x,this.z0=this.z,this.emit("jump")),this.air&&(this.airT+=t);else if(this.off=0,this.air){let vt=Zt&&Re?this.Pg:Zt?Ft.s:ht.s,se=Math.atan2(Math.sin(this.P-this.Pg),Math.cos(this.P-this.Pg)),ae=this.fwd(),xe=this.vx*ae.x+this.vz*ae.z,ve=Math.abs(Math.atan2(this.vx*-ae.z+this.vz*ae.x,xe)),ue=Gt;if(se>1||se<-.75||ue>21||this.pose>.55&&this.airT>.25)return this.doCrash(this.pose>.55?"Haxn no oben":"Verlandet");if(ve>1&&l>4&&ve<2.3)return this.doCrash("Quer aufkemma");if(this.air=!1,this.Ps=this.Pg,this.P=this.Pg+se,this.om=gt(this.om*.35,-3,Z>.1?1:.2),ve>2.3){this.yaw+=Math.PI,this.P=-this.P;let E=this.fwd();this.cx=this.x-E.x*0,this.cz=this.z,this.Pg=this.Ps=-this.Pg,this.place()}this.emit("land",{t:this.airT,vn:ue,flips:Math.round(Math.abs(this.flip)/6.283+(Math.abs(this.flip)>4.6?.12:-.2)),back:this.flip>0,spin:Math.round(Math.abs(this.rot)/Math.PI)*180,dist:Math.hypot(this.x-this.x0,this.z-this.z0),clean:Math.abs(se)<.25}),this.airT=0}(Math.abs(this.x)>Ct-12||Math.abs(this.z)>Ct-12)&&(this.vx*=-.4,this.vz*=-.4,this.x=gt(this.x,13-Ct,Ct-13),this.cx=gt(this.cx,13-Ct,Ct-13),this.cz=gt(this.cz,13-Ct,Ct-13),this.place());let ke=this.air?this.spin:o/.305+(this.slideV>2?this.thr*14:0);this.spin=this.air?Dt(this.spin,o/.305+this.thr*30,t*3):e.rear&&l>3?this.spin*(1-8*t):ke,this.spinF=this.Ff<.05||this.air?this.spinF*(1-.5*t):o/.3,this.collide(),this.stunt.update(t,this)}collide(){let t=this.fwd();for(let e of[.15,1.35]){let n=this.x+t.x*e,s=this.z+t.z*e,r=this.y+(this.air?Math.sin(this.P)*e:0),a=(c,l,h,u)=>{let f=-(this.vx*c+this.vz*l);if(this.x+=c*h,this.z+=l*h,this.cx+=c*h,this.cz+=l*h,this.hx+=c*h,this.hz+=l*h,f>0){if(f>(u==="leit"?8.5:u==="reifen"?9:u==="zaun"||u==="tunnel"?8:6))return this.vx+=c*f*1.35,this.vz+=l*f*1.35,this.doCrash({kuh:"Muuuh!",baum:"Baum",haus:"Hauswand",auto:"Blechschaden",heu:"Heuballen",leit:"Leitschiene",zaun:"Weidezaun",mast:"Mast",rentner:"Hoit aus, Bua!",tunnel:"Tunnelwand"}[u]||"Eini grennt"),!0;this.vx+=c*f*1.15,this.vz+=l*f*1.15,f>2&&this.emit("thump",f/8)}},o=!1;if(this.w.near(n,s,c=>{if(o||r>c.h)return;let l=n-c.x,h=s-c.z,u=c.r+.28,f=Math.hypot(l,h);f<u&&f>.001&&(o=a(l/f,h/f,u-f,c.kind))}),o)return;for(let c of this.boxesNow||this.w.boxes){let l=n-c.x,h=s-c.z;if(Math.abs(l)>c.r+1||Math.abs(h)>c.r+1||r>c.top)continue;let u=l*c.c-h*c.s,f=l*c.s+h*c.c,d=c.hw+.28-Math.abs(u),m=c.hd+.28-Math.abs(f);if(d<=0||m<=0)continue;let[x,p,g]=d<m?[Math.sign(u)*c.c,-Math.sign(u)*c.s,d]:[Math.sign(f)*c.s,Math.sign(f)*c.c,m];if(c.kind==="auto"&&-(this.vx*x+this.vz*p-(c.vx*x+c.vz*p))>6)return this.vx=c.vx*.6+x*3,this.vz=c.vz*.6+p*3,this.x+=x*g,this.z+=p*g,this.doCrash("Blechschaden");if(a(x,p,g,c.kind))return}}}doCrash(t){if(this.stunt=new Ao,this.wh=!1,this.crash)return;this.crash=.001,this.why=t;let e=this.speed;this.emit("crash",t),this.gy=this.y,this.slideSide=Math.sign(this.lean||this.beta||1)||1,this.cp=this.P,this.stop=0,this.cvy=this.air?this.vy:1+e*.05,this.air=!1,this.bail={p:new Ge(this.x-Math.sin(this.yaw)*.6,this.y+1.2,this.z-Math.cos(this.yaw)*.6),v:new Ge(this.vx*.95,2.6+e*.1,this.vz*.95),r:new pn(0,this.yaw,0),w:new Ge(-2-e*.22,(Math.random()-.5)*3,(Math.random()-.5)*4),rest:0}}stepCrash(t){this.crash+=t;let e=this.bail,n=this.x+this.vx*t,s=this.z+this.vz*t,r=!1;this.w.near(n,s,u=>{this.y<u.h&&Math.hypot(n-u.x,s-u.z)<u.r+.5&&(r=!0)});for(let u of this.w.boxes){let f=n-u.x,d=s-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.5&&Math.abs(f*u.s+d*u.c)<u.hd+.5&&this.y<u.top&&(r=!0)}r?(this.vx*=-.25,this.vz*=-.25):(this.x=n,this.z=s);let a=this.gh(this.x,this.z);if(this.cvy-=zi*t,this.y+=this.cvy*t,this.y<a){this.cvy<-3&&this.emit("thump",Math.min(1,-this.cvy/10)),this.y=a,this.cvy=Math.max(0,-this.cvy*.25);let u=Math.max(0,1-7.5*t/Math.max(this.speed,.1));this.vx*=u,this.vz*=u}let o=Math.atan2(Math.sin(this.cp),Math.cos(this.cp));this.cp=o+(this.slope()-o)*Math.min(1,t*4),this.P=this.cp,this.lean+=(this.slideSide*1.42-this.lean)*Math.min(1,t*5),this.yaw+=this.slideSide*-.25*this.speed*t*.4,this.spin*=1-t,this.spinF*=1-t,this.thr=0,this.rpm+=(this.spec.idle-this.rpm)*t*3,e.v.y-=zi*t;let c=e.p.clone().addScaledVector(e.v,t),l=!1;for(let u of this.w.boxes){let f=c.x-u.x,d=c.z-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.4&&Math.abs(f*u.s+d*u.c)<u.hd+.4&&c.y<u.top&&(l=!0)}this.w.near(c.x,c.z,u=>{c.y<u.h&&Math.hypot(c.x-u.x,c.z-u.z)<u.r+.35&&(l=!0)}),l?(e.v.x*=-.3,e.v.z*=-.3):e.p.copy(c);let h=this.gh(e.p.x,e.p.z)+.2;if(e.p.y<h){e.p.y=h,e.v.y<-2&&this.emit("thump",Math.min(1,-e.v.y/9)),e.v.y=Math.abs(e.v.y)*.28;let u=Math.max(0,1-9*t/Math.max(Math.hypot(e.v.x,e.v.z),.1));e.v.x*=u,e.v.z*=u,e.w.multiplyScalar(1-5*t),e.rest=Math.min(1,e.rest+t*1.6)}if(e.r.x+=e.w.x*t,e.r.y+=e.w.y*t*.5,e.r.z+=e.w.z*t,e.rest>0){let u=Math.round((e.r.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.r.x+=(u-e.r.x)*Math.min(1,t*6*e.rest),e.r.z*=1-t*3}}},_a=new He,m0=new Vt,Ro=new Ge,Ma=new Ge,va=new Ge,yn=new Ge,kf=new Ge;function g0(i,t,e,n){Ma.subVectors(t,e).normalize(),va.copy(n).negate(),va.addScaledVector(Ma,-va.dot(Ma)).normalize(),Ro.crossVectors(Ma,va),m0.makeBasis(Ro,Ma,va),i.quaternion.setFromRotationMatrix(m0),i.position.copy(t)}function yr(i,t,e,n,s,r,a){yn.subVectors(n,e);let o=yn.length(),c=n.clone();o>(s+r)*.999&&(o=(s+r)*.999,c.copy(e).addScaledVector(yn.normalize(),o)),yn.subVectors(c,e).normalize();let l=gt((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-l*l);kf.copy(a).addScaledVector(yn,-a.dot(yn)).normalize();let u=e.clone().addScaledVector(yn,s*l).addScaledVector(kf,s*h),f=kf.clone();g0(i,e,u,f),g0(t,u,c,f)}var x0=new He,_0=new pn,y0=(i,t)=>new Ge(i.x*t,i.y,i.z),Hf=new WeakMap;function $v(i){if(Hf.has(i.geometry))return Hf.get(i.geometry);let t=i.geometry,e=t.attributes.position.count,n=new le,s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new Ge,c=[0,1,2].map(l=>t.attributes["_w"+l]);for(let l=0;l<e;l++){o.fromBufferAttribute(t.attributes.position,l).applyMatrix4(i.matrixWorld).toArray(s,l*3);let h=[];c.forEach((f,d)=>h.push([f.getX(l),d*3],[f.getY(l),d*3+1],[f.getZ(l),d*3+2])),h.sort((f,d)=>d[0]-f[0]);let u=h[0][0]+h[1][0]+h[2][0]+h[3][0]||1;for(let f=0;f<4;f++)r[l*4+f]=h[f][1],a[l*4+f]=h[f][0]/u}n.setAttribute("position",new ne(s,3));for(let l of["normal","uv","color"])t.attributes[l]&&n.setAttribute(l,t.attributes[l]);return n.setAttribute("skinIndex",new ne(r,4)),n.setAttribute("skinWeight",new ne(a,4)),n.setIndex(t.index),Hf.set(i.geometry,n),n}function Jv(i){return i.auto||i.cc?{y:.787,slope:.045}:i.angelEye?{y:.941,slope:.16}:i.base==="foehn"?{y:.98,slope:.17}:i.base==="lawine"?{y:.94,slope:.17}:i.base?{y:.933,slope:.15}:i.pro?{y:.957,slope:.11}:{y:.937,slope:.09}}var Ql=class{constructor(t,e,n=r=>r,s={}){this.S=s,this.r0=s.r||.305,this.root=new Be,this.root.rotation.order="YXZ",this.tilt=new Be,this.root.add(this.tilt);let r=this.m=t;this.tilt.add(r);let a=r.getObjectByName("bike").scale.x;this.s=a,r.position.set(0,-this.r0*a,s.base?-s.s*1.485/2:-.72*a),r.traverse(g=>{g.isMesh&&(g.castShadow=!0,g.receiveShadow=!0,g.material.map&&(g.material.map.anisotropy=8),g.material.normalMap&&(g.material.normalMap.anisotropy=4),g.material.name==="drl"&&(g.material.emissiveIntensity=2.2))});for(let g of["chassis","swing","steer","fork","wheelF","wheelR"])this[g]=r.getObjectByName(g);this.b=r.getObjectByName("bike"),s.angelEye&&f0(this.steer),s.base==="foehn"&&r.traverse(g=>{if(!/Seitenst/.test(g.name)||/Seitenst/.test(g.parent?.name||""))return;let M=-.11,w=.205,b=-1.48,A=Math.cos(b),T=Math.sin(b);g.rotation.x=b,g.position.set(0,M-(M*A-w*T),w-(M*T+w*A))}),this.frontRadius=this.wheelF.userData.radius||s.rf||s.r||.3,this.rearRadius=this.wheelR.userData.radius||this.r0,this.armLength=Math.abs(this.wheelR.position.z)||.55,this.q0=this.steer.quaternion.clone(),this.sw0=this.swing.quaternion.clone(),this.fy=this.fork.position.y,this.b.updateMatrixWorld(!0),this.by=this.b.position.y,this.ch0=this.chassis.position.y,this.st0=this.steer.position.y,this.sy0=this.swing.position.y,this.grip=[1,-1].map(g=>this.steer.worldToLocal(this.b.localToWorld(s.grip?new Ge(g*s.grip[0],s.grip[1],s.grip[2]):new Ge(g*.338,1.128,-.291)))),this.wf=0,this.wr=0,this.r=new Be,this.b.add(this.r),this.part={};let o=this.part,c=e.getObjectByName("rig"),l=JSON.parse(c.userData.bind),h=e.getObjectByName("suit");this.wrist=new Ge(...JSON.parse(c.userData.wrist));let u=g=>g.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0,M.material=n(M.material))}),f=(g,M,w,b)=>{let A=e.getObjectByName(g).clone(!0);return u(A),(w||this.r).add(A),A.position.set(0,0,0),b&&(A.scale.x*=-1),M&&(o[M]=A),A},d=Object.keys(l),m=[],x=[];this.bq={};for(let g of d){let M=new Pi,w=new Vt().fromArray(l[g]);this.r.add(M),o[g]=M,m.push(M),x.push(w.clone().invert()),this.bq[g]=new He().setFromRotationMatrix(w).invert()}h.updateWorldMatrix(!0,!0);let p=new Ji(m,x);h.traverse(g=>{if(!g.isMesh)return;let M=$v(g),w=new $i(M,n(g.material));w.frustumCulled=!1,w.castShadow=w.receiveShadow=!0,this.r.add(w),w.bind(p,new Vt),(this.suit||=[]).push(w)}),f("head","head");for(let g of[0,1])f("hand","hand"+g,null,g),f("foot","foot"+g,null,g),f("shaft",null,o["sh"+g],g);this.rot0=new He().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert(),this.seat=Jv(s),this.hip=new Ge(0,.995,.13),this.pitchT=-.42,this.twist=0,this.foot=[0,0],this.p={}}update(t,e,n,s){let r=this,a=Math.min(1,t*9),o=e.fwd(),c=r.r0,l=r.S,h=l.sit||[0,0,0];e.crash?(r.root.position.set(e.x,e.y+c,e.z),e.comp=0):(r.root.position.set(e.hx,e.hy-.305+c,e.hz),e.comp=As-(e.cr+e.cf)/2),r.ww=e.crash?0:gt((r.ww||0)+(e.wh?t*8:-t*4),0,1);let u=r.ww*Math.atan2(Math.sin(e.P-e.Ps),Math.cos(e.P-e.Ps));r.root.rotation.set(e.P-u,e.yaw,0);let f=e.lean;r.tilt.quaternion.setFromAxisAngle(va.set(0,0,1),-f).multiply(_a.setFromAxisAngle(Ro.set(1,0,0),u)),r.tilt.position.set(Math.sin(f)*-c*0+(e.air?0:-c*Math.sin(-f)*0),0,0),e.air||(r.tilt.position.y=-c+c*Math.cos(f)+(e.crash?Math.abs(Math.sin(f))*.12:0),r.tilt.position.x=c*Math.sin(f));let d=e.crash?0:e.cr-As,m=e.crash?0:e.cf-As;r.swing.quaternion.copy(r.sw0).premultiply(_a.setFromAxisAngle(Ro.set(1,0,0),-d/r.armLength)),r.fork.position.y=r.fy+gt(m,-.1,.14),r.wr=(r.wr-e.spin*t*.305/r.rearRadius)%(2*Math.PI),r.wf=(r.wf-e.spinF*t*.3/r.frontRadius)%(2*Math.PI),r.wheelR.rotation.set(r.wr,0,0),r.wheelF.rotation.set(r.wf,0,0);let x=e.crash?.5:gt(-e.beta*.85,-.6,.6)*(e.air?0:1)-e.st*gt(1-e.speed/12,.05,1)*.5+(e.air?e.lean*.5:0)+(e.wh?e.st*.5*gt(1-e.speed/12,.05,1)-e.lean*.22:0);if(r.sa=Dt(r.sa||0,x,a),r.steer.quaternion.copy(r.q0).multiply(_a.setFromAxisAngle(Ma.set(0,1,0),r.sa)),e.crash&&e.bail)return this.ragdoll(t,e);r.r.parent!==r.b&&(r.b.add(r.r),r.r.position.set(0,0,0),r.r.rotation.set(0,0,0));let p=gt((e.P-e.Ps)*2.2,0,1),g=e.air?1:0,M=e.surf!=="asphalt"&&e.speed>5?1:0,w=e.wh?0:Math.max(g,M*.8,e.stop*2>1?1:e.stop*2),b=gt(Math.abs(e.beta)*2.2-.25,0,1)*(1-g),A=gt(Math.abs(e.lean)*1.8-.75,0,1)*(1-g)*(1-p),T=n.body,_=.995+w*.16-p*.02,v=.13+p*.07+w*.1+Math.max(0,-T)*-.1+Math.max(0,T)*(.04+g*.08)+e.stop*.25,P=(e.lean*.13+p*(e.st*.07+e.lean*.1))*(1-g),C=-.4-w*.38+p*.13+Math.max(0,T)*.08-Math.max(0,-T)*.25+e.stop*.35,[,N,z,J,D]=e.stunt.weights,K=N+z+J+D,nt=r.seat,st=e.wh||!g&&p>.65,pt=st?Yt(.1,.65,e.P-e.Ps):0,$=st?Yt(1,1.45,e.P-e.Ps):0,Z=e.pose,ut=e.poseK;Z>0&&(ut==="super"&&(_=Dt(_,1.42,Z),v=Dt(v,.62,Z),C=Dt(C,-1.38,Z)),ut==="nohand"&&(C=Dt(C,.22,Z),_=Dt(_,1.04,Z),v=Dt(v,.16,Z)),ut==="nacnac"&&(_=Dt(_,1.2,Z),P=Dt(P,-.16,Z)),ut==="heel"&&(_=Dt(_,1.22,Z))),_+=h[0],v+=h[1],C+=h[2],st&&(P*=.16,v=.19+.08*pt,_=nt.y+(v-.4)*nt.slope+.063,C=-.31+.34*pt-.18*$),K&&(P=Dt(P,0,K),v=Dt(v,.4,K),_=Dt(_,nt.y+.405,K)+.043*D,C=Dt(C,-.98,K)-.09*D),s&&(P-=.075,_-=.022,_+=Math.sin(performance.now()/900)*.004),r.hip.x+=(P-r.hip.x)*a,r.hip.y+=(_-(st?0:e.comp*.5)-r.hip.y)*a,r.hip.z+=(v-r.hip.z)*a,r.pitchT+=(C-r.pitchT)*a,r.twist+=(gt(r.sa*.5+e.st*-.1,-.4,.4)-r.twist)*a;let bt=r.part,Ft=new He().setFromEuler(new pn(r.pitchT,r.twist,(e.lean*(.28-.16*p)-(r.sl=Dt(r.sl||0,e.st*p,a*.6))*.13)*(1-g),"YXZ"));bt.torso.position.copy(r.hip),bt.torso.quaternion.copy(Ft);let ht=(Pt,Gt,Bt)=>new Ge(Pt,Gt,Bt).applyQuaternion(Ft).add(r.hip);r.b.updateWorldMatrix(!1,!0);let St=r.b.matrixWorld.clone().invert(),At=St.multiply(r.steer.matrixWorld),Ut=new He().setFromRotationMatrix(At).multiply(r.rot0),Mt=r.grip.map((Pt,Gt)=>Pt.clone().applyMatrix4(At).add(y0(r.wrist,Gt?-1:1).applyQuaternion(Ut)));if(pt&&!Z){for(let Pt=0;Pt<2;Pt++){let Gt=ht(Pt?-.188:.188,.467,-.025).sub(Mt[Pt]),Bt=Math.sqrt(Math.max(0,(Of+Jl-.003)**2-Gt.x**2-Gt.y**2));r.hip.z-=Math.max(0,Gt.z-Bt)*pt}bt.torso.position.copy(r.hip)}bt.head.position.copy(ht(0,.6,-.02)),bt.head.quaternion.setFromEuler(new pn(gt(-(e.P-e.Ps)*.55-.05-$*.25,-.75-$*.4,.3)+(Z>0&&ut==="super"?.3*Z:0),r.twist+gt(-e.st*.3+e.beta*-.5,-.6,.6),e.lean*.55*(1-g),"YXZ"));for(let Pt of[0,1]){let Gt=Pt?-1:1,Bt=Mt[Pt],he=Z>0&&ut==="nohand"?Yt(0,1,Z):0;he&&Bt.lerp(ht(Gt*.66,.7,.05),he),yr(bt["ua"+Pt],bt["fa"+Pt],ht(Gt*.188,.467,-.025),Bt,Of,Jl,yn.set(Gt*.9,.3+e.lean*-Gt*.3,.35).clone()),r.setHand(Pt,Ut,he,Gt);let _e=!st&&e.slideV>0&&(b>.05||A>.05)&&Math.sign(e.lean||-e.beta)===Gt?Math.max(b,A):0;r.foot[Pt]+=((_e>.2?1:0)-r.foot[Pt])*Math.min(1,t*7);let Zt=l.ft?new Ge(Gt*l.ft[0],l.ft[1],l.ft[2]):new Ge(Gt*.172,.468,.15),Re=r.foot[Pt];Zt.lerp(yn.set(Gt*.5,.4+0,-.42),Re);let Ee=new Ge(Gt*(.24+Re*.5+Math.max(0,r.sl*Gt)*.75),.35,-1);s&&Pt&&(Zt.set(-.235,.104,.075),Ee.set(-.35,.2,-1));let ke=Re*.6;if(Z>0){let xe=Yt(0,1,Z);ut!=="nohand"&&!(ut==="nacnac"&&Pt)&&(ke=xe),ut==="super"&&(Zt.lerp(yn.set(Gt*.13,1.35,1.42),xe),Ee.set(Gt*.2,-1,0)),ut==="nacnac"&&!Pt&&Zt.lerp(yn.set(-.62,1.02,.62),xe),ut==="heel"&&(Zt.lerp(yn.set(Gt*.1,1.3,-.62),xe),Ee.set(Gt*1,.3,0))}let vt=(Pt?N+J:z)+D,se=Pt?z:N,ae=Pt?0:J;if(K){let xe=4*vt*(1-vt),ve=.4+Gt*.06*D,ue=gt(e.om*.08,-.06,.06);Zt.multiplyScalar(1-K),Zt.addScaledVector(yn.set(Gt*(.025+.04*D),nt.y+.09+(ve-.4)*nt.slope,ve),vt),Zt.addScaledVector(yn.set(Gt*(.28+.24*$),nt.y+.15+ue,1.17-.42*$),se),Zt.addScaledVector(yn.set(Gt*.9,nt.y+.22,.61),ae),Zt.x+=Gt*.23*xe,Zt.y+=.14*xe,Ee.lerp(yn.set(Gt*.68,.25,-1),vt),Ee.lerp(yn.set(Gt*.5,-.8,-.3),se),ke=Dt(ke,.95,se+ae)}yr(bt["th"+Pt],bt["sh"+Pt],ht(Gt*.11,0,0),Zt,d0,zf,Ee),r.setFoot(Pt,Gt,ke),vt&&bt["foot"+Pt].quaternion.slerp(_a.setFromEuler(_0.set(-Math.atan(nt.slope),-Gt*.06,0,"YXZ")),vt)}}setHand(t,e,n,s){let r=this.part,a=r["fa"+t],o=r["hand"+t],c=a.quaternion.clone().multiply(this.bq["fa"+t]);o.quaternion.copy(e).slerp(c,n),o.position.set(0,-Jl,0).applyQuaternion(a.quaternion).add(a.position).sub(y0(this.wrist,s).applyQuaternion(o.quaternion))}setFoot(t,e,n){let s=this.part,r=s["sh"+t],a=s["foot"+t];a.quaternion.setFromEuler(_0.set(-.14,-e*.1,0,"YXZ")),_a.copy(r.quaternion).multiply(x0.setFromAxisAngle(Ro.set(1,0,0),-.42)),a.quaternion.slerp(_a,n),a.position.set(0,-zf,0).applyQuaternion(r.quaternion).add(r.position)}ragdoll(t,e){let n=this,s=e.bail,r=n.part,a=n.root.parent;n.r.parent!==a&&a.add(n.r),n.r.position.copy(s.p),n.r.rotation.copy(s.r);let o=(1-s.rest)*1,c=e.crash*9;r.torso.position.set(0,0,0),r.torso.rotation.set(0,0,0),r.head.position.set(0,.6,-.02),r.head.rotation.set(Math.sin(c)*.25*o,0,0);for(let l of[0,1]){let h=l?-1:1;yr(r["ua"+l],r["fa"+l],new Ge(h*.188,.467,-.025),new Ge(h*(.5+.1*Math.sin(c+l)),.55+Math.sin(c*1.1+l*2)*.35*o,-.22*o),Of,Jl,new Ge(h,-.5,.4)),n.setHand(l,x0.identity(),1,h),yr(r["th"+l],r["sh"+l],new Ge(h*.11,0,0),new Ge(h*.26,-.78+.2*o,(Math.sin(c+l*3)*.4-.1)*o),d0,zf,new Ge(h*.2,0,-1)),n.setFoot(l,h,1)}}};var jv=[["Alm",15,-350,-60,-740],["Crossstrecke",0,-30,-785,-265],["Trickplatz",$t.x,$t.z,-750,455],["Kartbahn",Yn.x,Yn.z,368,680],["Flugplatz",Ln.x,Ln.z,-115,860],["Steinbruch",en.x,en.z,756,-640],["Oberkrach",840,75,809,488],["Tunnel",620,160,495,-115],["Westtal",-1450,120,-2100,120],["Hochalm West",-1560,-1125,-1050,-1350],["Wildsee",-1665,578,-1700,1e3],["S\xFCdtal",250,1500,250,2200],["Hochalm S\xFCd",1485,1520,1700,1950],["S\xFCdsee",-122,1862,-700,2050]];function M0(i,t,e,n){let s=i.clientWidth;if(!s)return;let r=Math.min(2560,Math.round(s*Math.max(2,devicePixelRatio)));i.width=i.height=r;let a=i.getContext("2d");a.scale(r/s,r/s),a.imageSmoothingQuality="high",a.drawImage(t,0,0,s,s);let o=s/zn,c=b=>(b+Ct)*o,l=Math.min(1.3,Math.max(.68,s/720)),h="#14161b",u="#fffefa";function f(b,A,T,_,v,P){a.beginPath(),a.arc(b,A,T,0,Math.PI*2),a.fillStyle=_,a.fill(),a.lineWidth=P,a.strokeStyle=v,a.stroke()}a.lineJoin="round",a.textAlign="center",a.textBaseline="middle",a.font="bold "+Math.round(16*l)+'px "Arial Narrow", Arial, sans-serif';for(let[b,A,T,_,v]of jv){let P=c(_),C=c(v),N=27*l,z=Math.min(s*.24,a.measureText(b).width+20*l);a.beginPath(),a.moveTo(c(A),c(T)),a.lineTo(P,C),a.strokeStyle="#ffffffab",a.lineWidth=3.5*l,a.stroke(),a.strokeStyle=h,a.lineWidth=1.65*l,a.stroke(),f(c(A),c(T),3.5*l,u,h,2*l),a.beginPath(),a.roundRect(P-z/2,C-N/2,z,N,4*l),a.fillStyle=h,a.fill(),a.fillStyle=u,a.fillText(b,P,C+l,z-12*l)}let d=0;for(let{o:b}of n)b.visible&&(d++,f(c(b.position.x),c(b.position.z),4.7*l,"#ffb614","#413119",1.8*l));document.getElementById("remaining").textContent=d;let m=-e.yaw;document.querySelector("#worldMap .here").style.setProperty("--bearing",m+"rad");let x=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"];document.getElementById("heading").textContent=x[Math.round(m*4/Math.PI)&7];let p=22*l,g=250*o;a.font="bold "+Math.round(16*l)+"px Arial, sans-serif",a.beginPath(),a.moveTo(p,s-p-6*l),a.lineTo(p,s-p),a.lineTo(p+g,s-p),a.lineTo(p+g,s-p-6*l);for(let[b,A]of[[u,5],[h,2.5]])a.strokeStyle=b,a.lineWidth=A*l,a.stroke();a.strokeText("250 m",p+g/2,s-p-18*l),a.fillStyle=u,a.fillText("250 m",p+g/2,s-p-18*l),a.save(),a.translate(s-42*l,42*l),a.scale(l,l),f(0,0,24,h,u,2),a.font="bold 14px Arial, sans-serif",a.fillStyle=u,a.fillText("N",0,-10),a.beginPath(),a.moveTo(0,-3),a.lineTo(9,15),a.lineTo(0,11),a.lineTo(-9,15),a.fill(),a.restore();let M=15*l,w=b=>Math.max(M,Math.min(s-M,c(b)));a.save(),a.translate(w(e.x),w(e.z)),a.rotate(m),a.scale(l,l),f(0,0,21,"#d3141c30","#fff9",1.5),a.beginPath(),a.moveTo(0,-15),a.lineTo(11,12),a.lineTo(0,7),a.lineTo(-11,12),a.closePath(),a.strokeStyle=h,a.lineWidth=6,a.stroke(),a.strokeStyle=u,a.lineWidth=4,a.stroke(),a.fillStyle="#ed101d",a.fill(),a.restore()}function v0({riding:i,clearInput:t,drawOverview:e,sound:n,garage:s,toast:r}){let a=document.getElementById("c"),o=document.getElementById("ridePause"),c=document.getElementById("worldMap"),l=document.getElementById("mouseLock"),h=!!a.requestPointerLock&&!matchMedia("(pointer:coarse)").matches,u=()=>document.pointerLockElement===a,f=()=>i()&&!o.open,d=!1,m=!1;l.hidden=!h;function x(){d&&(d=!1,f()&&m&&r("Maus frei. Mit L oder dem Shiftlock-Button erneut versuchen."))}function p(){if(!(!h||!f()||d||u())){m=!0,a.focus({preventScroll:!0}),d=!0;try{a.requestPointerLock()?.catch(x)}catch{x()}}}function g(){u()&&document.exitPointerLock(),document.body.classList.remove("mouseLocked")}function M(){m=!1,g()}function w(){u()||d?M():p()}l.onclick=w,document.addEventListener("pointerlockerror",x),document.addEventListener("pointerlockchange",()=>{if(d=!1,u()&&(!m||!f()))return g();document.body.classList.toggle("mouseLocked",u())}),document.addEventListener("contextmenu",P=>{(i()||P.target===a)&&P.preventDefault()}),document.addEventListener("mousedown",P=>{P.button===2&&i()&&P.preventDefault()});function b(){!f()||c.open||(c.showModal(),e(),n.ac?.suspend().catch(()=>{}))}function A(){c.open&&(c.close(),a.focus({preventScroll:!0}),n.ac?.resume().catch(()=>{}))}document.getElementById("openMap").onclick=b;let T=document.getElementById("map");T.style.pointerEvents="auto",T.style.cursor="pointer",T.title="Karte \xF6ffnen (M)",T.onclick=()=>{i()&&b()},document.getElementById("closeMap").onclick=A,c.addEventListener("cancel",P=>{P.preventDefault(),A()}),window.addEventListener("resize",()=>{c.open&&e()});function _(){t(),f()&&(c.open&&c.close(),o.showModal(),g(),n.ac?.suspend().catch(()=>{}))}function v(){o.open&&(o.close(),n.ac?.resume().catch(()=>{}))}return window.addEventListener("blur",_),document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),document.getElementById("continueRide").onclick=()=>{v(),a.focus({preventScroll:!0}),m&&p()},document.getElementById("pauseGarage").onclick=s,o.addEventListener("cancel",P=>{P.preventDefault(),s()}),{get paused(){return o.open||c.open},start(){a.focus({preventScroll:!0}),navigator.userActivation?.isActive!==!1&&p()},stop(){M(),A(),v(),t()},handleKey(P){return i()?o.open?(P.code==="KeyP"&&!P.repeat&&s(),!0):P.altKey||P.ctrlKey||P.metaKey?!1:P.code==="KeyM"?(P.preventDefault(),P.repeat||(c.open?A():b()),!0):c.open?(P.code==="KeyP"&&!P.repeat&&s(),(P.code==="Tab"||P.code==="Space")&&P.preventDefault(),!0):P.code==="Tab"?(P.preventDefault(),!0):P.code==="KeyL"&&h?(P.repeat||w(),!0):P.code==="Escape"&&(u()||d)?(M(),!0):!1:!1}}}var b0={foehn:6436944,gams:4560899,gelse:3409752,hornisse:4573179,krampus:4437234,lawine:4562265,props:321692,rider:2116832,trees:62348,rr555:1557817,rr50:1400840,radical:1472568,voca:1572982,rr125:1444098,rr125fmf:1659950,puch:1351935,puchti:1464106,yz429:1525819,yzfmf:1876671,ruby:1938304,midnight:1917449,factory:1927336,classic:1881236};var Qv={gelse:1,gams:.6,hornisse:.75,krampus:1,lawine:1,foehn:1.25},tb=[["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Edelstahl",350,"Zwei Kammern, dumpfer Schlag"],A:["DONNER Titan",450,"Leichter und bissiger"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",500,"Tief und richtig laut"],A:["DONNER Titan",600,"Hell, scharf, am meisten Leistung"]}],["luft","Luftfilter",{S:["Serie",0],A:["Offener Sportfilter",180,"Mehr Luft, man h\xF6rt ihn ansaugen"]}],["map","Motorabstimmung",{S:["Serie",0],A:["Rennabstimmung",380,"Mehr Druck und viel mehr Geknalle"]}],["kit","Zylinder",{S:["Serie",0],A:["Rennzylinder mit Kolben",1400,"Der gro\xDFe Brocken"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",160,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",160,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",260,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",260,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],eb=[["kit","Zylinder",{S:["50 ccm Serie",0],A:["70 ccm Sportzylinder",320,"Dreht viel h\xF6her, geht endlich bergauf"],B:["100 ccm Rennmotor",900,"Wassergek\xFChlt, mit K\xFChler hinterm Beinschild"],C:["125 ccm Big-Bore Rennmotor",1600,"Membraneinlass, riesiger Vergaser. Geht wie die H\xF6lle"]}],["gang","Getriebe",{S:["2-Gang Automatik",0,"Schaltet von selber"],A:["4-Gang Handschaltung",250,"Selber schalten, k\xFCrzer abgestuft, mehr Topspeed"],B:["6-Gang Renngetriebe",600,"Eng gestuft, zieht in jedem Gang, am meisten Topspeed"]}],["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Fetter Sportkr\xFCmmer",120,"Richtig dicke Birne, viel Druck"],A:["DONNER Titan Reso",170,"Dreht am h\xF6chsten, schreit am meisten"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",90,"Tiefer und laut"],A:["DONNER Titan",120,"Hell und scharf"]}],["luft","Vergaser",{S:["Serie",0],A:["Rennvergaser, offener Filter",80,"Man h\xF6rt ihn richtig ansaugen"]}],["map","Z\xFCndung",{S:["Serie",0],A:["Rennz\xFCndung",90,"Mehr Drehzahl und mehr Geknalle"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",40,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",40,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",70,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",70,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],nb={A:{asphalt:1.09,grass:.86,dirt:.88,gravel:.92},C:{asphalt:.88,grass:1.6,dirt:1.3,gravel:1.34}},Vf=i=>{let t=hi(i)==="gelse"?eb:tb,e=ui[i]?t.filter(([n])=>n!=="esd"&&n!=="hdr"):t;return[["pops","Pops & Bangs",{S:["Serie",0,"Normaler Motorsound"],A:["Pops & Bangs",200,"Knallen und kurze Flammen beim Gaswegnehmen"]}],["hard","Drehzahlbegrenzer",{S:["Serie",0,"Normaler Begrenzer"],A:["Hardcut",300,"Harte Z\xFCndaussetzer und Knallen am Drehzahllimit"]}],...e]},ib={hdrA:.4,hdrB:.34,esdA:.1,esdB:.08,luftA:.12,mapA:.12},S0={S:2.2,A:5.2,B:9.6,C:19},sb={hdrA:.035,hdrB:.028,esdA:.045,esdB:.038,luftA:.02,mapA:.045,kitA:.11},Wf=(i,t,e)=>Math.round(Vf(i).find(n=>n[0]===t)[2][e][1]*(t==="pops"||t==="hard"?1:Qv[hi(i)])/10)*10,Mr=(i,t,e)=>Object.assign({pops:"S",hard:"S",gang:"S",hdr:"S",esd:"S",luft:"S",map:"S",kit:"S",ritz:"S",reif:"S"},i.fit?.[t],e),eh=(i,t,e,n)=>n==="S"||!!i.own?.[t]?.includes(e+n),rb=i=>1+Object.keys(i).reduce((t,e)=>t+(sb[e+i[e]]||0),0);function T0(i,t){let n=hi(i)==="gelse"?S0[t.kit]/S0.S*(1+Object.keys(t).reduce((s,r)=>s+(ib[r+t[r]]||0),0)):rb(t);return Yo(i,t,n,t.reif==="C")}var Xf=(i,t)=>T0(i,t).ps;function qf(i,t){let e=Rs[i],n=e.pb&&[...e.pb];n&&t.hdr==="B"&&(n[1]-=.05,n[2]-=.05);let s={};if(hi(i)==="gelse"){let r={S:50,A:70,B:100,C:125}[t.kit],a={S:2,A:4,B:6}[t.gang||"S"];Object.assign(s,{cc:r,auto:a===2,name:e.base?e.name:e.name+" "+r,typ:"Zweitakt \xB7 "+r+" cm\xB3 \xB7 "+a+" G\xE4nge"})}return{...e,id:i,pb:n,...s,...T0(i,t),mu:nb[t.reif],pops:t.pops==="A",hard:t.hard==="A",flame:i==="foehn"&&t.esd!=="S"}}function A0(i,t){let e=["voca","radical","puchti","yzfmf","rr125fmf","ruby","midnight","classic","factory"].includes(i),n=e?"A":t.esd,s=e?"A":t.hdr;return hi(i)==="gelse"?{vol:(n==="S"?.62:n==="A"?1:1.08)*(s==="S"?.85:1.05)*{S:.8,A:1,B:1.15,C:1.3}[t.kit],lp:n==="S"?3400:2e4,bas:n==="B"?5:1,mid:s==="B"?[340,4]:s==="A"?[620,3]:[460,0],pk:n==="A"?[2900,3]:n==="B"?[1100,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:(t.kit==="S"?0:s==="S"?.2:.55)+(t.map==="A"&&s!=="S"?.3:0),deep:1}:{vol:(n==="S"?i==="foehn"?.46:.6:n==="A"?1:1.1)*(s==="S"?1:1.05),lp:n==="S"?2900:2e4,bas:n==="B"?5:n==="S"?1.5:0,mid:s==="A"?[460,3]:s==="B"?[270,4]:[460,0],pk:n==="A"?[2700,3]:n==="B"?[950,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:Math.min(1.35,(n==="S"?.1:n==="A"?.72:.85)+(s==="S"?0:.06)+(t.map==="A"?n==="S"?.25:.42:0)),deep:n==="B"?.87:n==="S"?.95:1.03}}var R0=i=>i<8?0:Math.round(Math.min(i,100)/6+Math.max(0,Math.min(i,400)-100)/4+Math.max(0,i-400)/6),si={gelse:{main:"#79b7a2",acc:"#f6f1e4",dark:"#1c1d20",frame:"#2a2c30",rim:"#c4c8cc",hub:"#8e9297",fork:"#b9bdc2",anod:"#b9bdc2",spring:"#d8dadc",cover:"#8c8f92",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#8e9297",suit:"#3f7d6b"},gams:{main:"#c8101a",acc:"#c8101a",dark:"#141518",light:"#f3f2ee",num:"#f1f1ee",frame:"#b9bcc0",rim:"#15161a",hub:"#2a2b2f",fork:"#1c1d20",anod:"#1b1c1f",spring:"#c8101a",cover:"#3a3c40",seat:"#1b1c1f",kette:"#777a7e",ritzel:"#2a2b2f",suit:"#c8101a"},krampus:{main:"#121316",acc:"#00b8a6",dark:"#1d1f23",light:"#e9ecea",frame:"#00a594",rim:"#0b0c0e",hub:"#00a594",fork:"#b27c22",anod:"#00a594",spring:"#e8eceb",cover:"#4a4c50",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#00b8a6",suit:"#00a896"},hornisse:{main:"#f2b705",acc:"#0b5d6b",dark:"#141518",light:"#f6f4ec",num:"#f1f1ee",frame:"#0b5d6b",rim:"#17181b",hub:"#0b5d6b",fork:"#b9bdc2",anod:"#2a2c30",spring:"#f2b705",cover:"#55585c",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#0b5d6b",suit:"#e0a800"},lawine:{main:"#eeeff0",acc:"#1440b8",dark:"#15171c",num:"#f4f4f2",frame:"#9ea2a8",rim:"#1440b8",hub:"#1a1b1f",fork:"#b27c22",anod:"#1440b8",spring:"#f0c000",cover:"#4d463d",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#1440b8",suit:"#1440b8"},foehn:{main:"#8f9499",acc:"#6a22e0",dark:"#141518",light:"#f2f2ef",num:"#f2f2ef",frame:"#6a22e0",rim:"#6a22e0",hub:"#1b1c20",fork:"#b9bdc2",anod:"#24272b",spring:"#f2f2ef",cover:"#2c2d31",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#6a22e0",suit:"#6a22e0"}};for(let i of Object.keys(ui))si[i]=Ld(i);var Yf=[["main","Plastik"],["acc","Dekor"],["dark","Dunkles"],["light","Schrift"],["num","Nummer"],["frame","Rahmen"],["rim","Felgen"],["hub","Naben"],["fork","Gabel"],["anod","Fr\xE4steile"],["spring","Feder"],["cover","Motor"],["ritzel","Kettenrad"],["kette","Kette"],["seat","Sitzbank"],["suit","Fahrer"]],C0=[["Wei\xDF","#f2f2ef"],["Silber","#b9bdc2"],["Grau","#5f646a"],["Schwarz","#141518"],["Rot","#d0111c"],["Orange","#ff6a00"],["Gelb","#ffc800"],["Gold","#b98a2e"],["Giftgr\xFCn","#5ed11a"],["Dunkelgr\xFCn","#14532d"],["Mint","#79b7a2"],["T\xFCrkis","#00a896"],["Hellblau","#3aa7f0"],["Blau","#1440b8"],["Lila","#6a22e0"],["Pink","#ff2d95"]],P0=60,I0={glanz:"Glanz",matt:"Matt",metallic:"Metallic"},Co=(i,t,e)=>({...si[t],fin:"glanz",...i.paint?.[t],...e}),w0=i=>new It(i),th={main:"main",accp:"acc",dark:"dark",frame:"frame",rim:"rim",hub:"hub",fork:"fork",anod:"anod",spring:"spring",cover:"cover",sprocket:"ritzel",chain:"kette"};function ab(i,t){let e=si[t],n=i.name,s=o=>[e[o],o],r;for(n==="pad"?r=[[t==="krampus"?"#17181b":e.acc,t==="krampus"?"dark":"acc"],["#ffffff",null]]:n==="seat"?r=[["#1b1c1f","seat"],["#111214","seat2"],[t==="lawine"?"#e9ebee":e.acc,t==="lawine"?null:"acc"]]:(r=[s("main"),s("dark")],e.acc!==e.main&&r.push(s("acc")),e.light?r.push(s("light"),["#ffffff","light"]):r.push(["#ffffff",null]),n.startsWith("side")&&e.num&&(r=r.filter(o=>o[1]!=="light"),r.push(s("num"))));r.length<5;)r.push(r[0]);let a={pO:{value:r.map(o=>w0(o[0]))},pN:{value:r.map(o=>w0(o[0]))}};i.userData.pal={L:r,u:a},i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pO[5];uniform vec3 pN[5];`).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}`)},i.customProgramCacheKey=()=>"pal",i.needsUpdate=!0}function L0(i,t,e,n){if(ui[t])return Nd(i,si[t],e,n);i.mats||=(()=>{let s=new Set;i.m.traverse(a=>{a.isMesh&&s.add(a.material)});let r=[...s].filter(a=>th[a.name]||/^(shroud|side|mask|pad|seat)/.test(a.name));for(let a of r)a.userData.o={r:a.roughness,m:a.metalness,c:a.clearcoat||0},th[a.name]||ab(a,t);return r})();for(let s of i.mats){let r=th[s.name];if(r)s.color.set(e[r]);else{let{L:a,u:o}=s.userData.pal;a.forEach((c,l)=>{let h=o.pN.value[l];c[1]?c[1]==="seat2"?h.set(e.seat).multiplyScalar(.55):h.set(e[c[1]]):h.set(c[0])})}if(/^(main|accp|shroud|side|mask)/.test(s.name)){let a=s.userData.o,o=e.fin;s.roughness=o==="matt"?.95:o==="metallic"?.42:a.r,s.metalness=o==="matt"?0:o==="metallic"?.72:a.m,s.clearcoat!==void 0&&(s.clearcoat=!n||o==="matt"?0:o==="metallic"?1:a.c)}}}function N0(i,t){for(let[e,n]of[["h",t.hdr],["e",t.esd],["z",t.kit]])for(let s of"SAB"){let r=i.m.getObjectByName(e+s);r&&(r.visible=s===(e==="z"&&n==="C"?"B":n))}if(t.reif==="C"&&!i.knob&&(i.knob=[E0(i.wheelF,!0,i.S),E0(i.wheelR,!1,i.S)]),i.knob)for(let e of i.knob)e.visible=t.reif==="C"}function E0(i,t,e){let n=i.userData.radius||e.r||(t?.3:.305),s=e.auto?.052:e.base?t?.055:.069:e.pro?t?.066:.088:t?.06:.08,r=34,a=Math.PI*2/r,o=[],c=new Ze(1,1,1),l=new Ae;l.rotation.order="XYZ";for(let d=0;d<r;d++){let m=d*a,x=d&1;for(let[p,g,M,w,b]of x?[[-.17,8e-4,.03,.3,.62],[.17,8e-4,.03,.3,.62],[-.8,.0225,.62,.26,.6],[.8,.0225,.62,.26,.6]]:[[0,0,0,.34,.62],[-.52,.0088,.3,.3,.66],[.52,.0088,.3,.3,.66]])o.push([m,p*s,n-g,Math.sign(p)*M,w*s,b*a*n])}let h=new Pn(c,new ce({color:"#1a1b1d",roughness:.92}),o.length),u=new Vt,f=new Vt;return o.forEach(([d,m,x,p,g,M],w)=>{u.makeRotationX(d),l.position.set(m,x-.001,0),l.rotation.set(0,0,-p),l.scale.set(g,.022,M),l.updateMatrix(),h.setMatrixAt(w,f.multiplyMatrices(u,l.matrix))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h),h}var D0=i=>th[i]||(/^(shroud|side|mask)/.test(i)?"main":i==="seat"?"seat":i==="pad"?"acc":null);var ri=(i,t,e)=>new H(i,t,e),F0=["leg","torso","head","ua0","fa0","ua1","fa1","prop","th0","sh0","th1","sh1"],ob={laut:["Ruhe do, es Rotzbuam!","Geh ham mit dera Krachn!","I hob Mittagsruh!","Bist deppert, so laut!","Mei H\xF6rger\xE4t pfeift scho!","Do foit ma jo der Kaffee oba!","I ruaf de Polizei!","Dreh des Glumpat o!"],schnell:["Do is a Drei\xDFger!","Langsaumer, du W\xFCda!","Is des a Rennbahn, oda wos?","I hob dei Nummer aufgschriem!","Do sp\xFCn Kinder!","Zu meiner Zeit h\xE4tt's des ned gebn!","Den F\xFChrerschein gh\xF6rt da gnumma!"],knall:["Jessas Maria, wer schia\xDFt do?","Is scho Silvester?","Mei Herz! Mei Herz!","Des Trumm is hi, hearst!"],wheelie:["A Radl is vorn a no dran!","Mit zwoa Radl foahrt ma!","Der bricht si no's Gnack!"],sturz:["Des host davon!","I hob's da jo gsogt!","Recht gschiachts da!"],hallo:["Gria\xDF di!","Servas, Bua!","Schens Wetta heit, g\xF6?","Brav foahrst!","Moizeit!","Schene Maschin!","So is recht, schee langsam."],ruhig:["Na oiso, geht jo.","So, jetzt is wieda a Ruah.","De Jugend vo heit..."]},Kf;async function B0(){let i=atob((await(await fetch("models/leute.json")).json()).base64),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);Kf=JSON.parse(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}var Zf=new ce({vertexColors:!0,roughness:.82,side:Le}),nh=(i,t,e)=>{let n=i.clone().sub(t).normalize(),s=e.clone().negate();return s.addScaledVector(n,-s.dot(n)).normalize(),new Vt().makeBasis(n.clone().cross(s),n,s).setPosition(i)};function k0(i){if(i.geo)return i;let t=(l,h)=>{let u=atob(l),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return new h(f.buffer)},e=i.geo=new le,n=(l,h)=>Float32Array.from(l,u=>u*h),s=t(i.col,Uint8Array),r=Float32Array.from(s,l=>(l/255)**2);e.setAttribute("position",new ne(n(t(i.pos,Int16Array),2.2/32767),3)),e.setAttribute("normal",new ne(n(t(i.nor,Int8Array),1/127),3)),e.setAttribute("color",new ne(r,3)),e.setIndex(new ne(t(i.idx,Uint16Array),1)),e.setAttribute("skinIndex",new ne(t(i.si,Uint8Array),4));let a=t(i.sw,Uint8Array),o=new Float32Array(a.length);for(let l=0;l<a.length;l+=4){let h=a[l]+a[l+1]+a[l+2]+a[l+3];for(let u=0;u<4;u++)o[l+u]=a[l+u]/h}e.setAttribute("skinWeight",new ne(o,4)),e.morphTargetsRelative=!0,e.morphAttributes.position=[new ne(n(t(i.dp,Int16Array),.08/32767),3)],e.morphAttributes.normal=[new ne(n(t(i.dn,Int8Array),1/63),3)],e.morphAttributes.color=[new ne(n(t(i.dc,Int8Array),1/127),3)],e.boundingSphere=new wn(ri(0,1,0),1.5);let c={};for(let l in i.j)c[l]=Array.isArray(i.j[l][0])?i.j[l].map(h=>ri(...h)):ri(...i.j[l]);return i.J=c,i.arm=["ru","lu"].map(l=>{let[h,u,f]=c[l],d=f.clone().sub(h).normalize(),m=u.clone().sub(h);return m.addScaledVector(d,-m.dot(d)).normalize(),{s:h,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[nh(h,u,m),nh(u,f,m)]}}),i.leg=["rl","ll"].map(l=>{let[h,u,f]=c[l],d=ri(0,0,-1);return{s:h,f,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[nh(h,u,d),nh(u,f,d)]}}),i.gl=c.grip.clone().applyMatrix4(i.arm[0].m[1].clone().invert()),i}var ba=new pn,cb=new Vt,yi=new H,U0=new He,O0=new H,$f=class{constructor(t,e,n,s,r){this.d=k0(t),this.zone=e,this.ph=s()*9,this.k=.97+s()*.06,this.look=[0,0],this.root=new Be,this.root.scale.setScalar(this.k),this.root.visible=!1,Object.assign(this,{x:0,y:-99,z:0,yaw:0,g:0,up:0,wave:0,cool:0,wt:0,dd:999,wk:0,st:0,in:0,state:"weg",wait:0,at:"",hold:""}),this.b=F0.map(()=>new Pi);let a=F0.map((c,l)=>l===7?new Vt().makeTranslation(t.J.grip).invert():l>7?t.leg[l>9?1:0].m[l%2].clone().invert():l>2?t.arm[l>4?1:0].m[(l-3)%2].clone().invert():new Vt),o=this.me=new $i(t.geo,Zf);o.castShadow=o.receiveShadow=!0,this.b.forEach(c=>this.root.add(c)),this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new Ji(this.b,a),new Vt),o.boundingSphere=t.geo.boundingSphere,r&&(this.roll=new Qt(r,Zf),this.roll.castShadow=!0,this.root.add(this.roll)),n.add(this.root),this.c={x:0,z:0,r:.34,h:-99,kind:"rentner"}}get head(){return yi.copy(this.d.J.eye).add(O0.set(0,.28,0)).multiplyScalar(this.k).applyAxisAngle(O0.set(0,1,0),this.yaw).add(this.root.position)}pose(t,e,n,s){let r=this.d,a=r.J,o=this.b,c=e+this.ph,l=this.g,h=this.up,u=this.at!=="weg",f=this.wk,d=n.x-this.x,m=n.z-this.z,x=Math.cos(this.yaw),p=Math.sin(this.yaw),g=d*x-m*p,M=d*p+m*x,w=s<34?1:0,b=gt(Math.atan2(-g,-M),-1.5,1.5)*w*(Math.abs(Math.atan2(-g,-M))<2.3?1:0),A=w*gt(Math.atan2(n.y+1.2-this.y-1.5,Math.max(s,2)),-.7,.4);this.look[0]+=(b-this.look[0])*Math.min(1,t*5),this.look[1]+=(A-this.look[1])*Math.min(1,t*4);let T=(u?.3:.14)+h*.1+Math.sin(c*1.3)*.01,_=this.look[0]*(u?.25:.42)+h*Math.sin(c*9)*.05,v=o[1];v.quaternion.setFromEuler(ba.set(-T,_,Math.sin(c*.7)*.012,"YXZ")),v.position.copy(a.spine).sub(yi.copy(a.spine).applyQuaternion(v.quaternion)),v.position.y+=Math.sin(c*1.5)*.003+(h>.5?Math.abs(Math.sin(c*9))*.006:0);let P=(D,K=new H)=>K.copy(D).applyQuaternion(v.quaternion).add(v.position),C=o[2];C.quaternion.setFromEuler(ba.set(this.look[1]*.8+(u?.02:0)-h*.04+Math.sin(c*.9)*.02,_+(this.look[0]-_)*.85+h*Math.sin(c*7.3)*.1+(l>.3&&h<.4?Math.sin(c*4)*.12:0),Math.sin(c*1.1)*.03,"YXZ")),C.position.copy(P(a.neck)).sub(yi.copy(a.neck).applyQuaternion(C.quaternion));for(let D of[0,1]){let K=D?-1:1,nt=r.arm[D],st=P(nt.s),pt=this.hold==="rail"?yi.set(K*.27,this.rail,this.at==="fenster"?-.2:-.36):this.hold==="stick"&&!D?yi.set(.27,.98,-.22-Math.sin(this.st*6.283)*.1*f):this.hold==="roll"?yi.set(K*.245,.955,-.285):yi.set(K*(Math.abs(nt.s.x)+.1),.83+(D?0:.02),-.05+Math.sin(this.st*6.283)*K*.13*f),$=ri(0,0,0).copy(pt);if(D)!u&&this.hold!=="roll"&&$.lerp(ri(-.27,.98,-.04),h);else{let Z=ri(.26+Math.sin(c*11)*.05,1.66+Math.sin(c*11+.6)*.085,-.3+Math.cos(c*11)*.07);$.lerp(Z,Yt(0,1,h));let ut=ri(.36+Math.sin(c*7)*.09,1.6,-.22);$.lerp(ut,Yt(0,1,this.wave)*(1-h))}yr(o[3+D*2],o[4+D*2],st,$,nt.l1,nt.l2,ri(K*(D&&!u?1.4:.8),-.5-(1-h)*.4,.75))}for(let D of[0,1]){let K=r.leg[D],nt=o[8+D*2],st=o[9+D*2];if(this.at==="fenster"){for(let Ft of[nt,st])Ft.scale.setScalar(.001),Ft.position.set(0,1,.45);continue}nt.scale.setScalar(1),st.scale.setScalar(1);let pt=(this.st+D*.5)%1,$=this.hold==="roll"?.13:.18,Z=pt<.6,ut=Z?-$+2*$*pt/.6:$-2*$*Yt(0,1,(pt-.6)/.4),bt=Z?0:Math.sin((pt-.6)/.4*Math.PI)*.055;yr(nt,st,ri(0,-.012*f,0).add(K.s),ri(K.f.x*.72,K.f.y+bt*f,K.f.z+ut*f),K.l1,K.l2,ri(0,0,-1))}let N=o[0];this.at==="fenster"?(N.scale.setScalar(.001),N.position.set(0,1,.45)):(N.scale.setScalar(1),N.position.set(0,-.012*f,0)),this.roll&&(this.roll.visible=this.hold==="roll");let z=o[7],J=o[4];z.position.copy(r.gl).applyQuaternion(J.quaternion).add(J.position),z.quaternion.setFromEuler(ba.set(0,0,0)),this.d.name==="hut"?(U0.setFromEuler(ba.set(-2.2+Math.sin(c*11)*.35,0,-.25)),z.quaternion.slerp(U0,Yt(0,1,Math.max(h,0)))):z.quaternion.setFromEuler(ba.set(Dt(2.7,-.35+Math.sin(c*11)*.4,Yt(0,1,h)),0,-.2)),this.me.morphTargetInfluences[0]=gt(l*.42+h*(.38+.3*Math.sin(c*13)*Math.sin(c*5.1)),0,1)}};function H0(i){let t=[],e=[],n=[],s=[],r=new It;for(let[o,c,l,h,u,f=0,d=0]of i){o.applyMatrix4(cb.makeRotationFromEuler(ba.set(f,d,0,"YXZ")).setPosition(l,h,u)),r.set(c);let m=t.length/3,x=o.attributes.position;for(let p=0;p<x.count;p++)t.push(x.getX(p),x.getY(p),x.getZ(p)),e.push(o.attributes.normal.getX(p),o.attributes.normal.getY(p),o.attributes.normal.getZ(p)),n.push(r.r,r.g,r.b);for(let p of o.index.array)s.push(p+m)}let a=new le;return a.setAttribute("position",new qt(t,3)),a.setAttribute("normal",new qt(e,3)),a.setAttribute("color",new qt(n,3)),a.setIndex(s),a}var Po=(i,t,e)=>new Ze(i,t,e),ih=(i,t)=>new In(i,i,t,8),lb=i=>{let t=[[Po(.98,i-.02,.012),"#17130f",0,0,-.083]];for(let n of[1,-1]){let s=n*1.25,r=n*(.5+Math.cos(1.25)*.23),a=-.09-Math.sin(1.25)*.23;for(let[o,c,l,h]of[[.05,i,-.205,0],[.05,i,.205,0],[.46,.05,0,i/2-.025],[.46,.05,0,-i/2+.025],[.4,.03,0,.1]])t.push([Po(o,c,.035),"#f1ede4",r+Math.cos(1.25)*l*n,h,a-Math.sin(1.25)*l,0,s])}let e=new Qa(.085,.72,6,12).rotateZ(Math.PI/2).scale(1,.62,1.25);return t.push([e,"#b9444a",0,-i/2+.045,-.15],[Po(1.12,.05,.24),"#e9e4d8",0,-i/2-.025,-.13]),H0(t)},hb=()=>{let i=[];for(let t of[1,-1]){let e=t*.25;i.push([ih(.013,.84),"#8f1f2a",e,.5,-.4,.16],[ih(.013,.62),"#8f1f2a",e,.4,-.62,-.38],[ih(.019,.13),"#17181a",e,.925,-.36,Math.PI/2],[new ts(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.33],[new ts(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.74])}return i.push([Po(.44,.03,.24),"#22242a",0,.6,-.5],[Po(.4,.2,.2),"#6b5a48",0,.46,-.56],[ih(.011,.5).rotateZ(Math.PI/2),"#8f1f2a",0,.78,-.44]),H0(i)},z0={houseA:[9,11,3,2.7],houseB:[10.5,13,3.1,2.8],houseC:[8,9.5,2.9,2.5],gasthaus:[13,19,3.5,3.2]},sh=class{constructor(t,e,n){let s=this.R=ls(41),r=Object.fromEntries(Kf.map(d=>[d.name,d]));this.w=t,this.mute=0,this.t=0,Kf.forEach(k0),this.bub=[0,1].map(()=>{let d=document.createElement("div");return d.className="sag",document.body.appendChild(d),{e:d,t:0,p:null}});let a=d=>t.roads.find(m=>m.id===d),o=(d,m,x)=>{let p=1e9,g;for(let M of t.roads)M!==x&&M.id!=="kart"&&M.id!=="cross"&&M.s.forEach((w,b)=>{let A=Math.hypot(w.x-d,w.z-m)-M.w/2;A<p&&(p=A,g=[M.id,b/M.s.length])});return[p,g]},c=([d,m])=>d==="gasse"||d==="dorf"||d==="ring"||d==="tal"&&(m<.125||m>.885),l=this.spots=[],h=(d,m,x)=>({x:d.x+m*Math.cos(d.yaw)+x*Math.sin(d.yaw),z:d.z-m*Math.sin(d.yaw)+x*Math.cos(d.yaw)}),u=[[],[]];for(let d of t.houses){if(!z0[d.n])continue;let[m,x,p,g]=z0[d.n],M=o(d.x,d.z);if(M[0]>30)continue;let w=c(M[1])?"ort":"land";for(let b of[1,-1]){l.push({zone:w,at:"balkon",...h(d,b*m*.24,-(x/2+.88)),y:d.y+p+.19,yaw:d.yaw,rail:1.02});let A=d.y+p*.55-.625,T={zone:w,at:"fenster",...h(d,b*m*.3,-(x/2+.1)),y:A-.95,yaw:d.yaw,rail:1.07,w:[0,u[0].length]};l.push(T),u[0].push({...h(d,b*m*.3,-x/2),y:d.y+p*.55,yaw:d.yaw});let _=Math.max(2,x/3.2|0);for(let v=0;v<_;v++){let P=(v-(_-1)/2)*x/_,C=d.yaw-b*Math.PI/2,N=p+g*.5;l.push({zone:w,at:"fenster",...h(d,b*(m/2+.16),-P),y:d.y+N-1.475,yaw:C,rail:1.07,w:[1,u[1].length]}),u[1].push({...h(d,b*(m/2+.06),-P),y:d.y+N,yaw:C})}}}this.win=u.map((d,m)=>{let x=new Pn(lb(m?1.05:1.25),Zf,d.length),p=new Ae;d.forEach((M,w)=>{p.position.set(M.x,M.y,M.z),p.rotation.y=M.yaw,p.updateMatrix(),M.m=p.matrix.clone(),x.setMatrixAt(w,M.m)}),x.computeBoundingSphere();let g=new Vt().makeScale(0,0,0);return d.forEach((M,w)=>x.setMatrixAt(w,g)),x.castShadow=x.receiveShadow=!0,e.add(x),{im:x,l:d,z:g}}),this.ways=[];for(let[d,m,x,p]of[["gasse",.05,.95,.95],["tal",0,.115,.95],["tal",.895,.995,.95],["tal",.2,.5,.8],["tal",.55,.85,.8],["pass",.04,.34,.75],["pass",.85,.97,.75],["seeweg",.1,.9,.8],["dorf",.05,.95,.95],["ring",.85,.99,.85],["ring",.01,.33,.85]]){let g=a(d),M=g.s.length;for(let w of[1,-1]){let b=[],A=()=>{b.length*g.step>14&&this.ways.push({p:b,step:g.step,zone:c([d,m])?"ort":"land"}),b=[]};for(let T=m*M|0;T<x*M;T++){let _=g.s[Math.min(T,M-1)],v=g.w/2+p,P=_.x-_.dz*v*w,C=_.z+_.dx*v*w,N=o(P,C,g)[0]>.5&&t.boxes.every(z=>Math.hypot(z.x-P,z.z-C)>Math.min(z.r,Math.max(z.hw,z.hd)+.4)+.2);t.near(P,C,z=>{Math.hypot(z.x-P,z.z-C)<z.r+.42&&(N=!1)}),N?b.push({x:P,z:C}):A()}A()}}let f=hb();this.all=[["hut","ort"],["dutt","ort",1],["tuch","ort"],["kappe","ort"],["leiberl","ort"],["hut","land"],["tuch","land"],["kappe","land"]].map(([d,m,x])=>new $f(r[d],m,e,s,x&&f)),this.all.forEach((d,m)=>d.wait=m%4*.5),t.movers=this.all.map(d=>d.c),this.far=[70,95,125][n],this.bang=0}openWin(t,e){if(!t?.w)return;let n=this.win[t.w[0]];n.im.setMatrixAt(t.w[1],e?n.l[t.w[1]].m:n.z),n.im.instanceMatrix.needsUpdate=!0}seen(t,e,n,s){return Math.hypot(t-s.position.x,n-s.position.z)>this.far?!1:(yi.set(t,e+1,n).project(s),yi.z<1&&Math.abs(yi.x)<1.15&&Math.abs(yi.y)<1.3)}place(t,e,n,s,r){let a=!r&&t.d.name!=="leiberl"&&Math.random()<(t.zone==="ort"?.5:.7),o=(u,f)=>this.all.every(d=>d===t||d.state==="weg"||Math.hypot(d.x-u,d.z-f)>14),c=u=>u>230?1e8:Math.abs(u-38)+Math.random()*(t.zone==="ort"?90:160),l=1e9,h=null;if(a){for(let u of this.ways)if(u.zone===t.zone)for(let f=0;f<4;f++){let d=Math.random()*(u.p.length-1)|0,m=u.p[d],x=Math.hypot(m.x-e.x,m.z-e.z);if(!o(m.x,m.z)||x<14||!s&&x<75&&this.seen(m.x,e.y,m.z,n))continue;let p=c(x);p<l&&(l=p,h={w:u,i:d})}}else for(let u of this.spots){if(u.zone!==t.zone||u===t.last||!o(u.x,u.z))continue;let f=c(Math.hypot(u.x-e.x,u.z-e.z))+(u.at==="balkon"?-8:0);f<l&&(l=f,h={s:u})}if(!h)return a?this.place(t,e,n,s,!0):!1;if(Object.assign(t,{g:0,up:0,mad:!1,wave:0,wt:0,hi:0,wk:0,st:0,stay:16+Math.random()*26}),t.ph=Math.random()*9,h.s){let u=h.s;Object.assign(t,{spot:u,way:null,at:u.at,hold:"rail",rail:u.rail,x:u.x,y:u.y,z:u.z,yaw:u.yaw,yaw0:u.yaw,state:"kommt",in:1}),t.c.h=-99,this.openWin(u,!0)}else{let u=h.w.p[h.i];Object.assign(t,{spot:null,way:h.w,u:h.i,dir:Math.random()<.5?1:-1,at:"weg",hold:t.roll?"roll":t.d.name==="hut"?"stick":"",x:u.x,z:u.z,y:this.w.ground(u.x,u.z,!0).h,state:"da",in:0,pause:0,stay:45+Math.random()*40}),t.yaw=this.heading(t),t.c.h=t.y+1.8}return t.last=t.spot,!0}heading(t){let e=t.way.p,n=gt(Math.floor(t.u),0,e.length-2),s=e[n],r=e[n+1];return Math.atan2(-(r.x-s.x)*t.dir,-(r.z-s.z)*t.dir)}live(t,e,n,s){if(t.state==="weg"){(t.wait-=e)<0&&!this.place(t,n,s,this.t<3)&&(t.wait=1.5);return}if(Math.hypot(t.x-n.x,t.z-n.z)>260){t.spot&&this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.c.h=-99,t.wait=Math.random()*2;return}t.stay-=e,t.stay<0&&t.state==="da"&&t.zone==="ort"&&this.all.filter(o=>o.zone==="ort"&&o.state==="da").length<4&&(t.stay=4+Math.random()*6);let a=t.mad||t.g>.25||this.bub.some(o=>o.p===t&&o.t>0);if(t.spot){if(t.state==="kommt")t.in=Math.max(0,t.in-e/1.3),t.in||(t.state="da");else if(t.state==="da")t.stay<0&&!a&&(t.state="geht");else if(t.in+=e/1.5,t.in>=1){this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.wait=1+Math.random()*4;return}let o=t.spot,c=Yt(0,1,t.in)*(o.at==="balkon"?1.25:.85);t.x=o.x+Math.sin(o.yaw)*c,t.z=o.z+Math.cos(o.yaw)*c}else{let o=Math.hypot(t.x-n.x,t.z-n.z);if(t.stay<0&&!a&&o>25&&!this.seen(t.x,t.y,t.z,s)){t.state="weg",t.y=-99,t.c.h=-99,t.wait=1+Math.random()*3;return}let c=a||t.wt>0||(t.pause-=e)>0;!c&&Math.random()<e*.05&&(t.pause=2+Math.random()*4),t.wk+=((c?0:1)-t.wk)*Math.min(1,e*5);let l=(t.hold==="roll"?.42:t.hold==="stick"?.55:.68)*t.wk;t.u+=t.dir*l*e/t.way.step;let h=t.way.p.length-1;(t.u<=.02||t.u>=h-.02)&&(t.u=gt(t.u,.03,h-.03),t.dir*=-1),t.st=(t.st+l*e*.6/(t.hold==="roll"?.26:.36))%1;let u=Math.floor(t.u),f=t.u-u,d=t.way.p[u],m=t.way.p[u+1];t.x=Dt(d.x,m.x,f),t.z=Dt(d.z,m.z,f),t.y=this.w.ground(t.x,t.z,!0).h;let x=(t.mad||t.wt>0)&&o<50?Math.atan2(-(n.x-t.x),-(n.z-t.z)):this.heading(t),p=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));t.yaw+=gt(p,-e*3.2,e*3.2),t.c.x=t.x,t.c.z=t.z,t.c.h=t.y+1.8}t.root.position.set(t.x,t.y,t.z),t.root.rotation.y=t.yaw}say(t,e,n){let s=ob[e],r;do r=s[Math.random()*s.length|0];while(r===this.last);this.last=r;let a=this.bub.find(o=>o.t<=0)||this.bub.find(o=>o.p!==t)||this.bub[0];a.t=3.2+r.length*.05,a.p=t,a.e.textContent=r,a.e.className="sag on"+(e==="hallo"||e==="ruhig"?" nett":""),t.cool=a.t+1.5,this.mute=.9,n.rede(r,t.d.name==="dutt"||t.d.name==="tuch",e!=="hallo"&&e!=="ruhig",t.dd,t.me.id)}update(t,e,n,s,r,a){this.t+=t,this.mute-=t,this.bang*=Math.exp(-t*1.6);let o=e.speed*3.6;for(let c of this.all){if(this.live(c,t,e,r),c.state==="weg"){c.root.visible=!1,c.dd=999;continue}let l=Math.hypot(c.x-r.position.x,c.z-r.position.z);c.root.visible=l<this.far;let h=c.dd=Math.hypot(c.x-e.x,c.z-e.z,(c.y-e.y)*.6);if(c.cool-=t,h>60&&l>this.far){c.g=Math.max(0,c.g-t*.12),c.up=0;continue}let u=n?s*gt(11/(h+4),0,1):0,f=n&&h<24+e.speed*.9?gt((o-48)/22,0,1.6):0,d=n&&h<34?this.bang:0,m=n&&h<22&&e.wh&&e.P-e.Ps>.35?.5:0,x=e.crash&&h<30?1:0,p=Math.max(0,u-.34)*3.2+f*3.4+d*1.5+m,g=c.g;c.g=gt(c.g+p*t-(p<.02?t*.11:0),0,1),p>.02&&(c.why=x?"sturz":d*1.5>Math.max(f*3.4,.5)?"knall":f*3.4>Math.max(0,u-.34)*3.2&&f*3.4>m?"schnell":m>Math.max(0,u-.34)*3.2?"wheelie":"laut"),x&&!c.cr&&c.cool<1&&(c.cr=1,this.mute<0&&this.say(c,"sturz",a),c.g=Math.max(c.g,.4)),e.crash||(c.cr=0);let M=c.g>.5&&h<55;c.mad=M||c.mad&&c.g>.28&&h<60,c.up+=((c.mad?1:0)-c.up)*Math.min(1,t*(c.mad?7:2.5)),c.mad&&h<46&&c.cool<0&&this.mute<0&&p>.02&&this.say(c,c.why||"laut",a),g>.15&&c.g<=.15&&h<20&&c.cool<0&&this.mute<0&&n&&this.say(c,"ruhig",a),n&&!e.crash&&c.g<.1&&h<13&&!c.hi&&c.cool<0&&o>2&&(c.hi=1,c.wt=2.6,this.mute<0&&this.say(c,"hallo",a)),h>30&&(c.hi=0),c.wt=Math.max(0,(c.wt||0)-t),c.wave+=((c.wt>0&&!c.mad?1:0)-c.wave)*Math.min(1,t*6),c.root.visible&&c.pose(t,this.t,e,h)}for(let c of this.bub){if(c.t-=t,c.t<=0||!n||!c.p){c.e.classList.remove("on");continue}let l=c.p.head.clone().project(r),h=l.z<1&&c.p.dd<65,u=gt((l.x*.5+.5)*innerWidth,110,innerWidth-110),f=gt((-l.y*.5+.5)*innerHeight,90,innerHeight-60);c.e.style.visibility=h?"visible":"hidden",c.e.style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-100%)`}}};var ub=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],fb=[-1,-1,-1,-1,2,4,6,8];function db(i){let t=atob(i.d),e=i.n+i.pre,n=new Float32Array(i.n),s=0,r=0;for(let a=0;a<e;a++){let o=t.charCodeAt(a>>1),c=a&1?o>>4:o&15,l=ub[r],h=l>>3;c&4&&(h+=l),c&2&&(h+=l>>1),c&1&&(h+=l>>2),s=gt(c&8?s-h:s+h,-32768,32767),r=gt(r+fb[c&7],0,88),a>=i.pre&&(n[a-i.pre]=s/32768)}return n}var G0={},vr=i=>G0[i]||=fetch(`sounds/${{foehn:"foehn-v4",fx:"fx-v8",krampus:"krampus-v7"}[i]||i}.json`).then(t=>{if(!t.ok)throw new Error(i);return t.json()}).then(t=>{let e=t.loops||Object.entries(t.fx).map(([n,s])=>({k:n,...s}));return{rate:t.rate,list:e.map(n=>({...n,d:null,data:db(n)}))}}).catch(t=>{throw delete G0[i],t}),V0=i=>i==="krampus"||i==="hornisse",Jf={hornisse:{vol:.95,pop:0,max:12400},gelse50:{vol:.62,pop:0,max:7300},gelse70:{vol:.8,pop:0,max:11400},gelse100:{vol:.95,pop:0,max:11800},gams:{vol:.62,pop:.25,max:11e3},krampus:{vol:1,pop:0,max:9500},lawine:{vol:1,pop:1,max:11e3},foehn:{vol:1.95,pop:0,max:10400}},W0=.72,X0={hornisse:.8,gelse50:.25,gelse70:.6,gelse100:.85,gams:.5,krampus:.85,lawine:.9,foehn:1.35},rh=class{constructor(){this.on=!0,this.lp=0,this.rev=1,this.eng=[],this.fx={},this.next={bird:2,cow:3,church:20,pop:0},this.alive=0,this.hit=0}start(t){if(this.ac){this.ac.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;let n=this.ac=t||new e;t||n.resume?.().catch(()=>{});let s=(d,m)=>{let x=n.createGain();return x.gain.value=d,m&&x.connect(m),x};this.G=s;let r=n.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=10,r.attack.value=.004,r.release.value=.16;let a=n.createWaveShaper(),o=new Float32Array(2049);for(let d=0;d<2049;d++){let m=(d/1024-1)*2,x=Math.abs(m);o[d]=Math.sign(m)*(x<.6?x:.6+.36*Math.tanh((x-.6)/.36))}a.curve=o;let c=s(.5);r.connect(c).connect(a).connect(n.destination);try{window.speechSynthesis?.getVoices()}catch{}this.master=s(this.on?W0:0,r),this.bb=s(this.on?1:0,c),this.duck=0;let l=n.sampleRate,h=n.createBuffer(2,l*2.2|0,l);for(let d=0;d<2;d++){let m=h.getChannelData(d),x=0;for(let[p,g]of[[.011,.5],[.019,.42],[.031,.34],[.047,.28],[.068,.2],[.39,.15],[.62,.11],[.97,.07]]){let M=p*(d?1.07:1)*l|0,w=(p>.2?.05:.004)*l|0;for(let b=0;b<w;b++)m[M+b]+=(Math.random()*2-1)*g*Math.exp(-b/w*3)*(p>.2?.5:1)}for(let p=0;p<m.length;p++){let g=p/l,M=(Math.random()*2-1)*(.1*Math.exp(-g/.16)+.022*Math.exp(-g/.75));x+=(m[p]+M-x)*(.42-.3*Math.min(1,g)),m[p]=x}}this.conv=n.createConvolver(),this.conv.buffer=h,this.wet=s(.8,this.master),this.conv.connect(this.wet),this.send=s(.16,this.conv),this.bus=s(1,this.master),this.eb=s(0),this.tone=n.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.Q.value=.4,this.eb.connect(this.tone);let u=(d,m,x)=>{let p=n.createBiquadFilter();return p.type=d,p.frequency.value=m,p.Q.value=x,p.gain.value=0,p};this.tq={bas:u("lowshelf",170,.7),mid:u("peaking",460,1.1),pk:u("peaking",2700,.9),hi:u("highshelf",3600,.7),lp:u("lowpass",2e4,.5)};let f=this.tone;for(let d of["bas","mid","pk","hi","lp"])f.connect(this.tq[d]),f=this.tq[d];f.connect(this.master),f.connect(this.send),this.tn&&this.setTone(this.tn),this.bus.connect(this.send),this.ready=vr("fx").then(d=>{for(let m of d.list){let x=n.createBuffer(1,m.data.length,d.rate);x.copyToChannel(m.data,0),this.fx[m.k]=x}this.loops={};for(let m of["skid","gravel","dirt","scrape","wind","roll","air"])this.loops[m]=this.loop(m);this.cars=[0,1].map(()=>{let m=n.createStereoPanner(),x=this.loop("car",m);return m.connect(this.bus),{...x,p:m}})}).catch(()=>{}),this.id&&this.setBike(this.spec,this.id)}loop(t,e){let n=this.ac,s=n.createBufferSource(),r=this.G(0,e||this.bus);return s.buffer=this.fx[t],s.loop=!0,s.connect(r),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0,a=0){if(!this.ac||!this.fx[t])return;let o=this.ac,c=o.createBufferSource(),l=this.G(e),h=o.createStereoPanner();if(c.buffer=this.fx[t],c.playbackRate.value=n,h.pan.value=gt(s,-1,1),c.connect(l).connect(h),h.connect(this.bus),a){let u=this.G(a,this.conv);h.connect(u)}c.start(o.currentTime+r)}setBike(t,e){return this.spec=t,this.id=e,this.ac?this.bikeReady=vr(e).then(n=>{if(this.id!==e)return;let s=this.ac,r=s.currentTime+.03,a=this.eng;for(let o of a)o.g.gain.setTargetAtTime(0,s.currentTime,.01),o.s.stop(r+.1);this.eng=n.list.map(o=>{let c=s.createBuffer(1,o.data.length,n.rate);c.copyToChannel(o.data,0);let l=s.createBufferSource(),h=this.G(0,this.eb);return l.buffer=c,l.loop=!0,l.playbackRate.value=2e3/o.rpm,l.connect(h),l.start(r),{s:l,g:h,rpm:o.rpm,load:o.load}}),this.rpms=[...new Set(this.eng.map(o=>o.rpm))]}).catch(()=>{}):(vr(e).catch(()=>{}),Promise.resolve())}setTone(t){if(this.tn=t,!this.ac)return;let e=this.ac.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.03),s=this.tq;n(s.bas.gain,t.bas),n(s.mid.frequency,t.mid[0]),n(s.mid.gain,t.mid[1]),n(s.pk.frequency,t.pk[0]),n(s.pk.gain,t.pk[1]),n(s.hi.gain,t.hi),n(s.lp.frequency,t.lp)}ignite(){this.alive||(this.alive=1,this.play("starter",.5,1),this.on0=this.ac.currentTime+.62,this.delay=.62)}update(t,e,n=1/60,s={}){if(!this.ac)return;let r=this.ac,a=r.currentTime,o=(A,T,_=.03)=>A.setTargetAtTime(T,a,_),c=t.speed,l=Jf[this.id]||Jf.lawine,h=this.tn||{vol:1,pop:1},u={max:l.max,vol:l.vol*h.vol,pop:l.pop*h.pop};if(this.delay=Math.max(0,(this.on0||0)-a),this.blip=this.on0?Math.max(0,this.on0+.28-a):0,this.eng.length){let A=t.crash?0:t.thr,T=t.shift>0?0:1,_=t.rpm;this.blip>0&&this.delay<=0&&(_=Math.max(_,.16+.22*Math.sin(Math.min(1,(.28-Math.max(0,this.blip-0))/.28)*Math.PI)));let v=V0(this.id)&&A<.05&&c<1.5&&this.delay<=0?1:0;this.idl=(this.idl||0)+(v-(this.idl||0))*Math.min(1,n*6),v&&(this.hunt=(this.hunt||0)+(Math.random()-.5)*n*1.1,this.hunt*=1-n*5,(this.bl=(this.bl??2)-n)<0&&(this.bl=1.1+Math.random()*2.2,this.kick=.05+Math.random()*.07),this.kick=(this.kick||0)*Math.exp(-n*7),_+=.035+this.hunt+this.kick);let P=t.spec.limit||u.max,C=gt(_*P*(1+(A<.05&&c<.5?.025*Math.sin(a*2.3)+.015*Math.sin(a*5.1):0)),1050,P*(t.man&&!t.air?1.36:1.03));this.lp+=(A*T-this.lp)*Math.min(1,n*22);let N=this.rpms,z=0;for(;z<N.length-2&&C>N[z+1];)z++;let J=gt((C-N[z])/(N[z+1]-N[z]),0,1),D=Math.cos(J*Math.PI/2),K=Math.sin(J*Math.PI/2),nt=gt(Math.max(this.lp*1.15,(this.idl||0)*(.3+(this.kick||0)*3.5)),0,1),st=Math.cos(nt*Math.PI/2),pt=Math.sin(nt*Math.PI/2);for(let ut of this.eng){let bt=ut.rpm===N[z]?D:ut.rpm===N[z+1]?K:0;o(ut.s.playbackRate,C/ut.rpm,.022),o(ut.g.gain,bt*(ut.load?pt:st*.52),.022)}let $=C/P,Z=(.34+.66*$**.9+(this.idl||0)*.2)*u.vol;if(t.spec.hard&&t.cut?Z*=.018:!t.spec.hard&&t.rpm>.985&&A>.5&&!t.crash&&(this.lim=(this.lim||0)+n,!V0(this.id)&&!this.id.startsWith("gelse")&&this.lim%.085<.038&&(Z*=.12),Math.random()<n*5*u.pop&&this.pop(.5)),this.spec?.pb){let ut=t.band||0;Z*=Dt(1,.6+.62*ut+.22*(t.hitT||0),gt(A*1.5,0,1)),e&&A>.5&&ut<.25&&c>1&&!(this.miss>0)&&Math.random()<n*11&&(this.miss=.012+Math.random()*.022)}this.miss>0&&(this.miss-=n,Z*=.06),this.duck>0&&(Z*=1-.6*Math.min(1,this.duck/.05),this.duck-=n),e||(Z=this.alive?.16*u.vol:0),(this.delay>0||t.crash>.55)&&(Z=0),o(this.eb.gain,Z*.95,t.crash?.12:.018),o(this.tone.frequency,s.helmet?2300:Dt(5200,this.spec?.pb?Dt(2600,15500,(t.band||0)**1.4):12500,nt),.05),o(this.tone.Q,this.spec?.pb?.4+5*nt*gt((t.band||0)*(1-(t.band||0))*4,0,1)+(t.hitT||0)*3:.4,.04),this.was>.6&&A<.25&&$>.42&&(this.over=.9+$*.5),this.was=Math.max(A,(this.was||0)-n*5),t.spec.pops&&(this.over=0),this.over>0&&e&&(this.over-=n,A>.3?this.over=0:Math.random()<n*8*u.pop*$&&this.pop(.35+Math.random()*.55))}let f=this.loops;if(!f)return;let d=e&&!t.air&&!t.crash,m=t.surf==="asphalt",x=t.slideV||0,p=d&&t.spin<c*1.4&&c>4,g=d&&m?Math.max(gt((x-1.6)/7,0,1),p?.35:0,(t.ov||0)*.75):0,M=gt(c/20,0,1),w=d?gt(x/8,0,1):0;o(f.skid.g.gain,g*.62,g?.04:.07),o(f.skid.s.playbackRate,.8+gt(x,0,12)*.02+c*.003,.08),o(f.roll.g.gain,d&&m?M**1.3*(this.spec?.knob?.62:.34):0,.06),o(f.roll.s.playbackRate,.55+c*.022,.1),o(f.gravel.g.gain,d&&t.surf==="gravel"?M*.62+w*.5:0,.05),o(f.gravel.s.playbackRate,.72+c*.014,.1),o(f.dirt.g.gain,d&&(t.surf==="grass"||t.surf==="dirt")?M*.75+w*.4:0,.05),o(f.dirt.s.playbackRate,.6+c*.025,.1),o(f.scrape.g.gain,e&&t.scr>.05||t.crash&&c>1.5&&t.crash>.4?(.35+gt(c/22,0,1)*.45)*(t.crash?.5:1):0,.03),o(f.scrape.s.playbackRate,.72+c*.016,.06);let b=gt(c/42,0,1.1);if(o(f.wind.g.gain,e?b**1.7*(s.helmet?1.5:.8):0,.12),o(f.wind.s.playbackRate,.7+b*.75,.15),o(f.air.g.gain,.3*(1-.6*M),.4),s.cam){let A=(v,P)=>{let C=v-s.cam.x,N=P-s.cam.z,z=Math.hypot(C,N),J=(C*Math.cos(s.yaw)-N*Math.sin(s.yaw))/Math.max(z,.1);return[z,J]},T=(s.cars||[]).map(v=>[v,...A(v.box.x,v.box.z)]).sort((v,P)=>v[1]-P[1]);this.cars.forEach((v,P)=>{let C=T[P];if(!C)return;let[N,z,J]=C,D=((N.box.vx-t.vx)*(s.cam.x-N.box.x)+(N.box.vz-t.vz)*(s.cam.z-N.box.z))/Math.max(z,1);o(v.g.gain,gt(5/(z+2),0,1)**1.35*.62*(z<90?1:0),.08),o(v.s.playbackRate,(.62+N.sp*.03)*340/(340-gt(D,-60,60)),.08),o(v.p.pan,J*.85,.08)});let _=this.next;for(let v in _)_[v]-=n;if(_.bird<0&&(_.bird=2.5+Math.random()*7,this.play("bird"+(Math.random()*4|0),.1+Math.random()*.13,.9+Math.random()*.25,Math.random()*1.8-.9,0,.25)),_.cow<0&&s.cows){_.cow=.9+Math.random()*2.2;let v=null,P=75;for(let C of s.cows){let N=A(C.x,C.z);N[0]<P&&Math.random()<.5&&(P=N[0],v=[C,...N])}v&&this.play("bell",gt(7/(v[1]+5),0,.8)*.55,.72+Math.abs(v[0].x*7+v[0].z)%10*.055,v[2]*.8,0,.12)}if(_.church<0){_.church=70;let[v,P]=A(-34,118);if(v<380)for(let C=0;C<4;C++)this.play("church",gt(60/(v+40),.12,.9)*.5,1,P*.6,C*1.9,.3)}if((this.rt=(this.rt||0)-n)<0&&s.boxes){this.rt=.3;let v=0;for(let P of s.boxes)Math.abs(P.x-t.x)<28&&Math.abs(P.z-t.z)<28&&v++;o(this.send.gain,t.tun?.95:.13+Math.min(v,5)*.06,t.tun?.12:.4)}}this.hit=Math.max(0,this.hit-n)}bang(t,e,n=0){let s=this.ac,r=this.fx[["crk","pow","boom"][t]+(Math.random()*4|0)];if(!s||!r||this.delay>0)return;let a=s.createBufferSource(),o=this.G(e*[.75,1.15,1.5][t],this.bb),c=this.G([.25,.5,.7][t],this.conv);a.buffer=r,a.playbackRate.value=(.86+Math.random()*.3)*(this.tn?.deep||1),a.connect(o),o.connect(c),a.start(s.currentTime+n),this.duck=Math.max(this.duck,[.02,.05,.09][t])}crack(t,e=0){let n=this.ac,s=this.fx["two"+(Math.random()*8|0)];if(!n||!s||this.delay>0)return;let r=n.createBufferSource(),a=this.G(t*1.45,this.bb),o=this.G(.45,this.conv);r.buffer=s,r.playbackRate.value=(1.05+Math.random()*.2)*(this.tn?.deep||1);let c=n.createBiquadFilter(),l=n.createBiquadFilter(),h=n.createBiquadFilter(),u=this.G(1),f=n.currentTime+e;c.type="highpass",c.frequency.value=360,c.Q.value=.7,l.type="highshelf",l.frequency.value=2e3,l.gain.value=8,h.type="peaking",h.frequency.value=3200,h.Q.value=1.2,h.gain.value=3,u.gain.setValueAtTime(1,f+.05),u.gain.setTargetAtTime(0,f+.05,.05),r.connect(c).connect(l).connect(h).connect(u).connect(a),a.connect(o),r.start(f),this.duck=Math.max(this.duck,.075)}pop(t){this.play("pop"+(Math.random()*3|0),t,.85+Math.random()*.35,0,0,.35)}shift(){this.play("shift",this.id==="foehn"?.6:.34,.95+Math.random()*.12),this.lp>.6&&Math.random()<.55*(Jf[this.id]?.pop||0)*(this.tn?.pop??1)&&this.pop(.4)}rede(t,e,n,s,r){let a=window.speechSynthesis;if(!(!this.on||!a||!window.SpeechSynthesisUtterance||s>30))try{let o=a.getVoices().filter(f=>/^de/i.test(f.lang));if(!o.length)return;let c=o.filter(f=>/AT/i.test(f.lang)),l=c.length?c:o,h=new SpeechSynthesisUtterance(t),u=l.filter(f=>/female|frau|katja|hedda|ingrid|anna|petra|google deutsch|amala|seraphina/i.test(f.name)===e);h.voice=(u.length?u:l)[r%(u.length||l.length)],h.lang=h.voice.lang,h.pitch=(e?1.05:.55)+(n?.18:0),h.rate=n?1.18:.92,h.volume=gt(1.25-s/32,.25,1),a.speaking&&a.cancel(),a.speak(h)}catch{}}thump(t){this.hit>.09||(this.hit=.12,this.play("land",gt(t,.06,1)*.95,Dt(1.25,.85,gt(t,0,1))*(.94+Math.random()*.12),0,0,.06))}crash(){this.over=0,this.play("crash",.95,.94+Math.random()*.12,0,0,.3)}bell(){this.play("bell",.75,1.12,0,0,.3)}bank(t){if(!this.ac)return;let e=this.ac;[0,4,7,12].slice(0,t>5e3?4:t>1500?3:2).forEach((n,s)=>{let r=e.currentTime+s*.07,a=e.createOscillator(),o=this.G(0,this.master);a.type="sine",a.frequency.value=523*2**(n/12),o.gain.setValueAtTime(.07,r),o.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(o),a.start(r),a.stop(r+.32)})}toggle(){if(this.on=!this.on,!this.on)try{window.speechSynthesis?.cancel()}catch{}return this.master&&this.bb.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.02),this.master&&this.master.gain.setTargetAtTime(this.on?W0:0,this.ac.currentTime,.02),this.on}};var ah=class{constructor(){this.q=[],this.reset()}reset(){this.q.length=0,this.was=0,this.over=0,this.lim=0,this.cool=0,this.n=0}at(t,e,n){this.q.push({t,k:e,v:n})}shift(t,e,n){if(t&&e>.35)this.at(.015,2,1),Math.random()<.6&&this.at(.07+Math.random()*.03,1,.7),Math.random()<.4&&this.at(.12+Math.random()*.04,0,.6);else if(!t&&n>.3){this.at(.03,1,.85);for(let s=0,r=1+Math.random()*3|0;s<r;s++)this.at(.09+s*.055+Math.random()*.03,0,.5+Math.random()*.4)}}step(t,e,n,s){if(s?(this.lim-=t,this.n++,this.lim<=0&&(this.lim=.078,this.beat=!this.beat,this.at(0,this.beat?2:1,.75+Math.random()*.25),Math.random()<.5&&this.at(.03+Math.random()*.02,0,.6))):this.lim=0,e>this.was?this.was=e:this.was=Math.max(e,this.was-t*4),this.was>.55&&e<.2&&n>.34&&this.over<=0&&this.cool<=0&&(this.over=.7+n*1.5,this.cool=.35,this.at(.05,2,.7+n*.3),n>.55&&this.at(.13+Math.random()*.04,2,.8),this.gap=.2),this.cool-=t,this.over>0){if(this.over-=t,e>.3)this.over=0;else if((this.gap-=t)<=0){let a=Math.random()<.22+.22*n,o=a?1:2+Math.random()*4|0;for(let c=0;c<o;c++)this.at(c*(.034+Math.random()*.022),a?2:Math.random()<.3?1:0,a?.85:.45+Math.random()*.5);this.gap=o*.045+.05+Math.random()*.16*(1.5-n)}}else e<.1&&n>.5&&Math.random()<t*3&&this.at(0,0,.5);let r=[];for(let a=this.q.length;a--;)(this.q[a].t-=t)<=0&&r.push(this.q.splice(a,1)[0]);return r}},oh=class{constructor(){this.reset()}reset(){this.was=0,this.over=0,this.q=[],this.lim=0}step(t,e,n,s){let r=[];if(s){if(this.over=0,this.q.length=0,(this.lim-=t)<=0){let a=Math.random()<.8,o=.03+Math.random()*.045;r.push({cut:o,v:0,when:0}),a&&r.push({v:.85+Math.random()*.45,when:o*.8}),this.lim=o+.045+Math.random()*(Math.random()<.25?.15:.05)}return this.was=e,r}if(this.lim=0,this.was=Math.max(e,this.was-t*4),this.was>.5&&e<.2&&n>.34&&!this.over){this.over=1;let a=.07,o=1.25,c=2+Math.round(n*2.4);for(let l=0;l<c;l++){let h=l?1+Math.random()*3|0:1;for(let u=0;u<h;u++)this.q.push({t:a,v:o*(u?.78+Math.random()*.2:1)}),a+=.085+Math.random()*.045+l*.006;a+=.1+Math.random()*.14+l*.02,o*=.86}}e>.25&&(this.over=0,this.q.length=0);for(let a of this.q)a.t-=t,a.t<0&&r.push({v:a.v*(.55+.45*Math.min(1,n*1.3)),when:Math.max(0,a.t+t)});return this.q=this.q.filter(a=>a.t>=0),!this.q.length&&e<.05&&this.was<.1&&(this.over=0),r}},Y0=`uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`,pb="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",mb=Y0+`void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`,gb=Y0+"void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}",q0=i=>new En({vertexShader:pb,fragmentShader:i,uniforms:{t:{value:0},seed:{value:0},a:{value:0}},transparent:!0,depthWrite:!1,side:Le,blending:Yc,blendSrc:Kc,blendDst:uo}),ch=class{constructor(t){let e=new an(1,1).translate(.5,0,0),n=new an(1,1);this.i=0,this.P=new H,this.D=new H,this.X=new H(1,0,0),this.f=[0,1,2,3].map(()=>{let s=q0(mb),r=q0(gb),a=new Be,o=new Qt(n,r);for(let c of[0,Math.PI/3,-Math.PI/3]){let l=new Qt(e,s);l.rotation.x=c,l.frustumCulled=!1,l.renderOrder=5,a.add(l)}return o.frustumCulled=!1,o.renderOrder=6,a.visible=o.visible=!1,t.add(a,o),{o:a,s:o,j:s,k:r,l:0,L:1,z:1}})}fire(t,e){let n=this.f[this.i=(this.i+1)%4];n.L=n.l=[.055,.085,.13][t]*(.85+Math.random()*.4),n.z=[.26,.48,.85][t]*(.7+e*.4)*(.85+Math.random()*.3),n.j.uniforms.seed.value=n.k.uniforms.seed.value=Math.random()*90,n.fresh=!0}tip(t){t.updateWorldMatrix(!0,!1);let[e,n,s,r]=t.userData.exhaustTip||[.182,.822,.735,.37];return this.P.set(e,n,s).applyMatrix4(t.matrixWorld),this.D.set(0,r,1).transformDirection(t.matrixWorld),this}step(t,e,n){if(!this.f.some(s=>s.l>0)){for(let s of this.f)s.o.visible=s.s.visible=!1;return}this.tip(e);for(let s of this.f){s.fresh||(s.l-=t),s.fresh=!1;let r=s.l>0;if(s.o.visible=s.s.visible=r,!r)continue;let a=1-s.l/s.L,o=s.z*(.55+.6*Math.sqrt(a)),c=1-gt((a-.45)/.55,0,1)**1.5;s.o.position.copy(this.P),s.o.quaternion.setFromUnitVectors(this.X,this.D),s.o.scale.set(o,s.z*.46,s.z*.46),s.s.position.copy(this.P).addScaledVector(this.D,o*.34),s.s.quaternion.copy(n.quaternion),s.s.scale.setScalar(s.z*(.62+.25*a));for(let l of[s.j,s.k])l.uniforms.t.value=a*s.L,l.uniforms.a.value=c}}};function K0(i){switch(i){case"puch":return[.144,.152,.805,.053];case"puchti":return[.144,.201,.854,.235];case"voca":return[.194,.492,.832,.38];case"rr555":return[.119,.782,.751,.525];case"radical":case"rr50":return[.119,.798,.775,.64];case"rr125":case"rr125fmf":return[.08,.872,.922,.51];case"gelse":return[.15,.341,.925,.2];case"krampus":case"hornisse":return[.15,.825,.696,.22];case"gams":case"lawine":return[.172,.796,.678,.325];case"foehn":return[.182,.822,.735,.37];default:return[.075,.917,.984,.505]}}var lh=class{reset(t){this.bike=t.spec.id,this.pulses=t.cutCount,this.loaded=!1,this.queue=[],this.peak=0}step(t,e,n){if((!n||this.bike!==e.spec.id||this.pulses>e.cutCount)&&this.reset(e),!n)return[];let s=[];if(e.spec.hard&&e.cutCount!==this.pulses&&(this.pulses=e.cutCount,s.push({k:e.cutCount%3===0?2:1,v:.76})),!e.spec.pops)return this.queue=[],this.loaded=!1,s;e.thr>.56&&e.rpm>.47&&!e.shift&&(this.loaded=!0,this.peak=e.rpm,this.queue=[]),this.loaded&&e.thr<.18&&(this.loaded=!1,this.queue=this.peak>.74?[.025,.115,.26,.44]:[.036,.16]),(e.thr>.32||e.rpm<.22)&&(this.queue=[]);for(let r=0;r<this.queue.length;r++)this.queue[r]-=t;for(;this.queue.length&&this.queue[0]<=0;){let r=this.queue.length;this.queue.shift(),s.push({k:r>=4?2:r>=2?1:0,v:.38+.11*r})}return s}};var dt=i=>document.getElementById(i),ze=i=>Math.round(i).toLocaleString("de-AT"),Z0=matchMedia("(pointer:coarse)").matches;var xb=["Niedrig","Mittel","Hoch"],Ds=(()=>{try{let i=localStorage.getItem("gatsch-q");return i===null?Z0?0:2:+i}catch{return Z0?0:2}})(),hd=["gelse","gams","hornisse","krampus","lawine","foehn"],Is=[...Object.keys(ui),...hd],ft=Object.assign({bike:"rr555",pts:0,best:0,bells:[],done:[],rec:{},coins:0,own:{},fit:{},paint:{}},(()=>{try{return JSON.parse(localStorage.getItem("gatsch-v1"))||{}}catch{return{}}})());Is.includes(ft.bike)||(ft.bike="rr555");var Bn=()=>{try{localStorage.setItem("gatsch-v1",JSON.stringify(ft))}catch{}};ft.gschenk||(ft.coins+=500,ft.gschenk=1,Bn());var ad=[["w50","Wheelie \xFCber 50 m"],["w200","Wheelie \xFCber 200 m"],["sch","Wheelie 10 m schleifen"],["sch50","Wheelie 50 m schleifen"],["st","Stoppie \xFCber 8 m"],["dr","Drift \xFCber 40 m"],["j25","Sprung \xFCber 25 m"],["air","2,2 Sekunden in der Luft"],["flip","Backflip landen"],["sup","Superman landen"],["spin","360 landen"],["c5","Combo mit 5.000 Punkten"],["c20","Combo mit 20.000 Punkten"],["alm","Rauf zur Alm"],["v","140 km/h fahren"],["car","5 Autos knapp \xFCberholen"],["bell","Alle 21 Kuhglocken finden"],["kart","Kartbahn unter 38 Sekunden"],["cross","Crossstrecke unter 150 Sekunden"],["drag","400 Meter unter 13 Sekunden"],["tun","Durch den langen Tunnel"],["ok","Nach Oberkrach fahren"],["j50","Sprung \xFCber 50 m"]],ci;try{ci=new kl({canvas:dt("c"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw dt("msg").textContent="Dein Browser kann kein WebGL. Probier Chrome oder Firefox.",i}ci.shadowMap.enabled=!0;ci.shadowMap.type=ar;ci.toneMapping=fo;ci.toneMappingExposure=.92;var No=Math.min(devicePixelRatio,[1.25,1.5,1.75][Ds]);ci.setPixelRatio(No);var oi=new Zs,we=new cn(58,1,.12,2600),ud=()=>{let i=innerWidth,t=innerHeight;ci.setSize(i,t,!1),we.aspect=i/t,we.updateProjectionMatrix()};addEventListener("resize",ud);ud();try{window.createImageBitmap=void 0}catch{}var Ar={},$0={},hh=b0;async function Do(i){let t=await fetch(`models/${Is.includes(i)?i+"-v4":i}.json`);if(!t.ok)throw new Error(i+" "+t.status);let e=[],n=0,s=t.body.getReader();for(;;){let{done:c,value:l}=await s.read();if(c)break;if(e.push(l),Pe!=="load")continue;$0[i]=n+=l.length;let h=Object.values($0).reduce((f,d)=>f+d,0),u=hh.props+hh.trees+hh.rider+hh[ft.bike];dt("bar").style.width=Math.min(96,h/u*96)+"%"}let r=atob(JSON.parse(await new Blob(e).text()).base64),a=new Uint8Array(r.length);for(let c=0;c<r.length;c++)a[c]=r.charCodeAt(c);let o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Ar[i]=(await new Vl().parseAsync(o,"")).scene}var _b=new lh,ge=new rh,Ls=new ah,Fo=new oh,wr=new ch(oi),Kn=null,Ne,I,Ta={},je,wa,ng,Er=[],Ns=[],Pe="load",ig,Je={steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1};ig=(async()=>{await Promise.all([Do("props"),Do("rider"),Do("trees"),B0().catch(i=>console.error(i)),c0(),vr("fx").catch(()=>{}),vr(bh(ft.bike)).catch(()=>{}),Do(ft.bike),document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>{})]),dt("msg").textContent="Stra\xDFen werden asphaltiert",await new Promise(i=>setTimeout(i,30)),ng=u0(oi,ci,Ds),Ne=new Zl,wa=h0(Ne,Ar.props,oi,Ds,Ar.trees);try{Kn=new sh(Ne,oi,Ds)}catch(i){console.error(i)}I=new jl(Ne),await xh(ft.bike),I.man=!!ft.man,document.body.classList.toggle("man",I.man),yb(),Mb(),Lb(),Vo(ft.bike,!0),dt("load").remove(),Fs(),requestAnimationFrame(xg);for(let i of hd)vr(bh(i)).catch(()=>{})})().catch(i=>{console.error(i),dt("msg").textContent="Laden hat nicht geklappt. Lad die Seite neu."});var Tr={};function sg(i){let t=Co(ft,i).suit,e=t===si.gams.suit?null:t;return n=>{let s=i+n.uuid;if(Tr[s])return Tr[s];let r=n;if(["suit","helmet","strap","peak","baccent"].includes(n.name)&&(r=n.clone(),r.name=n.name,r.userData={src:n},e))if(!n.map)r.color.set(e);else{let a=n.map.image,o=document.createElement("canvas");o.width=a.width,o.height=a.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0);let l=c.getImageData(0,0,o.width,o.height),h=l.data,u=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16));for(let d=0;d<h.length;d+=4){let m=Math.max(0,Math.min(1.15,(h[d]-Math.max(h[d+1],h[d+2]))/174));m>.02&&(h[d]+=m*(u[0]-200),h[d+1]+=m*(u[1]-16),h[d+2]+=m*(u[2]-26))}c.putImageData(l,0,0);let f=new Qs(o);for(let d of["colorSpace","flipY","wrapS","wrapT","channel"])f[d]=n.map[d];f.offset.copy(n.map.offset),f.repeat.copy(n.map.repeat),r.map=f}return r.map&&(r.map.anisotropy=8),Tr[s]=r}}var J0={};function xh(i){return J0[i]||=(async()=>{Ar[i]||await Do(i);let t=new Ql(Ar[i],Ar.rider,sg(i),Rs[i]);return Ds<2&&t.root.traverse(e=>{e.material?.clearcoat&&(e.material.clearcoat=0)}),Ta[i]=t,Us(i),t})().catch(t=>{throw delete J0[i],t})}function yb(){["#b3262c","#e8e8e6","#2c4f7c","#1f2226","#d9a520","#6b7f74","#f2f2f0","#7c8790","#4a5a3a","#b3262c","#d8d8d4","#31506e","#8a5a2c"].forEach((t,e)=>{let n=new Be,[s,r]=l0(Ar.props.getObjectByName("auto"),t);for(let[l,h]of[[s,Ff],[r,Uf]])if(l){let u=new Qt(l,h);u.castShadow=!0,n.add(u)}oi.add(n);let a=e>8,o=Ne.roads.find(l=>l.id===(a?"ring":"tal")),c=o.s.length;Er.push({g:n,r:o,u:a?(e-8.5)/4*c:(e+.5)/9*c,dir:e%2?1:-1,v:12+e%3*1.5,sp:12,box:{kind:"auto",hw:.88,hd:2.1,r:2.3,vx:0,vz:0},near:0})}),I.boxesNow=null}function j0(i){for(let t of Er){let e=t.r.s.length,n=Math.floor(t.u),s=t.u-n,r=t.r.s[(n%e+e)%e],a=t.r.s[((n+1)%e+e)%e],o=Dt(r.dx,a.dx,s)*t.dir,c=Dt(r.dz,a.dz,s)*t.dir,l=Dt(r.x,a.x,s)-c*2,h=Dt(r.z,a.z,s)+o*2,u=Dt(r.h,a.h,s),f=t.v,d=I.x-l,m=I.z-h,x=d*o+m*c,p=Math.abs(d*-c+m*o);x>0&&x<16&&p<2.3&&(f=x<6?0:Math.min(f,I.speed*.9));for(let A of Er)if(A!==t&&A.dir===t.dir&&A.r===t.r){let T=(A.u-t.u)*t.dir;T=(T%e+e)%e,T<5&&(f=Math.min(f,A.sp*.7))}t.sp+=gt(f-t.sp,-9*i,3*i),t.u=((t.u+t.dir*t.sp/t.r.step*i)%e+e)%e;let g=Math.atan2(-o,-c),M=t.r.s[((n+1)%e+e)%e];t.g.position.set(l,u,h),t.g.rotation.set(Math.atan2((M.h-r.h)*t.dir,t.r.step),g,0,"YXZ"),Object.assign(t.box,{x:l,z:h,c:Math.cos(g),s:Math.sin(g),top:u+1.35,vx:o*t.sp,vz:c*t.sp}),t.near=Math.max(0,t.near-i);let w=Math.hypot(d,m),b=Math.hypot(I.vx-t.box.vx,I.vz-t.box.vz);Pe==="ride"&&!t.near&&!I.crash&&p<2.5&&Math.abs(x)<2&&b>7&&w<3&&(t.near=4,Zn.add("Knapp vorbei",250,"car"),ft.cars=(ft.cars||0)+1,ft.cars>=5&&qe("car"))}I.boxesNow=I.boxesNow&&I.boxesNow.length===Ne.boxes.length+Er.length?I.boxesNow:[...Ne.boxes,...Er.map(t=>t.box)]}function Mb(){let i=[];for(let r of Ne.ramps)r.t==="L"&&Math.hypot(r.x,r.z)<1200&&i.push([r.x+r.fx*14,r.a+4.6,r.z+r.fz*14]);let t=(r,a)=>{let o=Ne.roads.find(l=>l.id===r),c=o.s[Math.floor(a*(o.s.length-1))];i.push([c.x,c.h+1.1,c.z])};t("pass",.5),t("pass",.72),t("pass",.28),t("schotter",.35),t("schotter",.75),t("seeweg",.5),t("gasse",.55),t("tal",.42),i.length=15,t("westberg",.99),t("westberg",.55),t("westschotter",.5),t("suedberg",.99),t("suedberg",.5),t("suedgerade",.5);let e=[[0,.42],[.05,.42],[.16,.36],[.2,.2],[.26,-.2],[.34,-.34],[.31,-.36],[.22,-.2],[0,-.2]].map(r=>new Jt(...r)),n=new tr(e,18),s=new ce({color:"#f0b428",metalness:.9,roughness:.22,emissive:"#7a4a00",emissiveIntensity:.5,side:Le});Ns=i.map(([r,a,o],c)=>{let l=new Qt(n,s);return l.scale.setScalar(1.5),l.position.set(r,a,o),l.castShadow=!0,l.visible=!ft.bells.includes(c),oi.add(l),{o:l,i:c,y:a}})}var jf={super:["Superman",900],nohand:["No Hander",450],heel:["Heel Clicker",600],nacnac:["Nac Nac",500]},Zn={list:[],mult:0,sum:0,timer:0,act:{},pose:{},add(i,t,e){this.sum+=t;let n=this.list.find(s=>s.n===i);n?n.k++:this.list.push({n:i,k:1}),this.mult=Math.min(12,this.mult+1),this.timer=2.6,this.draw()},run(i,t,e,n){let s=this.act[i];return t?(s?(s.d+=e,s.t+=n,s.off=0):this.act[i]={d:e,t:n},this.timer=2.6,null):s&&(s.off=(s.off||0)+n,s.off>.18)?(delete this.act[i],s):null},end(i,t){if(i==="w"&&t.d>5&&t.tricks)for(let n of t.tricks)this.add(...$l[n]);let e=Math.round(t.d);i==="w"&&Bo(R0(t.d)),i==="k"&&Bo(Math.round(t.d/3)),i==="w"&&t.d>5&&(this.add(`Wheelie ${e} m`,t.d*9+(t.d>100?t.d*6:0)),Io("wheelie",t.d),e>=50&&qe("w50"),e>=200&&qe("w200")),i==="k"&&t.d>1&&(this.add(`Geschliffen ${e} m`,200+t.d*32),Io("schliff",t.d),t.d>=10&&qe("sch"),t.d>=50&&qe("sch50")),i==="s"&&t.d>1.5&&(this.add(`Stoppie ${e} m`,t.d*55),Io("stoppie",t.d),t.d>=8&&qe("st")),i==="d"&&t.d>6&&(this.add(`Drift ${e} m`,t.d*14),Io("drift",t.d),e>=40&&qe("dr"))},step(i){if(I.crash)return;let t=I.speed,e=this.act;for(let[n,s]of[["w",To(I)],["k",I.scr>0&&t>1.5],["s",!I.air&&I.stop>.13&&t>1],["d",!I.air&&Math.abs(I.beta)>.2&&t>6]]){let r=this.run(n,s,t*i,i);r&&this.end(n,r)}e.w&&I.stunt.key&&I.stunt.age>=.35&&(e.w.tricks??=new Set).add(I.stunt.key),this.timer>0&&!I.air&&!e.w&&!e.s&&!e.d&&(this.timer-=i,this.timer<=0&&this.bank()),this.draw()},land(i){if(i.t<.55)return;let t=[],e=i.t*i.t*130+i.dist*5;this.add(i.dist>14?`Sprung ${Math.round(i.dist)} m`:"Hupfer",e),Io("sprung",i.dist),i.dist>=25&&qe("j25"),i.dist>=50&&qe("j50"),i.t>=2.2&&qe("air"),i.flips>0&&(this.add((i.flips>1?{2:"Doppel-",3:"Dreifach-"}[i.flips]||"Mega-":"")+(i.back?"Backflip":"Frontflip"),1500*i.flips*i.flips),i.back&&qe("flip")),i.spin>=360&&(this.add(i.spin+"",i.spin*4),qe("spin"));for(let n in this.pose)this.pose[n]>.25&&(this.add(jf[n][0],jf[n][1]*Math.min(2.5,.6+this.pose[n])),n==="super"&&qe("sup"));this.pose={},i.clean&&this.add("Saubere Landung",120)},total(){let i=this.sum,t=this.act;return t.w&&(i+=t.w.d*9),t.k&&(i+=200+t.k.d*32),t.s&&(i+=t.s.d*55),t.d&&(i+=t.d.d*14),i},bank(){let i=Math.round(this.sum*this.mult);i>0&&(Bo(Math.floor(i/50)),ft.pts+=i,i>ft.best&&(ft.best=i,i>800&&Bi("Neue beste Combo: "+ze(i))),i>=5e3&&qe("c5"),i>=2e4&&qe("c20"),Bn(),ge.bank(i),dt("combo").classList.add("ok"),dt("pts").textContent=ze(ft.pts),setTimeout(()=>dt("combo").classList.remove("ok","on"),700)),this.clear()},lose(){this.total()>40&&dt("combo").classList.add("lost"),setTimeout(()=>dt("combo").classList.remove("lost","on"),900),this.clear()},clear(){this.list=[],this.mult=0,this.sum=0,this.timer=0,this.act={},this.pose={},this.last=""},draw(){let i=this.act,t=i.k?`Schleift ${i.k.d|0} m`:i.w?`Wheelie ${i.w.d|0} m`:i.s?`Stoppie ${i.s.d.toFixed(1).replace(".",",")} m`:i.d?`Drift ${i.d.d|0} m`:I.air&&I.airT>.45?Math.abs(I.flip)>4.2?I.flip>0?"Backflip":"Frontflip":I.pose>.3?jf[I.poseK][0]:`Luft ${I.airT.toFixed(1).replace(".",",")} s`:"",e=this.total(),n=dt("combo");if(!t&&!this.sum){!n.classList.contains("ok")&&!n.classList.contains("lost")&&n.classList.remove("on");return}if(i.w&&i.w.d<4&&!this.sum&&!I.stunt.key)return;n.classList.add("on"),n.classList.remove("ok","lost");let s=i.w&&I.stunt.key?$l[I.stunt.key][0]:"";dt("cl").textContent=[...this.list.slice(-3).map(r=>r.n+(r.k>1?` \xD7${r.k}`:"")),t,s].filter(Boolean).join("  +  "),dt("cp").textContent=ze(e),dt("cm").textContent="\xD7"+Math.max(1,this.mult+(t?1:0)),dt("ct").style.width=gt(this.timer/2.6,0,1)*100+"%"}},Sa=i=>i.toFixed(1).replace(".",",")+" s",vb={r:null,last:-1,acc:0,t:0,on:!1,out:0,msg:0};function bb(i){let t=vb,e=1e9,n=-1,s=null;for(let o of Ne.roads)if(o.id==="kart"||o.id==="cross")for(let c=0;c<o.s.length;c++){let l=o.s[c],h=(l.x-I.x)**2+(l.z-I.z)**2;h<e&&(e=h,n=c,s=o)}let r=Math.sqrt(e)>s.w/2+3.5;if(t.r!==s||r?(t.out+=i,(t.r!==s&&!r||t.out>4)&&Object.assign(t,{r:r?null:s,last:n,acc:0,on:!1,out:0})):t.out=0,t.r===s&&!r&&t.last>=0){let o=s.s.length,c=n-t.last;if(c>o/2&&(c-=o),c<-o/2&&(c+=o),Math.abs(c)>o*.07&&(t.on=!1),t.acc+=c,t.last>o*.8&&n<o*.2&&c>0){if(t.on&&t.acc>o*.9){let l=ft.rec[s.id];ft.pts+=1500,dt("pts").textContent=ze(ft.pts),!l||t.t<l?(ft.rec[s.id]=t.t,Bi(`${s.name}: neue Bestzeit ${Sa(t.t)}`)):Bi(`${s.name}: ${Sa(t.t)}`),Bn(),ge.bank(3e3),s.id==="kart"&&t.t<38&&qe("kart"),s.id==="cross"&&t.t<150&&qe("cross")}t.on=!0,t.t=0,t.acc=0}t.last=n}t.on&&(t.t+=i);let a=dt("lap");a.classList.toggle("on",!!t.r),t.r&&(a.textContent=`${t.r.name}  ${t.on?Sa(t.t):"\xDCber den Start fahren"}${ft.rec[t.r.id]?"  Best "+Sa(ft.rec[t.r.id]):""}`)}var nn={on:0,t:0,msg:0};function Sb(i){let t=Math.abs(I.z-Ln.z)<13&&I.x>-235&&I.x<200,e=dt("lap");if(!t||I.crash){nn.on=0;return}if(I.x<-212&&I.speed<.6&&(nn.on=1),nn.on===1&&I.x>=-212&&(nn.on=2,nn.t=0),nn.on===2&&(nn.t+=i,I.x<-216&&(nn.on=0),I.x>=188)){nn.on=3;let s=ft.rec.drag,r=Math.round(I.speed*3.6);ft.pts+=1e3,dt("pts").textContent=ze(ft.pts),(!s||nn.t<s)&&(ft.rec.drag=nn.t),Bn(),ge.bank(3e3),nn.txt=`400 m: ${nn.t.toFixed(2).replace(".",",")} s mit ${r} km/h`,Bi((!s||nn.t<s?"Neue Bestzeit! ":"")+nn.txt),nn.t<13&&qe("drag")}e.classList.add("on"),e.textContent=nn.on===1?"Bereit. Vollgas!":nn.on===2?`400 m  ${nn.t.toFixed(1).replace(".",",")} s`:nn.on===3?nn.txt:"Vor der Startlinie stehen bleiben"+(ft.rec.drag?`  Best ${ft.rec.drag.toFixed(2).replace(".",",")} s`:"")}var Q0=new Vt,wb=new He,Eb=new pn,Tb=new H(1,1,1),Ab=new H;function Rb(i){let t=!1;if(Ne.cones.forEach((e,n)=>{if(!e.v)if(!I.crash&&Math.hypot(e.x-I.x-I.fwd().x*.7,e.z-I.z-I.fwd().z*.7)<.75&&I.y<e.y+.5&&I.speed>1.5)e.v=[I.vx*1.1+(Math.random()-.5)*3,1.5+I.speed*.18,I.vz*1.1+(Math.random()-.5)*3],e.r=[0,0,0],e.w=[(Math.random()-.5)*12,3,(Math.random()-.5)*12],e.t=0,ge.thump(.25);else return;if(e.t>4)return;t=!0,e.t+=i,e.v[1]-=9.8*i,e.x+=e.v[0]*i,e.z+=e.v[2]*i,e.y+=e.v[1]*i;let s=Ne.ground(e.x,e.z,!0).h+.06;if(e.y<s){e.y=s,e.v[1]=Math.abs(e.v[1])*.35;for(let r of[0,2])e.v[r]*=1-4*i;for(let r=0;r<3;r++)e.w[r]*=1-5*i}for(let r=0;r<3;r++)e.r[r]+=e.w[r]*i;Q0.compose(Ab.set(e.x,e.y,e.z),wb.setFromEuler(Eb.set(...e.r)),Tb);for(let r of wa.cones)r.setMatrixAt(n,Q0)}),t)for(let e of wa.cones)e.instanceMatrix.needsUpdate=!0}function Io(i,t){t>(ft.rec[i]||0)&&(ft.rec[i]=t,Bn())}function qe(i){ft.done.includes(i)||(ft.done.push(i),Bo(100),ft.pts+=2500,Bn(),Bi("Geschafft: "+ad.find(t=>t[0]===i)[1]),dt("pts").textContent=ze(ft.pts))}var Uo=[];function Bi(i){Uo.push(i),Uo.length===1&&rg()}function rg(){let i=dt("toast");Uo.length&&(i.textContent=Uo[0],i.classList.add("on"),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{Uo.shift(),rg()},250)},2300))}var ko={},Mi={},bi=null,Aa=0,Cr=v0({riding:()=>Pe==="ride",garage:Fs,sound:ge,toast:Bi,clearInput(){for(let i in ko)ko[i]=0;for(let i in Mi)Mi[i]=0;document.querySelectorAll("[data-t].dn").forEach(i=>i.classList.remove("dn")),Object.assign(Je,{steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1,pose:""}),bi=null},drawOverview(){M0(dt("overview"),gd,I,Ns)}});addEventListener("keydown",i=>{if(Pe==="load"||Cr.handleKey(i)||i.altKey||i.ctrlKey||i.metaKey||["INPUT","SELECT"].includes(i.target.tagName))return;let t=i.code,e=/^(Digit|Numpad)[1-4]$/.test(t);if((Pe==="ride"&&e||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","Enter","NumpadEnter"].includes(t)&&!(i.target.tagName==="BUTTON"&&Pe!=="ride"))&&i.preventDefault(),!i.repeat){if(ko[t]=1,Pe==="garage"){if(zt.on){t==="Escape"&&dt("back").click();return}t==="ArrowLeft"&&Ca(-1),t==="ArrowRight"&&Ca(1),t==="Enter"&&i.target.tagName!=="BUTTON"&&$n();return}Pe==="ride"&&(e&&I.stunt.toggle(Number(t.at(-1)),I),t==="KeyR"&&yh(),(t==="Enter"||t==="NumpadEnter")&&ph(1),t==="ShiftRight"&&ph(-1),t==="KeyG"&&fd(!I.man),t==="KeyT"&&fg(),(t==="Escape"||t==="KeyP")&&Fs(),t==="KeyH"&&dt("help").classList.toggle("on"))}});addEventListener("keyup",i=>{ko[i.code]=0});dt("c").addEventListener("pointerdown",i=>{Pe!=="garage"||i.button!==0||(bi={x:i.clientX,y:i.clientY,l:Aa})});addEventListener("pointermove",i=>{bi&&Pe==="garage"&&(Aa=bi.l-(i.clientX-bi.x)*.006)});addEventListener("pointerup",i=>{i.button===0&&(bi&&Math.hypot(i.clientX-bi.x,i.clientY-bi.y)<6&&Ub(i),bi=null)});addEventListener("pointercancel",()=>bi=null);document.querySelectorAll("[data-t]").forEach(i=>{let t=i.dataset.t,e=n=>s=>{if(s.preventDefault(),s.stopPropagation(),Mi[t]=n,i.classList.toggle("dn",!!n),n)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0));i.addEventListener("contextmenu",n=>n.preventDefault())});document.querySelector('[data-t="trick"]')?.addEventListener("pointerdown",()=>{Pe==="ride"&&To(I)&&I.stunt.toggle(1,I)});function fd(i){I.man=ft.man=i,I.want=0,Bn(),document.body.classList.toggle("man",i),Bi(i?"Selber schalten: Enter rauf, Shift rechts runter":"Automatik")}function ph(i){if(I.spec.auto)return Bi(I.spec.name+" schaltet von selber");I.man||fd(!0),!I.crash&&(I.want=gt((I.want||0)+i,-5,5))}var br={gp:null,prev:[],sx:0,shown:!1};function tg(i,t,e){try{br.gp?.vibrationActuator?.playEffect("dual-rumble",{duration:e,strongMagnitude:gt(i,0,1),weakMagnitude:gt(t,0,1)})}catch{}}addEventListener("gamepadconnected",i=>{i.gamepad.mapping!=="standard"&&i.gamepad.buttons.length<16||Bi("Controller verbunden: RT Gas, LT Bremse, RB/LB schalten")});function ag(){let i=null;for(let r of navigator.getGamepads?.()||[])if(r&&r.connected&&r.buttons.length>=16){i=r;break}if(br.gp=i,!i)return;let t=[];for(let r=0;r<17;r++){let a=(i.buttons[r]?.value||0)>.5;t[r]=a&&!br.prev[r],br.prev[r]=a}let e=i.axes[0]||0,n=Math.abs(e)>.6&&Math.abs(br.sx)<=.6?Math.sign(e):0;br.sx=e;let s=r=>Cr.handleKey({code:r,repeat:!1,altKey:!1,ctrlKey:!1,metaKey:!1,target:document.body,preventDefault(){}});if(Pe==="garage"){if(zt.on){t[1]&&dt("back").click();return}(t[14]||t[4]||n<0)&&Ca(-1),(t[15]||t[5]||n>0)&&Ca(1),t[0]&&$n();return}if(Pe==="ride"){if(dt("ridePause").open){t[0]&&dt("continueRide").click(),(t[1]||t[9])&&Fs();return}if(dt("worldMap").open){(t[8]||t[1]||t[0])&&s("KeyM"),t[9]&&Fs();return}if(t[8])return s("KeyM");if(t[9])return Fs();t[5]&&ph(1),t[4]&&ph(-1),t[12]&&yh(),t[11]&&fd(!I.man),t[14]&&I.stunt.toggle(1,I),t[15]&&I.stunt.toggle(2,I),t[10]&&I.stunt.toggle(3,I)}}function Cb(){let i=c=>ko[c]?1:0,t=Math.max(i("KeyD"),i("ArrowRight"),Mi.r||0)-Math.max(i("KeyA"),i("ArrowLeft"),Mi.l||0),e=Math.max(i("KeyW"),Mi.gas||0),n=Math.max(i("KeyS"),Mi.br||0),s=Math.max(i("Space"),Mi.rear||0),r=Math.max(i("ArrowDown"),i("ShiftLeft"),Mi.back||0)-Math.max(i("ArrowUp"),Mi.fw||0),a=i("KeyE")?"super":i("KeyQ")?"nohand":i("KeyF")?"heel":i("KeyX")?"nacnac":Mi.trick?"super":"",o=br.gp;if(o&&Pe==="ride"){let c=u=>Math.abs(u)<.13?0:Math.sign(u)*(Math.abs(u)-.13)/.87,l=u=>o.buttons[u]?.value||0,h=c(o.axes[0]||0);Math.abs(h)>Math.abs(t)&&(t=h),r=r||c(o.axes[3]||0)||(I.air?c(o.axes[1]||0):0),e=Math.max(e,l(7)),n=Math.max(n,l(6)),s=Math.max(s,l(0)),a||(a=l(2)>.5?"super":l(1)>.5?"nohand":l(3)>.5?"heel":l(13)>.5?"nacnac":"")}Je.scrape=!!i("KeyV"),od?Object.assign(Je,od):(Je.steer=t,Je.gas=e,Je.brake=n,Je.rear=s,Je.body=gt(r,-1,1),Je.pose=a)}var od=null,Pa=520,Go=new le,Oo=new Float32Array(Pa*3),dd=new Float32Array(Pa*4),cd=new Float32Array(Pa),og=Array.from({length:Pa},()=>({t:0,v:new H})),uh=0;Go.setAttribute("position",new ne(Oo,3));Go.setAttribute("col",new ne(dd,4));Go.setAttribute("sz",new ne(cd,1));var pd=new js(Go,new En({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
}`}));pd.frustumCulled=!1;oi.add(pd);function hs(i,t,e,n,s,r,a,o,c,l,h=0){let u=og[uh],f=uh;u.g=h,uh=(uh+1)%Pa,u.t=u.l=l,u.a=o,u.s=c,u.v.set(n,s,r),Oo.set([i,t,e],f*3),dd.set([...a,o],f*4)}function Pb(i){for(let t=0;t<Pa;t++){let e=og[t];if(e.t<=0){cd[t]=0;continue}e.t-=i;let n=Math.max(0,e.t/e.l);e.v.multiplyScalar(1-(e.g?.4:1.6)*i),e.v.y-=e.g*i,Oo[t*3]+=e.v.x*i,Oo[t*3+1]+=e.v.y*i,Oo[t*3+2]+=e.v.z*i,dd[t*4+3]=e.a*n,cd[t]=e.g?e.s*(.4+.6*n):e.s*(1+(1-n)*2.6)}for(let t of["position","col","sz"])Go.attributes[t].needsUpdate=!0;pd.material.uniforms.h.value=ci.domElement.height*.9}var md=700,_h=new le,cg=new Float32Array(md*12),lg=[];for(let i=0;i<md;i++){let t=i*4;lg.push(t,t+1,t+2,t+1,t+3,t+2)}_h.setAttribute("position",new ne(cg,3));_h.setIndex(lg);var hg=new Qt(_h,new mn({color:"#111214",transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Le}));hg.frustumCulled=!1;oi.add(hg);var Qf=0,Cs=null;function Ib(i){if(!i){Cs=null;return}let t=Math.cos(I.yaw)*.055,e=-Math.sin(I.yaw)*.055,n=I.y+.022,s=[I.x-t,n,I.z-e,I.x+t,n,I.z+e];if(Cs){if(Math.hypot(Cs[0]-s[0],Cs[2]-s[2])<.22)return;Math.hypot(Cs[0]-s[0],Cs[2]-s[2])<4&&(cg.set([...Cs,...s],Qf*12),Qf=(Qf+1)%md,_h.attributes.position.needsUpdate=!0)}Cs=s}var gd;function Lb(){let i=gd=document.createElement("canvas"),t=i.width=i.height=2048,e=i.getContext("2d"),n=e.createImageData(t,t),s=zn/t;for(let a=0;a<t;a++)for(let o=0;o<t;o++){let c=o*s-Ct,l=a*s-Ct,h=Ne.terrain(c,l),u=h-Ne.terrain(c-4,l-4),f=Ne.forest(c,l)>.55&&h<150,d=h<qn||Math.hypot(c-Oe.x,l-Oe.z)<Oe.r*1.5&&h<Oe.y,m=(a*t+o)*4,x=gt(1+u*.1,.6,1.35),p=d?[92,158,188]:h>165?[240,243,246]:h>130?[176,174,168]:f?[126,160,104]:[190,208,146];for(let g=0;g<3;g++)n.data[m+g]=p[g]*(d?1:x);n.data[m+3]=255}e.putImageData(n,0,0);let r=a=>[(a.x+Ct)/s,(a.z+Ct)/s];e.fillStyle=e.strokeStyle="#3d86b3",e.lineCap=e.lineJoin="round";for(let a of Ne.rivers)e.beginPath(),a.s.forEach((o,c)=>e[c?"lineTo":"moveTo"](...r(o))),e.lineWidth=Math.max(2,a.w/s),e.stroke();for(let a of Ne.lakes)e.beginPath(),e.arc(...r(a),a.r*1.05/s,0,7),e.fill();for(let[a,o]of[[2.2,"#3b3f45"],[0,"#fff"]])for(let c of Ne.roads)e.beginPath(),c.s.forEach((l,h)=>e[h?"lineTo":"moveTo"](...r(l))),c.closed&&e.closePath(),e.lineWidth=c.w/s+1+a,e.strokeStyle=a?o:c.type==="gravel"?"#e6cf9f":c.type==="dirt"?"#b98450":o,e.lineJoin="round",e.stroke();e.fillStyle="#6a6e74",e.fillRect(($t.x-$t.w/2+Ct)/s,($t.z-$t.d/2+Ct)/s,$t.w/s,$t.d/s),e.fillStyle="#c4161d";for(let a of Ne.ramps)e.save(),e.translate(...r(a)),e.rotate(-a.yaw),e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.fill(),e.restore();e.fillStyle="#7d3b2b";for(let a of Ne.boxes)e.fillRect((a.x+Ct)/s-2.5,(a.z+Ct)/s-2.5,5,5)}function Nb(){let i=dt("map"),t=i.getContext("2d"),e=i.width,n=e/360,s=zn/700;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#b0aea8",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(I.yaw),t.scale(n,n),t.translate(-I.x,-I.z),t.drawImage(gd,-Ct,-Ct,zn,zn);for(let r of Ns)r.o.visible&&(t.fillStyle="#f0b428",t.strokeStyle="#3a2a00",t.lineWidth=1.5,t.beginPath(),t.arc(r.o.position.x,r.o.position.z,5.5,0,7),t.fill(),t.stroke());t.fillStyle="#1742c8";for(let r of Er)t.fillRect(r.box.x-3,r.box.z-3,6,6);t.restore(),t.fillStyle="#e0141c",t.strokeStyle="#fff",t.lineWidth=e/70,t.beginPath(),t.moveTo(e/2,e/2-e*.055),t.lineTo(e/2+e*.04,e/2+e*.045),t.lineTo(e/2,e/2+e*.02),t.lineTo(e/2-e*.04,e/2+e*.045),t.closePath(),t.stroke(),t.fill()}function Sr(i,t,e=1){let n=1e9,s;for(let r of Ne.roads)for(let a of r.s){let o=Math.hypot(a.x-i,a.z-t);o<n&&(n=o,s=a)}return{x:s.x-s.dz*1.8*e,z:s.z+s.dx*1.8*e,yaw:Math.atan2(-s.dx,-s.dz)}}var Ra=!1;function ug(){dt("riderSwitch").textContent=Ra?"Fahrer ausblenden":"Fahrer anzeigen",je&&Pe==="garage"&&!zt.on&&(je.r.visible=Ra)}dt("riderSwitch").onclick=()=>{Ra=!Ra,ug()};var Ea=dt("family"),Ps=dt("variant"),Rr=new Map;for(let[i,[t]]of Object.entries(ui))Rr.has(t)||Rr.set(t,[]),Rr.get(t).push(i);Rr.set("Originale",hd);for(let[i]of Rr)Ea.add(new Option(i,i));function mh(i){Ea.value=ui[i]?.[0]||"Originale",Ps.replaceChildren();for(let t of Rr.get(Ea.value)){let e=ks(ft,t);Ps.add(new Option((ui[t]?.[1]||Rs[t].name)+(e?" \xB7 "+ze(e.price)+" Cr":""),t))}Ps.value=i,Ps.disabled=Ps.length<2,dt("bikeIndex").textContent=String(Is.indexOf(i)+1).padStart(2,"0")+" / "+Is.length}Ea.onchange=()=>{xd(Rr.get(Ea.value)[0]),Ea.blur()};Ps.onchange=()=>{xd(Ps.value),Ps.blur()};function zo(i){let t=ks(ft,i),e=Si!==ft.bike||!Ta[i];if(dt("shopB").disabled=e||!!t,dt("garage").classList.toggle("locked",!!t),dt("exhaust").hidden=!t,dt("c2").textContent=ze(ft.coins),!t)return;let n=t.price-ft.coins;dt("exName").textContent=t.name,dt("exCost").textContent=ze(t.price)+" Credits",dt("exBuy").disabled=e||n>0,dt("exBuy").textContent=n>0?"Noch "+ze(n)+" Credits n\xF6tig":"Auspuff kaufen",dt("exNote").textContent=n>0?"10 Credits pro 250 m. Tricks und Ziele bringen extra Credits.":t.key==="dbr"?"Ein Kauf f\xFCr alle vier KTM-Dekore.":"Einmal kaufen und dauerhaft freischalten."}dt("exBuy").onclick=()=>{Pe!=="garage"||Si!==ft.bike||!Dd(ft,ft.bike)||(Bn(),mh(ft.bike),zo(ft.bike),ge.bank(1800))};function xd(i){mh(i),Vo(i),I.reset(vi.x,vi.z,vi.yaw)}var gh=i=>i.cc?"gelse"+Math.min(i.cc,100):hi(i.id),Si=null;function Vo(i,t){if(Si=i,mh(i),zo(i),!Ta[i]){dt("shopB").disabled=!0,dt("bt").textContent="Bike wird geladen",xh(i).then(()=>{Si===i&&Pe==="garage"&&Vo(i)}).catch(()=>{Si===i&&(dt("shopB").disabled=!1,Si=ft.bike,mh(ft.bike),zo(ft.bike),dt("bt").textContent="Laden hat nicht geklappt")});return}dt("shopB").disabled=!1,ft.bike=i,zo(i),Bn(),je&&oi.remove(je.root),je=Ta[i],je.b.userData.exhaustTip=K0(i),je.r.visible=Ra&&!zt.on,oi.add(je.root),zt.try={},zt.draft={},ai=0,I.spec=qf(i,Mr(ft,i)),I.L=1.485*I.spec.s,I.XF=I.L-.7,ge.setBike(I.spec,gh(I.spec)),Us(i),dt("bn").textContent=I.spec.name,dt("bx").textContent=I.spec.txt,_d(),zt.on&&wi(),document.querySelectorAll("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===i))}function _d(){let i=I.spec,t=n=>n.toLocaleString("de-AT",{maximumFractionDigits:1});dt("bt").textContent=i.typ;let e=[["Leistung",t(i.ps),"PS"],["Drehmoment",t(i.torque),"Nm"],["Vmax",i.vmax,"km/h"]];dt("bars").innerHTML=e.map(([n,s,r])=>"<li><span>"+n+"</span><strong>"+s+" <small>"+r+"</small></strong></li>").join(""),dt("bars").title="Maximales Drehmoment bei "+ze(i.rpmPeak)+" U/min \xB7 Vmax auf ebener Strecke"}function Ca(i){zt.on||xd(Is[(Is.indexOf(Si||ft.bike)+i+Is.length)%Is.length])}var vi={},td=0;function Fs(){Cr.stop(),I.man=!!ft.man,Pe==="ride"&&(Db={x:I.x,z:I.z},Zn.act.w&&Zn.end("w",Zn.act.w),Zn.bank()),Mh(!1),dt("c2").textContent=ze(ft.coins),Pe="garage",ug(),document.body.className="garage",vi.x===void 0&&Object.assign(vi,Sr(34,160)),I.reset(vi.x,vi.z,vi.yaw),Je.gas=Je.steer=Je.brake=Je.rear=Je.body=0,dt("goals").innerHTML=ad.map(([t,e])=>`<li class="${ft.done.includes(t)?"d":""}">${e}</li>`).join(""),dt("gs").textContent=`${ft.done.length} von ${ad.length}`;let i=ft.rec;dt("rec").innerHTML=[["Punkte",ze(ft.pts)],["Beste Combo",ze(ft.best)],["Wheelie",ze(i.wheelie||0)+" m"],["Geschliffen",ze(i.schliff||0)+" m"],["Sprung",ze(i.sprung||0)+" m"],["Drift",ze(i.drift||0)+" m"],["Glocken",`${ft.bells.length} von ${Ns.length}`],["Kartbahn",i.kart?Sa(i.kart):"offen"],["Cross",i.cross?Sa(i.cross):"offen"],["400 Meter",i.drag?i.drag.toFixed(2).replace(".",",")+" s":"offen"]].map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}var Db=null;function $n(i){if(zt.on)return;if(Si!==ft.bike){let e=Si;xh(e).then(()=>{Pe==="garage"&&Si===e&&ft.bike===e&&$n(i)}).catch(()=>{});return}if(ks(ft,ft.bike)){zo(ft.bike);return}Mh(!1),je.r.visible=!0,dt("coins").textContent=ze(ft.coins),ge.start(),ge.ready&&ge.ready.then(()=>ge.ignite());let t=i==="park"?{x:$t.x-52,z:$t.z-26.5,yaw:-Math.PI/2}:i==="kart"||i==="cross"?(()=>{let e=Ne.roads.find(n=>n.id===i).s.at(i==="kart"?-6:-11);return{x:e.x,z:e.z,yaw:Math.atan2(-e.dx,-e.dz)}})():i==="feld"?{x:-218,z:Ln.z+3,yaw:-Math.PI/2}:i==="ost"?Sr(960,-122):i==="west"?Sr(-1080,150):i==="sued"?Sr(250,1130):i==="alm"?Sr(15,-350):Sr(-14,154);I.reset(t.x,t.z,t.yaw),Pe="ride",document.body.className="ride",bi=null,Cr.start(),Aa=0,Zn.clear(),dt("combo").classList.remove("on","ok","lost"),dt("why").classList.remove("on"),dt("pts").textContent=ze(ft.pts),dt("bells").textContent=ft.bells.length,ft.seen||(ft.seen=1,Bn(),dt("help").classList.add("on"),setTimeout(()=>dt("help").classList.remove("on"),9e3))}function yh(){let i=Math.abs(I.x-$t.x)<$t.w/2&&Math.abs(I.z-$t.z)<$t.d/2?{x:$t.x-52,z:$t.z-26.5,yaw:-Math.PI/2}:Sr(I.x,I.z);Zn.lose(),I.reset(i.x,i.z,i.yaw),dt("why").classList.remove("on")}function fg(){dt("snd").textContent=ge.toggle()?"Ton aus":"Ton an"}dt("go").onclick=()=>$n();dt("go2").onclick=()=>$n("park");dt("go3").onclick=()=>$n("alm");dt("go4").onclick=()=>$n("kart");dt("go5").onclick=()=>$n("cross");dt("go6").onclick=()=>$n("feld");dt("go7").onclick=()=>$n("ost");dt("go8").onclick=()=>$n("west");dt("go9").onclick=()=>$n("sued");dt("ql").textContent="Grafik: "+xb[Ds];dt("ql").onclick=()=>{try{localStorage.setItem("gatsch-q",(Ds+1)%3)}catch{}dt("ql").textContent="Wird neu geladen",location.reload()};dt("prev").onclick=()=>Ca(-1);dt("next").onclick=()=>Ca(1);dt("menu").onclick=Fs;dt("snd").onclick=fg;dt("rst").onclick=yh;dt("hb").onclick=()=>dt("help").classList.toggle("on");document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{Vo(i.dataset.b),I.reset(vi.x,vi.z,vi.yaw)});var ai=0,zt={on:!1,tab:"teile",try:{},draft:{},area:"main"};function Bo(i){if(i<=0)return;ft.coins+=i,Bn(),dt("coins").textContent=ze(ft.coins);let t=dt("cplus");t.textContent="+"+i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function Us(i){let t=Ta[i];if(!t)return;let e=Mr(ft,i,i===ft.bike?zt.try:null);N0(t,e),L0(t,i,Co(ft,i,i===ft.bike?zt.draft:null),Ds>1),i===ft.bike&&I&&(I.spec=qf(i,e),ge.setTone(A0(i,e)),ge.spec=I.spec,ge.id!==gh(I.spec)&&ge.setBike(I.spec,gh(I.spec)),dt("bn").textContent=I.spec.name)}function Mh(i){i&&(Si!==ft.bike||ks(ft,ft.bike))||(zt.on=i,zt.try={},zt.draft={},ai=0,Aa=0,I&&(I.thr=0),document.body.classList.toggle("shop",i),je&&(je.r.visible=Ra&&!i,Us(ft.bike),_d(),i&&(wi(),dt("garage").scrollTop=0)))}function yd(i){let t=Ta[i];for(let e in Tr)if(e.startsWith(i)&&Tr[e].userData.src){let n=Tr[e];delete Tr[e];let s=sg(i)(n.userData.src);t.root.traverse(r=>{r.material===n&&(r.material=s)})}}function wi(){let i=ft.bike,t=Mr(ft,i),e=Mr(ft,i,zt.try),n=(r,a)=>r?`${r>0?"+":""}${String(Math.round(r*10)/10).replace(".",",")} ${a}`:"";document.body.classList.toggle("farben",zt.tab==="farben"),dt("c2").textContent=ze(ft.coins),dt("tabT").setAttribute("aria-pressed",zt.tab==="teile"),dt("tabF").setAttribute("aria-pressed",zt.tab==="farben"),je.r.visible=zt.tab==="farben"&&zt.area==="suit";let s="";if(zt.tab==="teile")for(let[r,a,o]of Vf(i)){s+=`<h3>${a}</h3><div class="opts">`;for(let c in o){let[l,,h]=o[c],u=eh(ft,i,r,c),f=Wf(i,r,c),d=Xf(i,{...e,[r]:c})-Xf(i,{...e,[r]:"S"});s+=`<button data-s="${r}" data-o="${c}" aria-pressed="${e[r]===c}"><b>${l}</b><span>${[h,n(d,"PS")].filter(Boolean).join(". ")||"Wie ab Werk"}</span><em>${t[r]===c?"Montiert":u?"Geh\xF6rt dir":ze(f)+" Credits"}</em></button>`}s+="</div>"}else{let r=Co(ft,i,zt.draft),a=Yf.filter(l=>si[i][l[0]]);si[i][zt.area]||(zt.area="main");let o=r[zt.area],c=(l,h)=>l.toLowerCase()===h.toLowerCase();s+=`<div class="sw">${a.map(([l,h])=>`<button data-a="${l}" aria-pressed="${l===zt.area}"><i style="background:${r[l]}"></i>${h}</button>`).join("")}</div><h3>Farbe f\xFCr: ${Yf.find(l=>l[0]===zt.area)[1]}</h3><div class="cols">${[["Original",si[i][zt.area]],...C0].map(([l,h],u)=>`<button data-h="${h}" data-i="${u}" aria-label="${l}" title="${l}" style="background:${h};color:${parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11>140?"#14161b":"#fff"}" aria-pressed="${c(h,o)&&(!u||!c(h,si[i][zt.area]))}">${u?"":l}</button>`).join("")}</div><h3>Lack</h3><div class="sw fin">${Object.entries(I0).map(([l,h])=>`<button data-f="${l}" aria-pressed="${r.fin===l}">${h}</button>`).join("")}</div><button id="orig">Alles wieder original</button>`}dt("shopIn").innerHTML=s,Fb()}function dg(){let i=ft.bike;return zt.tab==="farben"?pg().length*P0:Object.entries(zt.try).reduce((t,[e,n])=>t+(eh(ft,i,e,n)?0:Wf(i,e,n)),0)}var pg=()=>{let i=Co(ft,ft.bike);return Object.keys(zt.draft).filter(t=>zt.draft[t].toLowerCase()!==i[t].toLowerCase())};function Fb(){let i=dg(),t=dt("buy"),e=zt.tab==="farben"?pg().length:Object.entries(zt.try).some(([s,r])=>Mr(ft,ft.bike)[s]!==r),n=i-ft.coins;t.disabled=!e||n>0,t.textContent=e?n>0?`Dir fehlen ${ze(n)} Credits`:i?`Kaufen um ${ze(i)} Credits`:zt.tab==="farben"?"Lackieren":"Montieren":zt.tab==="farben"?"Such dir eine Farbe aus":"Such dir ein Teil aus",_d()}function ld(i){zt.draft[zt.area]=i.toLowerCase(),Us(ft.bike),zt.area==="suit"&&(clearTimeout(ld.t),ld.t=setTimeout(()=>{let t=ft.paint[ft.bike];ft.paint[ft.bike]={...t,suit:i},yd(ft.bike),t?ft.paint[ft.bike]=t:delete ft.paint[ft.bike]},60)),wi()}dt("shopIn").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.s){Mr(ft,ft.bike)[e.s]===e.o?delete zt.try[e.s]:zt.try[e.s]=e.o;let n=dt("garage").scrollTop;Us(ft.bike),wi(),dt("garage").scrollTop=n,(e.s==="pops"||e.s==="hard"||e.s==="esd"||e.s==="hdr"||e.s==="map"||e.s==="luft")&&Md(),document.querySelector(`[data-s="${e.s}"][data-o="${e.o}"]`)?.focus({preventScroll:!0})}if(e.a){zt.area=e.a;let n=dt("garage").scrollTop;wi(),dt("garage").scrollTop=n}if(e.h){let n=dt("garage").scrollTop;ld(e.h),dt("garage").scrollTop=n,document.querySelector(`[data-i="${e.i}"]`)?.focus({preventScroll:!0})}if(e.f&&(zt.draft.fin=e.f,Us(ft.bike),wi()),t.id==="orig"){let n=si[ft.bike];zt.draft={},delete ft.paint[ft.bike],Bn(),yd(ft.bike),Us(ft.bike),wi(),Ho("Originalfarben, kostet nix")}});function Ub(i){if(!zt.on||zt.tab!=="farben"||!je)return;let t=new lo;we.updateMatrixWorld(),t.setFromCamera(new Jt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),we);for(let e of t.intersectObject(je.m,!0)){let n=e.object,s=!0;for(;n;n=n.parent)n.visible||(s=!1);if(!s)continue;let r=je.trim?.find(a=>a.m===e.object.material)?.area||D0(e.object.material.name);r&&si[ft.bike][r]&&(zt.area=r,wi());return}}function Md(){ge.start();let i=()=>{ge.alive||(ge.alive=1),I.thr=0,ai=3.4};(ge.ready||Promise.resolve()).then(()=>ge.bikeReady).then(i)}function Ho(i){dt("note").textContent=i,clearTimeout(Ho.t),Ho.t=setTimeout(()=>dt("note").textContent="",2600)}dt("buy").onclick=()=>{let i=ft.bike,t=dg();if(t>ft.coins||!zt.on||ks(ft,i))return;if(ft.coins-=t,zt.tab==="farben")ft.paint[i]={...ft.paint[i],...zt.draft},zt.draft={},Ho("Frisch lackiert");else{ft.own[i]||=[];for(let[n,s]of Object.entries(zt.try))eh(ft,i,n,s)||ft.own[i].push(n+s);ft.fit[i]={...ft.fit[i],...zt.try},zt.try={},Ho(t?"Gekauft und montiert":"Montiert"),Md()}Bn(),t&&ge.bank(3e3),Us(i);let e=dt("garage").scrollTop;wi(),dt("garage").scrollTop=e};dt("shopB").onclick=()=>Mh(!0);dt("back").onclick=()=>{zt.draft.suit&&(zt.draft={},yd(ft.bike)),Mh(!1)};dt("tabT").onclick=()=>{zt.tab="teile",wi()};dt("tabF").onclick=()=>{zt.tab="farben",wi()};dt("hear").onclick=Md;function Ob(i){let t=I.spec.hard||I.spec.pops,e=Pe==="ride"&&!I.crash||ai>0,n=_b.step(i,I,e&&t);if(t){Fo.reset();for(let{k:o,v:c}of n)I.spec.two?ge.crack(c):ge.bang(o,c),wr.fire(I.spec.two?Math.min(o,1):o,c),Kn&&(Kn.bang=Math.min(1,Kn.bang+.13));if(e)for(let o of Ls.step(i,1,I.rpm,!1))eg(o,1,!1);else Ls.reset();wr.step(i,je.b,we);return}let s=Pe==="ride"&&!I.crash||ai>0,r=ge.tn?.pop??1,a=(I.spec.pb||I.spec.cc>50)&&s;if(a){for(let o of Fo.step(i,I.thr,I.rpm,I.rpm>.985&&I.thr>.5))if(!(Math.random()>r*1.1)){if(o.v*=.45+.55*Math.min(1.15,r),o.cut){ge.miss=o.cut;continue}ge.crack(o.v*(I.spec.cc?.55:1),o.when),Kn&&(Kn.bang=Math.min(1,Kn.bang+o.v*.2))}}else Fo.reset();if(!s){Ls.reset(),wr.step(i,je.b,we);return}for(let o of Ls.step(i,I.thr,I.rpm,I.rpm>.985&&I.thr>.5))eg(o,r,a);wr.step(i,je.b,we)}function eg(i,t,e){t=Math.max(t,.85);{if(Math.random()>t*1.1)return;i.v*=.45+.55*Math.min(1.15,t),e||(I.spec.two?ge.crack(i.v*(I.spec.cc?.55:1)):ge.bang(i.k,i.v)),wr.fire(I.spec.two?Math.min(i.k,1):i.k,i.v),Kn&&(Kn.bang=Math.min(1,Kn.bang+i.k*.16));let{P:n,D:s}=wr.tip(je.b);for(let r=0;r<i.k*4;r++){let a=3+Math.random()*6;hs(n.x,n.y,n.z,I.vx+s.x*a+(Math.random()-.5)*2.4,s.y*a+(Math.random()-.5)*2,I.vz+s.z*a+(Math.random()-.5)*2.4,[1,.5+Math.random()*.4,.12],1,.018+Math.random()*.02,.12+Math.random()*.22,6)}i.k===2&&hs(n.x+s.x*.4,n.y+.1,n.z+s.z*.4,I.vx*.6+s.x*2,.5,I.vz*.6+s.z*2,[.16,.15,.15],.22,.16,.55)}}function zb(){for(let[i,t]of I.ev){if(i==="thump"&&ge.thump(t),(i==="shift"||i==="down"&&I.man)&&ge.shift(),i==="ueberdreht"&&(Fo.was=Ls.was=1,Fo.over=0,Ls.over=Ls.cool=0),(i==="shift"||i==="down")&&Ls.shift(i==="shift",I.thr,I.rpm),i==="land"){if(t.vn>2.5){tg(t.vn/14,t.vn/9,140+t.vn*12),ge.thump(t.vn/10);for(let e=0;e<12;e++)hs(I.x,I.y+.1,I.z,(Math.random()-.5)*6+I.vx*.3,Math.random()*1.6,(Math.random()-.5)*6+I.vz*.3,I.surf==="asphalt"?[.5,.5,.5]:[.45,.36,.22],.35,.3,.7)}Zn.land(t)}if(i==="band"){je.b.updateWorldMatrix(!0,!1);let e=wr.tip(je.b).P;for(let n=0;n<9*t;n++)hs(e.x,e.y,e.z,I.vx*.7+(Math.random()-.5)*1.6,.4+Math.random()*.8,I.vz*.7+(Math.random()-.5)*1.6,[.74,.77,.82],.16,.16,.8)}if(i==="scrape"&&ge.thump(.35),i==="crash"){tg(1,.8,420),ge.crash(),Zn.lose(),dt("why").textContent=t,dt("why").classList.add("on");for(let e=0;e<22;e++)hs(I.x,I.y+.4,I.z,(Math.random()-.5)*8+I.vx*.4,Math.random()*4,(Math.random()-.5)*8+I.vz*.4,[.42,.38,.3],.5,.4,1.1)}}I.ev.length=0}var ed=0;function Bb(i){let t=I.fwd();if(Pe==="garage"){td+=i;let l=innerWidth<820,h=zt.on?I.yaw+(zt.tab==="teile"?1.18:1.5)+Aa+Math.sin(td*.25)*(zt.tab==="teile"?.16:.5):I.yaw+(I.spec.angelEye?2.26:1.98)+Aa+Math.sin(td*.22)*.4,u=(l?innerWidth<innerHeight*.7?6.6:4.6:3.7)*(zt.on&&zt.tab==="teile"?.82:1),f=I.x+t.x*.75,d=I.z+t.z*.75,m=I.y+(l?innerWidth<innerHeight*.7?-.15:.25:.72);we.position.set(f+Math.sin(h)*u,I.y+1,d+Math.cos(h)*u),we.position.y=Math.max(we.position.y,Ne.ground(we.position.x,we.position.z).h+.5),we.fov=42,we.updateProjectionMatrix(),we.lookAt(f,m,d),l?we.clearViewOffset():we.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);return}I.crash||(ed=I.yaw);let e=-Math.sin(ed),n=-Math.cos(ed),s=I.crash&&I.bail?I.bail.p:I,r=s.x-e*4.1,a=s.z-n*4.1,o=Math.max(s.y+2.35,Ne.ground(r,a).h+.55);I.tun=!!Ne.tunnelAt(I.x,I.z);let c=I.tun&&Ne.tunnelAt(r,a);if(c){let{q:l,w:h}=c,u=(r-l.x)*-l.dz+(a-l.z)*l.dx,f=gt(u,.7-h,h-.7);r-=l.dz*(f-u),a+=l.dx*(f-u),o=Math.min(o,l.h+4.6-Math.abs(f)*.35)}we.view?.enabled&&we.clearViewOffset(),we.fov!==60&&(we.fov=60,we.updateProjectionMatrix()),we.position.set(r,o,a),we.lookAt(s.x+e*2.4,s.y+1.28,s.z+n*2.4)}var nd={d:0},id=0,mg=1.6;dt("bal").style.setProperty("--tip",Gf/mg*100+"%");function kb(i){let t=gt((I.P-I.Ps)/mg,0,1),e=t>.07&&I.wh&&!I.air&&!I.crash,n=dt("bal");n.classList.toggle("on",e),e&&(dt("ba").style.left=t*100+"%",n.classList.toggle("hot",I.press>.55),n.classList.toggle("scraping",I.scr>0)),dt("rpm").style.transform=`scaleX(${gt(I.rpm,0,1)})`,dt("rpm").classList.toggle("red",I.rpm>.93),dt("rpm").classList.toggle("pb",!!I.inBand&&I.rpm<=.93),dt("pbz").style.left=I.spec.pb?I.spec.pb[1]*100+4+"%":"100%",id-=i,!(id>0)&&(id=.06,dt("kmh").textContent=Math.round(I.speed*3.6),dt("gear").textContent=I.speed<.4&&!Je.gas&&!I.man?"N":I.gear+1,Nb())}var sd=0,rd=0,fh=0,dh=0,Lo=1/120;function gg(i){if(ag(),!Cr.paused){if(Cb(),Pe==="ride"){Je.pose&&I.air&&(!I.poseK||I.pose<.05)&&(I.poseK=Je.pose);let t=I.air&&Je.pose&&Je.pose===I.poseK;for(I.pose=gt(I.pose+(t?i*5:-i*5.5),0,1),t&&I.pose>.6&&(Zn.pose[I.poseK]=(Zn.pose[I.poseK]||0)+i),!I.air&&I.pose<=0&&(I.poseK=""),sd+=i;sd>=Lo;)j0(Lo),I.step(Lo,Je),!I.crash&&!I.air&&Bo(Fd(ft,I.speed*Lo)),sd-=Lo;zb(),Zn.step(i),bb(i),Sb(i),I.tun?(nd.d+=I.speed*i,nd.d>330&&qe("tun")):nd.d=0,Math.hypot(I.x-840,I.z-75)<40&&qe("ok"),Rb(i),I.crash>2.6&&yh();let e=I.speed;e*3.6>=140&&qe("v"),Math.hypot(I.x-15,I.z+350)<45&&qe("alm");for(let s of Ns)s.o.visible&&Math.hypot(s.o.position.x-I.x,s.o.position.y-I.y-.9,s.o.position.z-I.z)<2.7&&(s.o.visible=!1,ft.bells.push(s.i),ft.pts+=500,Bn(),ge.bell(),Bi(`Kuhglocke ${ft.bells.length} von ${Ns.length}`),dt("bells").textContent=ft.bells.length,dt("pts").textContent=ze(ft.pts),ft.bells.length>=Ns.length&&qe("bell"));if(I.scr>.05&&e>2){let s=I.fwd(),r=I.surf==="asphalt"||I.surf==="gravel";for(let a=0;a<(r?10:1);a++){let o=Math.random(),c=2.5+e*.35;r?hs(I.tx+(Math.random()-.5)*.14,I.ty+.03,I.tz+(Math.random()-.5)*.14,I.vx*.45-s.x*c*o+(Math.random()-.5)*3,.6+Math.random()*2.6,I.vz*.45-s.z*c*o+(Math.random()-.5)*3,o<.3?[1,.95,.7]:[1,.55+o*.25,.12],1,.028+Math.random()*.035,.25+Math.random()*.5,9):hs(I.tx,I.ty+.05,I.tz,I.vx*.2,1,I.vz*.2,[.36,.3,.2],.3,.25,.7)}}let n=!I.air&&!I.crash&&(Math.abs(I.beta)>.14&&e>5||Je.rear&&e>4||I.ov>.12);if(Ib(n&&I.surf==="asphalt"),dh-=i,dh<0&&!I.air&&!I.crash){if(n&&I.surf==="asphalt"&&(I.slideV>3||I.ov>.25))hs(I.x,I.y+.1,I.z,I.vx*.2,.5,I.vz*.2,[.72,.73,.75],.2,.28,1),dh=.035;else if(I.surf!=="asphalt"&&e>5){let s=I.fwd();hs(I.x,I.y+.1,I.z,-s.x*2+(Math.random()-.5)*2+I.vx*.25,.7+Math.random(),-s.z*2+(Math.random()-.5)*2+I.vz*.25,I.surf==="gravel"?[.62,.55,.42]:[.36,.34,.2],I.surf==="gravel"?.3:.2,.3,.9),dh=.04}}kb(i)}else{if(ai>0){ai-=i;let t=3.4-ai,e=t<.5?1:t<.8?0:t<1.7?1:0;I.thr+=gt(e-I.thr,-i*9,i*7),I.rpm+=((e?1.03:I.spec.idle)-I.rpm)*Math.min(1,i*(e?5:1.9)),ai<=0&&(ai=0,I.thr=0)}else I.rpm=I.spec.idle+.015*Math.sin(performance.now()/300);Ko(I,i,ai>0&&I.spec.hard),j0(Math.min(i,.05))}for(let t of Ns)t.o.rotation.y+=i*1.6,t.o.position.y=t.y+Math.sin(performance.now()/500+t.i)*.12;je.update(i,I,Je,Pe==="garage"||I.speed<.6&&!I.air),Bb(i),Ob(i),Pb(i),ng(I.x,I.y,I.z),wa.lod(we.position.x,we.position.z),wa.grass(I.x+I.vx*.5,I.z+I.vz*.5),wa.tick(i),Kn&&Kn.update(i,I,Pe==="ride",X0[gh(I.spec)]*(ge.tn?.vol??1)*(.12+.88*I.thr*I.rpm)*(I.rpm*.6+.4),we,ge),ge.update(I,Pe==="ride"||ai>0,i,{helmet:!1,cam:we.position,yaw:Math.atan2(-(I.x-we.position.x),-(I.z-we.position.z)),cars:Er,cows:Ne.cows,boxes:Ne.boxes})}}function xg(i){if(requestAnimationFrame(xg),Cr.paused&&ag(),window.__hold||Cr.paused){rd=i;return}let t=(i-rd)/1e3;rd=i;let e=gt(t,.001,.05);t<.2&&(fh=fh*.97+t*.03,fh>.027&&No>.75&&Pe==="ride"&&(No=Math.max(.75,No-.15),ci.setPixelRatio(No),ud(),fh=.016)),gg(e),ci.render(oi,we)}window.__sm={get B(){return I},get world(){return Ne},get leute(){return Kn},getBike:xh,scene:oi,cam:we,renderer:ci,save:ft,T:Zn,ready:ig,ride:$n,garage:Fs,select:Vo,tick:gg,set in(i){od=i},get mode(){return Pe},sound:ge};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
