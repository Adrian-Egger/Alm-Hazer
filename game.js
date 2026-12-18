(()=>{var hi={rr555:["Beta RR 125 2T","555 \xB7 Carbon","Beta-RR-555-Carbon","hornisse","Rotes Hexagon Angel Eye, Carbonbirne, kurzer D\xE4mpfer und geteilte Felgen."],rr50:["Beta RR 50","Track \xB7 Original","Beta-RR-50-Track-Original","hornisse","Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf."],radical:["Beta RR 50","Radical Upper Chrome","Beta-RR-50-Track-Radical-Upper-Chrome","hornisse","Verchromter Upper und Carbon-Endtopf. Dreht oben raus l\xE4nger."],voca:["Beta RR 50","VOCA Lower Titan","Beta-RR-50-Track-Voca-Lower","hornisse","Tiefer Titankr\xFCmmer mit blauen Schwei\xDFn\xE4hten und rotem VOCA-Endtopf."],rr125:["Beta RR 125 4T","Wei\xDF \xB7 Serie","Beta-RR-125-Weiss-Serie","gams","Viertakter in Wei\xDF und Rot mit Gussfelgen und Serienanlage."],rr125fmf:["Beta RR 125 4T","Wei\xDF \xB7 Titan + FMF","Beta-RR-125-Weiss-Titan-FMF","gams","Polierter Titankr\xFCmmer und blauer FMF-Endtopf."],puch:["Puch Turbo","Serie","Puch-Turbo-Serie","gelse","Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch."],puchti:["Puch Turbo","Titan Sport","Puch-Turbo-Zweitakt","gelse","Zweitakter mit geschwei\xDFter Titanbirne und mehr Durchzug."],yz429:["Yamaha YZ450F","429 \xB7 Serie","YZ450F-429-Serie","lawine","Blaue 429 mit goldener Gabel und Serienauspuff."],yzfmf:["Yamaha YZ450F","429 \xB7 Titan + FMF","YZ450F-429-Titan-FMF","lawine","Startnummer 429, Titananlage und FMF Factory 4.1."],ruby:["KTM 500 EXC","Ruby \xB7 DBR Titan","EXC-500-Supermoto-v04","foehn","Rotes Chromdekor, geschwei\xDFter DBR-Titankr\xFCmmer und FMF."],midnight:["KTM 500 EXC","Midnight","EXC-500-Supermoto-Midnight","foehn","Dunkles Dekor und blaue Sitzbank auf der 500er."],factory:["KTM 500 EXC","Factory","EXC-500-Supermoto-Factory","foehn","Schwarz und Orange im Factory-Dekor."],classic:["KTM 500 EXC","Classic","EXC-500-Supermoto-Classic","foehn","Klassische orange Verkleidung mit hellem Tank."]},li=i=>hi[i]?.[3]||i,wh=i=>li(i)==="gelse"?"gelse50":li(i);function Id(i){for(let[t,[e,n,s,r,a]]of Object.entries(hi)){let o=r==="gelse",c=s.startsWith("Beta"),l=r==="hornisse"&&t!=="rr555",h=o?1.136:c?1.425:1.489,u=i[t]={...i[r],base:r,name:e,variant:n,txt:a,s:h/1.485,r:o?.258:c?.307:.312,rf:o?.258:c?.304:.3,grip:o?[.275,1.027,-.288]:[.338,1.158,c?-.264:-.296],ft:o?[.177,.26,.064]:[.166,.424,.141],sit:o?[-.166,.084,.13]:c?[-.042,.022,-.025]:r==="lawine"?[-.028,.01,-.025]:[.008,.015,-.02],tail:o?[[-.43,.23],[-.377,.49]]:c&&t!=="rr555"?[[-.395,.41],[-.298,.65]]:[[-.3,.65]]};l&&Object.assign(u,{pop:9.4,typ:"Zweitakt \xB7 50 cm\xB3",slip:.42}),t==="rr50"&&(delete u.pb,u.slip=.36),t==="rr555"&&Object.assign(u,{typ:"Zweitakt \xB7 125 cm\xB3",angelEye:!0})}}function Ld(i){let t=li(i),e=t==="gelse",n=t==="lawine",s=t==="foehn",r=["classic","factory"].includes(i),a=i==="midnight",o=r?"#ff6000":n?"#214de6":a?"#f2f2f2":"#ee1222";return{main:e?"#ebe4d4":t==="gams"?"#fcfcff":a?"#161f35":r?"#ff6000":n?"#234dd2":"#111216",acc:o,seat:e?"#131418":a?"#203779":t==="gams"||t==="hornisse"?"#eb1023":"#19191e",rim:e?"#c3c6c7":"#14161b",suit:e?"#263049":a?"#203777":o}}function Nd(i,t,e,n){if(!i.trim){let s=i.trim=[];i.m.traverse(r=>{if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,""),o=(r.parent?.name||"")+" "+r.name,c;if(/Sella|Sattel|Kunstleder/.test(a)?c="seat":a.includes("Felge")||a==="Leichtmetall"?c="rim":/Elfenbein|Midnight|Racing Orange/.test(a)?c="main":/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(a)?c="acc":a.includes("Yamaha \u2022 Racing Blue")?c=/13/.test(o)?"acc":"main":/11|13|15|16/.test(o)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(a)&&(c="main"),!c)return;let l=r.material=r.material.clone();s.push({m:l,area:c,color:l.color.clone(),rough:l.roughness,metal:l.metalness,coat:l.clearcoat})})}for(let{m:s,area:r,color:a,rough:o,metal:c,coat:l}of i.trim){e[r]===t[r]?s.color.copy(a):s.color.set(e[r]);let h=e.fin==="matt",u=e.fin==="metallic";s.roughness=h?.88:u?.28:o,s.metalness=h?0:u?.72:c,l!==void 0&&(s.clearcoat=n&&!h?u?1:l:0)}}var Ko={key:"dbr",name:"DBR Titan + FMF",price:1350},Sg={puchti:{key:"puchti",name:"Titan Sport",price:350},radical:{key:"radical",name:"Radical Upper Chrome",price:450},voca:{key:"voca",name:"VOCA Lower Titan",price:650},rr125fmf:{key:"rr125fmf",name:"Titan + FMF",price:850},yzfmf:{key:"yzfmf",name:"Titan + FMF",price:1150},ruby:Ko,midnight:Ko,factory:Ko,classic:Ko};function ks(i,t){let e=Sg[t];return e&&!i.exhausts?.[e.key]?e:null}function Dd(i,t){let e=ks(i,t);return!e||!Number.isFinite(i.coins)||i.coins<e.price?!1:(i.exhausts||={},i.coins-=e.price,i.exhausts[e.key]=!0,!0)}function Fd(i,t){i.distanceCredit=(i.distanceCredit||0)+t;let e=Math.floor(i.distanceCredit/250);return i.distanceCredit-=e*250,10*e}function Ei(i,t,e,n,s){return{kg:i,area:t,gears:e,eta:n,points:s}}var wg={puch:Ei(56,.59,[25,45],.88,[[1e3,1.5],[2400,2.95],[3500,3.55],[4600,3.21],[5200,2.55]]),puchti:Ei(55,.59,[31,56],.88,[[1100,1.4],[2700,2.8],[4450,3.9],[5700,3.65],[6500,2.8]]),rr50:Ei(93,.545,[17,24,31,37,42,45],.9,[[1250,.75],[3e3,1.42],[4600,1.96],[6e3,1.78],[6700,1.56]]),radical:Ei(92,.59,[27,39,50,62,72,83],.91,[[1450,1.1],[4300,2.7],[6700,3.65],[8200,5.25],[9500,5.05],[10900,3.8]]),voca:Ei(92,.59,[29,42,54,67,78,90],.91,[[1450,1],[4400,2.4],[7200,3.35],[9e3,5.55],[10500,5.15],[11800,3.6]]),rr125:Ei(112,.55,[37,54,71,87,101,115],.91,[[1500,5.4],[4e3,8.5],[6200,10.6],[8e3,12],[9600,11],[11e3,8.6]]),rr555:Ei(105,.59,[51,71,90,110,128,148],1,[[1550,3.9],[4200,6.6],[6600,9.1],[8050,15.7],[9900,20.6],[11e3,20.33],[12100,13.8]]),yz429:Ei(111,.61,[65,88,111,135,162],1,[[1800,21],[3400,33],[5100,40.5],[7200,45.83],[8650,44.5],[9600,41.02],[10800,32]]),exc:Ei(118,.59,[59,84,107,131,155,183],1,[[1550,28.7],[3200,45.2],[5e3,51.5],[7e3,54.3],[8200,49.2],[9450,37.5]]),krampus:Ei(111,.6,[54,78,98,118,138,159],1,[[1300,11],[3100,18],[4900,22],[6500,35],[7400,39.3],[8250,35.5],[9300,22]])},Eg={gelse:["puch",1.045],gams:["rr125",.97],hornisse:["rr555",.96],lawine:["yz429",.98],foehn:["exc",1],ruby:["exc",1.055],midnight:["exc",1.055],factory:["exc",1.055],classic:["exc",1.055],yzfmf:["yz429",1.035],rr125fmf:["rr125",1.035]},Ud=Math.PI/30,Od=.015*9.81;function Tg(i,t){let e=i.curve;for(let n=1;n<e.length;n++){let[s,r]=e[n],[a,o]=e[n-1];if(t<=s)return o+(r-o)*Math.max(0,(t-a)/(s-a))}return e.at(-1)[1]}function Eh(i,t,e){return Tg(i,e)*i.pull[t]}function Ag(i){let t=i.g.length-1,e=i.g[t],n=s=>Od+i.c*s*s+(i.knob?.25:0);for(let s=1e3;s>0;s--){let r=e*s/1e3;if(Eh(i,t,i.limit*s/1e3)>=n(r))return Math.round(r*3.6)}return 0}function Zo(i,t,e,n=!1){let[s,r]=Eg[i]||[i,1],a=wg[s],o=a.kg+80,c=t.ritz==="K"?.91:t.ritz==="L"?1.08:1,h=s==="puch"||s==="puchti"?{S:1,A:1.26,B:1.47}[t.kit]||1:t.kit==="A"?1.035:1,u=a.points.map(([M,S],R)=>[Math.round(M*h),S*r*e/h*(t.hdr==="B"&&R<a.points.length-2?1.035:1)]),f=u.at(-1)[0],d=a.gears.map(M=>M*c*h/3.6),p=.5*1.225*a.area/o,x=d.map(M=>Ud*f*a.eta/(o*M)),[g,m]=u.reduce((M,S)=>S[1]>M[1]?S:M),y=Math.max(...u.map(([M,S])=>M*S*Ud)),E={curve:u,limit:f,mass:o,c:p,g:d,pull:x,torque:m,rpmPeak:g,rolling:Od,knob:n,idle:u[0][0]/f,p:y*a.eta/o,ps:Math.round(y/73.549875)/10,a:Math.min(11.5,x[0]*m),red:f.toLocaleString("de-AT")};return E.vmax=Ag(E),E}function $o(i,t,e,n=!1){if(!(e&&!i.crash&&(n||i.rpm>=.984)&&i.thr>.56&&i.shift<=0)){i.cutTimer=0,i.cut=!1;return}i.cutTimer<=0&&(i.cutTimer=.112,i.cutCount++),i.cut=i.cutTimer>.064,i.cutTimer-=t}var Rp=0,fu=1,Cp=2;var ar=1,Pp=2,ia=3,$n=0,xn=1,Ne=2,or=0,sa=1,co=2,du=3,pu=4,Zc=5;var cr=100,Ip=101,Lp=102,Np=103,Dp=104,Fp=200,$c=201,Up=202,Op=203,mu=204,lo=205,zp=206,Bp=207,kp=208,Hp=209,Gp=210,Vp=211,Wp=212,Xp=213,qp=214,wc=0,Ec=1,Tc=2,Vr=3,Ac=4,Rc=5,Cc=6,Pc=7,gu=0,Yp=1,Kp=2,Li=0,xu=1,_u=2,yu=3,ho=4,vu=5,Mu=6,bu=7,Qh="attached",Zp="detached",Su=300,lr=301,ra=302,Jc=303,jc=304,mi=1e3,In=1001,Wr=1002,$e=1003,Qc=1004;var hr=1005;var Je=1006,aa=1007;var Fn=1008;var Un=1009,wu=1010,Eu=1011,oa=1012,tl=1013,gi=1014,Vn=1015,xi=1016,el=1017,nl=1018,ur=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,Jn=1023,Ki=1026,ss=1027,il=1028,sl=1029,Es=1030,rl=1031;var al=1033,uo=33776,fo=33777,po=33778,mo=33779,ol=35840,cl=35841,ll=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,go=37490,gl=37491,xl=37808,_l=37809,yl=37810,vl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Nl=36495,Dl=36283,Fl=36284,xo=36285,Ul=36286;var qs=2300,Ys=2301,bc=2302,tu=2303,eu=2400,nu=2401,iu=2402,$p=2500;var Pu=0,_o=1,ca=2,Jp=3200;var Ol=0,jp=1,rs="",Ye="srgb",Cn="srgb-linear",Ha="linear",Re="srgb";var Sc=7680;var Qp=519,tm=512,em=513,nm=514,Iu=515,im=516,sm=517,Lu=518,Nu=519,Du=35044;var Fu="300 es",Zn=2e3,Xr=2001;function Rg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=qr("canvas");return i.style.display="block",i}var zd={},Yr=null;function Ga(...i){let t="THREE."+i.shift();Yr?Yr("log",t,...i):console.log(t,...i)}function am(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=am(i);let t="THREE."+i.shift();if(Yr)Yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=am(i);let t="THREE."+i.shift();if(Yr)Yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xs(...i){let t=i.join(" ");t in zd||(zd[t]=!0,qt(...i))}function om(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cm={[wc]:wc,[Tc]:Cc,[Ac]:Ac,[Vr]:Rc,[Ec]:Ec,[Cc]:Tc,[Pc]:Pc,[Rc]:Vr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Ba=Math.PI/180,Ks=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Uu(i,t){return(i%t+t)%t}function Pg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ig(i,t,e){return i!==t?(e-i)/(t-i):0}function ka(i,t,e){return(1-e)*i+e*t}function Lg(i,t,e,n){return ka(i,t,1-Math.exp(-e*n))}function Ng(i,t=1){return t-Math.abs(Uu(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Og(i,t){return i+Math.random()*(t-i)}function zg(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(Bd=i);let t=Bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kg(i){return i*Ba}function Hg(i){return i*Ks}function Gg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*h,o*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zu(i,t){if(t.constructor===Float32Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bu(i,t){if(t.constructor===Float32Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bl={DEG2RAD:Ba,RAD2DEG:Ks,generateUUID:Ni,clamp:he,euclideanModulo:Uu,mapLinear:Pg,inverseLerp:Ig,lerp:ka,damp:Lg,pingpong:Ng,smoothstep:Dg,smootherstep:Fg,randInt:Ug,randFloat:Og,randFloatSpread:zg,seededRandom:Bg,degToRad:kg,radToDeg:Hg,isPowerOfTwo:Gg,ceilPowerOfTwo:Vg,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:Wg,normalize:Bu,denormalize:zu},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new O,kd=new Ge,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],E=s[4],M=s[7],S=s[2],R=s[5],_=s[8];return r[0]=a*x+o*y+c*S,r[3]=a*g+o*E+c*R,r[6]=a*m+o*M+c*_,r[1]=l*x+h*y+u*S,r[4]=l*g+h*E+u*R,r[7]=l*m+h*M+u*_,r[2]=f*x+d*y+p*S,r[5]=f*g+d*E+p*R,r[8]=f*m+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new ne,Hd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xg(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:t,whitePoint:n,transfer:Ha,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var pe=Xg();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=qr("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qg=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Yg=0,Ch=new O,an=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Je,a=Fn,o=Jn,c=Un,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ni(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Su;an.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(d+1)/2,S=(m+1)/2,R=(h+f)/4,_=(u+x)/4,b=(p+g)/4;return E>M&&E>S?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=_/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Va=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),a=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kg,t,Zg)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),us.crossVectors(n,zn),us.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),us.crossVectors(n,zn)),us.normalize(),Jo.crossVectors(zn,us),s[0]=us.x,s[4]=Jo.x,s[8]=zn.x,s[1]=us.y,s[5]=Jo.y,s[9]=zn.y,s[2]=us.z,s[6]=Jo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],E=n[7],M=n[11],S=n[15],R=s[0],_=s[4],b=s[8],D=s[12],C=s[1],I=s[5],U=s[9],Z=s[13],N=s[2],J=s[6],Q=s[10],tt=s[14],dt=s[3],$=s[7],X=s[11],ht=s[15];return r[0]=a*R+o*C+c*N+l*dt,r[4]=a*_+o*I+c*J+l*$,r[8]=a*b+o*U+c*Q+l*X,r[12]=a*D+o*Z+c*tt+l*ht,r[1]=h*R+u*C+f*N+d*dt,r[5]=h*_+u*I+f*J+d*$,r[9]=h*b+u*U+f*Q+d*X,r[13]=h*D+u*Z+f*tt+d*ht,r[2]=p*R+x*C+g*N+m*dt,r[6]=p*_+x*I+g*J+m*$,r[10]=p*b+x*U+g*Q+m*X,r[14]=p*D+x*Z+g*tt+m*ht,r[3]=y*R+E*C+M*N+S*dt,r[7]=y*_+E*I+M*J+S*$,r[11]=y*b+E*U+M*Q+S*X,r[15]=y*D+E*Z+M*tt+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=c*d-l*f,E=o*d-l*u,M=o*f-c*u,S=a*d-l*h,R=a*f-c*h,_=a*u-o*h;return e*(x*y-g*E+m*M)-n*(p*y-g*S+m*R)+s*(p*E-x*S+m*_)-r*(p*M-x*R+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-n*a,E=e*c-s*a,M=e*l-r*a,S=n*c-s*o,R=n*l-r*o,_=s*l-r*c,b=h*x-u*p,D=h*g-f*p,C=h*m-d*p,I=u*g-f*x,U=u*m-d*x,Z=f*m-d*g,N=y*Z-E*U+M*I+S*C-R*D+_*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/N;return t[0]=(o*Z-c*U+l*I)*J,t[1]=(s*U-n*Z-r*I)*J,t[2]=(x*_-g*R+m*S)*J,t[3]=(f*R-u*_-d*S)*J,t[4]=(c*C-a*Z-l*D)*J,t[5]=(e*Z-s*C+r*D)*J,t[6]=(g*M-p*_-m*E)*J,t[7]=(h*_-f*M+d*E)*J,t[8]=(a*U-o*C+l*b)*J,t[9]=(n*C-e*U-r*b)*J,t[10]=(p*R-x*M+m*y)*J,t[11]=(u*M-h*R-d*y)*J,t[12]=(o*D-a*I-c*b)*J,t[13]=(e*I-n*D+s*b)*J,t[14]=(x*E-p*S-g*y)*J,t[15]=(h*S-u*E+f*y)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,y=c*l,E=c*h,M=c*u,S=n.x,R=n.y,_=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+M)*S,s[2]=(p-E)*S,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(f+m))*R,s[6]=(g+y)*R,s[7]=0,s[8]=(p+E)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),c=Cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let l=1/a,h=1/o,u=1/c;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Xr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Zn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Xr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cr=new O,ui=new Vt,Kg=new O(0,0,0),Zg=new O(1,1,1),us=new O,Jo=new O,zn=new O,Vd=new Vt,Wd=new Ge,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$g=0,Xd=new O,Pr=new Ge,Hi=new Vt,jo=new O,Pa=new O,Jg=new O,jg=new Ge,qd=new O(1,0,0),Yd=new O(0,1,0),Kd=new O(0,0,1),Zd={type:"added"},Qg={type:"removed"},Ir={type:"childadded",child:null},Ph={type:"childremoved",child:null},Ae=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new fn,n=new Ge,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ne}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Pa,jo,this.up):Hi.lookAt(jo,Pa,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qg),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zd),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new O(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},tx={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Uu(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ih(a,r,t+1/3),this.g=Ih(a,r,t),this.b=Ih(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return pe.workingToColorSpace(bn.copy(this),t),Math.round(he(bn.r*255,0,255))*65536+Math.round(he(bn.g*255,0,255))*256+Math.round(he(bn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ye){pe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Qo);let n=ka(fs.h,Qo.h,e),s=ka(fs.s,Qo.s,e),r=ka(fs.l,Qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Lt;Lt.NAMES=lm;var Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fi=new O,Gi=new O,Lh=new O,Vi=new O,Lr=new O,Nr=new O,$d=new O,Nh=new O,Dh=new O,Fh=new O,Uh=new Le,Oh=new Le,zh=new Le,xs=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),Gi.subVectors(n,e),Lh.subVectors(t,e);let a=fi.dot(fi),o=fi.dot(Gi),c=fi.dot(Lh),l=Gi.dot(Gi),h=Gi.dot(Lh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Uh.fromBufferAttribute(t,e),Oh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),Gi.subVectors(t,e),fi.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,n),Nr.subVectors(r,n),Nh.subVectors(t,n);let c=Lr.dot(Nh),l=Nr.dot(Nh);if(c<=0&&l<=0)return e.copy(n);Dh.subVectors(t,s);let h=Lr.dot(Dh),u=Nr.dot(Dh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Lr,a);Fh.subVectors(t,r);let d=Lr.dot(Fh),p=Nr.dot(Fh);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Nr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return $d.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector($d,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Lr,a).addScaledVector(Nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),ec.subVectors(this.max,Ia),Dr.subVectors(t.a,Ia),Fr.subVectors(t.b,Ia),Ur.subVectors(t.c,Ia),ds.subVectors(Fr,Dr),ps.subVectors(Ur,Fr),Hs.subVectors(Dr,Ur);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Hs.z,Hs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Hs.z,0,-Hs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Hs.y,Hs.x,0];return!Bh(e,Dr,Fr,Ur,ec)||(e=[1,0,0,0,1,0,0,0,1],!Bh(e,Dr,Fr,Ur,ec))?!1:(nc.crossVectors(ds,ps),e=[nc.x,nc.y,nc.z],Bh(e,Dr,Fr,Ur,ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new O,new O,new O,new O,new O,new O,new O,new O],di=new O,tc=new Hn,Dr=new O,Fr=new O,Ur=new O,ds=new O,ps=new O,Hs=new O,Ia=new O,ec=new O,nc=new O,Gs=new O;function Bh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gs.fromArray(i,r);let o=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=t.dot(Gs),l=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var en=new O,ic=new $t,ex=0,ee=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bu(t,this.array)}};var Xa=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qa=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},nx=new Hn,La=new O,kh=new O,Sn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(kh)),this.expandByPoint(La.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ix=0,Kn=new Vt,Hh=new Ae,Or=new O,Bn=new Hn,Na=new Hn,un=new O,ue=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rg(t)?qa:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Bn.min,Na.min),Bn.expandByPoint(un),un.addVectors(Bn.max,Na.max),Bn.expandByPoint(un)):(Bn.expandByPoint(Na.min),Bn.expandByPoint(Na.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&(Or.fromBufferAttribute(t,l),un.add(Or)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new O,c[D]=new O;let h=new O,u=new O,f=new O,d=new $t,p=new $t,x=new $t,g=new O,m=new O;function y(D,C,I){l[D]=l[C]=l[I]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[D].add(g),o[C].add(g),o[I].add(g),c[D].add(m),c[C].add(m),c[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,C=E.length;D<C;++D){let I=E[D],U=I.start,Z=I.count;for(let N=U,J=U+Z;N<J;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new O,S=new O,R=new O,_=new O;function b(D){R.fromBufferAttribute(s,D),_.copy(R);let C=o[D];M.copy(C),M.sub(R.multiplyScalar(R.dot(C))).normalize(),S.crossVectors(_,C);let U=S.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,C=n.count;D<C;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new ee(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new O,jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bu(t,this.data.array)}},Gh=new O,sx=new O,rx=new ne,pi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gh.subVectors(n,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rx.getNormalMatrix(t),s=this.coplanarPoint(Gh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ax=0,Ln=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=sa,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=lo,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sc,this.stencilZFail=Sc,this.stencilZPass=Sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new O,Vh=new O,sc=new O,rc=new O,_s=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),rc.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sc),o=rc.dot(this.direction),c=-rc.dot(sc),l=rc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vh).addScaledVector(sc,f),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,E=n.z-a.z,M=Math.abs(c),S=Math.abs(l),R=Math.abs(h),_,b,D,C,I,U,Z,N,J,Q,tt,dt;if(M>=S&&M>=R?(D=c,U=u,J=p,dt=m,c>=0?(_=l,b=h,C=f,I=d,Z=x,N=g,Q=y,tt=E):(_=h,b=l,C=d,I=f,Z=g,N=x,Q=E,tt=y)):S>=R?(D=l,U=f,J=x,dt=y,l>=0?(_=h,b=c,C=d,I=u,Z=g,N=p,Q=E,tt=m):(_=c,b=h,C=u,I=d,Z=p,N=g,Q=m,tt=E)):(D=h,U=d,J=g,dt=E,h>=0?(_=c,b=l,C=u,I=f,Z=p,N=x,Q=m,tt=y):(_=l,b=c,C=f,I=u,Z=x,N=p,Q=y,tt=m)),D===0)return null;let $=_/D,X=b/D,ht=1/D,bt=C-$*U,Nt=I-X*U,ct=Z-$*J,St=N-X*J,Rt=Q-$*dt,Dt=tt-X*dt,_t=Rt*St-Dt*ct,At=bt*Dt-Nt*Rt,Wt=ct*Nt-St*bt;if(s){if(_t<0||At<0||Wt<0)return null}else if((_t<0||At<0||Wt<0)&&(_t>0||At>0||Wt>0))return null;let Ft=_t+At+Wt;if(Ft===0)return null;let oe=ht*(_t*U+At*J+Wt*dt);return(Ft>0?oe<0:oe>0)?null:this.at(oe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new Vt,Vs=new _s,ac=new Sn,Qd=new O,oc=new O,cc=new O,lc=new O,Wh=new O,hc=new O,tp=new O,uc=new O,jt=class extends Ae{constructor(t=new ue,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){hc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Wh.fromBufferAttribute(u,t),a?hc.addScaledVector(Wh,h):hc.addScaledVector(Wh.sub(e),h))}e.add(hc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(ac.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(ac,Qd)===null||Vs.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,S=E;M<S;M+=3){let R=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=fc(this,m,t,n,l,h,u,R,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=fc(this,a,t,n,l,h,u,y,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,S=E;M<S;M+=3){let R=M,_=M+1,b=M+2;s=fc(this,m,t,n,l,h,u,R,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,E=g+1,M=g+2;s=fc(this,a,t,n,l,h,u,y,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ox(i,t,e,n,s,r,a,o){let c;if(t.side===xn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===$n,o),c===null)return null;uc.copy(o),uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(uc);return l<e.near||l>e.far?null:{distance:l,point:uc.clone(),object:i}}function fc(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,oc),i.getVertexPosition(c,cc),i.getVertexPosition(l,lc);let h=ox(i,t,e,n,oc,cc,lc,tp);if(h){let u=new O;xs.getBarycoord(tp,oc,cc,lc,u),s&&(h.uv=xs.getInterpolatedAttribute(s,o,c,l,u,new $t)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};xs.getNormal(oc,cc,lc,f.normal),h.face=f,h.barycoord=u}return h}var Da=new Le,ep=new Le,np=new Le,cx=new Le,ip=new Vt,dc=new O,Xh=new Sn,sp=new Vt,qh=new _s,Zi=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,dc),this.boundingSphere.expandByPoint(dc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),t.ray.intersectsSphere(Xh)!==!1&&(sp.copy(s).invert(),qh.copy(t.ray).applyMatrix4(sp),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ep.fromBufferAttribute(s.attributes.skinIndex,t),np.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Da.copy(e),e.set(0,0,0,0)):(Da.set(e.x,e.y,e.z,1),e.set(0,0,0)),Da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=np.getComponent(r);if(a!==0){let o=ep.getComponent(r);ip.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(cx.copy(Da).applyMatrix4(ip),a)}}return e.isVector4&&(e.w=Da.w),e.applyMatrix4(this.bindMatrixInverse)}},Ci=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},ys=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,c,l=$e,h=$e,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new Vt,lx=new Vt,$i=class i{constructor(t=[],e=[]){this.uuid=Ni(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:lx;rp.multiplyMatrices(o,e[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ys(e,t,t,Jn,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new Ci),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Gn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Vt,ap=new Vt,pc=[],op=new Hn,hx=new Vt,Fa=new jt,Ua=new Sn,Nn=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),op.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(op)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Ua.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),ap.multiplyMatrices(n,zr),Fa.matrixWorld=ap,Fa.raycast(t,pc);for(let a=0,o=pc.length;a<o;a++){let c=pc[a];c.instanceId=r,c.object=this,e.push(c)}pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,il,Vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new Sn,ux=new $t(.5,.5),mc=new O,vs=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],E=r[13],M=r[14],S=r[15];if(s[0].setComponents(l-a,d-h,m-p,S-y).normalize(),s[1].setComponents(l+a,d+h,m+p,S+y).normalize(),s[2].setComponents(l+o,d+u,m+x,S+E).normalize(),s[3].setComponents(l-o,d-u,m-x,S-E).normalize(),n)s[4].setComponents(c,f,g,M).normalize(),s[5].setComponents(l-c,d-f,m-g,S-M).normalize();else if(s[4].setComponents(l-c,d-f,m-g,S-M).normalize(),e===Zn)s[5].setComponents(l+c,d+f,m+g,S+M).normalize();else if(e===Xr)s[5].setComponents(c,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=ux.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Vt,Dc=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ms=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fc=new O,Uc=new O,lp=new Vt,Oa=new _s,gc=new Sn,Yh=new O,hp=new O,$s=class extends Ae{constructor(t=new ue,e=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fc.fromBufferAttribute(e,s-1),Uc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fc.distanceTo(Uc);t.setAttribute("lineDistance",new Kt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,t.ray.intersectsSphere(gc)===!1)return;lp.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(lp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),E=xc(this,t,Oa,c,m,y,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=xc(this,t,Oa,c,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=l){let m=xc(this,t,Oa,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=xc(this,t,Oa,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Fc.fromBufferAttribute(o,s),Uc.fromBufferAttribute(o,r),e.distanceSqToSegment(Fc,Uc,Yh,hp)>n)return;Yh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yh);if(!(l<t.near||l>t.far))return{distance:l,point:hp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var up=new O,fp=new O,Js=class extends $s{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)up.fromBufferAttribute(e,s),fp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+up.distanceTo(fp);t.setAttribute("lineDistance",new Kt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends $s{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Qr=class extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dp=new Vt,su=new _s,_c=new Sn,yc=new O,js=class extends Ae{constructor(t=new ue,e=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(s),_c.radius+=r,t.ray.intersectsSphere(_c)===!1)return;dp.copy(s).invert(),su.copy(t.ray).applyMatrix4(dp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);yc.fromBufferAttribute(u,g),pp(yc,g,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)yc.fromBufferAttribute(u,p),pp(yc,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pp(i,t,e,n,s,r,a){let o=su.distanceSqToPoint(i);if(o<e){let c=new O;su.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends an{constructor(t=[],e=lr,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qs=class extends an{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ji=class extends an{constructor(t,e,n=gi,s,r,a,o=$e,c=$e,l,h=Ki,u=1){if(h!==Ki&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Za=class extends Ji{constructor(t,e=gi,n=lr,s,r,a=$e,o=$e,c,l=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(x,g,m,y,E,M,S,R,_,b,D){let C=M/_,I=S/b,U=M/2,Z=S/2,N=R/2,J=_+1,Q=b+1,tt=0,dt=0,$=new O;for(let X=0;X<Q;X++){let ht=X*I-Z;for(let bt=0;bt<J;bt++){let Nt=bt*C-U;$[x]=Nt*y,$[g]=ht*E,$[m]=N,l.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=R>0?1:-1,h.push($.x,$.y,$.z),u.push(bt/_),u.push(1-X/b),tt+=1}}for(let X=0;X<b;X++)for(let ht=0;ht<_;ht++){let bt=f+ht+J*X,Nt=f+ht+J*(X+1),ct=f+(ht+1)+J*(X+1),St=f+(ht+1)+J*X;c.push(bt,Nt,St),c.push(Nt,ct,St),dt+=6}o.addGroup(d,dt,D),d+=dt,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ja=class i extends ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,x=s+1,g=new O,m=new O;for(let y=0;y<=p;y++){let E=0,M=0,S=0,R=0;if(y<=n){let D=y/n,C=D*Math.PI/2;M=-h-t*Math.cos(C),S=t*Math.sin(C),R=-t*Math.cos(C),E=D*u}else if(y<=n+r){let D=(y-n)/r;M=-h+D*e,S=t,R=0,E=u+D*f}else{let D=(y-n-r)/n,C=D*Math.PI/2;M=h+t*Math.sin(C),S=t*Math.cos(C),R=t*Math.sin(C),E=u+f+D*u}let _=Math.max(0,Math.min(1,E/d)),b=0;y===0?b=.5/s:y===p&&(b=-.5/s);for(let D=0;D<=s;D++){let C=D/s,I=C*Math.PI*2,U=Math.sin(I),Z=Math.cos(I);m.x=-S*Z,m.y=M,m.z=S*U,o.push(m.x,m.y,m.z),g.set(-S*Z,R,S*U),g.normalize(),c.push(g.x,g.y,g.z),l.push(C+b,_)}if(y>0){let D=(y-1)*x;for(let C=0;C<s;C++){let I=D+C,U=D+C+1,Z=y*x+C,N=y*x+C+1;a.push(I,U,Z),a.push(U,N,Z)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bs=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new $t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function y(){let M=new O,S=new O,R=0,_=(e-t)/n;for(let b=0;b<=r;b++){let D=[],C=b/r,I=C*(e-t)+t;for(let U=0;U<=s;U++){let Z=U/s,N=Z*c+o,J=Math.sin(N),Q=Math.cos(N);S.x=I*J,S.y=-C*n+g,S.z=I*Q,u.push(S.x,S.y,S.z),M.set(J,_,Q).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-C),D.push(p++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=x[D][b],I=x[D+1][b],U=x[D+1][b+1],Z=x[D][b+1];(t>0||D!==0)&&(h.push(C,I,Z),R+=3),(e>0||D!==r-1)&&(h.push(I,U,Z),R+=3)}l.addGroup(m,R,0),m+=R}function E(M){let S=p,R=new $t,_=new O,b=0,D=M===!0?t:e,C=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),p++;let I=p;for(let U=0;U<=s;U++){let N=U/s*c+o,J=Math.cos(N),Q=Math.sin(N);_.x=D*Q,_.y=g*C,_.z=D*J,u.push(_.x,_.y,_.z),f.push(0,C,0),R.x=J*.5+.5,R.y=Q*.5*C+.5,d.push(R.x,R.y),p++}for(let U=0;U<s;U++){let Z=S+U,N=I+U;M===!0?h.push(N,N+1,Z):h.push(N+1,N,Z),b+=3}l.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new $t:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new Vt;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function ku(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mp=new O,gp=new O,Kh=new ku,Zh=new ku,$h=new ku,ja=class extends Oc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(gp.subVectors(s[0],s[1]).add(s[0]),l=gp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Kh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),Zh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),$h.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Zh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$h.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Kh.calc(c),Zh.calc(c),$h.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var tr=class i extends ue{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new O,f=new $t,d=new O,p=new O,x=new O,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let E=n+y*h*s,M=Math.sin(E),S=Math.cos(E);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*M,u.y=t[R].y,u.z=t[R].x*S,a.push(u.x,u.y,u.z),f.x=y/e,f.y=R/(t.length-1),o.push(f.x,f.y);let _=c[3*R+0]*M,b=c[3*R+1],D=c[3*R+0]*S;l.push(_,b,D)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let M=E+y*t.length,S=M,R=M+t.length,_=M+t.length+1,b=M+1;r.push(S,R,b),r.push(_,b,R)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var nn=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let E=0;E<l;E++){let M=E*u-r;p.push(M,-y,0),x.push(0,0,1),g.push(E/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let E=y+l*m,M=y+l*(m+1),S=y+1+l*(m+1),R=y+1+l*m;d.push(E,M,R),d.push(M,S,R)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new O,p=new $t;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,E=y,M=y+n+1,S=y+n+2,R=y+1;o.push(E,M,R),o.push(M,S,R)}}this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ss=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,f=new O,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],E=m/n,M=a+E*o,S=t*Math.cos(M),R=Math.sqrt(t*t-S*S),_=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let D=b/e,C=s+D*r;u.x=-R*Math.cos(C),u.y=S,u.z=R*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(D+_,1-E),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let E=h[m][y+1],M=h[m][y],S=h[m+1][y],R=h[m+1][y+1];(m!==0||a>0)&&d.push(E,M,R),(m!==n-1||c<Math.PI)&&d.push(M,S,R)}this.setIndex(d),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ji=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new O,d=new O,p=new O;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,E=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(m,y,M),c.push(y,E,M)}this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xp(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var hm={clone:fr,merge:En},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zc=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gn=class extends ae{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Bc=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function mx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function _p(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let c=0;c!==t;++c)s[a++]=i[o+c]}return s}function gx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nu:r=t,o=2*e-n;break;case iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:a=t,c=2*n-e;break;case iu:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,E=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[l+S]+E*a[c+S]+M*a[u+S];return r}},Gc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Vc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=d*f+p*2,y=u[m],E=u[m+1],M=t*f+p*2,S=h[M],R=h[M+1],_=_x(n,e,y,S,s);r[p]=um(_,x,E,R,g)}return r}};function um(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _x(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=um(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=xx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gs(e,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gs(t.times,Array),values:gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),za(t.settings)&&(n.settings={inTangents:gs(t.settings.inTangents,Array),outTangents:gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ys:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;za(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;za(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Cg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ys;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=qs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="color";var ts=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ts.prototype.ValueTypeName="number";var Xc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ge.slerpFlat(r,0,a,l-o,a,l,c);return r}},es=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Dn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=qs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ws.prototype.ValueTypeName="vector";var to=class{constructor(t="",e=-1,n=[],s=$p){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(vx(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=mx(c);c=_p(c,1,h),l=_p(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ts(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){let l=t[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function yx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return ws;case"color":return Qa;case"quaternion":return es;case"bool":case"boolean":return Qi;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=yx(i.type);if(i.times===void 0){let n=[],s=[];gx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),za(i.settings)&&(e.settings={inTangents:gs(i.settings.inTangents,Float32Array),outTangents:gs(i.settings.outTangents,Float32Array)}),e}var Ai={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var qc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new qc,Ii=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi={},ru=class extends Error{constructor(t,e){super(t),this.response=e}},ta=class extends Ii{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ai.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:n,onError:s});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=qi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:E,value:M})=>{if(E)m.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let R=0,_=h.length;R<_;R++){let b=h[R];b.onProgress&&b.onProgress(S)}m.enqueue(M),y()}},E=>{m.error(E)})}}});return new Response(g)}else throw new ru(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ai.add(`file:${t}`,l);let h=qi[t];delete qi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=qi[t];if(h===void 0)throw this.manager.itemError(t),l;delete qi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Br=new WeakMap,Yc=class extends Ii{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Br.get(a);u===void 0&&(u=[],Br.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=qr("img");function c(){h(),e&&e(this);let u=Br.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Br.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Ai.remove(`image:${t}`);let f=Br.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Br.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var nr=class extends Ii{constructor(t){super(t)}load(t,e,n,s){let r=new an,a=new Yc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},eo=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new Vt,bp=new O,Sp=new O,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(bp),Sp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=new O,Mc=new Ge,Ti=new O,no=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vc,Mc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,Mc,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vc,Mc,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,Mc,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new O,wp=new $t,Ep=new $t,rn=class extends no{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Ep),e.subVectors(Ep,wp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},au=class extends ea{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ks*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},io=class extends ir{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ou=class extends ea{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sr=class extends no{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cu=class extends ea{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var is=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ro=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jh=new WeakMap,ao=class extends Ii{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ai.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{jh.has(a)===!0?(s&&s(jh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ai.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),jh.set(c,l),Ai.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ai.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=-90,Hr=1,na=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(kr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new rn(kr,Hr,t,e);r.layers=this.layers,this.add(r);let a=new rn(kr,Hr,t,e);a.layers=this.layers,this.add(a);let o=new rn(kr,Hr,t,e);o.layers=this.layers,this.add(o);let c=new rn(kr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new rn(kr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Kc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gu="\\[\\]\\.:\\/",Mx=new RegExp("["+Gu+"]","g"),Vu="[^"+Gu+"]",bx="[^"+Gu.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",Vu),wx=/(WCOD+)?/.source.replace("WCOD",bx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Ax=new RegExp("^"+Sx+wx+Ex+Tx+"$"),Rx=["material","materials","bones","map"],lu=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(t){let e=Ax.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=lu;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var Tp=new Vt,oo=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,n=[]){return hu(t,this,n,e),n.sort(Ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hu(t[s],this,n,e);return n.sort(Ap),n}};function Ap(i,t){return i.distance-t.distance}function hu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hu(r[a],t,e,!0)}}var uu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Wu(i,t,e,n){let s=Cx(n);switch(e){case Ru:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case Cu:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case go:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xo:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(i){switch(i){case Un:case wu:return{byteLength:1,components:1};case oa:case Eu:case xi:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case gi:case tl:case Vn:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Dm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ix(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Lx=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Lx,alphahash_pars_fragment:Nx,alphamap_fragment:Dx,alphamap_pars_fragment:Fx,alphatest_fragment:Ux,alphatest_pars_fragment:Ox,aomap_fragment:zx,aomap_pars_fragment:Bx,batching_pars_vertex:kx,batching_vertex:Hx,begin_vertex:Gx,beginnormal_vertex:Vx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:$x,color_fragment:Jx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:t_,common:e_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:s_,emissivemap_fragment:r_,emissivemap_pars_fragment:a_,colorspace_fragment:o_,colorspace_pars_fragment:c_,envmap_fragment:l_,envmap_common_pars_fragment:h_,envmap_pars_fragment:u_,envmap_pars_vertex:f_,envmap_physical_pars_fragment:S_,envmap_vertex:d_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:g_,fog_pars_fragment:x_,gradientmap_pars_fragment:__,lightmap_pars_fragment:y_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:M_,lights_pars_begin:b_,lights_toon_fragment:w_,lights_toon_pars_fragment:E_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:R_,lights_physical_pars_fragment:C_,lights_fragment_begin:P_,lights_fragment_maps:I_,lights_fragment_end:L_,lightprobes_pars_fragment:N_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:O_,map_fragment:z_,map_pars_fragment:B_,map_particle_fragment:k_,map_particle_pars_fragment:H_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:V_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:K_,normal_fragment_begin:Z_,normal_fragment_maps:$_,normal_pars_fragment:J_,normal_pars_vertex:j_,normal_vertex:Q_,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:ay,premultiplied_alpha_fragment:oy,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:yy,skinnormal_vertex:vy,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:wy,transmission_fragment:Ey,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Py,background_vert:Iy,background_frag:Ly,backgroundCube_vert:Ny,backgroundCube_frag:Dy,cube_vert:Fy,cube_frag:Uy,depth_vert:Oy,depth_frag:zy,distance_vert:By,distance_frag:ky,equirect_vert:Hy,equirect_frag:Gy,linedashed_vert:Vy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Ky,meshmatcap_vert:Zy,meshmatcap_frag:$y,meshnormal_vert:Jy,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:cv,sprite_vert:lv,sprite_frag:hv},Pt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Fi={basic:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:En([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:En([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:En([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:En([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:En([Pt.points,Pt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:En([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:En([Pt.common,Pt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:En([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:En([Pt.sprite,Pt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:En([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:En([Pt.lights,Pt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var kl={r:0,b:0,g:0},uv=new Vt,Fm=new ne;Fm.set(-1,0,0,0,1,0,0,0,1);function fv(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function p(y){let E=!1,M=d(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){let M=d(E);M&&M.isCubeTexture?(l===void 0&&(l=new jt(new je(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:fr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=pe.getTransfer(M.colorSpace)!==Re,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new jt(new nn(2,2),new wn({name:"BackgroundMaterial",uniforms:fr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==Re,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,E){y.getRGB(kl,Hu(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function dv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,U,Z,N,J){let Q=!1,tt=u(I,N,Z,U);r!==tt&&(r=tt,l(r.object)),Q=d(I,N,Z,J),Q&&p(I,N,Z,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(I,U,Z,N),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,U,Z,N){let J=N.wireframe===!0,Q=n[U.id];Q===void 0&&(Q={},n[U.id]=Q);let tt=I.isInstancedMesh===!0?I.id:0,dt=Q[tt];dt===void 0&&(dt={},Q[tt]=dt);let $=dt[Z.id];$===void 0&&($={},dt[Z.id]=$);let X=$[J];return X===void 0&&(X=f(c()),$[J]=X),X}function f(I){let U=[],Z=[],N=[];for(let J=0;J<e;J++)U[J]=0,Z[J]=0,N[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Z,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,U,Z,N){let J=r.attributes,Q=U.attributes,tt=0,dt=Z.getAttributes();for(let $ in dt)if(dt[$].location>=0){let ht=J[$],bt=Q[$];if(bt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(bt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(bt=I.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==N}function p(I,U,Z,N){let J={},Q=U.attributes,tt=0,dt=Z.getAttributes();for(let $ in dt)if(dt[$].location>=0){let ht=Q[$];ht===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),J[$]=bt,tt++}r.attributes=J,r.attributesNum=tt,r.index=N}function x(){let I=r.newAttributes;for(let U=0,Z=I.length;U<Z;U++)I[U]=0}function g(I){m(I,0)}function m(I,U){let Z=r.newAttributes,N=r.enabledAttributes,J=r.attributeDivisors;Z[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),J[I]!==U&&(i.vertexAttribDivisor(I,U),J[I]=U)}function y(){let I=r.newAttributes,U=r.enabledAttributes;for(let Z=0,N=U.length;Z<N;Z++)U[Z]!==I[Z]&&(i.disableVertexAttribArray(Z),U[Z]=0)}function E(I,U,Z,N,J,Q,tt){tt===!0?i.vertexAttribIPointer(I,U,Z,J,Q):i.vertexAttribPointer(I,U,Z,N,J,Q)}function M(I,U,Z,N){x();let J=N.attributes,Q=Z.getAttributes(),tt=U.defaultAttributeValues;for(let dt in Q){let $=Q[dt];if($.location>=0){let X=J[dt];if(X===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let ht=X.normalized,bt=X.itemSize,Nt=t.get(X);if(Nt===void 0)continue;let ct=Nt.buffer,St=Nt.type,Rt=Nt.bytesPerElement,Dt=St===i.INT||St===i.UNSIGNED_INT||X.gpuType===tl;if(X.isInterleavedBufferAttribute){let _t=X.data,At=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Wt=X.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ft=0;Ft<$.locationSize;Ft++)m($.location+Ft,_t.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<$.locationSize;Ft++)g($.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Ft=0;Ft<$.locationSize;Ft++)E($.location+Ft,bt/$.locationSize,St,ht,At*Rt,(Wt+bt/$.locationSize*Ft)*Rt,Dt)}else{if(X.isInstancedBufferAttribute){for(let _t=0;_t<$.locationSize;_t++)m($.location+_t,X.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _t=0;_t<$.locationSize;_t++)g($.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let _t=0;_t<$.locationSize;_t++)E($.location+_t,bt/$.locationSize,St,ht,bt*Rt,bt/$.locationSize*_t*Rt,Dt)}}else if(tt!==void 0){let ht=tt[dt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv($.location,ht);break;case 3:i.vertexAttrib3fv($.location,ht);break;case 4:i.vertexAttrib4fv($.location,ht);break;default:i.vertexAttrib1fv($.location,ht)}}}}y()}function S(){D();for(let I in n){let U=n[I];for(let Z in U){let N=U[Z];for(let J in N){let Q=N[J];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete N[J]}}delete n[I]}}function R(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let Z in U){let N=U[Z];for(let J in N){let Q=N[J];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete N[J]}}delete n[I.id]}function _(I){for(let U in n){let Z=n[U];for(let N in Z){let J=Z[N];if(J[I.id]===void 0)continue;let Q=J[I.id];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete J[I.id]}}}function b(I){for(let U in n){let Z=n[U],N=I.isInstancedMesh===!0?I.id:0,J=Z[N];if(J!==void 0){for(let Q in J){let tt=J[Q];for(let dt in tt)h(tt[dt].object),delete tt[dt];delete J[Q]}delete Z[N],Object.keys(Z).length===0&&delete n[U]}}}function D(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function pv(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Vn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:S,samples:R}}function gv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pi,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,E=y*4,M=m.clippingState||null;c.value=M,M=h(p,f,E,d);for(let S=0;S!==E;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=d;E!==x;++E,M+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Mo=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:or});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Je),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},dm=256,xv=3,_v=20,Um=256,Om=16,yv=3,vv=new O,Mv=new Lt,ha=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new jt(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=vv}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Mv));let g=new na(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dm,Ou(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===ra?this._setSize(t.image.length===0?dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pm(t,!1,!1),n=Math.log2(t)-xv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=Sv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Om);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pm(i,t,e){return new Mo(i,{minFilter:Fn,generateMipmaps:t,type:xi,colorSpace:Cn,depthBuffer:e})}function bo(i,t,e){return new wn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:xn,blending:or,depthTest:!1,depthWrite:!1})}function bv(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Sv(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function wv(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_v}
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
	`)}function mm(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ev(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Jc||d===jc)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Mo(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Jc||d===jc,x=d===lr||d===ra;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ha(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new ha(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Jc?f.mapping=lr:d===jc&&(f.mapping=ra),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xs("WebGLRenderer: "+n+" extension not supported."),s}}}function Av(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,E=g.count>=65535?qa:Xa,M=new E(Math.ceil(y/3)*6,1),S=M.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,D=0;b<y;b+=3){let C=_[b+0],I=_[b+1],U=_[b+2];S[D++]=C,S[D++]=I,S[D++]=I,S[D++]=U,S[D++]=U,S[D++]=C}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){let D=_+0,C=_+1,I=_+2;S[b++]=D,S[b++]=C,S[b++]=C,S[b++]=I,S[b++]=I,S[b++]=D}}M.version=m;let R=r.get(p);R&&t.remove(R),r.set(p,M)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Rv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pv(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*S*4*u),_=new Va(R,M,S,u);_.type=Vn,_.needsUpdate=!0;let b=E*4;for(let C=0;C<u;C++){let I=g[C],U=m[C],Z=y[C],N=M*S*4*C;for(let J=0;J<I.count;J++){let Q=J*b;d===!0&&(s.fromBufferAttribute(I,J),R[N+Q+0]=s.x,R[N+Q+1]=s.y,R[N+Q+2]=s.z,R[N+Q+3]=0),p===!0&&(s.fromBufferAttribute(U,J),R[N+Q+4]=s.x,R[N+Q+5]=s.y,R[N+Q+6]=s.z,R[N+Q+7]=0),x===!0&&(s.fromBufferAttribute(Z,J),R[N+Q+8]=s.x,R[N+Q+9]=s.y,R[N+Q+10]=s.z,R[N+Q+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new $t(M,S)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Iv(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Lv={[xu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[Mu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function Nv(i,t,e,n,s,r){let a=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ue;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new sr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,E=[],M=!1;this.setSize=function(S,R){a.setSize(S,R),o!==null&&o.setSize(S,R),c!==null&&c.setSize(S,R);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(S,R)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let R=a.width,_=a.height;E.length>0&&o===null&&(o=new kn(R,_,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new kn(R,_,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ji(R,_),r===!0&&(l.format=ss,l.type=ur)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<E.length;D++){let C=E[D];C.setSize&&C.setSize(R,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,R){if(g||S.toneMapping===Li&&E.length===0)return!1;if(y=R,R!==null){let _=R.width,b=R.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(S,R){S.toneMapping=m,g=!0;let _=a,b=o;for(let D=0;D<E.length;D++){let C=E[D];C.enabled!==!1&&(C.render(S,b,_,R),C.needsSwap!==!1&&(_=b,b=b===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},pe.getTransfer(p)===Re&&(u.defines.SRGB_TRANSFER="");let D=Lv[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zm=new an,Bm=new Ji(1,1),km=new Za(1),Hm=new Va,Gm=new Nc,Vm=new Ka,xm=[],_m=[],ym=new Float32Array(16),vm=new Float32Array(9),Mm=new Float32Array(4);function ua(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=_m[t];e===void 0&&(e=new Int32Array(t),_m[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;Mm.set(n),i.uniformMatrix2fv(this.addr,!1,Mm),cn(e,n)}}function Bv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),cn(e,n)}}function kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(on(e,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),cn(e,n)}}function Hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function Xv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function Zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Bm):r=zm,e.setTexture2D(t||r,s)}function $v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gm,s)}function Jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(km):r=Vm,e.setTextureCube(t||r,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hm,s)}function Qv(i){switch(i){case 5126:return Dv;case 35664:return Fv;case 35665:return Uv;case 35666:return Ov;case 35674:return zv;case 35675:return Bv;case 35676:return kv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return jv}}function tM(i,t){i.uniform1fv(this.addr,t)}function eM(i,t){let e=ua(t,this.size,2);i.uniform2fv(this.addr,e)}function nM(i,t){let e=ua(t,this.size,3);i.uniform3fv(this.addr,e)}function iM(i,t){let e=ua(t,this.size,4);i.uniform4fv(this.addr,e)}function sM(i,t){let e=ua(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rM(i,t){let e=ua(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function aM(i,t){let e=ua(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oM(i,t){i.uniform1iv(this.addr,t)}function cM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function hM(i,t){i.uniform4iv(this.addr,t)}function uM(i,t){i.uniform1uiv(this.addr,t)}function fM(i,t){i.uniform2uiv(this.addr,t)}function dM(i,t){i.uniform3uiv(this.addr,t)}function pM(i,t){i.uniform4uiv(this.addr,t)}function mM(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(Bm):a=zm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function gM(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gm,r[a])}function xM(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(km):a=Vm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _M(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);on(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hm,r[a])}function yM(i){switch(i){case 5126:return tM;case 35664:return eM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return cM;case 35668:case 35672:return lM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return _M}}var Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}},Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function bm(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),a=Xu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bm(e,l===void 0?new Yu(o,i,t):new Ku(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Zu(o),bm(e,u)),e=u}}}var la=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);vM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var MM=37297,bM=0;function SM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wm=new ne;function wM(i){pe._getMatrix(wm,pe.workingColorSpace,i);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Em(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+SM(i.getShaderSource(t),o)}else return r}function EM(i,t){let e=wM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var TM={[xu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[ho]:"ACESFilmic",[Mu]:"AgX",[bu]:"Neutral",[vu]:"Custom"};function AM(i,t){let e=TM[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new O;function RM(){pe.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function PM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function IM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vo(i){return i!==""}function Tm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Am(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(LM,NM)}function NM(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(DM,FM)}function FM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var UM={[ar]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function OM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zM={[ra]:"ENVMAP_MODE_REFRACTION"};function BM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[gu]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function HM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kM[i.combine]||"ENVMAP_BLENDING_NONE"}function GM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=OM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=BM(e),u=HM(e),f=CM(e),d=PM(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),g.length>0&&(g+=`
`)):(x=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),g=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?fe.tonemapping_pars_fragment:"",e.toneMapping!==Li?AM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),RM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=$u(a),a=Tm(a,e),a=Am(a,e),o=$u(o),o=Tm(o,e),o=Am(o,e),a=Rm(a),o=Rm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,E=m+g+o,M=Sm(s,s.VERTEX_SHADER,y),S=Sm(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function R(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(S)||"",N=I.trim(),J=U.trim(),Q=Z.trim(),tt=!0,dt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let $=Em(s,M,"vertex"),X=Em(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+$+`
`+X)}else N!==""?qt("WebGLProgram: Program Info Log:",N):(J===""||Q==="")&&(dt=!1);dt&&(C.diagnostics={runnable:tt,programLog:N,vertexShader:{log:J,prefix:x},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(M),s.deleteShader(S),_=new la(s,p),b=IM(s,p)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,MM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var VM=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ju(t),e.set(t,n)),n}},ju=class{constructor(t){this.id=VM++,this.code=t,this.usedTimes=0}};function WM(i){return i===Es||i===go||i===xo}function XM(i,t,e,n,s,r){let a=new Zr,o=new Ju,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,D,C,I,U){let Z=C.fog,N=I.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,tt=t.get(_.envMap||J,Q),dt=f[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ht=X!==void 0?X.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let Nt,ct,St,Rt;if(dt){let Ct=Fi[dt];Nt=Ct.vertexShader,ct=Ct.fragmentShader}else{Nt=_.vertexShader,ct=_.fragmentShader;let Ct=o.getVertexShaderStage(_),Ie=o.getFragmentShaderStage(_);o.update(_,Ct,Ie),St=Ct.id,Rt=Ie.id}let Dt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,Wt=I.isBatchedMesh===!0,Ft=!!_.map,oe=!!_.matcap,be=!!tt,Yt=be&&tt.isPMREMTexture===!0,Pe=!!_.aoMap,we=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,ie=!!_.displacementMap,re=!!_.emissiveMap,de=!!_.metalnessMap,Me=!!_.roughnessMap,B=_.anisotropy>0,w=_.clearcoat>0,j=_.diffuseRoughness>0,G=_.dispersion>0,V=_.retroreflectivity>0,Y=_.iridescence>0,q=_.sheen>0,k=_.transmission>0,nt=B&&!!_.anisotropyMap,T=w&&!!_.clearcoatMap,v=w&&!!_.clearcoatNormalMap,F=w&&!!_.clearcoatRoughnessMap,it=j&&!!_.diffuseRoughnessMap,K=Y&&!!_.iridescenceMap,rt=Y&&!!_.iridescenceThicknessMap,ft=q&&!!_.sheenColorMap,H=q&&!!_.sheenRoughnessMap,W=!!_.specularMap,pt=!!_.specularColorMap,L=!!_.specularIntensityMap,lt=k&&!!_.transmissionMap,at=k&&!!_.thicknessMap,vt=!!_.gradientMap,xt=!!_.alphaMap,Mt=_.alphaTest>0,Gt=!!_.alphaHash,le=!!_.extensions,yt=Li;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Zt=Yt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,ce={shaderID:dt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:ct,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Wt,batchingColor:Wt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:oe,envMap:be,envMapMode:be&&tt.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Zt.length-1:null,envMapSize:Yt?Zt[0].width:null,aoMap:Pe,lightMap:we,bumpMap:Ee,normalMap:wt,displacementMap:ie,emissiveMap:re,normalMapObjectSpace:wt&&_.normalMapType===jp,normalMapTangentSpace:wt&&_.normalMapType===Ol,packedNormalMap:wt&&_.normalMapType===Ol&&WM(_.normalMap.format),metalnessMap:de,roughnessMap:Me,anisotropy:B,anisotropyMap:nt,clearcoat:w,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:j,diffuseRoughnessMap:it,dispersion:G,retroreflection:V,iridescence:Y,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:ft,sheenRoughnessMap:H,specularMap:W,specularColorMap:pt,specularIntensityMap:L,transmission:k,transmissionMap:lt,thicknessMap:at,gradientMap:vt,opaque:_.transparent===!1&&_.blending===sa&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Mt,alphaHash:Gt,combine:_.combine,mapUv:Ft&&d(_.map.channel),aoMapUv:Pe&&d(_.aoMap.channel),lightMapUv:we&&d(_.lightMap.channel),bumpMapUv:Ee&&d(_.bumpMap.channel),normalMapUv:wt&&d(_.normalMap.channel),displacementMapUv:ie&&d(_.displacementMap.channel),emissiveMapUv:re&&d(_.emissiveMap.channel),metalnessMapUv:de&&d(_.metalnessMap.channel),roughnessMapUv:Me&&d(_.roughnessMap.channel),anisotropyMapUv:nt&&d(_.anisotropyMap.channel),clearcoatMapUv:T&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:H&&d(_.sheenRoughnessMap.channel),specularMapUv:W&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:L&&d(_.specularIntensityMap.channel),transmissionMapUv:lt&&d(_.transmissionMap.channel),thicknessMapUv:at&&d(_.thicknessMap.channel),alphaMapUv:xt&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(wt||B),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Ft||xt),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=f[_.type],D;if(b){let C=Fi[b];D=hm.clone(C.uniforms)}else D=_.uniforms;return D}function E(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new GM(i,b,_,s),l.push(D),h.set(b,D)),D}function M(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function R(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:R}}function qM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function YM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Im(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function c(f,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let E=o(f,d,p,x,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function l(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||YM),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function KM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Im,i.set(n,[a])):s>=r.length?(a=new Im,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function $M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var JM=0;function jM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function QM(i){let t=new ZM,e=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Vt,a=new Vt;function o(l){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,E=0,M=0,S=0,R=0,_=0,b=0,D=0,C=0;l.sort(jM);for(let U=0,Z=l.length;U<Z;U++){let N=l[U],J=N.color,Q=N.intensity,tt=N.distance,dt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Es?dt=N.shadow.map.texture:dt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=J.r*Q,u+=J.g*Q,f+=J.b*Q;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],Q);C++}else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ht=e.get(N);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=ht,n.sunShadowMap[p]=dt;let bt=X.getViewportCount();for(let Nt=0;Nt<bt;Nt++)n.sunShadowMatrix[x+Nt]=X.getMatrix(Nt),n.sunShadowCascade[x+Nt]=X._cascadeData[Nt];x+=bt,p++}n.sun[d]=$,d++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,ht=e.get(N);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,n.directionalShadow[g]=ht,n.directionalShadowMap[g]=dt,n.directionalShadowMatrix[g]=N.shadow.matrix,S++}n.directional[g]=$,g++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(J).multiplyScalar(Q),$.distance=tt,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[y]=$;let X=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[y]=X.matrix,N.castShadow){let ht=e.get(N);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,n.spotShadow[y]=ht,n.spotShadowMap[y]=dt,_++}y++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(J).multiplyScalar(Q),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=$,E++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let X=N.shadow,ht=e.get(N);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,ht.shadowCameraNear=X.camera.near,ht.shadowCameraFar=X.camera.far,n.pointShadow[m]=ht,n.pointShadowMap[m]=dt,n.pointShadowMatrix[m]=N.shadow.matrix,R++}n.point[m]=$,m++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(Q),$.groundColor.copy(N.groundColor).multiplyScalar(Q),n.hemi[M]=$,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==E||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==R||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=E,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=R,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=C,n.version=JM++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let M=l[y];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Lm(i){let t=new QM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function t1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lm(i),t.set(s,[o])):r>=a.length?(o=new Lm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],s1=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Nm=new Vt,yo=new O,qu=new O;function r1(i,t,e){let n=new vs,s=new $t,r=new $t,a=new Le,o=new Bc,c=new kc,l={},h=e.maxTextureSize,u={[$n]:xn,[xn]:$n,[Ne]:Ne},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ue;p.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let m=this.type;this.render=function(R,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===Pp&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(or),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Z=m!==this.type;Z&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(J=>J.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,J=R.length;N<J;N++){let Q=R[N],tt=Q.shadow;if(tt===void 0){qt("WebGLShadowMap:",Q,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let dt=tt.getFrameExtents();s.multiply(dt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,tt.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=$,tt.map===null||Z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===ia){if(Q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new kn(s.x,s.y,{format:Es,type:xi,minFilter:Je,magFilter:Je,generateMipmaps:!1}),tt.map.texture.name=Q.name+".shadowMap",tt.map.depthTexture=new Ji(s.x,s.y,Vn),tt.map.depthTexture.name=Q.name+".shadowMapDepth",tt.map.depthTexture.format=Ki,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=$e,tt.map.depthTexture.magFilter=$e}else Q.isPointLight?(tt.map=new Mo(s.x),tt.map.depthTexture=new Za(s.x,gi)):(tt.map=new kn(s.x,s.y),tt.map.depthTexture=new Ji(s.x,s.y,gi)),tt.map.depthTexture.name=Q.name+".shadowMap",tt.map.depthTexture.format=Ki,this.type===ar?(tt.map.depthTexture.compareFunction=$?Lu:Iu,tt.map.depthTexture.minFilter=Je,tt.map.depthTexture.magFilter=Je):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=$e,tt.map.depthTexture.magFilter=$e);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let X=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();Q.isPointLight!==!0&&tt.updateMatrices(Q,b);let ht=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:b.layers;for(let bt=0;bt<X;bt++){let Nt=tt.getCamera(bt);if(Q.isPointLight){let ct=tt.camera,St=tt.matrix,Rt=Q.distance||ct.far;Rt!==ct.far&&(ct.far=Rt,ct.updateProjectionMatrix()),yo.setFromMatrixPosition(Q.matrixWorld),ct.position.copy(yo),qu.copy(ct.position),qu.add(i1[bt]),ct.up.copy(s1[bt]),ct.lookAt(qu),ct.updateMatrixWorld(),St.makeTranslation(-yo.x,-yo.y,-yo.z),Nm.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Nm,ct.coordinateSystem,ct.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(tt.map),i.clear());let ct=tt.getViewport(bt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),U.viewport(a)}n=tt.getFrustum(bt),M(_,b,Nt,Q,ht,this.type)}tt.isPointLightShadow!==!0&&this.type===ia&&y(tt,b),tt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,C,I)};function y(R,_){let b=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new kn(s.x,s.y,{format:Es,type:xi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function E(R,_,b,D){let C=null,I=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=C.uuid,Z=_.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let J=N[Z];J===void 0&&(J=C.clone(),N[Z]=J,_.addEventListener("dispose",S)),C=J}if(C.visible=_.visible,C.wireframe=_.wireframe,D===ia?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=b}return C}function M(R,_,b,D,C,I){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&I===ia)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let N=t.update(R),J=R.material;if(Array.isArray(J)){let Q=N.groups;for(let tt=0,dt=Q.length;tt<dt;tt++){let $=Q[tt],X=J[$.materialIndex];if(X&&X.visible){let ht=E(R,X,D,I);R.onBeforeShadow(i,R,_,b,N,ht,$),i.renderBufferDirect(b,null,N,ht,R,$),R.onAfterShadow(i,R,_,b,N,ht,$)}}}else if(J.visible){let Q=E(R,J,D,I);R.onBeforeShadow(i,R,_,b,N,Q,null),i.renderBufferDirect(b,null,N,Q,R,null),R.onAfterShadow(i,R,_,b,N,Q,null)}}let Z=R.children;for(let N=0,J=Z.length;N<J;N++)M(Z[N],_,b,D,C,I)}function S(R){R.target.removeEventListener("dispose",S);for(let b in l){let D=l[b],C=R.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function a1(i,t){function e(){let L=!1,lt=new Le,at=null,vt=new Le(0,0,0,0);return{setMask:function(xt){at!==xt&&!L&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){L=xt},setClear:function(xt,Mt,Gt,le,yt){yt===!0&&(xt*=le,Mt*=le,Gt*=le),lt.set(xt,Mt,Gt,le),vt.equals(lt)===!1&&(i.clearColor(xt,Mt,Gt,le),vt.copy(lt))},reset:function(){L=!1,at=null,vt.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,at=null,vt=null,xt=null;return{setReversed:function(Mt){if(lt!==Mt){let Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),lt=Mt;let le=xt;xt=null,this.setClear(le)}},getReversed:function(){return lt},setTest:function(Mt){Mt?_t(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Mt){at!==Mt&&!L&&(i.depthMask(Mt),at=Mt)},setFunc:function(Mt){if(lt&&(Mt=cm[Mt]),vt!==Mt){switch(Mt){case wc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Mt}},setLocked:function(Mt){L=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,lt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){L=!1,at=null,vt=null,xt=null,lt=!1}}}function s(){let L=!1,lt=null,at=null,vt=null,xt=null,Mt=null,Gt=null,le=null,yt=null;return{setTest:function(Zt){L||(Zt?_t(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Zt){lt!==Zt&&!L&&(i.stencilMask(Zt),lt=Zt)},setFunc:function(Zt,ce,Ct){(at!==Zt||vt!==ce||xt!==Ct)&&(i.stencilFunc(Zt,ce,Ct),at=Zt,vt=ce,xt=Ct)},setOp:function(Zt,ce,Ct){(Mt!==Zt||Gt!==ce||le!==Ct)&&(i.stencilOp(Zt,ce,Ct),Mt=Zt,Gt=ce,le=Ct)},setLocked:function(Zt){L=Zt},setClear:function(Zt){yt!==Zt&&(i.clearStencil(Zt),yt=Zt)},reset:function(){L=!1,lt=null,at=null,vt=null,xt=null,Mt=null,Gt=null,le=null,yt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,E=null,M=null,S=null,R=null,_=null,b=new Lt(0,0,0),D=0,C=!1,I=null,U=null,Z=null,N=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,dt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec($)[1]),tt=dt>=1):$.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),tt=dt>=2);let X=null,ht={},bt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),ct=new Le().fromArray(bt),St=new Le().fromArray(Nt);function Rt(L,lt,at,vt){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(L,Mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<at;Gt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(lt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let Dt={};Dt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Vr),Ee(!1),wt(fu),_t(i.CULL_FACE),Pe(or);function _t(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function At(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Wt(L,lt){return f[L]!==lt?(i.bindFramebuffer(L,lt),f[L]=lt,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=lt),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ft(L,lt){let at=p,vt=!1;if(L){at=d.get(lt),at===void 0&&(at=[],d.set(lt,at));let xt=L.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Gt=xt.length;Mt<Gt;Mt++)at[Mt]=i.COLOR_ATTACHMENT0+Mt;at.length=xt.length,vt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,vt=!0);vt&&i.drawBuffers(at)}function oe(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let be={[cr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};be[Np]=i.MIN,be[Dp]=i.MAX;let Yt={[Fp]:i.ZERO,[$c]:i.ONE,[Up]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Gp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(L,lt,at,vt,xt,Mt,Gt,le,yt,Zt){if(L===or){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),L!==Zc){if(L!==m||Zt!==C){if((y!==cr||S!==cr)&&(i.blendEquation(i.FUNC_ADD),y=cr,S=cr),Zt)switch(L){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",L);break}else switch(L){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",L);break}E=null,M=null,R=null,_=null,b.set(0,0,0),D=0,m=L,C=Zt}return}xt=xt||lt,Mt=Mt||at,Gt=Gt||vt,(lt!==y||xt!==S)&&(i.blendEquationSeparate(be[lt],be[xt]),y=lt,S=xt),(at!==E||vt!==M||Mt!==R||Gt!==_)&&(i.blendFuncSeparate(Yt[at],Yt[vt],Yt[Mt],Yt[Gt]),E=at,M=vt,R=Mt,_=Gt),(le.equals(b)===!1||yt!==D)&&(i.blendColor(le.r,le.g,le.b,yt),b.copy(le),D=yt),m=L,C=!1}function we(L,lt){L.side===Ne?At(i.CULL_FACE):_t(i.CULL_FACE);let at=L.side===xn;lt&&(at=!at),Ee(at),L.blending===sa&&L.transparent===!1?Pe(or):Pe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let vt=L.stencilWrite;o.setTest(vt),vt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),re(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function wt(L){L!==Rp?(_t(i.CULL_FACE),L!==U&&(L===fu?i.cullFace(i.BACK):L===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),U=L}function ie(L){L!==Z&&(tt&&i.lineWidth(L),Z=L)}function re(L,lt,at){L?(_t(i.POLYGON_OFFSET_FILL),(N!==lt||J!==at)&&(N=lt,J=at,a.getReversed()&&(lt=-lt,at=-at),i.polygonOffset(lt,at))):At(i.POLYGON_OFFSET_FILL)}function de(L){L?_t(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Me(L){L===void 0&&(L=i.TEXTURE0+Q-1),X!==L&&(i.activeTexture(L),X=L)}function B(L,lt,at){at===void 0&&(X===null?at=i.TEXTURE0+Q-1:at=X);let vt=ht[at];vt===void 0&&(vt={type:void 0,texture:void 0},ht[at]=vt),(vt.type!==L||vt.texture!==lt)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(L,lt||Dt[L]),vt.type=L,vt.texture=lt)}function w(){let L=ht[X];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function V(){try{i.texSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function Y(){try{i.texSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function k(){try{i.compressedTexSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function nt(){try{i.texStorage2D(...arguments)}catch(L){te("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){te("WebGLState:",L)}}function v(){try{i.texImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function F(){try{i.texImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function it(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function K(L,lt){u[L]!==lt&&(i.pixelStorei(L,lt),u[L]=lt)}function rt(L){ct.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ct.copy(L))}function ft(L){St.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),St.copy(L))}function H(L,lt){let at=l.get(lt);at===void 0&&(at=new WeakMap,l.set(lt,at));let vt=at.get(L);vt===void 0&&(vt=i.getUniformBlockIndex(lt,L.name),i.uniformBlockBinding(lt,vt,vt),at.set(L,vt))}function W(L,lt,at){let xt=l.get(lt).get(L);c[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),c[xt]=at)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,ht={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,E=null,M=null,S=null,R=null,_=null,b=new Lt(0,0,0),D=0,C=!1,I=null,U=null,Z=null,N=null,J=null,ct.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:At,bindFramebuffer:Wt,drawBuffers:Ft,useProgram:oe,setBlending:Pe,setMaterial:we,setFlipSided:Ee,setCullFace:wt,setLineWidth:ie,setPolygonOffset:re,setScissorTest:de,activeTexture:Me,bindTexture:B,unbindTexture:w,compressedTexImage2D:j,compressedTexImage3D:G,texImage2D:v,texImage3D:F,pixelStorei:K,getParameter:it,updateUBOMapping:H,uniformBlockBinding:W,texStorage2D:nt,texStorage3D:T,texSubImage2D:V,texSubImage3D:Y,compressedTexSubImage2D:q,compressedTexSubImage3D:k,scissor:rt,viewport:ft,reset:pt}}function o1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(T=>p.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return g?new OffscreenCanvas(T,v):qr("canvas")}function y(T,v,F){let it=1,K=nt(T);if((K.width>F||K.height>F)&&(it=F/Math.max(K.width,K.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let rt=Math.floor(it*K.width),ft=Math.floor(it*K.height);f===void 0&&(f=m(rt,ft));let H=v?m(rt,ft):f;return H.width=rt,H.height=ft,H.getContext("2d").drawImage(T,0,0,rt,ft),qt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+ft+")."),H}else return"data"in T&&qt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function E(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,v,F,it,K,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=v;if(v===i.RED&&(F===i.FLOAT&&(H=i.R32F),F===i.HALF_FLOAT&&(H=i.R16F),F===i.UNSIGNED_BYTE&&(H=i.R8),F===i.UNSIGNED_SHORT&&ft&&(H=ft.R16_EXT),F===i.SHORT&&ft&&(H=ft.R16_SNORM_EXT)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(H=i.R8UI),F===i.UNSIGNED_SHORT&&(H=i.R16UI),F===i.UNSIGNED_INT&&(H=i.R32UI),F===i.BYTE&&(H=i.R8I),F===i.SHORT&&(H=i.R16I),F===i.INT&&(H=i.R32I)),v===i.RG&&(F===i.FLOAT&&(H=i.RG32F),F===i.HALF_FLOAT&&(H=i.RG16F),F===i.UNSIGNED_BYTE&&(H=i.RG8),F===i.UNSIGNED_SHORT&&ft&&(H=ft.RG16_EXT),F===i.SHORT&&ft&&(H=ft.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(H=i.RG8UI),F===i.UNSIGNED_SHORT&&(H=i.RG16UI),F===i.UNSIGNED_INT&&(H=i.RG32UI),F===i.BYTE&&(H=i.RG8I),F===i.SHORT&&(H=i.RG16I),F===i.INT&&(H=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(H=i.RGB8UI),F===i.UNSIGNED_SHORT&&(H=i.RGB16UI),F===i.UNSIGNED_INT&&(H=i.RGB32UI),F===i.BYTE&&(H=i.RGB8I),F===i.SHORT&&(H=i.RGB16I),F===i.INT&&(H=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),F===i.UNSIGNED_INT&&(H=i.RGBA32UI),F===i.BYTE&&(H=i.RGBA8I),F===i.SHORT&&(H=i.RGBA16I),F===i.INT&&(H=i.RGBA32I)),v===i.RGB&&(F===i.UNSIGNED_SHORT&&ft&&(H=ft.RGB16_EXT),F===i.SHORT&&ft&&(H=ft.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),v===i.RGBA){let W=rt?Ha:pe.getTransfer(K);F===i.FLOAT&&(H=i.RGBA32F),F===i.HALF_FLOAT&&(H=i.RGBA16F),F===i.UNSIGNED_BYTE&&(H=W===Re?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ft&&(H=ft.RGBA16_EXT),F===i.SHORT&&ft&&(H=ft.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function _(T,v){let F;return T?v===null||v===gi||v===ur?F=i.DEPTH24_STENCIL8:v===Vn?F=i.DEPTH32F_STENCIL8:v===oa&&(F=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gi||v===ur?F=i.DEPTH_COMPONENT24:v===Vn?F=i.DEPTH_COMPONENT32F:v===oa&&(F=i.DEPTH_COMPONENT16),F}function b(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==$e&&T.minFilter!==Je?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){let v=new WeakRef(T);n.get(T).__ref=v,p.add(v),x.register(T,v,v)}function C(T){let v=n.get(T).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function I(T){Z(T.target)}function U(T){N(T.target)}function Z(T){T.removeEventListener("dispose",I),C(T),Q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function N(T){T.removeEventListener("dispose",U),C(T),dt(T)}function J(){for(let T of p){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):Z(v))}p.clear(),u.clear()}function Q(T){let v=n.get(T);if(v.__webglInit===void 0)return;let F=T.source,it=d.get(F);if(it){let K=it[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&tt(T),Object.keys(it).length===0&&d.delete(F)}n.remove(T)}function tt(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let F=T.source,it=d.get(F);delete it[v.__cacheKey],a.memory.textures--}function dt(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&Z(F),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let rt=0;rt<v.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let it=T.textures;for(let K=0,rt=it.length;K<rt;K++){let ft=n.get(it[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(it[K])}n.remove(T)}let $=0;function X(){$=0}function ht(){return $}function bt(T){$=T}function Nt(){let T=$;return T>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,T}function ct(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function St(T,v){let F=n.get(T);if(T.isVideoTexture&&q(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let it=T.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(F,T,v);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function Rt(T,v){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){we(F,T,v);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Dt(T,v){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){we(F,T,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function _t(T,v){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Ee(F,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let At={[mi]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Wt={[$e]:i.NEAREST,[Qc]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},Ft={[tm]:i.NEVER,[Nu]:i.ALWAYS,[em]:i.LESS,[Iu]:i.LEQUAL,[nm]:i.EQUAL,[Lu]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function oe(T,v){if(v.type===Vn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Je||v.magFilter===aa||v.magFilter===hr||v.magFilter===Fn||v.minFilter===Je||v.minFilter===aa||v.minFilter===hr||v.minFilter===Fn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,At[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,At[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,At[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Wt[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Wt[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ft[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==hr&&v.minFilter!==Fn||v.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function be(T,v){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",I),D(v));let it=v.source,K=d.get(it);K===void 0&&(K={},d.set(it,K));let rt=ct(v);if(rt!==T.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[rt].usedTimes++;let ft=K[T.__cacheKey];ft!==void 0&&(K[T.__cacheKey].usedTimes--,ft.usedTimes===0&&tt(v)),T.__cacheKey=rt,T.__webglTexture=K[rt].texture}return F}function Yt(T,v,F){return Math.floor(Math.floor(T/F)/v)}function Pe(T,v,F,it){let rt=T.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,F,it,v.data);else{rt.sort((L,lt)=>L.start-lt.start);let ft=0;for(let L=1;L<rt.length;L++){let lt=rt[ft],at=rt[L],vt=lt.start+lt.count,xt=Yt(at.start,v.width,4),Mt=Yt(lt.start,v.width,4);at.start<=vt+1&&xt===Mt&&Yt(at.start+at.count-1,v.width,4)===xt?lt.count=Math.max(lt.count,at.start+at.count-lt.start):(++ft,rt[ft]=at)}rt.length=ft+1;let H=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let L=0,lt=rt.length;L<lt;L++){let at=rt[L],vt=Math.floor(at.start/4),xt=Math.ceil(at.count/4),Mt=vt%v.width,Gt=Math.floor(vt/v.width),le=xt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Gt,le,yt,F,it,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,H),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function we(T,v,F){let it=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=i.TEXTURE_3D);let K=be(T,v),rt=v.source;e.bindTexture(it,T.__webglTexture,i.TEXTURE0+F);let ft=n.get(rt);if(rt.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let yt=pe.getPrimaries(pe.workingColorSpace),Zt=v.colorSpace===rs?null:pe.getPrimaries(v.colorSpace),ce=v.colorSpace===rs||yt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let W=y(v.image,!1,s.maxTextureSize);W=k(v,W);let pt=r.convert(v.format,v.colorSpace),L=r.convert(v.type),lt=R(v.internalFormat,pt,L,v.normalized,v.colorSpace,v.isVideoTexture);oe(it,v);let at,vt=v.mipmaps,xt=v.isVideoTexture!==!0,Mt=ft.__version===void 0||K===!0,Gt=rt.dataReady,le=b(v,W);if(v.isDepthTexture)lt=_(v.format===ss,v.type),Mt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,lt,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,lt,W.width,W.height,0,pt,L,null));else if(v.isDataTexture)if(vt.length>0){xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,le,lt,vt[0].width,vt[0].height);for(let yt=0,Zt=vt.length;yt<Zt;yt++)at=vt[yt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,L,at.data):e.texImage2D(i.TEXTURE_2D,yt,lt,at.width,at.height,0,pt,L,at.data);v.generateMipmaps=!1}else xt?(Mt&&e.texStorage2D(i.TEXTURE_2D,le,lt,W.width,W.height),Gt&&Pe(v,W,pt,L)):e.texImage2D(i.TEXTURE_2D,0,lt,W.width,W.height,0,pt,L,W.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,lt,vt[0].width,vt[0].height,W.depth);for(let yt=0,Zt=vt.length;yt<Zt;yt++)if(at=vt[yt],v.format!==Jn)if(pt!==null)if(xt){if(Gt)if(v.layerUpdates.size>0){let ce=Wu(at.width,at.height,v.format,v.type);for(let Ct of v.layerUpdates){let Ie=at.data.subarray(Ct*ce/at.data.BYTES_PER_ELEMENT,(Ct+1)*ce/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Ct,at.width,at.height,1,pt,Ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,W.depth,pt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,lt,at.width,at.height,W.depth,0,at.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,W.depth,pt,L,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,lt,at.width,at.height,W.depth,0,pt,L,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,le,lt,vt[0].width,vt[0].height);for(let yt=0,Zt=vt.length;yt<Zt;yt++)at=vt[yt],v.format!==Jn?pt!==null?xt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,lt,at.width,at.height,0,at.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,L,at.data):e.texImage2D(i.TEXTURE_2D,yt,lt,at.width,at.height,0,pt,L,at.data)}else if(v.isDataArrayTexture)if(xt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,lt,W.width,W.height,W.depth),Gt)if(v.layerUpdates.size>0){let yt=Wu(W.width,W.height,v.format,v.type);for(let Zt of v.layerUpdates){let ce=W.data.subarray(Zt*yt/W.data.BYTES_PER_ELEMENT,(Zt+1)*yt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,W.width,W.height,1,pt,L,ce)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,pt,L,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,W.width,W.height,W.depth,0,pt,L,W.data);else if(v.isData3DTexture)xt?(Mt&&e.texStorage3D(i.TEXTURE_3D,le,lt,W.width,W.height,W.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,pt,L,W.data)):e.texImage3D(i.TEXTURE_3D,0,lt,W.width,W.height,W.depth,0,pt,L,W.data);else if(v.isFramebufferTexture){if(Mt)if(xt)e.texStorage2D(i.TEXTURE_2D,le,lt,W.width,W.height);else{let yt=W.width,Zt=W.height;for(let ce=0;ce<le;ce++)e.texImage2D(i.TEXTURE_2D,ce,lt,yt,Zt,0,pt,L,null),yt>>=1,Zt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),W.parentNode!==yt){yt.appendChild(W),u.add(v),yt.onpaint=Zt=>{let ce=Zt.changedElements;for(let Ct of u)ce.includes(Ct.image)&&(Ct.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let ce=i.RGBA,Ct=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Ct,Ie,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(xt&&Mt){let yt=nt(vt[0]);e.texStorage2D(i.TEXTURE_2D,le,lt,yt.width,yt.height)}for(let yt=0,Zt=vt.length;yt<Zt;yt++)at=vt[yt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt,L,at):e.texImage2D(i.TEXTURE_2D,yt,lt,pt,L,at);v.generateMipmaps=!1}else if(xt){if(Mt){let yt=nt(W);e.texStorage2D(i.TEXTURE_2D,le,lt,yt.width,yt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,L,W)}else e.texImage2D(i.TEXTURE_2D,0,lt,pt,L,W);E(v)&&v.mipmapsAutoUpdate===!0&&M(it),ft.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ee(T,v,F){if(v.image.length!==6)return;let it=be(T,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let rt=n.get(K);if(K.version!==rt.__version||it===!0){e.activeTexture(i.TEXTURE0+F);let ft=pe.getPrimaries(pe.workingColorSpace),H=v.colorSpace===rs?null:pe.getPrimaries(v.colorSpace),W=v.colorSpace===rs||ft===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,L=v.image[0]&&v.image[0].isDataTexture,lt=[];for(let Ct=0;Ct<6;Ct++)!pt&&!L?lt[Ct]=y(v.image[Ct],!0,s.maxCubemapSize):lt[Ct]=L?v.image[Ct].image:v.image[Ct],lt[Ct]=k(v,lt[Ct]);let at=lt[0],vt=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),Mt=R(v.internalFormat,vt,xt,v.normalized,v.colorSpace),Gt=v.isVideoTexture!==!0,le=rt.__version===void 0||it===!0,yt=K.dataReady,Zt=b(v,at);oe(i.TEXTURE_CUBE_MAP,v);let ce;if(v.isDepthTexture){if(Mt=_(v.format===ss,v.type),le)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,at.width,at.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,at.width,at.height,0,vt,xt,null)}else if(pt){Gt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Mt,at.width,at.height);for(let Ct=0;Ct<6;Ct++){ce=lt[Ct].mipmaps;for(let Ie=0;Ie<ce.length;Ie++){let ln=ce[Ie];v.format!==Jn?vt!==null?Gt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie,0,0,ln.width,ln.height,vt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie,Mt,ln.width,ln.height,0,ln.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie,0,0,ln.width,ln.height,vt,xt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie,Mt,ln.width,ln.height,0,vt,xt,ln.data)}}}else{if(ce=v.mipmaps,Gt&&le){ce.length>0&&Zt++;let Ct=nt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(L){Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,lt[Ct].width,lt[Ct].height,vt,xt,lt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,lt[Ct].width,lt[Ct].height,0,vt,xt,lt[Ct].data);for(let Ie=0;Ie<ce.length;Ie++){let ls=ce[Ie].image[Ct].image;Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie+1,0,0,ls.width,ls.height,vt,xt,ls.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie+1,Mt,ls.width,ls.height,0,vt,xt,ls.data)}}else{Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,vt,xt,lt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,vt,xt,lt[Ct]);for(let Ie=0;Ie<ce.length;Ie++){let ln=ce[Ie];Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie+1,0,0,vt,xt,ln.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ie+1,Mt,vt,xt,ln.image[Ct])}}}E(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function wt(T,v,F,it,K,rt){let ft=r.convert(F.format,F.colorSpace),H=r.convert(F.type),W=R(F.internalFormat,ft,H,F.normalized,F.colorSpace),pt=n.get(v),L=n.get(F);if(L.__renderTarget=v,!pt.__hasExternalTextures){let lt=Math.max(1,v.width>>rt),at=Math.max(1,v.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,W,lt,at,v.depth,0,ft,H,null):e.texImage2D(K,rt,W,lt,at,0,ft,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Y(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,K,L.__webglTexture,0,V(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,K,L.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(T,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let it=v.depthTexture,K=it&&it.isDepthTexture?it.type:null,rt=_(v.stencilBuffer,K),ft=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(v),rt,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,T)}else{let it=v.textures;for(let K=0;K<it.length;K++){let rt=it[K],ft=r.convert(rt.format,rt.colorSpace),H=r.convert(rt.type),W=R(rt.internalFormat,ft,H,rt.normalized,rt.colorSpace);Y(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(v),W,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(v),W,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,W,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(T,v,F){let it=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let rt=it?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),it?_t(v.depthTexture,0):St(v.depthTexture,0);let ft=K.__webglTexture,H=V(v),W=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,pt=v.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ki)Y(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,ft,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,ft,0);else if(v.depthTexture.format===ss)Y(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,ft,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(T){let v=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",K)};it.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=it}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let it=0;it<6;it++)re(v.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?re(v.__webglFramebuffer[0],T,0):re(v.__webglFramebuffer,T,0);else if(F){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=i.createRenderbuffer(),ie(v.__webglDepthbuffer[it],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ie(v.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(T,v,F){let it=n.get(T);v!==void 0&&wt(it.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&de(T)}function B(T){let v=T.texture,F=n.get(T),it=n.get(v);T.addEventListener("dispose",U),D(T);let K=T.textures,rt=T.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=v.version,a.memory.textures++),rt){F.__webglFramebuffer=[];for(let H=0;H<6;H++)if(v.mipmaps.length>0){F.__webglFramebuffer[H]=[];for(let W=0;W<v.mipmaps.length;W++)F.__webglFramebuffer[H][W]=i.createFramebuffer()}else F.__webglFramebuffer[H]=i.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let H=0;H<v.mipmaps.length;H++)F.__webglFramebuffer[H]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ft)for(let H=0,W=K.length;H<W;H++){let pt=n.get(K[H]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Y(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let H=0;H<K.length;H++){let W=K[H];F.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let pt=r.convert(W.format,W.colorSpace),L=r.convert(W.type),lt=R(W.internalFormat,pt,L,W.normalized,W.colorSpace,T.isXRRenderTarget===!0),at=V(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,F.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),oe(i.TEXTURE_CUBE_MAP,v);for(let H=0;H<6;H++)if(v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)wt(F.__webglFramebuffer[H][W],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,W);else wt(F.__webglFramebuffer[H],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);E(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let H=0,W=K.length;H<W;H++){let pt=K[H],L=n.get(pt),lt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,L.__webglTexture),oe(lt,pt),wt(F.__webglFramebuffer,T,pt,i.COLOR_ATTACHMENT0+H,lt,0),E(pt)&&M(lt)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(H=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,it.__webglTexture),oe(H,v),v.mipmaps.length>0)for(let W=0;W<v.mipmaps.length;W++)wt(F.__webglFramebuffer[W],T,v,i.COLOR_ATTACHMENT0,H,W);else wt(F.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,H,0);E(v)?M(H):v.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&de(T)}function w(T){let v=T.textures;for(let F=0,it=v.length;F<it;F++){let K=v[F];if(E(K)&&K.mipmapsAutoUpdate===!0){let rt=S(T),ft=n.get(K).__webglTexture;e.bindTexture(rt,ft),M(rt),e.unbindTexture()}}}let j=[];function G(T){if(T.samples>0){if(Y(T)===!1){let v=T.textures,F=T.width,it=T.height,K=i.COLOR_BUFFER_BIT,rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(T),H=v.length>1;if(H)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);let L=n.get(v[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,F,it,0,0,F,it,K,i.NEAREST),c===!0&&(j.length=0,j.push(i.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&j.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);let L=n.get(v[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function V(T){return Math.min(s.maxSamples,T.samples)}function Y(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function q(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function k(T,v){let F=T.colorSpace,it=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Cn&&F!==rs&&(pe.getTransfer(F)===Re?(it!==Jn||K!==Un)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",F)),v}function nt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Nt,this.resetTextureUnits=X,this.getTextureUnits=ht,this.setTextureUnits=bt,this.setTexture2D=St,this.setTexture2DArray=Rt,this.setTexture3D=Dt,this.setTextureCube=_t,this.rebindTextures=Me,this.setupRenderTarget=B,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Y,this.dispose=J}function c1(i,t){function e(n,s=rs){let r,a=pe.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Cu)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===go||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Fl||n===xo||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:l1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Qu,m={},y=e.getContextAttributes(),E=null,M=null,S=[],R=[],_=new $t,b=null,D=null,C=new rn;C.viewport=new Le;let I=new rn;I.viewport=new Le;let U=[C,I],Z=new Kc,N=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let St=S[ct];return St===void 0&&(St=new $r,S[ct]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ct){let St=S[ct];return St===void 0&&(St=new $r,S[ct]=St),St.getGripSpace()},this.getHand=function(ct){let St=S[ct];return St===void 0&&(St=new $r,S[ct]=St),St.getHandSpace()};function Q(ct){let St=R.indexOf(ct.inputSource);if(St===-1)return;let Rt=S[St];Rt!==void 0&&(Rt.update(ct.inputSource,ct.frame,l||a),Rt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function tt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",dt);for(let ct=0;ct<S.length;ct++){let St=R[ct];St!==null&&(R[ct]=null,S[ct].disconnect(St))}N=null,J=null,g.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(E),d=null,f=null,u=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),D!==null){let ct=D.camera;ct.fov=D.fov,ct.zoom=D.zoom,ct.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Dt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=y.stencil?ss:Ki,Dt=y.stencil?ur:gi);let At={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new kn(f.textureWidth,f.textureHeight,{format:Jn,type:Un,depthTexture:new Ji(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new kn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function dt(ct){for(let St=0;St<ct.removed.length;St++){let Rt=ct.removed[St],Dt=R.indexOf(Rt);Dt>=0&&(R[Dt]=null,S[Dt].disconnect(Rt))}for(let St=0;St<ct.added.length;St++){let Rt=ct.added[St],Dt=R.indexOf(Rt);if(Dt===-1){for(let At=0;At<S.length;At++)if(At>=R.length){R.push(Rt),Dt=At;break}else if(R[At]===null){R[At]=Rt,Dt=At;break}if(Dt===-1)break}let _t=S[Dt];_t&&_t.connect(Rt)}}function $(ct,St){St===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(St.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let St=ct.near,Rt=ct.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),Z.near=I.near=C.near=St,Z.far=I.far=C.far=Rt,(N!==Z.near||J!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),N=Z.near,J=Z.far),Z.layers.mask=ct.layers.mask|6,C.layers.mask=Z.layers.mask&-5,I.layers.mask=Z.layers.mask&-3;let Dt=ct.parent,_t=Z.cameras;$(Z,Dt);for(let At=0;At<_t.length;At++)$(_t[At],Dt);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&ct.isPerspectiveCamera&&(D={camera:ct,fov:ct.fov,zoom:ct.zoom}),X(ct,Z,Dt)};function X(ct,St,Rt){Rt===null?ct.matrix.copy(St.matrixWorld):(ct.matrix.copy(Rt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(St.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Ks*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ct){c=ct,f!==null&&(f.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(ct){return m[ct]};let ht=null;function bt(ct,St){if(h=St.getViewerPose(l||a),p=St,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;Rt.length!==Z.cameras.length&&(Z.cameras.length=0,Dt=!0);for(let Ft=0;Ft<Rt.length;Ft++){let oe=Rt[Ft],be=null;if(d!==null)be=d.getViewport(oe);else{let Pe=u.getViewSubImage(f,oe);be=Pe.viewport,Ft===0&&(t.setRenderTargetTextures(M,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(M))}let Yt=U[Ft];Yt===void 0&&(Yt=new rn,Yt.layers.enable(Ft),Yt.viewport=new Le,U[Ft]=Yt),Yt.matrix.fromArray(oe.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(oe.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(be.x,be.y,be.width,be.height),Ft===0&&(Z.matrix.copy(Yt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Dt===!0&&Z.cameras.push(Yt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ft=u.getDepthInformation(Rt[0]);Ft&&Ft.isValid&&Ft.texture&&g.init(Ft,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<Rt.length;Ft++){let oe=Rt[Ft].camera;if(oe){let be=m[oe];be||(be=new $a,m[oe]=be);let Yt=u.getCameraImage(oe);be.sourceTexture=Yt}}}}for(let Rt=0;Rt<S.length;Rt++){let Dt=R[Rt],_t=S[Rt];Dt!==null&&_t!==void 0&&_t.update(Dt,St,l||a)}ht&&ht(ct,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),p=null}let Nt=new Dm;Nt.setAnimationLoop(bt),this.setAnimationLoop=function(ct){ht=ct},this.dispose=function(){}}},u1=new Vt,Wm=new ne;Wm.set(-1,0,0,0,1,0,0,0,1);function f1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,E):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,M=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d1(i,t,e,n){let s={},r={};function a(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let S=E.program;n.updateUBOMapping(y,S);let R=t.render.frame;r[y.id]!==R&&(l(y),r[y.id]=R)}function c(y){let E=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,_=M.length;R<_;R++){let b=M[R];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],R,D,S);else h(b,R,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,M,S){if(f(y,E,M,S)===!0){let R=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let C=_[D],I=x(C,!0);u(C,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}function u(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function f(y,E,M,S){let R=y.value,_=E+"_"+M;if(Array.isArray(R)){S[_]===void 0&&(S[_]=[]);let b=S[_],D=!1;for(let C=0;C<R.length;C++)d(R[C],b,C)===!0&&(D=!0);return D}return d(R,S,_)}function d(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let S=E[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let E=y.uniforms,M=0,S=16;for(let _=0,b=E.length;_<b;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,I=D.length;C<I;C++){let U=D[C],Z=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(E[_])||Array.isArray(U.value),J=M;for(let tt=0,dt=Z.length;tt<dt;tt++){let $=Z[tt],X=x($,N),ht=M%S,bt=ht%X.boundary,Nt=ht+bt;M+=bt,Nt!==0&&S-Nt<X.storage&&(M+=S-Nt),tt===0&&(J=M),M+=X.storage}let Q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Q((M-J)/Float32Array.BYTES_PER_ELEMENT),U.__offset=J}}let R=M%S;return R>0&&(M+=S-R),y.__size=M,y.__cache={},this}function x(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let E=y.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function m1(){return Di===null&&(Di=new ys(p1,16,16,Es,xi),Di.name="DFG_LUT",Di.minFilter=Je,Di.magFilter=Je,Di.wrapS=In,Di.wrapT=In,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Gl=class{constructor(t={}){let{canvas:e=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([al,rl,sl]),m=new Set([Un,gi,oa,ur,el,nl]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,R=null,_=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,U=null,Z=null,N=null,J=null;this._outputColorSpace=Ye;let Q=0,tt=0,dt=null,$=-1,X=null,ht=new Le,bt=new Le,Nt=null,ct=new Lt(0),St=0,Rt=e.width,Dt=e.height,_t=1,At=null,Wt=null,Ft=new Le(0,0,Rt,Dt),oe=new Le(0,0,Rt,Dt),be=!1,Yt=new vs,Pe=new Dc,we=!1,Ee=!1,wt=new Vt,ie=new O,re=new Le,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function B(){return dt===null?_t:1}let w=n;function j(A,z){return e.getContext(A,z)}let G,V,Y,q,k,nt,T,v,F,it,K,rt,ft,H,W,pt,L,lt,at,vt,xt,Mt,Gt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),w===null){let z="webgl2";if(w=j(z,A),w===null)throw j(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),te("WebGLRenderer: "+A.message),A}function le(){G=new Tv(w),G.init(),xt=new c1(w,G),V=new mv(w,G,t,xt),Y=new a1(w,G),V.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),Z=w.createFramebuffer(),N=w.createFramebuffer(),J=w.createFramebuffer(),q=new Cv(w),k=new qM,nt=new o1(w,G,Y,k,V,xt,q),T=new Ev(C),v=new Ix(w),Mt=new dv(w,v),F=new Av(w,v,q,Mt),it=new Iv(w,F,v,Mt,q),lt=new Pv(w,V,nt),W=new gv(k),K=new XM(C,T,G,V,Mt,W),rt=new f1(C,k),ft=new KM,H=new t1(G),L=new fv(C,T,Y,it,p,c),pt=new r1(C,it,V),Gt=new d1(w,q,V,Y),at=new pv(w,G,q),vt=new Rv(w,G,q),q.programs=K.programs,C.capabilities=V,C.extensions=G,C.properties=k,C.renderLists=ft,C.shadowMap=pt,C.state=Y,C.info=q}x!==Un&&(D=new Nv(x,e.width,e.height,o,s,r));let yt=new tf(C,w);this.xr=yt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let A=G.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=G.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A!==void 0&&(_t=A,this.setSize(Rt,Dt,!1))},this.getSize=function(A){return A.set(Rt,Dt)},this.setSize=function(A,z,ot=!0){if(yt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,Dt=z,e.width=Math.floor(A*_t),e.height=Math.floor(z*_t),ot===!0&&(e.style.width=A+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Rt*_t,Dt*_t).floor()},this.setDrawingBufferSize=function(A,z,ot){Rt=A,Dt=z,_t=ot,e.width=Math.floor(A*ot),e.height=Math.floor(z*ot),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(x===Un){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ht)},this.getViewport=function(A){return A.copy(Ft)},this.setViewport=function(A,z,ot,et){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,z,ot,et),Y.viewport(ht.copy(Ft).multiplyScalar(B()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,z,ot,et){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,z,ot,et),Y.scissor(bt.copy(oe).multiplyScalar(B()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){Y.setScissorTest(be=A)},this.setOpaqueSort=function(A){At=A},this.setTransparentSort=function(A){Wt=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,ot=!0){let et=0;if(A){let st=!1;if(dt!==null){let Tt=dt.texture.format;st=g.has(Tt)}if(st){let Tt=dt.texture.type,Ut=m.has(Tt),Et=L.getClearColor(),It=L.getClearAlpha(),Xt=Et.r,se=Et.g,_e=Et.b;Ut?(y[0]=Xt,y[1]=se,y[2]=_e,y[3]=It,w.clearBufferuiv(w.COLOR,0,y)):(E[0]=Xt,E[1]=se,E[2]=_e,E[3]=It,w.clearBufferiv(w.COLOR,0,E))}else et|=w.COLOR_BUFFER_BIT}z&&(et|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&w.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),L.dispose(),ft.dispose(),H.dispose(),nt.dispose(),k.dispose(),T.dispose(),it.dispose(),F.dispose(),Mt.dispose(),Gt.dispose(),K.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Md),yt.removeEventListener("sessionend",bd),Os.stop()};function Zt(A){A.preventDefault(),Ga("WebGLRenderer: Context Lost."),I=!0}function ce(){Ga("WebGLRenderer: Context Restored."),I=!1;let A=q.autoReset,z=pt.enabled,ot=pt.autoUpdate,et=pt.needsUpdate,st=pt.type;le(),q.autoReset=A,pt.enabled=z,pt.autoUpdate=ot,pt.needsUpdate=et,pt.type=st}function Ct(A){te("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ie(A){let z=A.target;z.removeEventListener("dispose",Ie),ln(z)}function ln(A){ls(A),k.remove(A)}function ls(A){let z=k.get(A).programs;z!==void 0&&(z.forEach(function(ot){K.releaseProgram(ot)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,ot,et,st,Tt){z===null&&(z=de);let Ut=st.isMesh&&st.matrixWorld.determinantAffine()<0,Et=vg(A,z,ot,et,st);Y.setMaterial(et,Ut);let It=ot.index,Xt=1;if(et.wireframe===!0){if(It=F.getWireframeAttribute(ot),It===void 0)return;Xt=2}let se=ot.drawRange,_e=ot.attributes.position,Ot=se.start*Xt,ye=(se.start+se.count)*Xt;Tt!==null&&(Ot=Math.max(Ot,Tt.start*Xt),ye=Math.min(ye,(Tt.start+Tt.count)*Xt)),It!==null?(Ot=Math.max(Ot,0),ye=Math.min(ye,It.count)):_e!=null&&(Ot=Math.max(Ot,0),ye=Math.min(ye,_e.count));let tn=ye-Ot;if(tn<0||tn===1/0)return;Mt.setup(st,et,Et,ot,It);let Oe,De=at;if(It!==null&&(Oe=v.get(It),De=vt,De.setIndex(Oe)),st.isMesh)et.wireframe===!0?(Y.setLineWidth(et.wireframeLinewidth*B()),De.setMode(w.LINES)):De.setMode(w.TRIANGLES);else if(st.isLine){let yn=et.linewidth;yn===void 0&&(yn=1),Y.setLineWidth(yn*B()),st.isLineSegments?De.setMode(w.LINES):st.isLineLoop?De.setMode(w.LINE_LOOP):De.setMode(w.LINE_STRIP)}else st.isPoints?De.setMode(w.POINTS):st.isSprite&&De.setMode(w.TRIANGLES);if(st.isBatchedMesh)if(G.get("WEBGL_multi_draw"))De.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let yn=st._multiDrawStarts,zt=st._multiDrawCounts,An=st._multiDrawCount,Te=It?v.get(It).bytesPerElement:1,zs=k.get(et).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)zs.setValue(w,"_gl_DrawID",vn),De.render(yn[vn]/Te,zt[vn])}else if(st.isInstancedMesh)De.renderInstances(Ot,tn,st.count);else if(ot.isInstancedBufferGeometry){let yn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,zt=Math.min(ot.instanceCount,yn);De.renderInstances(Ot,tn,zt)}else De.render(Ot,tn)};function vd(A,z,ot,et){U!==null&&A.isNodeMaterial&&U.setObject(et,A),we===!0&&W.setState(A,ot,!1),A.transparent===!0&&A.side===Ne&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Ca(A,z,et),A.side=$n,A.needsUpdate=!0,Ca(A,z,et),A.side=Ne):Ca(A,z,et)}this.compile=function(A,z,ot=null){ot===null&&(ot=A),U!==null&&U.renderStart(A,z,ot),R=H.get(ot),R.init(z),b.push(R),ot.traverseVisible(function(st){st.isLight&&st.layers.test(z.layers)&&(R.pushLight(st),st.castShadow&&R.pushShadow(st))}),A!==ot&&A.traverseVisible(function(st){st.isLight&&st.layers.test(z.layers)&&(R.pushLight(st),st.castShadow&&R.pushShadow(st))}),R.setupLights(),U!==null&&U.updateLights(R.state.lightsArray),Ee=this.localClippingEnabled,we=W.init(this.clippingPlanes,Ee),we===!0&&W.setGlobalState(this.clippingPlanes,z),U!==null&&pt.render(R.state.shadowsArray,ot,z);let et=new Set;return A.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Tt=st.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let Et=Tt[Ut];vd(Et,ot,z,st),et.add(Et)}else vd(Tt,ot,z,st),et.add(Tt)}),R=b.pop(),U!==null&&U.renderEnd(),et},this.compileAsync=function(A,z,ot=null){let et=this.compile(A,z,ot);return new Promise(st=>{function Tt(){if(et.forEach(function(Ut){let It=k.get(Ut).currentProgram;(It===void 0||It.isReady())&&et.delete(Ut)}),et.size===0){st(A);return}setTimeout(Tt,10)}G.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let bh=null;function _g(A){bh&&bh(A)}function Md(){Os.stop()}function bd(){Os.start()}let Os=new Dm;Os.setAnimationLoop(_g),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(A){bh=A,yt.setAnimationLoop(A),A===null?Os.stop():Os.start()},yt.addEventListener("sessionstart",Md),yt.addEventListener("sessionend",bd),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(A,z);let ot=yt.enabled===!0&&yt.isPresenting===!0,et=D!==null&&(dt===null||ot)&&D.begin(C,dt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,dt),R=H.get(A,b.length),R.init(z),R.state.textureUnits=nt.getTextureUnits(),b.push(R),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Pe.setFromArrayCamera(z):Yt.setFromProjectionMatrix(wt,Zn,z.reversedDepth),Ee=this.localClippingEnabled,we=W.init(this.clippingPlanes,Ee),S=ft.get(A,_.length),S.init(),_.push(S),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&Sh(Ut,z,-1/0,C.sortObjects)}Sh(A,z,0,C.sortObjects),S.finish(),U!==null&&U.updateLights(R.state.lightsArray),C.sortObjects===!0&&S.sort(At,Wt),Me=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Me&&L.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&W.beginShadows();let st=R.state.shadowsArray;if(pt.render(st,A,z),we===!0&&W.endShadows(),(et&&D.hasRenderPass())===!1){let Ut=S.opaque,Et=S.transmissive;if(R.setupLights(),z.isArrayCamera){let It=z.cameras;if(Et.length>0)for(let Xt=0,se=It.length;Xt<se;Xt++){let _e=It[Xt];wd(Ut,Et,A,_e)}Me&&L.render(A);for(let Xt=0,se=It.length;Xt<se;Xt++){let _e=It[Xt];Sd(S,A,_e,_e.viewport)}}else Et.length>0&&wd(Ut,Et,A,z),Me&&L.render(A),Sd(S,A,z)}dt!==null&&tt===0&&(nt.updateMultisampleRenderTarget(dt),nt.updateRenderTargetMipmap(dt)),et&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),Mt.resetDefaultState(),$=-1,X=null,b.pop(),b.length>0?(R=b[b.length-1],nt.setTextureUnits(R.state.textureUnits),we===!0&&W.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,U!==null&&U.renderEnd()};function Sh(A,z,ot,et){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Ut=z.isArrayCamera?Pe:Yt;if(!A.frustumCulled||A.intersectsFrustum(Ut)){et&&re.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let Et=it.update(A),It=A.material;It.visible&&S.push(A,Et,It,ot,re.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=z.isArrayCamera?Pe:Yt;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let Et=it.update(A),It=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),re.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),re.copy(Et.boundingSphere.center)),re.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Xt=Et.groups;for(let se=0,_e=Xt.length;se<_e;se++){let Ot=Xt[se],ye=It[Ot.materialIndex];ye&&ye.visible&&S.push(A,Et,ye,ot,re.z,Ot,z)}}else It.visible&&S.push(A,Et,It,ot,re.z,null,z)}}}let Tt=A.children;for(let Ut=0,Et=Tt.length;Ut<Et;Ut++)Sh(Tt[Ut],z,ot,et)}function Sd(A,z,ot,et){let{opaque:st,transmissive:Tt,transparent:Ut}=A;R.setupLightsView(ot),we===!0&&W.setGlobalState(C.clippingPlanes,ot),et&&Y.viewport(ht.copy(et)),st.length>0&&qo(st,z,ot),Tt.length>0&&qo(Tt,z,ot),Ut.length>0&&qo(Ut,z,ot),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function wd(A,z,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[et.id]===void 0){let Ot=G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[et.id]=new kn(1,1,{generateMipmaps:!0,type:Ot?xi:Un,minFilter:Fn,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Tt=R.state.transmissionRenderTarget[et.id],Ut=et.viewport||ht;Tt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),It=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(ct),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),Me&&L.render(ot);let se=C.toneMapping;C.toneMapping=Li;let _e=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),R.setupLightsView(et),we===!0&&W.setGlobalState(C.clippingPlanes,et),qo(A,ot,et),nt.updateMultisampleRenderTarget(Tt),nt.updateRenderTargetMipmap(Tt),G.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ye=0,tn=z.length;ye<tn;ye++){let Oe=z[ye],{object:De,geometry:yn,material:zt,group:An}=Oe;if(zt.side===Ne&&De.layers.test(et.layers)){let Te=zt.side;zt.side=xn,zt.needsUpdate=!0,Ed(De,ot,et,yn,zt,An),zt.side=Te,zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(nt.updateMultisampleRenderTarget(Tt),nt.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,It,Xt),C.setClearColor(ct,St),_e!==void 0&&(et.viewport=_e),C.toneMapping=se}function qo(A,z,ot){let et=z.isScene===!0?z.overrideMaterial:null;for(let st=0,Tt=A.length;st<Tt;st++){let Ut=A[st],{object:Et,geometry:It,group:Xt}=Ut,se=Ut.material;se.allowOverride===!0&&et!==null&&(se=et),Et.layers.test(ot.layers)&&Ed(Et,z,ot,It,se,Xt)}}function Ed(A,z,ot,et,st,Tt){U!==null&&st.isNodeMaterial&&U.setObject(A,st),A.onBeforeRender(C,z,ot,et,st,Tt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),st.onBeforeRender(C,z,ot,et,A,Tt),st.transparent===!0&&st.side===Ne&&st.forceSinglePass===!1?(st.side=xn,st.needsUpdate=!0,C.renderBufferDirect(ot,z,et,st,A,Tt),st.side=$n,st.needsUpdate=!0,C.renderBufferDirect(ot,z,et,st,A,Tt),st.side=Ne):C.renderBufferDirect(ot,z,et,st,A,Tt),A.onAfterRender(C,z,ot,et,st,Tt)}function Td(A){let z=0;for(let ot of A)ot.texture!==null&&z++;return z}function Ca(A,z,ot){z.isScene!==!0&&(z=de);let et=k.get(A),st=R.state.lights,Tt=R.state.shadowsArray,Ut=st.state.version,Et=K.getParameters(A,st.state,Tt,z,ot,R.state.lightProbeGridArray),It=K.getProgramCacheKey(Et),Xt=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,et.fog=z.fog;let se=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=T.get(A.envMap||et.environment,se),et.envMapRotation=et.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",Ie),Xt=new Map,et.programs=Xt,et.programVariants=new Map);let _e=Xt.get(It);if(_e!==void 0){if(et.currentProgram===_e&&et.lightsStateVersion===Ut)return Rd(A,Et),_e}else Et.uniforms=K.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,ot,Et),A.onBeforeCompile(Et,C),_e=K.acquireProgram(Et,It),Xt.set(It,_e),et.uniforms=Et.uniforms;let Ot=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=W.uniform),Rd(A,Et),et.needsLights=bg(A),et.lightsStateVersion=Ut,et.needsLights&&(Ot.ambientLightColor.value=st.state.ambient,Ot.lightProbe.value=st.state.probe,Ot.sunLights.value=st.state.sun,Ot.sunLightShadows.value=st.state.sunShadow,Ot.directionalLights.value=st.state.directional,Ot.directionalLightShadows.value=st.state.directionalShadow,Ot.spotLights.value=st.state.spot,Ot.spotLightShadows.value=st.state.spotShadow,Ot.rectAreaLights.value=st.state.rectArea,Ot.ltc_1.value=st.state.rectAreaLTC1,Ot.ltc_2.value=st.state.rectAreaLTC2,Ot.pointLights.value=st.state.point,Ot.pointLightShadows.value=st.state.pointShadow,Ot.hemisphereLights.value=st.state.hemi,Ot.sunShadowMatrix.value=st.state.sunShadowMatrix,Ot.sunShadowCascade.value=st.state.sunShadowCascade,Ot.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Ot.spotLightMatrix.value=st.state.spotLightMatrix,Ot.spotLightMap.value=st.state.spotLightMap,Ot.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=Td(R.state.lightProbeGridArray),et.currentProgram=_e,et.uniformsList=null,_e}function yg(A,z,ot,et,st){let Tt=k.get(A),Ut=Tt.currentProgram.id+","+et+","+st,Et=Tt.programVariants.get(Ut);return Et===void 0?(Et=Ca(A,z,ot),Tt.programVariants.set(Ut,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=et,Tt.toneMapping=st),Et}function Ad(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=la.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Rd(A,z){let ot=k.get(A);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function vg(A,z,ot,et,st){z.isScene!==!0&&(z=de),nt.resetTextureUnits();let Tt=z.fog,Ut=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?z.environment:null,Et=dt===null?C.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:pe.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Xt=T.get(et.envMap||Ut,It),se=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,_e=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!ot.morphAttributes.position,ye=!!ot.morphAttributes.normal,tn=!!ot.morphAttributes.color,Oe=Li;et.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Oe=C.toneMapping);let De=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,yn=De!==void 0?De.length:0,zt=k.get(et),An=R.state.lights;if(we===!0&&(Ee===!0||A!==X)){let We=A===X&&et.id===$;W.setState(et,A,We)}let Te=!1,zs=!1;et.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==An.state.version||st.isBatchedMesh&&zt.batching===!1||!st.isBatchedMesh&&zt.batching===!0||st.isBatchedMesh&&zt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&zt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&zt.instancing===!1||!st.isInstancedMesh&&zt.instancing===!0||st.isSkinnedMesh&&zt.skinning===!1||!st.isSkinnedMesh&&zt.skinning===!0||st.isInstancedMesh&&zt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&zt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&zt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&zt.instancingMorph===!1&&st.morphTexture!==null||zt.envMap!==Xt||et.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==W.numPlanes||zt.numIntersection!==W.numIntersection)||zt.vertexAlphas!==se||zt.vertexTangents!==_e||zt.morphTargets!==Ot||zt.morphNormals!==ye||zt.morphColors!==tn||zt.morphTargetsCount!==yn||zt.numLightProbeGrids!==Td(R.state.lightProbeGridArray)?Te=!0:(zt.outputColorSpace!==Et||zt.toneMapping!==Oe)&&(zs=!0):(Te=!0,zt.__version=et.version);let vn=zt.currentProgram;(Te===!0||zs===!0)&&(vn=zs===!0?yg(et,z,st,Et,Oe):Ca(et,z,st),U&&et.isNodeMaterial&&U.onUpdateProgram(et,vn,zt));let Yo=!1,hs=!1,Bs=!1,Se=vn.getUniforms(),mn=zt.uniforms;if(Y.useProgram(vn.program)&&(Yo=!0,hs=!0,Bs=!0),et.id!==$&&($=et.id,hs=!0),Yo||X!==A){Y.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(w,"projectionMatrix",A.projectionMatrix),Se.setValue(w,"viewMatrix",A.matrixWorldInverse);let hn=Se.map.cameraPosition;hn!==void 0&&hn.setValue(w,ie.setFromMatrixPosition(A.matrixWorld)),V.logarithmicDepthBuffer&&Se.setValue(w,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Se.setValue(w,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,hs=!0,Bs=!0)}if(zt.needsLights&&(An.state.sunShadowMap.length>0&&Se.setValue(w,"sunShadowMap",An.state.sunShadowMap,nt),An.state.directionalShadowMap.length>0&&Se.setValue(w,"directionalShadowMap",An.state.directionalShadowMap,nt),An.state.spotShadowMap.length>0&&Se.setValue(w,"spotShadowMap",An.state.spotShadowMap,nt),An.state.pointShadowMap.length>0&&Se.setValue(w,"pointShadowMap",An.state.pointShadowMap,nt)),st.isSkinnedMesh){Se.setOptional(w,st,"bindMatrix"),Se.setOptional(w,st,"bindMatrixInverse");let We=st.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Se.setValue(w,"boneTexture",We.boneTexture,nt))}st.isBatchedMesh&&(Se.setOptional(w,st,"batchingTexture"),Se.setValue(w,"batchingTexture",st._matricesTexture,nt),Se.setOptional(w,st,"batchingIdTexture"),Se.setValue(w,"batchingIdTexture",st._indirectTexture,nt),Se.setOptional(w,st,"batchingColorTexture"),st._colorsTexture!==null&&Se.setValue(w,"batchingColorTexture",st._colorsTexture,nt));let ci=ot.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&lt.update(st,ot,vn),(hs||zt.receiveShadow!==st.receiveShadow)&&(zt.receiveShadow=st.receiveShadow,Se.setValue(w,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&z.environment!==null&&(mn.envMapIntensity.value=z.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=m1()),hs){if(Se.setValue(w,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&Mg(mn,Bs),Tt&&et.fog===!0&&rt.refreshFogUniforms(mn,Tt),rt.refreshMaterialUniforms(mn,et,_t,Dt,R.state.transmissionRenderTarget[A.id]),zt.needsLights&&zt.numLightProbeGrids>0){let We=M,hn=0;for(let ki of R.state.lightProbeGridArray)ki.texture!==null&&(We.textures[hn]=ki.texture,We.min[hn]=ki.boundingBox.min,We.max[hn]=ki.boundingBox.max,We.resolution[hn]=ki.resolution,hn++);for(let ki in We)We[ki].length=hn;mn.probesSH.value=We.textures,mn.probesMin.value=We.min,mn.probesMax.value=We.max,mn.probesResolution.value=We.resolution}la.upload(w,Ad(zt),mn,nt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(la.upload(w,Ad(zt),mn,nt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Se.setValue(w,"center",st.center),Se.setValue(w,"modelViewMatrix",st.modelViewMatrix),Se.setValue(w,"normalMatrix",st.normalMatrix),Se.setValue(w,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let We=et.uniformsGroups;for(let hn=0,ki=We.length;hn<ki;hn++){let Pd=We[hn];Gt.update(Pd,vn),Gt.bind(Pd,vn)}}return vn}function Mg(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function bg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(A,z,ot){let et=k.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),k.get(A.texture).__webglTexture=z,k.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let ot=k.get(A);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,ot=0){dt=A,Q=z,tt=ot;let et=null,st=!1,Tt=!1;if(A){let Et=k.get(A);if(Et.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(w.FRAMEBUFFER,Et.__webglFramebuffer),ht.copy(A.viewport),bt.copy(A.scissor),Nt=A.scissorTest,Y.viewport(ht),Y.scissor(bt),Y.setScissorTest(Nt),$=-1;return}else if(Et.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Et.__hasExternalTextures)nt.rebindTextures(A,k.get(A.texture).__webglTexture,k.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let se=A.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&k.has(se)&&(A.width!==se.image.width||A.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Xt=k.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?et=Xt[z][ot]:et=Xt[z],st=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?et=k.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?et=Xt[ot]:et=Xt,ht.copy(A.viewport),bt.copy(A.scissor),Nt=A.scissorTest}else ht.copy(Ft).multiplyScalar(_t).floor(),bt.copy(oe).multiplyScalar(_t).floor(),Nt=be;if(ot!==0&&(et=Z),Y.bindFramebuffer(w.FRAMEBUFFER,et)&&Y.drawBuffers(A,et),Y.viewport(ht),Y.scissor(bt),Y.setScissorTest(Nt),st){let Et=k.get(A.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,ot)}else if(Tt){let Et=z;for(let It=0;It<A.textures.length;It++){let Xt=k.get(A.textures[It]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+It,Xt.__webglTexture,ot,Et)}}else if(A!==null&&ot!==0){let Et=k.get(A.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Et.__webglTexture,ot)}$=-1};function Cd(A){let z=k.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=V.textureFormatReadable(A.format),z.__typeReadable=V.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,ot,et,st,Tt,Ut,Et=0){if(!(A&&A.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It){Y.bindFramebuffer(w.FRAMEBUFFER,It);try{let Xt=A.textures[Et],se=Xt.format,_e=Xt.type;A.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et);let Ot=Cd(Xt);if(Ot.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-et&&ot>=0&&ot<=A.height-st&&w.readPixels(z,ot,et,st,xt.convert(se),xt.convert(_e),Tt)}finally{let Xt=dt!==null?k.get(dt).__webglFramebuffer:null;Y.bindFramebuffer(w.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,z,ot,et,st,Tt,Ut,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=k.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It)if(z>=0&&z<=A.width-et&&ot>=0&&ot<=A.height-st){Y.bindFramebuffer(w.FRAMEBUFFER,It);let Xt=A.textures[Et],se=Xt.format,_e=Xt.type;A.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et);let Ot=Cd(Xt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,ye),w.bufferData(w.PIXEL_PACK_BUFFER,Tt.byteLength,w.STREAM_READ),w.readPixels(z,ot,et,st,xt.convert(se),xt.convert(_e),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let tn=dt!==null?k.get(dt).__webglFramebuffer:null;Y.bindFramebuffer(w.FRAMEBUFFER,tn);let Oe=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await om(w,Oe,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,ye),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Tt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(ye),w.deleteSync(Oe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,ot=0){let et=Math.pow(2,-ot),st=Math.floor(A.image.width*et),Tt=Math.floor(A.image.height*et),Ut=z!==null?z.x:0,Et=z!==null?z.y:0;nt.setTexture2D(A,0),w.copyTexSubImage2D(w.TEXTURE_2D,ot,0,0,Ut,Et,st,Tt),Y.unbindTexture()},this.copyTextureToTexture=function(A,z,ot=null,et=null,st=0,Tt=0){let Ut,Et,It,Xt,se,_e,Ot,ye,tn,Oe=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(ot!==null)Ut=ot.max.x-ot.min.x,Et=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Xt=ot.min.x,se=ot.min.y,_e=ot.isBox3?ot.min.z:0;else{let Se=Math.pow(2,-st);Ut=Math.floor(Oe.width*Se),Et=Math.floor(Oe.height*Se),A.isDataArrayTexture?It=Oe.depth:A.isData3DTexture?It=Math.floor(Oe.depth*Se):It=1,Xt=0,se=0,_e=0}et!==null?(Ot=et.x,ye=et.y,tn=et.z):(Ot=0,ye=0,tn=0);let De=xt.convert(z.format),yn=xt.convert(z.type),zt;z.isData3DTexture?(nt.setTexture3D(z,0),zt=w.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(nt.setTexture2DArray(z,0),zt=w.TEXTURE_2D_ARRAY):(nt.setTexture2D(z,0),zt=w.TEXTURE_2D),Y.activeTexture(w.TEXTURE0),Y.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,z.flipY),Y.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Y.pixelStorei(w.UNPACK_ALIGNMENT,z.unpackAlignment);let An=Y.getParameter(w.UNPACK_ROW_LENGTH),Te=Y.getParameter(w.UNPACK_IMAGE_HEIGHT),zs=Y.getParameter(w.UNPACK_SKIP_PIXELS),vn=Y.getParameter(w.UNPACK_SKIP_ROWS),Yo=Y.getParameter(w.UNPACK_SKIP_IMAGES);Y.pixelStorei(w.UNPACK_ROW_LENGTH,Oe.width),Y.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe.height),Y.pixelStorei(w.UNPACK_SKIP_PIXELS,Xt),Y.pixelStorei(w.UNPACK_SKIP_ROWS,se),Y.pixelStorei(w.UNPACK_SKIP_IMAGES,_e);let hs=A.isDataArrayTexture||A.isData3DTexture,Bs=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Se=k.get(A),mn=k.get(z),ci=k.get(Se.__renderTarget),We=k.get(mn.__renderTarget);Y.bindFramebuffer(w.READ_FRAMEBUFFER,ci.__webglFramebuffer),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let hn=0;hn<It;hn++)hs&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k.get(A).__webglTexture,st,_e+hn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k.get(z).__webglTexture,Tt,tn+hn)),w.blitFramebuffer(Xt,se,Xt+Ut,se+Et,Ot,ye,Ot+Ut,ye+Et,w.DEPTH_BUFFER_BIT,w.NEAREST);Y.bindFramebuffer(w.READ_FRAMEBUFFER,null),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(st!==0||A.isRenderTargetTexture||k.has(A)){let Se=k.get(A),mn=k.get(z);Y.bindFramebuffer(w.READ_FRAMEBUFFER,N),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,J);for(let ci=0;ci<It;ci++)hs?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Se.__webglTexture,st,_e+ci):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Se.__webglTexture,st),Bs?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,mn.__webglTexture,Tt,tn+ci):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,mn.__webglTexture,Tt),st!==0?w.blitFramebuffer(Xt,se,Xt+Ut,se+Et,Ot,ye,Ot+Ut,ye+Et,w.COLOR_BUFFER_BIT,w.NEAREST):Bs?w.copyTexSubImage3D(zt,Tt,Ot,ye,tn+ci,Xt,se,Ut,Et):w.copyTexSubImage2D(zt,Tt,Ot,ye,Xt,se,Ut,Et);Y.bindFramebuffer(w.READ_FRAMEBUFFER,null),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Bs?A.isDataTexture||A.isData3DTexture?w.texSubImage3D(zt,Tt,Ot,ye,tn,Ut,Et,It,De,yn,Oe.data):z.isCompressedArrayTexture?w.compressedTexSubImage3D(zt,Tt,Ot,ye,tn,Ut,Et,It,De,Oe.data):w.texSubImage3D(zt,Tt,Ot,ye,tn,Ut,Et,It,De,yn,Oe):A.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Tt,Ot,ye,Ut,Et,De,yn,Oe.data):A.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Tt,Ot,ye,Oe.width,Oe.height,De,Oe.data):w.texSubImage2D(w.TEXTURE_2D,Tt,Ot,ye,Ut,Et,De,yn,Oe);Y.pixelStorei(w.UNPACK_ROW_LENGTH,An),Y.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Te),Y.pixelStorei(w.UNPACK_SKIP_PIXELS,zs),Y.pixelStorei(w.UNPACK_SKIP_ROWS,vn),Y.pixelStorei(w.UNPACK_SKIP_IMAGES,Yo),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&w.generateMipmap(zt),Y.unbindTexture()},this.initRenderTarget=function(A){k.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),Y.unbindTexture()},this.resetState=function(){Q=0,tt=0,dt=null,Y.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function ef(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ue;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Xm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Xm(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function nf(i,t){if(t===Pu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ca||t===_o){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ca)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function qm(i){let t=new Map,e=new Map,n=i.clone();return Ym(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ym(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Ym(i.children[n],t.children[n],e)}var Xl=class extends Ii{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new ql(e,me.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ql(e,me.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new wf(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=is.extractUrlBase(t);a=is.resolveURL(l,this.path)}else a=is.extractUrlBase(t);this.manager.itemStart(t);let o=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new ta(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===jm){try{a[me.KHR_BINARY_GLTF]=new Ef(t)}catch(u){s&&s(u);return}r=JSON.parse(a[me.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Lf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case me.KHR_MATERIALS_UNLIT:a[u]=new cf;break;case me.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tf(r,this.dracoLoader);break;case me.KHR_TEXTURE_TRANSFORM:a[u]=new Af;break;case me.KHR_MESH_QUANTIZATION:a[u]=new Rf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function g1(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Xe(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},of=class{constructor(t){this.parser=t,this.name=me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new Lt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new so(h),l.distance=u;break;case"spot":l=new io(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}},cf=class{constructor(){this.name=me.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(t,e,n){let s=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Cn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ye))}return Promise.all(s)}},lf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new $t(r,r)}return Promise.all(s)}},uf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ff=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},df=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SHEEN}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ye)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},gf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_VOLUME}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},xf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IOR}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(r[0],r[1],r[2],Cn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ye)),Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=me.EXT_MATERIALS_BUMP}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Xe(this.parser,t,this.name)!==null?gn:null}extendMaterialParams(t,e){let n=Xe(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Mf=class{constructor(t){this.parser=t,this.name=me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},bf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},Sf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(t,a.source,c)}},ql=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},wf=class{constructor(t){this.name=me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let x=new Vt,g=new O,m=new Ge,y=new O(1,1,1),E=new Nn(p.geometry,p.material,f);for(let S=0;S<f;S++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&y.fromBufferAttribute(c.SCALE,S),E.setMatrixAt(S,x.compose(g,m,y));let M=null;for(let S in c)if(S==="_COLOR_0"){let R=c[S];E.instanceColor=new Gn(R.array,R.itemSize,R.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let _=E.geometry;M=new ue,M.name=_.name;for(let b in _.attributes)M.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),E.geometry=M}let R=c[S];M.setAttribute(S,new Gn(R.array,R.itemSize,R.normalized))}Ae.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},jm="glTF",So=12,Km={JSON:1313821514,BIN:5130562},Ef=class{constructor(t){this.name=me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-So,r=new DataView(t,So),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Km.JSON){let l=new Uint8Array(t,So+a,o);this.content=n.decode(l)}else if(c===Km.BIN){let l=So+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Tf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Pf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=Pf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=fa[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(d)},o,l,Cn,f)})})}},Af=class{constructor(){this.name=me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Rf=class{constructor(){this.name=me.KHR_MESH_QUANTIZATION}},Yl=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,p=t*l,x=p-l,g=-2*d+3*f,m=d-f,y=1-g,E=m-f+u;for(let M=0;M!==o;M++){let S=a[x+M+o],R=a[x+M+c]*h,_=a[p+M+o],b=a[p+M]*h;r[M]=y*S+E*R+g*_+m*b}return r}},x1=new Ge,Cf=class extends Yl{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return x1.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zm={9728:$e,9729:Je,9984:Qc,9985:aa,9986:hr,9987:Fn},$m={33071:In,33648:Wr,10497:mi},sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_1={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function pr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ui(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function v1(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function M1(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b1(i){let t,e=i.extensions&&i.extensions[me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+af(e.attributes):t=i.indices+":"+af(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+af(i.targets[n]);return t}function af(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function If(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var w1=new Vt,Lf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new g1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new nr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return pr(r,o,s),Ui(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[me.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(is.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=sf[s.type],o=fa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ee(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=sf[s.type],l=fa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=e.cache.get(y);E||(x=new l(o,m*d,s.count*d/h),E=new Jr(x,d/h),e.cache.add(y,E)),g=new jr(E,c,f%d/h,p)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),g=new ee(x,c,p);if(s.sparse!==void 0){let m=sf.SCALAR,y=fa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,S=new y(a[1],E,s.sparse.count*m),R=new l(a[2],M,s.sparse.count*c);o!==null&&(g=new ee(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=S.length;_<b;_++){let D=S[_];if(g.setX(D,R[_*c]),c>=2&&g.setY(D,R[_*c+1]),c>=3&&g.setZ(D,R[_*c+2]),c>=4&&g.setW(D,R[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zm[f.magFilter]||Je,h.minFilter=Zm[f.minFilter]||Fn,h.wrapS=$m[f.wrapS]||mi,h.wrapT=$m[f.wrapT]||mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$e&&h.minFilter!==Je,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){e.parse(f,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let x=d;e.isImageBitmapLoader===!0&&(x=function(g){let m=new an(g);m.needsUpdate=!0,d(m)}),e.load(is.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return l===!0&&o.revokeObjectURL(c),Ui(f,a),f.userData.mimeType=a.mimeType||S1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[me.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[me.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[me.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Qr,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ms,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return ae}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},c=r.extensions||{},l=[];if(c[me.KHR_MATERIALS_UNLIT]){let u=s[me.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Lt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Cn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",u.baseColorTexture,Ye)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Ne);let h=r.alphaMode||rf.OPAQUE;if(h===rf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===rf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==dn&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new $t(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==dn&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==dn){let u=r.emissiveFactor;o.emissive=new Lt().setRGB(u[0],u[1],u[2],Cn)}return r.emissiveTexture!==void 0&&a!==dn&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ye)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ui(u,r),e.associations.set(u,{materials:t}),r.extensions&&pr(s,u,r),u})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Jm(c,o,e)})}let a=[];for(let o=0,c=t.length;o<c;o++){let l=t[o],h=b1(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[me.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jm(new ue,l,e),l.mode===jn.TRIANGLE_STRIP?f=f.then(d=>nf(d,_o)):l.mode===jn.TRIANGLE_FAN&&(f=f.then(d=>nf(d,ca))),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?y1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,y=l[d];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0){let E=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&M?new Zi(x,y):new jt(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===jn.LINES)m=new Js(x,y);else if(g.mode===jn.LINE_STRIP)m=new $s(x,y);else if(g.mode===jn.LINE_LOOP)m=new Ya(x,y);else if(g.mode===jn.POINTS)m=new js(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&M1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Ui(m,r),g.extensions&&pr(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&pr(s,u[0],r),u[0];let f=new ke;r.extensions&&pr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new rn(Bl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ui(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Vt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new $i(o,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let E=0,M=f.length;E<M;E++){let S=f[E],R=d[E],_=p[E],b=x[E],D=g[E];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,R,_,b,D);if(C)for(let I=0;I<C.length;I++)m.push(C[I])}let y=new to(r,void 0,m);return Ui(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,w1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ci:l.length>1?h=new ke:l.length===1?h=l[0]:h=new Ae,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ui(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let u=new Vt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new ke;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&pr(e,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(qm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Ln||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Ts[r.path]===Ts.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(o);let h;switch(Ts[r.path]){case Ts.weights:h=ts;break;case Ts.rotation:h=es;break;case Ts.translation:case Ts.scale:h=ws;break;default:n.itemSize===1?h=ts:h=ws;break}let u=s.interpolation!==void 0?_1[s.interpolation]:Ys,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new h(c[d]+"."+Ts[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=If(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof es?Cf:Yl;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E1(i,t,e){let n=t.attributes,s=new Hn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),o.normalized){let h=If(fa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new O,c=new O;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=If(fa[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Sn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jm(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Pf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return pe.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Ui(i,t),E1(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?v1(i,t.targets,e):i})}var gt=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,Qt=(i,t,e)=>{let n=gt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function As(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var da=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function T1(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ht(Ht(da(e,n),da(e+1,n),a),Ht(da(e,n+1),da(e+1,n+1),a),o)}function Xn(i,t,e=4){let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*T1(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var zi=2450,Tn=700,ve=zi/Tn,kt=zi/2,Wn=-2.2,Jt={x:-165,z:222,w:120,d:84},Oi={x:126,z:233,w:146,d:134},pa={x:325,z:190,r:78},gr={x:885,z:45,r:285,h:25},pn={x:905,z:-32,w:190,d:124,t:10.5},Qn={x:0,z:458,w:590,d:62},ze={x:985,z:128,r:46,y:18.6},i0=(i,t)=>Math.max(Math.abs(i-pn.x)-pn.w/2,Math.abs(t-pn.z)-pn.d/2)+(Xn(i/26+4,t/26,2)-.5)*13,s0=(i,t)=>Math.abs(i-pn.x)<110&&Math.abs(t-pn.z)<76&&i0(i,t)<3;function Nf(i,t){let e=Math.hypot(i,t),n=(Xn(i/150,t/150,3)-.5)*13+3,s=122*Math.exp(-(((i-20)/225)**2+((t+335)/180)**2));n+=s+(Xn(i/70+40,t/70,3)-.5)*s*.22;let r=Qt(470,690,e+(Xn(i/120+9,t/120,2)-.5)*120),a=Math.hypot((i-gr.x)/1.02,(t-gr.z)/1)+(Xn(i/110+21,t/110+5,2)-.5)*90,o=1-Qt(gr.r*.92,gr.r*1.3,a);if(n+=r*(95+Xn(i/95+3,t/95,4)*175)*(1-o),o>0&&(n=Ht(n,gr.h+(Xn(i/130+7,t/130+3,3)-.5)*15,o)),o>.5){let l=Math.hypot(i-ze.x,(t-ze.z)/1.1)+(Xn(i/30,t/30+8,2)-.5)*16;n=Ht(ze.y-6,n,Qt(ze.r*.55,ze.r*1.3,l))}let c=Math.hypot((i-pa.x)/1.15,t-pa.z)+(Xn(i/40,t/40,2)-.5)*26;return n=Ht(-8,n,Qt(pa.r*.55,pa.r*1.25,c)),n}var A1=[{id:"tal",w:8,closed:!0,type:"asphalt",p:[[-40,150],[60,165],[150,130],[225,70],[330,60],[430,110],[455,200],[420,290],[320,320],[200,300],[110,330],[0,370],[-130,360],[-250,320],[-330,250],[-350,150],[-300,60],[-210,40],[-130,90]]},{id:"pass",w:7.2,type:"asphalt",p:[[-210,40],[-232,-20],[-190,-80],[-90,-95],[20,-88],[95,-105],[105,-150],[35,-172],[-80,-165],[-160,-185],[-165,-235],[-85,-257],[20,-245],[88,-275],[75,-325],[15,-350],[35,-400],[120,-410],[195,-365],[235,-295],[215,-225],[262,-165],[325,-115],[300,-50],[252,10],[225,70]]},{id:"gasse",w:6,type:"asphalt",p:[[5,158],[12,205],[40,250],[20,310],[0,370]]},{id:"zufahrt",w:6,type:"asphalt",p:[[-130,90],[-150,130],[-162,185]]},{id:"schotter",w:4.6,type:"gravel",p:[[-350,150],[-395,60],[-385,-40],[-330,-120],[-310,-210],[-235,-295],[-130,-325],[-50,-322],[15,-350]]},{id:"kart",w:9,closed:!0,type:"asphalt",kerb:!0,step:2,name:"Kartbahn",p:[[112,183],[150,180],[180,190],[186,210],[166,224],[130,214],[112,228],[128,246],[166,242],[186,258],[172,284],[126,290],[90,280],[92,252],[78,228],[72,200]]},{id:"kartzu",w:5.5,type:"asphalt",p:[[30,229],[52,222],[76,220]]},{id:"cross",w:8,closed:!0,type:"dirt",step:1,name:"Crossstrecke",p:[[-120,-62],[-60,-62],[0,-58],[60,-60],[120,-62],[168,-56],[196,-36],[194,-8],[170,4],[125,-8],[80,-26],[40,-30],[6,-22],[-8,-4],[12,16],[60,16],[110,22],[150,34],[176,50],[140,64],[80,62],[20,60],[-40,52],[-92,46],[-138,34],[-164,6],[-158,-30]]},{id:"crosszu",w:4.6,type:"gravel",p:[[-130,90],[-118,66],[-98,50]]},{id:"seeweg",w:4.2,type:"gravel",p:[[225,70],[215,140],[200,200],[215,260],[200,300]]},{id:"ring",w:7.4,closed:!0,type:"asphalt",name:"Osttal",p:[[757,142],[800,212],[885,248],[985,226],[1052,160],[1072,60],[1040,-50],[960,-122],[860,-134],[772,-88],[728,-8],[727,75]]},{id:"tunnel",w:8,type:"asphalt",lin:!0,tun:1,p:[[455,200],[482,196],[520,182],[570,168],[620,160],[670,158],[715,152],[757,142]]},{id:"dorf",w:6,type:"asphalt",p:[[727,75],[775,62],[830,72],[880,96],[915,150],[920,200],[930,242]]},{id:"hoch",w:7,type:"asphalt",sm:40,mx:.2,tun:1,p:[[860,-134],[838,-182],[780,-205],[712,-198],[655,-232],[662,-290],[712,-330],[690,-382],[618,-392],[560,-352],[505,-322],[452,-346],[395,-382],[335,-384],[288,-346],[264,-310],[235,-295]]},{id:"bruchzu",w:5.4,type:"gravel",p:[[960,-122],[955,-94],[928,-62],[890,-44],[856,-26]]},{id:"feldzu",w:6,type:"asphalt",p:[[0,370],[4,402],[0,446]]},{id:"feld",w:24,type:"asphalt",lin:!0,cw:34,name:"Flugplatz",p:[[-275,458],[0,458],[275,458]]},{id:"wald",w:3.6,type:"gravel",p:[[-395,60],[-438,78],[-462,20],[-440,-30],[-470,-86],[-436,-134],[-458,-190],[-408,-222],[-392,-272],[-340,-262],[-310,-210]]}],R1=[[-205,238,90,"L"],[-140,206,270,"L"],[-178,252,90,"S"],[-135,245,270,"S"],[-60,345,100,"S",1],[-262,-95,10,"L"],[-268,240,150,"L"],[-20,-300,170,"L"],[60,-205,180,"S"],[-285,180,60,"L"],[270,-20,160,"S"],[270,35,270,"L"],[868,-60,90,"XL"],[940,-4,270,"XL"],[905,12,90,"L"],[846,-16,100,"L"],[972,-42,180,"S"],[760,20,350,"L"]],C1={S:{L:4.5,W:3.4,H:1.15},L:{L:8,W:4.4,H:2.5},XL:{L:12,W:6.6,H:3.75}};function P1(i,t,e=3){let n=new ja(i.map(o=>new O(o[0],0,o[1])),t,"centripetal"),s=n.getLength();n.arcLengthDivisions=600,n.updateArcLengths();let r=Math.round(s/e),a=[];for(let o=0;o<(t?r:r+1);o++){let c=n.getPointAt(o/r);a.push({x:c.x,z:c.z,h:0})}return{s:a,len:s,step:s/r}}var mr=10,Qm=Math.ceil(zi/mr),$l=class{constructor(){this.roads=[];for(let t of A1)this.roads.push({...t,...P1(this.square(t),t.closed,t.step)});this.joins(),this.hashGrid=new Map,this.kartH=Nf(Oi.x,Oi.z)*.4+2.2,this.parkH=Nf(Jt.x,Jt.z)*.5+1.5,this.feldH=4.6,this.bruchH=gr.h-pn.t,this.profile(),this.carve(),this.under(),this.index(),this.ramps=R1.map(([t,e,n,s,r])=>{let a=-n*Math.PI/180,o=C1[s],c=-Math.sin(a),l=-Math.cos(a),h=this.ground(t-c*o.L/2,e-l*o.L/2,!0).h,u=this.ground(t+c*o.L/2,e+l*o.L/2,!0).h;return{x:t,z:e,yaw:a,t:s,...o,fx:c,fz:l,a:h,b:u}}),this.circles=[],this.boxes=[],this.cgrid=new Map}square(t){if(!["tunnel","hoch","dorf","bruchzu","feldzu","wald"].includes(t.id))return t.p;let e=t.p.map(n=>[...n]);for(let n of[0,1]){n&&e.reverse();let s=this.parent(e[0][0],e[0][1]);if(s){let{o:r,i:a}=s,o=r.s,c=o.length,l=o[a],h=o[(a+c-1)%c],u=o[(a+1)%c],f=Math.hypot(u.x-h.x,u.z-h.z),d=-(u.z-h.z)/f,p=(u.x-h.x)/f,x=1;for(;x<e.length-2&&Math.hypot(e[x][0]-l.x,e[x][1]-l.z)<30;)x++;(e[x][0]-l.x)*d+(e[x][1]-l.z)*p<0&&(d=-d,p=-p),e=[[l.x,l.z],[l.x+d*11,l.z+p*11],[l.x+d*22,l.z+p*22],...e.slice(x)]}n&&e.reverse()}return e}parent(t,e,n){let s=8,r=null;for(let a of this.roads)a!==n&&a.s.forEach((o,c)=>{let l=Math.hypot(o.x-t,o.z-e);l<s&&(a.closed||c>3&&c<a.s.length-4)&&(s=l,r={o:a,i:c})});return r}joins(){this.J=[];for(let t of this.roads)if(!t.closed)for(let e of[0,1]){let n=t.s,s=n[e?n.length-1:0],r=this.parent(s.x,s.z,t);r&&r.o.type!=="dirt"&&this.J.push({r:t,e,o:r.o,i:r.i})}}flat(t,e){let n=e.length;for(let s of this.J){if(s.o!==t)continue;let r=e[s.i],a=e.slice();for(let o=0;o<n;o++){let c=Math.abs(o-s.i);t.closed&&(c=Math.min(c,n-c));let l=c*t.step;l<60&&(a[o]=Ht(r+(e[o]-r)*.25,e[o],Qt(8,60,l)))}for(let o=0;o<n;o++)e[o]=a[o]}}mouths(){for(let t of this.J){let e=t.e?[...t.r.s].reverse():t.r.s,n=t.o.s[t.i],s=e[Math.min(e.length-1,Math.round(9/t.r.step))],r=Math.hypot(s.x-e[0].x,s.z-e[0].z),a=(s.x-e[0].x)/r,o=(s.z-e[0].z)/r,c=-n.dz,l=n.dx;c*a+l*o<0&&(c=-c,l=-l),Object.assign(t,{x:e[0].x,z:e[0].z,q:n,ux:a,uz:o,vx:-o,vz:a,un:a*c+o*l,vn:-o*c+a*l,nx:c,nz:l,s:e,st:t.r.step,hw:t.r.w/2,D0:t.o.w/2-.42,R:t.r.type==="asphalt"?7:0});let h=t.o.s,u=h.length;t.plane=(f,d)=>{let p=gt(((f-n.x)*n.dx+(d-n.z)*n.dz)/t.o.step,-9,9),x=Math.floor(p),g=m=>h[t.o.closed?(t.i+m+u)%u:gt(t.i+m,0,u-1)].h;return Ht(g(x),g(x+1),p-x)},t.w=(f,d)=>Qt(0,15,Math.abs((f-n.x)*c+(d-n.z)*l)-t.o.w/2-1);for(let f=0;f<Math.min(e.length,34/t.st);f++)e[f].j||(e[f].j=t)}}side(t,e,n,s){return t.j?Ht(t.j.plane(e,n),s,t.j.w(e,n)):s}mouth(t,e,n){let s=e-t.x,r=n-t.z;if(s*s+r*r>420)return null;let a=s*t.ux+r*t.uz,o=s*t.vx+r*t.vz,c=a-(t.D0-o*t.vn)/t.un;return c<0||c>9?null:Math.abs(o)<t.hw+this.flare(t,c)?c:null}flare(t,e){let n=gt(1-e/t.R,0,1);return t.R?t.R*(1-Math.sqrt(1-n*n))*.9:0}mouthH(t,e,n){let s=gt((e-t.x)*t.ux+(n-t.z)*t.uz,0,30)/t.st,r=Math.min(t.s.length-2,s|0);return Ht(t.plane(e,n),Ht(t.s[r].h,t.s[r+1].h,Math.min(1,s-r)),t.w(e,n))}roadH0(t,e){let n=this.roadH1(t,e),s=Math.max(Math.abs(t-Qn.x)-Qn.w/2,Math.abs(e-Qn.z)-Qn.d/2);if(s<46&&(n=Ht(this.feldH,n,Qt(2,46,s))),Math.abs(t-pn.x)<140&&Math.abs(e-pn.z)<106){let r=-i0(t,e);if(r>-4){let a=r/13,o=Math.floor(a),c=gt(o+Qt(.52,.98,a-o),0,3);n=Ht(n,gr.h-pn.t*c/3,Qt(-4,1,r))}}return n}roadH1(t,e){let n=Math.max(Math.abs(t-Jt.x)-Jt.w/2,Math.abs(e-Jt.z)-Jt.d/2),s=Math.max(Math.abs(t-Oi.x)-Oi.w/2,Math.abs(e-Oi.z)-Oi.d/2),r=Nf(t,e);return s<26&&(r=Ht(this.kartH+Math.sin(t*.03)*.7+Math.cos(e*.04)*.5,r,Qt(0,26,s))),Ht(this.parkH,r,Qt(4,34,n))}profile(){let t=[];for(let e of this.roads){let n=e.s,s=n.length,r=n.map(o=>Math.max(this.roadH0(o.x,o.z),Wn+2.2)),a=o=>e.closed?r[(o+s)%s]:r[gt(o,0,s-1)];for(let o=0;o<3;o++){let c=Math.round((e.sm||(e.type==="gravel"?12:e.type==="dirt"?16:24))/e.step);r=r.map((l,h)=>{let u=0;for(let f=-c;f<=c;f++)u+=a(h+f);return u/(2*c+1)})}if(e.mx)for(let o=0;o<4;o++){let c=e.mx*e.step,l=r.slice(),h=r.slice();for(let u=1;u<s;u++)l[u]=gt(l[u],l[u-1]-c,l[u-1]+c);for(let u=s-2;u>=0;u--)h[u]=gt(h[u],h[u+1]-c,h[u+1]+c);r=l.map((u,f)=>{let d=f/(s-1);return u*(1-d)+h[f]*d}),r=r.map((u,f)=>{let d=0;for(let p=-8;p<=8;p++)d+=a(f+p);return d/17})}if(this.flat(e,r),e.lin){let o=h=>{let u=1e9,f=r[h];for(let d of t)for(let p of d.s){let x=Math.hypot(p.x-n[h].x,p.z-n[h].z);x<u&&(u=x,f=p.h)}return u<8?f:e.id==="feld"?this.feldH:r[h]},c=o(0),l=o(s-1);r=r.map((h,u)=>Ht(c,l,e.id==="feld"?u/(s-1):Qt(0,1,u/(s-1))))}if(!e.closed)for(let o of[0,s-1]){let c=1e9,l=null;for(let h of t)for(let u of h.s){let f=Math.hypot(u.x-n[o].x,u.z-n[o].z);f<c&&(c=f,l=u.h)}if(c<8){let h=3/e.step,u=l-r[o];for(let f=0;f<s;f++)r[f]+=u*(1-Qt(3*h,34*h,Math.abs(f-o)))}}if(n.forEach((o,c)=>{o.h=r[c];let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)],u=Math.hypot(h.x-l.x,h.z-l.z);o.dx=(h.x-l.x)/u,o.dz=(h.z-l.z)/u,o.hb=o.h}),e.tun){let o=n.map(c=>this.roadH0(c.x,c.z)-c.h);e.tuns=[];for(let c=0;c<s;c++)if(o[c]>10){let l=c;for(;l+1<s&&(o[l+1]>8.5||o[l+2]>10);)l++;(l-c)*e.step>24&&e.tuns.push([c,l]),c=l}n.forEach((c,l)=>{let h=e.tuns.some(([u,f])=>l>=u-1&&l<=f+1);c.cw=h?12:gt(26+Math.max(0,o[l])*.4,26,38),c.tu=e.tuns.some(([u,f])=>l>=u&&l<=f)})}e.type==="dirt"&&this.jumps(e),n.forEach((o,c)=>{let l=n[e.closed?(c+s-1)%s:Math.max(0,c-1)],h=n[e.closed?(c+1)%s:Math.min(s-1,c+1)];o.sl=(h.h-l.h)/(2*e.step)}),t.push(e)}this.mouths()}jumps(t){let e=t.s,n=e.length,s=l=>{let h=e[l%n],u=e[(l+9)%n];return Math.abs(h.dx*u.dz-h.dz*u.dx)},r=(l,h,u)=>{for(let f=0;f<=h;f++){let d=e[(l+f)%n];d.h=d.hb+Math.max(d.h-d.hb,u(f))}},a=l=>l*l*(3-2*l),o=[[26,l=>1.75*a(gt(l/7,0,1))*a(gt((26-l)/11,0,1))],[30,l=>l<4||l>28?0:.42*Math.sin((l-4)/24*Math.PI*10-1.57)+.42],[24,l=>1.35*Math.max(a(gt(l/5,0,1))*a(gt((9-l)/4,0,1)),a(gt((l-13)/4,0,1))*a(gt((24-l)/6,0,1)))],[20,l=>1.1*Math.sin(Math.PI*l/20)**2],[30,l=>2.2*a(gt(l/8,0,1))*a(gt((30-l)/13,0,1))],[38,l=>2.6*Math.max(a(gt(l/7,0,1))*a(gt((11-l)/3,0,1)),a(gt((l-21)/4,0,1))*a(gt((38-l)/11,0,1)))],[44,l=>l<4||l>40?0:.55*Math.sin((l-4)/36*Math.PI*12-1.57)+.55],[32,l=>Math.max(1.5*a(gt(l/6,0,1))*a(gt((10-l)/3,0,1)),1.9*a(gt((l-13)/3,0,1))*a(gt((32-l)/10,0,1)))]],c=0;t.feat=[];for(let l=14;l<n-30;){let h=o[c%o.length][0],u=!0;for(let f=-6;f<h+4;f++)s(l+f+n)>.3&&(u=!1);u?(r(l,h,o[c%o.length][1]),t.feat.push(l),c++,l+=h+14):l+=3}}carve(){let t=Tn+1,e=this.H=new Float32Array(t*t),n=this.D=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Float32Array(t*t).fill(26),a=this.TU=new Uint8Array(t*t);for(let c=0;c<t;c++)for(let l=0;l<t;l++)e[c*t+l]=this.roadH0(l*ve-kt,c*ve-kt);this.H0=e.slice();let o=38;for(let c of this.roads)for(let l of c.s){let h=Math.max(0,Math.ceil((l.x-o+kt)/ve)),u=Math.min(Tn,Math.floor((l.x+o+kt)/ve)),f=Math.max(0,Math.ceil((l.z-o+kt)/ve)),d=Math.min(Tn,Math.floor((l.z+o+kt)/ve));for(let p=f;p<=d;p++)for(let x=h;x<=u;x++){let g=x*ve-kt-l.x,m=p*ve-kt-l.z,y=Math.hypot(g,m)-c.w/2,E=p*t+x;y<n[E]&&(n[E]=y,s[E]=l.hb,r[E]=l.cw||c.cw||26,a[E]=l.tu?1:0)}}for(let c=0;c<t;c++)for(let l=0;l<t;l++)Math.abs(l*ve-kt-Jt.x)<Jt.w/2+ve&&Math.abs(c*ve-kt-Jt.z)<Jt.d/2+ve&&(e[c*t+l]=this.parkH-.16);for(let c=0;c<e.length;c++)n[c]<30&&(e[c]=Ht(s[c]-.2,e[c],Qt(r[c]<20?2.5:4.5,r[c],n[c])));for(let c of this.roads){let l=c.s,h=l.length,u=c.w/2+ve*1.25;for(let f=0;f<h;f++){let d=l[f],p=l[c.closed?(f+h-1)%h:Math.max(0,f-1)],x=l[c.closed?(f+1)%h:Math.min(h-1,f+1)],g=(x.hb-p.hb)/(2*c.step);for(let m=Math.ceil((d.z-u+kt)/ve);m<=(d.z+u+kt)/ve;m++)for(let y=Math.ceil((d.x-u+kt)/ve);y<=(d.x+u+kt)/ve;y++){let E=y*ve-kt-d.x,M=m*ve-kt-d.z,S=E*d.dx+M*d.dz;if(E*E+M*M>u*u||Math.abs(S)>c.step+.6)continue;let R=m*t+y,_=d.hb+g*S-.2;e[R]>_&&(e[R]=_)}}}}under(){let t=Tn+1;for(let e of this.J)for(let n=Math.ceil((e.z-22+kt)/ve);n<=(e.z+22+kt)/ve;n++)for(let s=Math.ceil((e.x-22+kt)/ve);s<=(e.x+22+kt)/ve;s++){let r=s*ve-kt,a=n*ve-kt,o=(r-e.x)*e.ux+(a-e.z)*e.uz,c=Math.abs((r-e.x)*e.vx+(a-e.z)*e.vz),l=Math.abs((r-e.q.x)*e.nx+(a-e.q.z)*e.nz);if(o>0&&o<22&&c<e.hw+11||l<e.o.w/2+4&&c<18){let h=n*t+s,u=this.mouthH(e,r,a)-.22;this.H[h]>u?this.H[h]=u:c<e.hw+8&&o<14&&(this.H[h]=Math.max(this.H[h],u-.25))}}}index(){this.roads.forEach((t,e)=>{let n=t.s.length,s=t.closed?n:n-1;for(let r=0;r<s;r++){let a=t.s[r],o=t.s[(r+1)%n],c=t.w/2+3;for(let l=Math.floor((Math.min(a.z,o.z)-c+kt)/mr);l<=Math.floor((Math.max(a.z,o.z)+c+kt)/mr);l++)for(let h=Math.floor((Math.min(a.x,o.x)-c+kt)/mr);h<=Math.floor((Math.max(a.x,o.x)+c+kt)/mr);h++){let u=l*Qm+h,f=this.hashGrid.get(u);f||this.hashGrid.set(u,f=[]),f.push([e,r])}}})}terrain(t,e){let n=gt((t+kt)/ve,0,Tn-.001),s=gt((e+kt)/ve,0,Tn-.001),r=n|0,a=s|0,o=n-r,c=s-a,l=Tn+1,h=this.H,u=a*l+r;return o+c<1?h[u]+(h[u+1]-h[u])*o+(h[u+l]-h[u])*c:h[u+l+1]+(h[u+l]-h[u+l+1])*(1-o)+(h[u+1]-h[u+l+1])*(1-c)}top(t,e){let n=this.H;this.H=this.H0;let s=this.terrain(t,e);return this.H=n,s}tunnelAt(t,e){let n=null,s=1e9;for(let r of this.roads)for(let[a,o]of r.tuns||[])for(let c=a;c<=o;c++){let l=r.s[c],h=(l.x-t)**2+(l.z-e)**2;h<s&&(s=h,n={q:l,w:r.w/2+1.5})}return n&&s<(n.w+2)**2?n:null}ground(t,e,n){let s=this.terrain(t,e),r="grass",a=9,o=this.hashGrid.get(Math.floor((e+kt)/mr)*Qm+Math.floor((t+kt)/mr));if(o)for(let[l,h]of o){let u=this.roads[l],f=u.s[h],d=u.s[(h+1)%u.s.length],p=d.x-f.x,x=d.z-f.z,g=gt(((t-f.x)*p+(e-f.z)*x)/(p*p+x*x),0,1),m=Math.hypot(t-f.x-p*g,e-f.z-x*g)-u.w/2;if(m<a){a=m;let y=u.type==="dirt"?2.4:1.2;if(m<y){let E=Ht(f.h,d.h,g);(f.j||d.j)&&(E=this.side(f.j?f:d,t,e,E)),s=m<0?E:Ht(E,this.terrain(t,e),m/y),m<.3&&(r=u.type)}}}Math.abs(t-Jt.x)<Jt.w/2&&Math.abs(e-Jt.z)<Jt.d/2&&(s=this.parkH,r="asphalt");for(let l of this.J)r!=="asphalt"&&l.R&&this.mouth(l,t,e)!==null&&(s=this.mouthH(l,t,e),r="asphalt",a=-.1);r==="grass"&&t>780&&s0(t,e)&&(r="gravel");let c=null;if(!n)for(let l of this.ramps){let h=t-l.x,u=e-l.z;if(h*h+u*u>60)continue;let f=h*l.fx+u*l.fz,d=h*-l.fz+u*l.fx;if(Math.abs(f)<l.L/2&&Math.abs(d)<l.W/2){let p=f/l.L+.5,x=Ht(l.a,l.b,p)+l.H*p**1.6+.035;x>s&&(s=x,r="asphalt",c=l)}}return{h:s,type:r,ramp:c,d:a}}addCircle(t,e,n,s,r){let a={x:t,z:e,r:n,h:s,kind:r},o=Math.floor((e+kt)/12)*400+Math.floor((t+kt)/12),c=this.cgrid.get(o);return c||this.cgrid.set(o,c=[]),c.push(a),a}near(t,e,n){for(let a of this.movers||[])Math.abs(a.x-t)<3&&Math.abs(a.z-e)<3&&n(a);let s=Math.floor((t+kt)/12),r=Math.floor((e+kt)/12);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.cgrid.get((r+a)*400+s+o);if(c)for(let l of c)n(l)}}addBox(t,e,n,s,r,a,o){this.boxes.push({x:t,z:e,c:Math.cos(n),s:Math.sin(n),hw:s,hd:r,top:a,kind:o,r:Math.hypot(s,r)})}};function as(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Qs(s);return r.colorSpace=Ye,r.anisotropy=8,n&&(r.wrapS=r.wrapT=mi),r}function I1(i,t,e,n,s,r,a,o=1.5,c=As(3)){for(let l=0;l<n;l++){let h=s+c()*(r-s)|0;i.fillStyle=`rgba(${h},${h},${h},${a})`;let u=.5+c()*o;i.fillRect(c()*t,c()*e,u,u)}}var Ke={},Zl={value:0},t0={value:new O},e0={value:100};async function r0(i){let t=new nr,e=["grass.jpg","rock.jpg","dirt.jpg","asphalt.jpg","plaster.jpg","wood.jpg","roof.jpg","stone.jpg","plants.webp","far.webp"],n=["rock_n.jpg","dirt_n.jpg","asphalt_n.jpg","plaster_n.jpg","wood_n.jpg","roof_n.jpg","stone_n.jpg","water_n.jpg"];await Promise.all([...e,...n].map(async s=>{let r=await t.loadAsync("textures/"+s);r.wrapS=r.wrapT=mi,r.anisotropy=8,e.includes(s)&&(r.colorSpace=Ye),s.endsWith("webp")&&(r.flipY=!1,r.wrapS=r.wrapT=In,r.anisotropy=4),Ke[s.split(".")[0]]=r,i?.()}))}var Uf=(i,t,e,n,s,r)=>{let a=Ke[n].image,o=t/r*s;for(let c=0;c<e;c+=o)for(let l=0;l<t;l+=o)i.drawImage(a,l,c,o+1,o+1)},Df=(i,t,e,n,s,r,a=.12)=>{for(let o of n){let c=i.createLinearGradient(t*(o-a),0,t*(o+a),0);c.addColorStop(0,s+"00"),c.addColorStop(.5,s+r),c.addColorStop(1,s+"00"),i.fillStyle=c,i.fillRect(0,0,t,e)}};function L1(i,t){return as(1024,1536,(e,n,s)=>{let r=As(8+t),a=n/t;if(Uf(e,n,s,"asphalt",3,t),Df(e,n,s,i==="kerb"?[.5]:[.2,.33,.67,.8],"#1b1c1e",i==="kerb"?"66":"40",i==="kerb"?.3:.08),i!=="kerb"){for(let c=0;c<4;c++)e.fillStyle=`rgba(28,29,31,${.14+r()*.14})`,e.fillRect((.08+r()*.6)*n,r()*s,(1+r()*1.6)*a,(.7+r()*2)*a);e.strokeStyle="#1c1d1f99";for(let c=0;c<11;c++){e.lineWidth=1+r()*2;let l=r()*n,h=r()*s,u=r()*6;e.beginPath(),e.moveTo(l,h);for(let f=0;f<60;f++)u+=(r()-.5)*1.1,e.lineTo(l+=Math.cos(u)*7,h+=Math.sin(u)*7+2);e.stroke()}}let o=(c,l,h,u)=>{e.fillStyle="#e6e5de",e.globalAlpha=.86,e.fillRect(c,l,h,u),e.globalAlpha=1;for(let f=0;f<u*h/55;f++)e.fillStyle=`rgba(70,71,74,${r()*.6})`,e.fillRect(c+r()*h,l+r()*u,1+r()*3,1+r()*3)};if(i==="kerb"){for(let c of[0,n-.62*a])for(let l=0;l<12;l++)e.fillStyle=l%2?"#b8222a":"#dedcd4",e.fillRect(c,l*s/12,.62*a,s/12);I1(e,.62*a,s,1500,20,90,.3,3),o(.68*a,0,.1*a,s),o(n-.78*a,0,.1*a,s)}else o(.18*a,0,.12*a,s),o(n-.3*a,0,.12*a,s),i==="line"&&(o(n/2-.06*a,0,.12*a,s*.25),o(n/2-.06*a,s*.5,.12*a,s*.25))})}var N1=(i,t)=>as(1024,1536,(e,n,s)=>{let r=As(5),a=n/i;if(Uf(e,n,s,"dirt",2.6,i),t){e.fillStyle="#4a321caa",e.fillRect(0,0,n,s);for(let o=0;o<26;o++){let c=(.12+r()*.76)*n;e.strokeStyle=`rgba(${r()<.6?"30,19,10":"150,112,74"},${.16+r()*.25})`,e.lineWidth=(.05+r()*.13)*a,e.beginPath();for(let l=-20;l<=s+20;l+=32)e.lineTo(c+Math.sin(l/s*Math.PI*2+o)*.35*a,l);e.stroke()}}else Df(e,n,s,[.28,.72],"#cdbb98","88",.15),Df(e,n,s,[.5],"#5f7038","aa",.1);if(!t)for(let o of[0,1])for(let c=0;c<900;c++){let l=r()**2*.5*a,h=r()*s;e.strokeStyle=["#5d7433","#6f8840","#4c612c"][c%3],e.lineWidth=2.5,e.beginPath(),e.moveTo(o?n-l:l,h),e.lineTo((o?n-l:l)+(r()-.5)*16,h-10-r()*12),e.stroke()}});function Ff(i,t){let e=new ae({vertexColors:!0,roughness:.96,side:t?Ne:$n});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:Ke.grass},tR:{value:Ke.rock},tD:{value:Ke.dirt},nR:{value:Ke.rock_n}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=mud;wP=position;wN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`).replace("#include <normal_fragment_maps>",i?"#include <normal_fragment_maps>":`#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`)},e}function n0(i,t={}){let e=new ae({map:i,alphaTest:t.at||.42,side:Ne,roughness:.92,color:t.color||"#ffffff"});return e.onBeforeCompile=n=>{n.uniforms.uT=Zl,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${t.sway||".012*max(position.y-1.,0.)"}*vec2(1.,.6);
#endif`).replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>"),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},e}var D1=()=>as(2048,1434,(i,t,e)=>{let n=t/Jt.w;Uf(i,t,e,"asphalt",6,Jt.w),i.strokeStyle="#f1f1ec",i.lineWidth=.18*n,i.strokeRect(1*n,1*n,t-2*n,e-2*n);for(let r=0;r<t/n/2;r++)for(let a of[0,e-1*n])i.fillStyle=r%2?"#c9242b":"#f0efe9",i.fillRect(r*2*n,a,2*n,1*n);i.fillStyle="#f1f1ec",i.font=`italic 800 ${2.6*n}px "Barlow Condensed",Arial Narrow,Arial`,i.textAlign="center",i.textBaseline="middle",i.fillRect(6*n,12*n,108*n,.14*n),i.fillRect(6*n,19*n,108*n,.14*n);for(let r=0;r<=100;r+=10)i.fillRect((10+r)*n,12*n,.14*n,7*n),r&&i.fillText(r,(10+r)*n,10*n);i.fillText("WHEELIE",16*n,22*n),i.lineWidth=.16*n,i.strokeStyle="#ffffff99";for(let[r,a]of[[30,9],[90,9]])i.beginPath(),i.arc(r*n,70*n>e?e-12*n:70*n,a*n,0,7),i.stroke();i.strokeStyle="#1c1c1e66",i.lineWidth=.22*n;let s=As(12);for(let r=0;r<46;r++){let a=s()*6,o=(4+s()*10)*n;i.beginPath(),i.arc((12+s()*96)*n,(28+s()*46)*n,o,a,a+1+s()*2),i.stroke()}},!1),Of=new ae({vertexColors:!0,roughness:.88}),zf=new ae({vertexColors:!0,roughness:.16,metalness:.25});function a0(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[[],[]];return i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld)),a=s.material.color.clone();s.material.emissiveIntensity&&s.material.emissive.r>.1&&a.copy(s.material.emissive),t&&s.material.name==="body"&&a.set(t);let o=r.attributes.position.count,c=new Float32Array(o*3);for(let l=0;l<o;l++)a.toArray(c,l*3);r.setAttribute("color",new ee(c,3));for(let l of Object.keys(r.attributes))["position","normal","color"].includes(l)||r.deleteAttribute(l);n[s.material.roughness<.35?1:0].push(r)}),n.map(s=>s.length?ef(s):null)}var F1,U1=()=>F1||=Object.fromEntries(["plaster","wood","roof","stone"].map(i=>[i,new ae({vertexColors:!0,map:Ke[i],normalMap:Ke[i+"_n"],roughness:i==="roof"?.8:.92})])),O1=i=>/^wall_|churchw/.test(i)?"plaster":/^(wood|ply)/.test(i)?"wood":/^(tile|slate)/.test(i)?"roof":i==="stone"?"stone":null;function z1(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e={};return i.traverse(n=>{if(!n.isMesh)return;let s=O1(n.material.name)||(n.material.roughness<.35?"gloss":"vc"),r=!["gloss","vc"].includes(s),a=n.geometry.clone().applyMatrix4(t.clone().multiply(n.matrixWorld)),o=n.material.color.clone();r&&o.multiplyScalar(1.45),n.material.emissive?.r>.1&&o.copy(n.material.emissive);let c=a.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)o.toArray(l,h*3);a.setAttribute("color",new ee(l,3)),r&&!a.attributes.uv&&a.setAttribute("uv",new ee(new Float32Array(c*2),2));for(let h of Object.keys(a.attributes))(r?["position","normal","color","uv"]:["position","normal","color"]).includes(h)||a.deleteAttribute(h);(e[s]||=[]).push(a)}),Object.entries(e).map(([n,s])=>[ef(s),n==="gloss"?zf:n==="vc"?Of:U1()[n]])}function o0(i,t,e,n,s){let r=n===0,a=B=>t.getObjectByName(B),o=As(77),c=new Ae,l={tiles:[],water:null},h=(B,w,j={})=>{if(!w.length)return[];let G=[];for(let[V,Y]of z1(a(B))){let q=new Nn(V,Y,w.length);w.forEach((k,nt)=>{c.position.set(k.x,k.y,k.z),c.rotation.set(k.pitch||0,k.yaw||0,0,"YXZ");let T=k.s||1;c.scale.set(T,T*(k.sy||1),T),c.updateMatrix(),q.setMatrixAt(nt,c.matrix),j.vary&&q.setColorAt(nt,new Lt().setHSL(.25+k.c*.06,.1*k.c,.82+k.c*.18))}),q.castShadow=j.shadow!==!1,q.receiveShadow=!0,q.computeBoundingSphere(),e.add(q),G.push(q)}return G},u=(B,w)=>i.ground(B,w,!0).h,f=Ff(r),d=Tn+1,p=i.H,x=50,g=new Lt,m=new Lt,y=(B,w)=>{let j=p[w*d+Math.max(0,B-1)],G=p[w*d+Math.min(Tn,B+1)],V=p[Math.max(0,w-1)*d+B],Y=p[Math.min(Tn,w+1)*d+B];return new O(j-G,2*ve,V-Y).normalize()},E={a:new Lt("#6b8a3d"),b:new Lt("#547433"),c:new Lt("#94a052"),rock:new Lt("#8b8a84"),rock2:new Lt("#6e6c68"),snow:new Lt("#f3f6fa"),dirt:new Lt("#8d7a55"),forest:new Lt("#3f5c2b")};i.forest=(B,w)=>Xn(B/90+31,w/90+5,3);for(let B=0;B<Tn/x;B++)for(let w=0;w<Tn/x;w++){let j=(()=>{let it=(w+.5)*x*ve-kt,K=(B+.5)*x*ve-kt;for(let rt of i.roads)for(let ft=0;ft<rt.s.length;ft+=6)if(Math.abs(rt.s[ft].x-it)<235&&Math.abs(rt.s[ft].z-K)<235)return!1;return!0})(),G=j?2:1,V=x/G+1,Y=new Float32Array(V*V*3),q=new Float32Array(V*V*3),k=new Float32Array(V*V*3),nt=new Float32Array(V*V),T=[];for(let it=0;it<V;it++)for(let K=0;K<V;K++){let rt=w*x+K*G,ft=B*x+it*G,H=it*V+K,W=rt*ve-kt,pt=ft*ve-kt,L=p[ft*d+rt],lt=y(rt,ft);Y.set([W,j&&(!K||!it||K===V-1||it===V-1)?L-2:L,pt],H*3),q.set([lt.x,lt.y,lt.z],H*3);let at=Xn(W/60,pt/60,3),vt=da(Math.floor((W+pt*.3)/46),Math.floor((pt-W*.3)/62));g.copy(E.a).lerp(E.b,Qt(.35,.65,at)),L<25&&g.lerp(E.c,vt>.62?.5:vt>.4?.18:0),i.forest(W,pt)>.56&&g.lerp(E.forest,.55);let xt=1-lt.y;g.lerp(m.copy(E.rock).lerp(E.rock2,at),Qt(.17,.33,xt+(at-.5)*.1)),g.lerp(E.rock,Qt(125,165,L+at*30)*.8),g.lerp(E.snow,Qt(165,200,L+at*40)*Qt(.55,.3,xt)),L<Wn+1.4&&g.lerp(E.dirt,Qt(Wn+1.4,Wn+.2,L));let Mt=i.D[ft*d+rt];nt[H]=Math.max(Qt(3.2,.2,Mt)*.75,L<Wn+1.6?Qt(Wn+1.6,Wn+.3,L):0,i.forest(W,pt)>.58&&L<130?.24:0,W>780&&s0(W,pt)?.95:0,Math.hypot(W-ze.x,pt-ze.z)<ze.r*1.5?Qt(ze.y+1.5,ze.y+.3,L):0);let Gt=.9+da(rt,ft)*.16;k.set([g.r*Gt,g.g*Gt,g.b*Gt],H*3),K<V-1&&it<V-1&&T.push(H,H+V,H+1,H+1,H+V,H+V+1)}let v=new ue;v.setAttribute("position",new ee(Y,3)),v.setAttribute("normal",new ee(q,3)),v.setAttribute("color",new ee(k,3)),v.setAttribute("mud",new ee(nt,1)),v.setIndex(T);let F=new jt(v,f);F.receiveShadow=!0,e.add(F)}{let j=[],G=[],V=[];for(let k=0;k<20;k++)for(let nt=0;nt<=300;nt++){let T=nt/300*Math.PI*2,v=Math.cos(T),F=Math.sin(T),it=k/19,K=1245+it*900,rt=Xn(v*5+20,F*5+20,4),ft=1-Math.abs(Xn(v*K/130,F*K/130,5)*2-1)*2,H=-20+Math.sin(Math.min(1,it*1.35)*Math.PI/2)*(230+rt*620)*(it>.8?.9:1)+ft*120*it;if(j.push(v*K,H,F*K),g.copy(E.forest).lerp(E.rock,Math.max(Qt(90,210,H),Qt(.02,.14,it))).lerp(E.snow,Qt(230,330,H+ft*60)),G.push(g.r,g.g,g.b),k<19&&nt<300){let W=k*301+nt;V.push(W,W+300+1,W+1,W+1,W+300+1,W+300+2)}}let Y=new ue;Y.setAttribute("position",new Kt(j,3)),Y.setAttribute("color",new Kt(G,3)),Y.setAttribute("mud",new Kt(new Float32Array(j.length/3),1)),Y.setIndex(V),Y.computeVertexNormals();let q=Y.attributes.normal;for(let k=0;k<q.count;k++)q.getY(k)<0&&q.setXYZ(k,-q.getX(k),-q.getY(k),-q.getZ(k));e.add(new jt(Y,Ff(!0,!0)))}let M=(B,w)=>{let j=Ke[w].clone();return j.repeat.set(B/2.2,12/2.2),j.needsUpdate=!0,j},S={},R=B=>{let w=B.kerb?"kerb":B.w>20?"bahn":B.type==="asphalt"?B.w>7||B.id==="hoch"?"line":"plain":B.type;return S[w]||=new ae({map:B.type==="asphalt"?L1(w==="bahn"?"line":w,B.w):N1(B.w,B.type==="dirt"),normalMap:r?null:M(B.w,B.type==="asphalt"?"asphalt_n":"dirt_n"),roughness:B.type==="asphalt"?.84:.97})};i.roads.forEach((B,w)=>{let j=B.s,G=j.length,V=[],Y=[],q=[],k=[],nt=B.closed?G+1:G,T=Math.round(B.len/12),v=B.w/2;for(let K=0;K<nt;K++){let rt=j[K%G],ft=K/(nt-1)*T,H=B.type==="dirt"?2.4:.5,W=rt.hb-rt.h-.3;for(let[pt,L,lt]of[[-v-H,W,-H/B.w],[-v,0,0],[0,0,.5],[v,0,1],[v+H,W,1+H/B.w]]){let at=rt.x-rt.dz*pt,vt=rt.z+rt.dx*pt,xt=rt.h;rt.j&&(xt=i.side(rt,at,vt,xt),Math.abs((at-rt.j.q.x)*rt.j.nx+(vt-rt.j.q.z)*rt.j.nz)<rt.j.o.w/2-.1&&(xt-=.14)),V.push(at,xt+L-(B.step<3?0:w*.006),vt),Y.push(lt,ft);let Mt=Math.hypot(rt.sl,1);k.push(-rt.dx*rt.sl/Mt,1/Mt,-rt.dz*rt.sl/Mt)}if(K<nt-1)for(let pt=0;pt<4;pt++){let L=K*5+pt;q.push(L,L+1,L+5,L+1,L+6,L+5)}}let F=new ue;F.setAttribute("position",new Kt(V,3)),F.setAttribute("normal",new Kt(k,3)),F.setAttribute("uv",new Kt(Y,2)),F.setIndex(q);let it=new jt(F,R(B));it.receiveShadow=!0,e.add(it)});{let B=Ke.asphalt_n.clone();B.needsUpdate=!0;let w=new ae({map:Ke.asphalt,normalMap:r?null:B,roughness:.85}),j=[],G=[];for(let q of i.J){if(!q.R)continue;let k=[],nt=[],T=[],v=14,F=12,it=(H,W)=>{let pt=H+(q.D0-W*q.vn)/q.un,L=q.x+q.ux*pt+q.vx*W,lt=q.z+q.uz*pt+q.vz*W;return[L,i.mouthH(q,L,lt),lt]};for(let H=0;H<=v;H++){let W=9*(H/v)**1.6,pt=q.hw+i.flare(q,W)-.02;for(let L=0;L<=F;L++){let lt=it(W,(L/F*2-1)*pt);if(k.push(lt[0],lt[1]+.012,lt[2]),nt.push(lt[0]/3,lt[2]/3),H<v&&L<F){let at=H*(F+1)+L;T.push(at,at+1,at+F+1,at+1,at+F+2,at+F+1)}}}let K=new ue;if(K.setAttribute("position",new Kt(k,3)),K.setAttribute("uv",new Kt(nt,2)),K.setIndex(T),K.computeVertexNormals(),K.attributes.normal.getY(0)<0){for(let H=0;H<T.length;H+=3)[T[H],T[H+1]]=[T[H+1],T[H]];K.setIndex(T),K.computeVertexNormals()}let rt=new jt(K,w);rt.receiveShadow=!0,e.add(rt);let ft=q.hw+i.flare(q,.2)*.8;for(let H=-ft;H<ft-.6;H+=1.5){let W=j.length/3;for(let[pt,L]of[[.12,H],[.12,H+.8],[.27,H+.8],[.27,H]]){let lt=it(pt,L);j.push(lt[0],lt[1]+.02,lt[2])}G.push(W,W+1,W+2,W,W+2,W+3)}}let V=new ue;V.setAttribute("position",new Kt(j,3)),V.setIndex(G),V.computeVertexNormals();let Y=new jt(V,new ae({color:"#d9d8d0",roughness:.85,side:Ne}));Y.receiveShadow=!0,e.add(Y)}{let B=new jt(new nn(Jt.w,Jt.d).rotateX(-Math.PI/2),new ae({map:D1(),normalMap:r?null:(()=>{let w=Ke.asphalt_n.clone();return w.repeat.set(50,35),w.needsUpdate=!0,w})(),roughness:.86}));B.position.set(Jt.x,i.parkH+.015,Jt.z),B.receiveShadow=!0,e.add(B)}l.water=new jt(new bs(120,40).rotateX(-Math.PI/2),new ae({color:"#1f5a5e",roughness:.06,metalness:.25,transparent:!0,opacity:.9,normalMap:Ke.water_n,normalScale:new $t(.16,.16),envMapIntensity:1.6})),l.water.position.set(pa.x,Wn,pa.z),Ke.water_n.repeat.set(9,9),e.add(l.water);{let B=new jt(new bs(ze.r*1.7,40).rotateX(-Math.PI/2),l.water.material);B.position.set(ze.x,ze.y,ze.z),e.add(B)}B1(i,e);let _={houseA:[],houseB:[],houseC:[],gasthaus:[],stadl:[],kirche:[]},b={houseA:[4.6,6.2],houseB:[5.4,7.2],houseC:[4.1,5.5],gasthaus:[6.6,10.2],stadl:[4.2,5.7],kirche:[5.1,11.3]},D=(B,w,j,G)=>{let V=1e9;for(let[k,nt]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])V=Math.min(V,u(w+k*4,j+nt*4));V+=.25,_[B].push({x:w,y:V,z:j,yaw:G});let[Y,q]=b[B];if(B==="kirche"){let k=Math.cos(G),nt=Math.sin(G);i.addBox(w,j,G,5.1,9.1,V+12,"haus"),i.addBox(w-11*nt,j-11*k,G,2.6,2.6,V+18,"haus")}else i.addBox(w,j,G,Y,q,V+6,"haus")},C=(B,w,j)=>i.ramps.some(G=>{let V=(B-G.x)*G.fx+(w-G.z)*G.fz;return V>-45&&V<62&&Math.abs((B-G.x)*-G.fz+(w-G.z)*G.fx)<j}),I=(B,w,j)=>i.boxes.every(G=>Math.hypot(G.x-B,G.z-w)>G.r+j),U=(B,w)=>{let j=99;for(let G of i.roads)for(let V of G.s)j=Math.min(j,Math.hypot(V.x-B,V.z-w)-G.w/2);return j};D("kirche",-34,118,Math.PI*.5+.2),D("gasthaus",32,138,Math.PI+.12);let Z=["houseA","houseB","houseC","houseA","houseB"],N=(B,w,j,G,V,Y,q)=>{let k=i.roads.find(v=>v.id===B),nt=k.s.length,T=0;for(let v=w*nt|0;v<j*nt;v+=Math.round(G/k.step))for(let F of Y){let it=k.s[v%nt],K=V+o()*4,rt=it.x-it.dz*K*F,ft=it.z+it.dx*K*F;if(T++,!I(rt,ft,9)||C(rt,ft,12)||U(rt,ft)<7.5||i.terrain(rt,ft)<Wn+1.5||Math.hypot(rt-ze.x,ft-ze.z)<ze.r*1.55||rt>780&&Math.abs(rt-pn.x)<pn.w/2+16&&Math.abs(ft-pn.z)<pn.d/2+16)continue;let H=Math.atan2(it.dz*F,-it.dx*F)+Math.PI+(o()-.5)*.16;D(q||Z[(T+(o()*2|0))%5],rt,ft,H)}};N("gasse",.08,.92,21,13,[1,-1]),N("tal",0,.12,22,15,[1,-1]),N("tal",.9,.995,24,15,[1,-1]),N("tal",.3,.52,62,19,[-1],"houseC"),N("tal",.55,.85,90,24,[1,-1],"stadl"),N("pass",.02,.12,50,20,[1,-1],"stadl"),D("gasthaus",-22,-362,.9),D("stadl",62,-372,2.2),D("stadl",-70,-292,.5),D("houseC",120,-380,.4),D("kirche",846,172,Math.PI*.5-.25),D("gasthaus",812,100,.12),N("dorf",.05,.95,21,13,[1,-1]),N("ring",0,.34,36,17,[1,-1]),N("ring",.84,.98,30,16,[1,-1]),N("ring",.4,.62,64,20,[-1],"stadl");for(let B in _)h(B,_[B]);i.houses=Object.entries(_).flatMap(([B,w])=>w.map(j=>({n:B,...j})));let J=(B,w)=>{let j=as(512,80,(V,Y,q)=>{V.fillStyle="#23482f",V.fillRect(0,0,Y,q),V.fillStyle="#f4e9c9",V.font="700 52px Georgia,serif",V.textAlign="center",V.textBaseline="middle",V.fillText(B,Y/2,q/2+2)},!1),G=new jt(new nn(5.3,.82),new ae({map:j,roughness:.6}));G.rotation.y=w.yaw+Math.PI,G.position.set(w.x-Math.sin(w.yaw)*9.7,w.y+2.95,w.z-Math.cos(w.yaw)*9.7),e.add(G)};J("Gasthof Vollgas",_.gasthaus[0]),J("Almh\xFCtte Einsechsa",_.gasthaus[1]),J("Zum lauten Auspuff",_.gasthaus[2]);for(let B of["S","L"])h("ramp"+B,i.ramps.filter(w=>w.t===B||B==="L"&&w.t==="XL").map(w=>({x:w.x,y:(w.a+w.b)/2,z:w.z,yaw:w.yaw,pitch:Math.atan2(w.b-w.a,w.L),s:w.t==="XL"?1.5:1})));k1(i,e,h);let Q=[];for(let B=0;B<30;B++)for(let w of[1,-1]){let j=Jt.x+(B-14.5)*4,G=Jt.z+w*(Jt.d/2-.8);w<0&&Math.abs(j+162)<9||(Q.push({x:j,z:G,y:i.parkH}),i.addCircle(j,G,.45,i.parkH+.7,"reifen"))}h("reifen",Q),i.cones=[];for(let B=0;B<9;B++)i.cones.push({x:Jt.x-34+B*8,z:Jt.z-14+B%2*2.4,y:i.parkH});l.cones=h("pylone",i.cones),h("tor",[{x:-162,z:Jt.z-Jt.d/2+.5,y:i.parkH,yaw:0}]);for(let B of[1,-1])i.addCircle(-162+B*5.5,Jt.z-Jt.d/2+.5,.4,99,"mast");{let B=as(1024,96,(w,j,G)=>{w.fillStyle="#15161a",w.fillRect(0,0,j,G),w.fillStyle="#fff",w.font='italic 800 78px "Barlow Condensed",Arial',w.textAlign="center",w.textBaseline="middle",w.fillText("SUPERMOTO TRICKPLATZ",j/2,G/2+4)},!1);for(let w of[1,-1]){let j=new jt(new nn(11,1),new ae({map:B}));j.position.set(-162,i.parkH+5,Jt.z-Jt.d/2+.5+w*.22),j.rotation.y=w>0?0:Math.PI,e.add(j)}}let tt=[],dt=[];for(let B of i.roads){if(!["tal","pass","hoch","ring","tunnel"].includes(B.id))continue;let w=B.s.length;for(let j=4;j<w-4;j++)for(let G of[1,-1]){if(B.s[j].tu)continue;let V=B.s[j],Y=B.w/2+1.1,q=V.x-V.dz*Y*G,k=V.z+V.dx*Y*G,nt=Math.atan2(-V.dx,-V.dz),T=V.h-i.terrain(V.x-V.dz*(Y+13)*G,V.z+V.dx*(Y+13)*G);if(!(i.ground(q,k,!0).d<.8))if((B.id==="pass"||B.id==="hoch")&&T>3.6){let F=nt+Math.PI/2;dt.push({x:q,z:k,y:V.h-.12,yaw:F,pitch:0}),j%2===0&&i.addCircle(q,k,.5,V.h+.85,"leit"),i.addCircle(q+V.dx*1.5,k+V.dz*1.5,.5,V.h+.85,"leit")}else j%11===0&&tt.push({x:q,z:k,y:i.terrain(q,k)+.05,yaw:nt+(G>0?0:Math.PI)})}}h("pflock",tt,{shadow:!1}),h("leit",dt.map(B=>({...B,s:.78})));let $=(B,w,j,G,V)=>{let Y=as(1024,96,(q,k,nt)=>{q.fillStyle="#15161a",q.fillRect(0,0,k,nt),q.fillStyle="#fff",q.font='italic 800 78px "Barlow Condensed",Arial',q.textAlign="center",q.textBaseline="middle",q.fillText(B,k/2,nt/2+4)},!1);for(let q of[1,-1]){let k=new jt(new nn(11,1),new ae({map:Y}));k.position.set(w+Math.sin(V)*q*.22,j,G+Math.cos(V)*q*.22),k.rotation.y=V+(q>0?0:Math.PI),e.add(k)}},X=[],ht=[],bt=[];for(let B of["kart","cross"]){let w=i.roads.find(q=>q.id===B),j=w.s.length,G=w.s[0],V=Math.atan2(-G.dx,-G.dz);X.push({x:G.x,z:G.z,y:G.h-.1,yaw:V}),$(w.name.toUpperCase(),G.x,G.h+4.9,G.z,V);for(let q of[1,-1])i.addCircle(G.x-G.dz*5.5*q,G.z+G.dx*5.5*q,.4,99,"mast");let Y=B==="kart"?1:2;for(let q=0;q<j;q+=Y){let k=w.s[q],nt=w.s[(q+Math.round(8/w.step))%j],T=k.dx*nt.dz-k.dz*nt.dx;if(Math.abs(T)<.24)continue;let v=T>0?-1:1,F=w.w/2+(B==="kart"?2.6:3),it=k.x-k.dz*F*v,K=k.z+k.dx*F*v;if(U(it,K)<(B==="kart"?2:2.4))continue;let rt=i.terrain(it,K);(B==="kart"?ht:bt).push({x:it,z:K,y:rt,yaw:Math.atan2(-k.dx,-k.dz)+Math.PI/2,s:B==="kart"?1:1.5}),i.addCircle(it,K,B==="kart"?.42:.7,rt+.75,"reifen")}}h("tor",X),h("reifen",ht),h("strohq",bt);let Nt=[],ct=[],St=[];for(let[B,w,j,G]of[["dorf",.05,.95,9],["gasse",.05,.95,9],["tal",0,.11,10],["tal",.91,.99,10]]){let V=i.roads.find(k=>k.id===B),Y=V.s.length,q=1;for(let k=w*Y|0;k<j*Y;k+=G){let nt=V.s[k],T=V.w/2+1.5,v=nt.x-nt.dz*T*q,F=nt.z+nt.dx*T*q;U(v,F)>1.2&&I(v,F,1)&&(Nt.push({x:v,z:F,y:u(v,F),yaw:Math.atan2(-nt.dz*-q,-nt.dx*q)+0}),i.addCircle(v,F,.18,u(v,F)+4,"mast")),q=-q}}h("laterne",Nt);for(let B of["pass","hoch"]){let w=i.roads.find(G=>G.id===B),j=w.s.length;for(let G=6;G<j-6;G+=3){let V=w.s[G-4],Y=w.s[G+4],q=w.s[G],k=V.dx*Y.dz-V.dz*Y.dx;if(Math.abs(k)<.55||q.tu)continue;let nt=k>0?-1:1,T=w.w/2+2.4,v=q.x-q.dz*T*nt,F=q.z+q.dx*T*nt;U(v,F)<1.8||ct.push({x:v,z:F,y:Math.max(i.terrain(v,F),q.h-1.1),yaw:Math.atan2(q.dz*nt,-q.dx*nt)})}}h("kurve",ct,{shadow:!1});{let B=[[-330,205],[-262,150],[-205,108],[-160,62],[-120,72],[-20,82],[70,88],[150,72],[235,22],[300,10]].filter(([G,V])=>U(G,V)>2&&I(G,V,2)),w=[];B.forEach(([G,V],Y)=>{let q=B[Math.max(0,Y-1)],k=B[Math.min(B.length-1,Y+1)],nt=Math.atan2(-(k[0]-q[0]),-(k[1]-q[1]));St.push({x:G,z:V,y:u(G,V),yaw:nt}),i.addCircle(G,V,.2,u(G,V)+8,"mast")}),h("mast",St);for(let G=0;G+1<St.length;G++)for(let V of[-.95,0,.95]){let Y=nt=>[nt.x+Math.cos(nt.yaw)*V,nt.y+8.25,nt.z-Math.sin(nt.yaw)*V],q=Y(St[G]),k=Y(St[G+1]);for(let nt=0;nt<10;nt++)for(let T of[nt/10,(nt+1)/10])w.push(Ht(q[0],k[0],T),Ht(q[1],k[1],T)-2.4*4*T*(1-T)*.7,Ht(q[2],k[2],T))}let j=new ue;j.setAttribute("position",new Kt(w,3)),e.add(new Js(j,new Ms({color:"#22252a"})))}{let B=[["tal",.125,1],["tal",.885,-1],["gasse",.97,-1],["dorf",.02,-1,1],["dorf",.98,1,1],["ring",.99,1,1],["ring",.35,1,1]].map(([G,V,Y,q])=>{let k=i.roads.find(it=>it.id===G),nt=k.s[Math.floor(V*(k.s.length-1))],T=k.w/2+1.9,v=nt.x-nt.dz*T*-Y,F=nt.z+nt.dx*T*-Y;return{x:v,z:F,ok:q,y:u(v,F),yaw:Math.atan2(nt.dx*Y,nt.dz*Y)+Math.PI}});h("tafel",B);let[w,j]=["Vollgasing","Oberkrach"].map(G=>as(512,176,(V,Y,q)=>{V.fillStyle="#f4f4f0",V.fillRect(0,0,Y,q),V.strokeStyle="#1b3f96",V.lineWidth=12,V.strokeRect(8,8,Y-16,q-16),V.fillStyle="#15161a",V.font='700 86px "Barlow Condensed",Arial',V.textAlign="center",V.textBaseline="middle",V.fillText(G,Y/2,q/2+4)},!1));for(let G of B)for(let V of[1,-1]){let Y=new jt(new nn(2.08,.7),new ae({map:G.ok?j:w,roughness:.5}));Y.position.set(G.x+Math.sin(G.yaw)*.035*V,G.y+2,G.z+Math.cos(G.yaw)*.035*V),Y.rotation.y=G.yaw+(V>0?0:Math.PI),e.add(Y),i.addCircle(G.x,G.z,.3,G.y+2.4,"mast")}}let Rt=[];for(let[B,w,j,G]of[["pass",.6,.71,1],["pass",.62,.72,-1],["schotter",.8,.97,1],["tal",.6,.72,1],["tal",.72,.8,-1],["crosszu",.1,.8,1]]){let V=i.roads.find(q=>q.id===B),Y=V.s.length;for(let q=w*Y|0;q<j*Y;q++){let k=V.s[q],nt=V.w/2+3.2,T=k.x-k.dz*nt*G,v=k.z+k.dx*nt*G;if(U(T,v)<2.5||!I(T,v,3)||C(T,v,5))continue;let F=u(T,v),it=T+k.dx*1.5,K=v+k.dz*1.5;Rt.push({x:T,z:v,y:F,yaw:Math.atan2(-k.dz,k.dx)}),i.addCircle(T,v,.45,F+.9,"zaun"),i.addCircle(it,K,.45,F+.9,"zaun")}}h("zaun",Rt);let Dt=[];for(let B=0;B<34&&Dt.length<24;B++){let w=B<18,j=w?-30+(o()-.5)*120:40+(o()-.5)*110,G=w?-330+(o()-.5)*70:85+(o()-.5)*50;U(j,G)<5||!I(j,G,3)||i.ramps.some(V=>Math.hypot(V.x-j,V.z-G)<26)||(Dt.push({x:j,z:G,y:u(j,G)-.03,yaw:o()*6.3}),i.addCircle(j,G,.75,u(j,G)+1.5,"kuh"))}h("kuh",Dt),i.cows=Dt;let _t=[];for(let B=0;B<90&&_t.length<34;B++){let w=-260+o()*420,j=60+o()*300;U(w,j)<6||!I(w,j,4)||Math.hypot(w-Jt.x,(j-Jt.z)*1.4)<78||i.ramps.some(G=>Math.hypot(G.x-w,G.z-j)<24)||(_t.push({x:w,z:j,y:u(w,j),yaw:o()*3}),i.addCircle(w,j,.75,u(w,j)+1.2,"heu"))}h("ballen",_t);let At=[];for(let B=0;B<260;B++){let w=(o()-.5)*1150,j=(o()-.5)*1150;if(U(w,j)<5||!I(w,j,4)||i.ramps.some(Y=>Math.hypot(Y.x-w,Y.z-j)<26)||Math.hypot(w-Jt.x,j-Jt.z)<80)continue;let G=u(w,j);if(G<30&&o()<.75)continue;let V=.5+o()*1.6;At.push({x:w,z:j,y:G-.1,yaw:o()*6,s:V}),i.addCircle(w,j,V*.85,G+V*.6,"fels")}h("fels",At),h("bank",[[14,149,3],[-8,141,3],[250,160,1.8],[248,220,1.2],[-2,-345,2.4],[30,-335,.4]].filter(B=>U(B[0],B[1])>1).map(([B,w,j])=>({x:B,z:w,yaw:j,y:u(B,w)})));let Wt=["fichteA","fichteB","laubA","laubB"],Ft=[14.6,10.5,11.6,8.4],oe=[[],[],[],[]],be=[5200,10500,17e3][n],Yt=0;for(let B=0;B<141e3&&Yt<be;B++){let w=(o()-.5)*(zi-30),j=(o()-.5)*(zi-30),G=i.forest(w,j);if(G<.55&&o()>(G<.42?.012:.07))continue;let V=Math.round((w+kt)/ve),Y=Math.round((j+kt)/ve),q=i.terrain(w,j);if(i.D[Y*d+V]<5.5||i.TU[Y*d+V]&&i.D[Y*d+V]<22||Math.abs(w-Qn.x)<Qn.w/2+8&&Math.abs(j-Qn.z)<Qn.d/2+6||w>780&&Math.abs(w-pn.x)<pn.w/2+8&&Math.abs(j-pn.z)<pn.d/2+8||Math.hypot(w-ze.x,j-ze.z)<ze.r*1.6&&q<ze.y+1.6||q<Wn+2||q>158||y(V,Y).y<.74||Math.abs(w-Jt.x)<72&&Math.abs(j-Jt.z)<54||Math.abs(w-Oi.x)<Oi.w/2&&Math.abs(j-Oi.z)<Oi.d/2||!I(w,j,4)||i.ramps.some(T=>Math.hypot(T.x-w,T.z-j)<12||(v=>v>-42&&v<80&&Math.abs((w-T.x)*-T.fz+(j-T.z)*T.fx)<7)((w-T.x)*T.fx+(j-T.z)*T.fz)))continue;let k=q<30&&o()<(G<.55?.6:.14),nt=(k?2:0)+(o()<.45?1:0);oe[nt].push({x:w,y:q-.12,z:j,yaw:o()*6.3,s:.72+o()*.55,sy:.9+o()*.25,c:o()}),i.addCircle(w,j,k?.26:.24,q+6,"baum"),Yt++}let Pe=n0(Ke.plants),we=(B,w)=>w.setRGB(1+B*.5,1.05+B*.4,.95+B*.3),Ee=new Lt,wt=[420,700,1e3][n],ie=[62,95,125][n],re=Wt.map((B,w)=>{let j;s.getObjectByName(B).traverse(nt=>{nt.isMesh&&(j=nt.geometry.clone())});let G=j.attributes.position,V=new Float32Array(G.count*3),Y=new O;j.computeBoundingBox();let q=j.boundingBox.max.y;for(let nt=0;nt<G.count;nt++)Y.fromBufferAttribute(G,nt),w<2?Y.set(Y.x,.55+Math.hypot(Y.x,Y.z)*.2,Y.z).normalize():(Y.y-=q*.56,Y.normalize(),Y.y+=.45,Y.normalize()),Y.toArray(V,nt*3);j.setAttribute("normal",new ee(V,3));for(let nt of Object.keys(j.attributes))["position","normal","uv"].includes(nt)||j.deleteAttribute(nt);let k=new Nn(j,Pe,wt);return k.count=0,k.frustumCulled=!1,k.castShadow=!0,k.receiveShadow=!r,k.setColorAt(0,Ee),e.add(k),k});{let B=new nn(1,1);B.translate(0,.5,0);let w=new ro;w.index=B.index,w.setAttribute("position",B.attributes.position),w.setAttribute("uv",B.attributes.uv),w.setAttribute("normal",B.attributes.normal);let j=[],G=[],V=[];oe.forEach((k,nt)=>k.forEach(T=>{j.push(T.x,T.y+.1,T.z),G.push(Ft[nt]*T.s/2,Ft[nt]*T.s*T.sy,nt,T.c),we(T.c,Ee),V.push(Ee.r,Ee.g,Ee.b)})),w.setAttribute("ip",new Gn(new Float32Array(j),3)),w.setAttribute("iq",new Gn(new Float32Array(G),4)),w.setAttribute("ic",new Gn(new Float32Array(V),3)),w.instanceCount=j.length/3;let Y=new ae({map:Ke.far,alphaTest:.4,roughness:1,side:Ne});Y.onBeforeCompile=k=>{k.uniforms.nC=t0,k.uniforms.nR=e0,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;`).replace("#include <beginnormal_vertex>","vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);").replace("#include <begin_vertex>","float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);"),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vT;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let q=new jt(w,Y);q.frustumCulled=!1,e.add(q)}e0.value=ie;let de=1e9,Me=1e9;l.lod=(B,w)=>{Math.hypot(B-de,w-Me)<9||(de=B,Me=w,t0.value.set(B,0,w),oe.forEach((j,G)=>{let V=re[G],Y=0;for(let q of j)Math.hypot(q.x-B,q.z-w)>=ie||Y>=wt||(c.position.set(q.x,q.y,q.z),c.rotation.set(0,q.yaw,0),c.scale.set(q.s,q.s*q.sy,q.s),c.updateMatrix(),V.setMatrixAt(Y,c.matrix),we(q.c,Ee),V.setColorAt(Y++,Ee));V.count=Y,V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0}))};{let B=[1500,4600,9e3][n],w=[26,36,48][n],j=(q,k)=>{let nt=new ue,T=[],v=[],F=[],it=[];for(let K=0;K<2;K++){let rt=K*Math.PI/2+.4,ft=Math.cos(rt)*.42,H=Math.sin(rt)*.42,W=K*4;T.push(-ft,0,-H,ft,0,H,ft,k,H,-ft,k,-H),v.push(q+.01,.5,q+.24,.5,q+.24,.256,q+.01,.256);for(let pt=0;pt<4;pt++)F.push(0,1,0);it.push(W,W+1,W+2,W,W+2,W+3)}return nt.setAttribute("position",new Kt(T,3)),nt.setAttribute("normal",new Kt(F,3)),nt.setAttribute("uv",new Kt(v,2)),nt.setIndex(it),nt},G=n0(Ke.plants,{sway:".06*position.y",at:.35}),V=As(6),Y=[];for(let[q,k,nt]of[[.5,.4,B*.86|0],[.75,.46,B*.14|0]]){let T=new Nn(j(q,k),G,nt);T.frustumCulled=!1,T.receiveShadow=!0,T.setColorAt(0,Ee),e.add(T),Y.push([T,Array.from({length:nt},()=>({u:V()*w,v:V()*w,r:V()*6.3,s:.55+V()*.75,c:V(),kx:1e9,kz:1e9}))])}l.grass=(q,k)=>{for(let[nt,T]of Y){let v=!1;for(let F=0;F<T.length;F++){let it=T[F],K=Math.round((q-it.u)/w),rt=Math.round((k-it.v)/w);if(K===it.kx&&rt===it.kz)continue;it.kx=K,it.kz=rt,v=!0;let ft=it.u+K*w,H=it.v+rt*w,W=i.ground(ft,H,!0),pt=W.type==="grass"&&W.d>.5&&!(W.d<8&&i.TU[Math.round((H+kt)/ve)*(Tn+1)+Math.round((ft+kt)/ve)])&&W.h>Wn+.5&&W.h<145&&!(i.forest(ft,H)>.6&&it.c>.4);c.position.set(ft,W.h-.03,H),c.rotation.set(0,it.r,0),c.scale.setScalar(pt?it.s*(W.d<1.4?.6:1):0),c.updateMatrix(),nt.setMatrixAt(F,c.matrix),Ee.setRGB(1.45+it.c*.5,1.5+it.c*.4,1.15+it.c*.4),nt.setColorAt(F,Ee)}v&&(nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0)}}}return l.tick=B=>{Zl.value+=B,Ke.water_n.offset.set(Zl.value*.006,Zl.value*.009)},l}function c0(i,t,e=2){let n=new O(-.45,.62,.5).normalize(),s=new wn({side:xn,depthWrite:!1,fog:!1,uniforms:{s:{value:n}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),r=new jt(new Ss(50,24,16),s);r.frustumCulled=!1,r.renderOrder=-1;let a=new Zs;a.add(r);let o=new jt(new bs(45,20).rotateX(-Math.PI/2),new dn({color:"#59683f"}));o.position.y=-3,a.add(o);let c=new ha(t);i.environment=c.fromScene(a,.02).texture,i.environmentIntensity=.8,c.dispose(),i.add(r),i.fog=new Wa("#a9c6dd",220,1500);let l=new rr("#fff1d8",3.3);l.castShadow=!0;let h=l.shadow.camera;return h.left=h.bottom=-34,h.right=h.top=34,h.near=1,h.far=190,l.shadow.mapSize.set(2048,2048),l.shadow.bias=-4e-4,l.shadow.normalBias=.035,i.add(l,l.target),e===0&&l.shadow.mapSize.set(1024,1024),i.add(new eo("#bcd8f5","#6b7a45",.55)),(u,f,d)=>{let p=.1328125;u=Math.round(u/p)*p,d=Math.round(d/p)*p,l.target.position.set(u,f,d),l.position.set(u+n.x*95,f+n.y*95,d+n.z*95)}}function Kl(i,t,e){let n=[],s=[],r=[],a=i[0].length;i.forEach((c,l)=>c.forEach((h,u)=>{if(n.push(...h),s.push(...t(l,u,h)),l<i.length-1&&u<a-1){let f=l*a+u;e?r.push(f,f+a,f+1,f+1,f+a,f+a+1):r.push(f,f+1,f+a,f+1,f+a+1,f+a)}}));let o=new ue;return o.setAttribute("position",new Kt(n,3)),o.setAttribute("uv",new Kt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function B1(i,t){let e=new ae({color:"#b9b4a8",map:Ke.plaster,normalMap:Ke.plaster_n,roughness:.95,side:Ne,emissive:"#3a3122",emissiveIntensity:.55}),n=new ae({map:Ke.stone,normalMap:Ke.stone_n,color:"#d8d4cb",roughness:.95,side:Ne}),s=Ff(!1,!0),r=[];for(let c of i.roads)for(let[l,h]of c.tuns||[]){let u=c.w/2+1.5,f=c.s.slice(l,h+1),d=(C,I,U)=>[C.x-C.dz*I,U,C.z+C.dx*I],p=[];p.push([-u,-.4],[-u,1.4],[-u,2.9]);for(let C=1;C<10;C++){let I=Math.PI*(1-C/10);p.push([Math.cos(I)*u,2.9+Math.sin(I)*3.1])}p.push([u,2.9],[u,1.4],[u,-.4]);let x=new jt(Kl(f.map(C=>p.map(([I,U])=>d(C,I,C.h+U))),(C,I)=>[C*c.step/3,I*.55]),e);x.castShadow=!0,x.receiveShadow=!0,t.add(x),f.forEach((C,I)=>{I%3===1&&r.push([...d(C,0,C.h+5.78),Math.atan2(-C.dx,-C.dz)]);for(let U of[1,-1])I%1===0&&i.addCircle(...(Z=>[Z[0],Z[2]])(d(C,U*(u+.55),0)),.62,C.h+5,"tunnel")});let g=[];for(let C=-22;C<=22.1;C+=2)g.push(C);let m=Kl(f.map(C=>g.map(I=>{let U=d(C,I,0),Z=Math.abs(I)>21;return U[1]=i.top(U[0],U[2])+(Z?-1.2:.14),U})),()=>[0,0]),y=m.attributes.position.count,E=new Float32Array(y*3),M=m.attributes.normal,S=new Lt,R=new Lt("#547433"),_=new Lt("#8b8a84"),b=new Lt("#f3f6fa");for(let C=0;C<y;C++){M.getY(C)<0&&M.setXYZ(C,-M.getX(C),-M.getY(C),-M.getZ(C));let I=m.attributes.position.getY(C);S.copy(R).lerp(_,Math.max(Qt(.17,.33,1-M.getY(C)),Qt(125,165,I)*.8)).lerp(b,Qt(165,205,I)*Qt(.55,.3,1-M.getY(C))),S.toArray(E,C*3)}m.setAttribute("color",new ee(E,3)),m.setAttribute("mud",new ee(new Float32Array(y),1));let D=new jt(m,s);D.receiveShadow=!0,t.add(D);for(let[C,I]of[[f[0],-1],[f.at(-1),1]]){let U=[[],[]];for(let $=-21;$<=21.01;$+=.5){let X=d(C,$,0),ht=i.top(X[0],X[2])+.55,bt=Math.abs($)<u,Nt=bt?C.h+2.9+3.1*Math.sqrt(1-($/u)**2):Math.min(i.terrain(X[0],X[2]),i.terrain(X[0]+C.dx*I*5,X[2]+C.dz*I*5))-1.5,ct=I*.05;U[0].push([X[0]+C.dx*ct,Math.min(Nt,ht),X[2]+C.dz*ct]),U[1].push([X[0]+C.dx*ct,ht,X[2]+C.dz*ct]),Math.abs(Math.abs($)-u)<.26&&(U[0].at(-1)[1]=C.h-1)}let Z=Kl(U,($,X,ht)=>[X*.5/3.2,ht[1]/3.2],!1),N=new jt(Z,n);N.receiveShadow=N.castShadow=!0,t.add(N);let J=[0,.7].map($=>[[u,0],[u+.75,.45]].map(([X,ht])=>[$,X,ht])).flat(),Q=($,X,ht)=>{let bt=[];bt.push(d(C,-X,C.h-.5));for(let Nt=0;Nt<=12;Nt++){let ct=Math.PI*(1-Nt/12);bt.push(d(C,Math.cos(ct)*X,C.h+2.9+Math.sin(ct)*(3.1+ht)))}return bt.push(d(C,X,C.h-.5)),bt.map(Nt=>[Nt[0]+C.dx*I*$,Nt[1],Nt[2]+C.dz*I*$])},tt=[Q(0,u,0),Q(.7,u,0),Q(.7,u+.8,.7),Q(0,u+.8,.7)],dt=new jt(Kl(tt,($,X)=>[X*.5,$*.4]),e);dt.castShadow=!0,t.add(dt)}}let a=new Nn(new je(.28,.09,1.7),new dn({color:"#fff0c9"}),r.length),o=new Ae;r.forEach((c,l)=>{o.position.set(c[0],c[1],c[2]),o.rotation.y=c[3],o.updateMatrix(),a.setMatrixAt(l,o.matrix)}),a.computeBoundingSphere(),t.add(a)}function k1(i,t,e){let n=i.feldH,s=Qn.z,r=(g,m=.85,y=0)=>new ae({color:g,roughness:m,metalness:y}),a=(g,m,y,E,M,S=0)=>{let R=new jt(g,m);return R.position.set(y,E,M),R.rotation.y=S,R.castShadow=R.receiveShadow=!0,t.add(R),R},o=new ae({color:"#e6e5de",roughness:.8}),c=(g,m,y,E,M=o)=>{let S=new jt(new nn(y,E).rotateX(-Math.PI/2),M);S.position.set(g,n+.022,m),S.receiveShadow=!0,t.add(S)};for(let g of[1,-1])for(let m=0;m<8;m++)c(g*258,s-9.6+m*2.75,16,1.25);let l=(g,m,y,E,M,S=-Math.PI/2)=>{let R=as(512,160,(b,D,C)=>{b.fillStyle="#e6e5de",b.font='800 130px "Barlow Condensed",Arial',b.textAlign="center",b.textBaseline="middle",b.fillText(g,D/2,C/2+6)},!1),_=new jt(new nn(E,M).rotateX(-Math.PI/2),new ae({map:R,transparent:!0,roughness:.8}));_.position.set(m,n+.026,y),_.rotation.y=S,t.add(_)};c(-212,s,.7,22),l("START",-206,s,12,4),c(188,s,.7,22),c(190,s,.7,22),l("ZIEL",181,s,12,4);for(let g of[100,200,300])c(-212+g,s,.25,22),l(g+" m",-216+g,s+7.4,5,2);let h=r("#9aa3a8",.55,.5),u=r("#23272b",.9),f=r("#c9ccc8",.8);for(let[g,m]of[[-92,"#b3262c"],[-58,"#2c4f7c"],[58,"#3f6b47"]]){let y=s+27,E=11,M=18,S=a(new Pn(E,E,M,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),new ae({color:m,roughness:.6,metalness:.3,side:Ne}),g,n,y+4);a(new bs(E,24,0,Math.PI).scale(1,.62,1),f,g,n,y+4-M/2+.05,Math.PI),a(new je(13,4.6,.1),u,g,n+2.3,y+4-M/2-.03);for(let R of[-1,1])a(new je(3.4,4.6,.16),h,g+R*4.9,n+2.3,y+4-M/2-.12);i.addBox(g,y+4,0,E,M/2,n+6,"haus")}let d=(g,m,y,E)=>{let M=new ke,S=r(E,.35,.1),R=r("#f2f1ec",.4),_=new ae({color:"#223038",roughness:.1,metalness:.4}),b=(C,I,U,Z,N,J=0,Q=0,tt=0)=>{let dt=new jt(C,I);dt.position.set(U,Z,N),dt.rotation.set(J,Q,tt),dt.castShadow=!0,M.add(dt)},D=[[.02,3.6],[.16,3.3],[.34,2.2],[.5,1],[.56,0],[.55,-.9],[.48,-1.5],[.4,-1.9],[.16,-2.05],[0,-2.1]].map(C=>new $t(C[0],C[1]));b(new tr(D,18).rotateX(Math.PI/2).scale(.95,1.15,1),R,0,1.25,0),b(new Ss(.52,16,10).scale(.92,.8,1.5),_,0,1.62,-.35),b(new je(9.4,.14,1.35),R,0,2.12,-.35),b(new je(9.42,.15,.3),S,0,2.12,-.95),b(new je(2.9,.08,.75),R,0,1.38,3.2),b(new je(.09,1.25,.85),S,0,1.95,3.25),b(new Pn(.16,.05,.35,12).rotateX(Math.PI/2),S,0,1.25,-2.2),b(new je(1.75,.12,.04),r("#17181a"),0,1.25,-2.28,0,0,.5);for(let C of[1,-1])b(new Pn(.03,.03,1.75,6),S,C*1.25,1.55,-.35,0,0,C*-1),b(new Pn(.035,.035,.95,6),R,C*.55,.66,-.2,0,0,C*.75),b(new ji(.17,.075,8,16).rotateY(Math.PI/2),r("#17181a"),C*.88,.25,-.2);b(new Pn(.03,.03,.7,6),R,0,.6,-1.5),b(new ji(.14,.065,8,16).rotateY(Math.PI/2),r("#17181a"),0,.21,-1.5),M.position.set(g,n,m),M.rotation.y=y,t.add(M),i.addBox(g,m,y,1.1,3,n+2.4,"haus");for(let C of[-1,1])for(let I of[2,3.2,4.3])i.addCircle(g+Math.cos(y)*I*C,m-Math.sin(y)*I*C,.35,0,"mast")};d(-28,s+22,.5,"#c4161d"),d(24,s+21,-.35,"#1742c8"),d(88,s+22,2.6,"#d9a520"),a(new Pn(.05,.07,6,8),o,120,n+3,s+18);let p=a(new Pn(.42,.22,2.3,12,3,!0).rotateZ(Math.PI/2),new ae({side:Ne,color:"#f0641e",roughness:.9}),121.2,n+5.8,s+18);p.rotation.z=-.16,i.addCircle(120,s+18,.15,n+6,"mast");let x=as(1024,200,(g,m,y)=>{g.fillStyle="#15161a",g.fillRect(0,0,m,y),g.fillStyle="#fff",g.font='italic 800 120px "Barlow Condensed",Arial',g.textAlign="center",g.textBaseline="middle",g.fillText("400 METER",m/2,y/2+6)},!1);for(let g of[-212,189]){for(let m of[1,-1])a(new je(.4,7,.4),r("#c4161d"),g,n+3.5,s+m*13),i.addCircle(g,s+m*13,.35,99,"mast");for(let m of[1,-1])a(new nn(26,2),new ae({map:x,roughness:.6}),g+m*.22,n+6.6,s,m*Math.PI/2);a(new je(.4,2.1,26),r("#15161a"),g,n+6.6,s)}}var Jl=[null,["Fu\xDF links",450],["Fu\xDF rechts",450],["Side Kick",500],["Seat Stand",550]];function wo(i){return i.wh&&!i.crash&&!i.air&&i.P-i.Ps>.22&&i.speed>1}var Eo=class{selected=0;key=0;age=0;weights=[0,0,0,0,0];toggle(t,e){let n=wo(e);this.selected===t?this.selected=0:Jl[t]&&n&&(this.selected=t),this.start(n?this.selected:0)}start(t){t!==this.key&&(this.key=t,this.age=0)}update(t,e){let n=wo(e);this.start(n?this.selected:0),this.key&&(this.age+=t);let s=1-Math.exp(-t*(n?9:20));for(let r=1;r<this.weights.length;r++){let a=this.key===r?1:0;this.weights[r]+=(a-this.weights[r])*s,Math.abs(a-this.weights[r])<.001&&(this.weights[r]=a)}}};function H1(){let t=new Uint8Array(147456);for(let n=0;n<192;n++)for(let s=0;s<192;s++){let r=Math.abs((s+.5)/192-.5)*.22,a=Math.abs((n+.5)/192-.5)*.22,o=Math.abs(Math.max(a,.8660254*r+.5*a)-.046),c=.64*Math.exp(-o/.008)+.25*Math.exp(-o/.02);t.set([255,12,4,Math.round(255*c)],4*(n*192+s))}let e=new ys(t,192,192);return e.magFilter=Je,e.minFilter=Fn,e.generateMipmaps=e.needsUpdate=!0,new dn({map:e,transparent:!0,depthWrite:!1,blending:co,toneMapped:!1,fog:!1})}function l0(i){let t=new ke;t.name="555 \xB7 Hexagon Angel Eye",t.position.set(0,-.124,-.099),t.quaternion.copy(i.quaternion).invert(),t.rotateY(Math.PI),i.add(t);let e=(l,h,u)=>{let f=new jt(l,h);return f.position.z=u,t.add(f),f},n=new ae({color:3158328,metalness:.8,roughness:.28}),s=new ae({color:7633025,metalness:.86,roughness:.21}),r=new ae({color:592141,metalness:.24,roughness:.44}),a=l=>new dn({color:l,toneMapped:!1}),o=(l,h,u,f,d,p=6)=>{let x=new Pn(h,l,f-u,p,1,!1,Math.PI/2);return x.rotateX(Math.PI/2),e(x,d,(u+f)/2)};o(.073,.069,-.032,.007,r),o(.069,.065,.007,.011,n),e(new er(.062,.064,6),s,.0112),o(.059,.058,.011,.015,a(16711698)),e(new er(.051,.055,6),a(16733766),.0152),o(.047,.044,.0153,.017,r),o(.034,.031,.017,.02,n,40),e(new er(.028,.029,40),s,.0202);let c=new gn({color:725024,metalness:.34,roughness:.15,clearcoat:1,clearcoatRoughness:.08});e(new Ss(.027,32,16),c,.02).scale.z=.35,e(new nn(.22,.22),H1(),.021)}var Bi=9.81,Bf=.2545,jl=.262,h0=.43,kf=.437,Ve=O,Cs={gelse:{name:"Gelse",typ:"Moped",txt:"Zwei G\xE4nge, schaltet von selber. Serie f\xE4hrt sie 45 km/h. Mit dem Sportzylinder zieht sie kr\xE4ftiger an.",pop:12.5,two:!0,s:.795,auto:!0,r:.268,sit:[-.185,.24,.16],ft:[.135,.345,-.08],grip:[.3,1.02,-.155],tail:[[-.325,.134],[-.322,.19],[-.2,.5]],tune:[.4,.4,.9]},gams:{name:"Gams 125",typ:"Viertakt",txt:"Leicht und gutm\xFCtig. F\xFCrn Wheelie musst ordentlich am Lenker rei\xDFen.",pop:8.2,two:!1,s:.97,tune:[.38,.42,.95]},krampus:{name:"Krampus 300",typ:"Zweitakt",txt:"Unten rum brav, dann rei\xDFt das Powerband an und h\xF6rt nimmer auf. Nix f\xFCr Nerv\xF6se.",pop:6.6,two:!0,pb:[.32,.46,.62,1.22,.93],s:1,tune:[.86,.82,.78]},hornisse:{name:"Hornisse 125",typ:"Zweitakt",txt:"Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.",pop:7.4,two:!0,pb:[.3,.6,.73,1.2,.95],s:.97,slip:.535,tune:[.9,.8,.9]},lawine:{name:"Lawine 450",typ:"Viertakt",txt:"Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.",pop:5.6,two:!1,s:1,tune:[1,1,.6]},foehn:{name:"F\xF6hn 500",pro:!0,typ:"Viertakt",txt:"Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.",pop:5.4,two:!1,s:1,qs:.085}};Id(Cs);for(let[i,t]of Object.entries(Cs))Object.assign(t,Zo(i,{kit:"S"},1));var G1=.8,u0=1.32,Wf=Math.PI/2-G1;function V1(i,t,e,n,s,r,a,o,c){let l=Math.max(0,s)*Qt(.15,.85,e),h=1-Qt(.14,.46,o),u=n*(1.08+11.8*h*l)*(1-r),f=(a?1.65*l:0)-3.15*(1-l)+2.4*Math.min(0,s),d=r*(3.15+6.9*Qt(.15,.38,c));return 1.85*Math.sin(i-Wf)+u+f-d-(4+3.3*Math.abs(t))*t}var _i=.7,W1=.64,_r=.305,Rs=.1,ma=.27,xa=W1-_r,xr=xa+Rs,Hf=.3,X1=52,q1=46,Y1={asphalt:1,gravel:.66,dirt:.74,grass:.56},Ql=class{constructor(t){this.w=t,this.ev=[],this.spec=Cs.gams,this.reset(-12,154,-1.35)}reset(t,e,n){this.stunt=new Eo,this.why="",this.rearHold=0,this.pullTime=0,Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,P:0,om:0,stop:0,som:0,lean:0,st:0,thr:0,gear:0,rpm:.16,air:!1,airT:0,vy:0,crash:0,beta:0,spin:0,spinF:0,cutTimer:0,cutCount:0,cut:!1,limiterHold:0,flip:0,rot:0,yawV:0,surf:"asphalt",shift:0,pose:0,poseK:"",slideV:0,lrV:0,bail:null,cr:Rs,cf:Rs,Fr:5,Ff:5,off:0,fT:0,acc:0,wh:!1,scr:0,press:0,hitOm:0}),this.L=1.485*this.spec.s,this.XF=this.L-_i,this.y=this.gh(t,e);let s=this.fwd();this.Pg=this.Ps=this.P=Math.atan2(this.gh(t+s.x*this.L,e+s.z*this.L)-this.y,this.L);let r=Math.cos(this.P),a=Math.sin(this.P);this.cx=t+s.x*(_i*r-xa*a),this.cz=e+s.z*(_i*r-xa*a),this.Y=this.y+_r+_i*a+xa*r,this.place()}place(){let t=this.fwd(),e=Math.cos(this.P),n=Math.sin(this.P),s=_i*e-xa*n;this.hx=this.cx-t.x*s,this.hz=this.cz-t.z*s,this.hy=this.Y-_i*n-xa*e;let r=this.cr-Rs;this.x=this.hx-t.x*n*r,this.z=this.hz-t.z*n*r,this.y=this.hy+e*r-_r}emit(t,e){this.ev.push([t,e])}gh(t,e){return this.w.ground(t,e).h}slope(){let t=this.fwd();return Math.atan2(this.gh(this.x+t.x*this.L,this.z+t.z*this.L)-this.y,this.L)}fwd(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e){let n=this.spec,s=this.w;if(n.auto&&(this.man=!1),this.gear>=n.g.length&&(this.gear=n.g.length-1),this.crash){this.stepCrash(t);return}let r=this.fwd(),a={x:-r.z,z:r.x},o=this.vx*r.x+this.vz*r.z,c=this.vx*a.x+this.vz*a.z,l=Math.hypot(o,c);this.st+=gt(e.steer-this.st,-t*5.5,t*5.5),this.thr+=gt(e.gas-this.thr,-t*9,t*5);let h=s.ground(this.x,this.z);this.surf=h.type;let u=Y1[h.type]*(n.mu&&n.mu[h.type]||1),f=n.g;if(this.shift>0)this.shift-=t;else if(this.man){let wt=Math.sign(this.want||0);if(this.want=(this.want||0)-wt,wt>0&&this.gear<f.length-1)this.gear++,this.shift=n.qs||.12,this.emit("shift");else if(wt<0&&this.gear){this.gear--,this.shift=.07;let ie=o/f[this.gear]-1;ie>.04&&!this.air&&(this.emit("ueberdreht",ie),this.kick=(Math.abs(this.st)>.15?Math.sign(this.st):Math.abs(this.lean)>.08?Math.sign(this.lean):Math.random()<.5?1:-1)*Math.min(1,.45+ie*1.1)),this.emit("down")}}else{let wt=n.hard&&this.thr>.88&&!this.air&&this.gear<f.length-1;wt?(o>=f[this.gear]*.984||this.limiterHold>0)&&(this.limiterHold+=t):this.limiterHold=0,(wt?this.limiterHold>=.075:o>f[this.gear]*.97)&&this.gear<f.length-1&&!this.air?(this.limiterHold=0,this.gear++,this.shift=n.qs||.16,this.emit("shift")):this.gear&&o<f[this.gear-1]*(n.pb&&this.thr>.8?n.pb[2]+.03:.62)&&(this.gear--,this.shift=n.qs||.1,this.emit("down"))}let d=Math.max(n.idle,o/f[this.gear]);if(d<(n.slip&&!this.gear?.72:.5)&&(d=Math.max(d,n.idle+this.thr*(n.slip&&!this.gear?n.slip:n.pb?.39:.42))),this.air)d=Math.max(d,.25+this.thr*.75);else{let wt=gt((this.slideV-1.5)/5,0,1)*this.thr;d+=Math.max(0,.93-d)*wt,(Math.abs(this.lean)>.1||wt>0)&&(d=Math.min(d,this.man?Math.max(.965,o/f[this.gear]):.965))}this.hitT>0&&d<.9&&(d=Math.min(.93,d+.1*this.hitT/.5*(this.hs||0)));let p=!this.air&&e.brake>.5&&o<1.5&&this.thr>.1&&!this.wh;p&&(d=Math.max(d,n.idle+this.thr*(1.04-n.idle))),this.rpm+=(Math.min(d,this.man&&!this.air?1.42:1.03)-this.rpm)*Math.min(1,t*(this.air?6:14));let x=this.rpm;$o(this,t,n.hard,!this.air&&(this.limiterHold>0||o/f[this.gear]>=.984)),n.pb&&this.shift>0&&this.inBand&&(this.inBand=!1,this.re=1),this.hitT=Math.max(0,(this.hitT||0)-t);let g=this.hitT/.5*(this.hs||0);if(this.band=n.pb?Qt(n.pb[1],n.pb[2],x)*(x<1.01?1:.6)*this.thr:0,this.band>.75&&!this.inBand&&!p&&this.shift<=0){let wt=this.re?.45:1;this.re=0,this.hitT=.5,this.hs=wt,this.emit("band",wt),!this.wh&&!this.air&&Math.abs(this.lean)<.35&&this.gear<3&&(this.om+=.75*wt)}this.band<.3&&this.shift<=0&&(this.re=0),this.inBand=this.band>(this.inBand?.4:.75);let m=n.limit*Math.min(1,Math.max(n.idle,o/f[this.gear])),y=this.gear===0?Math.max(m,Math.min(x,.79)*n.limit):m,E=Eh(n,this.gear,y),M=this.shift>0||p||this.cut||o>=f[this.gear]?0:this.thr*Math.min(11.5,E);if(this.man){this.limiterHold=0;let wt=o/f[this.gear];this.gear&&(M*=Ht(.36,1,Qt(.12,.52,wt))*(wt>.5?1:Math.min(1,2.4*f[0]/f[this.gear]))),wt>1?(M=0,o-=Math.min(2.5+6.5*gt((wt-1)/.5,0,1),(wt-1)*60)*(this.air?0:u)*t):this.thr<.05&&o>2&&(o-=wt*wt*1.6*t)}let S=this.ov=this.man&&!this.air&&l>5?gt((o/f[this.gear]-1.02)/.42,0,1):0;this.ot=S?(this.ot||0)+t:0,this.kick&&S&&!this.wh&&(c-=this.kick*Math.min(.7,l*.03)),this.kick=0;let R=this.air?0:e.brake,_=this.air?0:e.rear,b=this.wh,D=this.stop>.02,C=!this.air&&Math.abs(c)>2&&l>5,I=gt((this.Fr+this.Ff)/Bi,.25,1.5);this.rearHold=b&&_>.05?this.rearHold+t:0;let U=b?_*Ht(.48,1,Qt(.15,.38,this.rearHold)):_,Z=0,N=0;if(this.air){if(this.yawV+=(-e.steer*(e.rear?5.2:1.1)-this.yawV)*Math.min(1,t*4),this.yaw+=this.yawV*t,this.rot+=this.yawV*t,this.lean+=(e.steer*(e.rear?.35:.75)-this.lean)*Math.min(1,t*5),!e.rear&&!e.steer&&Math.abs(this.rot)<1.2){let wt=-this.rot*3.2*t;this.yaw+=wt,this.rot+=wt}}else{let wt=12.5*u*I;_&&l>3?wt*=.34:S>.05?wt*=Ht(.95,.72,S):C&&this.thr>.35?wt*=.46:C&&(wt*=.72),this.thr>.8&&n.a>8&&Math.abs(this.st)>.75&&l<17&&l>5&&!b&&(wt*=.72),this.hitT>0&&(wt*=1-.22*this.hitT/.5*(this.hs||0));let ie=s.ground(this.x+a.x*.5,this.z+a.z*.5).h-s.ground(this.x-a.x*.5,this.z-a.z*.5).h;h.type!=="asphalt"&&Math.abs(ie)<1.2&&(c-=Bi*ie*.55*t);let re=Math.hypot(o,c);c+=gt(-c*9,-wt,wt)*t,C&&(o+=(re-Math.hypot(o,c))*.62*Math.sign(o)),this.scr>.05&&(o-=Math.sign(o)*Math.min(Math.abs(o),1)*(2.3+(h.type==="asphalt"?0:2.5))*t);let de=n.rolling+(this.thr<.05&&o>1?(n.two?.55:1.04)*(.6+this.rpm):0);{let j=n.knob?.5:1;h.type==="grass"?de+=(1.1+Math.abs(o)*.085)*j:h.type==="gravel"?de+=.6*j:h.type==="dirt"?de+=(.5+Math.abs(o)*.02)*j:n.knob&&(de+=.25)}o-=(Math.sign(o)*Math.min(Math.abs(o),1)*de+n.c*o*Math.abs(o))*t;let Me=(b?5.5:D?3:10.8)*Ht(1,u,.8)*Math.min(1,I+.15),B=Math.min(Math.abs(o)*.36,Me/Math.max(l,1));if(Z=-this.st*B*Math.sign(o||1),_&&l>4&&!b?Z-=this.st*1.5:S>.05&&!b&&(Z+=Math.sin(this.ot*21)*.16*S*Math.exp(-this.ot*1.6)),C&&(Z+=gt(-c/l,-1,1)*1.35,Z-=this.st*.72*this.thr),b){let j=this.st*Ht(.1,.36,Qt(2,9,l));this.lrV+=((j-this.lean)*16-this.lrV*7.5)*t,this.lean+=this.lrV*t,this.yawV+=(-Bi*Math.tan(this.lean)/Math.max(l,5.5)*Math.sign(o||1)-this.yawV)*Math.min(1,t*7)}else this.lrV=0,this.yawV+=(Z-this.yawV)*Math.min(1,t*9*Math.min(1,I+.2));this.yaw+=this.yawV*t,this.beta=l>4?Math.atan2(c,Math.abs(o)):0,this.slideV=Math.abs(c);let w=gt(-Math.atan(l*this.yawV/Bi)*.95,-.92,.92);if(b||(this.lean+=(w-this.lean)*Math.min(1,t*8)),Math.abs(this.beta)>1.32&&l>9)return this.doCrash("Lowside")}R&&o<.6&&this.thr<.05&&(o=Math.max(o-3*t,-2));let J=o,Q=this.air?this.vx:r.x*o+a.x*c,tt=this.air?this.vz:r.z*o+a.z*c;this.cx+=Q*t,this.cz+=tt*t;let dt=this.fwd(),$=this.XF,X=e.body,ht=.1*X,bt=(wt,ie)=>{let re=Math.cos(this.P),de=Math.sin(this.P),Me=wt*re+(xr-ie)*de,B=this.cx+dt.x*Me,w=this.cz+dt.z*Me,j=this.gh(B,w),G=this.gh(B+dt.x*.22,w+dt.z*.22),V=this.gh(B-dt.x*.22,w-dt.z*.22),Y=G-j>.6||j-V>.6;return{h:j,s:Y?0:Math.atan2(G-V,.44)}},Nt=bt(-_i,this.cr),ct=bt($,this.cf),St=Math.cos(this.P);this.Pg=St<.45&&!this.air?Nt.s:Math.atan2(ct.h-Nt.h,Math.max(this.L*Math.abs(St),.6)),this.Ps+=gt(this.Pg-this.Ps,-1.1*t,9*t);let Rt=this.P-this.Ps,Dt=4,_t=t/Dt,At=0,Wt=0,Ft=0,oe=0,be=M*Ht(1,u,.25);for(let wt=0;wt<Dt;wt++){let ie=Math.cos(this.P),re=Math.sin(this.P),de=-Bi,Me=0,B=[];for(let[q,k,nt,T]of[[-_i,Nt,"cr",X1],[$,ct,"cf",q1]]){if(nt==="cr"&&this.wh&&!this.air&&re>.8){let pt=this.cr+(.05+Rs*.9*ie-this.cr)*Math.min(1,_t*8),L=k.h+_r+_i*re+(xr-pt)*ie;if(L>this.Y-.12){this.cr=pt,this.Y=L,this.vy=Math.tan(k.s)*o,B.push([nt,k,-_i*ie+(xr-pt)*re,-_i*re-(xr-pt)*ie-_r,-Math.sin(k.s),Math.cos(k.s),Bi]),Ft+=Bi/Dt;continue}}if(nt==="cf"&&this.wh&&re>.8){this.cf=0;continue}let v=this[nt],F=ie>.3?xr-(this.Y+q*re-k.h-_r)/ie:this.Y-k.h<.55?9:-1;if(F<=0){this[nt]=Math.max(0,v-2.2*_t);continue}if(F>ma+.3){if((this.air||l<8)&&!this.air&&l<8){this.vx*=-.3,this.vz*=-.3,this.cx-=Q*t*2,this.cz-=tt*t*2,this.place();return}if(this.air&&ie<.3||!this.air||F>1.2)return this.doCrash(this.air?"Verlandet":"Wand")}let it=q*ie+(xr-Math.min(F,ma))*re,K=q*re-(xr-Math.min(F,ma))*ie-_r,rt=-Math.sin(k.s),ft=Math.cos(k.s),H=(o-this.om*K)*rt+(this.vy+this.om*it)*ft;this.air&&(Wt=Math.max(Wt,-H));let W=T*F-H*(H<0?5:7)+(F>.2?420*(F-.2):0);if(W=gt(W,0,130),F>ma){let pt=H<0?-H/(1+(it*ft-K*rt)**2/Hf):0;this.vy+=pt*ft,o+=pt*rt*.35,this.om+=pt*(it*ft-K*rt)/Hf*.55,this.Y+=(F-ma)*.5,F=ma}this[nt]=F,B.push([nt,k,it,K,rt,ft,W]),nt==="cr"?Ft+=W/Dt:oe+=W/Dt}let w=B.find(q=>q[0]==="cr"),j=B.find(q=>q[0]==="cf"),G=0;for(let[q,k,nt,T,v,F,it]of B){let K=u*1.55*Math.max(it,1.5),rt=0,ft=Math.sign(o)*Math.min(1,Math.abs(o)*2);q==="cr"?(rt+=gt(be,-K,K),rt-=ft*Math.min(K*.9,(C?2.6:4.2)*u*U)):rt-=ft*Math.min(K,7.6*u*R*(b?0:1)),q==="cr"&&R&&!b&&(rt-=ft*Math.min(K*.5,1.9*u*R));let H=rt*F+it*v*.9,W=it*F-rt*v;At+=H/Dt,de+=W;let pt=nt+ht;Me+=(pt*W-T*rt*F-T*it*v*.4)/Hf,o+=H*_t}let V=w&&!j,Y=j&&!w;if(V&&!this.air&&(ie>.2||this.wh))G=V1(Rt,this.om,l,this.thr,X,_,e.scrape,this.pullTime,this.rearHold),X>0&&this.thr>0&&(this.pullTime+=_t),this.vy+=G*.62*Math.max(0,ie)*_t;else if(Y&&!this.air&&(this.stop>.015||R)&&l>.5){let q=Math.max(0,-Rt),k=-Bi*.62/u0*Math.cos(q)*1.2;R&&l>1.2&&(k+=(9.2*u*R*.6+Math.max(0,-X)*5.2)/u0-Math.max(0,X)*5),q>.4&&(k-=(q-.4)*7),G=-k,this.om*=1-2*_t,this.vy+=k*.7*_t}else G=Me,!this.air&&B.length&&(X>0&&this.thr>.15&&!R&&!_&&(G+=X*(n.pop+12)*this.thr*Qt(.15,.81,o)),X<0&&R&&(G+=X*7),X>0&&!R&&!_&&l>4&&(G+=X*2.2)),this.om*=1-(B.length?3.2:0)*_t;if(!B.length&&this.air){let q=Math.atan2(this.vy,Math.max(l,3))*(this.vy<0?.8:.55),k=Math.abs(this.flip)>2.2;if(Math.abs(X)>.1)G=gt(X*6.2-this.om*1.05,-9,9)*1.15;else{let nt=Math.atan2(Math.sin(q-this.P),Math.cos(q-this.P));G=(k&&Math.abs(nt)>1?0:gt(nt,-.8,.8)*7)-this.om*2.6}}this.om=gt(this.om+G*_t,-9,9),this.vy+=de*_t,this.P+=this.om*_t,this.Y+=this.vy*_t,this.air&&(this.flip+=this.om*_t)}if(this.Fr+=(Ft-this.Fr)*Math.min(1,t*20),this.Ff+=(oe-this.Ff)*Math.min(1,t*20),this.acc=At,this.air){let wt=o-J;this.vx+=r.x*wt,this.vz+=r.z*wt}else Math.abs(o)<.3&&!this.thr&&!R&&Math.abs(Math.sin(this.Pg))<.12&&(o*=1-4*t),this.vx=r.x*o+a.x*c,this.vz=r.z*o+a.z*c;let Yt=Ft>0,Pe=oe>0;if(this.wh=!this.air&&Yt&&!Pe&&Rt>.05,this.fT=Pe&&!Yt&&!this.air?this.fT+t:0,this.stop=this.fT>.03&&(R||this.stop>.02)?Math.max(0,this.Ps-this.P):0,this.stop>1.1)return this.doCrash("\xDCberschlag");if(this.wh&&Rt>2)return this.doCrash("Hintn obi");if(!this.air&&!this.wh&&St<.25&&Math.abs(Rt)>1.25)return this.doCrash("Hintn obi");Pe&&(this.pullTime=0),this.place();let we=!1;if(this.wh&&Rt>1){let wt=this.fwd();for(let[ie,re]of n.tail||[[-.285,.49],[-.237,.655]]){let de=n.tail?1:n.s,Me=ie*de,B=re*de,w=Math.cos(this.P),j=Math.sin(this.P),G=Me*w-B*j,V=this.hy+Me*j+B*w-this.gh(this.hx+wt.x*G,this.hz+wt.z*G);V<.006&&(we=!0,this.tx=this.hx+wt.x*G,this.tz=this.hz+wt.z*G,this.ty=this.hy+Me*j+B*w-V,V<0&&(this.P+=gt(V/Math.max(.3,B*j-Me*w),-.08,0)))}}if(we){if(!this.scr&&(this.hitOm=this.om,this.emit("scrape",this.om),this.om>1.95))return this.doCrash("Hintn obi");this.om=Math.min(this.om,0),this.scr=.12;let wt=.15+.45*this.thr+.03*be+(e.scrape?.18:0)-2.5*_;if(this.press=gt(this.press+wt*t,0,1),this.press>=1)return this.doCrash("Hintn obi");l<2&&(this.om-=.9),this.place()}else this.scr=Math.max(0,this.scr-t),this.scr||(this.press=0);if(!Yt&&!Pe)this.off+=t,!this.air&&this.off>.05&&(this.air=!0,this.airT=this.off,this.flip=0,this.rot=0,this.yawV*=.3,this.stop=0,this.wh=!1,this.om=gt(this.om,-1.2,1.6),this.x0=this.x,this.z0=this.z,this.emit("jump")),this.air&&(this.airT+=t);else if(this.off=0,this.air){let wt=Yt&&Pe?this.Pg:Yt?Nt.s:ct.s,ie=Math.atan2(Math.sin(this.P-this.Pg),Math.cos(this.P-this.Pg)),re=this.fwd(),de=this.vx*re.x+this.vz*re.z,Me=Math.abs(Math.atan2(this.vx*-re.z+this.vz*re.x,de)),B=Wt;if(ie>1||ie<-.75||B>21||this.pose>.55&&this.airT>.25)return this.doCrash(this.pose>.55?"Haxn no oben":"Verlandet");if(Me>1&&l>4&&Me<2.3)return this.doCrash("Quer aufkemma");if(this.air=!1,this.Ps=this.Pg,this.P=this.Pg+ie,this.om=gt(this.om*.35,-3,X>.1?1:.2),Me>2.3){this.yaw+=Math.PI,this.P=-this.P;let w=this.fwd();this.cx=this.x-w.x*0,this.cz=this.z,this.Pg=this.Ps=-this.Pg,this.place()}this.emit("land",{t:this.airT,vn:B,flips:Math.round(Math.abs(this.flip)/6.283+(Math.abs(this.flip)>4.6?.12:-.2)),back:this.flip>0,spin:Math.round(Math.abs(this.rot)/Math.PI)*180,dist:Math.hypot(this.x-this.x0,this.z-this.z0),clean:Math.abs(ie)<.25}),this.airT=0}(Math.abs(this.x)>kt-12||Math.abs(this.z)>kt-12)&&(this.vx*=-.4,this.vz*=-.4,this.x=gt(this.x,13-kt,kt-13),this.cx=gt(this.cx,13-kt,kt-13),this.cz=gt(this.cz,13-kt,kt-13),this.place());let Ee=this.air?this.spin:o/.305+(this.slideV>2?this.thr*14:0);this.spin=this.air?Ht(this.spin,o/.305+this.thr*30,t*3):e.rear&&l>3?this.spin*(1-8*t):Ee,this.spinF=this.Ff<.05||this.air?this.spinF*(1-.5*t):o/.3,this.collide(),this.stunt.update(t,this)}collide(){let t=this.fwd();for(let e of[.15,1.35]){let n=this.x+t.x*e,s=this.z+t.z*e,r=this.y+(this.air?Math.sin(this.P)*e:0),a=(c,l,h,u)=>{let f=-(this.vx*c+this.vz*l);if(this.x+=c*h,this.z+=l*h,this.cx+=c*h,this.cz+=l*h,this.hx+=c*h,this.hz+=l*h,f>0){if(f>(u==="leit"?8.5:u==="reifen"?9:u==="zaun"||u==="tunnel"?8:6))return this.vx+=c*f*1.35,this.vz+=l*f*1.35,this.doCrash({kuh:"Muuuh!",baum:"Baum",haus:"Hauswand",auto:"Blechschaden",heu:"Heuballen",leit:"Leitschiene",zaun:"Weidezaun",mast:"Mast",rentner:"Hoit aus, Bua!",tunnel:"Tunnelwand"}[u]||"Eini grennt"),!0;this.vx+=c*f*1.15,this.vz+=l*f*1.15,f>2&&this.emit("thump",f/8)}},o=!1;if(this.w.near(n,s,c=>{if(o||r>c.h)return;let l=n-c.x,h=s-c.z,u=c.r+.28,f=Math.hypot(l,h);f<u&&f>.001&&(o=a(l/f,h/f,u-f,c.kind))}),o)return;for(let c of this.boxesNow||this.w.boxes){let l=n-c.x,h=s-c.z;if(Math.abs(l)>c.r+1||Math.abs(h)>c.r+1||r>c.top)continue;let u=l*c.c-h*c.s,f=l*c.s+h*c.c,d=c.hw+.28-Math.abs(u),p=c.hd+.28-Math.abs(f);if(d<=0||p<=0)continue;let[x,g,m]=d<p?[Math.sign(u)*c.c,-Math.sign(u)*c.s,d]:[Math.sign(f)*c.s,Math.sign(f)*c.c,p];if(c.kind==="auto"&&-(this.vx*x+this.vz*g-(c.vx*x+c.vz*g))>6)return this.vx=c.vx*.6+x*3,this.vz=c.vz*.6+g*3,this.x+=x*m,this.z+=g*m,this.doCrash("Blechschaden");if(a(x,g,m,c.kind))return}}}doCrash(t){if(this.stunt=new Eo,this.wh=!1,this.crash)return;this.crash=.001,this.why=t;let e=this.speed;this.emit("crash",t),this.gy=this.y,this.slideSide=Math.sign(this.lean||this.beta||1)||1,this.cp=this.P,this.stop=0,this.cvy=this.air?this.vy:1+e*.05,this.air=!1,this.bail={p:new Ve(this.x-Math.sin(this.yaw)*.6,this.y+1.2,this.z-Math.cos(this.yaw)*.6),v:new Ve(this.vx*.95,2.6+e*.1,this.vz*.95),r:new fn(0,this.yaw,0),w:new Ve(-2-e*.22,(Math.random()-.5)*3,(Math.random()-.5)*4),rest:0}}stepCrash(t){this.crash+=t;let e=this.bail,n=this.x+this.vx*t,s=this.z+this.vz*t,r=!1;this.w.near(n,s,u=>{this.y<u.h&&Math.hypot(n-u.x,s-u.z)<u.r+.5&&(r=!0)});for(let u of this.w.boxes){let f=n-u.x,d=s-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.5&&Math.abs(f*u.s+d*u.c)<u.hd+.5&&this.y<u.top&&(r=!0)}r?(this.vx*=-.25,this.vz*=-.25):(this.x=n,this.z=s);let a=this.gh(this.x,this.z);if(this.cvy-=Bi*t,this.y+=this.cvy*t,this.y<a){this.cvy<-3&&this.emit("thump",Math.min(1,-this.cvy/10)),this.y=a,this.cvy=Math.max(0,-this.cvy*.25);let u=Math.max(0,1-7.5*t/Math.max(this.speed,.1));this.vx*=u,this.vz*=u}let o=Math.atan2(Math.sin(this.cp),Math.cos(this.cp));this.cp=o+(this.slope()-o)*Math.min(1,t*4),this.P=this.cp,this.lean+=(this.slideSide*1.42-this.lean)*Math.min(1,t*5),this.yaw+=this.slideSide*-.25*this.speed*t*.4,this.spin*=1-t,this.spinF*=1-t,this.thr=0,this.rpm+=(this.spec.idle-this.rpm)*t*3,e.v.y-=Bi*t;let c=e.p.clone().addScaledVector(e.v,t),l=!1;for(let u of this.w.boxes){let f=c.x-u.x,d=c.z-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.4&&Math.abs(f*u.s+d*u.c)<u.hd+.4&&c.y<u.top&&(l=!0)}this.w.near(c.x,c.z,u=>{c.y<u.h&&Math.hypot(c.x-u.x,c.z-u.z)<u.r+.35&&(l=!0)}),l?(e.v.x*=-.3,e.v.z*=-.3):e.p.copy(c);let h=this.gh(e.p.x,e.p.z)+.2;if(e.p.y<h){e.p.y=h,e.v.y<-2&&this.emit("thump",Math.min(1,-e.v.y/9)),e.v.y=Math.abs(e.v.y)*.28;let u=Math.max(0,1-9*t/Math.max(Math.hypot(e.v.x,e.v.z),.1));e.v.x*=u,e.v.z*=u,e.w.multiplyScalar(1-5*t),e.rest=Math.min(1,e.rest+t*1.6)}if(e.r.x+=e.w.x*t,e.r.y+=e.w.y*t*.5,e.r.z+=e.w.z*t,e.rest>0){let u=Math.round((e.r.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.r.x+=(u-e.r.x)*Math.min(1,t*6*e.rest),e.r.z*=1-t*3}}},ga=new Ge,f0=new Vt,To=new Ve,_a=new Ve,ya=new Ve,_n=new Ve,Gf=new Ve;function d0(i,t,e,n){_a.subVectors(t,e).normalize(),ya.copy(n).negate(),ya.addScaledVector(_a,-ya.dot(_a)).normalize(),To.crossVectors(_a,ya),f0.makeBasis(To,_a,ya),i.quaternion.setFromRotationMatrix(f0),i.position.copy(t)}function yr(i,t,e,n,s,r,a){_n.subVectors(n,e);let o=_n.length(),c=n.clone();o>(s+r)*.999&&(o=(s+r)*.999,c.copy(e).addScaledVector(_n.normalize(),o)),_n.subVectors(c,e).normalize();let l=gt((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-l*l);Gf.copy(a).addScaledVector(_n,-a.dot(_n)).normalize();let u=e.clone().addScaledVector(_n,s*l).addScaledVector(Gf,s*h),f=Gf.clone();d0(i,e,u,f),d0(t,u,c,f)}var p0=new Ge,m0=new fn,g0=(i,t)=>new Ve(i.x*t,i.y,i.z),Vf=new WeakMap;function K1(i){if(Vf.has(i.geometry))return Vf.get(i.geometry);let t=i.geometry,e=t.attributes.position.count,n=new ue,s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new Ve,c=[0,1,2].map(l=>t.attributes["_w"+l]);for(let l=0;l<e;l++){o.fromBufferAttribute(t.attributes.position,l).applyMatrix4(i.matrixWorld).toArray(s,l*3);let h=[];c.forEach((f,d)=>h.push([f.getX(l),d*3],[f.getY(l),d*3+1],[f.getZ(l),d*3+2])),h.sort((f,d)=>d[0]-f[0]);let u=h[0][0]+h[1][0]+h[2][0]+h[3][0]||1;for(let f=0;f<4;f++)r[l*4+f]=h[f][1],a[l*4+f]=h[f][0]/u}n.setAttribute("position",new ee(s,3));for(let l of["normal","uv","color"])t.attributes[l]&&n.setAttribute(l,t.attributes[l]);return n.setAttribute("skinIndex",new ee(r,4)),n.setAttribute("skinWeight",new ee(a,4)),n.setIndex(t.index),Vf.set(i.geometry,n),n}function Z1(i){return i.auto?{y:.787,slope:.045}:i.angelEye?{y:.941,slope:.16}:i.base==="foehn"?{y:.98,slope:.17}:i.base==="lawine"?{y:.94,slope:.17}:i.base?{y:.933,slope:.15}:i.pro?{y:.957,slope:.11}:{y:.937,slope:.09}}var th=class{constructor(t,e,n=r=>r,s={}){this.S=s,this.r0=s.r||.305,this.root=new ke,this.root.rotation.order="YXZ",this.tilt=new ke,this.root.add(this.tilt);let r=this.m=t;this.tilt.add(r);let a=r.getObjectByName("bike").scale.x;this.s=a,r.position.set(0,-this.r0*a,s.base?-s.s*1.485/2:-.72*a),r.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0,m.material.map&&(m.material.map.anisotropy=8),m.material.normalMap&&(m.material.normalMap.anisotropy=4),m.material.name==="drl"&&(m.material.emissiveIntensity=2.2))});for(let m of["chassis","swing","steer","fork","wheelF","wheelR"])this[m]=r.getObjectByName(m);this.b=r.getObjectByName("bike"),s.angelEye&&l0(this.steer),s.base==="foehn"&&r.traverse(m=>{if(!/Seitenst/.test(m.name)||/Seitenst/.test(m.parent?.name||""))return;let y=-.11,E=.205,M=-1.48,S=Math.cos(M),R=Math.sin(M);m.rotation.x=M,m.position.set(0,y-(y*S-E*R),E-(y*R+E*S))}),this.frontRadius=this.wheelF.userData.radius||s.rf||s.r||.3,this.rearRadius=this.wheelR.userData.radius||this.r0,this.armLength=Math.abs(this.wheelR.position.z)||.55,this.q0=this.steer.quaternion.clone(),this.sw0=this.swing.quaternion.clone(),this.fy=this.fork.position.y,this.b.updateMatrixWorld(!0),this.by=this.b.position.y,this.ch0=this.chassis.position.y,this.st0=this.steer.position.y,this.sy0=this.swing.position.y,this.grip=[1,-1].map(m=>this.steer.worldToLocal(this.b.localToWorld(s.grip?new Ve(m*s.grip[0],s.grip[1],s.grip[2]):new Ve(m*.338,1.128,-.291)))),this.wf=0,this.wr=0,this.r=new ke,this.b.add(this.r),this.part={};let o=this.part,c=e.getObjectByName("rig"),l=JSON.parse(c.userData.bind),h=e.getObjectByName("suit");this.wrist=new Ve(...JSON.parse(c.userData.wrist));let u=m=>m.traverse(y=>{y.isMesh&&(y.castShadow=y.receiveShadow=!0,y.material=n(y.material))}),f=(m,y,E,M)=>{let S=e.getObjectByName(m).clone(!0);return u(S),(E||this.r).add(S),S.position.set(0,0,0),M&&(S.scale.x*=-1),y&&(o[y]=S),S},d=Object.keys(l),p=[],x=[];this.bq={};for(let m of d){let y=new Ci,E=new Vt().fromArray(l[m]);this.r.add(y),o[m]=y,p.push(y),x.push(E.clone().invert()),this.bq[m]=new Ge().setFromRotationMatrix(E).invert()}h.updateWorldMatrix(!0,!0);let g=new $i(p,x);h.traverse(m=>{if(!m.isMesh)return;let y=K1(m),E=new Zi(y,n(m.material));E.frustumCulled=!1,E.castShadow=E.receiveShadow=!0,this.r.add(E),E.bind(g,new Vt),(this.suit||=[]).push(E)}),f("head","head");for(let m of[0,1])f("hand","hand"+m,null,m),f("foot","foot"+m,null,m),f("shaft",null,o["sh"+m],m);this.rot0=new Ge().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert(),this.seat=Z1(s),this.hip=new Ve(0,.995,.13),this.pitchT=-.42,this.twist=0,this.foot=[0,0],this.p={}}update(t,e,n,s){let r=this,a=Math.min(1,t*9),o=e.fwd(),c=r.r0,l=r.S,h=l.sit||[0,0,0];e.crash?(r.root.position.set(e.x,e.y+c,e.z),e.comp=0):(r.root.position.set(e.hx,e.hy-.305+c,e.hz),e.comp=Rs-(e.cr+e.cf)/2),r.ww=e.crash?0:gt((r.ww||0)+(e.wh?t*8:-t*4),0,1);let u=r.ww*Math.atan2(Math.sin(e.P-e.Ps),Math.cos(e.P-e.Ps));r.root.rotation.set(e.P-u,e.yaw,0);let f=e.lean;r.tilt.quaternion.setFromAxisAngle(ya.set(0,0,1),-f).multiply(ga.setFromAxisAngle(To.set(1,0,0),u)),r.tilt.position.set(Math.sin(f)*-c*0+(e.air?0:-c*Math.sin(-f)*0),0,0),e.air||(r.tilt.position.y=-c+c*Math.cos(f)+(e.crash?Math.abs(Math.sin(f))*.12:0),r.tilt.position.x=c*Math.sin(f));let d=e.crash?0:e.cr-Rs,p=e.crash?0:e.cf-Rs;r.swing.quaternion.copy(r.sw0).premultiply(ga.setFromAxisAngle(To.set(1,0,0),-d/r.armLength)),r.fork.position.y=r.fy+gt(p,-.1,.14),r.wr=(r.wr-e.spin*t*.305/r.rearRadius)%(2*Math.PI),r.wf=(r.wf-e.spinF*t*.3/r.frontRadius)%(2*Math.PI),r.wheelR.rotation.set(r.wr,0,0),r.wheelF.rotation.set(r.wf,0,0);let x=e.crash?.5:gt(-e.beta*.85,-.6,.6)*(e.air?0:1)-e.st*gt(1-e.speed/12,.05,1)*.5+(e.air?e.lean*.5:0)+(e.wh?e.st*.5*gt(1-e.speed/12,.05,1)-e.lean*.22:0);if(r.sa=Ht(r.sa||0,x,a),r.steer.quaternion.copy(r.q0).multiply(ga.setFromAxisAngle(_a.set(0,1,0),r.sa)),e.crash&&e.bail)return this.ragdoll(t,e);r.r.parent!==r.b&&(r.b.add(r.r),r.r.position.set(0,0,0),r.r.rotation.set(0,0,0));let g=gt((e.P-e.Ps)*2.2,0,1),m=e.air?1:0,y=e.surf!=="asphalt"&&e.speed>5?1:0,E=e.wh?0:Math.max(m,y*.8,e.stop*2>1?1:e.stop*2),M=gt(Math.abs(e.beta)*2.2-.25,0,1)*(1-m),S=gt(Math.abs(e.lean)*1.8-.75,0,1)*(1-m)*(1-g),R=n.body,_=.995+E*.16-g*.02,b=.13+g*.07+E*.1+Math.max(0,-R)*-.1+Math.max(0,R)*(.04+m*.08)+e.stop*.25,D=(e.lean*.13+g*(e.st*.07+e.lean*.1))*(1-m),C=-.4-E*.38+g*.13+Math.max(0,R)*.08-Math.max(0,-R)*.25+e.stop*.35,[,I,U,Z,N]=e.stunt.weights,J=I+U+Z+N,Q=r.seat,tt=e.wh||!m&&g>.65,dt=tt?Qt(.1,.65,e.P-e.Ps):0,$=tt?Qt(1,1.45,e.P-e.Ps):0,X=e.pose,ht=e.poseK;X>0&&(ht==="super"&&(_=Ht(_,1.42,X),b=Ht(b,.62,X),C=Ht(C,-1.38,X)),ht==="nohand"&&(C=Ht(C,.22,X),_=Ht(_,1.04,X),b=Ht(b,.16,X)),ht==="nacnac"&&(_=Ht(_,1.2,X),D=Ht(D,-.16,X)),ht==="heel"&&(_=Ht(_,1.22,X))),_+=h[0],b+=h[1],C+=h[2],tt&&(D*=.16,b=.19+.08*dt,_=Q.y+(b-.4)*Q.slope+.063,C=-.31+.34*dt-.18*$),J&&(D=Ht(D,0,J),b=Ht(b,.4,J),_=Ht(_,Q.y+.405,J)+.043*N,C=Ht(C,-.98,J)-.09*N),s&&(D-=.075,_-=.022,_+=Math.sin(performance.now()/900)*.004),r.hip.x+=(D-r.hip.x)*a,r.hip.y+=(_-(tt?0:e.comp*.5)-r.hip.y)*a,r.hip.z+=(b-r.hip.z)*a,r.pitchT+=(C-r.pitchT)*a,r.twist+=(gt(r.sa*.5+e.st*-.1,-.4,.4)-r.twist)*a;let bt=r.part,Nt=new Ge().setFromEuler(new fn(r.pitchT,r.twist,(e.lean*(.28-.16*g)-(r.sl=Ht(r.sl||0,e.st*g,a*.6))*.13)*(1-m),"YXZ"));bt.torso.position.copy(r.hip),bt.torso.quaternion.copy(Nt);let ct=(At,Wt,Ft)=>new Ve(At,Wt,Ft).applyQuaternion(Nt).add(r.hip);r.b.updateWorldMatrix(!1,!0);let St=r.b.matrixWorld.clone().invert(),Rt=St.multiply(r.steer.matrixWorld),Dt=new Ge().setFromRotationMatrix(Rt).multiply(r.rot0),_t=r.grip.map((At,Wt)=>At.clone().applyMatrix4(Rt).add(g0(r.wrist,Wt?-1:1).applyQuaternion(Dt)));if(dt&&!X){for(let At=0;At<2;At++){let Wt=ct(At?-.188:.188,.467,-.025).sub(_t[At]),Ft=Math.sqrt(Math.max(0,(Bf+jl-.003)**2-Wt.x**2-Wt.y**2));r.hip.z-=Math.max(0,Wt.z-Ft)*dt}bt.torso.position.copy(r.hip)}bt.head.position.copy(ct(0,.6,-.02)),bt.head.quaternion.setFromEuler(new fn(gt(-(e.P-e.Ps)*.55-.05-$*.25,-.75-$*.4,.3)+(X>0&&ht==="super"?.3*X:0),r.twist+gt(-e.st*.3+e.beta*-.5,-.6,.6),e.lean*.55*(1-m),"YXZ"));for(let At of[0,1]){let Wt=At?-1:1,Ft=_t[At],oe=X>0&&ht==="nohand"?Qt(0,1,X):0;oe&&Ft.lerp(ct(Wt*.66,.7,.05),oe),yr(bt["ua"+At],bt["fa"+At],ct(Wt*.188,.467,-.025),Ft,Bf,jl,_n.set(Wt*.9,.3+e.lean*-Wt*.3,.35).clone()),r.setHand(At,Dt,oe,Wt);let be=!tt&&e.slideV>0&&(M>.05||S>.05)&&Math.sign(e.lean||-e.beta)===Wt?Math.max(M,S):0;r.foot[At]+=((be>.2?1:0)-r.foot[At])*Math.min(1,t*7);let Yt=l.ft?new Ve(Wt*l.ft[0],l.ft[1],l.ft[2]):new Ve(Wt*.172,.468,.15),Pe=r.foot[At];Yt.lerp(_n.set(Wt*.5,.4+0,-.42),Pe);let we=new Ve(Wt*(.24+Pe*.5+Math.max(0,r.sl*Wt)*.75),.35,-1);s&&At&&(Yt.set(-.235,.104,.075),we.set(-.35,.2,-1));let Ee=Pe*.6;if(X>0){let de=Qt(0,1,X);ht!=="nohand"&&!(ht==="nacnac"&&At)&&(Ee=de),ht==="super"&&(Yt.lerp(_n.set(Wt*.13,1.35,1.42),de),we.set(Wt*.2,-1,0)),ht==="nacnac"&&!At&&Yt.lerp(_n.set(-.62,1.02,.62),de),ht==="heel"&&(Yt.lerp(_n.set(Wt*.1,1.3,-.62),de),we.set(Wt*1,.3,0))}let wt=(At?I+Z:U)+N,ie=At?U:I,re=At?0:Z;if(J){let de=4*wt*(1-wt),Me=.4+Wt*.06*N,B=gt(e.om*.08,-.06,.06);Yt.multiplyScalar(1-J),Yt.addScaledVector(_n.set(Wt*(.025+.04*N),Q.y+.09+(Me-.4)*Q.slope,Me),wt),Yt.addScaledVector(_n.set(Wt*(.28+.24*$),Q.y+.15+B,1.17-.42*$),ie),Yt.addScaledVector(_n.set(Wt*.9,Q.y+.22,.61),re),Yt.x+=Wt*.23*de,Yt.y+=.14*de,we.lerp(_n.set(Wt*.68,.25,-1),wt),we.lerp(_n.set(Wt*.5,-.8,-.3),ie),Ee=Ht(Ee,.95,ie+re)}yr(bt["th"+At],bt["sh"+At],ct(Wt*.11,0,0),Yt,h0,kf,we),r.setFoot(At,Wt,Ee),wt&&bt["foot"+At].quaternion.slerp(ga.setFromEuler(m0.set(-Math.atan(Q.slope),-Wt*.06,0,"YXZ")),wt)}}setHand(t,e,n,s){let r=this.part,a=r["fa"+t],o=r["hand"+t],c=a.quaternion.clone().multiply(this.bq["fa"+t]);o.quaternion.copy(e).slerp(c,n),o.position.set(0,-jl,0).applyQuaternion(a.quaternion).add(a.position).sub(g0(this.wrist,s).applyQuaternion(o.quaternion))}setFoot(t,e,n){let s=this.part,r=s["sh"+t],a=s["foot"+t];a.quaternion.setFromEuler(m0.set(-.14,-e*.1,0,"YXZ")),ga.copy(r.quaternion).multiply(p0.setFromAxisAngle(To.set(1,0,0),-.42)),a.quaternion.slerp(ga,n),a.position.set(0,-kf,0).applyQuaternion(r.quaternion).add(r.position)}ragdoll(t,e){let n=this,s=e.bail,r=n.part,a=n.root.parent;n.r.parent!==a&&a.add(n.r),n.r.position.copy(s.p),n.r.rotation.copy(s.r);let o=(1-s.rest)*1,c=e.crash*9;r.torso.position.set(0,0,0),r.torso.rotation.set(0,0,0),r.head.position.set(0,.6,-.02),r.head.rotation.set(Math.sin(c)*.25*o,0,0);for(let l of[0,1]){let h=l?-1:1;yr(r["ua"+l],r["fa"+l],new Ve(h*.188,.467,-.025),new Ve(h*(.5+.1*Math.sin(c+l)),.55+Math.sin(c*1.1+l*2)*.35*o,-.22*o),Bf,jl,new Ve(h,-.5,.4)),n.setHand(l,p0.identity(),1,h),yr(r["th"+l],r["sh"+l],new Ve(h*.11,0,0),new Ve(h*.26,-.78+.2*o,(Math.sin(c+l*3)*.4-.1)*o),h0,kf,new Ve(h*.2,0,-1)),n.setFoot(l,h,1)}}};function x0({riding:i,clearInput:t,turn:e,sound:n,garage:s,toast:r}){let a=document.getElementById("c"),o=document.getElementById("ridePause"),c=document.getElementById("mouseLock"),l=!!a.requestPointerLock&&!matchMedia("(pointer:coarse)").matches,h=()=>document.pointerLockElement===a,u=()=>i()&&!o.open,f=!1,d=!1;c.hidden=!l;function p(){f&&(f=!1,u()&&d&&r("Maus frei. Mit L oder dem Shiftlock-Button erneut versuchen."))}function x(){if(!(!l||!u()||f||h())){d=!0,a.focus({preventScroll:!0}),f=!0;try{a.requestPointerLock()?.catch(p)}catch{p()}}}function g(){h()&&document.exitPointerLock(),document.body.classList.remove("mouseLocked")}function m(){d=!1,g()}function y(){h()||f?m():x()}c.onclick=y,document.addEventListener("pointerlockerror",p),document.addEventListener("pointerlockchange",()=>{if(f=!1,h()&&(!d||!u()))return g();document.body.classList.toggle("mouseLocked",h()),h()||e(0,!0)}),document.addEventListener("mousemove",S=>{u()&&h()&&S.movementX&&e(S.movementX)}),document.addEventListener("contextmenu",S=>{(i()||S.target===a)&&S.preventDefault()}),document.addEventListener("mousedown",S=>{S.button===2&&i()&&S.preventDefault()});function E(){t(),u()&&(o.showModal(),g(),n.ac?.suspend().catch(()=>{}))}function M(){o.open&&(o.close(),n.ac?.resume().catch(()=>{}))}return window.addEventListener("blur",E),document.addEventListener("visibilitychange",()=>{document.hidden&&E()}),document.getElementById("continueRide").onclick=()=>{M(),a.focus({preventScroll:!0}),d&&x()},document.getElementById("pauseGarage").onclick=s,o.addEventListener("cancel",S=>{S.preventDefault(),s()}),{get paused(){return o.open},get locked(){return h()},start(){a.focus({preventScroll:!0}),navigator.userActivation?.isActive!==!1&&x()},stop(){m(),M(),t()},handleKey(S){return i()?o.open?(S.code==="KeyP"&&!S.repeat&&s(),!0):S.altKey||S.ctrlKey||S.metaKey?!1:S.code==="Tab"?(S.preventDefault(),!0):S.code==="KeyL"&&l?(S.repeat||y(),!0):S.code==="Escape"&&(h()||f)?(m(),!0):!1:!1}}}var _0={foehn:6436944,gams:4560899,gelse:3409752,hornisse:4573179,krampus:4437234,lawine:4562265,props:321692,rider:2116832,trees:62348,rr555:1557817,rr50:1400840,radical:1472568,voca:1572982,rr125:1444098,rr125fmf:1659950,puch:1351935,puchti:1464106,yz429:1525819,yzfmf:1876671,ruby:1938304,midnight:1917449,factory:1927336,classic:1881236};var $1={gelse:1,gams:.6,hornisse:.75,krampus:1,lawine:1,foehn:1.25},J1=[["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Edelstahl",350,"Zwei Kammern, dumpfer Schlag"],A:["DONNER Titan",450,"Leichter und bissiger"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",500,"Tief und richtig laut"],A:["DONNER Titan",600,"Hell, scharf, am meisten Leistung"]}],["luft","Luftfilter",{S:["Serie",0],A:["Offener Sportfilter",180,"Mehr Luft, man h\xF6rt ihn ansaugen"]}],["map","Motorabstimmung",{S:["Serie",0],A:["Rennabstimmung",380,"Mehr Druck und viel mehr Geknalle"]}],["kit","Zylinder",{S:["Serie",0],A:["Rennzylinder mit Kolben",1400,"Der gro\xDFe Brocken"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",160,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",160,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",260,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",260,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],j1=[["kit","Zylinder",{S:["50 ccm Serie",0],A:["70 ccm Sportzylinder",320,"Dreht viel h\xF6her, geht endlich bergauf"],B:["100 ccm Rennmotor",900,"Wassergek\xFChlt, mit K\xFChler hinterm Beinschild"]}],["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Fetter Sportkr\xFCmmer",120,"Richtig dicke Birne, viel Druck"],A:["DONNER Titan Reso",170,"Dreht am h\xF6chsten, schreit am meisten"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",90,"Tiefer und laut"],A:["DONNER Titan",120,"Hell und scharf"]}],["luft","Vergaser",{S:["Serie",0],A:["Rennvergaser, offener Filter",80,"Man h\xF6rt ihn richtig ansaugen"]}],["map","Z\xFCndung",{S:["Serie",0],A:["Rennz\xFCndung",90,"Mehr Drehzahl und mehr Geknalle"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",40,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",40,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",70,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",70,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],Q1={A:{asphalt:1.09,grass:.86,dirt:.88,gravel:.92},C:{asphalt:.88,grass:1.6,dirt:1.3,gravel:1.34}},Xf=i=>{let t=li(i)==="gelse"?j1:J1,e=hi[i]?t.filter(([n])=>n!=="esd"&&n!=="hdr"):t;return[["pops","Pops & Bangs",{S:["Serie",0,"Normaler Motorsound"],A:["Pops & Bangs",200,"Knallen und kurze Flammen beim Gaswegnehmen"]}],["hard","Drehzahlbegrenzer",{S:["Serie",0,"Normaler Begrenzer"],A:["Hardcut",300,"Harte Z\xFCndaussetzer und Knallen am Drehzahllimit"]}],...e]},tb={hdrA:.4,hdrB:.34,esdA:.1,esdB:.08,luftA:.12,mapA:.12},y0={S:2.2,A:5.2,B:9.6},eb={hdrA:.035,hdrB:.028,esdA:.045,esdB:.038,luftA:.02,mapA:.045,kitA:.11},qf=(i,t,e)=>Math.round(Xf(i).find(n=>n[0]===t)[2][e][1]*(t==="pops"||t==="hard"?1:$1[li(i)])/10)*10,vr=(i,t,e)=>Object.assign({pops:"S",hard:"S",hdr:"S",esd:"S",luft:"S",map:"S",kit:"S",ritz:"S",reif:"S"},i.fit?.[t],e),nh=(i,t,e,n)=>n==="S"||!!i.own?.[t]?.includes(e+n),nb=i=>1+Object.keys(i).reduce((t,e)=>t+(eb[e+i[e]]||0),0);function b0(i,t){let n=li(i)==="gelse"?y0[t.kit]/y0.S*(1+Object.keys(t).reduce((s,r)=>s+(tb[r+t[r]]||0),0)):nb(t);return Zo(i,t,n,t.reif==="C")}var Yf=(i,t)=>b0(i,t).ps;function Kf(i,t){let e=Cs[i],n=e.pb&&[...e.pb];n&&t.hdr==="B"&&(n[1]-=.05,n[2]-=.05);let s={};if(li(i)==="gelse"){let r={S:50,A:70,B:100}[t.kit];Object.assign(s,{cc:r,name:e.base?e.name:e.name+" "+r,typ:"Zweitakt \xB7 "+r+" cm\xB3"})}return{...e,id:i,pb:n,...s,...b0(i,t),mu:Q1[t.reif],pops:t.pops==="A",hard:t.hard==="A",flame:i==="foehn"&&t.esd!=="S"}}function S0(i,t){let e=["voca","radical","puchti","yzfmf","rr125fmf","ruby","midnight","classic","factory"].includes(i),n=e?"A":t.esd,s=e?"A":t.hdr;return li(i)==="gelse"?{vol:(n==="S"?.62:n==="A"?1:1.08)*(s==="S"?.85:1.05)*{S:.8,A:1,B:1.15}[t.kit],lp:n==="S"?3400:2e4,bas:n==="B"?5:1,mid:s==="B"?[340,4]:s==="A"?[620,3]:[460,0],pk:n==="A"?[2900,3]:n==="B"?[1100,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:(t.kit==="S"?0:s==="S"?.2:.55)+(t.map==="A"&&s!=="S"?.3:0),deep:1}:{vol:(n==="S"?i==="foehn"?.46:.6:n==="A"?1:1.1)*(s==="S"?1:1.05),lp:n==="S"?2900:2e4,bas:n==="B"?5:n==="S"?1.5:0,mid:s==="A"?[460,3]:s==="B"?[270,4]:[460,0],pk:n==="A"?[2700,3]:n==="B"?[950,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:Math.min(1.35,(n==="S"?.1:n==="A"?.72:.85)+(s==="S"?0:.06)+(t.map==="A"?n==="S"?.25:.42:0)),deep:n==="B"?.87:n==="S"?.95:1.03}}var w0=i=>i<8?0:Math.round(Math.min(i,100)/6+Math.max(0,Math.min(i,400)-100)/4+Math.max(0,i-400)/6),ti={gelse:{main:"#79b7a2",acc:"#f6f1e4",dark:"#1c1d20",frame:"#2a2c30",rim:"#c4c8cc",hub:"#8e9297",fork:"#b9bdc2",anod:"#b9bdc2",spring:"#d8dadc",cover:"#8c8f92",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#8e9297",suit:"#3f7d6b"},gams:{main:"#c8101a",acc:"#c8101a",dark:"#141518",light:"#f3f2ee",num:"#f1f1ee",frame:"#b9bcc0",rim:"#15161a",hub:"#2a2b2f",fork:"#1c1d20",anod:"#1b1c1f",spring:"#c8101a",cover:"#3a3c40",seat:"#1b1c1f",kette:"#777a7e",ritzel:"#2a2b2f",suit:"#c8101a"},krampus:{main:"#121316",acc:"#00b8a6",dark:"#1d1f23",light:"#e9ecea",frame:"#00a594",rim:"#0b0c0e",hub:"#00a594",fork:"#b27c22",anod:"#00a594",spring:"#e8eceb",cover:"#4a4c50",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#00b8a6",suit:"#00a896"},hornisse:{main:"#f2b705",acc:"#0b5d6b",dark:"#141518",light:"#f6f4ec",num:"#f1f1ee",frame:"#0b5d6b",rim:"#17181b",hub:"#0b5d6b",fork:"#b9bdc2",anod:"#2a2c30",spring:"#f2b705",cover:"#55585c",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#0b5d6b",suit:"#e0a800"},lawine:{main:"#eeeff0",acc:"#1440b8",dark:"#15171c",num:"#f4f4f2",frame:"#9ea2a8",rim:"#1440b8",hub:"#1a1b1f",fork:"#b27c22",anod:"#1440b8",spring:"#f0c000",cover:"#4d463d",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#1440b8",suit:"#1440b8"},foehn:{main:"#8f9499",acc:"#6a22e0",dark:"#141518",light:"#f2f2ef",num:"#f2f2ef",frame:"#6a22e0",rim:"#6a22e0",hub:"#1b1c20",fork:"#b9bdc2",anod:"#24272b",spring:"#f2f2ef",cover:"#2c2d31",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#6a22e0",suit:"#6a22e0"}};for(let i of Object.keys(hi))ti[i]=Ld(i);var Zf=[["main","Plastik"],["acc","Dekor"],["dark","Dunkles"],["light","Schrift"],["num","Nummer"],["frame","Rahmen"],["rim","Felgen"],["hub","Naben"],["fork","Gabel"],["anod","Fr\xE4steile"],["spring","Feder"],["cover","Motor"],["ritzel","Kettenrad"],["kette","Kette"],["seat","Sitzbank"],["suit","Fahrer"]],E0=[["Wei\xDF","#f2f2ef"],["Silber","#b9bdc2"],["Grau","#5f646a"],["Schwarz","#141518"],["Rot","#d0111c"],["Orange","#ff6a00"],["Gelb","#ffc800"],["Gold","#b98a2e"],["Giftgr\xFCn","#5ed11a"],["Dunkelgr\xFCn","#14532d"],["Mint","#79b7a2"],["T\xFCrkis","#00a896"],["Hellblau","#3aa7f0"],["Blau","#1440b8"],["Lila","#6a22e0"],["Pink","#ff2d95"]],T0=60,A0={glanz:"Glanz",matt:"Matt",metallic:"Metallic"},Ao=(i,t,e)=>({...ti[t],fin:"glanz",...i.paint?.[t],...e}),v0=i=>new Lt(i),eh={main:"main",accp:"acc",dark:"dark",frame:"frame",rim:"rim",hub:"hub",fork:"fork",anod:"anod",spring:"spring",cover:"cover",sprocket:"ritzel",chain:"kette"};function ib(i,t){let e=ti[t],n=i.name,s=o=>[e[o],o],r;for(n==="pad"?r=[[t==="krampus"?"#17181b":e.acc,t==="krampus"?"dark":"acc"],["#ffffff",null]]:n==="seat"?r=[["#1b1c1f","seat"],["#111214","seat2"],[t==="lawine"?"#e9ebee":e.acc,t==="lawine"?null:"acc"]]:(r=[s("main"),s("dark")],e.acc!==e.main&&r.push(s("acc")),e.light?r.push(s("light"),["#ffffff","light"]):r.push(["#ffffff",null]),n.startsWith("side")&&e.num&&(r=r.filter(o=>o[1]!=="light"),r.push(s("num"))));r.length<5;)r.push(r[0]);let a={pO:{value:r.map(o=>v0(o[0]))},pN:{value:r.map(o=>v0(o[0]))}};i.userData.pal={L:r,u:a},i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pO[5];uniform vec3 pN[5];`).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}`)},i.customProgramCacheKey=()=>"pal",i.needsUpdate=!0}function R0(i,t,e,n){if(hi[t])return Nd(i,ti[t],e,n);i.mats||=(()=>{let s=new Set;i.m.traverse(a=>{a.isMesh&&s.add(a.material)});let r=[...s].filter(a=>eh[a.name]||/^(shroud|side|mask|pad|seat)/.test(a.name));for(let a of r)a.userData.o={r:a.roughness,m:a.metalness,c:a.clearcoat||0},eh[a.name]||ib(a,t);return r})();for(let s of i.mats){let r=eh[s.name];if(r)s.color.set(e[r]);else{let{L:a,u:o}=s.userData.pal;a.forEach((c,l)=>{let h=o.pN.value[l];c[1]?c[1]==="seat2"?h.set(e.seat).multiplyScalar(.55):h.set(e[c[1]]):h.set(c[0])})}if(/^(main|accp|shroud|side|mask)/.test(s.name)){let a=s.userData.o,o=e.fin;s.roughness=o==="matt"?.95:o==="metallic"?.42:a.r,s.metalness=o==="matt"?0:o==="metallic"?.72:a.m,s.clearcoat!==void 0&&(s.clearcoat=!n||o==="matt"?0:o==="metallic"?1:a.c)}}}function C0(i,t){for(let[e,n]of[["h",t.hdr],["e",t.esd],["z",t.kit]])for(let s of"SAB"){let r=i.m.getObjectByName(e+s);r&&(r.visible=s===n)}if(t.reif==="C"&&!i.knob&&(i.knob=[M0(i.wheelF,!0,i.S),M0(i.wheelR,!1,i.S)]),i.knob)for(let e of i.knob)e.visible=t.reif==="C"}function M0(i,t,e){let n=i.userData.radius||e.r||(t?.3:.305),s=e.auto?.052:e.base?t?.055:.069:e.pro?t?.066:.088:t?.06:.08,r=34,a=Math.PI*2/r,o=[],c=new je(1,1,1),l=new Ae;l.rotation.order="XYZ";for(let d=0;d<r;d++){let p=d*a,x=d&1;for(let[g,m,y,E,M]of x?[[-.17,8e-4,.03,.3,.62],[.17,8e-4,.03,.3,.62],[-.8,.0225,.62,.26,.6],[.8,.0225,.62,.26,.6]]:[[0,0,0,.34,.62],[-.52,.0088,.3,.3,.66],[.52,.0088,.3,.3,.66]])o.push([p,g*s,n-m,Math.sign(g)*y,E*s,M*a*n])}let h=new Nn(c,new ae({color:"#1a1b1d",roughness:.92}),o.length),u=new Vt,f=new Vt;return o.forEach(([d,p,x,g,m,y],E)=>{u.makeRotationX(d),l.position.set(p,x-.001,0),l.rotation.set(0,0,-g),l.scale.set(m,.022,y),l.updateMatrix(),h.setMatrixAt(E,f.multiplyMatrices(u,l.matrix))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h),h}var P0=i=>eh[i]||(/^(shroud|side|mask)/.test(i)?"main":i==="seat"?"seat":i==="pad"?"acc":null);var ei=(i,t,e)=>new O(i,t,e),I0=["leg","torso","head","ua0","fa0","ua1","fa1","prop","th0","sh0","th1","sh1"],sb={laut:["Ruhe do, es Rotzbuam!","Geh ham mit dera Krachn!","I hob Mittagsruh!","Bist deppert, so laut!","Mei H\xF6rger\xE4t pfeift scho!","Do foit ma jo der Kaffee oba!","I ruaf de Polizei!","Dreh des Glumpat o!"],schnell:["Do is a Drei\xDFger!","Langsaumer, du W\xFCda!","Is des a Rennbahn, oda wos?","I hob dei Nummer aufgschriem!","Do sp\xFCn Kinder!","Zu meiner Zeit h\xE4tt's des ned gebn!","Den F\xFChrerschein gh\xF6rt da gnumma!"],knall:["Jessas Maria, wer schia\xDFt do?","Is scho Silvester?","Mei Herz! Mei Herz!","Des Trumm is hi, hearst!"],wheelie:["A Radl is vorn a no dran!","Mit zwoa Radl foahrt ma!","Der bricht si no's Gnack!"],sturz:["Des host davon!","I hob's da jo gsogt!","Recht gschiachts da!"],hallo:["Gria\xDF di!","Servas, Bua!","Schens Wetta heit, g\xF6?","Brav foahrst!","Moizeit!","Schene Maschin!","So is recht, schee langsam."],ruhig:["Na oiso, geht jo.","So, jetzt is wieda a Ruah.","De Jugend vo heit..."]},$f;async function F0(){let i=atob((await(await fetch("models/leute.json")).json()).base64),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);$f=JSON.parse(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}var Jf=new ae({vertexColors:!0,roughness:.82,side:Ne}),ih=(i,t,e)=>{let n=i.clone().sub(t).normalize(),s=e.clone().negate();return s.addScaledVector(n,-s.dot(n)).normalize(),new Vt().makeBasis(n.clone().cross(s),n,s).setPosition(i)};function U0(i){if(i.geo)return i;let t=(l,h)=>{let u=atob(l),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return new h(f.buffer)},e=i.geo=new ue,n=(l,h)=>Float32Array.from(l,u=>u*h),s=t(i.col,Uint8Array),r=Float32Array.from(s,l=>(l/255)**2);e.setAttribute("position",new ee(n(t(i.pos,Int16Array),2.2/32767),3)),e.setAttribute("normal",new ee(n(t(i.nor,Int8Array),1/127),3)),e.setAttribute("color",new ee(r,3)),e.setIndex(new ee(t(i.idx,Uint16Array),1)),e.setAttribute("skinIndex",new ee(t(i.si,Uint8Array),4));let a=t(i.sw,Uint8Array),o=new Float32Array(a.length);for(let l=0;l<a.length;l+=4){let h=a[l]+a[l+1]+a[l+2]+a[l+3];for(let u=0;u<4;u++)o[l+u]=a[l+u]/h}e.setAttribute("skinWeight",new ee(o,4)),e.morphTargetsRelative=!0,e.morphAttributes.position=[new ee(n(t(i.dp,Int16Array),.08/32767),3)],e.morphAttributes.normal=[new ee(n(t(i.dn,Int8Array),1/63),3)],e.morphAttributes.color=[new ee(n(t(i.dc,Int8Array),1/127),3)],e.boundingSphere=new Sn(ei(0,1,0),1.5);let c={};for(let l in i.j)c[l]=Array.isArray(i.j[l][0])?i.j[l].map(h=>ei(...h)):ei(...i.j[l]);return i.J=c,i.arm=["ru","lu"].map(l=>{let[h,u,f]=c[l],d=f.clone().sub(h).normalize(),p=u.clone().sub(h);return p.addScaledVector(d,-p.dot(d)).normalize(),{s:h,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[ih(h,u,p),ih(u,f,p)]}}),i.leg=["rl","ll"].map(l=>{let[h,u,f]=c[l],d=ei(0,0,-1);return{s:h,f,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[ih(h,u,d),ih(u,f,d)]}}),i.gl=c.grip.clone().applyMatrix4(i.arm[0].m[1].clone().invert()),i}var va=new fn,rb=new Vt,yi=new O,L0=new Ge,N0=new O,jf=class{constructor(t,e,n,s,r){this.d=U0(t),this.zone=e,this.ph=s()*9,this.k=.97+s()*.06,this.look=[0,0],this.root=new ke,this.root.scale.setScalar(this.k),this.root.visible=!1,Object.assign(this,{x:0,y:-99,z:0,yaw:0,g:0,up:0,wave:0,cool:0,wt:0,dd:999,wk:0,st:0,in:0,state:"weg",wait:0,at:"",hold:""}),this.b=I0.map(()=>new Ci);let a=I0.map((c,l)=>l===7?new Vt().makeTranslation(t.J.grip).invert():l>7?t.leg[l>9?1:0].m[l%2].clone().invert():l>2?t.arm[l>4?1:0].m[(l-3)%2].clone().invert():new Vt),o=this.me=new Zi(t.geo,Jf);o.castShadow=o.receiveShadow=!0,this.b.forEach(c=>this.root.add(c)),this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new $i(this.b,a),new Vt),o.boundingSphere=t.geo.boundingSphere,r&&(this.roll=new jt(r,Jf),this.roll.castShadow=!0,this.root.add(this.roll)),n.add(this.root),this.c={x:0,z:0,r:.34,h:-99,kind:"rentner"}}get head(){return yi.copy(this.d.J.eye).add(N0.set(0,.28,0)).multiplyScalar(this.k).applyAxisAngle(N0.set(0,1,0),this.yaw).add(this.root.position)}pose(t,e,n,s){let r=this.d,a=r.J,o=this.b,c=e+this.ph,l=this.g,h=this.up,u=this.at!=="weg",f=this.wk,d=n.x-this.x,p=n.z-this.z,x=Math.cos(this.yaw),g=Math.sin(this.yaw),m=d*x-p*g,y=d*g+p*x,E=s<34?1:0,M=gt(Math.atan2(-m,-y),-1.5,1.5)*E*(Math.abs(Math.atan2(-m,-y))<2.3?1:0),S=E*gt(Math.atan2(n.y+1.2-this.y-1.5,Math.max(s,2)),-.7,.4);this.look[0]+=(M-this.look[0])*Math.min(1,t*5),this.look[1]+=(S-this.look[1])*Math.min(1,t*4);let R=(u?.3:.14)+h*.1+Math.sin(c*1.3)*.01,_=this.look[0]*(u?.25:.42)+h*Math.sin(c*9)*.05,b=o[1];b.quaternion.setFromEuler(va.set(-R,_,Math.sin(c*.7)*.012,"YXZ")),b.position.copy(a.spine).sub(yi.copy(a.spine).applyQuaternion(b.quaternion)),b.position.y+=Math.sin(c*1.5)*.003+(h>.5?Math.abs(Math.sin(c*9))*.006:0);let D=(N,J=new O)=>J.copy(N).applyQuaternion(b.quaternion).add(b.position),C=o[2];C.quaternion.setFromEuler(va.set(this.look[1]*.8+(u?.02:0)-h*.04+Math.sin(c*.9)*.02,_+(this.look[0]-_)*.85+h*Math.sin(c*7.3)*.1+(l>.3&&h<.4?Math.sin(c*4)*.12:0),Math.sin(c*1.1)*.03,"YXZ")),C.position.copy(D(a.neck)).sub(yi.copy(a.neck).applyQuaternion(C.quaternion));for(let N of[0,1]){let J=N?-1:1,Q=r.arm[N],tt=D(Q.s),dt=this.hold==="rail"?yi.set(J*.27,this.rail,this.at==="fenster"?-.2:-.36):this.hold==="stick"&&!N?yi.set(.27,.98,-.22-Math.sin(this.st*6.283)*.1*f):this.hold==="roll"?yi.set(J*.245,.955,-.285):yi.set(J*(Math.abs(Q.s.x)+.1),.83+(N?0:.02),-.05+Math.sin(this.st*6.283)*J*.13*f),$=ei(0,0,0).copy(dt);if(N)!u&&this.hold!=="roll"&&$.lerp(ei(-.27,.98,-.04),h);else{let X=ei(.26+Math.sin(c*11)*.05,1.66+Math.sin(c*11+.6)*.085,-.3+Math.cos(c*11)*.07);$.lerp(X,Qt(0,1,h));let ht=ei(.36+Math.sin(c*7)*.09,1.6,-.22);$.lerp(ht,Qt(0,1,this.wave)*(1-h))}yr(o[3+N*2],o[4+N*2],tt,$,Q.l1,Q.l2,ei(J*(N&&!u?1.4:.8),-.5-(1-h)*.4,.75))}for(let N of[0,1]){let J=r.leg[N],Q=o[8+N*2],tt=o[9+N*2];if(this.at==="fenster"){for(let Nt of[Q,tt])Nt.scale.setScalar(.001),Nt.position.set(0,1,.45);continue}Q.scale.setScalar(1),tt.scale.setScalar(1);let dt=(this.st+N*.5)%1,$=this.hold==="roll"?.13:.18,X=dt<.6,ht=X?-$+2*$*dt/.6:$-2*$*Qt(0,1,(dt-.6)/.4),bt=X?0:Math.sin((dt-.6)/.4*Math.PI)*.055;yr(Q,tt,ei(0,-.012*f,0).add(J.s),ei(J.f.x*.72,J.f.y+bt*f,J.f.z+ht*f),J.l1,J.l2,ei(0,0,-1))}let I=o[0];this.at==="fenster"?(I.scale.setScalar(.001),I.position.set(0,1,.45)):(I.scale.setScalar(1),I.position.set(0,-.012*f,0)),this.roll&&(this.roll.visible=this.hold==="roll");let U=o[7],Z=o[4];U.position.copy(r.gl).applyQuaternion(Z.quaternion).add(Z.position),U.quaternion.setFromEuler(va.set(0,0,0)),this.d.name==="hut"?(L0.setFromEuler(va.set(-2.2+Math.sin(c*11)*.35,0,-.25)),U.quaternion.slerp(L0,Qt(0,1,Math.max(h,0)))):U.quaternion.setFromEuler(va.set(Ht(2.7,-.35+Math.sin(c*11)*.4,Qt(0,1,h)),0,-.2)),this.me.morphTargetInfluences[0]=gt(l*.42+h*(.38+.3*Math.sin(c*13)*Math.sin(c*5.1)),0,1)}};function O0(i){let t=[],e=[],n=[],s=[],r=new Lt;for(let[o,c,l,h,u,f=0,d=0]of i){o.applyMatrix4(rb.makeRotationFromEuler(va.set(f,d,0,"YXZ")).setPosition(l,h,u)),r.set(c);let p=t.length/3,x=o.attributes.position;for(let g=0;g<x.count;g++)t.push(x.getX(g),x.getY(g),x.getZ(g)),e.push(o.attributes.normal.getX(g),o.attributes.normal.getY(g),o.attributes.normal.getZ(g)),n.push(r.r,r.g,r.b);for(let g of o.index.array)s.push(g+p)}let a=new ue;return a.setAttribute("position",new Kt(t,3)),a.setAttribute("normal",new Kt(e,3)),a.setAttribute("color",new Kt(n,3)),a.setIndex(s),a}var Ro=(i,t,e)=>new je(i,t,e),sh=(i,t)=>new Pn(i,i,t,8),ab=i=>{let t=[[Ro(.98,i-.02,.012),"#17130f",0,0,-.083]];for(let n of[1,-1]){let s=n*1.25,r=n*(.5+Math.cos(1.25)*.23),a=-.09-Math.sin(1.25)*.23;for(let[o,c,l,h]of[[.05,i,-.205,0],[.05,i,.205,0],[.46,.05,0,i/2-.025],[.46,.05,0,-i/2+.025],[.4,.03,0,.1]])t.push([Ro(o,c,.035),"#f1ede4",r+Math.cos(1.25)*l*n,h,a-Math.sin(1.25)*l,0,s])}let e=new Ja(.085,.72,6,12).rotateZ(Math.PI/2).scale(1,.62,1.25);return t.push([e,"#b9444a",0,-i/2+.045,-.15],[Ro(1.12,.05,.24),"#e9e4d8",0,-i/2-.025,-.13]),O0(t)},ob=()=>{let i=[];for(let t of[1,-1]){let e=t*.25;i.push([sh(.013,.84),"#8f1f2a",e,.5,-.4,.16],[sh(.013,.62),"#8f1f2a",e,.4,-.62,-.38],[sh(.019,.13),"#17181a",e,.925,-.36,Math.PI/2],[new ji(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.33],[new ji(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.74])}return i.push([Ro(.44,.03,.24),"#22242a",0,.6,-.5],[Ro(.4,.2,.2),"#6b5a48",0,.46,-.56],[sh(.011,.5).rotateZ(Math.PI/2),"#8f1f2a",0,.78,-.44]),O0(i)},D0={houseA:[9,11,3,2.7],houseB:[10.5,13,3.1,2.8],houseC:[8,9.5,2.9,2.5],gasthaus:[13,19,3.5,3.2]},rh=class{constructor(t,e,n){let s=this.R=As(41),r=Object.fromEntries($f.map(d=>[d.name,d]));this.w=t,this.mute=0,this.t=0,$f.forEach(U0),this.bub=[0,1].map(()=>{let d=document.createElement("div");return d.className="sag",document.body.appendChild(d),{e:d,t:0,p:null}});let a=d=>t.roads.find(p=>p.id===d),o=(d,p,x)=>{let g=1e9,m;for(let y of t.roads)y!==x&&y.id!=="kart"&&y.id!=="cross"&&y.s.forEach((E,M)=>{let S=Math.hypot(E.x-d,E.z-p)-y.w/2;S<g&&(g=S,m=[y.id,M/y.s.length])});return[g,m]},c=([d,p])=>d==="gasse"||d==="dorf"||d==="ring"||d==="tal"&&(p<.125||p>.885),l=this.spots=[],h=(d,p,x)=>({x:d.x+p*Math.cos(d.yaw)+x*Math.sin(d.yaw),z:d.z-p*Math.sin(d.yaw)+x*Math.cos(d.yaw)}),u=[[],[]];for(let d of t.houses){if(!D0[d.n])continue;let[p,x,g,m]=D0[d.n],y=o(d.x,d.z);if(y[0]>30)continue;let E=c(y[1])?"ort":"land";for(let M of[1,-1]){l.push({zone:E,at:"balkon",...h(d,M*p*.24,-(x/2+.88)),y:d.y+g+.19,yaw:d.yaw,rail:1.02});let S=d.y+g*.55-.625,R={zone:E,at:"fenster",...h(d,M*p*.3,-(x/2+.1)),y:S-.95,yaw:d.yaw,rail:1.07,w:[0,u[0].length]};l.push(R),u[0].push({...h(d,M*p*.3,-x/2),y:d.y+g*.55,yaw:d.yaw});let _=Math.max(2,x/3.2|0);for(let b=0;b<_;b++){let D=(b-(_-1)/2)*x/_,C=d.yaw-M*Math.PI/2,I=g+m*.5;l.push({zone:E,at:"fenster",...h(d,M*(p/2+.16),-D),y:d.y+I-1.475,yaw:C,rail:1.07,w:[1,u[1].length]}),u[1].push({...h(d,M*(p/2+.06),-D),y:d.y+I,yaw:C})}}}this.win=u.map((d,p)=>{let x=new Nn(ab(p?1.05:1.25),Jf,d.length),g=new Ae;d.forEach((y,E)=>{g.position.set(y.x,y.y,y.z),g.rotation.y=y.yaw,g.updateMatrix(),y.m=g.matrix.clone(),x.setMatrixAt(E,y.m)}),x.computeBoundingSphere();let m=new Vt().makeScale(0,0,0);return d.forEach((y,E)=>x.setMatrixAt(E,m)),x.castShadow=x.receiveShadow=!0,e.add(x),{im:x,l:d,z:m}}),this.ways=[];for(let[d,p,x,g]of[["gasse",.05,.95,.95],["tal",0,.115,.95],["tal",.895,.995,.95],["tal",.2,.5,.8],["tal",.55,.85,.8],["pass",.04,.34,.75],["pass",.85,.97,.75],["seeweg",.1,.9,.8],["dorf",.05,.95,.95],["ring",.85,.99,.85],["ring",.01,.33,.85]]){let m=a(d),y=m.s.length;for(let E of[1,-1]){let M=[],S=()=>{M.length*m.step>14&&this.ways.push({p:M,step:m.step,zone:c([d,p])?"ort":"land"}),M=[]};for(let R=p*y|0;R<x*y;R++){let _=m.s[Math.min(R,y-1)],b=m.w/2+g,D=_.x-_.dz*b*E,C=_.z+_.dx*b*E,I=o(D,C,m)[0]>.5&&t.boxes.every(U=>Math.hypot(U.x-D,U.z-C)>Math.min(U.r,Math.max(U.hw,U.hd)+.4)+.2);t.near(D,C,U=>{Math.hypot(U.x-D,U.z-C)<U.r+.42&&(I=!1)}),I?M.push({x:D,z:C}):S()}S()}}let f=ob();this.all=[["hut","ort"],["dutt","ort",1],["tuch","ort"],["kappe","ort"],["leiberl","ort"],["hut","land"],["tuch","land"],["kappe","land"]].map(([d,p,x])=>new jf(r[d],p,e,s,x&&f)),this.all.forEach((d,p)=>d.wait=p%4*.5),t.movers=this.all.map(d=>d.c),this.far=[70,95,125][n],this.bang=0}openWin(t,e){if(!t?.w)return;let n=this.win[t.w[0]];n.im.setMatrixAt(t.w[1],e?n.l[t.w[1]].m:n.z),n.im.instanceMatrix.needsUpdate=!0}seen(t,e,n,s){return Math.hypot(t-s.position.x,n-s.position.z)>this.far?!1:(yi.set(t,e+1,n).project(s),yi.z<1&&Math.abs(yi.x)<1.15&&Math.abs(yi.y)<1.3)}place(t,e,n,s,r){let a=!r&&t.d.name!=="leiberl"&&Math.random()<(t.zone==="ort"?.5:.7),o=(u,f)=>this.all.every(d=>d===t||d.state==="weg"||Math.hypot(d.x-u,d.z-f)>14),c=u=>u>230?1e8:Math.abs(u-38)+Math.random()*(t.zone==="ort"?90:160),l=1e9,h=null;if(a){for(let u of this.ways)if(u.zone===t.zone)for(let f=0;f<4;f++){let d=Math.random()*(u.p.length-1)|0,p=u.p[d],x=Math.hypot(p.x-e.x,p.z-e.z);if(!o(p.x,p.z)||x<14||!s&&x<75&&this.seen(p.x,e.y,p.z,n))continue;let g=c(x);g<l&&(l=g,h={w:u,i:d})}}else for(let u of this.spots){if(u.zone!==t.zone||u===t.last||!o(u.x,u.z))continue;let f=c(Math.hypot(u.x-e.x,u.z-e.z))+(u.at==="balkon"?-8:0);f<l&&(l=f,h={s:u})}if(!h)return a?this.place(t,e,n,s,!0):!1;if(Object.assign(t,{g:0,up:0,mad:!1,wave:0,wt:0,hi:0,wk:0,st:0,stay:16+Math.random()*26}),t.ph=Math.random()*9,h.s){let u=h.s;Object.assign(t,{spot:u,way:null,at:u.at,hold:"rail",rail:u.rail,x:u.x,y:u.y,z:u.z,yaw:u.yaw,yaw0:u.yaw,state:"kommt",in:1}),t.c.h=-99,this.openWin(u,!0)}else{let u=h.w.p[h.i];Object.assign(t,{spot:null,way:h.w,u:h.i,dir:Math.random()<.5?1:-1,at:"weg",hold:t.roll?"roll":t.d.name==="hut"?"stick":"",x:u.x,z:u.z,y:this.w.ground(u.x,u.z,!0).h,state:"da",in:0,pause:0,stay:45+Math.random()*40}),t.yaw=this.heading(t),t.c.h=t.y+1.8}return t.last=t.spot,!0}heading(t){let e=t.way.p,n=gt(Math.floor(t.u),0,e.length-2),s=e[n],r=e[n+1];return Math.atan2(-(r.x-s.x)*t.dir,-(r.z-s.z)*t.dir)}live(t,e,n,s){if(t.state==="weg"){(t.wait-=e)<0&&!this.place(t,n,s,this.t<3)&&(t.wait=1.5);return}if(Math.hypot(t.x-n.x,t.z-n.z)>260){t.spot&&this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.c.h=-99,t.wait=Math.random()*2;return}t.stay-=e,t.stay<0&&t.state==="da"&&t.zone==="ort"&&this.all.filter(o=>o.zone==="ort"&&o.state==="da").length<4&&(t.stay=4+Math.random()*6);let a=t.mad||t.g>.25||this.bub.some(o=>o.p===t&&o.t>0);if(t.spot){if(t.state==="kommt")t.in=Math.max(0,t.in-e/1.3),t.in||(t.state="da");else if(t.state==="da")t.stay<0&&!a&&(t.state="geht");else if(t.in+=e/1.5,t.in>=1){this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.wait=1+Math.random()*4;return}let o=t.spot,c=Qt(0,1,t.in)*(o.at==="balkon"?1.25:.85);t.x=o.x+Math.sin(o.yaw)*c,t.z=o.z+Math.cos(o.yaw)*c}else{let o=Math.hypot(t.x-n.x,t.z-n.z);if(t.stay<0&&!a&&o>25&&!this.seen(t.x,t.y,t.z,s)){t.state="weg",t.y=-99,t.c.h=-99,t.wait=1+Math.random()*3;return}let c=a||t.wt>0||(t.pause-=e)>0;!c&&Math.random()<e*.05&&(t.pause=2+Math.random()*4),t.wk+=((c?0:1)-t.wk)*Math.min(1,e*5);let l=(t.hold==="roll"?.42:t.hold==="stick"?.55:.68)*t.wk;t.u+=t.dir*l*e/t.way.step;let h=t.way.p.length-1;(t.u<=.02||t.u>=h-.02)&&(t.u=gt(t.u,.03,h-.03),t.dir*=-1),t.st=(t.st+l*e*.6/(t.hold==="roll"?.26:.36))%1;let u=Math.floor(t.u),f=t.u-u,d=t.way.p[u],p=t.way.p[u+1];t.x=Ht(d.x,p.x,f),t.z=Ht(d.z,p.z,f),t.y=this.w.ground(t.x,t.z,!0).h;let x=(t.mad||t.wt>0)&&o<50?Math.atan2(-(n.x-t.x),-(n.z-t.z)):this.heading(t),g=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));t.yaw+=gt(g,-e*3.2,e*3.2),t.c.x=t.x,t.c.z=t.z,t.c.h=t.y+1.8}t.root.position.set(t.x,t.y,t.z),t.root.rotation.y=t.yaw}say(t,e,n){let s=sb[e],r;do r=s[Math.random()*s.length|0];while(r===this.last);this.last=r;let a=this.bub.find(o=>o.t<=0)||this.bub.find(o=>o.p!==t)||this.bub[0];a.t=3.2+r.length*.05,a.p=t,a.e.textContent=r,a.e.className="sag on"+(e==="hallo"||e==="ruhig"?" nett":""),t.cool=a.t+1.5,this.mute=.9,n.rede(r,t.d.name==="dutt"||t.d.name==="tuch",e!=="hallo"&&e!=="ruhig",t.dd,t.me.id)}update(t,e,n,s,r,a){this.t+=t,this.mute-=t,this.bang*=Math.exp(-t*1.6);let o=e.speed*3.6;for(let c of this.all){if(this.live(c,t,e,r),c.state==="weg"){c.root.visible=!1,c.dd=999;continue}let l=Math.hypot(c.x-r.position.x,c.z-r.position.z);c.root.visible=l<this.far;let h=c.dd=Math.hypot(c.x-e.x,c.z-e.z,(c.y-e.y)*.6);if(c.cool-=t,h>60&&l>this.far){c.g=Math.max(0,c.g-t*.12),c.up=0;continue}let u=n?s*gt(11/(h+4),0,1):0,f=n&&h<24+e.speed*.9?gt((o-48)/22,0,1.6):0,d=n&&h<34?this.bang:0,p=n&&h<22&&e.wh&&e.P-e.Ps>.35?.5:0,x=e.crash&&h<30?1:0,g=Math.max(0,u-.34)*3.2+f*3.4+d*1.5+p,m=c.g;c.g=gt(c.g+g*t-(g<.02?t*.11:0),0,1),g>.02&&(c.why=x?"sturz":d*1.5>Math.max(f*3.4,.5)?"knall":f*3.4>Math.max(0,u-.34)*3.2&&f*3.4>p?"schnell":p>Math.max(0,u-.34)*3.2?"wheelie":"laut"),x&&!c.cr&&c.cool<1&&(c.cr=1,this.mute<0&&this.say(c,"sturz",a),c.g=Math.max(c.g,.4)),e.crash||(c.cr=0);let y=c.g>.5&&h<55;c.mad=y||c.mad&&c.g>.28&&h<60,c.up+=((c.mad?1:0)-c.up)*Math.min(1,t*(c.mad?7:2.5)),c.mad&&h<46&&c.cool<0&&this.mute<0&&g>.02&&this.say(c,c.why||"laut",a),m>.15&&c.g<=.15&&h<20&&c.cool<0&&this.mute<0&&n&&this.say(c,"ruhig",a),n&&!e.crash&&c.g<.1&&h<13&&!c.hi&&c.cool<0&&o>2&&(c.hi=1,c.wt=2.6,this.mute<0&&this.say(c,"hallo",a)),h>30&&(c.hi=0),c.wt=Math.max(0,(c.wt||0)-t),c.wave+=((c.wt>0&&!c.mad?1:0)-c.wave)*Math.min(1,t*6),c.root.visible&&c.pose(t,this.t,e,h)}for(let c of this.bub){if(c.t-=t,c.t<=0||!n||!c.p){c.e.classList.remove("on");continue}let l=c.p.head.clone().project(r),h=l.z<1&&c.p.dd<65,u=gt((l.x*.5+.5)*innerWidth,110,innerWidth-110),f=gt((-l.y*.5+.5)*innerHeight,90,innerHeight-60);c.e.style.visibility=h?"visible":"hidden",c.e.style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-100%)`}}};var cb=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],lb=[-1,-1,-1,-1,2,4,6,8];function hb(i){let t=atob(i.d),e=i.n+i.pre,n=new Float32Array(i.n),s=0,r=0;for(let a=0;a<e;a++){let o=t.charCodeAt(a>>1),c=a&1?o>>4:o&15,l=cb[r],h=l>>3;c&4&&(h+=l),c&2&&(h+=l>>1),c&1&&(h+=l>>2),s=gt(c&8?s-h:s+h,-32768,32767),r=gt(r+lb[c&7],0,88),a>=i.pre&&(n[a-i.pre]=s/32768)}return n}var z0={},Mr=i=>z0[i]||=fetch(`sounds/${{foehn:"foehn-v4",fx:"fx-v8",krampus:"krampus-v7"}[i]||i}.json`).then(t=>{if(!t.ok)throw new Error(i);return t.json()}).then(t=>{let e=t.loops||Object.entries(t.fx).map(([n,s])=>({k:n,...s}));return{rate:t.rate,list:e.map(n=>({...n,d:null,data:hb(n)}))}}).catch(t=>{throw delete z0[i],t}),B0=i=>i==="krampus"||i==="hornisse",Qf={hornisse:{vol:.95,pop:0,max:12400},gelse50:{vol:.62,pop:0,max:7300},gelse70:{vol:.8,pop:0,max:11400},gelse100:{vol:.95,pop:0,max:11800},gams:{vol:.62,pop:.25,max:11e3},krampus:{vol:1,pop:0,max:9500},lawine:{vol:1,pop:1,max:11e3},foehn:{vol:1.95,pop:0,max:10400}},k0=.72,H0={hornisse:.8,gelse50:.25,gelse70:.6,gelse100:.85,gams:.5,krampus:.85,lawine:.9,foehn:1.35},ah=class{constructor(){this.on=!0,this.lp=0,this.rev=1,this.eng=[],this.fx={},this.next={bird:2,cow:3,church:20,pop:0},this.alive=0,this.hit=0}start(t){if(this.ac){this.ac.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;let n=this.ac=t||new e;t||n.resume?.().catch(()=>{});let s=(d,p)=>{let x=n.createGain();return x.gain.value=d,p&&x.connect(p),x};this.G=s;let r=n.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=10,r.attack.value=.004,r.release.value=.16;let a=n.createWaveShaper(),o=new Float32Array(2049);for(let d=0;d<2049;d++){let p=(d/1024-1)*2,x=Math.abs(p);o[d]=Math.sign(p)*(x<.6?x:.6+.36*Math.tanh((x-.6)/.36))}a.curve=o;let c=s(.5);r.connect(c).connect(a).connect(n.destination);try{window.speechSynthesis?.getVoices()}catch{}this.master=s(this.on?k0:0,r),this.bb=s(this.on?1:0,c),this.duck=0;let l=n.sampleRate,h=n.createBuffer(2,l*2.2|0,l);for(let d=0;d<2;d++){let p=h.getChannelData(d),x=0;for(let[g,m]of[[.011,.5],[.019,.42],[.031,.34],[.047,.28],[.068,.2],[.39,.15],[.62,.11],[.97,.07]]){let y=g*(d?1.07:1)*l|0,E=(g>.2?.05:.004)*l|0;for(let M=0;M<E;M++)p[y+M]+=(Math.random()*2-1)*m*Math.exp(-M/E*3)*(g>.2?.5:1)}for(let g=0;g<p.length;g++){let m=g/l,y=(Math.random()*2-1)*(.1*Math.exp(-m/.16)+.022*Math.exp(-m/.75));x+=(p[g]+y-x)*(.42-.3*Math.min(1,m)),p[g]=x}}this.conv=n.createConvolver(),this.conv.buffer=h,this.wet=s(.8,this.master),this.conv.connect(this.wet),this.send=s(.16,this.conv),this.bus=s(1,this.master),this.eb=s(0),this.tone=n.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.Q.value=.4,this.eb.connect(this.tone);let u=(d,p,x)=>{let g=n.createBiquadFilter();return g.type=d,g.frequency.value=p,g.Q.value=x,g.gain.value=0,g};this.tq={bas:u("lowshelf",170,.7),mid:u("peaking",460,1.1),pk:u("peaking",2700,.9),hi:u("highshelf",3600,.7),lp:u("lowpass",2e4,.5)};let f=this.tone;for(let d of["bas","mid","pk","hi","lp"])f.connect(this.tq[d]),f=this.tq[d];f.connect(this.master),f.connect(this.send),this.tn&&this.setTone(this.tn),this.bus.connect(this.send),this.ready=Mr("fx").then(d=>{for(let p of d.list){let x=n.createBuffer(1,p.data.length,d.rate);x.copyToChannel(p.data,0),this.fx[p.k]=x}this.loops={};for(let p of["skid","gravel","dirt","scrape","wind","roll","air"])this.loops[p]=this.loop(p);this.cars=[0,1].map(()=>{let p=n.createStereoPanner(),x=this.loop("car",p);return p.connect(this.bus),{...x,p}})}).catch(()=>{}),this.id&&this.setBike(this.spec,this.id)}loop(t,e){let n=this.ac,s=n.createBufferSource(),r=this.G(0,e||this.bus);return s.buffer=this.fx[t],s.loop=!0,s.connect(r),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0,a=0){if(!this.ac||!this.fx[t])return;let o=this.ac,c=o.createBufferSource(),l=this.G(e),h=o.createStereoPanner();if(c.buffer=this.fx[t],c.playbackRate.value=n,h.pan.value=gt(s,-1,1),c.connect(l).connect(h),h.connect(this.bus),a){let u=this.G(a,this.conv);h.connect(u)}c.start(o.currentTime+r)}setBike(t,e){return this.spec=t,this.id=e,this.ac?this.bikeReady=Mr(e).then(n=>{if(this.id!==e)return;let s=this.ac,r=s.currentTime+.03,a=this.eng;for(let o of a)o.g.gain.setTargetAtTime(0,s.currentTime,.01),o.s.stop(r+.1);this.eng=n.list.map(o=>{let c=s.createBuffer(1,o.data.length,n.rate);c.copyToChannel(o.data,0);let l=s.createBufferSource(),h=this.G(0,this.eb);return l.buffer=c,l.loop=!0,l.playbackRate.value=2e3/o.rpm,l.connect(h),l.start(r),{s:l,g:h,rpm:o.rpm,load:o.load}}),this.rpms=[...new Set(this.eng.map(o=>o.rpm))]}).catch(()=>{}):(Mr(e).catch(()=>{}),Promise.resolve())}setTone(t){if(this.tn=t,!this.ac)return;let e=this.ac.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.03),s=this.tq;n(s.bas.gain,t.bas),n(s.mid.frequency,t.mid[0]),n(s.mid.gain,t.mid[1]),n(s.pk.frequency,t.pk[0]),n(s.pk.gain,t.pk[1]),n(s.hi.gain,t.hi),n(s.lp.frequency,t.lp)}ignite(){this.alive||(this.alive=1,this.play("starter",.5,1),this.on0=this.ac.currentTime+.62,this.delay=.62)}update(t,e,n=1/60,s={}){if(!this.ac)return;let r=this.ac,a=r.currentTime,o=(S,R,_=.03)=>S.setTargetAtTime(R,a,_),c=t.speed,l=Qf[this.id]||Qf.lawine,h=this.tn||{vol:1,pop:1},u={max:l.max,vol:l.vol*h.vol,pop:l.pop*h.pop};if(this.delay=Math.max(0,(this.on0||0)-a),this.blip=this.on0?Math.max(0,this.on0+.28-a):0,this.eng.length){let S=t.crash?0:t.thr,R=t.shift>0?0:1,_=t.rpm;this.blip>0&&this.delay<=0&&(_=Math.max(_,.16+.22*Math.sin(Math.min(1,(.28-Math.max(0,this.blip-0))/.28)*Math.PI)));let b=B0(this.id)&&S<.05&&c<1.5&&this.delay<=0?1:0;this.idl=(this.idl||0)+(b-(this.idl||0))*Math.min(1,n*6),b&&(this.hunt=(this.hunt||0)+(Math.random()-.5)*n*1.1,this.hunt*=1-n*5,(this.bl=(this.bl??2)-n)<0&&(this.bl=1.1+Math.random()*2.2,this.kick=.05+Math.random()*.07),this.kick=(this.kick||0)*Math.exp(-n*7),_+=.035+this.hunt+this.kick);let D=t.spec.limit||u.max,C=gt(_*D*(1+(S<.05&&c<.5?.025*Math.sin(a*2.3)+.015*Math.sin(a*5.1):0)),1050,D*(t.man&&!t.air?1.36:1.03));this.lp+=(S*R-this.lp)*Math.min(1,n*22);let I=this.rpms,U=0;for(;U<I.length-2&&C>I[U+1];)U++;let Z=gt((C-I[U])/(I[U+1]-I[U]),0,1),N=Math.cos(Z*Math.PI/2),J=Math.sin(Z*Math.PI/2),Q=gt(Math.max(this.lp*1.15,(this.idl||0)*(.3+(this.kick||0)*3.5)),0,1),tt=Math.cos(Q*Math.PI/2),dt=Math.sin(Q*Math.PI/2);for(let ht of this.eng){let bt=ht.rpm===I[U]?N:ht.rpm===I[U+1]?J:0;o(ht.s.playbackRate,C/ht.rpm,.022),o(ht.g.gain,bt*(ht.load?dt:tt*.52),.022)}let $=C/D,X=(.34+.66*$**.9+(this.idl||0)*.2)*u.vol;if(t.spec.hard&&t.cut?X*=.018:!t.spec.hard&&t.rpm>.985&&S>.5&&!t.crash&&(this.lim=(this.lim||0)+n,!B0(this.id)&&!this.id.startsWith("gelse")&&this.lim%.085<.038&&(X*=.12),Math.random()<n*5*u.pop&&this.pop(.5)),this.spec?.pb){let ht=t.band||0;X*=Ht(1,.6+.62*ht+.22*(t.hitT||0),gt(S*1.5,0,1)),e&&S>.5&&ht<.25&&c>1&&!(this.miss>0)&&Math.random()<n*11&&(this.miss=.012+Math.random()*.022)}this.miss>0&&(this.miss-=n,X*=.06),this.duck>0&&(X*=1-.6*Math.min(1,this.duck/.05),this.duck-=n),e||(X=this.alive?.16*u.vol:0),(this.delay>0||t.crash>.55)&&(X=0),o(this.eb.gain,X*.95,t.crash?.12:.018),o(this.tone.frequency,s.helmet?2300:Ht(5200,this.spec?.pb?Ht(2600,15500,(t.band||0)**1.4):12500,Q),.05),o(this.tone.Q,this.spec?.pb?.4+5*Q*gt((t.band||0)*(1-(t.band||0))*4,0,1)+(t.hitT||0)*3:.4,.04),this.was>.6&&S<.25&&$>.42&&(this.over=.9+$*.5),this.was=Math.max(S,(this.was||0)-n*5),t.spec.pops&&(this.over=0),this.over>0&&e&&(this.over-=n,S>.3?this.over=0:Math.random()<n*8*u.pop*$&&this.pop(.35+Math.random()*.55))}let f=this.loops;if(!f)return;let d=e&&!t.air&&!t.crash,p=t.surf==="asphalt",x=t.slideV||0,g=d&&t.spin<c*1.4&&c>4,m=d&&p?Math.max(gt((x-1.6)/7,0,1),g?.35:0,(t.ov||0)*.75):0,y=gt(c/20,0,1),E=d?gt(x/8,0,1):0;o(f.skid.g.gain,m*.62,m?.04:.07),o(f.skid.s.playbackRate,.8+gt(x,0,12)*.02+c*.003,.08),o(f.roll.g.gain,d&&p?y**1.3*(this.spec?.knob?.62:.34):0,.06),o(f.roll.s.playbackRate,.55+c*.022,.1),o(f.gravel.g.gain,d&&t.surf==="gravel"?y*.62+E*.5:0,.05),o(f.gravel.s.playbackRate,.72+c*.014,.1),o(f.dirt.g.gain,d&&(t.surf==="grass"||t.surf==="dirt")?y*.75+E*.4:0,.05),o(f.dirt.s.playbackRate,.6+c*.025,.1),o(f.scrape.g.gain,e&&t.scr>.05||t.crash&&c>1.5&&t.crash>.4?(.35+gt(c/22,0,1)*.45)*(t.crash?.5:1):0,.03),o(f.scrape.s.playbackRate,.72+c*.016,.06);let M=gt(c/42,0,1.1);if(o(f.wind.g.gain,e?M**1.7*(s.helmet?1.5:.8):0,.12),o(f.wind.s.playbackRate,.7+M*.75,.15),o(f.air.g.gain,.3*(1-.6*y),.4),s.cam){let S=(b,D)=>{let C=b-s.cam.x,I=D-s.cam.z,U=Math.hypot(C,I),Z=(C*Math.cos(s.yaw)-I*Math.sin(s.yaw))/Math.max(U,.1);return[U,Z]},R=(s.cars||[]).map(b=>[b,...S(b.box.x,b.box.z)]).sort((b,D)=>b[1]-D[1]);this.cars.forEach((b,D)=>{let C=R[D];if(!C)return;let[I,U,Z]=C,N=((I.box.vx-t.vx)*(s.cam.x-I.box.x)+(I.box.vz-t.vz)*(s.cam.z-I.box.z))/Math.max(U,1);o(b.g.gain,gt(5/(U+2),0,1)**1.35*.62*(U<90?1:0),.08),o(b.s.playbackRate,(.62+I.sp*.03)*340/(340-gt(N,-60,60)),.08),o(b.p.pan,Z*.85,.08)});let _=this.next;for(let b in _)_[b]-=n;if(_.bird<0&&(_.bird=2.5+Math.random()*7,this.play("bird"+(Math.random()*4|0),.1+Math.random()*.13,.9+Math.random()*.25,Math.random()*1.8-.9,0,.25)),_.cow<0&&s.cows){_.cow=.9+Math.random()*2.2;let b=null,D=75;for(let C of s.cows){let I=S(C.x,C.z);I[0]<D&&Math.random()<.5&&(D=I[0],b=[C,...I])}b&&this.play("bell",gt(7/(b[1]+5),0,.8)*.55,.72+Math.abs(b[0].x*7+b[0].z)%10*.055,b[2]*.8,0,.12)}if(_.church<0){_.church=70;let[b,D]=S(-34,118);if(b<380)for(let C=0;C<4;C++)this.play("church",gt(60/(b+40),.12,.9)*.5,1,D*.6,C*1.9,.3)}if((this.rt=(this.rt||0)-n)<0&&s.boxes){this.rt=.3;let b=0;for(let D of s.boxes)Math.abs(D.x-t.x)<28&&Math.abs(D.z-t.z)<28&&b++;o(this.send.gain,t.tun?.95:.13+Math.min(b,5)*.06,t.tun?.12:.4)}}this.hit=Math.max(0,this.hit-n)}bang(t,e,n=0){let s=this.ac,r=this.fx[["crk","pow","boom"][t]+(Math.random()*4|0)];if(!s||!r||this.delay>0)return;let a=s.createBufferSource(),o=this.G(e*[.75,1.15,1.5][t],this.bb),c=this.G([.25,.5,.7][t],this.conv);a.buffer=r,a.playbackRate.value=(.86+Math.random()*.3)*(this.tn?.deep||1),a.connect(o),o.connect(c),a.start(s.currentTime+n),this.duck=Math.max(this.duck,[.02,.05,.09][t])}crack(t,e=0){let n=this.ac,s=this.fx["two"+(Math.random()*8|0)];if(!n||!s||this.delay>0)return;let r=n.createBufferSource(),a=this.G(t*1.45,this.bb),o=this.G(.45,this.conv);r.buffer=s,r.playbackRate.value=(.84+Math.random()*.24)*(this.tn?.deep||1),r.connect(a),a.connect(o),r.start(n.currentTime+e),this.duck=Math.max(this.duck,.075)}pop(t){this.play("pop"+(Math.random()*3|0),t,.85+Math.random()*.35,0,0,.35)}shift(){this.play("shift",this.id==="foehn"?.6:.34,.95+Math.random()*.12),this.lp>.6&&Math.random()<.55*(Qf[this.id]?.pop||0)*(this.tn?.pop??1)&&this.pop(.4)}rede(t,e,n,s,r){let a=window.speechSynthesis;if(!(!this.on||!a||!window.SpeechSynthesisUtterance||s>30))try{let o=a.getVoices().filter(f=>/^de/i.test(f.lang));if(!o.length)return;let c=o.filter(f=>/AT/i.test(f.lang)),l=c.length?c:o,h=new SpeechSynthesisUtterance(t),u=l.filter(f=>/female|frau|katja|hedda|ingrid|anna|petra|google deutsch|amala|seraphina/i.test(f.name)===e);h.voice=(u.length?u:l)[r%(u.length||l.length)],h.lang=h.voice.lang,h.pitch=(e?1.05:.55)+(n?.18:0),h.rate=n?1.18:.92,h.volume=gt(1.25-s/32,.25,1),a.speaking&&a.cancel(),a.speak(h)}catch{}}thump(t){this.hit>.09||(this.hit=.12,this.play("land",gt(t,.06,1)*.95,Ht(1.25,.85,gt(t,0,1))*(.94+Math.random()*.12),0,0,.06))}crash(){this.over=0,this.play("crash",.95,.94+Math.random()*.12,0,0,.3)}bell(){this.play("bell",.75,1.12,0,0,.3)}bank(t){if(!this.ac)return;let e=this.ac;[0,4,7,12].slice(0,t>5e3?4:t>1500?3:2).forEach((n,s)=>{let r=e.currentTime+s*.07,a=e.createOscillator(),o=this.G(0,this.master);a.type="sine",a.frequency.value=523*2**(n/12),o.gain.setValueAtTime(.07,r),o.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(o),a.start(r),a.stop(r+.32)})}toggle(){if(this.on=!this.on,!this.on)try{window.speechSynthesis?.cancel()}catch{}return this.master&&this.bb.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.02),this.master&&this.master.gain.setTargetAtTime(this.on?k0:0,this.ac.currentTime,.02),this.on}};var oh=class{constructor(){this.q=[],this.reset()}reset(){this.q.length=0,this.was=0,this.over=0,this.lim=0,this.cool=0,this.n=0}at(t,e,n){this.q.push({t,k:e,v:n})}shift(t,e,n){if(t&&e>.35)this.at(.015,2,1),Math.random()<.6&&this.at(.07+Math.random()*.03,1,.7),Math.random()<.4&&this.at(.12+Math.random()*.04,0,.6);else if(!t&&n>.3){this.at(.03,1,.85);for(let s=0,r=1+Math.random()*3|0;s<r;s++)this.at(.09+s*.055+Math.random()*.03,0,.5+Math.random()*.4)}}step(t,e,n,s){if(s?(this.lim-=t,this.n++,this.lim<=0&&(this.lim=.078,this.beat=!this.beat,this.at(0,this.beat?2:1,.75+Math.random()*.25),Math.random()<.5&&this.at(.03+Math.random()*.02,0,.6))):this.lim=0,e>this.was?this.was=e:this.was=Math.max(e,this.was-t*4),this.was>.55&&e<.2&&n>.34&&this.over<=0&&this.cool<=0&&(this.over=.7+n*1.5,this.cool=.35,this.at(.05,2,.7+n*.3),n>.55&&this.at(.13+Math.random()*.04,2,.8),this.gap=.2),this.cool-=t,this.over>0){if(this.over-=t,e>.3)this.over=0;else if((this.gap-=t)<=0){let a=Math.random()<.22+.22*n,o=a?1:2+Math.random()*4|0;for(let c=0;c<o;c++)this.at(c*(.034+Math.random()*.022),a?2:Math.random()<.3?1:0,a?.85:.45+Math.random()*.5);this.gap=o*.045+.05+Math.random()*.16*(1.5-n)}}else e<.1&&n>.5&&Math.random()<t*3&&this.at(0,0,.5);let r=[];for(let a=this.q.length;a--;)(this.q[a].t-=t)<=0&&r.push(this.q.splice(a,1)[0]);return r}},ch=class{constructor(){this.reset()}reset(){this.was=0,this.over=0,this.q=[],this.lim=0}step(t,e,n,s){let r=[];if(s){if(this.over=0,this.q.length=0,(this.lim-=t)<=0){let a=Math.random()<.8,o=.03+Math.random()*.045;r.push({cut:o,v:0,when:0}),a&&r.push({v:.85+Math.random()*.45,when:o*.8}),this.lim=o+.045+Math.random()*(Math.random()<.25?.15:.05)}return this.was=e,r}if(this.lim=0,this.was=Math.max(e,this.was-t*4),this.was>.5&&e<.2&&n>.34&&!this.over){this.over=1;let a=.07,o=1.25,c=2+Math.round(n*2.4);for(let l=0;l<c;l++){let h=l?1+Math.random()*3|0:1;for(let u=0;u<h;u++)this.q.push({t:a,v:o*(u?.78+Math.random()*.2:1)}),a+=.085+Math.random()*.045+l*.006;a+=.1+Math.random()*.14+l*.02,o*=.86}}e>.25&&(this.over=0,this.q.length=0);for(let a of this.q)a.t-=t,a.t<0&&r.push({v:a.v*(.55+.45*Math.min(1,n*1.3)),when:Math.max(0,a.t+t)});return this.q=this.q.filter(a=>a.t>=0),!this.q.length&&e<.05&&this.was<.1&&(this.over=0),r}},V0=`uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`,ub="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fb=V0+`void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`,db=V0+"void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}",G0=i=>new wn({vertexShader:ub,fragmentShader:i,uniforms:{t:{value:0},seed:{value:0},a:{value:0}},transparent:!0,depthWrite:!1,side:Ne,blending:Zc,blendSrc:$c,blendDst:lo}),lh=class{constructor(t){let e=new nn(1,1).translate(.5,0,0),n=new nn(1,1);this.i=0,this.P=new O,this.D=new O,this.X=new O(1,0,0),this.f=[0,1,2,3].map(()=>{let s=G0(fb),r=G0(db),a=new ke,o=new jt(n,r);for(let c of[0,Math.PI/3,-Math.PI/3]){let l=new jt(e,s);l.rotation.x=c,l.frustumCulled=!1,l.renderOrder=5,a.add(l)}return o.frustumCulled=!1,o.renderOrder=6,a.visible=o.visible=!1,t.add(a,o),{o:a,s:o,j:s,k:r,l:0,L:1,z:1}})}fire(t,e){let n=this.f[this.i=(this.i+1)%4];n.L=n.l=[.055,.085,.13][t]*(.85+Math.random()*.4),n.z=[.26,.48,.85][t]*(.7+e*.4)*(.85+Math.random()*.3),n.j.uniforms.seed.value=n.k.uniforms.seed.value=Math.random()*90,n.fresh=!0}tip(t){t.updateWorldMatrix(!0,!1);let[e,n,s,r]=t.userData.exhaustTip||[.182,.822,.735,.37];return this.P.set(e,n,s).applyMatrix4(t.matrixWorld),this.D.set(0,r,1).transformDirection(t.matrixWorld),this}step(t,e,n){if(!this.f.some(s=>s.l>0)){for(let s of this.f)s.o.visible=s.s.visible=!1;return}this.tip(e);for(let s of this.f){s.fresh||(s.l-=t),s.fresh=!1;let r=s.l>0;if(s.o.visible=s.s.visible=r,!r)continue;let a=1-s.l/s.L,o=s.z*(.55+.6*Math.sqrt(a)),c=1-gt((a-.45)/.55,0,1)**1.5;s.o.position.copy(this.P),s.o.quaternion.setFromUnitVectors(this.X,this.D),s.o.scale.set(o,s.z*.46,s.z*.46),s.s.position.copy(this.P).addScaledVector(this.D,o*.34),s.s.quaternion.copy(n.quaternion),s.s.scale.setScalar(s.z*(.62+.25*a));for(let l of[s.j,s.k])l.uniforms.t.value=a*s.L,l.uniforms.a.value=c}}};function W0(i){switch(i){case"puch":return[.144,.152,.805,.053];case"puchti":return[.144,.201,.854,.235];case"voca":return[.194,.492,.832,.38];case"rr555":return[.119,.782,.751,.525];case"radical":case"rr50":return[.119,.798,.775,.64];case"rr125":case"rr125fmf":return[.08,.872,.922,.51];case"gelse":return[.15,.341,.925,.2];case"krampus":case"hornisse":return[.15,.825,.696,.22];case"gams":case"lawine":return[.172,.796,.678,.325];case"foehn":return[.182,.822,.735,.37];default:return[.075,.917,.984,.505]}}var hh=class{reset(t){this.bike=t.spec.id,this.pulses=t.cutCount,this.loaded=!1,this.queue=[],this.peak=0}step(t,e,n){if((!n||this.bike!==e.spec.id||this.pulses>e.cutCount)&&this.reset(e),!n)return[];let s=[];if(e.spec.hard&&e.cutCount!==this.pulses&&(this.pulses=e.cutCount,s.push({k:e.cutCount%3===0?2:1,v:.76})),!e.spec.pops)return this.queue=[],this.loaded=!1,s;e.thr>.56&&e.rpm>.47&&!e.shift&&(this.loaded=!0,this.peak=e.rpm,this.queue=[]),this.loaded&&e.thr<.18&&(this.loaded=!1,this.queue=this.peak>.74?[.025,.115,.26,.44]:[.036,.16]),(e.thr>.32||e.rpm<.22)&&(this.queue=[]);for(let r=0;r<this.queue.length;r++)this.queue[r]-=t;for(;this.queue.length&&this.queue[0]<=0;){let r=this.queue.length;this.queue.shift(),s.push({k:r>=4?2:r>=2?1:0,v:.38+.11*r})}return s}};var mt=i=>document.getElementById(i),Be=i=>Math.round(i).toLocaleString("de-AT"),X0=matchMedia("(pointer:coarse)").matches;var pb=["Niedrig","Mittel","Hoch"],Fs=(()=>{try{let i=localStorage.getItem("gatsch-q");return i===null?X0?0:2:+i}catch{return X0?0:2}})(),ud=["gelse","gams","hornisse","krampus","lawine","foehn"],Ns=[...Object.keys(hi),...ud],ut=Object.assign({bike:"rr555",pts:0,best:0,bells:[],done:[],rec:{},coins:0,own:{},fit:{},paint:{}},(()=>{try{return JSON.parse(localStorage.getItem("gatsch-v1"))||{}}catch{return{}}})());Ns.includes(ut.bike)||(ut.bike="rr555");var On=()=>{try{localStorage.setItem("gatsch-v1",JSON.stringify(ut))}catch{}};ut.gschenk||(ut.coins+=500,ut.gschenk=1,On());var od=[["w50","Wheelie \xFCber 50 m"],["w200","Wheelie \xFCber 200 m"],["sch","Wheelie 10 m schleifen"],["sch50","Wheelie 50 m schleifen"],["st","Stoppie \xFCber 8 m"],["dr","Drift \xFCber 40 m"],["j25","Sprung \xFCber 25 m"],["air","2,2 Sekunden in der Luft"],["flip","Backflip landen"],["sup","Superman landen"],["spin","360 landen"],["c5","Combo mit 5.000 Punkten"],["c20","Combo mit 20.000 Punkten"],["alm","Rauf zur Alm"],["v","140 km/h fahren"],["car","5 Autos knapp \xFCberholen"],["bell","Alle 15 Kuhglocken finden"],["kart","Kartbahn unter 38 Sekunden"],["cross","Crossstrecke unter 150 Sekunden"],["drag","400 Meter unter 13 Sekunden"],["tun","Durch den langen Tunnel"],["ok","Nach Oberkrach fahren"],["j50","Sprung \xFCber 50 m"]],oi;try{oi=new Gl({canvas:mt("c"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw mt("msg").textContent="Dein Browser kann kein WebGL. Probier Chrome oder Firefox.",i}oi.shadowMap.enabled=!0;oi.shadowMap.type=ar;oi.toneMapping=ho;oi.toneMappingExposure=.92;var No=Math.min(devicePixelRatio,[1.25,1.5,1.75][Fs]);oi.setPixelRatio(No);var ai=new Zs,ge=new rn(58,1,.12,2600),fd=()=>{let i=innerWidth,t=innerHeight;oi.setSize(i,t,!1),ge.aspect=i/t,ge.updateProjectionMatrix()};addEventListener("resize",fd);fd();try{window.createImageBitmap=void 0}catch{}var Er={},q0={},uh=_0;async function Do(i){let t=await fetch(`models/${Ns.includes(i)?i+"-v4":i}.json`);if(!t.ok)throw new Error(i+" "+t.status);let e=[],n=0,s=t.body.getReader();for(;;){let{done:c,value:l}=await s.read();if(c)break;if(e.push(l),Ce!=="load")continue;q0[i]=n+=l.length;let h=Object.values(q0).reduce((f,d)=>f+d,0),u=uh.props+uh.trees+uh.rider+uh[ut.bike];mt("bar").style.width=Math.min(96,h/u*96)+"%"}let r=atob(JSON.parse(await new Blob(e).text()).base64),a=new Uint8Array(r.length);for(let c=0;c<r.length;c++)a[c]=r.charCodeAt(c);let o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Er[i]=(await new Xl().parseAsync(o,"")).scene}var mb=new hh,xe=new ah,Ds=new oh,Fo=new ch,br=new lh(ai),qn=null,Ue,P,wa={},He,ba,eg,Sr=[],mh=[],Ce="load",ng,Ze={steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1};ng=(async()=>{await Promise.all([Do("props"),Do("rider"),Do("trees"),F0().catch(i=>console.error(i)),r0(),Mr("fx").catch(()=>{}),Mr(wh(ut.bike)).catch(()=>{}),Do(ut.bike),document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>{})]),mt("msg").textContent="Stra\xDFen werden asphaltiert",await new Promise(i=>setTimeout(i,30)),eg=c0(ai,oi,Fs),Ue=new $l,ba=o0(Ue,Er.props,ai,Fs,Er.trees);try{qn=new rh(Ue,ai,Fs)}catch(i){console.error(i)}P=new Ql(Ue),await _h(ut.bike),P.man=!!ut.man,document.body.classList.toggle("man",P.man),gb(),xb(),Cb(),Xo(ut.bike,!0),mt("load").remove(),Ra(),requestAnimationFrame(xg);for(let i of ud)Mr(wh(i)).catch(()=>{})})().catch(i=>{console.error(i),mt("msg").textContent="Laden hat nicht geklappt. Lad die Seite neu."});var wr={};function ig(i){let t=Ao(ut,i).suit,e=t===ti.gams.suit?null:t;return n=>{let s=i+n.uuid;if(wr[s])return wr[s];let r=n;if(["suit","helmet","strap","peak","baccent"].includes(n.name)&&(r=n.clone(),r.name=n.name,r.userData={src:n},e))if(!n.map)r.color.set(e);else{let a=n.map.image,o=document.createElement("canvas");o.width=a.width,o.height=a.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0);let l=c.getImageData(0,0,o.width,o.height),h=l.data,u=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16));for(let d=0;d<h.length;d+=4){let p=Math.max(0,Math.min(1.15,(h[d]-Math.max(h[d+1],h[d+2]))/174));p>.02&&(h[d]+=p*(u[0]-200),h[d+1]+=p*(u[1]-16),h[d+2]+=p*(u[2]-26))}c.putImageData(l,0,0);let f=new Qs(o);for(let d of["colorSpace","flipY","wrapS","wrapT","channel"])f[d]=n.map[d];f.offset.copy(n.map.offset),f.repeat.copy(n.map.repeat),r.map=f}return r.map&&(r.map.anisotropy=8),wr[s]=r}}var Y0={};function _h(i){return Y0[i]||=(async()=>{Er[i]||await Do(i);let t=new th(Er[i],Er.rider,ig(i),Cs[i]);return Fs<2&&t.root.traverse(e=>{e.material?.clearcoat&&(e.material.clearcoat=0)}),wa[i]=t,Us(i),t})().catch(t=>{throw delete Y0[i],t})}function gb(){["#b3262c","#e8e8e6","#2c4f7c","#1f2226","#d9a520","#6b7f74","#f2f2f0","#7c8790","#4a5a3a","#b3262c","#d8d8d4","#31506e","#8a5a2c"].forEach((t,e)=>{let n=new ke,[s,r]=a0(Er.props.getObjectByName("auto"),t);for(let[l,h]of[[s,Of],[r,zf]])if(l){let u=new jt(l,h);u.castShadow=!0,n.add(u)}ai.add(n);let a=e>8,o=Ue.roads.find(l=>l.id===(a?"ring":"tal")),c=o.s.length;Sr.push({g:n,r:o,u:a?(e-8.5)/4*c:(e+.5)/9*c,dir:e%2?1:-1,v:12+e%3*1.5,sp:12,box:{kind:"auto",hw:.88,hd:2.1,r:2.3,vx:0,vz:0},near:0})}),P.boxesNow=null}function K0(i){for(let t of Sr){let e=t.r.s.length,n=Math.floor(t.u),s=t.u-n,r=t.r.s[(n%e+e)%e],a=t.r.s[((n+1)%e+e)%e],o=Ht(r.dx,a.dx,s)*t.dir,c=Ht(r.dz,a.dz,s)*t.dir,l=Ht(r.x,a.x,s)-c*2,h=Ht(r.z,a.z,s)+o*2,u=Ht(r.h,a.h,s),f=t.v,d=P.x-l,p=P.z-h,x=d*o+p*c,g=Math.abs(d*-c+p*o);x>0&&x<16&&g<2.3&&(f=x<6?0:Math.min(f,P.speed*.9));for(let S of Sr)if(S!==t&&S.dir===t.dir&&S.r===t.r){let R=(S.u-t.u)*t.dir;R=(R%e+e)%e,R<5&&(f=Math.min(f,S.sp*.7))}t.sp+=gt(f-t.sp,-9*i,3*i),t.u=((t.u+t.dir*t.sp/t.r.step*i)%e+e)%e;let m=Math.atan2(-o,-c),y=t.r.s[((n+1)%e+e)%e];t.g.position.set(l,u,h),t.g.rotation.set(Math.atan2((y.h-r.h)*t.dir,t.r.step),m,0,"YXZ"),Object.assign(t.box,{x:l,z:h,c:Math.cos(m),s:Math.sin(m),top:u+1.35,vx:o*t.sp,vz:c*t.sp}),t.near=Math.max(0,t.near-i);let E=Math.hypot(d,p),M=Math.hypot(P.vx-t.box.vx,P.vz-t.box.vz);Ce==="ride"&&!t.near&&!P.crash&&g<2.5&&Math.abs(x)<2&&M>7&&E<3&&(t.near=4,Yn.add("Knapp vorbei",250,"car"),ut.cars=(ut.cars||0)+1,ut.cars>=5&&qe("car"))}P.boxesNow=P.boxesNow&&P.boxesNow.length===Ue.boxes.length+Sr.length?P.boxesNow:[...Ue.boxes,...Sr.map(t=>t.box)]}function xb(){let i=[];for(let r of Ue.ramps)r.t==="L"&&i.push([r.x+r.fx*14,r.a+4.6,r.z+r.fz*14]);let t=(r,a)=>{let o=Ue.roads.find(l=>l.id===r),c=o.s[Math.floor(a*(o.s.length-1))];i.push([c.x,c.h+1.1,c.z])};t("pass",.5),t("pass",.72),t("pass",.28),t("schotter",.35),t("schotter",.75),t("seeweg",.5),t("gasse",.55),t("tal",.42),i.length=15;let e=[[0,.42],[.05,.42],[.16,.36],[.2,.2],[.26,-.2],[.34,-.34],[.31,-.36],[.22,-.2],[0,-.2]].map(r=>new $t(...r)),n=new tr(e,18),s=new ae({color:"#f0b428",metalness:.9,roughness:.22,emissive:"#7a4a00",emissiveIntensity:.5,side:Ne});mh=i.map(([r,a,o],c)=>{let l=new jt(n,s);return l.scale.setScalar(1.5),l.position.set(r,a,o),l.castShadow=!0,l.visible=!ut.bells.includes(c),ai.add(l),{o:l,i:c,y:a}})}var td={super:["Superman",900],nohand:["No Hander",450],heel:["Heel Clicker",600],nacnac:["Nac Nac",500]},Yn={list:[],mult:0,sum:0,timer:0,act:{},pose:{},add(i,t,e){this.sum+=t;let n=this.list.find(s=>s.n===i);n?n.k++:this.list.push({n:i,k:1}),this.mult=Math.min(12,this.mult+1),this.timer=2.6,this.draw()},run(i,t,e,n){let s=this.act[i];return t?(s?(s.d+=e,s.t+=n,s.off=0):this.act[i]={d:e,t:n},this.timer=2.6,null):s&&(s.off=(s.off||0)+n,s.off>.18)?(delete this.act[i],s):null},end(i,t){if(i==="w"&&t.d>5&&t.tricks)for(let n of t.tricks)this.add(...Jl[n]);let e=Math.round(t.d);i==="w"&&ko(w0(t.d)),i==="k"&&ko(Math.round(t.d/3)),i==="w"&&t.d>5&&(this.add(`Wheelie ${e} m`,t.d*9+(t.d>100?t.d*6:0)),Co("wheelie",t.d),e>=50&&qe("w50"),e>=200&&qe("w200")),i==="k"&&t.d>1&&(this.add(`Geschliffen ${e} m`,200+t.d*32),Co("schliff",t.d),t.d>=10&&qe("sch"),t.d>=50&&qe("sch50")),i==="s"&&t.d>1.5&&(this.add(`Stoppie ${e} m`,t.d*55),Co("stoppie",t.d),t.d>=8&&qe("st")),i==="d"&&t.d>6&&(this.add(`Drift ${e} m`,t.d*14),Co("drift",t.d),e>=40&&qe("dr"))},step(i){if(P.crash)return;let t=P.speed,e=this.act;for(let[n,s]of[["w",wo(P)],["k",P.scr>0&&t>1.5],["s",!P.air&&P.stop>.13&&t>1],["d",!P.air&&Math.abs(P.beta)>.2&&t>6]]){let r=this.run(n,s,t*i,i);r&&this.end(n,r)}e.w&&P.stunt.key&&P.stunt.age>=.35&&(e.w.tricks??=new Set).add(P.stunt.key),this.timer>0&&!P.air&&!e.w&&!e.s&&!e.d&&(this.timer-=i,this.timer<=0&&this.bank()),this.draw()},land(i){if(i.t<.55)return;let t=[],e=i.t*i.t*130+i.dist*5;this.add(i.dist>14?`Sprung ${Math.round(i.dist)} m`:"Hupfer",e),Co("sprung",i.dist),i.dist>=25&&qe("j25"),i.dist>=50&&qe("j50"),i.t>=2.2&&qe("air"),i.flips>0&&(this.add((i.flips>1?{2:"Doppel-",3:"Dreifach-"}[i.flips]||"Mega-":"")+(i.back?"Backflip":"Frontflip"),1500*i.flips*i.flips),i.back&&qe("flip")),i.spin>=360&&(this.add(i.spin+"",i.spin*4),qe("spin"));for(let n in this.pose)this.pose[n]>.25&&(this.add(td[n][0],td[n][1]*Math.min(2.5,.6+this.pose[n])),n==="super"&&qe("sup"));this.pose={},i.clean&&this.add("Saubere Landung",120)},total(){let i=this.sum,t=this.act;return t.w&&(i+=t.w.d*9),t.k&&(i+=200+t.k.d*32),t.s&&(i+=t.s.d*55),t.d&&(i+=t.d.d*14),i},bank(){let i=Math.round(this.sum*this.mult);i>0&&(ko(Math.floor(i/50)),ut.pts+=i,i>ut.best&&(ut.best=i,i>800&&cs("Neue beste Combo: "+Be(i))),i>=5e3&&qe("c5"),i>=2e4&&qe("c20"),On(),xe.bank(i),mt("combo").classList.add("ok"),mt("pts").textContent=Be(ut.pts),setTimeout(()=>mt("combo").classList.remove("ok","on"),700)),this.clear()},lose(){this.total()>40&&mt("combo").classList.add("lost"),setTimeout(()=>mt("combo").classList.remove("lost","on"),900),this.clear()},clear(){this.list=[],this.mult=0,this.sum=0,this.timer=0,this.act={},this.pose={},this.last=""},draw(){let i=this.act,t=i.k?`Schleift ${i.k.d|0} m`:i.w?`Wheelie ${i.w.d|0} m`:i.s?`Stoppie ${i.s.d.toFixed(1).replace(".",",")} m`:i.d?`Drift ${i.d.d|0} m`:P.air&&P.airT>.45?Math.abs(P.flip)>4.2?P.flip>0?"Backflip":"Frontflip":P.pose>.3?td[P.poseK][0]:`Luft ${P.airT.toFixed(1).replace(".",",")} s`:"",e=this.total(),n=mt("combo");if(!t&&!this.sum){!n.classList.contains("ok")&&!n.classList.contains("lost")&&n.classList.remove("on");return}if(i.w&&i.w.d<4&&!this.sum&&!P.stunt.key)return;n.classList.add("on"),n.classList.remove("ok","lost");let s=i.w&&P.stunt.key?Jl[P.stunt.key][0]:"";mt("cl").textContent=[...this.list.slice(-3).map(r=>r.n+(r.k>1?` \xD7${r.k}`:"")),t,s].filter(Boolean).join("  +  "),mt("cp").textContent=Be(e),mt("cm").textContent="\xD7"+Math.max(1,this.mult+(t?1:0)),mt("ct").style.width=gt(this.timer/2.6,0,1)*100+"%"}},Ma=i=>i.toFixed(1).replace(".",",")+" s",_b={r:null,last:-1,acc:0,t:0,on:!1,out:0,msg:0};function yb(i){let t=_b,e=1e9,n=-1,s=null;for(let o of Ue.roads)if(o.id==="kart"||o.id==="cross")for(let c=0;c<o.s.length;c++){let l=o.s[c],h=(l.x-P.x)**2+(l.z-P.z)**2;h<e&&(e=h,n=c,s=o)}let r=Math.sqrt(e)>s.w/2+3.5;if(t.r!==s||r?(t.out+=i,(t.r!==s&&!r||t.out>4)&&Object.assign(t,{r:r?null:s,last:n,acc:0,on:!1,out:0})):t.out=0,t.r===s&&!r&&t.last>=0){let o=s.s.length,c=n-t.last;if(c>o/2&&(c-=o),c<-o/2&&(c+=o),Math.abs(c)>o*.07&&(t.on=!1),t.acc+=c,t.last>o*.8&&n<o*.2&&c>0){if(t.on&&t.acc>o*.9){let l=ut.rec[s.id];ut.pts+=1500,mt("pts").textContent=Be(ut.pts),!l||t.t<l?(ut.rec[s.id]=t.t,cs(`${s.name}: neue Bestzeit ${Ma(t.t)}`)):cs(`${s.name}: ${Ma(t.t)}`),On(),xe.bank(3e3),s.id==="kart"&&t.t<38&&qe("kart"),s.id==="cross"&&t.t<150&&qe("cross")}t.on=!0,t.t=0,t.acc=0}t.last=n}t.on&&(t.t+=i);let a=mt("lap");a.classList.toggle("on",!!t.r),t.r&&(a.textContent=`${t.r.name}  ${t.on?Ma(t.t):"\xDCber den Start fahren"}${ut.rec[t.r.id]?"  Best "+Ma(ut.rec[t.r.id]):""}`)}var Qe={on:0,t:0,msg:0};function vb(i){let t=Math.abs(P.z-Qn.z)<13&&P.x>-235&&P.x<200,e=mt("lap");if(!t||P.crash){Qe.on=0;return}if(P.x<-212&&P.speed<.6&&(Qe.on=1),Qe.on===1&&P.x>=-212&&(Qe.on=2,Qe.t=0),Qe.on===2&&(Qe.t+=i,P.x<-216&&(Qe.on=0),P.x>=188)){Qe.on=3;let s=ut.rec.drag,r=Math.round(P.speed*3.6);ut.pts+=1e3,mt("pts").textContent=Be(ut.pts),(!s||Qe.t<s)&&(ut.rec.drag=Qe.t),On(),xe.bank(3e3),Qe.txt=`400 m: ${Qe.t.toFixed(2).replace(".",",")} s mit ${r} km/h`,cs((!s||Qe.t<s?"Neue Bestzeit! ":"")+Qe.txt),Qe.t<13&&qe("drag")}e.classList.add("on"),e.textContent=Qe.on===1?"Bereit. Vollgas!":Qe.on===2?`400 m  ${Qe.t.toFixed(1).replace(".",",")} s`:Qe.on===3?Qe.txt:"Vor der Startlinie stehen bleiben"+(ut.rec.drag?`  Best ${ut.rec.drag.toFixed(2).replace(".",",")} s`:"")}var Z0=new Vt,Mb=new Ge,bb=new fn,Sb=new O(1,1,1),wb=new O;function Eb(i){let t=!1;if(Ue.cones.forEach((e,n)=>{if(!e.v)if(!P.crash&&Math.hypot(e.x-P.x-P.fwd().x*.7,e.z-P.z-P.fwd().z*.7)<.75&&P.y<e.y+.5&&P.speed>1.5)e.v=[P.vx*1.1+(Math.random()-.5)*3,1.5+P.speed*.18,P.vz*1.1+(Math.random()-.5)*3],e.r=[0,0,0],e.w=[(Math.random()-.5)*12,3,(Math.random()-.5)*12],e.t=0,xe.thump(.25);else return;if(e.t>4)return;t=!0,e.t+=i,e.v[1]-=9.8*i,e.x+=e.v[0]*i,e.z+=e.v[2]*i,e.y+=e.v[1]*i;let s=Ue.ground(e.x,e.z,!0).h+.06;if(e.y<s){e.y=s,e.v[1]=Math.abs(e.v[1])*.35;for(let r of[0,2])e.v[r]*=1-4*i;for(let r=0;r<3;r++)e.w[r]*=1-5*i}for(let r=0;r<3;r++)e.r[r]+=e.w[r]*i;Z0.compose(wb.set(e.x,e.y,e.z),Mb.setFromEuler(bb.set(...e.r)),Sb);for(let r of ba.cones)r.setMatrixAt(n,Z0)}),t)for(let e of ba.cones)e.instanceMatrix.needsUpdate=!0}function Co(i,t){t>(ut.rec[i]||0)&&(ut.rec[i]=t,On())}function qe(i){ut.done.includes(i)||(ut.done.push(i),ko(100),ut.pts+=2500,On(),cs("Geschafft: "+od.find(t=>t[0]===i)[1]),mt("pts").textContent=Be(ut.pts))}var Uo=[];function cs(i){Uo.push(i),Uo.length===1&&sg()}function sg(){let i=mt("toast");Uo.length&&(i.textContent=Uo[0],i.classList.add("on"),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{Uo.shift(),sg()},250)},2300))}var Ho={},vi={},si=null,ii=0,Go=0,Ar=x0({riding:()=>Ce==="ride",garage:Ra,sound:xe,toast:cs,clearInput(){for(let i in Ho)Ho[i]=0;for(let i in vi)vi[i]=0;document.querySelectorAll("[data-t].dn").forEach(i=>i.classList.remove("dn")),Object.assign(Ze,{steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1,pose:""}),si=null,ii=Go=0},turn(i,t){si=null,ii=t?0:ii-i*.004,Go=t?0:1.5}});addEventListener("keydown",i=>{if(Ce==="load"||Ar.handleKey(i)||i.altKey||i.ctrlKey||i.metaKey||["INPUT","SELECT"].includes(i.target.tagName))return;let t=i.code,e=/^(Digit|Numpad)[1-4]$/.test(t);if((Ce==="ride"&&e||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","Enter","NumpadEnter"].includes(t)&&!(i.target.tagName==="BUTTON"&&Ce!=="ride"))&&i.preventDefault(),!i.repeat){if(Ho[t]=1,Ce==="garage"){if(Bt.on){t==="Escape"&&mt("back").click();return}t==="ArrowLeft"&&Ta(-1),t==="ArrowRight"&&Ta(1),t==="Enter"&&i.target.tagName!=="BUTTON"&&wi();return}Ce==="ride"&&(e&&P.stunt.toggle(Number(t.at(-1)),P),t==="KeyR"&&vh(),(t==="Enter"||t==="NumpadEnter")&&$0(1),t==="ShiftRight"&&$0(-1),t==="KeyG"&&rg(!P.man),t==="KeyC"&&(ri=(ri+1)%3),t==="KeyM"&&fg(),(t==="Escape"||t==="KeyP")&&Ra(),t==="KeyH"&&mt("help").classList.toggle("on"))}});addEventListener("keyup",i=>{Ho[i.code]=0});mt("c").addEventListener("pointerdown",i=>{i.button!==0||Ar.locked||Ar.paused||(si={x:i.clientX,y:i.clientY,l:ii})});addEventListener("pointermove",i=>{si&&(ii=si.l-(i.clientX-si.x)*.006,Go=2)});addEventListener("pointerup",i=>{i.button===0&&(si&&Math.hypot(i.clientX-si.x,i.clientY-si.y)<6&&Nb(i),si=null)});addEventListener("pointercancel",()=>si=null);document.querySelectorAll("[data-t]").forEach(i=>{let t=i.dataset.t,e=n=>s=>{if(s.preventDefault(),s.stopPropagation(),vi[t]=n,i.classList.toggle("dn",!!n),n)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0));i.addEventListener("contextmenu",n=>n.preventDefault())});document.querySelector('[data-t="trick"]')?.addEventListener("pointerdown",()=>{Ce==="ride"&&wo(P)&&P.stunt.toggle(1,P)});function rg(i){P.man=ut.man=i,P.want=0,On(),document.body.classList.toggle("man",i),cs(i?"Selber schalten: Enter rauf, Shift rechts runter":"Automatik")}function $0(i){if(P.spec.auto)return cs(P.spec.name+" schaltet von selber");P.man||rg(!0),!P.crash&&(P.want=gt((P.want||0)+i,-5,5))}var J0={};function Tb(){let i=c=>Ho[c]?1:0,t=Math.max(i("KeyD"),i("ArrowRight"),vi.r||0)-Math.max(i("KeyA"),i("ArrowLeft"),vi.l||0),e=Math.max(i("KeyW"),vi.gas||0),n=Math.max(i("KeyS"),vi.br||0),s=Math.max(i("Space"),vi.rear||0),r=Math.max(i("ArrowDown"),i("ShiftLeft"),vi.back||0)-Math.max(i("ArrowUp"),vi.fw||0),a=i("KeyE")?"super":i("KeyQ")?"nohand":i("KeyF")?"heel":i("KeyX")?"nacnac":vi.trick?"super":"",o=navigator.getGamepads?.()?.[0]||null;if(o){let c=u=>Math.abs(u)<.14?0:u,l=u=>o.buttons[u]?.value||0,h=u=>{let f=l(u)>.5,d=f&&!J0[u];return J0[u]=f,d};t=t||c(o.axes[0]),r=r||c(o.axes[3]||0)||c(o.axes[1]||0)*(P.air?1:0),e=Math.max(e,l(7)),n=Math.max(n,l(6)),s=Math.max(s,l(0)),a||(a=l(2)>.5?"super":l(1)>.5?"nohand":l(3)>.5?"heel":l(5)>.5?"nacnac":""),Ce==="ride"?(h(8)&&vh(),h(9)&&Ra(),h(11)&&(ri=(ri+1)%3)):Ce==="garage"&&(h(14)&&Ta(-1),h(15)&&Ta(1),h(0)&&wi())}Ze.scrape=!!i("KeyV"),cd?Object.assign(Ze,cd):(Ze.steer=t,Ze.gas=e,Ze.brake=n,Ze.rear=s,Ze.body=gt(r,-1,1),Ze.pose=a)}var cd=null,ri=0,Aa=520,Wo=new ue,Oo=new Float32Array(Aa*3),dd=new Float32Array(Aa*4),ld=new Float32Array(Aa),ag=Array.from({length:Aa},()=>({t:0,v:new O})),fh=0;Wo.setAttribute("position",new ee(Oo,3));Wo.setAttribute("col",new ee(dd,4));Wo.setAttribute("sz",new ee(ld,1));var pd=new js(Wo,new wn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
}`}));pd.frustumCulled=!1;ai.add(pd);function os(i,t,e,n,s,r,a,o,c,l,h=0){let u=ag[fh],f=fh;u.g=h,fh=(fh+1)%Aa,u.t=u.l=l,u.a=o,u.s=c,u.v.set(n,s,r),Oo.set([i,t,e],f*3),dd.set([...a,o],f*4)}function Ab(i){for(let t=0;t<Aa;t++){let e=ag[t];if(e.t<=0){ld[t]=0;continue}e.t-=i;let n=Math.max(0,e.t/e.l);e.v.multiplyScalar(1-(e.g?.4:1.6)*i),e.v.y-=e.g*i,Oo[t*3]+=e.v.x*i,Oo[t*3+1]+=e.v.y*i,Oo[t*3+2]+=e.v.z*i,dd[t*4+3]=e.a*n,ld[t]=e.g?e.s*(.4+.6*n):e.s*(1+(1-n)*2.6)}for(let t of["position","col","sz"])Wo.attributes[t].needsUpdate=!0;pd.material.uniforms.h.value=oi.domElement.height*.9}var md=700,yh=new ue,og=new Float32Array(md*12),cg=[];for(let i=0;i<md;i++){let t=i*4;cg.push(t,t+1,t+2,t+1,t+3,t+2)}yh.setAttribute("position",new ee(og,3));yh.setIndex(cg);var lg=new jt(yh,new dn({color:"#111214",transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Ne}));lg.frustumCulled=!1;ai.add(lg);var ed=0,Ps=null;function Rb(i){if(!i){Ps=null;return}let t=Math.cos(P.yaw)*.055,e=-Math.sin(P.yaw)*.055,n=P.y+.022,s=[P.x-t,n,P.z-e,P.x+t,n,P.z+e];if(Ps){if(Math.hypot(Ps[0]-s[0],Ps[2]-s[2])<.22)return;Math.hypot(Ps[0]-s[0],Ps[2]-s[2])<4&&(og.set([...Ps,...s],ed*12),ed=(ed+1)%md,yh.attributes.position.needsUpdate=!0)}Ps=s}var hg;function Cb(){let i=hg=document.createElement("canvas"),t=i.width=i.height=1225,e=i.getContext("2d"),n=e.createImageData(t,t),s=Tn+1,r=zi/t;for(let o=0;o<t;o++)for(let c=0;c<t;c++){let l=c*r-kt,h=o*r-kt,u=Ue.terrain(l,h),f=u-Ue.terrain(l-4,h-4),d=Ue.forest(l,h)>.55&&u<150,p=u<Wn||Math.hypot(l-ze.x,h-ze.z)<ze.r*1.5&&u<ze.y,x=(o*t+c)*4,g=gt(1+f*.1,.6,1.35),m=p?[92,158,188]:u>165?[240,243,246]:u>130?[176,174,168]:d?[126,160,104]:[190,208,146];for(let y=0;y<3;y++)n.data[x+y]=m[y]*(p?1:g);n.data[x+3]=255}e.putImageData(n,0,0);let a=o=>[(o.x+kt)/r,(o.z+kt)/r];for(let[o,c]of[[2.2,"#3b3f45"],[0,"#fff"]])for(let l of Ue.roads)e.beginPath(),l.s.forEach((h,u)=>e[u?"lineTo":"moveTo"](...a(h))),l.closed&&e.closePath(),e.lineWidth=l.w/r+1+o,e.strokeStyle=o?c:l.type==="gravel"?"#e6cf9f":l.type==="dirt"?"#b98450":c,e.lineJoin="round",e.stroke();e.fillStyle="#6a6e74",e.fillRect((Jt.x-Jt.w/2+kt)/r,(Jt.z-Jt.d/2+kt)/r,Jt.w/r,Jt.d/r),e.fillStyle="#c4161d";for(let o of Ue.ramps)e.save(),e.translate(...a(o)),e.rotate(-o.yaw),e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.fill(),e.restore();e.fillStyle="#7d3b2b";for(let o of Ue.boxes)e.fillRect((o.x+kt)/r-2.5,(o.z+kt)/r-2.5,5,5)}function Pb(){let i=mt("map"),t=i.getContext("2d"),e=i.width,n=e/360,s=zi/700;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#b0aea8",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(P.yaw),t.scale(n,n),t.translate(-P.x,-P.z),t.drawImage(hg,-kt,-kt,zi,zi);for(let r of mh)r.o.visible&&(t.fillStyle="#f0b428",t.strokeStyle="#3a2a00",t.lineWidth=1.5,t.beginPath(),t.arc(r.o.position.x,r.o.position.z,5.5,0,7),t.fill(),t.stroke());t.fillStyle="#1742c8";for(let r of Sr)t.fillRect(r.box.x-3,r.box.z-3,6,6);t.restore(),t.fillStyle="#e0141c",t.strokeStyle="#fff",t.lineWidth=e/70,t.beginPath(),t.moveTo(e/2,e/2-e*.055),t.lineTo(e/2+e*.04,e/2+e*.045),t.lineTo(e/2,e/2+e*.02),t.lineTo(e/2-e*.04,e/2+e*.045),t.closePath(),t.stroke(),t.fill()}function zo(i,t,e=1){let n=1e9,s;for(let r of Ue.roads)for(let a of r.s){let o=Math.hypot(a.x-i,a.z-t);o<n&&(n=o,s=a)}return{x:s.x-s.dz*1.8*e,z:s.z+s.dx*1.8*e,yaw:Math.atan2(-s.dx,-s.dz)}}var Ea=!1;function ug(){mt("riderSwitch").textContent=Ea?"Fahrer ausblenden":"Fahrer anzeigen",He&&Ce==="garage"&&!Bt.on&&(He.r.visible=Ea)}mt("riderSwitch").onclick=()=>{Ea=!Ea,ug()};var Sa=mt("family"),Ls=mt("variant"),Tr=new Map;for(let[i,[t]]of Object.entries(hi))Tr.has(t)||Tr.set(t,[]),Tr.get(t).push(i);Tr.set("Originale",ud);for(let[i]of Tr)Sa.add(new Option(i,i));function gh(i){Sa.value=hi[i]?.[0]||"Originale",Ls.replaceChildren();for(let t of Tr.get(Sa.value)){let e=ks(ut,t);Ls.add(new Option((hi[t]?.[1]||Cs[t].name)+(e?" \xB7 "+Be(e.price)+" Cr":""),t))}Ls.value=i,Ls.disabled=Ls.length<2,mt("bikeIndex").textContent=String(Ns.indexOf(i)+1).padStart(2,"0")+" / "+Ns.length}Sa.onchange=()=>{gd(Tr.get(Sa.value)[0]),Sa.blur()};Ls.onchange=()=>{gd(Ls.value),Ls.blur()};function Bo(i){let t=ks(ut,i),e=bi!==ut.bike||!wa[i];if(mt("shopB").disabled=e||!!t,mt("garage").classList.toggle("locked",!!t),mt("exhaust").hidden=!t,mt("c2").textContent=Be(ut.coins),!t)return;let n=t.price-ut.coins;mt("exName").textContent=t.name,mt("exCost").textContent=Be(t.price)+" Credits",mt("exBuy").disabled=e||n>0,mt("exBuy").textContent=n>0?"Noch "+Be(n)+" Credits n\xF6tig":"Auspuff kaufen",mt("exNote").textContent=n>0?"10 Credits pro 250 m. Tricks und Ziele bringen extra Credits.":t.key==="dbr"?"Ein Kauf f\xFCr alle vier KTM-Dekore.":"Einmal kaufen und dauerhaft freischalten."}mt("exBuy").onclick=()=>{Ce!=="garage"||bi!==ut.bike||!Dd(ut,ut.bike)||(On(),gh(ut.bike),Bo(ut.bike),xe.bank(1800))};function gd(i){gh(i),Xo(i),P.reset(Mi.x,Mi.z,Mi.yaw)}var xh=i=>i.cc?"gelse"+i.cc:li(i.id),bi=null;function Xo(i,t){if(bi=i,gh(i),Bo(i),!wa[i]){mt("shopB").disabled=!0,mt("bt").textContent="Bike wird geladen",_h(i).then(()=>{bi===i&&Ce==="garage"&&Xo(i)}).catch(()=>{bi===i&&(mt("shopB").disabled=!1,bi=ut.bike,gh(ut.bike),Bo(ut.bike),mt("bt").textContent="Laden hat nicht geklappt")});return}mt("shopB").disabled=!1,ut.bike=i,Bo(i),On(),He&&ai.remove(He.root),He=wa[i],He.b.userData.exhaustTip=W0(i),He.r.visible=Ea&&!Bt.on,ai.add(He.root),Bt.try={},Bt.draft={},ni=0,P.spec=Kf(i,vr(ut,i)),P.L=1.485*P.spec.s,P.XF=P.L-.7,xe.setBike(P.spec,xh(P.spec)),Us(i),mt("bn").textContent=P.spec.name,mt("bx").textContent=P.spec.txt,xd(),Bt.on&&Si(),document.querySelectorAll("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===i))}function xd(){let i=P.spec,t=n=>n.toLocaleString("de-AT",{maximumFractionDigits:1});mt("bt").textContent=i.typ;let e=[["Leistung",t(i.ps),"PS"],["Drehmoment",t(i.torque),"Nm"],["Vmax",i.vmax,"km/h"]];mt("bars").innerHTML=e.map(([n,s,r])=>"<li><span>"+n+"</span><strong>"+s+" <small>"+r+"</small></strong></li>").join(""),mt("bars").title="Maximales Drehmoment bei "+Be(i.rpmPeak)+" U/min \xB7 Vmax auf ebener Strecke"}function Ta(i){Bt.on||gd(Ns[(Ns.indexOf(bi||ut.bike)+i+Ns.length)%Ns.length])}var Mi={},nd=0;function Ra(){Ar.stop(),P.man=!!ut.man,Ce==="ride"&&(Ib={x:P.x,z:P.z},Yn.act.w&&Yn.end("w",Yn.act.w),Yn.bank()),Mh(!1),mt("c2").textContent=Be(ut.coins),Ce="garage",ug(),document.body.className="garage",Mi.x===void 0&&Object.assign(Mi,zo(34,160)),P.reset(Mi.x,Mi.z,Mi.yaw),Ze.gas=Ze.steer=Ze.brake=Ze.rear=Ze.body=0,mt("goals").innerHTML=od.map(([t,e])=>`<li class="${ut.done.includes(t)?"d":""}">${e}</li>`).join(""),mt("gs").textContent=`${ut.done.length} von ${od.length}`;let i=ut.rec;mt("rec").innerHTML=[["Punkte",Be(ut.pts)],["Beste Combo",Be(ut.best)],["Wheelie",Be(i.wheelie||0)+" m"],["Geschliffen",Be(i.schliff||0)+" m"],["Sprung",Be(i.sprung||0)+" m"],["Drift",Be(i.drift||0)+" m"],["Glocken",`${ut.bells.length} von 15`],["Kartbahn",i.kart?Ma(i.kart):"offen"],["Cross",i.cross?Ma(i.cross):"offen"],["400 Meter",i.drag?i.drag.toFixed(2).replace(".",",")+" s":"offen"]].map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}var Ib=null;function wi(i){if(Bt.on)return;if(bi!==ut.bike){let e=bi;_h(e).then(()=>{Ce==="garage"&&bi===e&&ut.bike===e&&wi(i)}).catch(()=>{});return}if(ks(ut,ut.bike)){Bo(ut.bike);return}Mh(!1),He.r.visible=!0,mt("coins").textContent=Be(ut.coins),xe.start(),xe.ready&&xe.ready.then(()=>xe.ignite());let t=i==="park"?{x:Jt.x-52,z:Jt.z-26.5,yaw:-Math.PI/2}:i==="kart"||i==="cross"?(()=>{let e=Ue.roads.find(n=>n.id===i).s.at(i==="kart"?-6:-11);return{x:e.x,z:e.z,yaw:Math.atan2(-e.dx,-e.dz)}})():i==="feld"?{x:-218,z:Qn.z+3,yaw:-Math.PI/2}:i==="ost"?zo(960,-122):i==="alm"?zo(15,-350):zo(-14,154);P.reset(t.x,t.z,t.yaw),Ce="ride",document.body.className="ride",Ar.start(),Is=null,ii=0,Yn.clear(),mt("combo").classList.remove("on","ok","lost"),mt("why").classList.remove("on"),mt("pts").textContent=Be(ut.pts),mt("bells").textContent=ut.bells.length,ut.seen||(ut.seen=1,On(),mt("help").classList.add("on"),setTimeout(()=>mt("help").classList.remove("on"),9e3))}function vh(){let i=Math.abs(P.x-Jt.x)<Jt.w/2&&Math.abs(P.z-Jt.z)<Jt.d/2?{x:Jt.x-52,z:Jt.z-26.5,yaw:-Math.PI/2}:zo(P.x,P.z);Yn.lose(),P.reset(i.x,i.z,i.yaw),Is=null,mt("why").classList.remove("on")}function fg(){mt("snd").textContent=xe.toggle()?"Ton aus":"Ton an"}mt("go").onclick=()=>wi();mt("go2").onclick=()=>wi("park");mt("go3").onclick=()=>wi("alm");mt("go4").onclick=()=>wi("kart");mt("go5").onclick=()=>wi("cross");mt("go6").onclick=()=>wi("feld");mt("go7").onclick=()=>wi("ost");mt("ql").textContent="Grafik: "+pb[Fs];mt("ql").onclick=()=>{try{localStorage.setItem("gatsch-q",(Fs+1)%3)}catch{}mt("ql").textContent="Wird neu geladen",location.reload()};mt("prev").onclick=()=>Ta(-1);mt("next").onclick=()=>Ta(1);mt("menu").onclick=Ra;mt("snd").onclick=fg;mt("rst").onclick=vh;mt("cam").onclick=()=>ri=(ri+1)%3;mt("hb").onclick=()=>mt("help").classList.toggle("on");document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{Xo(i.dataset.b),P.reset(Mi.x,Mi.z,Mi.yaw)});var ni=0,Bt={on:!1,tab:"teile",try:{},draft:{},area:"main"};function ko(i){if(i<=0)return;ut.coins+=i,On(),mt("coins").textContent=Be(ut.coins);let t=mt("cplus");t.textContent="+"+i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function Us(i){let t=wa[i];if(!t)return;let e=vr(ut,i,i===ut.bike?Bt.try:null);C0(t,e),R0(t,i,Ao(ut,i,i===ut.bike?Bt.draft:null),Fs>1),i===ut.bike&&P&&(P.spec=Kf(i,e),xe.setTone(S0(i,e)),xe.spec=P.spec,xe.id!==xh(P.spec)&&xe.setBike(P.spec,xh(P.spec)),mt("bn").textContent=P.spec.name)}function Mh(i){i&&(bi!==ut.bike||ks(ut,ut.bike))||(Bt.on=i,Bt.try={},Bt.draft={},ni=0,ii=0,P&&(P.thr=0),document.body.classList.toggle("shop",i),He&&(He.r.visible=Ea&&!i,Us(ut.bike),xd(),i&&(Si(),mt("garage").scrollTop=0)))}function _d(i){let t=wa[i];for(let e in wr)if(e.startsWith(i)&&wr[e].userData.src){let n=wr[e];delete wr[e];let s=ig(i)(n.userData.src);t.root.traverse(r=>{r.material===n&&(r.material=s)})}}function Si(){let i=ut.bike,t=vr(ut,i),e=vr(ut,i,Bt.try),n=(r,a)=>r?`${r>0?"+":""}${String(Math.round(r*10)/10).replace(".",",")} ${a}`:"";document.body.classList.toggle("farben",Bt.tab==="farben"),mt("c2").textContent=Be(ut.coins),mt("tabT").setAttribute("aria-pressed",Bt.tab==="teile"),mt("tabF").setAttribute("aria-pressed",Bt.tab==="farben"),He.r.visible=Bt.tab==="farben"&&Bt.area==="suit";let s="";if(Bt.tab==="teile")for(let[r,a,o]of Xf(i)){s+=`<h3>${a}</h3><div class="opts">`;for(let c in o){let[l,,h]=o[c],u=nh(ut,i,r,c),f=qf(i,r,c),d=Yf(i,{...e,[r]:c})-Yf(i,{...e,[r]:"S"});s+=`<button data-s="${r}" data-o="${c}" aria-pressed="${e[r]===c}"><b>${l}</b><span>${[h,n(d,"PS")].filter(Boolean).join(". ")||"Wie ab Werk"}</span><em>${t[r]===c?"Montiert":u?"Geh\xF6rt dir":Be(f)+" Credits"}</em></button>`}s+="</div>"}else{let r=Ao(ut,i,Bt.draft),a=Zf.filter(l=>ti[i][l[0]]);ti[i][Bt.area]||(Bt.area="main");let o=r[Bt.area],c=(l,h)=>l.toLowerCase()===h.toLowerCase();s+=`<div class="sw">${a.map(([l,h])=>`<button data-a="${l}" aria-pressed="${l===Bt.area}"><i style="background:${r[l]}"></i>${h}</button>`).join("")}</div><h3>Farbe f\xFCr: ${Zf.find(l=>l[0]===Bt.area)[1]}</h3><div class="cols">${[["Original",ti[i][Bt.area]],...E0].map(([l,h],u)=>`<button data-h="${h}" data-i="${u}" aria-label="${l}" title="${l}" style="background:${h};color:${parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11>140?"#14161b":"#fff"}" aria-pressed="${c(h,o)&&(!u||!c(h,ti[i][Bt.area]))}">${u?"":l}</button>`).join("")}</div><h3>Lack</h3><div class="sw fin">${Object.entries(A0).map(([l,h])=>`<button data-f="${l}" aria-pressed="${r.fin===l}">${h}</button>`).join("")}</div><button id="orig">Alles wieder original</button>`}mt("shopIn").innerHTML=s,Lb()}function dg(){let i=ut.bike;return Bt.tab==="farben"?pg().length*T0:Object.entries(Bt.try).reduce((t,[e,n])=>t+(nh(ut,i,e,n)?0:qf(i,e,n)),0)}var pg=()=>{let i=Ao(ut,ut.bike);return Object.keys(Bt.draft).filter(t=>Bt.draft[t].toLowerCase()!==i[t].toLowerCase())};function Lb(){let i=dg(),t=mt("buy"),e=Bt.tab==="farben"?pg().length:Object.entries(Bt.try).some(([s,r])=>vr(ut,ut.bike)[s]!==r),n=i-ut.coins;t.disabled=!e||n>0,t.textContent=e?n>0?`Dir fehlen ${Be(n)} Credits`:i?`Kaufen um ${Be(i)} Credits`:Bt.tab==="farben"?"Lackieren":"Montieren":Bt.tab==="farben"?"Such dir eine Farbe aus":"Such dir ein Teil aus",xd()}function hd(i){Bt.draft[Bt.area]=i.toLowerCase(),Us(ut.bike),Bt.area==="suit"&&(clearTimeout(hd.t),hd.t=setTimeout(()=>{let t=ut.paint[ut.bike];ut.paint[ut.bike]={...t,suit:i},_d(ut.bike),t?ut.paint[ut.bike]=t:delete ut.paint[ut.bike]},60)),Si()}mt("shopIn").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.s){vr(ut,ut.bike)[e.s]===e.o?delete Bt.try[e.s]:Bt.try[e.s]=e.o;let n=mt("garage").scrollTop;Us(ut.bike),Si(),mt("garage").scrollTop=n,(e.s==="pops"||e.s==="hard"||e.s==="esd"||e.s==="hdr"||e.s==="map"||e.s==="luft")&&yd(),document.querySelector(`[data-s="${e.s}"][data-o="${e.o}"]`)?.focus({preventScroll:!0})}if(e.a){Bt.area=e.a;let n=mt("garage").scrollTop;Si(),mt("garage").scrollTop=n}if(e.h){let n=mt("garage").scrollTop;hd(e.h),mt("garage").scrollTop=n,document.querySelector(`[data-i="${e.i}"]`)?.focus({preventScroll:!0})}if(e.f&&(Bt.draft.fin=e.f,Us(ut.bike),Si()),t.id==="orig"){let n=ti[ut.bike];Bt.draft={},delete ut.paint[ut.bike],On(),_d(ut.bike),Us(ut.bike),Si(),Vo("Originalfarben, kostet nix")}});function Nb(i){if(!Bt.on||Bt.tab!=="farben"||!He)return;let t=new oo;ge.updateMatrixWorld(),t.setFromCamera(new $t(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ge);for(let e of t.intersectObject(He.m,!0)){let n=e.object,s=!0;for(;n;n=n.parent)n.visible||(s=!1);if(!s)continue;let r=He.trim?.find(a=>a.m===e.object.material)?.area||P0(e.object.material.name);r&&ti[ut.bike][r]&&(Bt.area=r,Si());return}}function yd(){xe.start();let i=()=>{xe.alive||(xe.alive=1),P.thr=0,ni=3.4};(xe.ready||Promise.resolve()).then(()=>xe.bikeReady).then(i)}function Vo(i){mt("note").textContent=i,clearTimeout(Vo.t),Vo.t=setTimeout(()=>mt("note").textContent="",2600)}mt("buy").onclick=()=>{let i=ut.bike,t=dg();if(t>ut.coins||!Bt.on||ks(ut,i))return;if(ut.coins-=t,Bt.tab==="farben")ut.paint[i]={...ut.paint[i],...Bt.draft},Bt.draft={},Vo("Frisch lackiert");else{ut.own[i]||=[];for(let[n,s]of Object.entries(Bt.try))nh(ut,i,n,s)||ut.own[i].push(n+s);ut.fit[i]={...ut.fit[i],...Bt.try},Bt.try={},Vo(t?"Gekauft und montiert":"Montiert"),yd()}On(),t&&xe.bank(3e3),Us(i);let e=mt("garage").scrollTop;Si(),mt("garage").scrollTop=e};mt("shopB").onclick=()=>Mh(!0);mt("back").onclick=()=>{Bt.draft.suit&&(Bt.draft={},_d(ut.bike)),Mh(!1)};mt("tabT").onclick=()=>{Bt.tab="teile",Si()};mt("tabF").onclick=()=>{Bt.tab="farben",Si()};mt("hear").onclick=yd;function Db(i){let t=P.spec.hard||P.spec.pops,e=Ce==="ride"&&!P.crash||ni>0,n=mb.step(i,P,e&&t);if(t){Fo.reset();for(let{k:o,v:c}of n)P.spec.two?xe.crack(c):xe.bang(o,c),br.fire(P.spec.two?Math.min(o,1):o,c),qn&&(qn.bang=Math.min(1,qn.bang+.13)),Ce==="ride"&&(sn=Math.max(sn,o*.035));if(e)for(let o of Ds.step(i,1,P.rpm,!1))j0(o,1,!1);else Ds.reset();br.step(i,He.b,ge);return}let s=Ce==="ride"&&!P.crash||ni>0,r=xe.tn?.pop??1,a=(P.spec.pb||P.spec.cc>50)&&s;if(a){for(let o of Fo.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))if(!(Math.random()>r*1.1)){if(o.v*=.45+.55*Math.min(1.15,r),o.cut){xe.miss=o.cut;continue}sn=Math.max(sn,o.v*.07),xe.crack(o.v*(P.spec.cc?.55:1),o.when),qn&&(qn.bang=Math.min(1,qn.bang+o.v*.2))}}else Fo.reset();if(!s){Ds.reset(),br.step(i,He.b,ge);return}for(let o of Ds.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))j0(o,r,a);br.step(i,He.b,ge)}function j0(i,t,e){t=Math.max(t,.85);{if(Math.random()>t*1.1)return;i.v*=.45+.55*Math.min(1.15,t),e||(P.spec.two?xe.crack(i.v*(P.spec.cc?.55:1)):xe.bang(i.k,i.v)),br.fire(P.spec.two?Math.min(i.k,1):i.k,i.v),qn&&(qn.bang=Math.min(1,qn.bang+i.k*.16)),i.k&&Ce==="ride"&&(sn=Math.max(sn,i.k*.07));let{P:n,D:s}=br.tip(He.b);for(let r=0;r<i.k*4;r++){let a=3+Math.random()*6;os(n.x,n.y,n.z,P.vx+s.x*a+(Math.random()-.5)*2.4,s.y*a+(Math.random()-.5)*2,P.vz+s.z*a+(Math.random()-.5)*2.4,[1,.5+Math.random()*.4,.12],1,.018+Math.random()*.02,.12+Math.random()*.22,6)}i.k===2&&os(n.x+s.x*.4,n.y+.1,n.z+s.z*.4,P.vx*.6+s.x*2,.5,P.vz*.6+s.z*2,[.16,.15,.15],.22,.16,.55)}}function Fb(){for(let[i,t]of P.ev){if(i==="thump"&&(xe.thump(t),sn=Math.max(sn,t*.5)),(i==="shift"||i==="down"&&P.man)&&xe.shift(),i==="ueberdreht"&&(Fo.was=Ds.was=1,Fo.over=0,Ds.over=Ds.cool=0,sn=Math.max(sn,.25+Math.min(t,1)*.35)),(i==="shift"||i==="down")&&Ds.shift(i==="shift",P.thr,P.rpm),i==="land"){if(t.vn>2.5){xe.thump(t.vn/10),sn=Math.max(sn,t.vn*.05);for(let e=0;e<12;e++)os(P.x,P.y+.1,P.z,(Math.random()-.5)*6+P.vx*.3,Math.random()*1.6,(Math.random()-.5)*6+P.vz*.3,P.surf==="asphalt"?[.5,.5,.5]:[.45,.36,.22],.35,.3,.7)}Yn.land(t)}if(i==="band"){sn=Math.max(sn,.75*t),He.b.updateWorldMatrix(!0,!1);let e=br.tip(He.b).P;for(let n=0;n<9*t;n++)os(e.x,e.y,e.z,P.vx*.7+(Math.random()-.5)*1.6,.4+Math.random()*.8,P.vz*.7+(Math.random()-.5)*1.6,[.74,.77,.82],.16,.16,.8)}if(i==="scrape"&&(xe.thump(.35),sn=Math.max(sn,.25)),i==="crash"){xe.crash(),Yn.lose(),sn=1,mt("why").textContent=t,mt("why").classList.add("on");for(let e=0;e<22;e++)os(P.x,P.y+.4,P.z,(Math.random()-.5)*8+P.vx*.4,Math.random()*4,(Math.random()-.5)*8+P.vz*.4,[.42,.38,.3],.5,.4,1.1)}}P.ev.length=0}var Is=null;var Po=0,sn=0,Io=58,Q0=new O,id=new O;function Ub(i){let t=P.fwd(),e=P.speed;if(Ce==="garage"){nd+=i;let s=innerWidth<820,r=Bt.on?P.yaw+(Bt.tab==="teile"?1.18:1.5)+ii+Math.sin(nd*.25)*(Bt.tab==="teile"?.16:.5):P.yaw+(P.spec.angelEye?2.26:1.98)+ii+Math.sin(nd*.22)*.4,a=(s?innerWidth<innerHeight*.7?6.6:4.6:3.7)*(Bt.on&&Bt.tab==="teile"?.82:1),o=P.x+t.x*.75,c=P.z+t.z*.75,l=P.y+(s?innerWidth<innerHeight*.7?-.15:.25:.72);ge.position.set(o+Math.sin(r)*a,P.y+1,c+Math.cos(r)*a),ge.position.y=Math.max(ge.position.y,Ue.ground(ge.position.x,ge.position.z).h+.5),ge.fov=42,ge.updateProjectionMatrix(),ge.lookAt(o,l,c),s?ge.clearViewOffset():ge.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);return}ge.clearViewOffset();let n=P.crash?Q0.copy(P.bail.p).lerp(id.set(P.x,P.y+.5,P.z),.4):Q0.set(P.x+t.x*.6,P.y+.95,P.z+t.z*.6);if(ri===2&&!P.crash){He.root.updateWorldMatrix(!0,!0);let s=He.part.head;s.getWorldPosition(id),ge.position.copy(id),ge.position.y-=.02,ge.position.x+=t.x*.06,ge.position.z+=t.z*.06,s.visible=!1,ge.rotation.set((P.P-P.Ps)*.35+P.Pg*.8-.17-P.stop*.5,P.yaw+ii-P.yawV*.02,-P.lean*.55,"YXZ"),Io=84}else{He.part.head.visible=!0;let s=e>2.5&&!P.crash?Math.atan2(-P.vx,-P.vz):P.yaw;P.vx*t.x+P.vz*t.z<0&&!P.air&&(s=P.yaw),Is===null&&(Is=P.yaw,Po=n.y),Is+=Math.atan2(Math.sin(s-Is),Math.cos(s-Is))*Math.min(1,i*(P.air?1.5:4.2)),si||(Go-=i,Go<0&&(ii*=1-Math.min(1,i*2.5)));let r=(ri?2.9:4.3)+e*.028+(P.air?.9:0),a=gt((e-8)/30,0,1),o=(ri?.62:1.12)+(P.air?.35:0)+a*(ri?.35:.85),c=Is+ii;Po+=(n.y-Po)*Math.min(1,i*11);let l=n.x+Math.sin(c)*r,h=n.z+Math.cos(c)*r,u=Po+o;u=Math.max(u,Ue.ground(l,h).h+.55);let f=Ue.tunnelAt(P.x,P.z);if(P.tun=!!f,f){let p=Ue.tunnelAt(l,h);if(p){let x=(l-p.q.x)*-p.q.dz+(h-p.q.z)*p.q.dx,g=p.w-.7,m=gt(x,-g,g)-x;l+=-p.q.dz*m,h+=p.q.dx*m,u=Math.min(u,p.q.h+4.6-Math.abs(gt(x,-g,g))*.35)}}ge.position.set(l,u,h),sn=Math.max(0,sn-i*2.4);let d=sn*.1*(1-.6*gt(e/30,0,1));ge.position.x+=(Math.random()-.5)*d,ge.position.y+=(Math.random()-.5)*d,ge.lookAt(n.x+t.x*(1.2+a*7),Po+.22+a*.25,n.z+t.z*(1.2+a*7)),ge.rotateZ(-P.lean*.1),Io+=(58+Math.min(e,45)*.28+(P.band||0)*7+(P.hitT||0)*8-Io)*Math.min(1,i*4)}Math.abs(ge.fov-Io)>.05&&(ge.fov=Io,ge.updateProjectionMatrix())}var sd={d:0},rd=0,mg=1.6;mt("bal").style.setProperty("--tip",Wf/mg*100+"%");function Ob(i){let t=gt((P.P-P.Ps)/mg,0,1),e=t>.07&&P.wh&&!P.air&&!P.crash,n=mt("bal");n.classList.toggle("on",e),e&&(mt("ba").style.left=t*100+"%",n.classList.toggle("hot",P.press>.55),n.classList.toggle("scraping",P.scr>0)),mt("rpm").style.transform=`scaleX(${gt(P.rpm,0,1)})`,mt("rpm").classList.toggle("red",P.rpm>.93),mt("rpm").classList.toggle("pb",!!P.inBand&&P.rpm<=.93),mt("pbz").style.left=P.spec.pb?P.spec.pb[1]*100+4+"%":"100%",rd-=i,!(rd>0)&&(rd=.06,mt("kmh").textContent=Math.round(P.speed*3.6),mt("gear").textContent=P.speed<.4&&!Ze.gas&&!P.man?"N":P.gear+1,Pb())}var ad=0,tg=0,dh=0,ph=0,Lo=1/120;function gg(i){if(!Ar.paused){if(Tb(),Ce==="ride"){Ze.pose&&P.air&&(!P.poseK||P.pose<.05)&&(P.poseK=Ze.pose);let t=P.air&&Ze.pose&&Ze.pose===P.poseK;for(P.pose=gt(P.pose+(t?i*5:-i*5.5),0,1),t&&P.pose>.6&&(Yn.pose[P.poseK]=(Yn.pose[P.poseK]||0)+i),!P.air&&P.pose<=0&&(P.poseK=""),ad+=i;ad>=Lo;)K0(Lo),P.step(Lo,Ze),!P.crash&&!P.air&&ko(Fd(ut,P.speed*Lo)),ad-=Lo;Fb(),Yn.step(i),yb(i),vb(i),P.tun?(sd.d+=P.speed*i,sd.d>330&&qe("tun")):sd.d=0,Math.hypot(P.x-840,P.z-75)<40&&qe("ok"),Eb(i),P.crash>2.6&&vh();let e=P.speed;e*3.6>=140&&qe("v"),Math.hypot(P.x-15,P.z+350)<45&&qe("alm");for(let s of mh)s.o.visible&&Math.hypot(s.o.position.x-P.x,s.o.position.y-P.y-.9,s.o.position.z-P.z)<2.7&&(s.o.visible=!1,ut.bells.push(s.i),ut.pts+=500,On(),xe.bell(),cs(`Kuhglocke ${ut.bells.length} von 15`),mt("bells").textContent=ut.bells.length,mt("pts").textContent=Be(ut.pts),ut.bells.length>=15&&qe("bell"));if(P.scr>.05&&e>2){let s=P.fwd(),r=P.surf==="asphalt"||P.surf==="gravel";for(let a=0;a<(r?10:1);a++){let o=Math.random(),c=2.5+e*.35;r?os(P.tx+(Math.random()-.5)*.14,P.ty+.03,P.tz+(Math.random()-.5)*.14,P.vx*.45-s.x*c*o+(Math.random()-.5)*3,.6+Math.random()*2.6,P.vz*.45-s.z*c*o+(Math.random()-.5)*3,o<.3?[1,.95,.7]:[1,.55+o*.25,.12],1,.028+Math.random()*.035,.25+Math.random()*.5,9):os(P.tx,P.ty+.05,P.tz,P.vx*.2,1,P.vz*.2,[.36,.3,.2],.3,.25,.7)}}let n=!P.air&&!P.crash&&(Math.abs(P.beta)>.14&&e>5||Ze.rear&&e>4||P.ov>.12);if(Rb(n&&P.surf==="asphalt"),ph-=i,ph<0&&!P.air&&!P.crash){if(n&&P.surf==="asphalt"&&(P.slideV>3||P.ov>.25))os(P.x,P.y+.1,P.z,P.vx*.2,.5,P.vz*.2,[.72,.73,.75],.2,.28,1),ph=.035;else if(P.surf!=="asphalt"&&e>5){let s=P.fwd();os(P.x,P.y+.1,P.z,-s.x*2+(Math.random()-.5)*2+P.vx*.25,.7+Math.random(),-s.z*2+(Math.random()-.5)*2+P.vz*.25,P.surf==="gravel"?[.62,.55,.42]:[.36,.34,.2],P.surf==="gravel"?.3:.2,.3,.9),ph=.04}}Ob(i)}else{if(ni>0){ni-=i;let t=3.4-ni,e=t<.5?1:t<.8?0:t<1.7?1:0;P.thr+=gt(e-P.thr,-i*9,i*7),P.rpm+=((e?1.03:P.spec.idle)-P.rpm)*Math.min(1,i*(e?5:1.9)),ni<=0&&(ni=0,P.thr=0)}else P.rpm=P.spec.idle+.015*Math.sin(performance.now()/300);$o(P,i,ni>0&&P.spec.hard),K0(Math.min(i,.05))}for(let t of mh)t.o.rotation.y+=i*1.6,t.o.position.y=t.y+Math.sin(performance.now()/500+t.i)*.12;He.update(i,P,Ze,Ce==="garage"||P.speed<.6&&!P.air),Ub(i),Db(i),Ab(i),eg(P.x,P.y,P.z),ba.lod(ge.position.x,ge.position.z),ba.grass(P.x+P.vx*.5,P.z+P.vz*.5),ba.tick(i),qn&&qn.update(i,P,Ce==="ride",H0[xh(P.spec)]*(xe.tn?.vol??1)*(.12+.88*P.thr*P.rpm)*(P.rpm*.6+.4),ge,xe),xe.update(P,Ce==="ride"||ni>0,i,{helmet:ri===2&&Ce==="ride",cam:ge.position,yaw:Math.atan2(-(P.x-ge.position.x),-(P.z-ge.position.z)),cars:Sr,cows:Ue.cows,boxes:Ue.boxes})}}function xg(i){if(requestAnimationFrame(xg),window.__hold||Ar.paused)return;let t=(i-tg)/1e3;tg=i;let e=gt(t,.001,.05);t<.2&&(dh=dh*.97+t*.03,dh>.027&&No>.75&&Ce==="ride"&&(No=Math.max(.75,No-.15),oi.setPixelRatio(No),fd(),dh=.016)),gg(e),oi.render(ai,ge)}window.__sm={get B(){return P},get world(){return Ue},get leute(){return qn},getBike:_h,scene:ai,cam:ge,renderer:oi,save:ut,T:Yn,ready:ng,ride:wi,garage:Ra,select:Xo,tick:gg,set in(i){cd=i},set cam2(i){ri=i},get mode(){return Ce},sound:xe};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
