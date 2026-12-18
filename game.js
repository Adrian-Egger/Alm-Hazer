(()=>{var li={rr555:["Beta RR 125 2T","555 \xB7 Carbon","Beta-RR-555-Carbon","hornisse","Rotes Hexagon Angel Eye, Carbonbirne, kurzer D\xE4mpfer und geteilte Felgen."],rr50:["Beta RR 50","Track \xB7 Original","Beta-RR-50-Track-Original","hornisse","Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf."],radical:["Beta RR 50","Radical Upper Chrome","Beta-RR-50-Track-Radical-Upper-Chrome","hornisse","Verchromter Upper und Carbon-Endtopf. Dreht oben raus l\xE4nger."],voca:["Beta RR 50","VOCA Lower Titan","Beta-RR-50-Track-Voca-Lower","hornisse","Tiefer Titankr\xFCmmer mit blauen Schwei\xDFn\xE4hten und rotem VOCA-Endtopf."],rr125:["Beta RR 125 4T","Wei\xDF \xB7 Serie","Beta-RR-125-Weiss-Serie","gams","Viertakter in Wei\xDF und Rot mit Gussfelgen und Serienanlage."],rr125fmf:["Beta RR 125 4T","Wei\xDF \xB7 Titan + FMF","Beta-RR-125-Weiss-Titan-FMF","gams","Polierter Titankr\xFCmmer und blauer FMF-Endtopf."],puch:["Puch Turbo","Serie","Puch-Turbo-Serie","gelse","Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch."],puchti:["Puch Turbo","Titan Sport","Puch-Turbo-Zweitakt","gelse","Zweitakter mit geschwei\xDFter Titanbirne und mehr Durchzug."],yz429:["Yamaha YZ450F","429 \xB7 Serie","YZ450F-429-Serie","lawine","Blaue 429 mit goldener Gabel und Serienauspuff."],yzfmf:["Yamaha YZ450F","429 \xB7 Titan + FMF","YZ450F-429-Titan-FMF","lawine","Startnummer 429, Titananlage und FMF Factory 4.1."],ruby:["KTM 500 EXC","Ruby \xB7 DBR Titan","EXC-500-Supermoto-v04","foehn","Rotes Chromdekor, geschwei\xDFter DBR-Titankr\xFCmmer und FMF."],midnight:["KTM 500 EXC","Midnight","EXC-500-Supermoto-Midnight","foehn","Dunkles Dekor und blaue Sitzbank auf der 500er."],factory:["KTM 500 EXC","Factory","EXC-500-Supermoto-Factory","foehn","Schwarz und Orange im Factory-Dekor."],classic:["KTM 500 EXC","Classic","EXC-500-Supermoto-Classic","foehn","Klassische orange Verkleidung mit hellem Tank."]},oi=i=>li[i]?.[3]||i,_h=i=>oi(i)==="gelse"?"gelse50":oi(i);function Ad(i){for(let[t,[e,n,s,r,a]]of Object.entries(li)){let o=r==="gelse",l=s.startsWith("Beta"),c=r==="hornisse"&&t!=="rr555",h=o?1.136:l?1.425:1.489,u=i[t]={...i[r],base:r,name:e,variant:n,txt:a,s:h/1.485,r:o?.258:l?.307:.312,rf:o?.258:l?.304:.3,grip:o?[.275,1.027,-.288]:[.338,1.158,l?-.264:-.296],ft:o?[.177,.26,.064]:[.166,.424,.141],sit:o?[-.166,.084,.13]:l?[-.042,.022,-.025]:r==="lawine"?[-.028,.01,-.025]:[.008,.015,-.02],tail:o?[[-.43,.23],[-.377,.49]]:l&&t!=="rr555"?[[-.395,.41],[-.298,.65]]:[[-.3,.65]]};c&&Object.assign(u,{pop:9.4,typ:"Zweitakt \xB7 50 cm\xB3",slip:.42}),t==="rr50"&&(delete u.pb,u.slip=.36),t==="rr555"&&Object.assign(u,{typ:"Zweitakt \xB7 125 cm\xB3",angelEye:!0})}}function Rd(i){let t=oi(i),e=t==="gelse",n=t==="lawine",s=t==="foehn",r=["classic","factory"].includes(i),a=i==="midnight",o=r?"#ff6000":n?"#214de6":a?"#f2f2f2":"#ee1222";return{main:e?"#ebe4d4":t==="gams"?"#fcfcff":a?"#161f35":r?"#ff6000":n?"#234dd2":"#111216",acc:o,seat:e?"#131418":a?"#203779":t==="gams"||t==="hornisse"?"#eb1023":"#19191e",rim:e?"#c3c6c7":"#14161b",suit:e?"#263049":a?"#203777":o}}function Cd(i,t,e,n){if(!i.trim){let s=i.trim=[];i.m.traverse(r=>{if(!r.isMesh)return;let a=r.material.name.replace(/\.\d+$/,""),o=(r.parent?.name||"")+" "+r.name,l;if(/Sella|Sattel|Kunstleder/.test(a)?l="seat":a.includes("Felge")||a==="Leichtmetall"?l="rim":/Elfenbein|Midnight|Racing Orange/.test(a)?l="main":/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(a)?l="acc":a.includes("Yamaha \u2022 Racing Blue")?l=/13/.test(o)?"acc":"main":/11|13|15|16/.test(o)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(a)&&(l="main"),!l)return;let c=r.material=r.material.clone();s.push({m:c,area:l,color:c.color.clone(),rough:c.roughness,metal:c.metalness,coat:c.clearcoat})})}for(let{m:s,area:r,color:a,rough:o,metal:l,coat:c}of i.trim){e[r]===t[r]?s.color.copy(a):s.color.set(e[r]);let h=e.fin==="matt",u=e.fin==="metallic";s.roughness=h?.88:u?.28:o,s.metalness=h?0:u?.72:l,c!==void 0&&(s.clearcoat=n&&!h?u?1:c:0)}}var Vo={key:"dbr",name:"DBR Titan + FMF",price:1350},xg={puchti:{key:"puchti",name:"Titan Sport",price:350},radical:{key:"radical",name:"Radical Upper Chrome",price:450},voca:{key:"voca",name:"VOCA Lower Titan",price:650},rr125fmf:{key:"rr125fmf",name:"Titan + FMF",price:850},yzfmf:{key:"yzfmf",name:"Titan + FMF",price:1150},ruby:Vo,midnight:Vo,factory:Vo,classic:Vo};function Us(i,t){let e=xg[t];return e&&!i.exhausts?.[e.key]?e:null}function Pd(i,t){let e=Us(i,t);return!e||!Number.isFinite(i.coins)||i.coins<e.price?!1:(i.exhausts||={},i.coins-=e.price,i.exhausts[e.key]=!0,!0)}function Id(i,t){i.distanceCredit=(i.distanceCredit||0)+t;let e=Math.floor(i.distanceCredit/250);return i.distanceCredit-=e*250,10*e}function wi(i,t,e,n,s){return{kg:i,area:t,gears:e,eta:n,points:s}}var _g={puch:wi(56,.59,[25,45],.88,[[1e3,1.5],[2400,2.95],[3500,3.55],[4600,3.21],[5200,2.55]]),puchti:wi(55,.59,[31,56],.88,[[1100,1.4],[2700,2.8],[4450,3.9],[5700,3.65],[6500,2.8]]),rr50:wi(93,.545,[17,24,31,37,42,45],.9,[[1250,.75],[3e3,1.42],[4600,1.96],[6e3,1.78],[6700,1.56]]),radical:wi(92,.59,[27,39,50,62,72,83],.91,[[1450,1.1],[4300,2.7],[6700,3.65],[8200,5.25],[9500,5.05],[10900,3.8]]),voca:wi(92,.59,[29,42,54,67,78,90],.91,[[1450,1],[4400,2.4],[7200,3.35],[9e3,5.55],[10500,5.15],[11800,3.6]]),rr125:wi(112,.55,[37,54,71,87,101,115],.91,[[1500,5.4],[4e3,8.5],[6200,10.6],[8e3,12],[9600,11],[11e3,8.6]]),rr555:wi(105,.59,[51,71,90,110,128,148],1,[[1550,3.9],[4200,6.6],[6600,9.1],[8050,15.7],[9900,20.6],[11e3,20.33],[12100,13.8]]),yz429:wi(111,.61,[65,88,111,135,162],1,[[1800,21],[3400,33],[5100,40.5],[7200,45.83],[8650,44.5],[9600,41.02],[10800,32]]),exc:wi(118,.59,[59,84,107,131,155,183],1,[[1550,28.7],[3200,45.2],[5e3,51.5],[7e3,54.3],[8200,49.2],[9450,37.5]]),krampus:wi(111,.6,[54,78,98,118,138,159],1,[[1300,11],[3100,18],[4900,22],[6500,35],[7400,39.3],[8250,35.5],[9300,22]])},yg={gelse:["puch",1.045],gams:["rr125",.97],hornisse:["rr555",.96],lawine:["yz429",.98],foehn:["exc",1],ruby:["exc",1.055],midnight:["exc",1.055],factory:["exc",1.055],classic:["exc",1.055],yzfmf:["yz429",1.035],rr125fmf:["rr125",1.035]},Ld=Math.PI/30,Nd=.015*9.81;function vg(i,t){let e=i.curve;for(let n=1;n<e.length;n++){let[s,r]=e[n],[a,o]=e[n-1];if(t<=s)return o+(r-o)*Math.max(0,(t-a)/(s-a))}return e.at(-1)[1]}function yh(i,t,e){return vg(i,e)*i.pull[t]}function Mg(i){let t=i.g.length-1,e=i.g[t],n=s=>Nd+i.c*s*s+(i.knob?.25:0);for(let s=1e3;s>0;s--){let r=e*s/1e3;if(yh(i,t,i.limit*s/1e3)>=n(r))return Math.round(r*3.6)}return 0}function Wo(i,t,e,n=!1){let[s,r]=yg[i]||[i,1],a=_g[s],o=a.kg+80,l=t.ritz==="K"?.91:t.ritz==="L"?1.08:1,c=s==="puch"||s==="puchti",h=c?{S:1,A:1.26,B:1.47,C:1.7}[t.kit]||1:t.kit==="A"?1.035:1,u=a.points.map(([v,L],C)=>[Math.round(v*h),L*r*e/h*(t.hdr==="B"&&C<a.points.length-2?1.035:1)]),f=c?{A:4,B:6}[t.gang]:0,d=a.gears.at(-1)*(f===6?1.45:1.25),g=f===6?.36:.42,x=f?Array.from({length:f},(v,L)=>d*g**((f-1-L)/(f-1))):a.gears,p=u.at(-1)[0],m=x.map(v=>v*l*h/3.6),y=.5*1.225*a.area/o,S=m.map(v=>Ld*p*a.eta/(o*v)),[b,A]=u.reduce((v,L)=>L[1]>v[1]?L:v),T=Math.max(...u.map(([v,L])=>v*L*Ld)),_={curve:u,limit:p,mass:o,c:y,g:m,pull:S,torque:A,rpmPeak:b,rolling:Nd,knob:n,idle:u[0][0]/p,p:T*a.eta/o,ps:Math.round(T/73.549875)/10,a:Math.min(11.5,S[0]*A),red:p.toLocaleString("de-AT")};return _.vmax=Mg(_),_}function Xo(i,t,e,n=!1){if(!(e&&!i.crash&&(n||i.rpm>=.984)&&i.thr>.56&&i.shift<=0)){i.cutTimer=0,i.cut=!1;return}i.cutTimer<=0&&(i.cutTimer=.112,i.cutCount++),i.cut=i.cutTimer>.064,i.cutTimer-=t}var wp=0,au=1,Ep=2;var nr=1,Tp=2,jr=3,Jn=0,gn=1,Ne=2,ir=0,Qr=1,so=2,ou=3,lu=4,Wl=5;var sr=100,Ap=101,Rp=102,Cp=103,Pp=104,Ip=200,Xl=201,Lp=202,Np=203,cu=204,ro=205,Dp=206,Fp=207,Up=208,Op=209,zp=210,Bp=211,kp=212,Hp=213,Gp=214,yl=0,vl=1,Ml=2,zr=3,bl=4,Sl=5,wl=6,El=7,hu=0,Vp=1,Wp=2,Ii=0,uu=1,fu=2,du=3,ao=4,pu=5,mu=6,gu=7,Yh="attached",Xp="detached",xu=300,rr=301,ta=302,ql=303,Yl=304,di=1e3,Pn=1001,Br=1002,$e=1003,Kl=1004;var ar=1005;var Je=1006,ea=1007;var Dn=1008;var Fn=1009,_u=1010,yu=1011,na=1012,Zl=1013,pi=1014,Vn=1015,mi=1016,$l=1017,Jl=1018,or=1020,vu=35902,Mu=35899,bu=1021,Su=1022,jn=1023,Xi=1026,es=1027,jl=1028,Ql=1029,bs=1030,tc=1031;var ec=1033,oo=33776,lo=33777,co=33778,ho=33779,nc=35840,ic=35841,sc=35842,rc=35843,ac=36196,oc=37492,lc=37496,cc=37488,hc=37489,uo=37490,uc=37491,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,yc=37815,vc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,fo=36285,Ic=36286;var Gs=2300,Vs=2301,xl=2302,Kh=2303,Zh=2400,$h=2401,Jh=2402,qp=2500;var wu=0,po=1,ia=2,Yp=3200;var Lc=0,Kp=1,ns="",qe="srgb",An="srgb-linear",Oa="linear",Re="srgb";var _l=7680;var Zp=519,$p=512,Jp=513,jp=514,Eu=515,Qp=516,tm=517,Tu=518,Au=519,Ru=35044;var Cu="300 es",$n=2e3,kr=2001;function bg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=Hr("canvas");return i.style.display="block",i}var Dd={},Gr=null;function za(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function nm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=nm(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=nm(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hs(...i){let t=i.join(" ");t in Dd||(Dd[t]=!0,qt(...i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sm={[yl]:yl,[Ml]:wl,[bl]:bl,[zr]:Sl,[vl]:vl,[wl]:Ml,[El]:El,[Sl]:zr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Fa=Math.PI/180,Ws=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Pu(i,t){return(i%t+t)%t}function wg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Eg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ua(i,t,e){return(1-e)*i+e*t}function Tg(i,t,e,n){return Ua(i,t,1-Math.exp(-e*n))}function Ag(i,t=1){return t-Math.abs(Pu(i,t*2)-t)}function Rg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ig(i,t){return i+Math.random()*(t-i)}function Lg(i){return i*(.5-Math.random())}function Ng(i){i!==void 0&&(Fd=i);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(i){return i*Fa}function Fg(i){return i*Ws}function Ug(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Og(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zg(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,t){if(t.constructor===Float32Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array)return i;let e=Nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dc={DEG2RAD:Fa,RAD2DEG:Ws,generateUUID:Li,clamp:he,euclideanModulo:Pu,mapLinear:wg,inverseLerp:Eg,lerp:Ua,damp:Tg,pingpong:Ag,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Ng,degToRad:Dg,radToDeg:Fg,isPowerOfTwo:Ug,ceilPowerOfTwo:Og,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:zg,normalize:Nu,denormalize:Lu},Jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new O,Ud=new He,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],S=s[4],b=s[7],A=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+l*A,r[3]=a*p+o*S+l*T,r[6]=a*m+o*b+l*_,r[1]=c*x+h*y+u*A,r[4]=c*p+h*S+u*T,r[7]=c*m+h*b+u*_,r[2]=f*x+d*y+g*A,r[5]=f*p+d*S+g*T,r[8]=f*m+d*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mh=new ne,Od=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let i={enabled:!0,workingColorSpace:An,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[An]:{primaries:t,whitePoint:n,transfer:Oa,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var pe=Bg();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Hr("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bh(s[a].image)):r.push(bh(s[a]))}else r=bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Hg=0,Sh=new O,an=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Je,a=Dn,o=jn,l=Fn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Li(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xu;an.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(d+1)/2,A=(m+1)/2,T=(h+f)/4,_=(u+x)/4,v=(g+p)/4;return S>b&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=_/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ba=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Vt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),a=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Vg)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ls.crossVectors(n,zn),ls.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ls.crossVectors(n,zn)),ls.normalize(),qo.crossVectors(zn,ls),s[0]=ls.x,s[4]=qo.x,s[8]=zn.x,s[1]=ls.y,s[5]=qo.y,s[9]=zn.y,s[2]=ls.z,s[6]=qo.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],S=n[7],b=n[11],A=n[15],T=s[0],_=s[4],v=s[8],L=s[12],C=s[1],I=s[5],F=s[9],Z=s[13],D=s[2],J=s[6],Q=s[10],tt=s[14],dt=s[3],$=s[7],X=s[11],ht=s[15];return r[0]=a*T+o*C+l*D+c*dt,r[4]=a*_+o*I+l*J+c*$,r[8]=a*v+o*F+l*Q+c*X,r[12]=a*L+o*Z+l*tt+c*ht,r[1]=h*T+u*C+f*D+d*dt,r[5]=h*_+u*I+f*J+d*$,r[9]=h*v+u*F+f*Q+d*X,r[13]=h*L+u*Z+f*tt+d*ht,r[2]=g*T+x*C+p*D+m*dt,r[6]=g*_+x*I+p*J+m*$,r[10]=g*v+x*F+p*Q+m*X,r[14]=g*L+x*Z+p*tt+m*ht,r[3]=y*T+S*C+b*D+A*dt,r[7]=y*_+S*I+b*J+A*$,r[11]=y*v+S*F+b*Q+A*X,r[15]=y*L+S*Z+b*tt+A*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],y=l*d-c*f,S=o*d-c*u,b=o*f-l*u,A=a*d-c*h,T=a*f-l*h,_=a*u-o*h;return e*(x*y-p*S+m*b)-n*(g*y-p*A+m*T)+s*(g*S-x*A+m*_)-r*(g*b-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=e*o-n*a,S=e*l-s*a,b=e*c-r*a,A=n*l-s*o,T=n*c-r*o,_=s*c-r*l,v=h*x-u*g,L=h*p-f*g,C=h*m-d*g,I=u*p-f*x,F=u*m-d*x,Z=f*m-d*p,D=y*Z-S*F+b*I+A*C-T*L+_*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/D;return t[0]=(o*Z-l*F+c*I)*J,t[1]=(s*F-n*Z-r*I)*J,t[2]=(x*_-p*T+m*A)*J,t[3]=(f*T-u*_-d*A)*J,t[4]=(l*C-a*Z-c*L)*J,t[5]=(e*Z-s*C+r*L)*J,t[6]=(p*b-g*_-m*S)*J,t[7]=(h*_-f*b+d*S)*J,t[8]=(a*F-o*C+c*v)*J,t[9]=(n*C-e*F-r*v)*J,t[10]=(g*T-x*b+m*y)*J,t[11]=(u*b-h*T-d*y)*J,t[12]=(o*L-a*I-l*v)*J,t[13]=(e*I-n*L+s*v)*J,t[14]=(x*S-g*A-p*y)*J,t[15]=(h*A-u*S+f*y)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,y=l*c,S=l*h,b=l*u,A=n.x,T=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+b)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-b)*T,s[5]=(1-(f+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+S)*_,s[9]=(p-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,u=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===$n)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===kr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===$n)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===kr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new O,ci=new Vt,Gg=new O(0,0,0),Vg=new O(1,1,1),ls=new O,qo=new O,zn=new O,Bd=new Vt,kd=new He,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wg=0,Hd=new O,Er=new He,zi=new Vt,Yo=new O,Ta=new O,Xg=new O,qg=new He,Gd=new O(1,0,0),Vd=new O(0,1,0),Wd=new O(0,0,1),Xd={type:"added"},Yg={type:"removed"},Tr={type:"childadded",child:null},wh={type:"childremoved",child:null},Ae=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new fn,n=new He,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ne}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Ta,Yo,this.up):zi.lookAt(Yo,Ta,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(zi),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yg),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,qg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ae.DEFAULT_UP=new O(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Pu(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eh(a,r,t+1/3),this.g=Eh(a,r,t),this.b=Eh(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return pe.workingToColorSpace(Mn.copy(this),t),Math.round(he(Mn.r*255,0,255))*65536+Math.round(he(Mn.g*255,0,255))*256+Math.round(he(Mn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=qe){pe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Ko);let n=Ua(cs.h,Ko.h,e),s=Ua(cs.s,Ko.s,e),r=Ua(cs.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Lt;Lt.NAMES=rm;var ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new O,Bi=new O,Th=new O,ki=new O,Ar=new O,Rr=new O,qd=new O,Ah=new O,Rh=new O,Ch=new O,Ph=new Ie,Ih=new Ie,Lh=new Ie,ps=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Bi.subVectors(n,e),Th.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Bi),l=hi.dot(Th),c=Bi.dot(Bi),h=Bi.dot(Th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ph,r.x),a.addScaledVector(Ih,r.y),a.addScaledVector(Lh,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Bi.subVectors(t,e),hi.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),hi.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),Ah.subVectors(t,n);let l=Ar.dot(Ah),c=Rr.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let h=Ar.dot(Rh),u=Rr.dot(Rh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ar,a);Ch.subVectors(t,r);let d=Ar.dot(Ch),g=Rr.dot(Ch);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Rr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return qd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(qd,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),$o.subVectors(this.max,Aa),Cr.subVectors(t.a,Aa),Pr.subVectors(t.b,Aa),Ir.subVectors(t.c,Aa),hs.subVectors(Pr,Cr),us.subVectors(Ir,Pr),Os.subVectors(Cr,Ir);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Os.z,Os.y,hs.z,0,-hs.x,us.z,0,-us.x,Os.z,0,-Os.x,-hs.y,hs.x,0,-us.y,us.x,0,-Os.y,Os.x,0];return!Nh(e,Cr,Pr,Ir,$o)||(e=[1,0,0,0,1,0,0,0,1],!Nh(e,Cr,Pr,Ir,$o))?!1:(Jo.crossVectors(hs,us),e=[Jo.x,Jo.y,Jo.z],Nh(e,Cr,Pr,Ir,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new O,new O,new O,new O,new O,new O,new O,new O],ui=new O,Zo=new Hn,Cr=new O,Pr=new O,Ir=new O,hs=new O,us=new O,Os=new O,Aa=new O,$o=new O,Jo=new O,zs=new O;function Nh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zs.fromArray(i,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new O,jo=new Jt,Zg=0,ee=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var Ha=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},$g=new Hn,Ra=new O,Dh=new O,bn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$g.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Dh)),this.expandByPoint(Ra.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jg=0,Zn=new Vt,Fh=new Ae,Lr=new O,Bn=new Hn,Ca=new Hn,un=new O,ue=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bg(t)?Ga:Ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Bn.min,Ca.min),Bn.expandByPoint(un),un.addVectors(Bn.max,Ca.max),Bn.expandByPoint(un)):(Bn.expandByPoint(Ca.min),Bn.expandByPoint(Ca.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),un.add(Lr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new O,l[L]=new O;let h=new O,u=new O,f=new O,d=new Jt,g=new Jt,x=new Jt,p=new O,m=new O;function y(L,C,I){c[L]=c[C]=c[I]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),o[L].add(p),o[C].add(p),o[I].add(p),l[L].add(m),l[C].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,C=S.length;L<C;++L){let I=S[L],F=I.start,Z=I.count;for(let D=F,J=F+Z;D<J;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new O,A=new O,T=new O,_=new O;function v(L){T.fromBufferAttribute(s,L),_.copy(T);let C=o[L];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(_,C);let F=A.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,F)}for(let L=0,C=n.count;L<C;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ee(f,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new O,Yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.data.array)}},Uh=new O,jg=new O,Qg=new ne,fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qg.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tx=0,In=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Qr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=ro,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new O,Oh=new O,Qo=new O,tl=new O,ms=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=tl.dot(this.direction),l=-tl.dot(Qo),c=tl.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(Qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(h),_,v,L,C,I,F,Z,D,J,Q,tt,dt;if(b>=A&&b>=T?(L=l,F=u,J=g,dt=m,l>=0?(_=c,v=h,C=f,I=d,Z=x,D=p,Q=y,tt=S):(_=h,v=c,C=d,I=f,Z=p,D=x,Q=S,tt=y)):A>=T?(L=c,F=f,J=x,dt=y,c>=0?(_=h,v=l,C=d,I=u,Z=p,D=g,Q=S,tt=m):(_=l,v=h,C=u,I=d,Z=g,D=p,Q=m,tt=S)):(L=h,F=d,J=p,dt=S,h>=0?(_=l,v=c,C=u,I=f,Z=g,D=x,Q=m,tt=y):(_=c,v=l,C=f,I=u,Z=x,D=g,Q=y,tt=m)),L===0)return null;let $=_/L,X=v/L,ht=1/L,bt=C-$*F,Nt=I-X*F,lt=Z-$*J,St=D-X*J,Rt=Q-$*dt,Dt=tt-X*dt,_t=Rt*St-Dt*lt,At=bt*Dt-Nt*Rt,Wt=lt*Nt-St*bt;if(s){if(_t<0||At<0||Wt<0)return null}else if((_t<0||At<0||Wt<0)&&(_t>0||At>0||Wt>0))return null;let Ft=_t+At+Wt;if(Ft===0)return null;let oe=ht*(_t*F+At*J+Wt*dt);return(Ft>0?oe<0:oe>0)?null:this.at(oe/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kd=new Vt,Bs=new ms,el=new bn,Zd=new O,nl=new O,il=new O,sl=new O,zh=new O,rl=new O,$d=new O,al=new O,jt=class extends Ae{constructor(t=new ue,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(zh.fromBufferAttribute(u,t),a?rl.addScaledVector(zh,h):rl.addScaledVector(zh.sub(e),h))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(el.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(el,Zd)===null||Bs.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,A=S;b<A;b+=3){let T=o.getX(b),_=o.getX(b+1),v=o.getX(b+2);s=ol(this,m,t,n,c,h,u,T,_,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=o.getX(p),S=o.getX(p+1),b=o.getX(p+2);s=ol(this,a,t,n,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],y=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,A=S;b<A;b+=3){let T=b,_=b+1,v=b+2;s=ol(this,m,t,n,c,h,u,T,_,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,S=p+1,b=p+2;s=ol(this,a,t,n,c,h,u,y,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ex(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Jn,o),l===null)return null;al.copy(o),al.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:i}}function ol(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let h=ex(i,t,e,n,nl,il,sl,$d);if(h){let u=new O;ps.getBarycoord($d,nl,il,sl,u),s&&(h.uv=ps.getInterpolatedAttribute(s,o,l,c,u,new Jt)),r&&(h.uv1=ps.getInterpolatedAttribute(r,o,l,c,u,new Jt)),a&&(h.normal=ps.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};ps.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}var Pa=new Ie,Jd=new Ie,jd=new Ie,nx=new Ie,Qd=new Vt,ll=new O,Bh=new bn,tp=new Vt,kh=new ms,qi=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&(tp.copy(s).invert(),kh.copy(t.ray).applyMatrix4(tp),!(this.boundingBox!==null&&kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,kh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,t),jd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Pa.copy(e),e.set(0,0,0,0)):(Pa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jd.getComponent(r);if(a!==0){let o=Jd.getComponent(r);Qd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(nx.copy(Pa).applyMatrix4(Qd),a)}}return e.isVector4&&(e.w=Pa.w),e.applyMatrix4(this.bindMatrixInverse)}},Ri=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},gs=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ep=new Vt,ix=new Vt,Yi=class i{constructor(t=[],e=[]){this.uuid=Li(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:ix;ep.multiplyMatrices(o,e[r]),ep.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new gs(e,t,t,jn,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new Ri),this.bones.push(a),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Gn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Vt,np=new Vt,cl=[],ip=new Hn,sx=new Vt,Ia=new jt,La=new bn,Ln=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),ip.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(ip)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),La.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),np.multiplyMatrices(n,Nr),Ia.matrixWorld=np,Ia.raycast(t,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,e.push(l)}cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,jl,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new bn,rx=new Jt(.5,.5),hl=new O,xs=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],y=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,m-g,A-y).normalize(),s[1].setComponents(c+a,d+h,m+g,A+y).normalize(),s[2].setComponents(c+o,d+u,m+x,A+S).normalize(),s[3].setComponents(c-o,d-u,m-x,A-S).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,m-p,A-b).normalize();else if(s[4].setComponents(c-l,d-f,m-p,A-b).normalize(),e===$n)s[5].setComponents(c+l,d+f,m+p,A+b).normalize();else if(e===kr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=rx.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hl.x=s.normal.x>0?t.max.x:t.min.x,hl.y=s.normal.y>0?t.max.y:t.min.y,hl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new Vt,Cl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _s=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new O,Il=new O,rp=new Vt,Na=new ms,ul=new bn,Hh=new O,ap=new O,qs=class extends Ae{constructor(t=new ue,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new Kt(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;rp.copy(s).invert(),Na.copy(t.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),y=h.getX(x+1),S=fl(this,t,Na,l,m,y,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=fl(this,t,Na,l,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=fl(this,t,Na,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=fl(this,t,Na,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Pl.fromBufferAttribute(o,s),Il.fromBufferAttribute(o,r),e.distanceSqToSegment(Pl,Il,Hh,ap)>n)return;Hh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Hh);if(!(c<t.near||c>t.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var op=new O,lp=new O,Ys=class extends qs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)op.fromBufferAttribute(e,s),lp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+op.distanceTo(lp);t.setAttribute("lineDistance",new Kt(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends qs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Kr=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cp=new Vt,jh=new ms,dl=new bn,pl=new O,Ks=class extends Ae{constructor(t=new ue,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;cp.copy(s).invert(),jh.copy(t.ray).applyMatrix4(cp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);pl.fromBufferAttribute(u,p),hp(pl,p,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)pl.fromBufferAttribute(u,g),hp(pl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hp(i,t,e,n,s,r,a){let o=jh.distanceSqToPoint(i);if(o<e){let l=new O;jh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends an{constructor(t=[],e=rr,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zs=class extends an{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends an{constructor(t,e,n=pi,s,r,a,o=$e,l=$e,c,h=Xi,u=1){if(h!==Xi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends Ki{constructor(t,e=pi,n=rr,s,r,a=$e,o=$e,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},je=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(x,p,m,y,S,b,A,T,_,v,L){let C=b/_,I=A/v,F=b/2,Z=A/2,D=T/2,J=_+1,Q=v+1,tt=0,dt=0,$=new O;for(let X=0;X<Q;X++){let ht=X*I-Z;for(let bt=0;bt<J;bt++){let Nt=bt*C-F;$[x]=Nt*y,$[p]=ht*S,$[m]=D,c.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(bt/_),u.push(1-X/v),tt+=1}}for(let X=0;X<v;X++)for(let ht=0;ht<_;ht++){let bt=f+ht+J*X,Nt=f+ht+J*(X+1),lt=f+(ht+1)+J*(X+1),St=f+(ht+1)+J*X;l.push(bt,Nt,St),l.push(Nt,lt,St),dt+=6}o.addGroup(d,dt,L),d+=dt,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ya=class i extends ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,x=s+1,p=new O,m=new O;for(let y=0;y<=g;y++){let S=0,b=0,A=0,T=0;if(y<=n){let L=y/n,C=L*Math.PI/2;b=-h-t*Math.cos(C),A=t*Math.sin(C),T=-t*Math.cos(C),S=L*u}else if(y<=n+r){let L=(y-n)/r;b=-h+L*e,A=t,T=0,S=u+L*f}else{let L=(y-n-r)/n,C=L*Math.PI/2;b=h+t*Math.sin(C),A=t*Math.cos(C),T=t*Math.sin(C),S=u+f+L*u}let _=Math.max(0,Math.min(1,S/d)),v=0;y===0?v=.5/s:y===g&&(v=-.5/s);for(let L=0;L<=s;L++){let C=L/s,I=C*Math.PI*2,F=Math.sin(I),Z=Math.cos(I);m.x=-A*Z,m.y=b,m.z=A*F,o.push(m.x,m.y,m.z),p.set(-A*Z,T,A*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+v,_)}if(y>0){let L=(y-1)*x;for(let C=0;C<s;C++){let I=L+C,F=L+C+1,Z=y*x+C,D=y*x+C+1;a.push(I,F,Z),a.push(F,D,Z)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ys=class i extends ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function y(){let b=new O,A=new O,T=0,_=(e-t)/n;for(let v=0;v<=r;v++){let L=[],C=v/r,I=C*(e-t)+t;for(let F=0;F<=s;F++){let Z=F/s,D=Z*l+o,J=Math.sin(D),Q=Math.cos(D);A.x=I*J,A.y=-C*n+p,A.z=I*Q,u.push(A.x,A.y,A.z),b.set(J,_,Q).normalize(),f.push(b.x,b.y,b.z),d.push(Z,1-C),L.push(g++)}x.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let C=x[L][v],I=x[L+1][v],F=x[L+1][v+1],Z=x[L][v+1];(t>0||L!==0)&&(h.push(C,I,Z),T+=3),(e>0||L!==r-1)&&(h.push(I,F,Z),T+=3)}c.addGroup(m,T,0),m+=T}function S(b){let A=g,T=new Jt,_=new O,v=0,L=b===!0?t:e,C=b===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),g++;let I=g;for(let F=0;F<=s;F++){let D=F/s*l+o,J=Math.cos(D),Q=Math.sin(D);_.x=L*Q,_.y=p*C,_.z=L*J,u.push(_.x,_.y,_.z),f.push(0,C,0),T.x=J*.5+.5,T.y=Q*.5*C+.5,d.push(T.x,T.y),g++}for(let F=0;F<s;F++){let Z=A+F,D=I+F;b===!0?h.push(D,D+1,Z):h.push(D+1,D,Z),v+=3}c.addGroup(m,v,b===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ll=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Jt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new Vt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(he(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(he(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Du(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var up=new O,fp=new O,Gh=new Du,Vh=new Du,Wh=new Du,Ka=class extends Ll{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fp.subVectors(s[0],s[1]).add(s[0]),c=fp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Gh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),Vh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Wh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Gh.calc(l),Vh.calc(l),Wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var $s=class i extends ue{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new O,f=new Jt,d=new O,g=new O,x=new O,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=e;y++){let S=n+y*h*s,b=Math.sin(S),A=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),f.x=y/e,f.y=T/(t.length-1),o.push(f.x,f.y);let _=l[3*T+0]*b,v=l[3*T+1],L=l[3*T+0]*A;c.push(_,v,L)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let b=S+y*t.length,A=b,T=b+t.length,_=b+t.length+1,v=b+1;r.push(A,T,v),r.push(_,v,T)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var sn=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let S=0;S<c;S++){let b=S*u-r;g.push(b,-y,0),x.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let S=y+c*m,b=y+c*(m+1),A=y+1+c*(m+1),T=y+1+c*m;d.push(S,b,T),d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Js=class i extends ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new O,g=new Jt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,S=y,b=y+n+1,A=y+n+2,T=y+1;o.push(S,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vs=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],S=m/n,b=a+S*o,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A),_=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let L=v/e,C=s+L*r;u.x=-T*Math.cos(C),u.y=A,u.z=T*Math.sin(C),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(L+_,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=h[m][y+1],b=h[m][y],A=h[m+1][y],T=h[m+1][y+1];(m!==0||a>0)&&d.push(S,b,T),(m!==n-1||l<Math.PI)&&d.push(b,A,T)}this.setIndex(d),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zi=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,g=new O;for(let x=0;x<=n;x++){let p=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,S=(s+1)*(x-1)+p,b=(s+1)*x+p;l.push(m,y,b),l.push(y,S,b)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dp(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ax(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var am={clone:lr,merge:wn},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=ax(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nl=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ae=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mn=class extends ae{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Dl=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function cx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function pp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function hx(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $h:r=t,o=2*e-n;break;case Jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:a=t,l=2*n-e;break;case Jh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*p+(1.5+d)*x+.5*g,b=d*p-d*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+S*a[l+A]+b*a[u+A];return r}},Ol=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},zl=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bl=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=d*f+g*2,y=u[m],S=u[m+1],b=t*f+g*2,A=h[b],T=h[b+1],_=fx(n,e,y,A,s);r[g]=om(_,x,S,T,p)}return r}};function om(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ux(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=om(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ux(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case Vs:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case Kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(gp(this.settings.inTangents,t),gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Vs;var $i=class extends Nn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Gs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="color";var Ji=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ji.prototype.ValueTypeName="number";var kl=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)He.slerpFlat(r,0,a,c-o,a,c,l);return r}},ji=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gs;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ms.prototype.ValueTypeName="vector";var $a=class{constructor(t="",e=-1,n=[],s=qp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(px(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=cx(l);l=pp(l,1,h),c=pp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ji(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function dx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ji;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return Za;case"quaternion":return ji;case"bool":case"boolean":return $i;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function px(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=dx(i.type);if(i.times===void 0){let n=[],s=[];hx(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Da(i.settings)&&(e.settings={inTangents:ds(i.settings.inTangents,Float32Array),outTangents:ds(i.settings.outTangents,Float32Array)}),e}var Ti={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lm=new Hl,Pi=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},Qh=class extends Error{constructor(t,e){super(t),this.response=e}},Zr=class extends Pi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ti.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Vi[t]!==void 0){Vi[t].push({onLoad:e,onProgress:n,onError:s});return}Vi[t]=[],Vi[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:b})=>{if(S)m.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,_=h.length;T<_;T++){let v=h[T];v.onProgress&&v.onProgress(A)}m.enqueue(b),y()}},S=>{m.error(S)})}}});return new Response(p)}else throw new Qh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ti.add(`file:${t}`,c);let h=Vi[t];delete Vi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Vi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Vi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=new WeakMap,Gl=class extends Pi{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ti.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Dr.get(a);u===void 0&&(u=[],Dr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Hr("img");function l(){h(),e&&e(this);let u=Dr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Dr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ti.remove(`image:${t}`);let f=Dr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Dr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ti.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var js=class extends Pi{constructor(t){super(t)}load(t,e,n,s){let r=new an,a=new Gl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qs=class extends Ae{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ja=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new Vt,_p=new O,yp=new O,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_p.setFromMatrixPosition(t.matrixWorld),e.position.copy(_p),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ml=new O,gl=new He,Ei=new O,ja=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ml,gl,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new O,vp=new Jt,Mp=new Jt,rn=class extends ja{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,vp,Mp),e.subVectors(Mp,vp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tu=class extends $r{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ws*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Qa=class extends Qs{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new tu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},eu=class extends $r{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends Qs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},tr=class extends ja{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends $r{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ts=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},eo=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qh=new WeakMap,no=class extends Pi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ti.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{qh.has(a)===!0?(s&&s(qh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),qh.set(l,c),Ti.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Ti.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=-90,Ur=1,Jr=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Fr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new rn(Fr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new rn(Fr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new rn(Fr,Ur,t,e);o.layers=this.layers,this.add(o);let l=new rn(Fr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new rn(Fr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",mx=new RegExp("["+Uu+"]","g"),Ou="[^"+Uu+"]",gx="[^"+Uu.replace("\\.","")+"]",xx=/((?:WC+[\/:])*)/.source.replace("WC",Ou),_x=/(WCOD+)?/.source.replace("WCOD",gx),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ou),vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ou),Mx=new RegExp("^"+xx+_x+yx+vx+"$"),bx=["material","materials","bones","map"],iu=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=Mx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=iu;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ub=new Float32Array(1);var bp=new Vt,io=class{constructor(t,e,n=0,s=1/0){this.ray=new ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,n=[]){return su(t,this,n,e),n.sort(Sp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)su(t[s],this,n,e);return n.sort(Sp),n}};function Sp(i,t){return i.distance-t.distance}function su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)su(r[a],t,e,!0)}}var ru=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function zu(i,t,e,n){let s=Sx(n);switch(e){case bu:return i*t;case jl:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case bs:return i*t*2/s.components*s.byteLength;case tc:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case ec:return i*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case oc:case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:case uo:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(i){switch(i){case Fn:case _u:return{byteLength:1,components:1};case na:case yu:case mi:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case pi:case Zl:case Vn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ex(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dx=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,kx=`#ifdef USE_BUMPMAP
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,$x=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,S_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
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
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`float getShadowMask() {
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
}`,uy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,py=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ty=`uniform sampler2D t2D;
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform float backgroundBlurriness;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,zy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,Yy=`#define PHONG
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
}`,Ky=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,jy=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Px,alphatest_pars_fragment:Ix,aomap_fragment:Lx,aomap_pars_fragment:Nx,batching_pars_vertex:Dx,batching_vertex:Fx,begin_vertex:Ux,beginnormal_vertex:Ox,bsdfs:zx,iridescence_fragment:Bx,bumpmap_pars_fragment:kx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:Kx,common:Zx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Jx,displacementmap_vertex:jx,emissivemap_fragment:Qx,emissivemap_pars_fragment:t_,colorspace_fragment:e_,colorspace_pars_fragment:n_,envmap_fragment:i_,envmap_common_pars_fragment:s_,envmap_pars_fragment:r_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:o_,fog_vertex:l_,fog_pars_vertex:c_,fog_fragment:h_,fog_pars_fragment:u_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:d_,lights_lambert_fragment:p_,lights_lambert_pars_fragment:m_,lights_pars_begin:g_,lights_toon_fragment:__,lights_toon_pars_fragment:y_,lights_phong_fragment:v_,lights_phong_pars_fragment:M_,lights_physical_fragment:b_,lights_physical_pars_fragment:S_,lights_fragment_begin:w_,lights_fragment_maps:E_,lights_fragment_end:T_,lightprobes_pars_fragment:A_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:I_,map_fragment:L_,map_pars_fragment:N_,map_particle_fragment:D_,map_particle_pars_fragment:F_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:O_,morphinstance_vertex:z_,morphcolor_vertex:B_,morphnormal_vertex:k_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:V_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:J_,iridescence_pars_fragment:j_,opaque_fragment:Q_,packing:ty,premultiplied_alpha_fragment:ey,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:sy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:ay,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:hy,skinbase_vertex:uy,skinning_pars_vertex:fy,skinning_vertex:dy,skinnormal_vertex:py,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:_y,transmission_fragment:yy,transmission_pars_fragment:vy,uv_pars_fragment:My,uv_pars_vertex:by,uv_vertex:Sy,worldpos_vertex:wy,background_vert:Ey,background_frag:Ty,backgroundCube_vert:Ay,backgroundCube_frag:Ry,cube_vert:Cy,cube_frag:Py,depth_vert:Iy,depth_frag:Ly,distance_vert:Ny,distance_frag:Dy,equirect_vert:Fy,equirect_frag:Uy,linedashed_vert:Oy,linedashed_frag:zy,meshbasic_vert:By,meshbasic_frag:ky,meshlambert_vert:Hy,meshlambert_frag:Gy,meshmatcap_vert:Vy,meshmatcap_frag:Wy,meshnormal_vert:Xy,meshnormal_frag:qy,meshphong_vert:Yy,meshphong_frag:Ky,meshphysical_vert:Zy,meshphysical_frag:$y,meshtoon_vert:Jy,meshtoon_frag:jy,points_vert:Qy,points_frag:tv,shadow_vert:ev,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},Pt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Di={basic:{uniforms:wn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:wn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:wn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:wn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:wn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:wn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:wn([Pt.points,Pt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:wn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:wn([Pt.common,Pt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:wn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:wn([Pt.sprite,Pt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:wn([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:wn([Pt.lights,Pt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Fc={r:0,b:0,g:0},rv=new Vt,Im=new ne;Im.set(-1,0,0,0,1,0,0,0,1);function av(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let b=y.backgroundBlurriness>0;S=t.get(S,b)}return S}function g(y){let S=!1,b=d(y);b===null?p(a,o):b&&b.isColor&&(p(b,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let b=d(S);b&&b.isCubeTexture?(c===void 0&&(c=new jt(new je(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:lr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Im),c.material.toneMapped=pe.getTransfer(b.colorSpace)!==Re,(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new jt(new sn(2,2),new Sn({name:"BackgroundMaterial",uniforms:lr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,S){y.getRGB(Fc,Fu(i)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:x,dispose:m}}function ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,F,Z,D,J){let Q=!1,tt=u(I,D,Z,F);r!==tt&&(r=tt,c(r.object)),Q=d(I,D,Z,J),Q&&g(I,D,Z,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(I,F,Z,D),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,F,Z,D){let J=D.wireframe===!0,Q=n[F.id];Q===void 0&&(Q={},n[F.id]=Q);let tt=I.isInstancedMesh===!0?I.id:0,dt=Q[tt];dt===void 0&&(dt={},Q[tt]=dt);let $=dt[Z.id];$===void 0&&($={},dt[Z.id]=$);let X=$[J];return X===void 0&&(X=f(l()),$[J]=X),X}function f(I){let F=[],Z=[],D=[];for(let J=0;J<e;J++)F[J]=0,Z[J]=0,D[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,F,Z,D){let J=r.attributes,Q=F.attributes,tt=0,dt=Z.getAttributes();for(let $ in dt)if(dt[$].location>=0){let ht=J[$],bt=Q[$];if(bt===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(bt=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(bt=I.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==D}function g(I,F,Z,D){let J={},Q=F.attributes,tt=0,dt=Z.getAttributes();for(let $ in dt)if(dt[$].location>=0){let ht=Q[$];ht===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),J[$]=bt,tt++}r.attributes=J,r.attributesNum=tt,r.index=D}function x(){let I=r.newAttributes;for(let F=0,Z=I.length;F<Z;F++)I[F]=0}function p(I){m(I,0)}function m(I,F){let Z=r.newAttributes,D=r.enabledAttributes,J=r.attributeDivisors;Z[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),J[I]!==F&&(i.vertexAttribDivisor(I,F),J[I]=F)}function y(){let I=r.newAttributes,F=r.enabledAttributes;for(let Z=0,D=F.length;Z<D;Z++)F[Z]!==I[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function S(I,F,Z,D,J,Q,tt){tt===!0?i.vertexAttribIPointer(I,F,Z,J,Q):i.vertexAttribPointer(I,F,Z,D,J,Q)}function b(I,F,Z,D){x();let J=D.attributes,Q=Z.getAttributes(),tt=F.defaultAttributeValues;for(let dt in Q){let $=Q[dt];if($.location>=0){let X=J[dt];if(X===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let ht=X.normalized,bt=X.itemSize,Nt=t.get(X);if(Nt===void 0)continue;let lt=Nt.buffer,St=Nt.type,Rt=Nt.bytesPerElement,Dt=St===i.INT||St===i.UNSIGNED_INT||X.gpuType===Zl;if(X.isInterleavedBufferAttribute){let _t=X.data,At=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Wt=X.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Ft=0;Ft<$.locationSize;Ft++)m($.location+Ft,_t.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<$.locationSize;Ft++)p($.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ft=0;Ft<$.locationSize;Ft++)S($.location+Ft,bt/$.locationSize,St,ht,At*Rt,(Wt+bt/$.locationSize*Ft)*Rt,Dt)}else{if(X.isInstancedBufferAttribute){for(let _t=0;_t<$.locationSize;_t++)m($.location+_t,X.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _t=0;_t<$.locationSize;_t++)p($.location+_t);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let _t=0;_t<$.locationSize;_t++)S($.location+_t,bt/$.locationSize,St,ht,bt*Rt,bt/$.locationSize*_t*Rt,Dt)}}else if(tt!==void 0){let ht=tt[dt];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv($.location,ht);break;case 3:i.vertexAttrib3fv($.location,ht);break;case 4:i.vertexAttrib4fv($.location,ht);break;default:i.vertexAttrib1fv($.location,ht)}}}}y()}function A(){L();for(let I in n){let F=n[I];for(let Z in F){let D=F[Z];for(let J in D){let Q=D[J];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete D[J]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let Z in F){let D=F[Z];for(let J in D){let Q=D[J];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete D[J]}}delete n[I.id]}function _(I){for(let F in n){let Z=n[F];for(let D in Z){let J=Z[D];if(J[I.id]===void 0)continue;let Q=J[I.id];for(let tt in Q)h(Q[tt].object),delete Q[tt];delete J[I.id]}}}function v(I){for(let F in n){let Z=n[F],D=I.isInstancedMesh===!0?I.id:0,J=Z[D];if(J!==void 0){for(let Q in J){let tt=J[Q];for(let dt in tt)h(tt[dt].object),delete tt[dt];delete J[Q]}delete Z[D],Object.keys(Z).length===0&&delete n[F]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function lv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==Vn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:T}}function hv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,S=y*4,b=m.clippingState||null;l.value=b,b=h(g,f,S,d);for(let A=0;A!==S;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,b=d;S!==x;++S,b+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var xo=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ir});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Je),new Jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cm=256,uv=3,fv=20,Lm=256,Nm=16,dv=3,pv=new O,mv=new Lt,ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new jt(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=pv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(mv));let p=new Jr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cm,Iu(t))}_fromTexture(t,e){t.mapping===rr||t.mapping===ta?this._setSize(t.image.length===0?cm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hm(t,!1,!1),n=Math.log2(t)-uv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rr||t.mapping===ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=fm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=um()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=xv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Lm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function hm(i,t,e){return new xo(i,{minFilter:Dn,generateMipmaps:t,type:mi,colorSpace:An,depthBuffer:e})}function _o(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:gn,blending:ir,depthTest:!1,depthWrite:!1})}function gv(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function xv(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nm}},`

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
	`)}function _v(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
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
	`)}function yv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ql||d===Yl)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new xo(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===ql||d===Yl,x=d===rr||d===ta;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ra(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ra(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===ql?f.mapping=rr:d===Yl&&(f.mapping=ta),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function vv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Mv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?Ga:Ha,b=new S(Math.ceil(y/3)*6,1),A=b.array;if(x!==null){let _=x.array;m=x.version;for(let v=0,L=0;v<y;v+=3){let C=_[v+0],I=_[v+1],F=_[v+2];A[L++]=C,A[L++]=I,A[L++]=I,A[L++]=F,A[L++]=F,A[L++]=C}}else{m=p.version;for(let _=0,v=0;_<y;_+=3){let L=_+0,C=_+1,I=_+2;A[v++]=L,A[v++]=C,A[v++]=C,A[v++]=I,A[v++]=I,A[v++]=L}}b.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,b)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function bv(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*A*4*u),_=new Ba(T,b,A,u);_.type=Vn,_.needsUpdate=!0;let v=S*4;for(let C=0;C<u;C++){let I=p[C],F=m[C],Z=y[C],D=b*A*4*C;for(let J=0;J<I.count;J++){let Q=J*v;d===!0&&(s.fromBufferAttribute(I,J),T[D+Q+0]=s.x,T[D+Q+1]=s.y,T[D+Q+2]=s.z,T[D+Q+3]=0),g===!0&&(s.fromBufferAttribute(F,J),T[D+Q+4]=s.x,T[D+Q+5]=s.y,T[D+Q+6]=s.z,T[D+Q+7]=0),x===!0&&(s.fromBufferAttribute(Z,J),T[D+Q+8]=s.x,T[D+Q+9]=s.y,T[D+Q+10]=s.z,T[D+Q+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new Jt(b,A)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tv={[uu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Av(i,t,e,n,s,r){let a=new kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ue;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new tr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,y=null,S=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let _=0;_<S.length;_++){let v=S[_];v.setSize&&v.setSize(A,T)}},this.setEffects=function(A){S=A,b=S.length>0&&S[0].isRenderPass===!0;let T=a.width,_=a.height;S.length>0&&o===null&&(o=new kn(T,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(T,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(L=>L.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Ki(T,_),r===!0&&(c.format=es,c.type=or)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let L=0;L<S.length;L++){let C=S[L];C.setSize&&C.setSize(T,_),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,T){if(p||A.toneMapping===Ii&&S.length===0)return!1;if(y=T,T!==null){let _=T.width,v=T.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return b===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ii,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=m,p=!0;let _=a,v=o;for(let L=0;L<S.length;L++){let C=S[L];C.enabled!==!1&&(C.render(A,v,_,T),C.needsSwap!==!1&&(_=v,v=v===o?l:o))}if(g!==A.outputColorSpace||x!==A.toneMapping){g=A.outputColorSpace,x=A.toneMapping,u.defines={},pe.getTransfer(g)===Re&&(u.defines.SRGB_TRANSFER="");let L=Tv[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(f,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Dm=new an,Fm=new Ki(1,1),Um=new Xa(1),Om=new Ba,zm=new Rl,Bm=new Wa,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function Lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),ln(e,n)}}function Nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;gm.set(n),i.uniformMatrix3fv(this.addr,!1,gm),ln(e,n)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;mm.set(n),i.uniformMatrix4fv(this.addr,!1,mm),ln(e,n)}}function Fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Bc(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(Fm):r=Dm,e.setTexture2D(t||r,s)}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zm,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Um):r=Bm,e.setTextureCube(t||r,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Om,s)}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Nv;case 35676:return Dv;case 5124:case 35670:return Fv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return zv;case 5125:return Bv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Kv(i,t){i.uniform1fv(this.addr,t)}function Zv(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function $v(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function Jv(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function jv(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qv(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tM(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eM(i,t){i.uniform1iv(this.addr,t)}function nM(i,t){i.uniform2iv(this.addr,t)}function iM(i,t){i.uniform3iv(this.addr,t)}function sM(i,t){i.uniform4iv(this.addr,t)}function rM(i,t){i.uniform1uiv(this.addr,t)}function aM(i,t){i.uniform2uiv(this.addr,t)}function oM(i,t){i.uniform3uiv(this.addr,t)}function lM(i,t){i.uniform4uiv(this.addr,t)}function cM(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bc(Fm):a=Dm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hM(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zm,r[a])}function uM(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bc(Um):a=Bm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fM(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Om,r[a])}function dM(i){switch(i){case 5126:return Kv;case 35664:return Zv;case 35665:return $v;case 35666:return Jv;case 35674:return jv;case 35675:return Qv;case 35676:return tM;case 5124:case 35670:return eM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return aM;case 36295:return oM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return fM}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dM(e.type)}},Vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function _m(i,t){i.seq.push(t),i.map[t.id]=t}function pM(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_m(e,c===void 0?new Hu(o,i,t):new Gu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Vu(o),_m(e,u)),e=u}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ym(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mM=37297,gM=0;function xM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vm=new ne;function _M(i){pe._getMatrix(vm,pe.workingColorSpace,i);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xM(i.getShaderSource(t),o)}else return r}function yM(i,t){let e=_M(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vM={[uu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[ao]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function MM(i,t){let e=vM[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new O;function bM(){pe.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function wM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function EM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function go(i){return i!==""}function bm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var TM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(TM,AM)}function AM(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var RM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(i){return i.replace(RM,CM)}function CM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var PM={[nr]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function IM(i){return PM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LM={[ta]:"ENVMAP_MODE_REFRACTION"};function NM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":LM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Vp]:"ENVMAP_BLENDING_MIX",[Wp]:"ENVMAP_BLENDING_ADD"};function FM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":DM[i.combine]||"ENVMAP_BLENDING_NONE"}function UM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=IM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=NM(e),u=FM(e),f=SM(e),d=wM(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),p.length>0&&(p+=`
`)):(x=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?fe.tonemapping_pars_fragment:"",e.toneMapping!==Ii?MM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),bM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),a=Wu(a),a=bm(a,e),a=Sm(a,e),o=Wu(o),o=bm(o,e),o=Sm(o,e),a=wm(a),o=wm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+x+a,S=m+p+o,b=ym(s,s.VERTEX_SHADER,y),A=ym(s,s.FRAGMENT_SHADER,S);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(b)||"",Z=s.getShaderInfoLog(A)||"",D=I.trim(),J=F.trim(),Q=Z.trim(),tt=!0,dt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,A);else{let $=Mm(s,b,"vertex"),X=Mm(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+$+`
`+X)}else D!==""?qt("WebGLProgram: Program Info Log:",D):(J===""||Q==="")&&(dt=!1);dt&&(C.diagnostics={runnable:tt,programLog:D,vertexShader:{log:J,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(b),s.deleteShader(A),_=new sa(s,g),v=EM(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,mM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var OM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=OM++,this.code=t,this.usedTimes=0}};function zM(i){return i===bs||i===uo||i===fo}function BM(i,t,e,n,s,r){let a=new Wr,o=new Xu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,L,C,I,F){let Z=C.fog,D=I.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,tt=t.get(_.envMap||J,Q),dt=f[_.type],$=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ht=X!==void 0?X.length:0,bt=0;D.morphAttributes.position!==void 0&&(bt=1),D.morphAttributes.normal!==void 0&&(bt=2),D.morphAttributes.color!==void 0&&(bt=3);let Nt,lt,St,Rt;if(dt){let Ct=Di[dt];Nt=Ct.vertexShader,lt=Ct.fragmentShader}else{Nt=_.vertexShader,lt=_.fragmentShader;let Ct=o.getVertexShaderStage(_),Pe=o.getFragmentShaderStage(_);o.update(_,Ct,Pe),St=Ct.id,Rt=Pe.id}let Dt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,Wt=I.isBatchedMesh===!0,Ft=!!_.map,oe=!!_.matcap,Me=!!tt,Yt=Me&&tt.isPMREMTexture===!0,Ce=!!_.aoMap,Se=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,wt=!!_.normalMap,ie=!!_.displacementMap,re=!!_.emissiveMap,de=!!_.metalnessMap,ve=!!_.roughnessMap,B=_.anisotropy>0,w=_.clearcoat>0,j=_.diffuseRoughness>0,G=_.dispersion>0,V=_.retroreflectivity>0,Y=_.iridescence>0,q=_.sheen>0,k=_.transmission>0,nt=B&&!!_.anisotropyMap,E=w&&!!_.clearcoatMap,M=w&&!!_.clearcoatNormalMap,U=w&&!!_.clearcoatRoughnessMap,it=j&&!!_.diffuseRoughnessMap,K=Y&&!!_.iridescenceMap,rt=Y&&!!_.iridescenceThicknessMap,ft=q&&!!_.sheenColorMap,H=q&&!!_.sheenRoughnessMap,W=!!_.specularMap,pt=!!_.specularColorMap,N=!!_.specularIntensityMap,ct=k&&!!_.transmissionMap,at=k&&!!_.thicknessMap,vt=!!_.gradientMap,xt=!!_.alphaMap,Mt=_.alphaTest>0,Gt=!!_.alphaHash,ce=!!_.extensions,yt=Ii;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let $t=Yt?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,le={shaderID:dt,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:lt,defines:_.defines,customVertexShaderID:St,customFragmentShaderID:Rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Wt,batchingColor:Wt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ft,matcap:oe,envMap:Me,envMapMode:Me&&tt.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?$t.length-1:null,envMapSize:Yt?$t[0].width:null,aoMap:Ce,lightMap:Se,bumpMap:we,normalMap:wt,displacementMap:ie,emissiveMap:re,normalMapObjectSpace:wt&&_.normalMapType===Kp,normalMapTangentSpace:wt&&_.normalMapType===Lc,packedNormalMap:wt&&_.normalMapType===Lc&&zM(_.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:B,anisotropyMap:nt,clearcoat:w,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:U,diffuseRoughness:j,diffuseRoughnessMap:it,dispersion:G,retroreflection:V,iridescence:Y,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:ft,sheenRoughnessMap:H,specularMap:W,specularColorMap:pt,specularIntensityMap:N,transmission:k,transmissionMap:ct,thicknessMap:at,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Qr&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Mt,alphaHash:Gt,combine:_.combine,mapUv:Ft&&d(_.map.channel),aoMapUv:Ce&&d(_.aoMap.channel),lightMapUv:Se&&d(_.lightMap.channel),bumpMapUv:we&&d(_.bumpMap.channel),normalMapUv:wt&&d(_.normalMap.channel),displacementMapUv:ie&&d(_.displacementMap.channel),emissiveMapUv:re&&d(_.emissiveMap.channel),metalnessMapUv:de&&d(_.metalnessMap.channel),roughnessMapUv:ve&&d(_.roughnessMap.channel),anisotropyMapUv:nt&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:H&&d(_.sheenRoughnessMap.channel),specularMapUv:W&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:ct&&d(_.transmissionMap.channel),thicknessMapUv:at&&d(_.thicknessMap.channel),alphaMapUv:xt&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(wt||B),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ft||xt),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:F.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ft&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===Re,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===Re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)v.push(L),v.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(v,_),m(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let v=f[_.type],L;if(v){let C=Di[v];L=am.clone(C.uniforms)}else L=_.uniforms;return L}function S(_,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new UM(i,v,_,s),c.push(L),h.set(v,L)),L}function b(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function kM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function HM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,d,g,x,p,m,y){y.reversedDepth===!0&&(p=-p);let S=o(f,d,g,x,p,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(f,d,g,x,p,m){let y=o(f,d,g,x,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||HM),n.length>1&&n.sort(d||Tm),s.length>1&&s.sort(d||Tm)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function GM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Am,i.set(n,[a])):s>=r.length?(a=new Am,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function VM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Lt};break;case"SpotLight":e={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function WM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var XM=0;function qM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function YM(i){let t=new VM,e=WM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Vt,a=new Vt;function o(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,S=0,b=0,A=0,T=0,_=0,v=0,L=0,C=0;c.sort(qM);for(let F=0,Z=c.length;F<Z;F++){let D=c[F],J=D.color,Q=D.intensity,tt=D.distance,dt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?dt=D.shadow.map.texture:dt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=J.r*Q,u+=J.g*Q,f+=J.b*Q;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],Q);C++}else if(D.isSunLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,ht=e.get(D);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=ht,n.sunShadowMap[g]=dt;let bt=X.getViewportCount();for(let Nt=0;Nt<bt;Nt++)n.sunShadowMatrix[x+Nt]=X.getMatrix(Nt),n.sunShadowCascade[x+Nt]=X._cascadeData[Nt];x+=bt,g++}n.sun[d]=$,d++}else if(D.isDirectionalLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,ht=e.get(D);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,n.directionalShadow[p]=ht,n.directionalShadowMap[p]=dt,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=$,p++}else if(D.isSpotLight){let $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(J).multiplyScalar(Q),$.distance=tt,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[y]=$;let X=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,X.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[y]=X.matrix,D.castShadow){let ht=e.get(D);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,n.spotShadow[y]=ht,n.spotShadowMap[y]=dt,_++}y++}else if(D.isRectAreaLight){let $=t.get(D);$.color.copy(J).multiplyScalar(Q),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=$,S++}else if(D.isPointLight){let $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){let X=D.shadow,ht=e.get(D);ht.shadowIntensity=X.intensity,ht.shadowBias=X.bias,ht.shadowNormalBias=X.normalBias,ht.shadowRadius=X.radius,ht.shadowMapSize=X.mapSize,ht.shadowCameraNear=X.camera.near,ht.shadowCameraFar=X.camera.far,n.pointShadow[m]=ht,n.pointShadowMap[m]=dt,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=$,m++}else if(D.isHemisphereLight){let $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(Q),$.groundColor.copy(D.groundColor).multiplyScalar(Q),n.hemi[b]=$,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==S||I.hemiLength!==b||I.numSunShadows!==g||I.numDirectionalShadows!==A||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==v||I.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-L,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=y,I.rectAreaLength=S,I.hemiLength=b,I.numSunShadows=g,I.numDirectionalShadows=A,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=v,I.numLightProbes=C,n.version=XM++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let b=c[y];if(b.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Rm(i){let t=new YM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function KM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Rm(i),t.set(s,[o])):r>=a.length?(o=new Rm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$M=`uniform sampler2D shadow_pass;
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
}`,JM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],jM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Cm=new Vt,mo=new O,ku=new O;function QM(i,t,e){let n=new xs,s=new Jt,r=new Jt,a=new Ie,o=new Dl,l=new Fl,c={},h=e.maxTextureSize,u={[Jn]:gn,[gn]:Jn,[Ne]:Ne},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ZM,fragmentShader:$M}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ue;g.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let m=this.type;this.render=function(T,_,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Tp&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ir),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=m!==this.type;Z&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(J=>J.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,J=T.length;D<J;D++){let Q=T[D],tt=Q.shadow;if(tt===void 0){qt("WebGLShadowMap:",Q,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let dt=tt.getFrameExtents();s.multiply(dt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,tt.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=$,tt.map===null||Z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===jr){if(Q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new kn(s.x,s.y,{format:bs,type:mi,minFilter:Je,magFilter:Je,generateMipmaps:!1}),tt.map.texture.name=Q.name+".shadowMap",tt.map.depthTexture=new Ki(s.x,s.y,Vn),tt.map.depthTexture.name=Q.name+".shadowMapDepth",tt.map.depthTexture.format=Xi,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=$e,tt.map.depthTexture.magFilter=$e}else Q.isPointLight?(tt.map=new xo(s.x),tt.map.depthTexture=new Xa(s.x,pi)):(tt.map=new kn(s.x,s.y),tt.map.depthTexture=new Ki(s.x,s.y,pi)),tt.map.depthTexture.name=Q.name+".shadowMap",tt.map.depthTexture.format=Xi,this.type===nr?(tt.map.depthTexture.compareFunction=$?Tu:Eu,tt.map.depthTexture.minFilter=Je,tt.map.depthTexture.magFilter=Je):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=$e,tt.map.depthTexture.magFilter=$e);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let X=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();Q.isPointLight!==!0&&tt.updateMatrices(Q,v);let ht=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:v.layers;for(let bt=0;bt<X;bt++){let Nt=tt.getCamera(bt);if(Q.isPointLight){let lt=tt.camera,St=tt.matrix,Rt=Q.distance||lt.far;Rt!==lt.far&&(lt.far=Rt,lt.updateProjectionMatrix()),mo.setFromMatrixPosition(Q.matrixWorld),lt.position.copy(mo),ku.copy(lt.position),ku.add(JM[bt]),lt.up.copy(jM[bt]),lt.lookAt(ku),lt.updateMatrixWorld(),St.makeTranslation(-mo.x,-mo.y,-mo.z),Cm.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Cm,lt.coordinateSystem,lt.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(tt.map),i.clear());let lt=tt.getViewport(bt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),F.viewport(a)}n=tt.getFrustum(bt),b(_,v,Nt,Q,ht,this.type)}tt.isPointLightShadow!==!0&&this.type===jr&&y(tt,v),tt.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,C,I)};function y(T,_){let v=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new kn(s.x,s.y,{format:bs,type:mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,v,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,v,d,x,null)}function S(T,_,v,L){let C=null,I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=v.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,Z=_.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let J=D[Z];J===void 0&&(J=C.clone(),D[Z]=J,_.addEventListener("dispose",A)),C=J}if(C.visible=_.visible,C.wireframe=_.wireframe,L===jr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=v}return C}function b(T,_,v,L,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===jr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let D=t.update(T),J=T.material;if(Array.isArray(J)){let Q=D.groups;for(let tt=0,dt=Q.length;tt<dt;tt++){let $=Q[tt],X=J[$.materialIndex];if(X&&X.visible){let ht=S(T,X,L,I);T.onBeforeShadow(i,T,_,v,D,ht,$),i.renderBufferDirect(v,null,D,ht,T,$),T.onAfterShadow(i,T,_,v,D,ht,$)}}}else if(J.visible){let Q=S(T,J,L,I);T.onBeforeShadow(i,T,_,v,D,Q,null),i.renderBufferDirect(v,null,D,Q,T,null),T.onAfterShadow(i,T,_,v,D,Q,null)}}let Z=T.children;for(let D=0,J=Z.length;D<J;D++)b(Z[D],_,v,L,C,I)}function A(T){T.target.removeEventListener("dispose",A);for(let v in c){let L=c[v],C=T.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function t1(i,t){function e(){let N=!1,ct=new Ie,at=null,vt=new Ie(0,0,0,0);return{setMask:function(xt){at!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),at=xt)},setLocked:function(xt){N=xt},setClear:function(xt,Mt,Gt,ce,yt){yt===!0&&(xt*=ce,Mt*=ce,Gt*=ce),ct.set(xt,Mt,Gt,ce),vt.equals(ct)===!1&&(i.clearColor(xt,Mt,Gt,ce),vt.copy(ct))},reset:function(){N=!1,at=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,at=null,vt=null,xt=null;return{setReversed:function(Mt){if(ct!==Mt){let Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ct=Mt;let ce=xt;xt=null,this.setClear(ce)}},getReversed:function(){return ct},setTest:function(Mt){Mt?_t(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Mt){at!==Mt&&!N&&(i.depthMask(Mt),at=Mt)},setFunc:function(Mt){if(ct&&(Mt=sm[Mt]),vt!==Mt){switch(Mt){case yl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,ct&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,at=null,vt=null,xt=null,ct=!1}}}function s(){let N=!1,ct=null,at=null,vt=null,xt=null,Mt=null,Gt=null,ce=null,yt=null;return{setTest:function($t){N||($t?_t(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function($t){ct!==$t&&!N&&(i.stencilMask($t),ct=$t)},setFunc:function($t,le,Ct){(at!==$t||vt!==le||xt!==Ct)&&(i.stencilFunc($t,le,Ct),at=$t,vt=le,xt=Ct)},setOp:function($t,le,Ct){(Mt!==$t||Gt!==le||ce!==Ct)&&(i.stencilOp($t,le,Ct),Mt=$t,Gt=le,ce=Ct)},setLocked:function($t){N=$t},setClear:function($t){yt!==$t&&(i.clearStencil($t),yt=$t)},reset:function(){N=!1,ct=null,at=null,vt=null,xt=null,Mt=null,Gt=null,ce=null,yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,y=null,S=null,b=null,A=null,T=null,_=null,v=new Lt(0,0,0),L=0,C=!1,I=null,F=null,Z=null,D=null,J=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,dt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec($)[1]),tt=dt>=1):$.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),tt=dt>=2);let X=null,ht={},bt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),lt=new Ie().fromArray(bt),St=new Ie().fromArray(Nt);function Rt(N,ct,at,vt){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<at;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(ct+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let Dt={};Dt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(zr),we(!1),wt(au),_t(i.CULL_FACE),Ce(ir);function _t(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Wt(N,ct){return f[N]!==ct?(i.bindFramebuffer(N,ct),f[N]=ct,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ct),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ft(N,ct){let at=g,vt=!1;if(N){at=d.get(ct),at===void 0&&(at=[],d.set(ct,at));let xt=N.textures;if(at.length!==xt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Gt=xt.length;Mt<Gt;Mt++)at[Mt]=i.COLOR_ATTACHMENT0+Mt;at.length=xt.length,vt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,vt=!0);vt&&i.drawBuffers(at)}function oe(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Me={[sr]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Me[Cp]=i.MIN,Me[Pp]=i.MAX;let Yt={[Ip]:i.ZERO,[Xl]:i.ONE,[Lp]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[ro]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(N,ct,at,vt,xt,Mt,Gt,ce,yt,$t){if(N===ir){p===!0&&(At(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),N!==Wl){if(N!==m||$t!==C){if((y!==sr||A!==sr)&&(i.blendEquation(i.FUNC_ADD),y=sr,A=sr),$t)switch(N){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",N);break}else switch(N){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",N);break}S=null,b=null,T=null,_=null,v.set(0,0,0),L=0,m=N,C=$t}return}xt=xt||ct,Mt=Mt||at,Gt=Gt||vt,(ct!==y||xt!==A)&&(i.blendEquationSeparate(Me[ct],Me[xt]),y=ct,A=xt),(at!==S||vt!==b||Mt!==T||Gt!==_)&&(i.blendFuncSeparate(Yt[at],Yt[vt],Yt[Mt],Yt[Gt]),S=at,b=vt,T=Mt,_=Gt),(ce.equals(v)===!1||yt!==L)&&(i.blendColor(ce.r,ce.g,ce.b,yt),v.copy(ce),L=yt),m=N,C=!1}function Se(N,ct){N.side===Ne?At(i.CULL_FACE):_t(i.CULL_FACE);let at=N.side===gn;ct&&(at=!at),we(at),N.blending===Qr&&N.transparent===!1?Ce(ir):Ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function wt(N){N!==wp?(_t(i.CULL_FACE),N!==F&&(N===au?i.cullFace(i.BACK):N===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),F=N}function ie(N){N!==Z&&(tt&&i.lineWidth(N),Z=N)}function re(N,ct,at){N?(_t(i.POLYGON_OFFSET_FILL),(D!==ct||J!==at)&&(D=ct,J=at,a.getReversed()&&(ct=-ct,at=-at),i.polygonOffset(ct,at))):At(i.POLYGON_OFFSET_FILL)}function de(N){N?_t(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function ve(N){N===void 0&&(N=i.TEXTURE0+Q-1),X!==N&&(i.activeTexture(N),X=N)}function B(N,ct,at){at===void 0&&(X===null?at=i.TEXTURE0+Q-1:at=X);let vt=ht[at];vt===void 0&&(vt={type:void 0,texture:void 0},ht[at]=vt),(vt.type!==N||vt.texture!==ct)&&(X!==at&&(i.activeTexture(at),X=at),i.bindTexture(N,ct||Dt[N]),vt.type=N,vt.texture=ct)}function w(){let N=ht[X];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function V(){try{i.texSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Y(){try{i.texSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function k(){try{i.compressedTexSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function nt(){try{i.texStorage2D(...arguments)}catch(N){te("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){te("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function U(){try{i.texImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function K(N,ct){u[N]!==ct&&(i.pixelStorei(N,ct),u[N]=ct)}function rt(N){lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ft(N){St.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function H(N,ct){let at=c.get(ct);at===void 0&&(at=new WeakMap,c.set(ct,at));let vt=at.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(ct,N.name),i.uniformBlockBinding(ct,vt,vt),at.set(N,vt))}function W(N,ct,at){let xt=c.get(ct).get(N);l[xt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,at),l[xt]=at)}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,ht={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,y=null,S=null,b=null,A=null,T=null,_=null,v=new Lt(0,0,0),L=0,C=!1,I=null,F=null,Z=null,D=null,J=null,lt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:At,bindFramebuffer:Wt,drawBuffers:Ft,useProgram:oe,setBlending:Ce,setMaterial:Se,setFlipSided:we,setCullFace:wt,setLineWidth:ie,setPolygonOffset:re,setScissorTest:de,activeTexture:ve,bindTexture:B,unbindTexture:w,compressedTexImage2D:j,compressedTexImage3D:G,texImage2D:M,texImage3D:U,pixelStorei:K,getParameter:it,updateUBOMapping:H,uniformBlockBinding:W,texStorage2D:nt,texStorage3D:E,texSubImage2D:V,texSubImage3D:Y,compressedTexSubImage2D:q,compressedTexSubImage3D:k,scissor:rt,viewport:ft,reset:pt}}function e1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return p?new OffscreenCanvas(E,M):Hr("canvas")}function y(E,M,U){let it=1,K=nt(E);if((K.width>U||K.height>U)&&(it=U/Math.max(K.width,K.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(it*K.width),ft=Math.floor(it*K.height);f===void 0&&(f=m(rt,ft));let H=M?m(rt,ft):f;return H.width=rt,H.height=ft,H.getContext("2d").drawImage(E,0,0,rt,ft),qt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+ft+")."),H}else return"data"in E&&qt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function S(E){return E.generateMipmaps}function b(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,M,U,it,K,rt=!1){if(E!==null){if(i[E]!==void 0)return i[E];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=M;if(M===i.RED&&(U===i.FLOAT&&(H=i.R32F),U===i.HALF_FLOAT&&(H=i.R16F),U===i.UNSIGNED_BYTE&&(H=i.R8),U===i.UNSIGNED_SHORT&&ft&&(H=ft.R16_EXT),U===i.SHORT&&ft&&(H=ft.R16_SNORM_EXT)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.R8UI),U===i.UNSIGNED_SHORT&&(H=i.R16UI),U===i.UNSIGNED_INT&&(H=i.R32UI),U===i.BYTE&&(H=i.R8I),U===i.SHORT&&(H=i.R16I),U===i.INT&&(H=i.R32I)),M===i.RG&&(U===i.FLOAT&&(H=i.RG32F),U===i.HALF_FLOAT&&(H=i.RG16F),U===i.UNSIGNED_BYTE&&(H=i.RG8),U===i.UNSIGNED_SHORT&&ft&&(H=ft.RG16_EXT),U===i.SHORT&&ft&&(H=ft.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RG8UI),U===i.UNSIGNED_SHORT&&(H=i.RG16UI),U===i.UNSIGNED_INT&&(H=i.RG32UI),U===i.BYTE&&(H=i.RG8I),U===i.SHORT&&(H=i.RG16I),U===i.INT&&(H=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGB8UI),U===i.UNSIGNED_SHORT&&(H=i.RGB16UI),U===i.UNSIGNED_INT&&(H=i.RGB32UI),U===i.BYTE&&(H=i.RGB8I),U===i.SHORT&&(H=i.RGB16I),U===i.INT&&(H=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),U===i.UNSIGNED_INT&&(H=i.RGBA32UI),U===i.BYTE&&(H=i.RGBA8I),U===i.SHORT&&(H=i.RGBA16I),U===i.INT&&(H=i.RGBA32I)),M===i.RGB&&(U===i.UNSIGNED_SHORT&&ft&&(H=ft.RGB16_EXT),U===i.SHORT&&ft&&(H=ft.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),M===i.RGBA){let W=rt?Oa:pe.getTransfer(K);U===i.FLOAT&&(H=i.RGBA32F),U===i.HALF_FLOAT&&(H=i.RGBA16F),U===i.UNSIGNED_BYTE&&(H=W===Re?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ft&&(H=ft.RGBA16_EXT),U===i.SHORT&&ft&&(H=ft.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function _(E,M){let U;return E?M===null||M===pi||M===or?U=i.DEPTH24_STENCIL8:M===Vn?U=i.DEPTH32F_STENCIL8:M===na&&(U=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pi||M===or?U=i.DEPTH_COMPONENT24:M===Vn?U=i.DEPTH_COMPONENT32F:M===na&&(U=i.DEPTH_COMPONENT16),U}function v(E,M){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==$e&&E.minFilter!==Je?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function L(E){let M=new WeakRef(E);n.get(E).__ref=M,g.add(M),x.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function I(E){Z(E.target)}function F(E){D(E.target)}function Z(E){E.removeEventListener("dispose",I),C(E),Q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function D(E){E.removeEventListener("dispose",F),C(E),dt(E)}function J(){for(let E of g){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):Z(M))}g.clear(),u.clear()}function Q(E){let M=n.get(E);if(M.__webglInit===void 0)return;let U=E.source,it=d.get(U);if(it){let K=it[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&tt(E),Object.keys(it).length===0&&d.delete(U)}n.remove(E)}function tt(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let U=E.source,it=d.get(U);delete it[M.__cacheKey],a.memory.textures--}function dt(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&Z(U),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let rt=0;rt<M.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let it=E.textures;for(let K=0,rt=it.length;K<rt;K++){let ft=n.get(it[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(it[K])}n.remove(E)}let $=0;function X(){$=0}function ht(){return $}function bt(E){$=E}function Nt(){let E=$;return E>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function lt(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function St(E,M){let U=n.get(E);if(E.isVideoTexture&&q(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let it=E.image;if(it===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(U,E,M);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function Rt(E,M){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Se(U,E,M);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function Dt(E,M){let U=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){Se(U,E,M);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function _t(E,M){let U=n.get(E);if(E.version>0&&U.__version!==E.version){we(U,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let At={[di]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Br]:i.MIRRORED_REPEAT},Wt={[$e]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[ar]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},Ft={[$p]:i.NEVER,[Au]:i.ALWAYS,[Jp]:i.LESS,[Eu]:i.LEQUAL,[jp]:i.EQUAL,[Tu]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function oe(E,M){if(M.type===Vn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Je||M.magFilter===ea||M.magFilter===ar||M.magFilter===Dn||M.minFilter===Je||M.minFilter===ea||M.minFilter===ar||M.minFilter===Dn)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,At[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,At[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,At[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Wt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Wt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==ar&&M.minFilter!==Dn||M.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Me(E,M){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",I),L(M));let it=M.source,K=d.get(it);K===void 0&&(K={},d.set(it,K));let rt=lt(M);if(rt!==E.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[rt].usedTimes++;let ft=K[E.__cacheKey];ft!==void 0&&(K[E.__cacheKey].usedTimes--,ft.usedTimes===0&&tt(M)),E.__cacheKey=rt,E.__webglTexture=K[rt].texture}return U}function Yt(E,M,U){return Math.floor(Math.floor(E/U)/M)}function Ce(E,M,U,it){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,U,it,M.data);else{rt.sort((N,ct)=>N.start-ct.start);let ft=0;for(let N=1;N<rt.length;N++){let ct=rt[ft],at=rt[N],vt=ct.start+ct.count,xt=Yt(at.start,M.width,4),Mt=Yt(ct.start,M.width,4);at.start<=vt+1&&xt===Mt&&Yt(at.start+at.count-1,M.width,4)===xt?ct.count=Math.max(ct.count,at.start+at.count-ct.start):(++ft,rt[ft]=at)}rt.length=ft+1;let H=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,ct=rt.length;N<ct;N++){let at=rt[N],vt=Math.floor(at.start/4),xt=Math.ceil(at.count/4),Mt=vt%M.width,Gt=Math.floor(vt/M.width),ce=xt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Gt,ce,yt,U,it,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,H),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Se(E,M,U){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let K=Me(E,M),rt=M.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+U);let ft=n.get(rt);if(rt.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=pe.getPrimaries(pe.workingColorSpace),$t=M.colorSpace===ns?null:pe.getPrimaries(M.colorSpace),le=M.colorSpace===ns||yt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let W=y(M.image,!1,s.maxTextureSize);W=k(M,W);let pt=r.convert(M.format,M.colorSpace),N=r.convert(M.type),ct=T(M.internalFormat,pt,N,M.normalized,M.colorSpace,M.isVideoTexture);oe(it,M);let at,vt=M.mipmaps,xt=M.isVideoTexture!==!0,Mt=ft.__version===void 0||K===!0,Gt=rt.dataReady,ce=v(M,W);if(M.isDepthTexture)ct=_(M.format===es,M.type),Mt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,ct,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,ct,W.width,W.height,0,pt,N,null));else if(M.isDataTexture)if(vt.length>0){xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ce,ct,vt[0].width,vt[0].height);for(let yt=0,$t=vt.length;yt<$t;yt++)at=vt[yt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,N,at.data):e.texImage2D(i.TEXTURE_2D,yt,ct,at.width,at.height,0,pt,N,at.data);M.generateMipmaps=!1}else xt?(Mt&&e.texStorage2D(i.TEXTURE_2D,ce,ct,W.width,W.height),Gt&&Ce(M,W,pt,N)):e.texImage2D(i.TEXTURE_2D,0,ct,W.width,W.height,0,pt,N,W.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){xt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,ct,vt[0].width,vt[0].height,W.depth);for(let yt=0,$t=vt.length;yt<$t;yt++)if(at=vt[yt],M.format!==jn)if(pt!==null)if(xt){if(Gt)if(M.layerUpdates.size>0){let le=zu(at.width,at.height,M.format,M.type);for(let Ct of M.layerUpdates){let Pe=at.data.subarray(Ct*le/at.data.BYTES_PER_ELEMENT,(Ct+1)*le/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Ct,at.width,at.height,1,pt,Pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,W.depth,pt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ct,at.width,at.height,W.depth,0,at.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,at.width,at.height,W.depth,pt,N,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ct,at.width,at.height,W.depth,0,pt,N,at.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{xt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ce,ct,vt[0].width,vt[0].height);for(let yt=0,$t=vt.length;yt<$t;yt++)at=vt[yt],M.format!==jn?pt!==null?xt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ct,at.width,at.height,0,at.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,at.width,at.height,pt,N,at.data):e.texImage2D(i.TEXTURE_2D,yt,ct,at.width,at.height,0,pt,N,at.data)}else if(M.isDataArrayTexture)if(xt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,ct,W.width,W.height,W.depth),Gt)if(M.layerUpdates.size>0){let yt=zu(W.width,W.height,M.format,M.type);for(let $t of M.layerUpdates){let le=W.data.subarray($t*yt/W.data.BYTES_PER_ELEMENT,($t+1)*yt/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,W.width,W.height,1,pt,N,le)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,pt,N,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,W.width,W.height,W.depth,0,pt,N,W.data);else if(M.isData3DTexture)xt?(Mt&&e.texStorage3D(i.TEXTURE_3D,ce,ct,W.width,W.height,W.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,pt,N,W.data)):e.texImage3D(i.TEXTURE_3D,0,ct,W.width,W.height,W.depth,0,pt,N,W.data);else if(M.isFramebufferTexture){if(Mt)if(xt)e.texStorage2D(i.TEXTURE_2D,ce,ct,W.width,W.height);else{let yt=W.width,$t=W.height;for(let le=0;le<ce;le++)e.texImage2D(i.TEXTURE_2D,le,ct,yt,$t,0,pt,N,null),yt>>=1,$t>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),W.parentNode!==yt){yt.appendChild(W),u.add(M),yt.onpaint=$t=>{let le=$t.changedElements;for(let Ct of u)le.includes(Ct.image)&&(Ct.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,W);else{let le=i.RGBA,Ct=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Ct,Pe,W)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(xt&&Mt){let yt=nt(vt[0]);e.texStorage2D(i.TEXTURE_2D,ce,ct,yt.width,yt.height)}for(let yt=0,$t=vt.length;yt<$t;yt++)at=vt[yt],xt?Gt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,pt,N,at):e.texImage2D(i.TEXTURE_2D,yt,ct,pt,N,at);M.generateMipmaps=!1}else if(xt){if(Mt){let yt=nt(W);e.texStorage2D(i.TEXTURE_2D,ce,ct,yt.width,yt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,N,W)}else e.texImage2D(i.TEXTURE_2D,0,ct,pt,N,W);S(M)&&M.mipmapsAutoUpdate===!0&&b(it),ft.__version=rt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function we(E,M,U){if(M.image.length!==6)return;let it=Me(E,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+U);let rt=n.get(K);if(K.version!==rt.__version||it===!0){e.activeTexture(i.TEXTURE0+U);let ft=pe.getPrimaries(pe.workingColorSpace),H=M.colorSpace===ns?null:pe.getPrimaries(M.colorSpace),W=M.colorSpace===ns||ft===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,ct=[];for(let Ct=0;Ct<6;Ct++)!pt&&!N?ct[Ct]=y(M.image[Ct],!0,s.maxCubemapSize):ct[Ct]=N?M.image[Ct].image:M.image[Ct],ct[Ct]=k(M,ct[Ct]);let at=ct[0],vt=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),Mt=T(M.internalFormat,vt,xt,M.normalized,M.colorSpace),Gt=M.isVideoTexture!==!0,ce=rt.__version===void 0||it===!0,yt=K.dataReady,$t=v(M,at);oe(i.TEXTURE_CUBE_MAP,M);let le;if(M.isDepthTexture){if(Mt=_(M.format===es,M.type),ce)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,at.width,at.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,at.width,at.height,0,vt,xt,null)}else if(pt){Gt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Mt,at.width,at.height);for(let Ct=0;Ct<6;Ct++){le=ct[Ct].mipmaps;for(let Pe=0;Pe<le.length;Pe++){let cn=le[Pe];M.format!==jn?vt!==null?Gt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,0,0,cn.width,cn.height,vt,cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,Mt,cn.width,cn.height,0,cn.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,0,0,cn.width,cn.height,vt,xt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe,Mt,cn.width,cn.height,0,vt,xt,cn.data)}}}else{if(le=M.mipmaps,Gt&&ce){le.length>0&&$t++;let Ct=nt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(N){Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct[Ct].width,ct[Ct].height,vt,xt,ct[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,ct[Ct].width,ct[Ct].height,0,vt,xt,ct[Ct].data);for(let Pe=0;Pe<le.length;Pe++){let as=le[Pe].image[Ct].image;Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,0,0,as.width,as.height,vt,xt,as.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,Mt,as.width,as.height,0,vt,xt,as.data)}}else{Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,vt,xt,ct[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,vt,xt,ct[Ct]);for(let Pe=0;Pe<le.length;Pe++){let cn=le[Pe];Gt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,0,0,vt,xt,cn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Pe+1,Mt,vt,xt,cn.image[Ct])}}}S(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),rt.__version=K.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function wt(E,M,U,it,K,rt){let ft=r.convert(U.format,U.colorSpace),H=r.convert(U.type),W=T(U.internalFormat,ft,H,U.normalized,U.colorSpace),pt=n.get(M),N=n.get(U);if(N.__renderTarget=M,!pt.__hasExternalTextures){let ct=Math.max(1,M.width>>rt),at=Math.max(1,M.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,W,ct,at,M.depth,0,ft,H,null):e.texImage2D(K,rt,W,ct,at,0,ft,H,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Y(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,K,N.__webglTexture,0,V(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,K,N.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let it=M.depthTexture,K=it&&it.isDepthTexture?it.type:null,rt=_(M.stencilBuffer,K),ft=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(M),rt,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(M),rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,rt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,E)}else{let it=M.textures;for(let K=0;K<it.length;K++){let rt=it[K],ft=r.convert(rt.format,rt.colorSpace),H=r.convert(rt.type),W=T(rt.internalFormat,ft,H,rt.normalized,rt.colorSpace);Y(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,V(M),W,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,V(M),W,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,W,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(E,M,U){let it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let rt=it?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),it?_t(M.depthTexture,0):St(M.depthTexture,0);let ft=K.__webglTexture,H=V(M),W=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,pt=M.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xi)Y(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,ft,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,ft,0);else if(M.depthTexture.format===es)Y(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,ft,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(E){let M=n.get(E),U=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",K)};it.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=it}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(U)for(let it=0;it<6;it++)re(M.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?re(M.__webglFramebuffer[0],E,0):re(M.__webglFramebuffer,E,0);else if(U){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),ie(M.__webglDepthbuffer[it],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ie(M.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(E,M,U){let it=n.get(E);M!==void 0&&wt(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&de(E)}function B(E){let M=E.texture,U=n.get(E),it=n.get(M);E.addEventListener("dispose",F),L(E);let K=E.textures,rt=E.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,a.memory.textures++),rt){U.__webglFramebuffer=[];for(let H=0;H<6;H++)if(M.mipmaps.length>0){U.__webglFramebuffer[H]=[];for(let W=0;W<M.mipmaps.length;W++)U.__webglFramebuffer[H][W]=i.createFramebuffer()}else U.__webglFramebuffer[H]=i.createFramebuffer()}else{if(M.mipmaps.length>0){U.__webglFramebuffer=[];for(let H=0;H<M.mipmaps.length;H++)U.__webglFramebuffer[H]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ft)for(let H=0,W=K.length;H<W;H++){let pt=n.get(K[H]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Y(E)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let H=0;H<K.length;H++){let W=K[H];U.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[H]);let pt=r.convert(W.format,W.colorSpace),N=r.convert(W.type),ct=T(W.internalFormat,pt,N,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),at=V(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,U.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(U.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),oe(i.TEXTURE_CUBE_MAP,M);for(let H=0;H<6;H++)if(M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)wt(U.__webglFramebuffer[H][W],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,W);else wt(U.__webglFramebuffer[H],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);S(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let H=0,W=K.length;H<W;H++){let pt=K[H],N=n.get(pt),ct=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,N.__webglTexture),oe(ct,pt),wt(U.__webglFramebuffer,E,pt,i.COLOR_ATTACHMENT0+H,ct,0),S(pt)&&b(ct)}e.unbindTexture()}else{let H=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(H=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,it.__webglTexture),oe(H,M),M.mipmaps.length>0)for(let W=0;W<M.mipmaps.length;W++)wt(U.__webglFramebuffer[W],E,M,i.COLOR_ATTACHMENT0,H,W);else wt(U.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,H,0);S(M)?b(H):M.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&de(E)}function w(E){let M=E.textures;for(let U=0,it=M.length;U<it;U++){let K=M[U];if(S(K)&&K.mipmapsAutoUpdate===!0){let rt=A(E),ft=n.get(K).__webglTexture;e.bindTexture(rt,ft),b(rt),e.unbindTexture()}}}let j=[];function G(E){if(E.samples>0){if(Y(E)===!1){let M=E.textures,U=E.width,it=E.height,K=i.COLOR_BUFFER_BIT,rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(E),H=M.length>1;if(H)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);let N=n.get(M[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,U,it,0,0,U,it,K,i.NEAREST),l===!0&&(j.length=0,j.push(i.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&j.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[pt]);let N=n.get(M[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function V(E){return Math.min(s.maxSamples,E.samples)}function Y(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function q(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function k(E,M){let U=E.colorSpace,it=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==An&&U!==ns&&(pe.getTransfer(U)===Re?(it!==jn||K!==Fn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",U)),M}function nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=X,this.getTextureUnits=ht,this.setTextureUnits=bt,this.setTexture2D=St,this.setTexture2DArray=Rt,this.setTexture3D=Dt,this.setTextureCube=_t,this.rebindTextures=ve,this.setupRenderTarget=B,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Y,this.dispose=J}function n1(i,t){function e(n,s=ns){let r,a=pe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===jn)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===ho)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===oc||n===lc||n===cc||n===hc||n===uo||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===oc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===fo||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Yu,m={},y=e.getContextAttributes(),S=null,b=null,A=[],T=[],_=new Jt,v=null,L=null,C=new rn;C.viewport=new Ie;let I=new rn;I.viewport=new Ie;let F=[C,I],Z=new Vl,D=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let St=A[lt];return St===void 0&&(St=new Xr,A[lt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(lt){let St=A[lt];return St===void 0&&(St=new Xr,A[lt]=St),St.getGripSpace()},this.getHand=function(lt){let St=A[lt];return St===void 0&&(St=new Xr,A[lt]=St),St.getHandSpace()};function Q(lt){let St=T.indexOf(lt.inputSource);if(St===-1)return;let Rt=A[St];Rt!==void 0&&(Rt.update(lt.inputSource,lt.frame,c||a),Rt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function tt(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",dt);for(let lt=0;lt<A.length;lt++){let St=T[lt];St!==null&&(T[lt]=null,A[lt].disconnect(St))}D=null,J=null,p.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(S),d=null,f=null,u=null,s=null,b=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),L!==null){let lt=L.camera;lt.fov=L.fov,lt.zoom=L.zoom,lt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Dt=null,_t=null;y.depth&&(_t=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=y.stencil?es:Xi,Dt=y.stencil?or:pi);let At={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new kn(f.textureWidth,f.textureHeight,{format:jn,type:Fn,depthTexture:new Ki(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new kn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function dt(lt){for(let St=0;St<lt.removed.length;St++){let Rt=lt.removed[St],Dt=T.indexOf(Rt);Dt>=0&&(T[Dt]=null,A[Dt].disconnect(Rt))}for(let St=0;St<lt.added.length;St++){let Rt=lt.added[St],Dt=T.indexOf(Rt);if(Dt===-1){for(let At=0;At<A.length;At++)if(At>=T.length){T.push(Rt),Dt=At;break}else if(T[At]===null){T[At]=Rt,Dt=At;break}if(Dt===-1)break}let _t=A[Dt];_t&&_t.connect(Rt)}}function $(lt,St){St===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(St.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let St=lt.near,Rt=lt.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),Z.near=I.near=C.near=St,Z.far=I.far=C.far=Rt,(D!==Z.near||J!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,J=Z.far),Z.layers.mask=lt.layers.mask|6,C.layers.mask=Z.layers.mask&-5,I.layers.mask=Z.layers.mask&-3;let Dt=lt.parent,_t=Z.cameras;$(Z,Dt);for(let At=0;At<_t.length;At++)$(_t[At],Dt);Z.projectionMatrix.copy(C.projectionMatrix),Z.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&lt.isPerspectiveCamera&&(L={camera:lt,fov:lt.fov,zoom:lt.zoom}),X(lt,Z,Dt)};function X(lt,St,Rt){Rt===null?lt.matrix.copy(St.matrixWorld):(lt.matrix.copy(Rt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(St.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Ws*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=lt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(lt){return m[lt]};let ht=null;function bt(lt,St){if(h=St.getViewerPose(c||a),g=St,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;Rt.length!==Z.cameras.length&&(Z.cameras.length=0,Dt=!0);for(let Ft=0;Ft<Rt.length;Ft++){let oe=Rt[Ft],Me=null;if(d!==null)Me=d.getViewport(oe);else{let Ce=u.getViewSubImage(f,oe);Me=Ce.viewport,Ft===0&&(t.setRenderTargetTextures(b,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(b))}let Yt=F[Ft];Yt===void 0&&(Yt=new rn,Yt.layers.enable(Ft),Yt.viewport=new Ie,F[Ft]=Yt),Yt.matrix.fromArray(oe.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(oe.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Me.x,Me.y,Me.width,Me.height),Ft===0&&(Z.matrix.copy(Yt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Dt===!0&&Z.cameras.push(Yt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ft=u.getDepthInformation(Rt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<Rt.length;Ft++){let oe=Rt[Ft].camera;if(oe){let Me=m[oe];Me||(Me=new qa,m[oe]=Me);let Yt=u.getCameraImage(oe);Me.sourceTexture=Yt}}}}for(let Rt=0;Rt<A.length;Rt++){let Dt=T[Rt],_t=A[Rt];Dt!==null&&_t!==void 0&&_t.update(Dt,St,c||a)}ht&&ht(lt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}let Nt=new Pm;Nt.setAnimationLoop(bt),this.setAnimationLoop=function(lt){ht=lt},this.dispose=function(){}}},r1=new Vt,km=new ne;km.set(-1,0,0,0,1,0,0,0,1);function a1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,b=y.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(km),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o1(i,t,e,n){let s={},r={};function a(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,S){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let A=S.program;n.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let S=i.createBuffer(),b=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,_=b.length;T<_;T++){let v=b[T];if(Array.isArray(v))for(let L=0,C=v.length;L<C;L++)h(v[L],T,L,A);else h(v,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,b,A){if(f(y,S,b,A)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let v=0;for(let L=0;L<_.length;L++){let C=_[L],I=x(C,!0);u(C,y.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function u(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function f(y,S,b,A){let T=y.value,_=S+"_"+b;if(Array.isArray(T)){A[_]===void 0&&(A[_]=[]);let v=A[_],L=!1;for(let C=0;C<T.length;C++)d(T[C],v,C)===!0&&(L=!0);return L}return d(T,A,_)}function d(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let A=S[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let S=y.uniforms,b=0,A=16;for(let _=0,v=S.length;_<v;_++){let L=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,I=L.length;C<I;C++){let F=L[C],Z=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(S[_])||Array.isArray(F.value),J=b;for(let tt=0,dt=Z.length;tt<dt;tt++){let $=Z[tt],X=x($,D),ht=b%A,bt=ht%X.boundary,Nt=ht+bt;b+=bt,Nt!==0&&A-Nt<X.storage&&(b+=A-Nt),tt===0&&(J=b),b+=X.storage}let Q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Q((b-J)/Float32Array.BYTES_PER_ELEMENT),F.__offset=J}}let T=b%A;return T>0&&(b+=A-T),y.__size=b,y.__cache={},this}function x(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let S=y.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function c1(){return Ni===null&&(Ni=new gs(l1,16,16,bs,mi),Ni.name="DFG_LUT",Ni.minFilter=Je,Ni.magFilter=Je,Ni.wrapS=Pn,Ni.wrapT=Pn,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Oc=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([ec,tc,Ql]),m=new Set([Fn,pi,na,or,$l,Jl]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,_=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,F=null,Z=null,D=null,J=null;this._outputColorSpace=qe;let Q=0,tt=0,dt=null,$=-1,X=null,ht=new Ie,bt=new Ie,Nt=null,lt=new Lt(0),St=0,Rt=e.width,Dt=e.height,_t=1,At=null,Wt=null,Ft=new Ie(0,0,Rt,Dt),oe=new Ie(0,0,Rt,Dt),Me=!1,Yt=new xs,Ce=new Cl,Se=!1,we=!1,wt=new Vt,ie=new O,re=new Ie,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function B(){return dt===null?_t:1}let w=n;function j(R,z){return e.getContext(R,z)}let G,V,Y,q,k,nt,E,M,U,it,K,rt,ft,H,W,pt,N,ct,at,vt,xt,Mt,Gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),w===null){let z="webgl2";if(w=j(z,R),w===null)throw j(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(R){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),te("WebGLRenderer: "+R.message),R}function ce(){G=new vv(w),G.init(),xt=new n1(w,G),V=new cv(w,G,t,xt),Y=new t1(w,G),V.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),Z=w.createFramebuffer(),D=w.createFramebuffer(),J=w.createFramebuffer(),q=new Sv(w),k=new kM,nt=new e1(w,G,Y,k,V,xt,q),E=new yv(C),M=new Ex(w),Mt=new ov(w,M),U=new Mv(w,M,q,Mt),it=new Ev(w,U,M,Mt,q),ct=new wv(w,V,nt),W=new hv(k),K=new BM(C,E,G,V,Mt,W),rt=new a1(C,k),ft=new GM,H=new KM(G),N=new av(C,E,Y,it,g,l),pt=new QM(C,it,V),Gt=new o1(w,q,V,Y),at=new lv(w,G,q),vt=new bv(w,G,q),q.programs=K.programs,C.capabilities=V,C.extensions=G,C.properties=k,C.renderLists=ft,C.shadowMap=pt,C.state=Y,C.info=q}x!==Fn&&(L=new Av(x,e.width,e.height,o,s,r));let yt=new Ku(C,w);this.xr=yt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let R=G.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=G.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R!==void 0&&(_t=R,this.setSize(Rt,Dt,!1))},this.getSize=function(R){return R.set(Rt,Dt)},this.setSize=function(R,z,ot=!0){if(yt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Dt=z,e.width=Math.floor(R*_t),e.height=Math.floor(z*_t),ot===!0&&(e.style.width=R+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Rt*_t,Dt*_t).floor()},this.setDrawingBufferSize=function(R,z,ot){Rt=R,Dt=z,_t=ot,e.width=Math.floor(R*ot),e.height=Math.floor(z*ot),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(x===Fn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ht)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,z,ot,et){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,z,ot,et),Y.viewport(ht.copy(Ft).multiplyScalar(B()).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,z,ot,et){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,z,ot,et),Y.scissor(bt.copy(oe).multiplyScalar(B()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Y.setScissorTest(Me=R)},this.setOpaqueSort=function(R){At=R},this.setTransparentSort=function(R){Wt=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,ot=!0){let et=0;if(R){let st=!1;if(dt!==null){let Tt=dt.texture.format;st=p.has(Tt)}if(st){let Tt=dt.texture.type,Ut=m.has(Tt),Et=N.getClearColor(),It=N.getClearAlpha(),Xt=Et.r,se=Et.g,xe=Et.b;Ut?(y[0]=Xt,y[1]=se,y[2]=xe,y[3]=It,w.clearBufferuiv(w.COLOR,0,y)):(S[0]=Xt,S[1]=se,S[2]=xe,S[3]=It,w.clearBufferiv(w.COLOR,0,S))}else et|=w.COLOR_BUFFER_BIT}z&&(et|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&w.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N.dispose(),ft.dispose(),H.dispose(),nt.dispose(),k.dispose(),E.dispose(),it.dispose(),U.dispose(),Mt.dispose(),Gt.dispose(),K.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",xd),yt.removeEventListener("sessionend",_d),Ns.stop()};function $t(R){R.preventDefault(),za("WebGLRenderer: Context Lost."),I=!0}function le(){za("WebGLRenderer: Context Restored."),I=!1;let R=q.autoReset,z=pt.enabled,ot=pt.autoUpdate,et=pt.needsUpdate,st=pt.type;ce(),q.autoReset=R,pt.enabled=z,pt.autoUpdate=ot,pt.needsUpdate=et,pt.type=st}function Ct(R){te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Pe(R){let z=R.target;z.removeEventListener("dispose",Pe),cn(z)}function cn(R){as(R),k.remove(R)}function as(R){let z=k.get(R).programs;z!==void 0&&(z.forEach(function(ot){K.releaseProgram(ot)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,ot,et,st,Tt){z===null&&(z=de);let Ut=st.isMesh&&st.matrixWorld.determinantAffine()<0,Et=pg(R,z,ot,et,st);Y.setMaterial(et,Ut);let It=ot.index,Xt=1;if(et.wireframe===!0){if(It=U.getWireframeAttribute(ot),It===void 0)return;Xt=2}let se=ot.drawRange,xe=ot.attributes.position,zt=se.start*Xt,_e=(se.start+se.count)*Xt;Tt!==null&&(zt=Math.max(zt,Tt.start*Xt),_e=Math.min(_e,(Tt.start+Tt.count)*Xt)),It!==null?(zt=Math.max(zt,0),_e=Math.min(_e,It.count)):xe!=null&&(zt=Math.max(zt,0),_e=Math.min(_e,xe.count));let en=_e-zt;if(en<0||en===1/0)return;Mt.setup(st,et,Et,ot,It);let Oe,De=at;if(It!==null&&(Oe=M.get(It),De=vt,De.setIndex(Oe)),st.isMesh)et.wireframe===!0?(Y.setLineWidth(et.wireframeLinewidth*B()),De.setMode(w.LINES)):De.setMode(w.TRIANGLES);else if(st.isLine){let _n=et.linewidth;_n===void 0&&(_n=1),Y.setLineWidth(_n*B()),st.isLineSegments?De.setMode(w.LINES):st.isLineLoop?De.setMode(w.LINE_LOOP):De.setMode(w.LINE_STRIP)}else st.isPoints?De.setMode(w.POINTS):st.isSprite&&De.setMode(w.TRIANGLES);if(st.isBatchedMesh)if(G.get("WEBGL_multi_draw"))De.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let _n=st._multiDrawStarts,Bt=st._multiDrawCounts,En=st._multiDrawCount,Te=It?M.get(It).bytesPerElement:1,Ds=k.get(et).currentProgram.getUniforms();for(let yn=0;yn<En;yn++)Ds.setValue(w,"_gl_DrawID",yn),De.render(_n[yn]/Te,Bt[yn])}else if(st.isInstancedMesh)De.renderInstances(zt,en,st.count);else if(ot.isInstancedBufferGeometry){let _n=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Bt=Math.min(ot.instanceCount,_n);De.renderInstances(zt,en,Bt)}else De.render(zt,en)};function gd(R,z,ot,et){F!==null&&R.isNodeMaterial&&F.setObject(et,R),Se===!0&&W.setState(R,ot,!1),R.transparent===!0&&R.side===Ne&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Ea(R,z,et),R.side=Jn,R.needsUpdate=!0,Ea(R,z,et),R.side=Ne):Ea(R,z,et)}this.compile=function(R,z,ot=null){ot===null&&(ot=R),F!==null&&F.renderStart(R,z,ot),T=H.get(ot),T.init(z),v.push(T),ot.traverseVisible(function(st){st.isLight&&st.layers.test(z.layers)&&(T.pushLight(st),st.castShadow&&T.pushShadow(st))}),R!==ot&&R.traverseVisible(function(st){st.isLight&&st.layers.test(z.layers)&&(T.pushLight(st),st.castShadow&&T.pushShadow(st))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),we=this.localClippingEnabled,Se=W.init(this.clippingPlanes,we),Se===!0&&W.setGlobalState(this.clippingPlanes,z),F!==null&&pt.render(T.state.shadowsArray,ot,z);let et=new Set;return R.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Tt=st.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let Et=Tt[Ut];gd(Et,ot,z,st),et.add(Et)}else gd(Tt,ot,z,st),et.add(Tt)}),T=v.pop(),F!==null&&F.renderEnd(),et},this.compileAsync=function(R,z,ot=null){let et=this.compile(R,z,ot);return new Promise(st=>{function Tt(){if(et.forEach(function(Ut){let It=k.get(Ut).currentProgram;(It===void 0||It.isReady())&&et.delete(Ut)}),et.size===0){st(R);return}setTimeout(Tt,10)}G.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let gh=null;function fg(R){gh&&gh(R)}function xd(){Ns.stop()}function _d(){Ns.start()}let Ns=new Pm;Ns.setAnimationLoop(fg),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(R){gh=R,yt.setAnimationLoop(R),R===null?Ns.stop():Ns.start()},yt.addEventListener("sessionstart",xd),yt.addEventListener("sessionend",_d),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(R,z);let ot=yt.enabled===!0&&yt.isPresenting===!0,et=L!==null&&(dt===null||ot)&&L.begin(C,dt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,z,dt),T=H.get(R,v.length),T.init(z),T.state.textureUnits=nt.getTextureUnits(),v.push(T),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ce.setFromArrayCamera(z):Yt.setFromProjectionMatrix(wt,$n,z.reversedDepth),we=this.localClippingEnabled,Se=W.init(this.clippingPlanes,we),A=ft.get(R,_.length),A.init(),_.push(A),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&xh(Ut,z,-1/0,C.sortObjects)}xh(R,z,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(At,Wt),ve=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ve&&N.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Se===!0&&W.beginShadows();let st=T.state.shadowsArray;if(pt.render(st,R,z),Se===!0&&W.endShadows(),(et&&L.hasRenderPass())===!1){let Ut=A.opaque,Et=A.transmissive;if(T.setupLights(),z.isArrayCamera){let It=z.cameras;if(Et.length>0)for(let Xt=0,se=It.length;Xt<se;Xt++){let xe=It[Xt];vd(Ut,Et,R,xe)}ve&&N.render(R);for(let Xt=0,se=It.length;Xt<se;Xt++){let xe=It[Xt];yd(A,R,xe,xe.viewport)}}else Et.length>0&&vd(Ut,Et,R,z),ve&&N.render(R),yd(A,R,z)}dt!==null&&tt===0&&(nt.updateMultisampleRenderTarget(dt),nt.updateRenderTargetMipmap(dt)),et&&L.end(C),R.isScene===!0&&R.onAfterRender(C,R,z),Mt.resetDefaultState(),$=-1,X=null,v.pop(),v.length>0?(T=v[v.length-1],nt.setTextureUnits(T.state.textureUnits),Se===!0&&W.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function xh(R,z,ot,et){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let Ut=z.isArrayCamera?Ce:Yt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){et&&re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);let Et=it.update(R),It=R.material;It.visible&&A.push(R,Et,It,ot,re.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ut=z.isArrayCamera?Ce:Yt;if(!R.frustumCulled||R.intersectsFrustum(Ut)){let Et=it.update(R),It=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),re.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),re.copy(Et.boundingSphere.center)),re.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Xt=Et.groups;for(let se=0,xe=Xt.length;se<xe;se++){let zt=Xt[se],_e=It[zt.materialIndex];_e&&_e.visible&&A.push(R,Et,_e,ot,re.z,zt,z)}}else It.visible&&A.push(R,Et,It,ot,re.z,null,z)}}}let Tt=R.children;for(let Ut=0,Et=Tt.length;Ut<Et;Ut++)xh(Tt[Ut],z,ot,et)}function yd(R,z,ot,et){let{opaque:st,transmissive:Tt,transparent:Ut}=R;T.setupLightsView(ot),Se===!0&&W.setGlobalState(C.clippingPlanes,ot),et&&Y.viewport(ht.copy(et)),st.length>0&&Ho(st,z,ot),Tt.length>0&&Ho(Tt,z,ot),Ut.length>0&&Ho(Ut,z,ot),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function vd(R,z,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[et.id]===void 0){let zt=G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[et.id]=new kn(1,1,{generateMipmaps:!0,type:zt?mi:Fn,minFilter:Dn,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[et.id],Ut=et.viewport||ht;Tt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),It=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(lt),St=C.getClearAlpha(),St<1&&C.setClearColor(16777215,.5),C.clear(),ve&&N.render(ot);let se=C.toneMapping;C.toneMapping=Ii;let xe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),T.setupLightsView(et),Se===!0&&W.setGlobalState(C.clippingPlanes,et),Ho(R,ot,et),nt.updateMultisampleRenderTarget(Tt),nt.updateRenderTargetMipmap(Tt),G.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let _e=0,en=z.length;_e<en;_e++){let Oe=z[_e],{object:De,geometry:_n,material:Bt,group:En}=Oe;if(Bt.side===Ne&&De.layers.test(et.layers)){let Te=Bt.side;Bt.side=gn,Bt.needsUpdate=!0,Md(De,ot,et,_n,Bt,En),Bt.side=Te,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(nt.updateMultisampleRenderTarget(Tt),nt.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,It,Xt),C.setClearColor(lt,St),xe!==void 0&&(et.viewport=xe),C.toneMapping=se}function Ho(R,z,ot){let et=z.isScene===!0?z.overrideMaterial:null;for(let st=0,Tt=R.length;st<Tt;st++){let Ut=R[st],{object:Et,geometry:It,group:Xt}=Ut,se=Ut.material;se.allowOverride===!0&&et!==null&&(se=et),Et.layers.test(ot.layers)&&Md(Et,z,ot,It,se,Xt)}}function Md(R,z,ot,et,st,Tt){F!==null&&st.isNodeMaterial&&F.setObject(R,st),R.onBeforeRender(C,z,ot,et,st,Tt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(C,z,ot,et,R,Tt),st.transparent===!0&&st.side===Ne&&st.forceSinglePass===!1?(st.side=gn,st.needsUpdate=!0,C.renderBufferDirect(ot,z,et,st,R,Tt),st.side=Jn,st.needsUpdate=!0,C.renderBufferDirect(ot,z,et,st,R,Tt),st.side=Ne):C.renderBufferDirect(ot,z,et,st,R,Tt),R.onAfterRender(C,z,ot,et,st,Tt)}function bd(R){let z=0;for(let ot of R)ot.texture!==null&&z++;return z}function Ea(R,z,ot){z.isScene!==!0&&(z=de);let et=k.get(R),st=T.state.lights,Tt=T.state.shadowsArray,Ut=st.state.version,Et=K.getParameters(R,st.state,Tt,z,ot,T.state.lightProbeGridArray),It=K.getProgramCacheKey(Et),Xt=et.programs;et.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,et.fog=z.fog;let se=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;et.envMap=E.get(R.envMap||et.environment,se),et.envMapRotation=et.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Pe),Xt=new Map,et.programs=Xt,et.programVariants=new Map);let xe=Xt.get(It);if(xe!==void 0){if(et.currentProgram===xe&&et.lightsStateVersion===Ut)return wd(R,Et),xe}else Et.uniforms=K.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,ot,Et),R.onBeforeCompile(Et,C),xe=K.acquireProgram(Et,It),Xt.set(It,xe),et.uniforms=Et.uniforms;let zt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=W.uniform),wd(R,Et),et.needsLights=gg(R),et.lightsStateVersion=Ut,et.needsLights&&(zt.ambientLightColor.value=st.state.ambient,zt.lightProbe.value=st.state.probe,zt.sunLights.value=st.state.sun,zt.sunLightShadows.value=st.state.sunShadow,zt.directionalLights.value=st.state.directional,zt.directionalLightShadows.value=st.state.directionalShadow,zt.spotLights.value=st.state.spot,zt.spotLightShadows.value=st.state.spotShadow,zt.rectAreaLights.value=st.state.rectArea,zt.ltc_1.value=st.state.rectAreaLTC1,zt.ltc_2.value=st.state.rectAreaLTC2,zt.pointLights.value=st.state.point,zt.pointLightShadows.value=st.state.pointShadow,zt.hemisphereLights.value=st.state.hemi,zt.sunShadowMatrix.value=st.state.sunShadowMatrix,zt.sunShadowCascade.value=st.state.sunShadowCascade,zt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,zt.spotLightMatrix.value=st.state.spotLightMatrix,zt.spotLightMap.value=st.state.spotLightMap,zt.pointShadowMatrix.value=st.state.pointShadowMatrix),et.numLightProbeGrids=bd(T.state.lightProbeGridArray),et.currentProgram=xe,et.uniformsList=null,xe}function dg(R,z,ot,et,st){let Tt=k.get(R),Ut=Tt.currentProgram.id+","+et+","+st,Et=Tt.programVariants.get(Ut);return Et===void 0?(Et=Ea(R,z,ot),Tt.programVariants.set(Ut,Et)):(Tt.currentProgram=Et,Tt.uniformsList=null,Tt.outputColorSpace=et,Tt.toneMapping=st),Et}function Sd(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function wd(R,z){let ot=k.get(R);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function pg(R,z,ot,et,st){z.isScene!==!0&&(z=de),nt.resetTextureUnits();let Tt=z.fog,Ut=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?z.environment:null,Et=dt===null?C.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:pe.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,Xt=E.get(et.envMap||Ut,It),se=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),zt=!!ot.morphAttributes.position,_e=!!ot.morphAttributes.normal,en=!!ot.morphAttributes.color,Oe=Ii;et.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Oe=C.toneMapping);let De=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,_n=De!==void 0?De.length:0,Bt=k.get(et),En=T.state.lights;if(Se===!0&&(we===!0||R!==X)){let Ve=R===X&&et.id===$;W.setState(et,R,Ve)}let Te=!1,Ds=!1;et.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==En.state.version||st.isBatchedMesh&&Bt.batching===!1||!st.isBatchedMesh&&Bt.batching===!0||st.isBatchedMesh&&Bt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Bt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Bt.instancing===!1||!st.isInstancedMesh&&Bt.instancing===!0||st.isSkinnedMesh&&Bt.skinning===!1||!st.isSkinnedMesh&&Bt.skinning===!0||st.isInstancedMesh&&Bt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Bt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Bt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Bt.instancingMorph===!1&&st.morphTexture!==null||Bt.envMap!==Xt||et.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==W.numPlanes||Bt.numIntersection!==W.numIntersection)||Bt.vertexAlphas!==se||Bt.vertexTangents!==xe||Bt.morphTargets!==zt||Bt.morphNormals!==_e||Bt.morphColors!==en||Bt.morphTargetsCount!==_n||Bt.numLightProbeGrids!==bd(T.state.lightProbeGridArray)?Te=!0:(Bt.outputColorSpace!==Et||Bt.toneMapping!==Oe)&&(Ds=!0):(Te=!0,Bt.__version=et.version);let yn=Bt.currentProgram;(Te===!0||Ds===!0)&&(yn=Ds===!0?dg(et,z,st,Et,Oe):Ea(et,z,st),F&&et.isNodeMaterial&&F.onUpdateProgram(et,yn,Bt));let Go=!1,os=!1,Fs=!1,be=yn.getUniforms(),pn=Bt.uniforms;if(Y.useProgram(yn.program)&&(Go=!0,os=!0,Fs=!0),et.id!==$&&($=et.id,os=!0),Go||X!==R){Y.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(w,"projectionMatrix",R.projectionMatrix),be.setValue(w,"viewMatrix",R.matrixWorldInverse);let hn=be.map.cameraPosition;hn!==void 0&&hn.setValue(w,ie.setFromMatrixPosition(R.matrixWorld)),V.logarithmicDepthBuffer&&be.setValue(w,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&be.setValue(w,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,os=!0,Fs=!0)}if(Bt.needsLights&&(En.state.sunShadowMap.length>0&&be.setValue(w,"sunShadowMap",En.state.sunShadowMap,nt),En.state.directionalShadowMap.length>0&&be.setValue(w,"directionalShadowMap",En.state.directionalShadowMap,nt),En.state.spotShadowMap.length>0&&be.setValue(w,"spotShadowMap",En.state.spotShadowMap,nt),En.state.pointShadowMap.length>0&&be.setValue(w,"pointShadowMap",En.state.pointShadowMap,nt)),st.isSkinnedMesh){be.setOptional(w,st,"bindMatrix"),be.setOptional(w,st,"bindMatrixInverse");let Ve=st.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),be.setValue(w,"boneTexture",Ve.boneTexture,nt))}st.isBatchedMesh&&(be.setOptional(w,st,"batchingTexture"),be.setValue(w,"batchingTexture",st._matricesTexture,nt),be.setOptional(w,st,"batchingIdTexture"),be.setValue(w,"batchingIdTexture",st._indirectTexture,nt),be.setOptional(w,st,"batchingColorTexture"),st._colorsTexture!==null&&be.setValue(w,"batchingColorTexture",st._colorsTexture,nt));let ai=ot.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&ct.update(st,ot,yn),(os||Bt.receiveShadow!==st.receiveShadow)&&(Bt.receiveShadow=st.receiveShadow,be.setValue(w,"receiveShadow",st.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=c1()),os){if(be.setValue(w,"toneMappingExposure",C.toneMappingExposure),Bt.needsLights&&mg(pn,Fs),Tt&&et.fog===!0&&rt.refreshFogUniforms(pn,Tt),rt.refreshMaterialUniforms(pn,et,_t,Dt,T.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ve=b,hn=0;for(let Oi of T.state.lightProbeGridArray)Oi.texture!==null&&(Ve.textures[hn]=Oi.texture,Ve.min[hn]=Oi.boundingBox.min,Ve.max[hn]=Oi.boundingBox.max,Ve.resolution[hn]=Oi.resolution,hn++);for(let Oi in Ve)Ve[Oi].length=hn;pn.probesSH.value=Ve.textures,pn.probesMin.value=Ve.min,pn.probesMax.value=Ve.max,pn.probesResolution.value=Ve.resolution}sa.upload(w,Sd(Bt),pn,nt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(sa.upload(w,Sd(Bt),pn,nt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&be.setValue(w,"center",st.center),be.setValue(w,"modelViewMatrix",st.modelViewMatrix),be.setValue(w,"normalMatrix",st.normalMatrix),be.setValue(w,"modelMatrix",st.matrixWorld),et.uniformsGroups!==void 0){let Ve=et.uniformsGroups;for(let hn=0,Oi=Ve.length;hn<Oi;hn++){let Td=Ve[hn];Gt.update(Td,yn),Gt.bind(Td,yn)}}return yn}function mg(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function gg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(R,z,ot){let et=k.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),k.get(R.texture).__webglTexture=z,k.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let ot=k.get(R);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,ot=0){dt=R,Q=z,tt=ot;let et=null,st=!1,Tt=!1;if(R){let Et=k.get(R);if(Et.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(w.FRAMEBUFFER,Et.__webglFramebuffer),ht.copy(R.viewport),bt.copy(R.scissor),Nt=R.scissorTest,Y.viewport(ht),Y.scissor(bt),Y.setScissorTest(Nt),$=-1;return}else if(Et.__webglFramebuffer===void 0)nt.setupRenderTarget(R);else if(Et.__hasExternalTextures)nt.rebindTextures(R,k.get(R.texture).__webglTexture,k.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let se=R.depthTexture;if(Et.__boundDepthTexture!==se){if(se!==null&&k.has(se)&&(R.width!==se.image.width||R.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Xt=k.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?et=Xt[z][ot]:et=Xt[z],st=!0):R.samples>0&&nt.useMultisampledRTT(R)===!1?et=k.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?et=Xt[ot]:et=Xt,ht.copy(R.viewport),bt.copy(R.scissor),Nt=R.scissorTest}else ht.copy(Ft).multiplyScalar(_t).floor(),bt.copy(oe).multiplyScalar(_t).floor(),Nt=Me;if(ot!==0&&(et=Z),Y.bindFramebuffer(w.FRAMEBUFFER,et)&&Y.drawBuffers(R,et),Y.viewport(ht),Y.scissor(bt),Y.setScissorTest(Nt),st){let Et=k.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,ot)}else if(Tt){let Et=z;for(let It=0;It<R.textures.length;It++){let Xt=k.get(R.textures[It]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+It,Xt.__webglTexture,ot,Et)}}else if(R!==null&&ot!==0){let Et=k.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Et.__webglTexture,ot)}$=-1};function Ed(R){let z=k.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=V.textureFormatReadable(R.format),z.__typeReadable=V.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,ot,et,st,Tt,Ut,Et=0){if(!(R&&R.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It){Y.bindFramebuffer(w.FRAMEBUFFER,It);try{let Xt=R.textures[Et],se=Xt.format,xe=Xt.type;R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et);let zt=Ed(Xt);if(zt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-et&&ot>=0&&ot<=R.height-st&&w.readPixels(z,ot,et,st,xt.convert(se),xt.convert(xe),Tt)}finally{let Xt=dt!==null?k.get(dt).__webglFramebuffer:null;Y.bindFramebuffer(w.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,z,ot,et,st,Tt,Ut,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut],Array.isArray(It)&&(It=It[0])),It)if(z>=0&&z<=R.width-et&&ot>=0&&ot<=R.height-st){Y.bindFramebuffer(w.FRAMEBUFFER,It);let Xt=R.textures[Et],se=Xt.format,xe=Xt.type;R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et);let zt=Ed(Xt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,_e),w.bufferData(w.PIXEL_PACK_BUFFER,Tt.byteLength,w.STREAM_READ),w.readPixels(z,ot,et,st,xt.convert(se),xt.convert(xe),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let en=dt!==null?k.get(dt).__webglFramebuffer:null;Y.bindFramebuffer(w.FRAMEBUFFER,en);let Oe=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await im(w,Oe,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,_e),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Tt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(_e),w.deleteSync(Oe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,ot=0){let et=Math.pow(2,-ot),st=Math.floor(R.image.width*et),Tt=Math.floor(R.image.height*et),Ut=z!==null?z.x:0,Et=z!==null?z.y:0;nt.setTexture2D(R,0),w.copyTexSubImage2D(w.TEXTURE_2D,ot,0,0,Ut,Et,st,Tt),Y.unbindTexture()},this.copyTextureToTexture=function(R,z,ot=null,et=null,st=0,Tt=0){let Ut,Et,It,Xt,se,xe,zt,_e,en,Oe=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(ot!==null)Ut=ot.max.x-ot.min.x,Et=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Xt=ot.min.x,se=ot.min.y,xe=ot.isBox3?ot.min.z:0;else{let be=Math.pow(2,-st);Ut=Math.floor(Oe.width*be),Et=Math.floor(Oe.height*be),R.isDataArrayTexture?It=Oe.depth:R.isData3DTexture?It=Math.floor(Oe.depth*be):It=1,Xt=0,se=0,xe=0}et!==null?(zt=et.x,_e=et.y,en=et.z):(zt=0,_e=0,en=0);let De=xt.convert(z.format),_n=xt.convert(z.type),Bt;z.isData3DTexture?(nt.setTexture3D(z,0),Bt=w.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(nt.setTexture2DArray(z,0),Bt=w.TEXTURE_2D_ARRAY):(nt.setTexture2D(z,0),Bt=w.TEXTURE_2D),Y.activeTexture(w.TEXTURE0),Y.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,z.flipY),Y.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Y.pixelStorei(w.UNPACK_ALIGNMENT,z.unpackAlignment);let En=Y.getParameter(w.UNPACK_ROW_LENGTH),Te=Y.getParameter(w.UNPACK_IMAGE_HEIGHT),Ds=Y.getParameter(w.UNPACK_SKIP_PIXELS),yn=Y.getParameter(w.UNPACK_SKIP_ROWS),Go=Y.getParameter(w.UNPACK_SKIP_IMAGES);Y.pixelStorei(w.UNPACK_ROW_LENGTH,Oe.width),Y.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Oe.height),Y.pixelStorei(w.UNPACK_SKIP_PIXELS,Xt),Y.pixelStorei(w.UNPACK_SKIP_ROWS,se),Y.pixelStorei(w.UNPACK_SKIP_IMAGES,xe);let os=R.isDataArrayTexture||R.isData3DTexture,Fs=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let be=k.get(R),pn=k.get(z),ai=k.get(be.__renderTarget),Ve=k.get(pn.__renderTarget);Y.bindFramebuffer(w.READ_FRAMEBUFFER,ai.__webglFramebuffer),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let hn=0;hn<It;hn++)os&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k.get(R).__webglTexture,st,xe+hn),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,k.get(z).__webglTexture,Tt,en+hn)),w.blitFramebuffer(Xt,se,Xt+Ut,se+Et,zt,_e,zt+Ut,_e+Et,w.DEPTH_BUFFER_BIT,w.NEAREST);Y.bindFramebuffer(w.READ_FRAMEBUFFER,null),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(st!==0||R.isRenderTargetTexture||k.has(R)){let be=k.get(R),pn=k.get(z);Y.bindFramebuffer(w.READ_FRAMEBUFFER,D),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,J);for(let ai=0;ai<It;ai++)os?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,be.__webglTexture,st,xe+ai):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,be.__webglTexture,st),Fs?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pn.__webglTexture,Tt,en+ai):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,pn.__webglTexture,Tt),st!==0?w.blitFramebuffer(Xt,se,Xt+Ut,se+Et,zt,_e,zt+Ut,_e+Et,w.COLOR_BUFFER_BIT,w.NEAREST):Fs?w.copyTexSubImage3D(Bt,Tt,zt,_e,en+ai,Xt,se,Ut,Et):w.copyTexSubImage2D(Bt,Tt,zt,_e,Xt,se,Ut,Et);Y.bindFramebuffer(w.READ_FRAMEBUFFER,null),Y.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Fs?R.isDataTexture||R.isData3DTexture?w.texSubImage3D(Bt,Tt,zt,_e,en,Ut,Et,It,De,_n,Oe.data):z.isCompressedArrayTexture?w.compressedTexSubImage3D(Bt,Tt,zt,_e,en,Ut,Et,It,De,Oe.data):w.texSubImage3D(Bt,Tt,zt,_e,en,Ut,Et,It,De,_n,Oe):R.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Tt,zt,_e,Ut,Et,De,_n,Oe.data):R.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Tt,zt,_e,Oe.width,Oe.height,De,Oe.data):w.texSubImage2D(w.TEXTURE_2D,Tt,zt,_e,Ut,Et,De,_n,Oe);Y.pixelStorei(w.UNPACK_ROW_LENGTH,En),Y.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Te),Y.pixelStorei(w.UNPACK_SKIP_PIXELS,Ds),Y.pixelStorei(w.UNPACK_SKIP_ROWS,yn),Y.pixelStorei(w.UNPACK_SKIP_IMAGES,Go),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&w.generateMipmap(Bt),Y.unbindTexture()},this.initRenderTarget=function(R){k.get(R).__webglFramebuffer===void 0&&nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?nt.setTextureCube(R,0):R.isData3DTexture?nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?nt.setTexture2DArray(R,0):nt.setTexture2D(R,0),Y.unbindTexture()},this.resetState=function(){Q=0,tt=0,dt=null,Y.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Zu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let g=Hm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Hm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function $u(i,t){if(t===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===ia||t===po){let e=i.getIndex();if(e===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===ia)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function Gm(i){let t=new Map,e=new Map,n=i.clone();return Vm(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)Vm(i.children[n],t.children[n],e)}var kc=class extends Pi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new Hc(e,me.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Hc(e,me.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new _f(e)})}load(t,e,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ts.extractUrlBase(t);a=ts.resolveURL(c,this.path)}else a=ts.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Zr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Km){try{a[me.KHR_BINARY_GLTF]=new yf(t)}catch(u){s&&s(u);return}r=JSON.parse(a[me.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case me.KHR_MATERIALS_UNLIT:a[u]=new ef;break;case me.KHR_DRACO_MESH_COMPRESSION:a[u]=new vf(r,this.dracoLoader);break;case me.KHR_TEXTURE_TRANSFORM:a[u]=new Mf;break;case me.KHR_MESH_QUANTIZATION:a[u]=new bf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function h1(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function We(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var me={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},tf=class{constructor(t){this.parser=t,this.name=me.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new Lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],An);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new er(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new to(h),c.distance=u;break;case"spot":c=new Qa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}},ef=class{constructor(){this.name=me.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(t,e,n){let s=[];t.color=new Lt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],An),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,qe))}return Promise.all(s)}},nf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(r,r)}return Promise.all(s)}},rf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},af=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_DISPERSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},of=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},lf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SHEEN}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new Lt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],An)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,qe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},hf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_VOLUME}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new Lt().setRGB(r[0],r[1],r[2],An),Promise.all(s)}},uf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_IOR}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ff=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_SPECULAR}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new Lt().setRGB(r[0],r[1],r[2],An),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,qe)),Promise.all(s)}},df=class{constructor(t){this.parser=t,this.name=me.EXT_MATERIALS_BUMP}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},pf=class{constructor(t){this.parser=t,this.name=me.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return We(this.parser,t,this.name)!==null?mn:null}extendMaterialParams(t,e){let n=We(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},mf=class{constructor(t){this.parser=t,this.name=me.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},gf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},xf=class{constructor(t){this.parser=t,this.name=me.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(t,a.source,l)}},Hc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},_f=class{constructor(t){this.name=me.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Vt,p=new O,m=new He,y=new O(1,1,1),S=new Ln(g.geometry,g.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),S.setMatrixAt(A,x.compose(p,m,y));let b=null;for(let A in l)if(A==="_COLOR_0"){let T=l[A];S.instanceColor=new Gn(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let _=S.geometry;b=new ue,b.name=_.name;for(let v in _.attributes)b.setAttribute(v,_.attributes[v]);for(let v in _.morphAttributes)b.morphAttributes[v]=_.morphAttributes[v];_.index!==null&&b.setIndex(_.index),b.morphTargetsRelative=_.morphTargetsRelative;for(let v of _.groups)b.addGroup(v.start,v.count,v.materialIndex);_.boundingBox!==null&&(b.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(b.boundingSphere=_.boundingSphere.clone()),b.drawRange.start=_.drawRange.start,b.drawRange.count=_.drawRange.count,b.userData=Object.assign({},_.userData),S.geometry=b}let T=l[A];b.setAttribute(A,new Gn(T.array,T.itemSize,T.normalized))}Ae.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Km="glTF",yo=12,Wm={JSON:1313821514,BIN:5130562},yf=class{constructor(t){this.name=me.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-yo,r=new DataView(t,yo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Wm.JSON){let c=new Uint8Array(t,yo+a,o);this.content=n.decode(c)}else if(l===Wm.BIN){let c=yo+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=me.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=wf[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=wf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[t.attributes[h]],d=oa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},o,c,An,f)})})}},Mf=class{constructor(){this.name=me.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},bf=class{constructor(){this.name=me.KHR_MESH_QUANTIZATION}},Gc=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,p=-2*d+3*f,m=d-f,y=1-p,S=m-f+u;for(let b=0;b!==o;b++){let A=a[x+b+o],T=a[x+b+l]*h,_=a[g+b+o],v=a[g+b]*h;r[b]=y*A+S*T+p*_+m*v}return r}},u1=new He,Sf=class extends Gc{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return u1.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:$e,9729:Je,9984:Kl,9985:ea,9986:ar,9987:Dn},qm={33071:Pn,33648:Br,10497:di},Ju={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f1={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},ju={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function hr(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Fi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function p1(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function m1(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function g1(i){let t,e=i.extensions&&i.extensions[me.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Qu(e.attributes):t=i.indices+":"+Qu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Qu(i.targets[n]);return t}function Qu(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function x1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _1=new Vt,Tf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new h1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new no(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return hr(r,o,s),Fi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[me.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ts.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ju[s.type],o=oa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ee(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ju[s.type],c=oa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,S=e.cache.get(y);S||(x=new c(o,m*d,s.count*d/h),S=new qr(x,d/h),e.cache.add(y,S)),p=new Yr(S,l,f%d/h,g)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),p=new ee(x,l,g);if(s.sparse!==void 0){let m=Ju.SCALAR,y=oa[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new y(a[1],S,s.sparse.count*m),T=new c(a[2],b,s.sparse.count*l);o!==null&&(p=new ee(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,v=A.length;_<v;_++){let L=A[_];if(p.setX(L,T[_*l]),l>=2&&p.setY(L,T[_*l+1]),l>=3&&p.setZ(L,T[_*l+2]),l>=4&&p.setW(L,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){let s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Xm[f.magFilter]||Je,h.minFilter=Xm[f.minFilter]||Dn,h.wrapS=qm[f.wrapS]||di,h.wrapT=qm[f.wrapT]||di,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$e&&h.minFilter!==Je,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let a=s.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){e.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let x=d;e.isImageBitmapLoader===!0&&(x=function(p){let m=new an(p);m.needsUpdate=!0,d(m)}),e.load(ts.resolveURL(f,r.path),x,void 0,g)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Fi(f,a),f.userData.mimeType=a.mimeType||x1(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[me.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[me.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[me.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Kr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _s,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ae}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],a,o={},l=r.extensions||{},c=[];if(l[me.KHR_MATERIALS_UNLIT]){let u=s[me.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Lt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],An),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,qe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Ne);let h=r.alphaMode||ju.OPAQUE;if(h===ju.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ju.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==dn&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==dn&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==dn){let u=r.emissiveFactor;o.emissive=new Lt().setRGB(u[0],u[1],u[2],An)}return r.emissiveTexture!==void 0&&a!==dn&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,qe)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Fi(u,r),e.associations.set(u,{materials:t}),r.extensions&&hr(s,u,r),u})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[me.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Ym(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=g1(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[me.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ym(new ue,c,e),c.mode===Qn.TRIANGLE_STRIP?f=f.then(d=>$u(d,po)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(d=>$u(d,ia))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?d1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=a[d],m,y=c[d];if(p.mode===Qn.TRIANGLES||p.mode===Qn.TRIANGLE_STRIP||p.mode===Qn.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&b?new qi(x,y):new jt(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Qn.LINES)m=new Ys(x,y);else if(p.mode===Qn.LINE_STRIP)m=new qs(x,y);else if(p.mode===Qn.LINE_LOOP)m=new Va(x,y);else if(p.mode===Qn.POINTS)m=new Ks(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&m1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Fi(m,r),p.extensions&&hr(s,m,p),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&hr(s,u[0],r),u[0];let f=new ke;r.extensions&&hr(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new rn(Dc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new tr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Fi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Vt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Yi(o,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let S=0,b=f.length;S<b;S++){let A=f[S],T=d[S],_=g[S],v=x[S],L=p[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,T,_,v,L);if(C)for(let I=0;I<C.length;I++)m.push(C[I])}let y=new $a(r,void 0,m);return Fi(y,s),y})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,_1)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new O().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ri:c.length>1?h=new ke:c.length===1?h=c[0]:h=new Ae,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Fi(h,r),r.extensions&&hr(n,h,r),r.matrix!==void 0){let u=new Vt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new ke;n.name&&(r.name=s.createUniqueName(n.name)),Fi(r,n),n.extensions&&hr(e,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Gm(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ss[r.path]===Ss.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(Ss[r.path]){case Ss.weights:h=Ji;break;case Ss.rotation:h=ji;break;case Ss.translation:case Ss.scale:h=Ms;break;default:n.itemSize===1?h=Ji:h=Ms;break}let u=s.interpolation!==void 0?f1[s.interpolation]:Vs,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new h(l[d]+"."+Ss[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Ef(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof ji?Sf:Gc;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y1(i,t,e){let n=t.attributes,s=new Hn;if(n.POSITION!==void 0){let o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){let h=Ef(oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new O,l=new O;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Ef(oa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Ym(i,t,e){let n=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=wf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(t.indices!==void 0&&!i.index){let a=e.getDependency("accessor",t.indices).then(function(o){i.setIndex(o)});s.push(a)}return pe.workingColorSpace!==An&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Fi(i,t),y1(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?p1(i,t.targets,e):i})}var gt=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,Qt=(i,t,e)=>{let n=gt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ws(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var la=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function v1(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ht(Ht(la(e,n),la(e+1,n),a),Ht(la(e,n+1),la(e+1,n+1),a),o)}function Xn(i,t,e=4){let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*v1(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r}var ti=2450,Un=700,ye=ti/Un,Ot=ti/2,Wn=-2.2,Zt={x:-165,z:222,w:120,d:84},qn={x:126,z:233,w:146,d:134},ca={x:325,z:190,r:78},fr={x:885,z:45,r:285,h:25},Qe={x:905,z:-32,w:190,d:124,t:10.5},Cn={x:0,z:458,w:590,d:62},ze={x:985,z:128,r:46,y:18.6},Qm=(i,t)=>Math.max(Math.abs(i-Qe.x)-Qe.w/2,Math.abs(t-Qe.z)-Qe.d/2)+(Xn(i/26+4,t/26,2)-.5)*13,t0=(i,t)=>Math.abs(i-Qe.x)<110&&Math.abs(t-Qe.z)<76&&Qm(i,t)<3;function Af(i,t){let e=Math.hypot(i,t),n=(Xn(i/150,t/150,3)-.5)*13+3,s=122*Math.exp(-(((i-20)/225)**2+((t+335)/180)**2));n+=s+(Xn(i/70+40,t/70,3)-.5)*s*.22;let r=Qt(470,690,e+(Xn(i/120+9,t/120,2)-.5)*120),a=Math.hypot((i-fr.x)/1.02,(t-fr.z)/1)+(Xn(i/110+21,t/110+5,2)-.5)*90,o=1-Qt(fr.r*.92,fr.r*1.3,a);if(n+=r*(95+Xn(i/95+3,t/95,4)*175)*(1-o),o>0&&(n=Ht(n,fr.h+(Xn(i/130+7,t/130+3,3)-.5)*15,o)),o>.5){let c=Math.hypot(i-ze.x,(t-ze.z)/1.1)+(Xn(i/30,t/30+8,2)-.5)*16;n=Ht(ze.y-6,n,Qt(ze.r*.55,ze.r*1.3,c))}let l=Math.hypot((i-ca.x)/1.15,t-ca.z)+(Xn(i/40,t/40,2)-.5)*26;return n=Ht(-8,n,Qt(ca.r*.55,ca.r*1.25,l)),n}var M1=[{id:"tal",w:8,closed:!0,type:"asphalt",p:[[-40,150],[60,165],[150,130],[225,70],[330,60],[430,110],[455,200],[420,290],[320,320],[200,300],[110,330],[0,370],[-130,360],[-250,320],[-330,250],[-350,150],[-300,60],[-210,40],[-130,90]]},{id:"pass",w:7.2,type:"asphalt",p:[[-210,40],[-232,-20],[-190,-80],[-90,-95],[20,-88],[95,-105],[105,-150],[35,-172],[-80,-165],[-160,-185],[-165,-235],[-85,-257],[20,-245],[88,-275],[75,-325],[15,-350],[35,-400],[120,-410],[195,-365],[235,-295],[215,-225],[262,-165],[325,-115],[300,-50],[252,10],[225,70]]},{id:"gasse",w:6,type:"asphalt",p:[[5,158],[12,205],[40,250],[20,310],[0,370]]},{id:"zufahrt",w:6,type:"asphalt",p:[[-130,90],[-150,130],[-162,185]]},{id:"schotter",w:4.6,type:"gravel",p:[[-350,150],[-395,60],[-385,-40],[-330,-120],[-310,-210],[-235,-295],[-130,-325],[-50,-322],[15,-350]]},{id:"kart",w:9,closed:!0,type:"asphalt",kerb:!0,step:2,name:"Kartbahn",p:[[112,183],[150,180],[180,190],[186,210],[166,224],[130,214],[112,228],[128,246],[166,242],[186,258],[172,284],[126,290],[90,280],[92,252],[78,228],[72,200]]},{id:"kartzu",w:5.5,type:"asphalt",p:[[30,229],[52,222],[76,220]]},{id:"cross",w:8,closed:!0,type:"dirt",step:1,name:"Crossstrecke",p:[[-120,-62],[-60,-62],[0,-58],[60,-60],[120,-62],[168,-56],[196,-36],[194,-8],[170,4],[125,-8],[80,-26],[40,-30],[6,-22],[-8,-4],[12,16],[60,16],[110,22],[150,34],[176,50],[140,64],[80,62],[20,60],[-40,52],[-92,46],[-138,34],[-164,6],[-158,-30]]},{id:"crosszu",w:4.6,type:"gravel",p:[[-130,90],[-118,66],[-98,50]]},{id:"seeweg",w:4.2,type:"gravel",p:[[225,70],[215,140],[200,200],[215,260],[200,300]]},{id:"ring",w:7.4,closed:!0,type:"asphalt",name:"Osttal",p:[[757,142],[800,212],[885,248],[985,226],[1052,160],[1072,60],[1040,-50],[960,-122],[860,-134],[772,-88],[728,-8],[727,75]]},{id:"tunnel",w:8,type:"asphalt",lin:!0,tun:1,p:[[455,200],[482,196],[520,182],[570,168],[620,160],[670,158],[715,152],[757,142]]},{id:"dorf",w:6,type:"asphalt",p:[[727,75],[775,62],[830,72],[880,96],[915,150],[920,200],[930,242]]},{id:"hoch",w:7,type:"asphalt",sm:40,mx:.2,tun:1,p:[[860,-134],[838,-182],[780,-205],[712,-198],[655,-232],[662,-290],[712,-330],[690,-382],[618,-392],[560,-352],[505,-322],[452,-346],[395,-382],[335,-384],[288,-346],[264,-310],[235,-295]]},{id:"bruchzu",w:5.4,type:"gravel",p:[[960,-122],[955,-94],[928,-62],[890,-44],[856,-26]]},{id:"feldzu",w:6,type:"asphalt",p:[[0,370],[4,402],[0,446]]},{id:"feld",w:24,type:"asphalt",lin:!0,cw:34,name:"Flugplatz",p:[[-275,458],[0,458],[275,458]]},{id:"wald",w:3.6,type:"gravel",p:[[-395,60],[-438,78],[-462,20],[-440,-30],[-470,-86],[-436,-134],[-458,-190],[-408,-222],[-392,-272],[-340,-262],[-310,-210]]}],b1=[[-205,238,90,"L"],[-140,206,270,"L"],[-178,252,90,"S"],[-135,245,270,"S"],[-60,345,100,"S",1],[-262,-95,10,"L"],[-268,240,150,"L"],[-20,-300,170,"L"],[60,-205,180,"S"],[-285,180,60,"L"],[270,-20,160,"S"],[270,35,270,"L"],[868,-60,90,"XL"],[940,-4,270,"XL"],[905,12,90,"L"],[846,-16,100,"L"],[972,-42,180,"S"],[760,20,350,"L"]],S1={S:{L:4.5,W:3.4,H:1.15},L:{L:8,W:4.4,H:2.5},XL:{L:12,W:6.6,H:3.75}};function w1(i,t,e=3){let n=new Ka(i.map(o=>new O(o[0],0,o[1])),t,"centripetal"),s=n.getLength();n.arcLengthDivisions=600,n.updateArcLengths();let r=Math.round(s/e),a=[];for(let o=0;o<(t?r:r+1);o++){let l=n.getPointAt(o/r);a.push({x:l.x,z:l.z,h:0})}return{s:a,len:s,step:s/r}}var ur=10,Zm=Math.ceil(ti/ur),Xc=class{constructor(){this.roads=[];for(let t of M1)this.roads.push({...t,...w1(this.square(t),t.closed,t.step)});this.joins(),this.hashGrid=new Map,this.kartH=Af(qn.x,qn.z)*.4+2.2,this.parkH=Af(Zt.x,Zt.z)*.5+1.5,this.feldH=4.6,this.bruchH=fr.h-Qe.t,this.profile(),this.carve(),this.under(),this.index(),this.ramps=b1.map(([t,e,n,s,r])=>{let a=-n*Math.PI/180,o=S1[s],l=-Math.sin(a),c=-Math.cos(a),h=this.ground(t-l*o.L/2,e-c*o.L/2,!0).h,u=this.ground(t+l*o.L/2,e+c*o.L/2,!0).h;return{x:t,z:e,yaw:a,t:s,...o,fx:l,fz:c,a:h,b:u}}),this.circles=[],this.boxes=[],this.cgrid=new Map}square(t){if(!["tunnel","hoch","dorf","bruchzu","feldzu","wald"].includes(t.id))return t.p;let e=t.p.map(n=>[...n]);for(let n of[0,1]){n&&e.reverse();let s=this.parent(e[0][0],e[0][1]);if(s){let{o:r,i:a}=s,o=r.s,l=o.length,c=o[a],h=o[(a+l-1)%l],u=o[(a+1)%l],f=Math.hypot(u.x-h.x,u.z-h.z),d=-(u.z-h.z)/f,g=(u.x-h.x)/f,x=1;for(;x<e.length-2&&Math.hypot(e[x][0]-c.x,e[x][1]-c.z)<30;)x++;(e[x][0]-c.x)*d+(e[x][1]-c.z)*g<0&&(d=-d,g=-g),e=[[c.x,c.z],[c.x+d*11,c.z+g*11],[c.x+d*22,c.z+g*22],...e.slice(x)]}n&&e.reverse()}return e}parent(t,e,n){let s=8,r=null;for(let a of this.roads)a!==n&&a.s.forEach((o,l)=>{let c=Math.hypot(o.x-t,o.z-e);c<s&&(a.closed||l>3&&l<a.s.length-4)&&(s=c,r={o:a,i:l})});return r}joins(){this.J=[];for(let t of this.roads)if(!t.closed)for(let e of[0,1]){let n=t.s,s=n[e?n.length-1:0],r=this.parent(s.x,s.z,t);r&&r.o.type!=="dirt"&&this.J.push({r:t,e,o:r.o,i:r.i})}}flat(t,e){let n=e.length;for(let s of this.J){if(s.o!==t)continue;let r=e[s.i],a=e.slice();for(let o=0;o<n;o++){let l=Math.abs(o-s.i);t.closed&&(l=Math.min(l,n-l));let c=l*t.step;c<60&&(a[o]=Ht(r+(e[o]-r)*.25,e[o],Qt(8,60,c)))}for(let o=0;o<n;o++)e[o]=a[o]}}mouths(){for(let t of this.J){let e=t.e?[...t.r.s].reverse():t.r.s,n=t.o.s[t.i],s=e[Math.min(e.length-1,Math.round(9/t.r.step))],r=Math.hypot(s.x-e[0].x,s.z-e[0].z),a=(s.x-e[0].x)/r,o=(s.z-e[0].z)/r,l=-n.dz,c=n.dx;l*a+c*o<0&&(l=-l,c=-c),Object.assign(t,{x:e[0].x,z:e[0].z,q:n,ux:a,uz:o,vx:-o,vz:a,un:a*l+o*c,vn:-o*l+a*c,nx:l,nz:c,s:e,st:t.r.step,hw:t.r.w/2,D0:t.o.w/2-.42,R:t.r.type==="asphalt"?7:0});let h=t.o.s,u=h.length;t.plane=(f,d)=>{let g=gt(((f-n.x)*n.dx+(d-n.z)*n.dz)/t.o.step,-9,9),x=Math.floor(g),p=m=>h[t.o.closed?(t.i+m+u)%u:gt(t.i+m,0,u-1)].h;return Ht(p(x),p(x+1),g-x)},t.w=(f,d)=>Qt(0,15,Math.abs((f-n.x)*l+(d-n.z)*c)-t.o.w/2-1);for(let f=0;f<Math.min(e.length,34/t.st);f++)e[f].j||(e[f].j=t)}}side(t,e,n,s){return t.j?Ht(t.j.plane(e,n),s,t.j.w(e,n)):s}mouth(t,e,n){let s=e-t.x,r=n-t.z;if(s*s+r*r>420)return null;let a=s*t.ux+r*t.uz,o=s*t.vx+r*t.vz,l=a-(t.D0-o*t.vn)/t.un;return l<0||l>9?null:Math.abs(o)<t.hw+this.flare(t,l)?l:null}flare(t,e){let n=gt(1-e/t.R,0,1);return t.R?t.R*(1-Math.sqrt(1-n*n))*.9:0}mouthH(t,e,n){let s=gt((e-t.x)*t.ux+(n-t.z)*t.uz,0,30)/t.st,r=Math.min(t.s.length-2,s|0);return Ht(t.plane(e,n),Ht(t.s[r].h,t.s[r+1].h,Math.min(1,s-r)),t.w(e,n))}roadH0(t,e){let n=this.roadH1(t,e),s=Math.max(Math.abs(t-Cn.x)-Cn.w/2,Math.abs(e-Cn.z)-Cn.d/2);if(s<46&&(n=Ht(this.feldH,n,Qt(2,46,s))),Math.abs(t-Qe.x)<140&&Math.abs(e-Qe.z)<106){let r=-Qm(t,e);if(r>-4){let a=r/13,o=Math.floor(a),l=gt(o+Qt(.52,.98,a-o),0,3);n=Ht(n,fr.h-Qe.t*l/3,Qt(-4,1,r))}}return n}roadH1(t,e){let n=Math.max(Math.abs(t-Zt.x)-Zt.w/2,Math.abs(e-Zt.z)-Zt.d/2),s=Math.max(Math.abs(t-qn.x)-qn.w/2,Math.abs(e-qn.z)-qn.d/2),r=Af(t,e);return s<26&&(r=Ht(this.kartH+Math.sin(t*.03)*.7+Math.cos(e*.04)*.5,r,Qt(0,26,s))),Ht(this.parkH,r,Qt(4,34,n))}profile(){let t=[];for(let e of this.roads){let n=e.s,s=n.length,r=n.map(o=>Math.max(this.roadH0(o.x,o.z),Wn+2.2)),a=o=>e.closed?r[(o+s)%s]:r[gt(o,0,s-1)];for(let o=0;o<3;o++){let l=Math.round((e.sm||(e.type==="gravel"?12:e.type==="dirt"?16:24))/e.step);r=r.map((c,h)=>{let u=0;for(let f=-l;f<=l;f++)u+=a(h+f);return u/(2*l+1)})}if(e.mx)for(let o=0;o<4;o++){let l=e.mx*e.step,c=r.slice(),h=r.slice();for(let u=1;u<s;u++)c[u]=gt(c[u],c[u-1]-l,c[u-1]+l);for(let u=s-2;u>=0;u--)h[u]=gt(h[u],h[u+1]-l,h[u+1]+l);r=c.map((u,f)=>{let d=f/(s-1);return u*(1-d)+h[f]*d}),r=r.map((u,f)=>{let d=0;for(let g=-8;g<=8;g++)d+=a(f+g);return d/17})}if(this.flat(e,r),e.lin){let o=h=>{let u=1e9,f=r[h];for(let d of t)for(let g of d.s){let x=Math.hypot(g.x-n[h].x,g.z-n[h].z);x<u&&(u=x,f=g.h)}return u<8?f:e.id==="feld"?this.feldH:r[h]},l=o(0),c=o(s-1);r=r.map((h,u)=>Ht(l,c,e.id==="feld"?u/(s-1):Qt(0,1,u/(s-1))))}if(!e.closed)for(let o of[0,s-1]){let l=1e9,c=null;for(let h of t)for(let u of h.s){let f=Math.hypot(u.x-n[o].x,u.z-n[o].z);f<l&&(l=f,c=u.h)}if(l<8){let h=3/e.step,u=c-r[o];for(let f=0;f<s;f++)r[f]+=u*(1-Qt(3*h,34*h,Math.abs(f-o)))}}if(n.forEach((o,l)=>{o.h=r[l];let c=n[e.closed?(l+s-1)%s:Math.max(0,l-1)],h=n[e.closed?(l+1)%s:Math.min(s-1,l+1)],u=Math.hypot(h.x-c.x,h.z-c.z);o.dx=(h.x-c.x)/u,o.dz=(h.z-c.z)/u,o.hb=o.h}),e.tun){let o=n.map(l=>this.roadH0(l.x,l.z)-l.h);e.tuns=[];for(let l=0;l<s;l++)if(o[l]>10){let c=l;for(;c+1<s&&(o[c+1]>8.5||o[c+2]>10);)c++;(c-l)*e.step>24&&e.tuns.push([l,c]),l=c}n.forEach((l,c)=>{let h=e.tuns.some(([u,f])=>c>=u-1&&c<=f+1);l.cw=h?12:gt(26+Math.max(0,o[c])*.4,26,38),l.tu=e.tuns.some(([u,f])=>c>=u&&c<=f)})}e.type==="dirt"&&this.jumps(e),n.forEach((o,l)=>{let c=n[e.closed?(l+s-1)%s:Math.max(0,l-1)],h=n[e.closed?(l+1)%s:Math.min(s-1,l+1)];o.sl=(h.h-c.h)/(2*e.step)}),t.push(e)}this.mouths()}jumps(t){let e=t.s,n=e.length,s=c=>{let h=e[c%n],u=e[(c+9)%n];return Math.abs(h.dx*u.dz-h.dz*u.dx)},r=(c,h,u)=>{for(let f=0;f<=h;f++){let d=e[(c+f)%n];d.h=d.hb+Math.max(d.h-d.hb,u(f))}},a=c=>c*c*(3-2*c),o=[[26,c=>1.75*a(gt(c/7,0,1))*a(gt((26-c)/11,0,1))],[30,c=>c<4||c>28?0:.42*Math.sin((c-4)/24*Math.PI*10-1.57)+.42],[24,c=>1.35*Math.max(a(gt(c/5,0,1))*a(gt((9-c)/4,0,1)),a(gt((c-13)/4,0,1))*a(gt((24-c)/6,0,1)))],[20,c=>1.1*Math.sin(Math.PI*c/20)**2],[30,c=>2.2*a(gt(c/8,0,1))*a(gt((30-c)/13,0,1))],[38,c=>2.6*Math.max(a(gt(c/7,0,1))*a(gt((11-c)/3,0,1)),a(gt((c-21)/4,0,1))*a(gt((38-c)/11,0,1)))],[44,c=>c<4||c>40?0:.55*Math.sin((c-4)/36*Math.PI*12-1.57)+.55],[32,c=>Math.max(1.5*a(gt(c/6,0,1))*a(gt((10-c)/3,0,1)),1.9*a(gt((c-13)/3,0,1))*a(gt((32-c)/10,0,1)))]],l=0;t.feat=[];for(let c=14;c<n-30;){let h=o[l%o.length][0],u=!0;for(let f=-6;f<h+4;f++)s(c+f+n)>.3&&(u=!1);u?(r(c,h,o[l%o.length][1]),t.feat.push(c),l++,c+=h+14):c+=3}}carve(){let t=Un+1,e=this.H=new Float32Array(t*t),n=this.D=new Float32Array(t*t).fill(99),s=new Float32Array(t*t),r=new Float32Array(t*t).fill(26),a=this.TU=new Uint8Array(t*t);for(let l=0;l<t;l++)for(let c=0;c<t;c++)e[l*t+c]=this.roadH0(c*ye-Ot,l*ye-Ot);this.H0=e.slice();let o=38;for(let l of this.roads)for(let c of l.s){let h=Math.max(0,Math.ceil((c.x-o+Ot)/ye)),u=Math.min(Un,Math.floor((c.x+o+Ot)/ye)),f=Math.max(0,Math.ceil((c.z-o+Ot)/ye)),d=Math.min(Un,Math.floor((c.z+o+Ot)/ye));for(let g=f;g<=d;g++)for(let x=h;x<=u;x++){let p=x*ye-Ot-c.x,m=g*ye-Ot-c.z,y=Math.hypot(p,m)-l.w/2,S=g*t+x;y<n[S]&&(n[S]=y,s[S]=c.hb,r[S]=c.cw||l.cw||26,a[S]=c.tu?1:0)}}for(let l=0;l<t;l++)for(let c=0;c<t;c++)Math.abs(c*ye-Ot-Zt.x)<Zt.w/2+ye&&Math.abs(l*ye-Ot-Zt.z)<Zt.d/2+ye&&(e[l*t+c]=this.parkH-.16);for(let l=0;l<e.length;l++)n[l]<30&&(e[l]=Ht(s[l]-.2,e[l],Qt(r[l]<20?2.5:4.5,r[l],n[l])));for(let l of this.roads){let c=l.s,h=c.length,u=l.w/2+ye*1.25;for(let f=0;f<h;f++){let d=c[f],g=c[l.closed?(f+h-1)%h:Math.max(0,f-1)],x=c[l.closed?(f+1)%h:Math.min(h-1,f+1)],p=(x.hb-g.hb)/(2*l.step);for(let m=Math.ceil((d.z-u+Ot)/ye);m<=(d.z+u+Ot)/ye;m++)for(let y=Math.ceil((d.x-u+Ot)/ye);y<=(d.x+u+Ot)/ye;y++){let S=y*ye-Ot-d.x,b=m*ye-Ot-d.z,A=S*d.dx+b*d.dz;if(S*S+b*b>u*u||Math.abs(A)>l.step+.6)continue;let T=m*t+y,_=d.hb+p*A-.2;e[T]>_&&(e[T]=_)}}}}under(){let t=Un+1;for(let e of this.J)for(let n=Math.ceil((e.z-22+Ot)/ye);n<=(e.z+22+Ot)/ye;n++)for(let s=Math.ceil((e.x-22+Ot)/ye);s<=(e.x+22+Ot)/ye;s++){let r=s*ye-Ot,a=n*ye-Ot,o=(r-e.x)*e.ux+(a-e.z)*e.uz,l=Math.abs((r-e.x)*e.vx+(a-e.z)*e.vz),c=Math.abs((r-e.q.x)*e.nx+(a-e.q.z)*e.nz);if(o>0&&o<22&&l<e.hw+11||c<e.o.w/2+4&&l<18){let h=n*t+s,u=this.mouthH(e,r,a)-.22;this.H[h]>u?this.H[h]=u:l<e.hw+8&&o<14&&(this.H[h]=Math.max(this.H[h],u-.25))}}}index(){this.roads.forEach((t,e)=>{let n=t.s.length,s=t.closed?n:n-1;for(let r=0;r<s;r++){let a=t.s[r],o=t.s[(r+1)%n],l=t.w/2+3;for(let c=Math.floor((Math.min(a.z,o.z)-l+Ot)/ur);c<=Math.floor((Math.max(a.z,o.z)+l+Ot)/ur);c++)for(let h=Math.floor((Math.min(a.x,o.x)-l+Ot)/ur);h<=Math.floor((Math.max(a.x,o.x)+l+Ot)/ur);h++){let u=c*Zm+h,f=this.hashGrid.get(u);f||this.hashGrid.set(u,f=[]),f.push([e,r])}}})}terrain(t,e){let n=gt((t+Ot)/ye,0,Un-.001),s=gt((e+Ot)/ye,0,Un-.001),r=n|0,a=s|0,o=n-r,l=s-a,c=Un+1,h=this.H,u=a*c+r;return o+l<1?h[u]+(h[u+1]-h[u])*o+(h[u+c]-h[u])*l:h[u+c+1]+(h[u+c]-h[u+c+1])*(1-o)+(h[u+1]-h[u+c+1])*(1-l)}top(t,e){let n=this.H;this.H=this.H0;let s=this.terrain(t,e);return this.H=n,s}tunnelAt(t,e){let n=null,s=1e9;for(let r of this.roads)for(let[a,o]of r.tuns||[])for(let l=a;l<=o;l++){let c=r.s[l],h=(c.x-t)**2+(c.z-e)**2;h<s&&(s=h,n={q:c,w:r.w/2+1.5})}return n&&s<(n.w+2)**2?n:null}ground(t,e,n){let s=this.terrain(t,e),r="grass",a=9,o=this.hashGrid.get(Math.floor((e+Ot)/ur)*Zm+Math.floor((t+Ot)/ur));if(o)for(let[c,h]of o){let u=this.roads[c],f=u.s[h],d=u.s[(h+1)%u.s.length],g=d.x-f.x,x=d.z-f.z,p=gt(((t-f.x)*g+(e-f.z)*x)/(g*g+x*x),0,1),m=Math.hypot(t-f.x-g*p,e-f.z-x*p)-u.w/2;if(m<a){a=m;let y=u.type==="dirt"?2.4:1.2;if(m<y){let S=Ht(f.h,d.h,p);(f.j||d.j)&&(S=this.side(f.j?f:d,t,e,S)),s=m<0?S:Ht(S,this.terrain(t,e),m/y),m<.3&&(r=u.type)}}}Math.abs(t-Zt.x)<Zt.w/2&&Math.abs(e-Zt.z)<Zt.d/2&&(s=this.parkH,r="asphalt");for(let c of this.J)r!=="asphalt"&&c.R&&this.mouth(c,t,e)!==null&&(s=this.mouthH(c,t,e),r="asphalt",a=-.1);r==="grass"&&t>780&&t0(t,e)&&(r="gravel");let l=null;if(!n)for(let c of this.ramps){let h=t-c.x,u=e-c.z;if(h*h+u*u>60)continue;let f=h*c.fx+u*c.fz,d=h*-c.fz+u*c.fx;if(Math.abs(f)<c.L/2&&Math.abs(d)<c.W/2){let g=f/c.L+.5,x=Ht(c.a,c.b,g)+c.H*g**1.6+.035;x>s&&(s=x,r="asphalt",l=c)}}return{h:s,type:r,ramp:l,d:a}}addCircle(t,e,n,s,r){let a={x:t,z:e,r:n,h:s,kind:r},o=Math.floor((e+Ot)/12)*400+Math.floor((t+Ot)/12),l=this.cgrid.get(o);return l||this.cgrid.set(o,l=[]),l.push(a),a}near(t,e,n){for(let a of this.movers||[])Math.abs(a.x-t)<3&&Math.abs(a.z-e)<3&&n(a);let s=Math.floor((t+Ot)/12),r=Math.floor((e+Ot)/12);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let l=this.cgrid.get((r+a)*400+s+o);if(l)for(let c of l)n(c)}}addBox(t,e,n,s,r,a,o){this.boxes.push({x:t,z:e,c:Math.cos(n),s:Math.sin(n),hw:s,hd:r,top:a,kind:o,r:Math.hypot(s,r)})}};function is(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Zs(s);return r.colorSpace=qe,r.anisotropy=8,n&&(r.wrapS=r.wrapT=di),r}function E1(i,t,e,n,s,r,a,o=1.5,l=ws(3)){for(let c=0;c<n;c++){let h=s+l()*(r-s)|0;i.fillStyle=`rgba(${h},${h},${h},${a})`;let u=.5+l()*o;i.fillRect(l()*t,l()*e,u,u)}}var Ye={},Wc={value:0},$m={value:new O},Jm={value:100};async function e0(i){let t=new js,e=["grass.jpg","rock.jpg","dirt.jpg","asphalt.jpg","plaster.jpg","wood.jpg","roof.jpg","stone.jpg","plants.webp","far.webp"],n=["rock_n.jpg","dirt_n.jpg","asphalt_n.jpg","plaster_n.jpg","wood_n.jpg","roof_n.jpg","stone_n.jpg","water_n.jpg"];await Promise.all([...e,...n].map(async s=>{let r=await t.loadAsync("textures/"+s);r.wrapS=r.wrapT=di,r.anisotropy=8,e.includes(s)&&(r.colorSpace=qe),s.endsWith("webp")&&(r.flipY=!1,r.wrapS=r.wrapT=Pn,r.anisotropy=4),Ye[s.split(".")[0]]=r,i?.()}))}var Pf=(i,t,e,n,s,r)=>{let a=Ye[n].image,o=t/r*s;for(let l=0;l<e;l+=o)for(let c=0;c<t;c+=o)i.drawImage(a,c,l,o+1,o+1)},Rf=(i,t,e,n,s,r,a=.12)=>{for(let o of n){let l=i.createLinearGradient(t*(o-a),0,t*(o+a),0);l.addColorStop(0,s+"00"),l.addColorStop(.5,s+r),l.addColorStop(1,s+"00"),i.fillStyle=l,i.fillRect(0,0,t,e)}};function T1(i,t){return is(1024,1536,(e,n,s)=>{let r=ws(8+t),a=n/t;if(Pf(e,n,s,"asphalt",3,t),Rf(e,n,s,i==="kerb"?[.5]:[.2,.33,.67,.8],"#1b1c1e",i==="kerb"?"66":"40",i==="kerb"?.3:.08),i!=="kerb"){for(let l=0;l<4;l++)e.fillStyle=`rgba(28,29,31,${.14+r()*.14})`,e.fillRect((.08+r()*.6)*n,r()*s,(1+r()*1.6)*a,(.7+r()*2)*a);e.strokeStyle="#1c1d1f99";for(let l=0;l<11;l++){e.lineWidth=1+r()*2;let c=r()*n,h=r()*s,u=r()*6;e.beginPath(),e.moveTo(c,h);for(let f=0;f<60;f++)u+=(r()-.5)*1.1,e.lineTo(c+=Math.cos(u)*7,h+=Math.sin(u)*7+2);e.stroke()}}let o=(l,c,h,u)=>{e.fillStyle="#e6e5de",e.globalAlpha=.86,e.fillRect(l,c,h,u),e.globalAlpha=1;for(let f=0;f<u*h/55;f++)e.fillStyle=`rgba(70,71,74,${r()*.6})`,e.fillRect(l+r()*h,c+r()*u,1+r()*3,1+r()*3)};if(i==="kerb"){for(let l of[0,n-.62*a])for(let c=0;c<12;c++)e.fillStyle=c%2?"#b8222a":"#dedcd4",e.fillRect(l,c*s/12,.62*a,s/12);E1(e,.62*a,s,1500,20,90,.3,3),o(.68*a,0,.1*a,s),o(n-.78*a,0,.1*a,s)}else o(.18*a,0,.12*a,s),o(n-.3*a,0,.12*a,s),i==="line"&&(o(n/2-.06*a,0,.12*a,s*.25),o(n/2-.06*a,s*.5,.12*a,s*.25))})}var A1=(i,t)=>is(1024,1536,(e,n,s)=>{let r=ws(5),a=n/i;if(Pf(e,n,s,"dirt",2.6,i),t){e.fillStyle="#4a321caa",e.fillRect(0,0,n,s);for(let o=0;o<26;o++){let l=(.12+r()*.76)*n;e.strokeStyle=`rgba(${r()<.6?"30,19,10":"150,112,74"},${.16+r()*.25})`,e.lineWidth=(.05+r()*.13)*a,e.beginPath();for(let c=-20;c<=s+20;c+=32)e.lineTo(l+Math.sin(c/s*Math.PI*2+o)*.35*a,c);e.stroke()}}else Rf(e,n,s,[.28,.72],"#cdbb98","88",.15),Rf(e,n,s,[.5],"#5f7038","aa",.1);if(!t)for(let o of[0,1])for(let l=0;l<900;l++){let c=r()**2*.5*a,h=r()*s;e.strokeStyle=["#5d7433","#6f8840","#4c612c"][l%3],e.lineWidth=2.5,e.beginPath(),e.moveTo(o?n-c:c,h),e.lineTo((o?n-c:c)+(r()-.5)*16,h-10-r()*12),e.stroke()}});function Cf(i,t){let e=new ae({vertexColors:!0,roughness:.96,side:t?Ne:Jn});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,{tG:{value:Ye.grass},tR:{value:Ye.rock},tD:{value:Ye.dirt},nR:{value:Ye.rock_n}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=mud;wP=position;wN=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`).replace("#include <normal_fragment_maps>",i?"#include <normal_fragment_maps>":`#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`)},e}function jm(i,t={}){let e=new ae({map:i,alphaTest:t.at||.42,side:Ne,roughness:.92,color:t.color||"#ffffff"});return e.onBeforeCompile=n=>{n.uniforms.uT=Wc,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${t.sway||".012*max(position.y-1.,0.)"}*vec2(1.,.6);
#endif`).replace("#include <defaultnormal_vertex>","#include <defaultnormal_vertex>"),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)},e}var R1=()=>is(2048,1434,(i,t,e)=>{let n=t/Zt.w;Pf(i,t,e,"asphalt",6,Zt.w),i.strokeStyle="#f1f1ec",i.lineWidth=.18*n,i.strokeRect(1*n,1*n,t-2*n,e-2*n);for(let r=0;r<t/n/2;r++)for(let a of[0,e-1*n])i.fillStyle=r%2?"#c9242b":"#f0efe9",i.fillRect(r*2*n,a,2*n,1*n);i.fillStyle="#f1f1ec",i.font=`italic 800 ${2.6*n}px "Barlow Condensed",Arial Narrow,Arial`,i.textAlign="center",i.textBaseline="middle",i.fillRect(6*n,12*n,108*n,.14*n),i.fillRect(6*n,19*n,108*n,.14*n);for(let r=0;r<=100;r+=10)i.fillRect((10+r)*n,12*n,.14*n,7*n),r&&i.fillText(r,(10+r)*n,10*n);i.fillText("WHEELIE",16*n,22*n),i.lineWidth=.16*n,i.strokeStyle="#ffffff99";for(let[r,a]of[[30,9],[90,9]])i.beginPath(),i.arc(r*n,70*n>e?e-12*n:70*n,a*n,0,7),i.stroke();i.strokeStyle="#1c1c1e66",i.lineWidth=.22*n;let s=ws(12);for(let r=0;r<46;r++){let a=s()*6,o=(4+s()*10)*n;i.beginPath(),i.arc((12+s()*96)*n,(28+s()*46)*n,o,a,a+1+s()*2),i.stroke()}},!1),If=new ae({vertexColors:!0,roughness:.88}),Lf=new ae({vertexColors:!0,roughness:.16,metalness:.25});function n0(i,t){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[[],[]];return i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.clone().applyMatrix4(e.clone().multiply(s.matrixWorld)),a=s.material.color.clone();s.material.emissiveIntensity&&s.material.emissive.r>.1&&a.copy(s.material.emissive),t&&s.material.name==="body"&&a.set(t);let o=r.attributes.position.count,l=new Float32Array(o*3);for(let c=0;c<o;c++)a.toArray(l,c*3);r.setAttribute("color",new ee(l,3));for(let c of Object.keys(r.attributes))["position","normal","color"].includes(c)||r.deleteAttribute(c);n[s.material.roughness<.35?1:0].push(r)}),n.map(s=>s.length?Zu(s):null)}var C1,P1=()=>C1||=Object.fromEntries(["plaster","wood","roof","stone"].map(i=>[i,new ae({vertexColors:!0,map:Ye[i],normalMap:Ye[i+"_n"],roughness:i==="roof"?.8:.92})])),I1=i=>/^wall_|churchw/.test(i)?"plaster":/^(wood|ply)/.test(i)?"wood":/^(tile|slate)/.test(i)?"roof":i==="stone"?"stone":null;function L1(i){i.updateWorldMatrix(!0,!0);let t=i.matrixWorld.clone().invert(),e={};return i.traverse(n=>{if(!n.isMesh)return;let s=I1(n.material.name)||(n.material.roughness<.35?"gloss":"vc"),r=!["gloss","vc"].includes(s),a=n.geometry.clone().applyMatrix4(t.clone().multiply(n.matrixWorld)),o=n.material.color.clone();r&&o.multiplyScalar(1.45),n.material.emissive?.r>.1&&o.copy(n.material.emissive);let l=a.attributes.position.count,c=new Float32Array(l*3);for(let h=0;h<l;h++)o.toArray(c,h*3);a.setAttribute("color",new ee(c,3)),r&&!a.attributes.uv&&a.setAttribute("uv",new ee(new Float32Array(l*2),2));for(let h of Object.keys(a.attributes))(r?["position","normal","color","uv"]:["position","normal","color"]).includes(h)||a.deleteAttribute(h);(e[s]||=[]).push(a)}),Object.entries(e).map(([n,s])=>[Zu(s),n==="gloss"?Lf:n==="vc"?If:P1()[n]])}function i0(i,t,e,n,s){let r=n===0,a=B=>t.getObjectByName(B),o=ws(77),l=new Ae,c={tiles:[],water:null},h=(B,w,j={})=>{if(!w.length)return[];let G=[];for(let[V,Y]of L1(a(B))){let q=new Ln(V,Y,w.length);w.forEach((k,nt)=>{l.position.set(k.x,k.y,k.z),l.rotation.set(k.pitch||0,k.yaw||0,0,"YXZ");let E=k.s||1;l.scale.set(E,E*(k.sy||1),E),l.updateMatrix(),q.setMatrixAt(nt,l.matrix),j.vary&&q.setColorAt(nt,new Lt().setHSL(.25+k.c*.06,.1*k.c,.82+k.c*.18))}),q.castShadow=j.shadow!==!1,q.receiveShadow=!0,q.computeBoundingSphere(),e.add(q),G.push(q)}return G},u=(B,w)=>i.ground(B,w,!0).h,f=Cf(r),d=Un+1,g=i.H,x=50,p=new Lt,m=new Lt,y=(B,w)=>{let j=g[w*d+Math.max(0,B-1)],G=g[w*d+Math.min(Un,B+1)],V=g[Math.max(0,w-1)*d+B],Y=g[Math.min(Un,w+1)*d+B];return new O(j-G,2*ye,V-Y).normalize()},S={a:new Lt("#6b8a3d"),b:new Lt("#547433"),c:new Lt("#94a052"),rock:new Lt("#8b8a84"),rock2:new Lt("#6e6c68"),snow:new Lt("#f3f6fa"),dirt:new Lt("#8d7a55"),forest:new Lt("#3f5c2b")};i.forest=(B,w)=>Xn(B/90+31,w/90+5,3);for(let B=0;B<Un/x;B++)for(let w=0;w<Un/x;w++){let j=(()=>{let it=(w+.5)*x*ye-Ot,K=(B+.5)*x*ye-Ot;for(let rt of i.roads)for(let ft=0;ft<rt.s.length;ft+=6)if(Math.abs(rt.s[ft].x-it)<235&&Math.abs(rt.s[ft].z-K)<235)return!1;return!0})(),G=j?2:1,V=x/G+1,Y=new Float32Array(V*V*3),q=new Float32Array(V*V*3),k=new Float32Array(V*V*3),nt=new Float32Array(V*V),E=[];for(let it=0;it<V;it++)for(let K=0;K<V;K++){let rt=w*x+K*G,ft=B*x+it*G,H=it*V+K,W=rt*ye-Ot,pt=ft*ye-Ot,N=g[ft*d+rt],ct=y(rt,ft);Y.set([W,j&&(!K||!it||K===V-1||it===V-1)?N-2:N,pt],H*3),q.set([ct.x,ct.y,ct.z],H*3);let at=Xn(W/60,pt/60,3),vt=la(Math.floor((W+pt*.3)/46),Math.floor((pt-W*.3)/62));p.copy(S.a).lerp(S.b,Qt(.35,.65,at)),N<25&&p.lerp(S.c,vt>.62?.5:vt>.4?.18:0),i.forest(W,pt)>.56&&p.lerp(S.forest,.55);let xt=1-ct.y;p.lerp(m.copy(S.rock).lerp(S.rock2,at),Qt(.17,.33,xt+(at-.5)*.1)),p.lerp(S.rock,Qt(125,165,N+at*30)*.8),p.lerp(S.snow,Qt(165,200,N+at*40)*Qt(.55,.3,xt)),N<Wn+1.4&&p.lerp(S.dirt,Qt(Wn+1.4,Wn+.2,N));let Mt=i.D[ft*d+rt];nt[H]=Math.max(Qt(3.2,.2,Mt)*.75,N<Wn+1.6?Qt(Wn+1.6,Wn+.3,N):0,i.forest(W,pt)>.58&&N<130?.24:0,W>780&&t0(W,pt)?.95:0,Math.hypot(W-ze.x,pt-ze.z)<ze.r*1.5?Qt(ze.y+1.5,ze.y+.3,N):0);let Gt=.9+la(rt,ft)*.16;k.set([p.r*Gt,p.g*Gt,p.b*Gt],H*3),K<V-1&&it<V-1&&E.push(H,H+V,H+1,H+1,H+V,H+V+1)}let M=new ue;M.setAttribute("position",new ee(Y,3)),M.setAttribute("normal",new ee(q,3)),M.setAttribute("color",new ee(k,3)),M.setAttribute("mud",new ee(nt,1)),M.setIndex(E);let U=new jt(M,f);U.receiveShadow=!0,e.add(U)}{let j=[],G=[],V=[];for(let k=0;k<20;k++)for(let nt=0;nt<=300;nt++){let E=nt/300*Math.PI*2,M=Math.cos(E),U=Math.sin(E),it=k/19,K=1245+it*900,rt=Xn(M*5+20,U*5+20,4),ft=1-Math.abs(Xn(M*K/130,U*K/130,5)*2-1)*2,H=-20+Math.sin(Math.min(1,it*1.35)*Math.PI/2)*(230+rt*620)*(it>.8?.9:1)+ft*120*it;if(j.push(M*K,H,U*K),p.copy(S.forest).lerp(S.rock,Math.max(Qt(90,210,H),Qt(.02,.14,it))).lerp(S.snow,Qt(230,330,H+ft*60)),G.push(p.r,p.g,p.b),k<19&&nt<300){let W=k*301+nt;V.push(W,W+300+1,W+1,W+1,W+300+1,W+300+2)}}let Y=new ue;Y.setAttribute("position",new Kt(j,3)),Y.setAttribute("color",new Kt(G,3)),Y.setAttribute("mud",new Kt(new Float32Array(j.length/3),1)),Y.setIndex(V),Y.computeVertexNormals();let q=Y.attributes.normal;for(let k=0;k<q.count;k++)q.getY(k)<0&&q.setXYZ(k,-q.getX(k),-q.getY(k),-q.getZ(k));e.add(new jt(Y,Cf(!0,!0)))}let b=(B,w)=>{let j=Ye[w].clone();return j.repeat.set(B/2.2,12/2.2),j.needsUpdate=!0,j},A={},T=B=>{let w=B.kerb?"kerb":B.w>20?"bahn":B.type==="asphalt"?B.w>7||B.id==="hoch"?"line":"plain":B.type;return A[w]||=new ae({map:B.type==="asphalt"?T1(w==="bahn"?"line":w,B.w):A1(B.w,B.type==="dirt"),normalMap:r?null:b(B.w,B.type==="asphalt"?"asphalt_n":"dirt_n"),roughness:B.type==="asphalt"?.84:.97})};i.roads.forEach((B,w)=>{let j=B.s,G=j.length,V=[],Y=[],q=[],k=[],nt=B.closed?G+1:G,E=Math.round(B.len/12),M=B.w/2;for(let K=0;K<nt;K++){let rt=j[K%G],ft=K/(nt-1)*E,H=B.type==="dirt"?2.4:.5,W=rt.hb-rt.h-.3;for(let[pt,N,ct]of[[-M-H,W,-H/B.w],[-M,0,0],[0,0,.5],[M,0,1],[M+H,W,1+H/B.w]]){let at=rt.x-rt.dz*pt,vt=rt.z+rt.dx*pt,xt=rt.h;rt.j&&(xt=i.side(rt,at,vt,xt),Math.abs((at-rt.j.q.x)*rt.j.nx+(vt-rt.j.q.z)*rt.j.nz)<rt.j.o.w/2-.1&&(xt-=.14)),V.push(at,xt+N-(B.step<3?0:w*.006),vt),Y.push(ct,ft);let Mt=Math.hypot(rt.sl,1);k.push(-rt.dx*rt.sl/Mt,1/Mt,-rt.dz*rt.sl/Mt)}if(K<nt-1)for(let pt=0;pt<4;pt++){let N=K*5+pt;q.push(N,N+1,N+5,N+1,N+6,N+5)}}let U=new ue;U.setAttribute("position",new Kt(V,3)),U.setAttribute("normal",new Kt(k,3)),U.setAttribute("uv",new Kt(Y,2)),U.setIndex(q);let it=new jt(U,T(B));it.receiveShadow=!0,e.add(it)});{let B=Ye.asphalt_n.clone();B.needsUpdate=!0;let w=new ae({map:Ye.asphalt,normalMap:r?null:B,roughness:.85}),j=[],G=[];for(let q of i.J){if(!q.R)continue;let k=[],nt=[],E=[],M=14,U=12,it=(H,W)=>{let pt=H+(q.D0-W*q.vn)/q.un,N=q.x+q.ux*pt+q.vx*W,ct=q.z+q.uz*pt+q.vz*W;return[N,i.mouthH(q,N,ct),ct]};for(let H=0;H<=M;H++){let W=9*(H/M)**1.6,pt=q.hw+i.flare(q,W)-.02;for(let N=0;N<=U;N++){let ct=it(W,(N/U*2-1)*pt);if(k.push(ct[0],ct[1]+.012,ct[2]),nt.push(ct[0]/3,ct[2]/3),H<M&&N<U){let at=H*(U+1)+N;E.push(at,at+1,at+U+1,at+1,at+U+2,at+U+1)}}}let K=new ue;if(K.setAttribute("position",new Kt(k,3)),K.setAttribute("uv",new Kt(nt,2)),K.setIndex(E),K.computeVertexNormals(),K.attributes.normal.getY(0)<0){for(let H=0;H<E.length;H+=3)[E[H],E[H+1]]=[E[H+1],E[H]];K.setIndex(E),K.computeVertexNormals()}let rt=new jt(K,w);rt.receiveShadow=!0,e.add(rt);let ft=q.hw+i.flare(q,.2)*.8;for(let H=-ft;H<ft-.6;H+=1.5){let W=j.length/3;for(let[pt,N]of[[.12,H],[.12,H+.8],[.27,H+.8],[.27,H]]){let ct=it(pt,N);j.push(ct[0],ct[1]+.02,ct[2])}G.push(W,W+1,W+2,W,W+2,W+3)}}let V=new ue;V.setAttribute("position",new Kt(j,3)),V.setIndex(G),V.computeVertexNormals();let Y=new jt(V,new ae({color:"#d9d8d0",roughness:.85,side:Ne}));Y.receiveShadow=!0,e.add(Y)}{let B=new jt(new sn(Zt.w,Zt.d).rotateX(-Math.PI/2),new ae({map:R1(),normalMap:r?null:(()=>{let w=Ye.asphalt_n.clone();return w.repeat.set(50,35),w.needsUpdate=!0,w})(),roughness:.86}));B.position.set(Zt.x,i.parkH+.015,Zt.z),B.receiveShadow=!0,e.add(B)}c.water=new jt(new ys(120,40).rotateX(-Math.PI/2),new ae({color:"#1f5a5e",roughness:.06,metalness:.25,transparent:!0,opacity:.9,normalMap:Ye.water_n,normalScale:new Jt(.16,.16),envMapIntensity:1.6})),c.water.position.set(ca.x,Wn,ca.z),Ye.water_n.repeat.set(9,9),e.add(c.water);{let B=new jt(new ys(ze.r*1.7,40).rotateX(-Math.PI/2),c.water.material);B.position.set(ze.x,ze.y,ze.z),e.add(B)}N1(i,e);let _={houseA:[],houseB:[],houseC:[],gasthaus:[],stadl:[],kirche:[]},v={houseA:[4.6,6.2],houseB:[5.4,7.2],houseC:[4.1,5.5],gasthaus:[6.6,10.2],stadl:[4.2,5.7],kirche:[5.1,11.3]},L=(B,w,j,G)=>{let V=1e9;for(let[k,nt]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])V=Math.min(V,u(w+k*4,j+nt*4));V+=.25,_[B].push({x:w,y:V,z:j,yaw:G});let[Y,q]=v[B];if(B==="kirche"){let k=Math.cos(G),nt=Math.sin(G);i.addBox(w,j,G,5.1,9.1,V+12,"haus"),i.addBox(w-11*nt,j-11*k,G,2.6,2.6,V+18,"haus")}else i.addBox(w,j,G,Y,q,V+6,"haus")},C=(B,w,j)=>i.ramps.some(G=>{let V=(B-G.x)*G.fx+(w-G.z)*G.fz;return V>-45&&V<62&&Math.abs((B-G.x)*-G.fz+(w-G.z)*G.fx)<j}),I=(B,w,j)=>i.boxes.every(G=>Math.hypot(G.x-B,G.z-w)>G.r+j),F=(B,w)=>{let j=99;for(let G of i.roads)for(let V of G.s)j=Math.min(j,Math.hypot(V.x-B,V.z-w)-G.w/2);return j};L("kirche",-34,118,Math.PI*.5+.2),L("gasthaus",32,138,Math.PI+.12);let Z=["houseA","houseB","houseC","houseA","houseB"],D=(B,w,j,G,V,Y,q)=>{let k=i.roads.find(M=>M.id===B),nt=k.s.length,E=0;for(let M=w*nt|0;M<j*nt;M+=Math.round(G/k.step))for(let U of Y){let it=k.s[M%nt],K=V+o()*4,rt=it.x-it.dz*K*U,ft=it.z+it.dx*K*U;if(E++,!I(rt,ft,9)||C(rt,ft,12)||F(rt,ft)<7.5||i.terrain(rt,ft)<Wn+1.5||Math.hypot(rt-ze.x,ft-ze.z)<ze.r*1.55||rt>780&&Math.abs(rt-Qe.x)<Qe.w/2+16&&Math.abs(ft-Qe.z)<Qe.d/2+16)continue;let H=Math.atan2(it.dz*U,-it.dx*U)+Math.PI+(o()-.5)*.16;L(q||Z[(E+(o()*2|0))%5],rt,ft,H)}};D("gasse",.08,.92,21,13,[1,-1]),D("tal",0,.12,22,15,[1,-1]),D("tal",.9,.995,24,15,[1,-1]),D("tal",.3,.52,62,19,[-1],"houseC"),D("tal",.55,.85,90,24,[1,-1],"stadl"),D("pass",.02,.12,50,20,[1,-1],"stadl"),L("gasthaus",-22,-362,.9),L("stadl",62,-372,2.2),L("stadl",-70,-292,.5),L("houseC",120,-380,.4),L("kirche",846,172,Math.PI*.5-.25),L("gasthaus",812,100,.12),D("dorf",.05,.95,21,13,[1,-1]),D("ring",0,.34,36,17,[1,-1]),D("ring",.84,.98,30,16,[1,-1]),D("ring",.4,.62,64,20,[-1],"stadl");for(let B in _)h(B,_[B]);i.houses=Object.entries(_).flatMap(([B,w])=>w.map(j=>({n:B,...j})));let J=(B,w)=>{let j=is(512,80,(V,Y,q)=>{V.fillStyle="#23482f",V.fillRect(0,0,Y,q),V.fillStyle="#f4e9c9",V.font="700 52px Georgia,serif",V.textAlign="center",V.textBaseline="middle",V.fillText(B,Y/2,q/2+2)},!1),G=new jt(new sn(5.3,.82),new ae({map:j,roughness:.6}));G.rotation.y=w.yaw+Math.PI,G.position.set(w.x-Math.sin(w.yaw)*9.7,w.y+2.95,w.z-Math.cos(w.yaw)*9.7),e.add(G)};J("Gasthof Vollgas",_.gasthaus[0]),J("Almh\xFCtte Einsechsa",_.gasthaus[1]),J("Zum lauten Auspuff",_.gasthaus[2]);for(let B of["S","L"])h("ramp"+B,i.ramps.filter(w=>w.t===B||B==="L"&&w.t==="XL").map(w=>({x:w.x,y:(w.a+w.b)/2,z:w.z,yaw:w.yaw,pitch:Math.atan2(w.b-w.a,w.L),s:w.t==="XL"?1.5:1})));D1(i,e,h);let Q=[];for(let B=0;B<30;B++)for(let w of[1,-1]){let j=Zt.x+(B-14.5)*4,G=Zt.z+w*(Zt.d/2-.8);w<0&&Math.abs(j+162)<9||(Q.push({x:j,z:G,y:i.parkH}),i.addCircle(j,G,.45,i.parkH+.7,"reifen"))}h("reifen",Q),i.cones=[];for(let B=0;B<9;B++)i.cones.push({x:Zt.x-34+B*8,z:Zt.z-14+B%2*2.4,y:i.parkH});c.cones=h("pylone",i.cones),h("tor",[{x:-162,z:Zt.z-Zt.d/2+.5,y:i.parkH,yaw:0}]);for(let B of[1,-1])i.addCircle(-162+B*5.5,Zt.z-Zt.d/2+.5,.4,99,"mast");{let B=is(1024,96,(w,j,G)=>{w.fillStyle="#15161a",w.fillRect(0,0,j,G),w.fillStyle="#fff",w.font='italic 800 78px "Barlow Condensed",Arial',w.textAlign="center",w.textBaseline="middle",w.fillText("SUPERMOTO TRICKPLATZ",j/2,G/2+4)},!1);for(let w of[1,-1]){let j=new jt(new sn(11,1),new ae({map:B}));j.position.set(-162,i.parkH+5,Zt.z-Zt.d/2+.5+w*.22),j.rotation.y=w>0?0:Math.PI,e.add(j)}}let tt=[],dt=[];for(let B of i.roads){if(!["tal","pass","hoch","ring","tunnel"].includes(B.id))continue;let w=B.s.length;for(let j=4;j<w-4;j++)for(let G of[1,-1]){if(B.s[j].tu)continue;let V=B.s[j],Y=B.w/2+1.1,q=V.x-V.dz*Y*G,k=V.z+V.dx*Y*G,nt=Math.atan2(-V.dx,-V.dz),E=V.h-i.terrain(V.x-V.dz*(Y+13)*G,V.z+V.dx*(Y+13)*G);if(!(i.ground(q,k,!0).d<.8))if((B.id==="pass"||B.id==="hoch")&&E>3.6){let U=nt+Math.PI/2;dt.push({x:q,z:k,y:V.h-.12,yaw:U,pitch:0}),j%2===0&&i.addCircle(q,k,.5,V.h+.85,"leit"),i.addCircle(q+V.dx*1.5,k+V.dz*1.5,.5,V.h+.85,"leit")}else j%11===0&&tt.push({x:q,z:k,y:i.terrain(q,k)+.05,yaw:nt+(G>0?0:Math.PI)})}}h("pflock",tt,{shadow:!1}),h("leit",dt.map(B=>({...B,s:.78})));let $=(B,w,j,G,V)=>{let Y=is(1024,96,(q,k,nt)=>{q.fillStyle="#15161a",q.fillRect(0,0,k,nt),q.fillStyle="#fff",q.font='italic 800 78px "Barlow Condensed",Arial',q.textAlign="center",q.textBaseline="middle",q.fillText(B,k/2,nt/2+4)},!1);for(let q of[1,-1]){let k=new jt(new sn(11,1),new ae({map:Y}));k.position.set(w+Math.sin(V)*q*.22,j,G+Math.cos(V)*q*.22),k.rotation.y=V+(q>0?0:Math.PI),e.add(k)}},X=[],ht=[],bt=[];for(let B of["kart","cross"]){let w=i.roads.find(q=>q.id===B),j=w.s.length,G=w.s[0],V=Math.atan2(-G.dx,-G.dz);X.push({x:G.x,z:G.z,y:G.h-.1,yaw:V}),$(w.name.toUpperCase(),G.x,G.h+4.9,G.z,V);for(let q of[1,-1])i.addCircle(G.x-G.dz*5.5*q,G.z+G.dx*5.5*q,.4,99,"mast");let Y=B==="kart"?1:2;for(let q=0;q<j;q+=Y){let k=w.s[q],nt=w.s[(q+Math.round(8/w.step))%j],E=k.dx*nt.dz-k.dz*nt.dx;if(Math.abs(E)<.24)continue;let M=E>0?-1:1,U=w.w/2+(B==="kart"?2.6:3),it=k.x-k.dz*U*M,K=k.z+k.dx*U*M;if(F(it,K)<(B==="kart"?2:2.4))continue;let rt=i.terrain(it,K);(B==="kart"?ht:bt).push({x:it,z:K,y:rt,yaw:Math.atan2(-k.dx,-k.dz)+Math.PI/2,s:B==="kart"?1:1.5}),i.addCircle(it,K,B==="kart"?.42:.7,rt+.75,"reifen")}}h("tor",X),h("reifen",ht),h("strohq",bt);let Nt=[],lt=[],St=[];for(let[B,w,j,G]of[["dorf",.05,.95,9],["gasse",.05,.95,9],["tal",0,.11,10],["tal",.91,.99,10]]){let V=i.roads.find(k=>k.id===B),Y=V.s.length,q=1;for(let k=w*Y|0;k<j*Y;k+=G){let nt=V.s[k],E=V.w/2+1.5,M=nt.x-nt.dz*E*q,U=nt.z+nt.dx*E*q;F(M,U)>1.2&&I(M,U,1)&&(Nt.push({x:M,z:U,y:u(M,U),yaw:Math.atan2(-nt.dz*-q,-nt.dx*q)+0}),i.addCircle(M,U,.18,u(M,U)+4,"mast")),q=-q}}h("laterne",Nt);for(let B of["pass","hoch"]){let w=i.roads.find(G=>G.id===B),j=w.s.length;for(let G=6;G<j-6;G+=3){let V=w.s[G-4],Y=w.s[G+4],q=w.s[G],k=V.dx*Y.dz-V.dz*Y.dx;if(Math.abs(k)<.55||q.tu)continue;let nt=k>0?-1:1,E=w.w/2+2.4,M=q.x-q.dz*E*nt,U=q.z+q.dx*E*nt;F(M,U)<1.8||lt.push({x:M,z:U,y:Math.max(i.terrain(M,U),q.h-1.1),yaw:Math.atan2(q.dz*nt,-q.dx*nt)})}}h("kurve",lt,{shadow:!1});{let B=[[-330,205],[-262,150],[-205,108],[-160,62],[-120,72],[-20,82],[70,88],[150,72],[235,22],[300,10]].filter(([G,V])=>F(G,V)>2&&I(G,V,2)),w=[];B.forEach(([G,V],Y)=>{let q=B[Math.max(0,Y-1)],k=B[Math.min(B.length-1,Y+1)],nt=Math.atan2(-(k[0]-q[0]),-(k[1]-q[1]));St.push({x:G,z:V,y:u(G,V),yaw:nt}),i.addCircle(G,V,.2,u(G,V)+8,"mast")}),h("mast",St);for(let G=0;G+1<St.length;G++)for(let V of[-.95,0,.95]){let Y=nt=>[nt.x+Math.cos(nt.yaw)*V,nt.y+8.25,nt.z-Math.sin(nt.yaw)*V],q=Y(St[G]),k=Y(St[G+1]);for(let nt=0;nt<10;nt++)for(let E of[nt/10,(nt+1)/10])w.push(Ht(q[0],k[0],E),Ht(q[1],k[1],E)-2.4*4*E*(1-E)*.7,Ht(q[2],k[2],E))}let j=new ue;j.setAttribute("position",new Kt(w,3)),e.add(new Ys(j,new _s({color:"#22252a"})))}{let B=[["tal",.125,1],["tal",.885,-1],["gasse",.97,-1],["dorf",.02,-1,1],["dorf",.98,1,1],["ring",.99,1,1],["ring",.35,1,1]].map(([G,V,Y,q])=>{let k=i.roads.find(it=>it.id===G),nt=k.s[Math.floor(V*(k.s.length-1))],E=k.w/2+1.9,M=nt.x-nt.dz*E*-Y,U=nt.z+nt.dx*E*-Y;return{x:M,z:U,ok:q,y:u(M,U),yaw:Math.atan2(nt.dx*Y,nt.dz*Y)+Math.PI}});h("tafel",B);let[w,j]=["Vollgasing","Oberkrach"].map(G=>is(512,176,(V,Y,q)=>{V.fillStyle="#f4f4f0",V.fillRect(0,0,Y,q),V.strokeStyle="#1b3f96",V.lineWidth=12,V.strokeRect(8,8,Y-16,q-16),V.fillStyle="#15161a",V.font='700 86px "Barlow Condensed",Arial',V.textAlign="center",V.textBaseline="middle",V.fillText(G,Y/2,q/2+4)},!1));for(let G of B)for(let V of[1,-1]){let Y=new jt(new sn(2.08,.7),new ae({map:G.ok?j:w,roughness:.5}));Y.position.set(G.x+Math.sin(G.yaw)*.035*V,G.y+2,G.z+Math.cos(G.yaw)*.035*V),Y.rotation.y=G.yaw+(V>0?0:Math.PI),e.add(Y),i.addCircle(G.x,G.z,.3,G.y+2.4,"mast")}}let Rt=[];for(let[B,w,j,G]of[["pass",.6,.71,1],["pass",.62,.72,-1],["schotter",.8,.97,1],["tal",.6,.72,1],["tal",.72,.8,-1],["crosszu",.1,.8,1]]){let V=i.roads.find(q=>q.id===B),Y=V.s.length;for(let q=w*Y|0;q<j*Y;q++){let k=V.s[q],nt=V.w/2+3.2,E=k.x-k.dz*nt*G,M=k.z+k.dx*nt*G;if(F(E,M)<2.5||!I(E,M,3)||C(E,M,5))continue;let U=u(E,M),it=E+k.dx*1.5,K=M+k.dz*1.5;Rt.push({x:E,z:M,y:U,yaw:Math.atan2(-k.dz,k.dx)}),i.addCircle(E,M,.45,U+.9,"zaun"),i.addCircle(it,K,.45,U+.9,"zaun")}}h("zaun",Rt);let Dt=[];for(let B=0;B<34&&Dt.length<24;B++){let w=B<18,j=w?-30+(o()-.5)*120:40+(o()-.5)*110,G=w?-330+(o()-.5)*70:85+(o()-.5)*50;F(j,G)<5||!I(j,G,3)||i.ramps.some(V=>Math.hypot(V.x-j,V.z-G)<26)||(Dt.push({x:j,z:G,y:u(j,G)-.03,yaw:o()*6.3}),i.addCircle(j,G,.75,u(j,G)+1.5,"kuh"))}h("kuh",Dt),i.cows=Dt;let _t=[];for(let B=0;B<90&&_t.length<34;B++){let w=-260+o()*420,j=60+o()*300;F(w,j)<6||!I(w,j,4)||Math.hypot(w-Zt.x,(j-Zt.z)*1.4)<78||i.ramps.some(G=>Math.hypot(G.x-w,G.z-j)<24)||(_t.push({x:w,z:j,y:u(w,j),yaw:o()*3}),i.addCircle(w,j,.75,u(w,j)+1.2,"heu"))}h("ballen",_t);let At=[];for(let B=0;B<260;B++){let w=(o()-.5)*1150,j=(o()-.5)*1150;if(F(w,j)<5||!I(w,j,4)||i.ramps.some(Y=>Math.hypot(Y.x-w,Y.z-j)<26)||Math.hypot(w-Zt.x,j-Zt.z)<80)continue;let G=u(w,j);if(G<30&&o()<.75)continue;let V=.5+o()*1.6;At.push({x:w,z:j,y:G-.1,yaw:o()*6,s:V}),i.addCircle(w,j,V*.85,G+V*.6,"fels")}h("fels",At),h("bank",[[14,149,3],[-8,141,3],[250,160,1.8],[248,220,1.2],[-2,-345,2.4],[30,-335,.4]].filter(B=>F(B[0],B[1])>1).map(([B,w,j])=>({x:B,z:w,yaw:j,y:u(B,w)})));let Wt=["fichteA","fichteB","laubA","laubB"],Ft=[14.6,10.5,11.6,8.4],oe=[[],[],[],[]],Me=[5200,10500,17e3][n],Yt=0;for(let B=0;B<141e3&&Yt<Me;B++){let w=(o()-.5)*(ti-30),j=(o()-.5)*(ti-30),G=i.forest(w,j);if(G<.55&&o()>(G<.42?.012:.07))continue;let V=Math.round((w+Ot)/ye),Y=Math.round((j+Ot)/ye),q=i.terrain(w,j);if(i.D[Y*d+V]<5.5||i.TU[Y*d+V]&&i.D[Y*d+V]<22||Math.abs(w-Cn.x)<Cn.w/2+8&&Math.abs(j-Cn.z)<Cn.d/2+6||w>780&&Math.abs(w-Qe.x)<Qe.w/2+8&&Math.abs(j-Qe.z)<Qe.d/2+8||Math.hypot(w-ze.x,j-ze.z)<ze.r*1.6&&q<ze.y+1.6||q<Wn+2||q>158||y(V,Y).y<.74||Math.abs(w-Zt.x)<72&&Math.abs(j-Zt.z)<54||Math.abs(w-qn.x)<qn.w/2&&Math.abs(j-qn.z)<qn.d/2||!I(w,j,4)||i.ramps.some(E=>Math.hypot(E.x-w,E.z-j)<12||(M=>M>-42&&M<80&&Math.abs((w-E.x)*-E.fz+(j-E.z)*E.fx)<7)((w-E.x)*E.fx+(j-E.z)*E.fz)))continue;let k=q<30&&o()<(G<.55?.6:.14),nt=(k?2:0)+(o()<.45?1:0);oe[nt].push({x:w,y:q-.12,z:j,yaw:o()*6.3,s:.72+o()*.55,sy:.9+o()*.25,c:o()}),i.addCircle(w,j,k?.26:.24,q+6,"baum"),Yt++}let Ce=jm(Ye.plants),Se=(B,w)=>w.setRGB(1+B*.5,1.05+B*.4,.95+B*.3),we=new Lt,wt=[420,700,1e3][n],ie=[62,95,125][n],re=Wt.map((B,w)=>{let j;s.getObjectByName(B).traverse(nt=>{nt.isMesh&&(j=nt.geometry.clone())});let G=j.attributes.position,V=new Float32Array(G.count*3),Y=new O;j.computeBoundingBox();let q=j.boundingBox.max.y;for(let nt=0;nt<G.count;nt++)Y.fromBufferAttribute(G,nt),w<2?Y.set(Y.x,.55+Math.hypot(Y.x,Y.z)*.2,Y.z).normalize():(Y.y-=q*.56,Y.normalize(),Y.y+=.45,Y.normalize()),Y.toArray(V,nt*3);j.setAttribute("normal",new ee(V,3));for(let nt of Object.keys(j.attributes))["position","normal","uv"].includes(nt)||j.deleteAttribute(nt);let k=new Ln(j,Ce,wt);return k.count=0,k.frustumCulled=!1,k.castShadow=!0,k.receiveShadow=!r,k.setColorAt(0,we),e.add(k),k});{let B=new sn(1,1);B.translate(0,.5,0);let w=new eo;w.index=B.index,w.setAttribute("position",B.attributes.position),w.setAttribute("uv",B.attributes.uv),w.setAttribute("normal",B.attributes.normal);let j=[],G=[],V=[];oe.forEach((k,nt)=>k.forEach(E=>{j.push(E.x,E.y+.1,E.z),G.push(Ft[nt]*E.s/2,Ft[nt]*E.s*E.sy,nt,E.c),Se(E.c,we),V.push(we.r,we.g,we.b)})),w.setAttribute("ip",new Gn(new Float32Array(j),3)),w.setAttribute("iq",new Gn(new Float32Array(G),4)),w.setAttribute("ic",new Gn(new Float32Array(V),3)),w.instanceCount=j.length/3;let Y=new ae({map:Ye.far,alphaTest:.4,roughness:1,side:Ne});Y.onBeforeCompile=k=>{k.uniforms.nC=$m,k.uniforms.nR=Jm,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;`).replace("#include <beginnormal_vertex>","vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);").replace("#include <begin_vertex>","float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);"),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vT;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};let q=new jt(w,Y);q.frustumCulled=!1,e.add(q)}Jm.value=ie;let de=1e9,ve=1e9;c.lod=(B,w)=>{Math.hypot(B-de,w-ve)<9||(de=B,ve=w,$m.value.set(B,0,w),oe.forEach((j,G)=>{let V=re[G],Y=0;for(let q of j)Math.hypot(q.x-B,q.z-w)>=ie||Y>=wt||(l.position.set(q.x,q.y,q.z),l.rotation.set(0,q.yaw,0),l.scale.set(q.s,q.s*q.sy,q.s),l.updateMatrix(),V.setMatrixAt(Y,l.matrix),Se(q.c,we),V.setColorAt(Y++,we));V.count=Y,V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0}))};{let B=[1500,4600,9e3][n],w=[26,36,48][n],j=(q,k)=>{let nt=new ue,E=[],M=[],U=[],it=[];for(let K=0;K<2;K++){let rt=K*Math.PI/2+.4,ft=Math.cos(rt)*.42,H=Math.sin(rt)*.42,W=K*4;E.push(-ft,0,-H,ft,0,H,ft,k,H,-ft,k,-H),M.push(q+.01,.5,q+.24,.5,q+.24,.256,q+.01,.256);for(let pt=0;pt<4;pt++)U.push(0,1,0);it.push(W,W+1,W+2,W,W+2,W+3)}return nt.setAttribute("position",new Kt(E,3)),nt.setAttribute("normal",new Kt(U,3)),nt.setAttribute("uv",new Kt(M,2)),nt.setIndex(it),nt},G=jm(Ye.plants,{sway:".06*position.y",at:.35}),V=ws(6),Y=[];for(let[q,k,nt]of[[.5,.4,B*.86|0],[.75,.46,B*.14|0]]){let E=new Ln(j(q,k),G,nt);E.frustumCulled=!1,E.receiveShadow=!0,E.setColorAt(0,we),e.add(E),Y.push([E,Array.from({length:nt},()=>({u:V()*w,v:V()*w,r:V()*6.3,s:.55+V()*.75,c:V(),kx:1e9,kz:1e9}))])}c.grass=(q,k)=>{for(let[nt,E]of Y){let M=!1;for(let U=0;U<E.length;U++){let it=E[U],K=Math.round((q-it.u)/w),rt=Math.round((k-it.v)/w);if(K===it.kx&&rt===it.kz)continue;it.kx=K,it.kz=rt,M=!0;let ft=it.u+K*w,H=it.v+rt*w,W=i.ground(ft,H,!0),pt=W.type==="grass"&&W.d>.5&&!(W.d<8&&i.TU[Math.round((H+Ot)/ye)*(Un+1)+Math.round((ft+Ot)/ye)])&&W.h>Wn+.5&&W.h<145&&!(i.forest(ft,H)>.6&&it.c>.4);l.position.set(ft,W.h-.03,H),l.rotation.set(0,it.r,0),l.scale.setScalar(pt?it.s*(W.d<1.4?.6:1):0),l.updateMatrix(),nt.setMatrixAt(U,l.matrix),we.setRGB(1.45+it.c*.5,1.5+it.c*.4,1.15+it.c*.4),nt.setColorAt(U,we)}M&&(nt.instanceMatrix.needsUpdate=!0,nt.instanceColor.needsUpdate=!0)}}}return c.tick=B=>{Wc.value+=B,Ye.water_n.offset.set(Wc.value*.006,Wc.value*.009)},c}function s0(i,t,e=2){let n=new O(-.45,.62,.5).normalize(),s=new Sn({side:gn,depthWrite:!1,fog:!1,uniforms:{s:{value:n}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),r=new jt(new vs(50,24,16),s);r.frustumCulled=!1,r.renderOrder=-1;let a=new Xs;a.add(r);let o=new jt(new ys(45,20).rotateX(-Math.PI/2),new dn({color:"#59683f"}));o.position.y=-3,a.add(o);let l=new ra(t);i.environment=l.fromScene(a,.02).texture,i.environmentIntensity=.8,l.dispose(),i.add(r),i.fog=new ka("#a9c6dd",220,1500);let c=new er("#fff1d8",3.3);c.castShadow=!0;let h=c.shadow.camera;return h.left=h.bottom=-34,h.right=h.top=34,h.near=1,h.far=190,c.shadow.mapSize.set(2048,2048),c.shadow.bias=-4e-4,c.shadow.normalBias=.035,i.add(c,c.target),e===0&&c.shadow.mapSize.set(1024,1024),i.add(new Ja("#bcd8f5","#6b7a45",.55)),(u,f,d)=>{let g=.1328125;u=Math.round(u/g)*g,d=Math.round(d/g)*g,c.target.position.set(u,f,d),c.position.set(u+n.x*95,f+n.y*95,d+n.z*95)}}function Vc(i,t,e){let n=[],s=[],r=[],a=i[0].length;i.forEach((l,c)=>l.forEach((h,u)=>{if(n.push(...h),s.push(...t(c,u,h)),c<i.length-1&&u<a-1){let f=c*a+u;e?r.push(f,f+a,f+1,f+1,f+a,f+a+1):r.push(f,f+1,f+a,f+1,f+a+1,f+a)}}));let o=new ue;return o.setAttribute("position",new Kt(n,3)),o.setAttribute("uv",new Kt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function N1(i,t){let e=new ae({color:"#b9b4a8",map:Ye.plaster,normalMap:Ye.plaster_n,roughness:.95,side:Ne,emissive:"#3a3122",emissiveIntensity:.55}),n=new ae({map:Ye.stone,normalMap:Ye.stone_n,color:"#d8d4cb",roughness:.95,side:Ne}),s=Cf(!1,!0),r=[];for(let l of i.roads)for(let[c,h]of l.tuns||[]){let u=l.w/2+1.5,f=l.s.slice(c,h+1),d=(C,I,F)=>[C.x-C.dz*I,F,C.z+C.dx*I],g=[];g.push([-u,-.4],[-u,1.4],[-u,2.9]);for(let C=1;C<10;C++){let I=Math.PI*(1-C/10);g.push([Math.cos(I)*u,2.9+Math.sin(I)*3.1])}g.push([u,2.9],[u,1.4],[u,-.4]);let x=new jt(Vc(f.map(C=>g.map(([I,F])=>d(C,I,C.h+F))),(C,I)=>[C*l.step/3,I*.55]),e);x.castShadow=!0,x.receiveShadow=!0,t.add(x),f.forEach((C,I)=>{I%3===1&&r.push([...d(C,0,C.h+5.78),Math.atan2(-C.dx,-C.dz)]);for(let F of[1,-1])I%1===0&&i.addCircle(...(Z=>[Z[0],Z[2]])(d(C,F*(u+.55),0)),.62,C.h+5,"tunnel")});let p=[];for(let C=-22;C<=22.1;C+=2)p.push(C);let m=Vc(f.map(C=>p.map(I=>{let F=d(C,I,0),Z=Math.abs(I)>21;return F[1]=i.top(F[0],F[2])+(Z?-1.2:.14),F})),()=>[0,0]),y=m.attributes.position.count,S=new Float32Array(y*3),b=m.attributes.normal,A=new Lt,T=new Lt("#547433"),_=new Lt("#8b8a84"),v=new Lt("#f3f6fa");for(let C=0;C<y;C++){b.getY(C)<0&&b.setXYZ(C,-b.getX(C),-b.getY(C),-b.getZ(C));let I=m.attributes.position.getY(C);A.copy(T).lerp(_,Math.max(Qt(.17,.33,1-b.getY(C)),Qt(125,165,I)*.8)).lerp(v,Qt(165,205,I)*Qt(.55,.3,1-b.getY(C))),A.toArray(S,C*3)}m.setAttribute("color",new ee(S,3)),m.setAttribute("mud",new ee(new Float32Array(y),1));let L=new jt(m,s);L.receiveShadow=!0,t.add(L);for(let[C,I]of[[f[0],-1],[f.at(-1),1]]){let F=[[],[]];for(let $=-21;$<=21.01;$+=.5){let X=d(C,$,0),ht=i.top(X[0],X[2])+.55,bt=Math.abs($)<u,Nt=bt?C.h+2.9+3.1*Math.sqrt(1-($/u)**2):Math.min(i.terrain(X[0],X[2]),i.terrain(X[0]+C.dx*I*5,X[2]+C.dz*I*5))-1.5,lt=I*.05;F[0].push([X[0]+C.dx*lt,Math.min(Nt,ht),X[2]+C.dz*lt]),F[1].push([X[0]+C.dx*lt,ht,X[2]+C.dz*lt]),Math.abs(Math.abs($)-u)<.26&&(F[0].at(-1)[1]=C.h-1)}let Z=Vc(F,($,X,ht)=>[X*.5/3.2,ht[1]/3.2],!1),D=new jt(Z,n);D.receiveShadow=D.castShadow=!0,t.add(D);let J=[0,.7].map($=>[[u,0],[u+.75,.45]].map(([X,ht])=>[$,X,ht])).flat(),Q=($,X,ht)=>{let bt=[];bt.push(d(C,-X,C.h-.5));for(let Nt=0;Nt<=12;Nt++){let lt=Math.PI*(1-Nt/12);bt.push(d(C,Math.cos(lt)*X,C.h+2.9+Math.sin(lt)*(3.1+ht)))}return bt.push(d(C,X,C.h-.5)),bt.map(Nt=>[Nt[0]+C.dx*I*$,Nt[1],Nt[2]+C.dz*I*$])},tt=[Q(0,u,0),Q(.7,u,0),Q(.7,u+.8,.7),Q(0,u+.8,.7)],dt=new jt(Vc(tt,($,X)=>[X*.5,$*.4]),e);dt.castShadow=!0,t.add(dt)}}let a=new Ln(new je(.28,.09,1.7),new dn({color:"#fff0c9"}),r.length),o=new Ae;r.forEach((l,c)=>{o.position.set(l[0],l[1],l[2]),o.rotation.y=l[3],o.updateMatrix(),a.setMatrixAt(c,o.matrix)}),a.computeBoundingSphere(),t.add(a)}function D1(i,t,e){let n=i.feldH,s=Cn.z,r=(p,m=.85,y=0)=>new ae({color:p,roughness:m,metalness:y}),a=(p,m,y,S,b,A=0)=>{let T=new jt(p,m);return T.position.set(y,S,b),T.rotation.y=A,T.castShadow=T.receiveShadow=!0,t.add(T),T},o=new ae({color:"#e6e5de",roughness:.8}),l=(p,m,y,S,b=o)=>{let A=new jt(new sn(y,S).rotateX(-Math.PI/2),b);A.position.set(p,n+.022,m),A.receiveShadow=!0,t.add(A)};for(let p of[1,-1])for(let m=0;m<8;m++)l(p*258,s-9.6+m*2.75,16,1.25);let c=(p,m,y,S,b,A=-Math.PI/2)=>{let T=is(512,160,(v,L,C)=>{v.fillStyle="#e6e5de",v.font='800 130px "Barlow Condensed",Arial',v.textAlign="center",v.textBaseline="middle",v.fillText(p,L/2,C/2+6)},!1),_=new jt(new sn(S,b).rotateX(-Math.PI/2),new ae({map:T,transparent:!0,roughness:.8}));_.position.set(m,n+.026,y),_.rotation.y=A,t.add(_)};l(-212,s,.7,22),c("START",-206,s,12,4),l(188,s,.7,22),l(190,s,.7,22),c("ZIEL",181,s,12,4);for(let p of[100,200,300])l(-212+p,s,.25,22),c(p+" m",-216+p,s+7.4,5,2);let h=r("#9aa3a8",.55,.5),u=r("#23272b",.9),f=r("#c9ccc8",.8);for(let[p,m]of[[-92,"#b3262c"],[-58,"#2c4f7c"],[58,"#3f6b47"]]){let y=s+27,S=11,b=18,A=a(new Rn(S,S,b,24,1,!0,Math.PI/2,Math.PI).rotateX(Math.PI/2).scale(1,.62,1),new ae({color:m,roughness:.6,metalness:.3,side:Ne}),p,n,y+4);a(new ys(S,24,0,Math.PI).scale(1,.62,1),f,p,n,y+4-b/2+.05,Math.PI),a(new je(13,4.6,.1),u,p,n+2.3,y+4-b/2-.03);for(let T of[-1,1])a(new je(3.4,4.6,.16),h,p+T*4.9,n+2.3,y+4-b/2-.12);i.addBox(p,y+4,0,S,b/2,n+6,"haus")}let d=(p,m,y,S)=>{let b=new ke,A=r(S,.35,.1),T=r("#f2f1ec",.4),_=new ae({color:"#223038",roughness:.1,metalness:.4}),v=(C,I,F,Z,D,J=0,Q=0,tt=0)=>{let dt=new jt(C,I);dt.position.set(F,Z,D),dt.rotation.set(J,Q,tt),dt.castShadow=!0,b.add(dt)},L=[[.02,3.6],[.16,3.3],[.34,2.2],[.5,1],[.56,0],[.55,-.9],[.48,-1.5],[.4,-1.9],[.16,-2.05],[0,-2.1]].map(C=>new Jt(C[0],C[1]));v(new $s(L,18).rotateX(Math.PI/2).scale(.95,1.15,1),T,0,1.25,0),v(new vs(.52,16,10).scale(.92,.8,1.5),_,0,1.62,-.35),v(new je(9.4,.14,1.35),T,0,2.12,-.35),v(new je(9.42,.15,.3),A,0,2.12,-.95),v(new je(2.9,.08,.75),T,0,1.38,3.2),v(new je(.09,1.25,.85),A,0,1.95,3.25),v(new Rn(.16,.05,.35,12).rotateX(Math.PI/2),A,0,1.25,-2.2),v(new je(1.75,.12,.04),r("#17181a"),0,1.25,-2.28,0,0,.5);for(let C of[1,-1])v(new Rn(.03,.03,1.75,6),A,C*1.25,1.55,-.35,0,0,C*-1),v(new Rn(.035,.035,.95,6),T,C*.55,.66,-.2,0,0,C*.75),v(new Zi(.17,.075,8,16).rotateY(Math.PI/2),r("#17181a"),C*.88,.25,-.2);v(new Rn(.03,.03,.7,6),T,0,.6,-1.5),v(new Zi(.14,.065,8,16).rotateY(Math.PI/2),r("#17181a"),0,.21,-1.5),b.position.set(p,n,m),b.rotation.y=y,t.add(b),i.addBox(p,m,y,1.1,3,n+2.4,"haus");for(let C of[-1,1])for(let I of[2,3.2,4.3])i.addCircle(p+Math.cos(y)*I*C,m-Math.sin(y)*I*C,.35,0,"mast")};d(-28,s+22,.5,"#c4161d"),d(24,s+21,-.35,"#1742c8"),d(88,s+22,2.6,"#d9a520"),a(new Rn(.05,.07,6,8),o,120,n+3,s+18);let g=a(new Rn(.42,.22,2.3,12,3,!0).rotateZ(Math.PI/2),new ae({side:Ne,color:"#f0641e",roughness:.9}),121.2,n+5.8,s+18);g.rotation.z=-.16,i.addCircle(120,s+18,.15,n+6,"mast");let x=is(1024,200,(p,m,y)=>{p.fillStyle="#15161a",p.fillRect(0,0,m,y),p.fillStyle="#fff",p.font='italic 800 120px "Barlow Condensed",Arial',p.textAlign="center",p.textBaseline="middle",p.fillText("400 METER",m/2,y/2+6)},!1);for(let p of[-212,189]){for(let m of[1,-1])a(new je(.4,7,.4),r("#c4161d"),p,n+3.5,s+m*13),i.addCircle(p,s+m*13,.35,99,"mast");for(let m of[1,-1])a(new sn(26,2),new ae({map:x,roughness:.6}),p+m*.22,n+6.6,s,m*Math.PI/2);a(new je(.4,2.1,26),r("#15161a"),p,n+6.6,s)}}var qc=[null,["Fu\xDF links",450],["Fu\xDF rechts",450],["Side Kick",500],["Seat Stand",550]];function vo(i){return i.wh&&!i.crash&&!i.air&&i.P-i.Ps>.22&&i.speed>1}var Mo=class{selected=0;key=0;age=0;weights=[0,0,0,0,0];toggle(t,e){let n=vo(e);this.selected===t?this.selected=0:qc[t]&&n&&(this.selected=t),this.start(n?this.selected:0)}start(t){t!==this.key&&(this.key=t,this.age=0)}update(t,e){let n=vo(e);this.start(n?this.selected:0),this.key&&(this.age+=t);let s=1-Math.exp(-t*(n?9:20));for(let r=1;r<this.weights.length;r++){let a=this.key===r?1:0;this.weights[r]+=(a-this.weights[r])*s,Math.abs(a-this.weights[r])<.001&&(this.weights[r]=a)}}};function F1(){let t=new Uint8Array(147456);for(let n=0;n<192;n++)for(let s=0;s<192;s++){let r=Math.abs((s+.5)/192-.5)*.22,a=Math.abs((n+.5)/192-.5)*.22,o=Math.abs(Math.max(a,.8660254*r+.5*a)-.046),l=.64*Math.exp(-o/.008)+.25*Math.exp(-o/.02);t.set([255,12,4,Math.round(255*l)],4*(n*192+s))}let e=new gs(t,192,192);return e.magFilter=Je,e.minFilter=Dn,e.generateMipmaps=e.needsUpdate=!0,new dn({map:e,transparent:!0,depthWrite:!1,blending:so,toneMapped:!1,fog:!1})}function r0(i){let t=new ke;t.name="555 \xB7 Hexagon Angel Eye",t.position.set(0,-.124,-.099),t.quaternion.copy(i.quaternion).invert(),t.rotateY(Math.PI),i.add(t);let e=(c,h,u)=>{let f=new jt(c,h);return f.position.z=u,t.add(f),f},n=new ae({color:3158328,metalness:.8,roughness:.28}),s=new ae({color:7633025,metalness:.86,roughness:.21}),r=new ae({color:592141,metalness:.24,roughness:.44}),a=c=>new dn({color:c,toneMapped:!1}),o=(c,h,u,f,d,g=6)=>{let x=new Rn(h,c,f-u,g,1,!1,Math.PI/2);return x.rotateX(Math.PI/2),e(x,d,(u+f)/2)};o(.073,.069,-.032,.007,r),o(.069,.065,.007,.011,n),e(new Js(.062,.064,6),s,.0112),o(.059,.058,.011,.015,a(16711698)),e(new Js(.051,.055,6),a(16733766),.0152),o(.047,.044,.0153,.017,r),o(.034,.031,.017,.02,n,40),e(new Js(.028,.029,40),s,.0202);let l=new mn({color:725024,metalness:.34,roughness:.15,clearcoat:1,clearcoatRoughness:.08});e(new vs(.027,32,16),l,.02).scale.z=.35,e(new sn(.22,.22),F1(),.021)}var Ui=9.81,Nf=.2545,Yc=.262,a0=.43,Df=.437,Ge=O,Ts={gelse:{name:"Gelse",typ:"Moped",txt:"Zwei G\xE4nge, schaltet von selber. Serie f\xE4hrt sie 45 km/h. Mit dem Sportzylinder zieht sie kr\xE4ftiger an.",pop:12.5,two:!0,s:.795,auto:!0,r:.268,sit:[-.185,.24,.16],ft:[.135,.345,-.08],grip:[.3,1.02,-.155],tail:[[-.325,.134],[-.322,.19],[-.2,.5]],tune:[.4,.4,.9]},gams:{name:"Gams 125",typ:"Viertakt",txt:"Leicht und gutm\xFCtig. F\xFCrn Wheelie musst ordentlich am Lenker rei\xDFen.",pop:8.2,two:!1,s:.97,tune:[.38,.42,.95]},krampus:{name:"Krampus 300",typ:"Zweitakt",txt:"Unten rum brav, dann rei\xDFt das Powerband an und h\xF6rt nimmer auf. Nix f\xFCr Nerv\xF6se.",pop:6.6,two:!0,pb:[.32,.46,.62,1.22,.93],s:1,tune:[.86,.82,.78]},hornisse:{name:"Hornisse 125",typ:"Zweitakt",txt:"Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.",pop:7.4,two:!0,pb:[.3,.6,.73,1.2,.95],s:.97,slip:.535,tune:[.9,.8,.9]},lawine:{name:"Lawine 450",typ:"Viertakt",txt:"Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.",pop:5.6,two:!1,s:1,tune:[1,1,.6]},foehn:{name:"F\xF6hn 500",pro:!0,typ:"Viertakt",txt:"Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.",pop:5.4,two:!1,s:1,qs:.085}};Ad(Ts);for(let[i,t]of Object.entries(Ts))Object.assign(t,Wo(i,{kit:"S"},1));var U1=.8,o0=1.32,zf=Math.PI/2-U1;function O1(i,t,e,n,s,r,a,o,l){let c=Math.max(0,s)*Qt(.15,.85,e),h=1-Qt(.14,.46,o),u=n*(1.08+11.8*h*c)*(1-r),f=(a?1.65*c:0)-3.15*(1-c)+2.4*Math.min(0,s),d=r*(3.15+6.9*Qt(.15,.38,l));return 1.85*Math.sin(i-zf)+u+f-d-(4+3.3*Math.abs(t))*t}var gi=.7,z1=.64,pr=.305,Es=.1,ha=.27,fa=z1-pr,dr=fa+Es,Ff=.3,B1=52,k1=46,H1={asphalt:1,gravel:.66,dirt:.74,grass:.56},Kc=class{constructor(t){this.w=t,this.ev=[],this.spec=Ts.gams,this.reset(-12,154,-1.35)}reset(t,e,n){this.stunt=new Mo,this.why="",this.rearHold=0,this.pullTime=0,Object.assign(this,{x:t,z:e,yaw:n,vx:0,vz:0,P:0,om:0,stop:0,som:0,lean:0,st:0,thr:0,gear:0,rpm:.16,air:!1,airT:0,vy:0,crash:0,beta:0,spin:0,spinF:0,cutTimer:0,cutCount:0,cut:!1,limiterHold:0,flip:0,rot:0,yawV:0,surf:"asphalt",shift:0,pose:0,poseK:"",slideV:0,lrV:0,bail:null,cr:Es,cf:Es,Fr:5,Ff:5,off:0,fT:0,acc:0,wh:!1,scr:0,press:0,hitOm:0}),this.L=1.485*this.spec.s,this.XF=this.L-gi,this.y=this.gh(t,e);let s=this.fwd();this.Pg=this.Ps=this.P=Math.atan2(this.gh(t+s.x*this.L,e+s.z*this.L)-this.y,this.L);let r=Math.cos(this.P),a=Math.sin(this.P);this.cx=t+s.x*(gi*r-fa*a),this.cz=e+s.z*(gi*r-fa*a),this.Y=this.y+pr+gi*a+fa*r,this.place()}place(){let t=this.fwd(),e=Math.cos(this.P),n=Math.sin(this.P),s=gi*e-fa*n;this.hx=this.cx-t.x*s,this.hz=this.cz-t.z*s,this.hy=this.Y-gi*n-fa*e;let r=this.cr-Es;this.x=this.hx-t.x*n*r,this.z=this.hz-t.z*n*r,this.y=this.hy+e*r-pr}emit(t,e){this.ev.push([t,e])}gh(t,e){return this.w.ground(t,e).h}slope(){let t=this.fwd();return Math.atan2(this.gh(this.x+t.x*this.L,this.z+t.z*this.L)-this.y,this.L)}fwd(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}get speed(){return Math.hypot(this.vx,this.vz)}step(t,e){let n=this.spec,s=this.w;if(n.auto&&(this.man=!1),this.gear>=n.g.length&&(this.gear=n.g.length-1),this.crash){this.stepCrash(t);return}let r=this.fwd(),a={x:-r.z,z:r.x},o=this.vx*r.x+this.vz*r.z,l=this.vx*a.x+this.vz*a.z,c=Math.hypot(o,l);this.st+=gt(e.steer-this.st,-t*5.5,t*5.5),this.thr+=gt(e.gas-this.thr,-t*9,t*5);let h=s.ground(this.x,this.z);this.surf=h.type;let u=H1[h.type]*(n.mu&&n.mu[h.type]||1),f=n.g;if(this.shift>0)this.shift-=t;else if(this.man){let wt=Math.sign(this.want||0);if(this.want=(this.want||0)-wt,wt>0&&this.gear<f.length-1)this.gear++,this.shift=n.qs||.12,this.emit("shift");else if(wt<0&&this.gear){this.gear--,this.shift=.07;let ie=o/f[this.gear]-1;ie>.04&&!this.air&&(this.emit("ueberdreht",ie),this.kick=(Math.abs(this.st)>.15?Math.sign(this.st):Math.abs(this.lean)>.08?Math.sign(this.lean):Math.random()<.5?1:-1)*Math.min(1,.45+ie*1.1)),this.emit("down")}}else{let wt=n.hard&&this.thr>.88&&!this.air&&this.gear<f.length-1;wt?(o>=f[this.gear]*.984||this.limiterHold>0)&&(this.limiterHold+=t):this.limiterHold=0,(wt?this.limiterHold>=.075:o>f[this.gear]*.97)&&this.gear<f.length-1&&!this.air?(this.limiterHold=0,this.gear++,this.shift=n.qs||.16,this.emit("shift")):this.gear&&o<f[this.gear-1]*(n.pb&&this.thr>.8?n.pb[2]+.03:.62)&&(this.gear--,this.shift=n.qs||.1,this.emit("down"))}let d=Math.max(n.idle,o/f[this.gear]);if(d<(n.slip&&!this.gear?.72:.5)&&(d=Math.max(d,n.idle+this.thr*(n.slip&&!this.gear?n.slip:n.pb?.39:.42))),this.air)d=Math.max(d,.25+this.thr*.75);else{let wt=gt((this.slideV-1.5)/5,0,1)*this.thr;d+=Math.max(0,.93-d)*wt,(Math.abs(this.lean)>.1||wt>0)&&(d=Math.min(d,this.man?Math.max(.965,o/f[this.gear]):.965))}this.hitT>0&&d<.9&&(d=Math.min(.93,d+.1*this.hitT/.5*(this.hs||0)));let g=!this.air&&e.brake>.5&&o<1.5&&this.thr>.1&&!this.wh;g&&(d=Math.max(d,n.idle+this.thr*(1.04-n.idle))),this.rpm+=(Math.min(d,this.man&&!this.air?1.42:1.03)-this.rpm)*Math.min(1,t*(this.air?6:14));let x=this.rpm;Xo(this,t,n.hard,!this.air&&(this.limiterHold>0||o/f[this.gear]>=.984)),n.pb&&this.shift>0&&this.inBand&&(this.inBand=!1,this.re=1),this.hitT=Math.max(0,(this.hitT||0)-t);let p=this.hitT/.5*(this.hs||0);if(this.band=n.pb?Qt(n.pb[1],n.pb[2],x)*(x<1.01?1:.6)*this.thr:0,this.band>.75&&!this.inBand&&!g&&this.shift<=0){let wt=this.re?.45:1;this.re=0,this.hitT=.5,this.hs=wt,this.emit("band",wt),!this.wh&&!this.air&&Math.abs(this.lean)<.35&&this.gear<3&&(this.om+=.75*wt)}this.band<.3&&this.shift<=0&&(this.re=0),this.inBand=this.band>(this.inBand?.4:.75);let m=n.limit*Math.min(1,Math.max(n.idle,o/f[this.gear])),y=this.gear===0?Math.max(m,Math.min(x,.79)*n.limit):m,S=yh(n,this.gear,y),b=this.shift>0||g||this.cut||o>=f[this.gear]?0:this.thr*Math.min(11.5,S);if(this.man){this.limiterHold=0;let wt=o/f[this.gear];this.gear&&(b*=Ht(.36,1,Qt(.12,.52,wt))*(wt>.5?1:Math.min(1,2.4*f[0]/f[this.gear]))),wt>1?(b=0,o-=Math.min(2.5+6.5*gt((wt-1)/.5,0,1),(wt-1)*60)*(this.air?0:u)*t):this.thr<.05&&o>2&&(o-=wt*wt*1.6*t)}let A=this.ov=this.man&&!this.air&&c>5?gt((o/f[this.gear]-1.02)/.42,0,1):0;this.ot=A?(this.ot||0)+t:0,this.kick&&A&&!this.wh&&(l-=this.kick*Math.min(.7,c*.03)),this.kick=0;let T=this.air?0:e.brake,_=this.air?0:e.rear,v=this.wh,L=this.stop>.02,C=!this.air&&Math.abs(l)>2&&c>5,I=gt((this.Fr+this.Ff)/Ui,.25,1.5);this.rearHold=v&&_>.05?this.rearHold+t:0;let F=v?_*Ht(.48,1,Qt(.15,.38,this.rearHold)):_,Z=0,D=0;if(this.air){if(this.yawV+=(-e.steer*(e.rear?5.2:1.1)-this.yawV)*Math.min(1,t*4),this.yaw+=this.yawV*t,this.rot+=this.yawV*t,this.lean+=(e.steer*(e.rear?.35:.75)-this.lean)*Math.min(1,t*5),!e.rear&&!e.steer&&Math.abs(this.rot)<1.2){let wt=-this.rot*3.2*t;this.yaw+=wt,this.rot+=wt}}else{let wt=12.5*u*I;_&&c>3?wt*=.34:A>.05?wt*=Ht(.95,.72,A):C&&this.thr>.35?wt*=.46:C&&(wt*=.72),this.thr>.8&&n.a>8&&Math.abs(this.st)>.75&&c<17&&c>5&&!v&&(wt*=.72),this.hitT>0&&(wt*=1-.22*this.hitT/.5*(this.hs||0));let ie=s.ground(this.x+a.x*.5,this.z+a.z*.5).h-s.ground(this.x-a.x*.5,this.z-a.z*.5).h;h.type!=="asphalt"&&Math.abs(ie)<1.2&&(l-=Ui*ie*.55*t);let re=Math.hypot(o,l);l+=gt(-l*9,-wt,wt)*t,C&&(o+=(re-Math.hypot(o,l))*.62*Math.sign(o)),this.scr>.05&&(o-=Math.sign(o)*Math.min(Math.abs(o),1)*(2.3+(h.type==="asphalt"?0:2.5))*t);let de=n.rolling+(this.thr<.05&&o>1?(n.two?.55:1.04)*(.6+this.rpm):0);{let j=n.knob?.5:1;h.type==="grass"?de+=(1.1+Math.abs(o)*.085)*j:h.type==="gravel"?de+=.6*j:h.type==="dirt"?de+=(.5+Math.abs(o)*.02)*j:n.knob&&(de+=.25)}o-=(Math.sign(o)*Math.min(Math.abs(o),1)*de+n.c*o*Math.abs(o))*t;let ve=(v?5.5:L?3:10.8)*Ht(1,u,.8)*Math.min(1,I+.15),B=Math.min(Math.abs(o)*.36,ve/Math.max(c,1));if(Z=-this.st*B*Math.sign(o||1),_&&c>4&&!v?Z-=this.st*1.5:A>.05&&!v&&(Z+=Math.sin(this.ot*21)*.16*A*Math.exp(-this.ot*1.6)),C&&(Z+=gt(-l/c,-1,1)*1.35,Z-=this.st*.72*this.thr),v){let j=this.st*Ht(.1,.36,Qt(2,9,c));this.lrV+=((j-this.lean)*16-this.lrV*7.5)*t,this.lean+=this.lrV*t,this.yawV+=(-Ui*Math.tan(this.lean)/Math.max(c,5.5)*Math.sign(o||1)-this.yawV)*Math.min(1,t*7)}else this.lrV=0,this.yawV+=(Z-this.yawV)*Math.min(1,t*9*Math.min(1,I+.2));this.yaw+=this.yawV*t,this.beta=c>4?Math.atan2(l,Math.abs(o)):0,this.slideV=Math.abs(l);let w=gt(-Math.atan(c*this.yawV/Ui)*.95,-.92,.92);if(v||(this.lean+=(w-this.lean)*Math.min(1,t*8)),Math.abs(this.beta)>1.32&&c>9)return this.doCrash("Lowside")}T&&o<.6&&this.thr<.05&&(o=Math.max(o-3*t,-2));let J=o,Q=this.air?this.vx:r.x*o+a.x*l,tt=this.air?this.vz:r.z*o+a.z*l;this.cx+=Q*t,this.cz+=tt*t;let dt=this.fwd(),$=this.XF,X=e.body,ht=.1*X,bt=(wt,ie)=>{let re=Math.cos(this.P),de=Math.sin(this.P),ve=wt*re+(dr-ie)*de,B=this.cx+dt.x*ve,w=this.cz+dt.z*ve,j=this.gh(B,w),G=this.gh(B+dt.x*.22,w+dt.z*.22),V=this.gh(B-dt.x*.22,w-dt.z*.22),Y=G-j>.6||j-V>.6;return{h:j,s:Y?0:Math.atan2(G-V,.44)}},Nt=bt(-gi,this.cr),lt=bt($,this.cf),St=Math.cos(this.P);this.Pg=St<.45&&!this.air?Nt.s:Math.atan2(lt.h-Nt.h,Math.max(this.L*Math.abs(St),.6)),this.Ps+=gt(this.Pg-this.Ps,-1.1*t,9*t);let Rt=this.P-this.Ps,Dt=4,_t=t/Dt,At=0,Wt=0,Ft=0,oe=0,Me=b*Ht(1,u,.25);for(let wt=0;wt<Dt;wt++){let ie=Math.cos(this.P),re=Math.sin(this.P),de=-Ui,ve=0,B=[];for(let[q,k,nt,E]of[[-gi,Nt,"cr",B1],[$,lt,"cf",k1]]){if(nt==="cr"&&this.wh&&!this.air&&re>.8){let pt=this.cr+(.05+Es*.9*ie-this.cr)*Math.min(1,_t*8),N=k.h+pr+gi*re+(dr-pt)*ie;if(N>this.Y-.12){this.cr=pt,this.Y=N,this.vy=Math.tan(k.s)*o,B.push([nt,k,-gi*ie+(dr-pt)*re,-gi*re-(dr-pt)*ie-pr,-Math.sin(k.s),Math.cos(k.s),Ui]),Ft+=Ui/Dt;continue}}if(nt==="cf"&&this.wh&&re>.8){this.cf=0;continue}let M=this[nt],U=ie>.3?dr-(this.Y+q*re-k.h-pr)/ie:this.Y-k.h<.55?9:-1;if(U<=0){this[nt]=Math.max(0,M-2.2*_t);continue}if(U>ha+.3){if((this.air||c<8)&&!this.air&&c<8){this.vx*=-.3,this.vz*=-.3,this.cx-=Q*t*2,this.cz-=tt*t*2,this.place();return}if(this.air&&ie<.3||!this.air||U>1.2)return this.doCrash(this.air?"Verlandet":"Wand")}let it=q*ie+(dr-Math.min(U,ha))*re,K=q*re-(dr-Math.min(U,ha))*ie-pr,rt=-Math.sin(k.s),ft=Math.cos(k.s),H=(o-this.om*K)*rt+(this.vy+this.om*it)*ft;this.air&&(Wt=Math.max(Wt,-H));let W=E*U-H*(H<0?5:7)+(U>.2?420*(U-.2):0);if(W=gt(W,0,130),U>ha){let pt=H<0?-H/(1+(it*ft-K*rt)**2/Ff):0;this.vy+=pt*ft,o+=pt*rt*.35,this.om+=pt*(it*ft-K*rt)/Ff*.55,this.Y+=(U-ha)*.5,U=ha}this[nt]=U,B.push([nt,k,it,K,rt,ft,W]),nt==="cr"?Ft+=W/Dt:oe+=W/Dt}let w=B.find(q=>q[0]==="cr"),j=B.find(q=>q[0]==="cf"),G=0;for(let[q,k,nt,E,M,U,it]of B){let K=u*1.55*Math.max(it,1.5),rt=0,ft=Math.sign(o)*Math.min(1,Math.abs(o)*2);q==="cr"?(rt+=gt(Me,-K,K),rt-=ft*Math.min(K*.9,(C?2.6:4.2)*u*F)):rt-=ft*Math.min(K,7.6*u*T*(v?0:1)),q==="cr"&&T&&!v&&(rt-=ft*Math.min(K*.5,1.9*u*T));let H=rt*U+it*M*.9,W=it*U-rt*M;At+=H/Dt,de+=W;let pt=nt+ht;ve+=(pt*W-E*rt*U-E*it*M*.4)/Ff,o+=H*_t}let V=w&&!j,Y=j&&!w;if(V&&!this.air&&(ie>.2||this.wh))G=O1(Rt,this.om,c,this.thr,X,_,e.scrape,this.pullTime,this.rearHold),X>0&&this.thr>0&&(this.pullTime+=_t),this.vy+=G*.62*Math.max(0,ie)*_t;else if(Y&&!this.air&&(this.stop>.015||T)&&c>.5){let q=Math.max(0,-Rt),k=-Ui*.62/o0*Math.cos(q)*1.2;T&&c>1.2&&(k+=(9.2*u*T*.6+Math.max(0,-X)*5.2)/o0-Math.max(0,X)*5),q>.4&&(k-=(q-.4)*7),G=-k,this.om*=1-2*_t,this.vy+=k*.7*_t}else G=ve,!this.air&&B.length&&(X>0&&this.thr>.15&&!T&&!_&&(G+=X*(n.pop+12)*this.thr*Qt(.15,.81,o)),X<0&&T&&(G+=X*7),X>0&&!T&&!_&&c>4&&(G+=X*2.2)),this.om*=1-(B.length?3.2:0)*_t;if(!B.length&&this.air){let q=Math.atan2(this.vy,Math.max(c,3))*(this.vy<0?.8:.55),k=Math.abs(this.flip)>2.2;if(Math.abs(X)>.1)G=gt(X*6.2-this.om*1.05,-9,9)*1.15;else{let nt=Math.atan2(Math.sin(q-this.P),Math.cos(q-this.P));G=(k&&Math.abs(nt)>1?0:gt(nt,-.8,.8)*7)-this.om*2.6}}this.om=gt(this.om+G*_t,-9,9),this.vy+=de*_t,this.P+=this.om*_t,this.Y+=this.vy*_t,this.air&&(this.flip+=this.om*_t)}if(this.Fr+=(Ft-this.Fr)*Math.min(1,t*20),this.Ff+=(oe-this.Ff)*Math.min(1,t*20),this.acc=At,this.air){let wt=o-J;this.vx+=r.x*wt,this.vz+=r.z*wt}else Math.abs(o)<.3&&!this.thr&&!T&&Math.abs(Math.sin(this.Pg))<.12&&(o*=1-4*t),this.vx=r.x*o+a.x*l,this.vz=r.z*o+a.z*l;let Yt=Ft>0,Ce=oe>0;if(this.wh=!this.air&&Yt&&!Ce&&Rt>.05,this.fT=Ce&&!Yt&&!this.air?this.fT+t:0,this.stop=this.fT>.03&&(T||this.stop>.02)?Math.max(0,this.Ps-this.P):0,this.stop>1.1)return this.doCrash("\xDCberschlag");if(this.wh&&Rt>2)return this.doCrash("Hintn obi");if(!this.air&&!this.wh&&St<.25&&Math.abs(Rt)>1.25)return this.doCrash("Hintn obi");Ce&&(this.pullTime=0),this.place();let Se=!1;if(this.wh&&Rt>1){let wt=this.fwd();for(let[ie,re]of n.tail||[[-.285,.49],[-.237,.655]]){let de=n.tail?1:n.s,ve=ie*de,B=re*de,w=Math.cos(this.P),j=Math.sin(this.P),G=ve*w-B*j,V=this.hy+ve*j+B*w-this.gh(this.hx+wt.x*G,this.hz+wt.z*G);V<.006&&(Se=!0,this.tx=this.hx+wt.x*G,this.tz=this.hz+wt.z*G,this.ty=this.hy+ve*j+B*w-V,V<0&&(this.P+=gt(V/Math.max(.3,B*j-ve*w),-.08,0)))}}if(Se){if(!this.scr&&(this.hitOm=this.om,this.emit("scrape",this.om),this.om>1.95))return this.doCrash("Hintn obi");this.om=Math.min(this.om,0),this.scr=.12;let wt=.15+.45*this.thr+.03*Me+(e.scrape?.18:0)-2.5*_;if(this.press=gt(this.press+wt*t,0,1),this.press>=1)return this.doCrash("Hintn obi");c<2&&(this.om-=.9),this.place()}else this.scr=Math.max(0,this.scr-t),this.scr||(this.press=0);if(!Yt&&!Ce)this.off+=t,!this.air&&this.off>.05&&(this.air=!0,this.airT=this.off,this.flip=0,this.rot=0,this.yawV*=.3,this.stop=0,this.wh=!1,this.om=gt(this.om,-1.2,1.6),this.x0=this.x,this.z0=this.z,this.emit("jump")),this.air&&(this.airT+=t);else if(this.off=0,this.air){let wt=Yt&&Ce?this.Pg:Yt?Nt.s:lt.s,ie=Math.atan2(Math.sin(this.P-this.Pg),Math.cos(this.P-this.Pg)),re=this.fwd(),de=this.vx*re.x+this.vz*re.z,ve=Math.abs(Math.atan2(this.vx*-re.z+this.vz*re.x,de)),B=Wt;if(ie>1||ie<-.75||B>21||this.pose>.55&&this.airT>.25)return this.doCrash(this.pose>.55?"Haxn no oben":"Verlandet");if(ve>1&&c>4&&ve<2.3)return this.doCrash("Quer aufkemma");if(this.air=!1,this.Ps=this.Pg,this.P=this.Pg+ie,this.om=gt(this.om*.35,-3,X>.1?1:.2),ve>2.3){this.yaw+=Math.PI,this.P=-this.P;let w=this.fwd();this.cx=this.x-w.x*0,this.cz=this.z,this.Pg=this.Ps=-this.Pg,this.place()}this.emit("land",{t:this.airT,vn:B,flips:Math.round(Math.abs(this.flip)/6.283+(Math.abs(this.flip)>4.6?.12:-.2)),back:this.flip>0,spin:Math.round(Math.abs(this.rot)/Math.PI)*180,dist:Math.hypot(this.x-this.x0,this.z-this.z0),clean:Math.abs(ie)<.25}),this.airT=0}(Math.abs(this.x)>Ot-12||Math.abs(this.z)>Ot-12)&&(this.vx*=-.4,this.vz*=-.4,this.x=gt(this.x,13-Ot,Ot-13),this.cx=gt(this.cx,13-Ot,Ot-13),this.cz=gt(this.cz,13-Ot,Ot-13),this.place());let we=this.air?this.spin:o/.305+(this.slideV>2?this.thr*14:0);this.spin=this.air?Ht(this.spin,o/.305+this.thr*30,t*3):e.rear&&c>3?this.spin*(1-8*t):we,this.spinF=this.Ff<.05||this.air?this.spinF*(1-.5*t):o/.3,this.collide(),this.stunt.update(t,this)}collide(){let t=this.fwd();for(let e of[.15,1.35]){let n=this.x+t.x*e,s=this.z+t.z*e,r=this.y+(this.air?Math.sin(this.P)*e:0),a=(l,c,h,u)=>{let f=-(this.vx*l+this.vz*c);if(this.x+=l*h,this.z+=c*h,this.cx+=l*h,this.cz+=c*h,this.hx+=l*h,this.hz+=c*h,f>0){if(f>(u==="leit"?8.5:u==="reifen"?9:u==="zaun"||u==="tunnel"?8:6))return this.vx+=l*f*1.35,this.vz+=c*f*1.35,this.doCrash({kuh:"Muuuh!",baum:"Baum",haus:"Hauswand",auto:"Blechschaden",heu:"Heuballen",leit:"Leitschiene",zaun:"Weidezaun",mast:"Mast",rentner:"Hoit aus, Bua!",tunnel:"Tunnelwand"}[u]||"Eini grennt"),!0;this.vx+=l*f*1.15,this.vz+=c*f*1.15,f>2&&this.emit("thump",f/8)}},o=!1;if(this.w.near(n,s,l=>{if(o||r>l.h)return;let c=n-l.x,h=s-l.z,u=l.r+.28,f=Math.hypot(c,h);f<u&&f>.001&&(o=a(c/f,h/f,u-f,l.kind))}),o)return;for(let l of this.boxesNow||this.w.boxes){let c=n-l.x,h=s-l.z;if(Math.abs(c)>l.r+1||Math.abs(h)>l.r+1||r>l.top)continue;let u=c*l.c-h*l.s,f=c*l.s+h*l.c,d=l.hw+.28-Math.abs(u),g=l.hd+.28-Math.abs(f);if(d<=0||g<=0)continue;let[x,p,m]=d<g?[Math.sign(u)*l.c,-Math.sign(u)*l.s,d]:[Math.sign(f)*l.s,Math.sign(f)*l.c,g];if(l.kind==="auto"&&-(this.vx*x+this.vz*p-(l.vx*x+l.vz*p))>6)return this.vx=l.vx*.6+x*3,this.vz=l.vz*.6+p*3,this.x+=x*m,this.z+=p*m,this.doCrash("Blechschaden");if(a(x,p,m,l.kind))return}}}doCrash(t){if(this.stunt=new Mo,this.wh=!1,this.crash)return;this.crash=.001,this.why=t;let e=this.speed;this.emit("crash",t),this.gy=this.y,this.slideSide=Math.sign(this.lean||this.beta||1)||1,this.cp=this.P,this.stop=0,this.cvy=this.air?this.vy:1+e*.05,this.air=!1,this.bail={p:new Ge(this.x-Math.sin(this.yaw)*.6,this.y+1.2,this.z-Math.cos(this.yaw)*.6),v:new Ge(this.vx*.95,2.6+e*.1,this.vz*.95),r:new fn(0,this.yaw,0),w:new Ge(-2-e*.22,(Math.random()-.5)*3,(Math.random()-.5)*4),rest:0}}stepCrash(t){this.crash+=t;let e=this.bail,n=this.x+this.vx*t,s=this.z+this.vz*t,r=!1;this.w.near(n,s,u=>{this.y<u.h&&Math.hypot(n-u.x,s-u.z)<u.r+.5&&(r=!0)});for(let u of this.w.boxes){let f=n-u.x,d=s-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.5&&Math.abs(f*u.s+d*u.c)<u.hd+.5&&this.y<u.top&&(r=!0)}r?(this.vx*=-.25,this.vz*=-.25):(this.x=n,this.z=s);let a=this.gh(this.x,this.z);if(this.cvy-=Ui*t,this.y+=this.cvy*t,this.y<a){this.cvy<-3&&this.emit("thump",Math.min(1,-this.cvy/10)),this.y=a,this.cvy=Math.max(0,-this.cvy*.25);let u=Math.max(0,1-7.5*t/Math.max(this.speed,.1));this.vx*=u,this.vz*=u}let o=Math.atan2(Math.sin(this.cp),Math.cos(this.cp));this.cp=o+(this.slope()-o)*Math.min(1,t*4),this.P=this.cp,this.lean+=(this.slideSide*1.42-this.lean)*Math.min(1,t*5),this.yaw+=this.slideSide*-.25*this.speed*t*.4,this.spin*=1-t,this.spinF*=1-t,this.thr=0,this.rpm+=(this.spec.idle-this.rpm)*t*3,e.v.y-=Ui*t;let l=e.p.clone().addScaledVector(e.v,t),c=!1;for(let u of this.w.boxes){let f=l.x-u.x,d=l.z-u.z;Math.abs(f*u.c-d*u.s)<u.hw+.4&&Math.abs(f*u.s+d*u.c)<u.hd+.4&&l.y<u.top&&(c=!0)}this.w.near(l.x,l.z,u=>{l.y<u.h&&Math.hypot(l.x-u.x,l.z-u.z)<u.r+.35&&(c=!0)}),c?(e.v.x*=-.3,e.v.z*=-.3):e.p.copy(l);let h=this.gh(e.p.x,e.p.z)+.2;if(e.p.y<h){e.p.y=h,e.v.y<-2&&this.emit("thump",Math.min(1,-e.v.y/9)),e.v.y=Math.abs(e.v.y)*.28;let u=Math.max(0,1-9*t/Math.max(Math.hypot(e.v.x,e.v.z),.1));e.v.x*=u,e.v.z*=u,e.w.multiplyScalar(1-5*t),e.rest=Math.min(1,e.rest+t*1.6)}if(e.r.x+=e.w.x*t,e.r.y+=e.w.y*t*.5,e.r.z+=e.w.z*t,e.rest>0){let u=Math.round((e.r.x-Math.PI/2)/Math.PI)*Math.PI+Math.PI/2;e.r.x+=(u-e.r.x)*Math.min(1,t*6*e.rest),e.r.z*=1-t*3}}},ua=new He,l0=new Vt,bo=new Ge,da=new Ge,pa=new Ge,xn=new Ge,Uf=new Ge;function c0(i,t,e,n){da.subVectors(t,e).normalize(),pa.copy(n).negate(),pa.addScaledVector(da,-pa.dot(da)).normalize(),bo.crossVectors(da,pa),l0.makeBasis(bo,da,pa),i.quaternion.setFromRotationMatrix(l0),i.position.copy(t)}function mr(i,t,e,n,s,r,a){xn.subVectors(n,e);let o=xn.length(),l=n.clone();o>(s+r)*.999&&(o=(s+r)*.999,l.copy(e).addScaledVector(xn.normalize(),o)),xn.subVectors(l,e).normalize();let c=gt((s*s+o*o-r*r)/(2*s*o),-1,1),h=Math.sqrt(1-c*c);Uf.copy(a).addScaledVector(xn,-a.dot(xn)).normalize();let u=e.clone().addScaledVector(xn,s*c).addScaledVector(Uf,s*h),f=Uf.clone();c0(i,e,u,f),c0(t,u,l,f)}var h0=new He,u0=new fn,f0=(i,t)=>new Ge(i.x*t,i.y,i.z),Of=new WeakMap;function G1(i){if(Of.has(i.geometry))return Of.get(i.geometry);let t=i.geometry,e=t.attributes.position.count,n=new ue,s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new Ge,l=[0,1,2].map(c=>t.attributes["_w"+c]);for(let c=0;c<e;c++){o.fromBufferAttribute(t.attributes.position,c).applyMatrix4(i.matrixWorld).toArray(s,c*3);let h=[];l.forEach((f,d)=>h.push([f.getX(c),d*3],[f.getY(c),d*3+1],[f.getZ(c),d*3+2])),h.sort((f,d)=>d[0]-f[0]);let u=h[0][0]+h[1][0]+h[2][0]+h[3][0]||1;for(let f=0;f<4;f++)r[c*4+f]=h[f][1],a[c*4+f]=h[f][0]/u}n.setAttribute("position",new ee(s,3));for(let c of["normal","uv","color"])t.attributes[c]&&n.setAttribute(c,t.attributes[c]);return n.setAttribute("skinIndex",new ee(r,4)),n.setAttribute("skinWeight",new ee(a,4)),n.setIndex(t.index),Of.set(i.geometry,n),n}function V1(i){return i.auto||i.cc?{y:.787,slope:.045}:i.angelEye?{y:.941,slope:.16}:i.base==="foehn"?{y:.98,slope:.17}:i.base==="lawine"?{y:.94,slope:.17}:i.base?{y:.933,slope:.15}:i.pro?{y:.957,slope:.11}:{y:.937,slope:.09}}var Zc=class{constructor(t,e,n=r=>r,s={}){this.S=s,this.r0=s.r||.305,this.root=new ke,this.root.rotation.order="YXZ",this.tilt=new ke,this.root.add(this.tilt);let r=this.m=t;this.tilt.add(r);let a=r.getObjectByName("bike").scale.x;this.s=a,r.position.set(0,-this.r0*a,s.base?-s.s*1.485/2:-.72*a),r.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0,m.material.map&&(m.material.map.anisotropy=8),m.material.normalMap&&(m.material.normalMap.anisotropy=4),m.material.name==="drl"&&(m.material.emissiveIntensity=2.2))});for(let m of["chassis","swing","steer","fork","wheelF","wheelR"])this[m]=r.getObjectByName(m);this.b=r.getObjectByName("bike"),s.angelEye&&r0(this.steer),s.base==="foehn"&&r.traverse(m=>{if(!/Seitenst/.test(m.name)||/Seitenst/.test(m.parent?.name||""))return;let y=-.11,S=.205,b=-1.48,A=Math.cos(b),T=Math.sin(b);m.rotation.x=b,m.position.set(0,y-(y*A-S*T),S-(y*T+S*A))}),this.frontRadius=this.wheelF.userData.radius||s.rf||s.r||.3,this.rearRadius=this.wheelR.userData.radius||this.r0,this.armLength=Math.abs(this.wheelR.position.z)||.55,this.q0=this.steer.quaternion.clone(),this.sw0=this.swing.quaternion.clone(),this.fy=this.fork.position.y,this.b.updateMatrixWorld(!0),this.by=this.b.position.y,this.ch0=this.chassis.position.y,this.st0=this.steer.position.y,this.sy0=this.swing.position.y,this.grip=[1,-1].map(m=>this.steer.worldToLocal(this.b.localToWorld(s.grip?new Ge(m*s.grip[0],s.grip[1],s.grip[2]):new Ge(m*.338,1.128,-.291)))),this.wf=0,this.wr=0,this.r=new ke,this.b.add(this.r),this.part={};let o=this.part,l=e.getObjectByName("rig"),c=JSON.parse(l.userData.bind),h=e.getObjectByName("suit");this.wrist=new Ge(...JSON.parse(l.userData.wrist));let u=m=>m.traverse(y=>{y.isMesh&&(y.castShadow=y.receiveShadow=!0,y.material=n(y.material))}),f=(m,y,S,b)=>{let A=e.getObjectByName(m).clone(!0);return u(A),(S||this.r).add(A),A.position.set(0,0,0),b&&(A.scale.x*=-1),y&&(o[y]=A),A},d=Object.keys(c),g=[],x=[];this.bq={};for(let m of d){let y=new Ri,S=new Vt().fromArray(c[m]);this.r.add(y),o[m]=y,g.push(y),x.push(S.clone().invert()),this.bq[m]=new He().setFromRotationMatrix(S).invert()}h.updateWorldMatrix(!0,!0);let p=new Yi(g,x);h.traverse(m=>{if(!m.isMesh)return;let y=G1(m),S=new qi(y,n(m.material));S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0,this.r.add(S),S.bind(p,new Vt),(this.suit||=[]).push(S)}),f("head","head");for(let m of[0,1])f("hand","hand"+m,null,m),f("foot","foot"+m,null,m),f("shaft",null,o["sh"+m],m);this.rot0=new He().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert(),this.seat=V1(s),this.hip=new Ge(0,.995,.13),this.pitchT=-.42,this.twist=0,this.foot=[0,0],this.p={}}update(t,e,n,s){let r=this,a=Math.min(1,t*9),o=e.fwd(),l=r.r0,c=r.S,h=c.sit||[0,0,0];e.crash?(r.root.position.set(e.x,e.y+l,e.z),e.comp=0):(r.root.position.set(e.hx,e.hy-.305+l,e.hz),e.comp=Es-(e.cr+e.cf)/2),r.ww=e.crash?0:gt((r.ww||0)+(e.wh?t*8:-t*4),0,1);let u=r.ww*Math.atan2(Math.sin(e.P-e.Ps),Math.cos(e.P-e.Ps));r.root.rotation.set(e.P-u,e.yaw,0);let f=e.lean;r.tilt.quaternion.setFromAxisAngle(pa.set(0,0,1),-f).multiply(ua.setFromAxisAngle(bo.set(1,0,0),u)),r.tilt.position.set(Math.sin(f)*-l*0+(e.air?0:-l*Math.sin(-f)*0),0,0),e.air||(r.tilt.position.y=-l+l*Math.cos(f)+(e.crash?Math.abs(Math.sin(f))*.12:0),r.tilt.position.x=l*Math.sin(f));let d=e.crash?0:e.cr-Es,g=e.crash?0:e.cf-Es;r.swing.quaternion.copy(r.sw0).premultiply(ua.setFromAxisAngle(bo.set(1,0,0),-d/r.armLength)),r.fork.position.y=r.fy+gt(g,-.1,.14),r.wr=(r.wr-e.spin*t*.305/r.rearRadius)%(2*Math.PI),r.wf=(r.wf-e.spinF*t*.3/r.frontRadius)%(2*Math.PI),r.wheelR.rotation.set(r.wr,0,0),r.wheelF.rotation.set(r.wf,0,0);let x=e.crash?.5:gt(-e.beta*.85,-.6,.6)*(e.air?0:1)-e.st*gt(1-e.speed/12,.05,1)*.5+(e.air?e.lean*.5:0)+(e.wh?e.st*.5*gt(1-e.speed/12,.05,1)-e.lean*.22:0);if(r.sa=Ht(r.sa||0,x,a),r.steer.quaternion.copy(r.q0).multiply(ua.setFromAxisAngle(da.set(0,1,0),r.sa)),e.crash&&e.bail)return this.ragdoll(t,e);r.r.parent!==r.b&&(r.b.add(r.r),r.r.position.set(0,0,0),r.r.rotation.set(0,0,0));let p=gt((e.P-e.Ps)*2.2,0,1),m=e.air?1:0,y=e.surf!=="asphalt"&&e.speed>5?1:0,S=e.wh?0:Math.max(m,y*.8,e.stop*2>1?1:e.stop*2),b=gt(Math.abs(e.beta)*2.2-.25,0,1)*(1-m),A=gt(Math.abs(e.lean)*1.8-.75,0,1)*(1-m)*(1-p),T=n.body,_=.995+S*.16-p*.02,v=.13+p*.07+S*.1+Math.max(0,-T)*-.1+Math.max(0,T)*(.04+m*.08)+e.stop*.25,L=(e.lean*.13+p*(e.st*.07+e.lean*.1))*(1-m),C=-.4-S*.38+p*.13+Math.max(0,T)*.08-Math.max(0,-T)*.25+e.stop*.35,[,I,F,Z,D]=e.stunt.weights,J=I+F+Z+D,Q=r.seat,tt=e.wh||!m&&p>.65,dt=tt?Qt(.1,.65,e.P-e.Ps):0,$=tt?Qt(1,1.45,e.P-e.Ps):0,X=e.pose,ht=e.poseK;X>0&&(ht==="super"&&(_=Ht(_,1.42,X),v=Ht(v,.62,X),C=Ht(C,-1.38,X)),ht==="nohand"&&(C=Ht(C,.22,X),_=Ht(_,1.04,X),v=Ht(v,.16,X)),ht==="nacnac"&&(_=Ht(_,1.2,X),L=Ht(L,-.16,X)),ht==="heel"&&(_=Ht(_,1.22,X))),_+=h[0],v+=h[1],C+=h[2],tt&&(L*=.16,v=.19+.08*dt,_=Q.y+(v-.4)*Q.slope+.063,C=-.31+.34*dt-.18*$),J&&(L=Ht(L,0,J),v=Ht(v,.4,J),_=Ht(_,Q.y+.405,J)+.043*D,C=Ht(C,-.98,J)-.09*D),s&&(L-=.075,_-=.022,_+=Math.sin(performance.now()/900)*.004),r.hip.x+=(L-r.hip.x)*a,r.hip.y+=(_-(tt?0:e.comp*.5)-r.hip.y)*a,r.hip.z+=(v-r.hip.z)*a,r.pitchT+=(C-r.pitchT)*a,r.twist+=(gt(r.sa*.5+e.st*-.1,-.4,.4)-r.twist)*a;let bt=r.part,Nt=new He().setFromEuler(new fn(r.pitchT,r.twist,(e.lean*(.28-.16*p)-(r.sl=Ht(r.sl||0,e.st*p,a*.6))*.13)*(1-m),"YXZ"));bt.torso.position.copy(r.hip),bt.torso.quaternion.copy(Nt);let lt=(At,Wt,Ft)=>new Ge(At,Wt,Ft).applyQuaternion(Nt).add(r.hip);r.b.updateWorldMatrix(!1,!0);let St=r.b.matrixWorld.clone().invert(),Rt=St.multiply(r.steer.matrixWorld),Dt=new He().setFromRotationMatrix(Rt).multiply(r.rot0),_t=r.grip.map((At,Wt)=>At.clone().applyMatrix4(Rt).add(f0(r.wrist,Wt?-1:1).applyQuaternion(Dt)));if(dt&&!X){for(let At=0;At<2;At++){let Wt=lt(At?-.188:.188,.467,-.025).sub(_t[At]),Ft=Math.sqrt(Math.max(0,(Nf+Yc-.003)**2-Wt.x**2-Wt.y**2));r.hip.z-=Math.max(0,Wt.z-Ft)*dt}bt.torso.position.copy(r.hip)}bt.head.position.copy(lt(0,.6,-.02)),bt.head.quaternion.setFromEuler(new fn(gt(-(e.P-e.Ps)*.55-.05-$*.25,-.75-$*.4,.3)+(X>0&&ht==="super"?.3*X:0),r.twist+gt(-e.st*.3+e.beta*-.5,-.6,.6),e.lean*.55*(1-m),"YXZ"));for(let At of[0,1]){let Wt=At?-1:1,Ft=_t[At],oe=X>0&&ht==="nohand"?Qt(0,1,X):0;oe&&Ft.lerp(lt(Wt*.66,.7,.05),oe),mr(bt["ua"+At],bt["fa"+At],lt(Wt*.188,.467,-.025),Ft,Nf,Yc,xn.set(Wt*.9,.3+e.lean*-Wt*.3,.35).clone()),r.setHand(At,Dt,oe,Wt);let Me=!tt&&e.slideV>0&&(b>.05||A>.05)&&Math.sign(e.lean||-e.beta)===Wt?Math.max(b,A):0;r.foot[At]+=((Me>.2?1:0)-r.foot[At])*Math.min(1,t*7);let Yt=c.ft?new Ge(Wt*c.ft[0],c.ft[1],c.ft[2]):new Ge(Wt*.172,.468,.15),Ce=r.foot[At];Yt.lerp(xn.set(Wt*.5,.4+0,-.42),Ce);let Se=new Ge(Wt*(.24+Ce*.5+Math.max(0,r.sl*Wt)*.75),.35,-1);s&&At&&(Yt.set(-.235,.104,.075),Se.set(-.35,.2,-1));let we=Ce*.6;if(X>0){let de=Qt(0,1,X);ht!=="nohand"&&!(ht==="nacnac"&&At)&&(we=de),ht==="super"&&(Yt.lerp(xn.set(Wt*.13,1.35,1.42),de),Se.set(Wt*.2,-1,0)),ht==="nacnac"&&!At&&Yt.lerp(xn.set(-.62,1.02,.62),de),ht==="heel"&&(Yt.lerp(xn.set(Wt*.1,1.3,-.62),de),Se.set(Wt*1,.3,0))}let wt=(At?I+Z:F)+D,ie=At?F:I,re=At?0:Z;if(J){let de=4*wt*(1-wt),ve=.4+Wt*.06*D,B=gt(e.om*.08,-.06,.06);Yt.multiplyScalar(1-J),Yt.addScaledVector(xn.set(Wt*(.025+.04*D),Q.y+.09+(ve-.4)*Q.slope,ve),wt),Yt.addScaledVector(xn.set(Wt*(.28+.24*$),Q.y+.15+B,1.17-.42*$),ie),Yt.addScaledVector(xn.set(Wt*.9,Q.y+.22,.61),re),Yt.x+=Wt*.23*de,Yt.y+=.14*de,Se.lerp(xn.set(Wt*.68,.25,-1),wt),Se.lerp(xn.set(Wt*.5,-.8,-.3),ie),we=Ht(we,.95,ie+re)}mr(bt["th"+At],bt["sh"+At],lt(Wt*.11,0,0),Yt,a0,Df,Se),r.setFoot(At,Wt,we),wt&&bt["foot"+At].quaternion.slerp(ua.setFromEuler(u0.set(-Math.atan(Q.slope),-Wt*.06,0,"YXZ")),wt)}}setHand(t,e,n,s){let r=this.part,a=r["fa"+t],o=r["hand"+t],l=a.quaternion.clone().multiply(this.bq["fa"+t]);o.quaternion.copy(e).slerp(l,n),o.position.set(0,-Yc,0).applyQuaternion(a.quaternion).add(a.position).sub(f0(this.wrist,s).applyQuaternion(o.quaternion))}setFoot(t,e,n){let s=this.part,r=s["sh"+t],a=s["foot"+t];a.quaternion.setFromEuler(u0.set(-.14,-e*.1,0,"YXZ")),ua.copy(r.quaternion).multiply(h0.setFromAxisAngle(bo.set(1,0,0),-.42)),a.quaternion.slerp(ua,n),a.position.set(0,-Df,0).applyQuaternion(r.quaternion).add(r.position)}ragdoll(t,e){let n=this,s=e.bail,r=n.part,a=n.root.parent;n.r.parent!==a&&a.add(n.r),n.r.position.copy(s.p),n.r.rotation.copy(s.r);let o=(1-s.rest)*1,l=e.crash*9;r.torso.position.set(0,0,0),r.torso.rotation.set(0,0,0),r.head.position.set(0,.6,-.02),r.head.rotation.set(Math.sin(l)*.25*o,0,0);for(let c of[0,1]){let h=c?-1:1;mr(r["ua"+c],r["fa"+c],new Ge(h*.188,.467,-.025),new Ge(h*(.5+.1*Math.sin(l+c)),.55+Math.sin(l*1.1+c*2)*.35*o,-.22*o),Nf,Yc,new Ge(h,-.5,.4)),n.setHand(c,h0.identity(),1,h),mr(r["th"+c],r["sh"+c],new Ge(h*.11,0,0),new Ge(h*.26,-.78+.2*o,(Math.sin(l+c*3)*.4-.1)*o),a0,Df,new Ge(h*.2,0,-1)),n.setFoot(c,h,1)}}};var W1=[["Alm",15,-350,-60,-740],["Crossstrecke",0,-30,-785,-265],["Trickplatz",Zt.x,Zt.z,-750,455],["Kartbahn",qn.x,qn.z,368,680],["Flugplatz",Cn.x,Cn.z,-115,860],["Steinbruch",Qe.x,Qe.z,756,-640],["Oberkrach",840,75,809,488],["Tunnel",620,160,495,-115]];function d0(i,t,e,n){let s=i.clientWidth;if(!s)return;let r=Math.min(2560,Math.round(s*Math.max(2,devicePixelRatio)));i.width=i.height=r;let a=i.getContext("2d");a.scale(r/s,r/s),a.imageSmoothingQuality="high",a.drawImage(t,0,0,s,s);let o=s/ti,l=b=>(b+Ot)*o,c=Math.min(1.3,Math.max(.68,s/720)),h="#14161b",u="#fffefa";function f(b,A,T,_,v,L){a.beginPath(),a.arc(b,A,T,0,Math.PI*2),a.fillStyle=_,a.fill(),a.lineWidth=L,a.strokeStyle=v,a.stroke()}a.lineJoin="round",a.textAlign="center",a.textBaseline="middle",a.font="bold "+Math.round(16*c)+'px "Arial Narrow", Arial, sans-serif';for(let[b,A,T,_,v]of W1){let L=l(_),C=l(v),I=27*c,F=Math.min(s*.24,a.measureText(b).width+20*c);a.beginPath(),a.moveTo(l(A),l(T)),a.lineTo(L,C),a.strokeStyle="#ffffffab",a.lineWidth=3.5*c,a.stroke(),a.strokeStyle=h,a.lineWidth=1.65*c,a.stroke(),f(l(A),l(T),3.5*c,u,h,2*c),a.beginPath(),a.roundRect(L-F/2,C-I/2,F,I,4*c),a.fillStyle=h,a.fill(),a.fillStyle=u,a.fillText(b,L,C+c,F-12*c)}let d=0;for(let{o:b}of n)b.visible&&(d++,f(l(b.position.x),l(b.position.z),4.7*c,"#ffb614","#413119",1.8*c));document.getElementById("remaining").textContent=d;let g=-e.yaw;document.querySelector("#worldMap .here").style.setProperty("--bearing",g+"rad");let x=["Nord","Nordost","Ost","S\xFCdost","S\xFCd","S\xFCdwest","West","Nordwest"];document.getElementById("heading").textContent=x[Math.round(g*4/Math.PI)&7];let p=22*c,m=250*o;a.font="bold "+Math.round(16*c)+"px Arial, sans-serif",a.beginPath(),a.moveTo(p,s-p-6*c),a.lineTo(p,s-p),a.lineTo(p+m,s-p),a.lineTo(p+m,s-p-6*c);for(let[b,A]of[[u,5],[h,2.5]])a.strokeStyle=b,a.lineWidth=A*c,a.stroke();a.strokeText("250 m",p+m/2,s-p-18*c),a.fillStyle=u,a.fillText("250 m",p+m/2,s-p-18*c),a.save(),a.translate(s-42*c,42*c),a.scale(c,c),f(0,0,24,h,u,2),a.font="bold 14px Arial, sans-serif",a.fillStyle=u,a.fillText("N",0,-10),a.beginPath(),a.moveTo(0,-3),a.lineTo(9,15),a.lineTo(0,11),a.lineTo(-9,15),a.fill(),a.restore();let y=15*c,S=b=>Math.max(y,Math.min(s-y,l(b)));a.save(),a.translate(S(e.x),S(e.z)),a.rotate(g),a.scale(c,c),f(0,0,21,"#d3141c30","#fff9",1.5),a.beginPath(),a.moveTo(0,-15),a.lineTo(11,12),a.lineTo(0,7),a.lineTo(-11,12),a.closePath(),a.strokeStyle=h,a.lineWidth=6,a.stroke(),a.strokeStyle=u,a.lineWidth=4,a.stroke(),a.fillStyle="#ed101d",a.fill(),a.restore()}function p0({riding:i,clearInput:t,drawOverview:e,sound:n,garage:s,toast:r}){let a=document.getElementById("c"),o=document.getElementById("ridePause"),l=document.getElementById("worldMap"),c=document.getElementById("mouseLock"),h=!!a.requestPointerLock&&!matchMedia("(pointer:coarse)").matches,u=()=>document.pointerLockElement===a,f=()=>i()&&!o.open,d=!1,g=!1;c.hidden=!h;function x(){d&&(d=!1,f()&&g&&r("Maus frei. Mit L oder dem Shiftlock-Button erneut versuchen."))}function p(){if(!(!h||!f()||d||u())){g=!0,a.focus({preventScroll:!0}),d=!0;try{a.requestPointerLock()?.catch(x)}catch{x()}}}function m(){u()&&document.exitPointerLock(),document.body.classList.remove("mouseLocked")}function y(){g=!1,m()}function S(){u()||d?y():p()}c.onclick=S,document.addEventListener("pointerlockerror",x),document.addEventListener("pointerlockchange",()=>{if(d=!1,u()&&(!g||!f()))return m();document.body.classList.toggle("mouseLocked",u())}),document.addEventListener("contextmenu",v=>{(i()||v.target===a)&&v.preventDefault()}),document.addEventListener("mousedown",v=>{v.button===2&&i()&&v.preventDefault()});function b(){!f()||l.open||(l.showModal(),e(),n.ac?.suspend().catch(()=>{}))}function A(){l.open&&(l.close(),a.focus({preventScroll:!0}),n.ac?.resume().catch(()=>{}))}document.getElementById("openMap").onclick=b,document.getElementById("closeMap").onclick=A,l.addEventListener("cancel",v=>{v.preventDefault(),A()}),window.addEventListener("resize",()=>{l.open&&e()});function T(){t(),f()&&(l.open&&l.close(),o.showModal(),m(),n.ac?.suspend().catch(()=>{}))}function _(){o.open&&(o.close(),n.ac?.resume().catch(()=>{}))}return window.addEventListener("blur",T),document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),document.getElementById("continueRide").onclick=()=>{_(),a.focus({preventScroll:!0}),g&&p()},document.getElementById("pauseGarage").onclick=s,o.addEventListener("cancel",v=>{v.preventDefault(),s()}),{get paused(){return o.open||l.open},start(){a.focus({preventScroll:!0}),navigator.userActivation?.isActive!==!1&&p()},stop(){y(),A(),_(),t()},handleKey(v){return i()?o.open?(v.code==="KeyP"&&!v.repeat&&s(),!0):v.altKey||v.ctrlKey||v.metaKey?!1:v.code==="KeyM"?(v.preventDefault(),v.repeat||(l.open?A():b()),!0):l.open?(v.code==="KeyP"&&!v.repeat&&s(),(v.code==="Tab"||v.code==="Space")&&v.preventDefault(),!0):v.code==="Tab"?(v.preventDefault(),!0):v.code==="KeyL"&&h?(v.repeat||S(),!0):v.code==="Escape"&&(u()||d)?(y(),!0):!1:!1}}}var m0={foehn:6436944,gams:4560899,gelse:3409752,hornisse:4573179,krampus:4437234,lawine:4562265,props:321692,rider:2116832,trees:62348,rr555:1557817,rr50:1400840,radical:1472568,voca:1572982,rr125:1444098,rr125fmf:1659950,puch:1351935,puchti:1464106,yz429:1525819,yzfmf:1876671,ruby:1938304,midnight:1917449,factory:1927336,classic:1881236};var X1={gelse:1,gams:.6,hornisse:.75,krampus:1,lawine:1,foehn:1.25},q1=[["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Edelstahl",350,"Zwei Kammern, dumpfer Schlag"],A:["DONNER Titan",450,"Leichter und bissiger"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",500,"Tief und richtig laut"],A:["DONNER Titan",600,"Hell, scharf, am meisten Leistung"]}],["luft","Luftfilter",{S:["Serie",0],A:["Offener Sportfilter",180,"Mehr Luft, man h\xF6rt ihn ansaugen"]}],["map","Motorabstimmung",{S:["Serie",0],A:["Rennabstimmung",380,"Mehr Druck und viel mehr Geknalle"]}],["kit","Zylinder",{S:["Serie",0],A:["Rennzylinder mit Kolben",1400,"Der gro\xDFe Brocken"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",160,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",160,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",260,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",260,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],Y1=[["kit","Zylinder",{S:["50 ccm Serie",0],A:["70 ccm Sportzylinder",320,"Dreht viel h\xF6her, geht endlich bergauf"],B:["100 ccm Rennmotor",900,"Wassergek\xFChlt, mit K\xFChler hinterm Beinschild"],C:["125 ccm Big-Bore Rennmotor",1600,"Membraneinlass, riesiger Vergaser. Geht wie die H\xF6lle"]}],["gang","Getriebe",{S:["2-Gang Automatik",0,"Schaltet von selber"],A:["4-Gang Handschaltung",250,"Selber schalten, k\xFCrzer abgestuft, mehr Topspeed"],B:["6-Gang Renngetriebe",600,"Eng gestuft, zieht in jedem Gang, am meisten Topspeed"]}],["hdr","Kr\xFCmmer",{S:["Serie",0],B:["KRACHER Fetter Sportkr\xFCmmer",120,"Richtig dicke Birne, viel Druck"],A:["DONNER Titan Reso",170,"Dreht am h\xF6chsten, schreit am meisten"]}],["esd","Endschalld\xE4mpfer",{S:["Serie",0],B:["KRACHER Alu",90,"Tiefer und laut"],A:["DONNER Titan",120,"Hell und scharf"]}],["luft","Vergaser",{S:["Serie",0],A:["Rennvergaser, offener Filter",80,"Man h\xF6rt ihn richtig ansaugen"]}],["map","Z\xFCndung",{S:["Serie",0],A:["Rennz\xFCndung",90,"Mehr Drehzahl und mehr Geknalle"]}],["ritz","\xDCbersetzung",{S:["Serie",0],K:["Kurz",40,"Mehr Zug, leichter aufs Hinterrad"],L:["Lang",40,"Mehr Topspeed"]}],["reif","Reifen",{S:["Serie",0],A:["Slicks",70,"Mehr Grip am Asphalt, weniger in der Wiesen"],C:["Crossreifen",70,"Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt"]}]],K1={A:{asphalt:1.09,grass:.86,dirt:.88,gravel:.92},C:{asphalt:.88,grass:1.6,dirt:1.3,gravel:1.34}},Bf=i=>{let t=oi(i)==="gelse"?Y1:q1,e=li[i]?t.filter(([n])=>n!=="esd"&&n!=="hdr"):t;return[["pops","Pops & Bangs",{S:["Serie",0,"Normaler Motorsound"],A:["Pops & Bangs",200,"Knallen und kurze Flammen beim Gaswegnehmen"]}],["hard","Drehzahlbegrenzer",{S:["Serie",0,"Normaler Begrenzer"],A:["Hardcut",300,"Harte Z\xFCndaussetzer und Knallen am Drehzahllimit"]}],...e]},Z1={hdrA:.4,hdrB:.34,esdA:.1,esdB:.08,luftA:.12,mapA:.12},g0={S:2.2,A:5.2,B:9.6,C:19},$1={hdrA:.035,hdrB:.028,esdA:.045,esdB:.038,luftA:.02,mapA:.045,kitA:.11},kf=(i,t,e)=>Math.round(Bf(i).find(n=>n[0]===t)[2][e][1]*(t==="pops"||t==="hard"?1:X1[oi(i)])/10)*10,gr=(i,t,e)=>Object.assign({pops:"S",hard:"S",gang:"S",hdr:"S",esd:"S",luft:"S",map:"S",kit:"S",ritz:"S",reif:"S"},i.fit?.[t],e),Jc=(i,t,e,n)=>n==="S"||!!i.own?.[t]?.includes(e+n),J1=i=>1+Object.keys(i).reduce((t,e)=>t+($1[e+i[e]]||0),0);function y0(i,t){let n=oi(i)==="gelse"?g0[t.kit]/g0.S*(1+Object.keys(t).reduce((s,r)=>s+(Z1[r+t[r]]||0),0)):J1(t);return Wo(i,t,n,t.reif==="C")}var Hf=(i,t)=>y0(i,t).ps;function Gf(i,t){let e=Ts[i],n=e.pb&&[...e.pb];n&&t.hdr==="B"&&(n[1]-=.05,n[2]-=.05);let s={};if(oi(i)==="gelse"){let r={S:50,A:70,B:100,C:125}[t.kit],a={S:2,A:4,B:6}[t.gang||"S"];Object.assign(s,{cc:r,auto:a===2,name:e.base?e.name:e.name+" "+r,typ:"Zweitakt \xB7 "+r+" cm\xB3 \xB7 "+a+" G\xE4nge"})}return{...e,id:i,pb:n,...s,...y0(i,t),mu:K1[t.reif],pops:t.pops==="A",hard:t.hard==="A",flame:i==="foehn"&&t.esd!=="S"}}function v0(i,t){let e=["voca","radical","puchti","yzfmf","rr125fmf","ruby","midnight","classic","factory"].includes(i),n=e?"A":t.esd,s=e?"A":t.hdr;return oi(i)==="gelse"?{vol:(n==="S"?.62:n==="A"?1:1.08)*(s==="S"?.85:1.05)*{S:.8,A:1,B:1.15,C:1.3}[t.kit],lp:n==="S"?3400:2e4,bas:n==="B"?5:1,mid:s==="B"?[340,4]:s==="A"?[620,3]:[460,0],pk:n==="A"?[2900,3]:n==="B"?[1100,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:(t.kit==="S"?0:s==="S"?.2:.55)+(t.map==="A"&&s!=="S"?.3:0),deep:1}:{vol:(n==="S"?i==="foehn"?.46:.6:n==="A"?1:1.1)*(s==="S"?1:1.05),lp:n==="S"?2900:2e4,bas:n==="B"?5:n==="S"?1.5:0,mid:s==="A"?[460,3]:s==="B"?[270,4]:[460,0],pk:n==="A"?[2700,3]:n==="B"?[950,2.5]:[2700,0],hi:t.luft==="A"?3:0,pop:Math.min(1.35,(n==="S"?.1:n==="A"?.72:.85)+(s==="S"?0:.06)+(t.map==="A"?n==="S"?.25:.42:0)),deep:n==="B"?.87:n==="S"?.95:1.03}}var M0=i=>i<8?0:Math.round(Math.min(i,100)/6+Math.max(0,Math.min(i,400)-100)/4+Math.max(0,i-400)/6),ei={gelse:{main:"#79b7a2",acc:"#f6f1e4",dark:"#1c1d20",frame:"#2a2c30",rim:"#c4c8cc",hub:"#8e9297",fork:"#b9bdc2",anod:"#b9bdc2",spring:"#d8dadc",cover:"#8c8f92",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#8e9297",suit:"#3f7d6b"},gams:{main:"#c8101a",acc:"#c8101a",dark:"#141518",light:"#f3f2ee",num:"#f1f1ee",frame:"#b9bcc0",rim:"#15161a",hub:"#2a2b2f",fork:"#1c1d20",anod:"#1b1c1f",spring:"#c8101a",cover:"#3a3c40",seat:"#1b1c1f",kette:"#777a7e",ritzel:"#2a2b2f",suit:"#c8101a"},krampus:{main:"#121316",acc:"#00b8a6",dark:"#1d1f23",light:"#e9ecea",frame:"#00a594",rim:"#0b0c0e",hub:"#00a594",fork:"#b27c22",anod:"#00a594",spring:"#e8eceb",cover:"#4a4c50",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#00b8a6",suit:"#00a896"},hornisse:{main:"#f2b705",acc:"#0b5d6b",dark:"#141518",light:"#f6f4ec",num:"#f1f1ee",frame:"#0b5d6b",rim:"#17181b",hub:"#0b5d6b",fork:"#b9bdc2",anod:"#2a2c30",spring:"#f2b705",cover:"#55585c",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#0b5d6b",suit:"#e0a800"},lawine:{main:"#eeeff0",acc:"#1440b8",dark:"#15171c",num:"#f4f4f2",frame:"#9ea2a8",rim:"#1440b8",hub:"#1a1b1f",fork:"#b27c22",anod:"#1440b8",spring:"#f0c000",cover:"#4d463d",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#1440b8",suit:"#1440b8"},foehn:{main:"#8f9499",acc:"#6a22e0",dark:"#141518",light:"#f2f2ef",num:"#f2f2ef",frame:"#6a22e0",rim:"#6a22e0",hub:"#1b1c20",fork:"#b9bdc2",anod:"#24272b",spring:"#f2f2ef",cover:"#2c2d31",seat:"#1b1c1f",kette:"#a5894a",ritzel:"#6a22e0",suit:"#6a22e0"}};for(let i of Object.keys(li))ei[i]=Rd(i);var Vf=[["main","Plastik"],["acc","Dekor"],["dark","Dunkles"],["light","Schrift"],["num","Nummer"],["frame","Rahmen"],["rim","Felgen"],["hub","Naben"],["fork","Gabel"],["anod","Fr\xE4steile"],["spring","Feder"],["cover","Motor"],["ritzel","Kettenrad"],["kette","Kette"],["seat","Sitzbank"],["suit","Fahrer"]],b0=[["Wei\xDF","#f2f2ef"],["Silber","#b9bdc2"],["Grau","#5f646a"],["Schwarz","#141518"],["Rot","#d0111c"],["Orange","#ff6a00"],["Gelb","#ffc800"],["Gold","#b98a2e"],["Giftgr\xFCn","#5ed11a"],["Dunkelgr\xFCn","#14532d"],["Mint","#79b7a2"],["T\xFCrkis","#00a896"],["Hellblau","#3aa7f0"],["Blau","#1440b8"],["Lila","#6a22e0"],["Pink","#ff2d95"]],S0=60,w0={glanz:"Glanz",matt:"Matt",metallic:"Metallic"},So=(i,t,e)=>({...ei[t],fin:"glanz",...i.paint?.[t],...e}),x0=i=>new Lt(i),$c={main:"main",accp:"acc",dark:"dark",frame:"frame",rim:"rim",hub:"hub",fork:"fork",anod:"anod",spring:"spring",cover:"cover",sprocket:"ritzel",chain:"kette"};function j1(i,t){let e=ei[t],n=i.name,s=o=>[e[o],o],r;for(n==="pad"?r=[[t==="krampus"?"#17181b":e.acc,t==="krampus"?"dark":"acc"],["#ffffff",null]]:n==="seat"?r=[["#1b1c1f","seat"],["#111214","seat2"],[t==="lawine"?"#e9ebee":e.acc,t==="lawine"?null:"acc"]]:(r=[s("main"),s("dark")],e.acc!==e.main&&r.push(s("acc")),e.light?r.push(s("light"),["#ffffff","light"]):r.push(["#ffffff",null]),n.startsWith("side")&&e.num&&(r=r.filter(o=>o[1]!=="light"),r.push(s("num"))));r.length<5;)r.push(r[0]);let a={pO:{value:r.map(o=>x0(o[0]))},pN:{value:r.map(o=>x0(o[0]))}};i.userData.pal={L:r,u:a},i.onBeforeCompile=o=>{Object.assign(o.uniforms,a),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 pO[5];uniform vec3 pN[5];`).replace("#include <map_fragment>",`#include <map_fragment>
{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}`)},i.customProgramCacheKey=()=>"pal",i.needsUpdate=!0}function E0(i,t,e,n){if(li[t])return Cd(i,ei[t],e,n);i.mats||=(()=>{let s=new Set;i.m.traverse(a=>{a.isMesh&&s.add(a.material)});let r=[...s].filter(a=>$c[a.name]||/^(shroud|side|mask|pad|seat)/.test(a.name));for(let a of r)a.userData.o={r:a.roughness,m:a.metalness,c:a.clearcoat||0},$c[a.name]||j1(a,t);return r})();for(let s of i.mats){let r=$c[s.name];if(r)s.color.set(e[r]);else{let{L:a,u:o}=s.userData.pal;a.forEach((l,c)=>{let h=o.pN.value[c];l[1]?l[1]==="seat2"?h.set(e.seat).multiplyScalar(.55):h.set(e[l[1]]):h.set(l[0])})}if(/^(main|accp|shroud|side|mask)/.test(s.name)){let a=s.userData.o,o=e.fin;s.roughness=o==="matt"?.95:o==="metallic"?.42:a.r,s.metalness=o==="matt"?0:o==="metallic"?.72:a.m,s.clearcoat!==void 0&&(s.clearcoat=!n||o==="matt"?0:o==="metallic"?1:a.c)}}}function T0(i,t){for(let[e,n]of[["h",t.hdr],["e",t.esd],["z",t.kit]])for(let s of"SAB"){let r=i.m.getObjectByName(e+s);r&&(r.visible=s===(e==="z"&&n==="C"?"B":n))}if(t.reif==="C"&&!i.knob&&(i.knob=[_0(i.wheelF,!0,i.S),_0(i.wheelR,!1,i.S)]),i.knob)for(let e of i.knob)e.visible=t.reif==="C"}function _0(i,t,e){let n=i.userData.radius||e.r||(t?.3:.305),s=e.auto?.052:e.base?t?.055:.069:e.pro?t?.066:.088:t?.06:.08,r=34,a=Math.PI*2/r,o=[],l=new je(1,1,1),c=new Ae;c.rotation.order="XYZ";for(let d=0;d<r;d++){let g=d*a,x=d&1;for(let[p,m,y,S,b]of x?[[-.17,8e-4,.03,.3,.62],[.17,8e-4,.03,.3,.62],[-.8,.0225,.62,.26,.6],[.8,.0225,.62,.26,.6]]:[[0,0,0,.34,.62],[-.52,.0088,.3,.3,.66],[.52,.0088,.3,.3,.66]])o.push([g,p*s,n-m,Math.sign(p)*y,S*s,b*a*n])}let h=new Ln(l,new ae({color:"#1a1b1d",roughness:.92}),o.length),u=new Vt,f=new Vt;return o.forEach(([d,g,x,p,m,y],S)=>{u.makeRotationX(d),c.position.set(g,x-.001,0),c.rotation.set(0,0,-p),c.scale.set(m,.022,y),c.updateMatrix(),h.setMatrixAt(S,f.multiplyMatrices(u,c.matrix))}),h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,i.add(h),h}var A0=i=>$c[i]||(/^(shroud|side|mask)/.test(i)?"main":i==="seat"?"seat":i==="pad"?"acc":null);var ni=(i,t,e)=>new O(i,t,e),R0=["leg","torso","head","ua0","fa0","ua1","fa1","prop","th0","sh0","th1","sh1"],Q1={laut:["Ruhe do, es Rotzbuam!","Geh ham mit dera Krachn!","I hob Mittagsruh!","Bist deppert, so laut!","Mei H\xF6rger\xE4t pfeift scho!","Do foit ma jo der Kaffee oba!","I ruaf de Polizei!","Dreh des Glumpat o!"],schnell:["Do is a Drei\xDFger!","Langsaumer, du W\xFCda!","Is des a Rennbahn, oda wos?","I hob dei Nummer aufgschriem!","Do sp\xFCn Kinder!","Zu meiner Zeit h\xE4tt's des ned gebn!","Den F\xFChrerschein gh\xF6rt da gnumma!"],knall:["Jessas Maria, wer schia\xDFt do?","Is scho Silvester?","Mei Herz! Mei Herz!","Des Trumm is hi, hearst!"],wheelie:["A Radl is vorn a no dran!","Mit zwoa Radl foahrt ma!","Der bricht si no's Gnack!"],sturz:["Des host davon!","I hob's da jo gsogt!","Recht gschiachts da!"],hallo:["Gria\xDF di!","Servas, Bua!","Schens Wetta heit, g\xF6?","Brav foahrst!","Moizeit!","Schene Maschin!","So is recht, schee langsam."],ruhig:["Na oiso, geht jo.","So, jetzt is wieda a Ruah.","De Jugend vo heit..."]},Wf;async function L0(){let i=atob((await(await fetch("models/leute.json")).json()).base64),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);Wf=JSON.parse(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).text())}var Xf=new ae({vertexColors:!0,roughness:.82,side:Ne}),jc=(i,t,e)=>{let n=i.clone().sub(t).normalize(),s=e.clone().negate();return s.addScaledVector(n,-s.dot(n)).normalize(),new Vt().makeBasis(n.clone().cross(s),n,s).setPosition(i)};function N0(i){if(i.geo)return i;let t=(c,h)=>{let u=atob(c),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return new h(f.buffer)},e=i.geo=new ue,n=(c,h)=>Float32Array.from(c,u=>u*h),s=t(i.col,Uint8Array),r=Float32Array.from(s,c=>(c/255)**2);e.setAttribute("position",new ee(n(t(i.pos,Int16Array),2.2/32767),3)),e.setAttribute("normal",new ee(n(t(i.nor,Int8Array),1/127),3)),e.setAttribute("color",new ee(r,3)),e.setIndex(new ee(t(i.idx,Uint16Array),1)),e.setAttribute("skinIndex",new ee(t(i.si,Uint8Array),4));let a=t(i.sw,Uint8Array),o=new Float32Array(a.length);for(let c=0;c<a.length;c+=4){let h=a[c]+a[c+1]+a[c+2]+a[c+3];for(let u=0;u<4;u++)o[c+u]=a[c+u]/h}e.setAttribute("skinWeight",new ee(o,4)),e.morphTargetsRelative=!0,e.morphAttributes.position=[new ee(n(t(i.dp,Int16Array),.08/32767),3)],e.morphAttributes.normal=[new ee(n(t(i.dn,Int8Array),1/63),3)],e.morphAttributes.color=[new ee(n(t(i.dc,Int8Array),1/127),3)],e.boundingSphere=new bn(ni(0,1,0),1.5);let l={};for(let c in i.j)l[c]=Array.isArray(i.j[c][0])?i.j[c].map(h=>ni(...h)):ni(...i.j[c]);return i.J=l,i.arm=["ru","lu"].map(c=>{let[h,u,f]=l[c],d=f.clone().sub(h).normalize(),g=u.clone().sub(h);return g.addScaledVector(d,-g.dot(d)).normalize(),{s:h,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[jc(h,u,g),jc(u,f,g)]}}),i.leg=["rl","ll"].map(c=>{let[h,u,f]=l[c],d=ni(0,0,-1);return{s:h,f,l1:h.distanceTo(u),l2:u.distanceTo(f),m:[jc(h,u,d),jc(u,f,d)]}}),i.gl=l.grip.clone().applyMatrix4(i.arm[0].m[1].clone().invert()),i}var ma=new fn,tb=new Vt,xi=new O,C0=new He,P0=new O,qf=class{constructor(t,e,n,s,r){this.d=N0(t),this.zone=e,this.ph=s()*9,this.k=.97+s()*.06,this.look=[0,0],this.root=new ke,this.root.scale.setScalar(this.k),this.root.visible=!1,Object.assign(this,{x:0,y:-99,z:0,yaw:0,g:0,up:0,wave:0,cool:0,wt:0,dd:999,wk:0,st:0,in:0,state:"weg",wait:0,at:"",hold:""}),this.b=R0.map(()=>new Ri);let a=R0.map((l,c)=>c===7?new Vt().makeTranslation(t.J.grip).invert():c>7?t.leg[c>9?1:0].m[c%2].clone().invert():c>2?t.arm[c>4?1:0].m[(c-3)%2].clone().invert():new Vt),o=this.me=new qi(t.geo,Xf);o.castShadow=o.receiveShadow=!0,this.b.forEach(l=>this.root.add(l)),this.root.add(o),this.root.updateMatrixWorld(!0),o.bind(new Yi(this.b,a),new Vt),o.boundingSphere=t.geo.boundingSphere,r&&(this.roll=new jt(r,Xf),this.roll.castShadow=!0,this.root.add(this.roll)),n.add(this.root),this.c={x:0,z:0,r:.34,h:-99,kind:"rentner"}}get head(){return xi.copy(this.d.J.eye).add(P0.set(0,.28,0)).multiplyScalar(this.k).applyAxisAngle(P0.set(0,1,0),this.yaw).add(this.root.position)}pose(t,e,n,s){let r=this.d,a=r.J,o=this.b,l=e+this.ph,c=this.g,h=this.up,u=this.at!=="weg",f=this.wk,d=n.x-this.x,g=n.z-this.z,x=Math.cos(this.yaw),p=Math.sin(this.yaw),m=d*x-g*p,y=d*p+g*x,S=s<34?1:0,b=gt(Math.atan2(-m,-y),-1.5,1.5)*S*(Math.abs(Math.atan2(-m,-y))<2.3?1:0),A=S*gt(Math.atan2(n.y+1.2-this.y-1.5,Math.max(s,2)),-.7,.4);this.look[0]+=(b-this.look[0])*Math.min(1,t*5),this.look[1]+=(A-this.look[1])*Math.min(1,t*4);let T=(u?.3:.14)+h*.1+Math.sin(l*1.3)*.01,_=this.look[0]*(u?.25:.42)+h*Math.sin(l*9)*.05,v=o[1];v.quaternion.setFromEuler(ma.set(-T,_,Math.sin(l*.7)*.012,"YXZ")),v.position.copy(a.spine).sub(xi.copy(a.spine).applyQuaternion(v.quaternion)),v.position.y+=Math.sin(l*1.5)*.003+(h>.5?Math.abs(Math.sin(l*9))*.006:0);let L=(D,J=new O)=>J.copy(D).applyQuaternion(v.quaternion).add(v.position),C=o[2];C.quaternion.setFromEuler(ma.set(this.look[1]*.8+(u?.02:0)-h*.04+Math.sin(l*.9)*.02,_+(this.look[0]-_)*.85+h*Math.sin(l*7.3)*.1+(c>.3&&h<.4?Math.sin(l*4)*.12:0),Math.sin(l*1.1)*.03,"YXZ")),C.position.copy(L(a.neck)).sub(xi.copy(a.neck).applyQuaternion(C.quaternion));for(let D of[0,1]){let J=D?-1:1,Q=r.arm[D],tt=L(Q.s),dt=this.hold==="rail"?xi.set(J*.27,this.rail,this.at==="fenster"?-.2:-.36):this.hold==="stick"&&!D?xi.set(.27,.98,-.22-Math.sin(this.st*6.283)*.1*f):this.hold==="roll"?xi.set(J*.245,.955,-.285):xi.set(J*(Math.abs(Q.s.x)+.1),.83+(D?0:.02),-.05+Math.sin(this.st*6.283)*J*.13*f),$=ni(0,0,0).copy(dt);if(D)!u&&this.hold!=="roll"&&$.lerp(ni(-.27,.98,-.04),h);else{let X=ni(.26+Math.sin(l*11)*.05,1.66+Math.sin(l*11+.6)*.085,-.3+Math.cos(l*11)*.07);$.lerp(X,Qt(0,1,h));let ht=ni(.36+Math.sin(l*7)*.09,1.6,-.22);$.lerp(ht,Qt(0,1,this.wave)*(1-h))}mr(o[3+D*2],o[4+D*2],tt,$,Q.l1,Q.l2,ni(J*(D&&!u?1.4:.8),-.5-(1-h)*.4,.75))}for(let D of[0,1]){let J=r.leg[D],Q=o[8+D*2],tt=o[9+D*2];if(this.at==="fenster"){for(let Nt of[Q,tt])Nt.scale.setScalar(.001),Nt.position.set(0,1,.45);continue}Q.scale.setScalar(1),tt.scale.setScalar(1);let dt=(this.st+D*.5)%1,$=this.hold==="roll"?.13:.18,X=dt<.6,ht=X?-$+2*$*dt/.6:$-2*$*Qt(0,1,(dt-.6)/.4),bt=X?0:Math.sin((dt-.6)/.4*Math.PI)*.055;mr(Q,tt,ni(0,-.012*f,0).add(J.s),ni(J.f.x*.72,J.f.y+bt*f,J.f.z+ht*f),J.l1,J.l2,ni(0,0,-1))}let I=o[0];this.at==="fenster"?(I.scale.setScalar(.001),I.position.set(0,1,.45)):(I.scale.setScalar(1),I.position.set(0,-.012*f,0)),this.roll&&(this.roll.visible=this.hold==="roll");let F=o[7],Z=o[4];F.position.copy(r.gl).applyQuaternion(Z.quaternion).add(Z.position),F.quaternion.setFromEuler(ma.set(0,0,0)),this.d.name==="hut"?(C0.setFromEuler(ma.set(-2.2+Math.sin(l*11)*.35,0,-.25)),F.quaternion.slerp(C0,Qt(0,1,Math.max(h,0)))):F.quaternion.setFromEuler(ma.set(Ht(2.7,-.35+Math.sin(l*11)*.4,Qt(0,1,h)),0,-.2)),this.me.morphTargetInfluences[0]=gt(c*.42+h*(.38+.3*Math.sin(l*13)*Math.sin(l*5.1)),0,1)}};function D0(i){let t=[],e=[],n=[],s=[],r=new Lt;for(let[o,l,c,h,u,f=0,d=0]of i){o.applyMatrix4(tb.makeRotationFromEuler(ma.set(f,d,0,"YXZ")).setPosition(c,h,u)),r.set(l);let g=t.length/3,x=o.attributes.position;for(let p=0;p<x.count;p++)t.push(x.getX(p),x.getY(p),x.getZ(p)),e.push(o.attributes.normal.getX(p),o.attributes.normal.getY(p),o.attributes.normal.getZ(p)),n.push(r.r,r.g,r.b);for(let p of o.index.array)s.push(p+g)}let a=new ue;return a.setAttribute("position",new Kt(t,3)),a.setAttribute("normal",new Kt(e,3)),a.setAttribute("color",new Kt(n,3)),a.setIndex(s),a}var wo=(i,t,e)=>new je(i,t,e),Qc=(i,t)=>new Rn(i,i,t,8),eb=i=>{let t=[[wo(.98,i-.02,.012),"#17130f",0,0,-.083]];for(let n of[1,-1]){let s=n*1.25,r=n*(.5+Math.cos(1.25)*.23),a=-.09-Math.sin(1.25)*.23;for(let[o,l,c,h]of[[.05,i,-.205,0],[.05,i,.205,0],[.46,.05,0,i/2-.025],[.46,.05,0,-i/2+.025],[.4,.03,0,.1]])t.push([wo(o,l,.035),"#f1ede4",r+Math.cos(1.25)*c*n,h,a-Math.sin(1.25)*c,0,s])}let e=new Ya(.085,.72,6,12).rotateZ(Math.PI/2).scale(1,.62,1.25);return t.push([e,"#b9444a",0,-i/2+.045,-.15],[wo(1.12,.05,.24),"#e9e4d8",0,-i/2-.025,-.13]),D0(t)},nb=()=>{let i=[];for(let t of[1,-1]){let e=t*.25;i.push([Qc(.013,.84),"#8f1f2a",e,.5,-.4,.16],[Qc(.013,.62),"#8f1f2a",e,.4,-.62,-.38],[Qc(.019,.13),"#17181a",e,.925,-.36,Math.PI/2],[new Zi(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.33],[new Zi(.085,.018,8,18).rotateY(Math.PI/2),"#1c1d20",e,.1,-.74])}return i.push([wo(.44,.03,.24),"#22242a",0,.6,-.5],[wo(.4,.2,.2),"#6b5a48",0,.46,-.56],[Qc(.011,.5).rotateZ(Math.PI/2),"#8f1f2a",0,.78,-.44]),D0(i)},I0={houseA:[9,11,3,2.7],houseB:[10.5,13,3.1,2.8],houseC:[8,9.5,2.9,2.5],gasthaus:[13,19,3.5,3.2]},th=class{constructor(t,e,n){let s=this.R=ws(41),r=Object.fromEntries(Wf.map(d=>[d.name,d]));this.w=t,this.mute=0,this.t=0,Wf.forEach(N0),this.bub=[0,1].map(()=>{let d=document.createElement("div");return d.className="sag",document.body.appendChild(d),{e:d,t:0,p:null}});let a=d=>t.roads.find(g=>g.id===d),o=(d,g,x)=>{let p=1e9,m;for(let y of t.roads)y!==x&&y.id!=="kart"&&y.id!=="cross"&&y.s.forEach((S,b)=>{let A=Math.hypot(S.x-d,S.z-g)-y.w/2;A<p&&(p=A,m=[y.id,b/y.s.length])});return[p,m]},l=([d,g])=>d==="gasse"||d==="dorf"||d==="ring"||d==="tal"&&(g<.125||g>.885),c=this.spots=[],h=(d,g,x)=>({x:d.x+g*Math.cos(d.yaw)+x*Math.sin(d.yaw),z:d.z-g*Math.sin(d.yaw)+x*Math.cos(d.yaw)}),u=[[],[]];for(let d of t.houses){if(!I0[d.n])continue;let[g,x,p,m]=I0[d.n],y=o(d.x,d.z);if(y[0]>30)continue;let S=l(y[1])?"ort":"land";for(let b of[1,-1]){c.push({zone:S,at:"balkon",...h(d,b*g*.24,-(x/2+.88)),y:d.y+p+.19,yaw:d.yaw,rail:1.02});let A=d.y+p*.55-.625,T={zone:S,at:"fenster",...h(d,b*g*.3,-(x/2+.1)),y:A-.95,yaw:d.yaw,rail:1.07,w:[0,u[0].length]};c.push(T),u[0].push({...h(d,b*g*.3,-x/2),y:d.y+p*.55,yaw:d.yaw});let _=Math.max(2,x/3.2|0);for(let v=0;v<_;v++){let L=(v-(_-1)/2)*x/_,C=d.yaw-b*Math.PI/2,I=p+m*.5;c.push({zone:S,at:"fenster",...h(d,b*(g/2+.16),-L),y:d.y+I-1.475,yaw:C,rail:1.07,w:[1,u[1].length]}),u[1].push({...h(d,b*(g/2+.06),-L),y:d.y+I,yaw:C})}}}this.win=u.map((d,g)=>{let x=new Ln(eb(g?1.05:1.25),Xf,d.length),p=new Ae;d.forEach((y,S)=>{p.position.set(y.x,y.y,y.z),p.rotation.y=y.yaw,p.updateMatrix(),y.m=p.matrix.clone(),x.setMatrixAt(S,y.m)}),x.computeBoundingSphere();let m=new Vt().makeScale(0,0,0);return d.forEach((y,S)=>x.setMatrixAt(S,m)),x.castShadow=x.receiveShadow=!0,e.add(x),{im:x,l:d,z:m}}),this.ways=[];for(let[d,g,x,p]of[["gasse",.05,.95,.95],["tal",0,.115,.95],["tal",.895,.995,.95],["tal",.2,.5,.8],["tal",.55,.85,.8],["pass",.04,.34,.75],["pass",.85,.97,.75],["seeweg",.1,.9,.8],["dorf",.05,.95,.95],["ring",.85,.99,.85],["ring",.01,.33,.85]]){let m=a(d),y=m.s.length;for(let S of[1,-1]){let b=[],A=()=>{b.length*m.step>14&&this.ways.push({p:b,step:m.step,zone:l([d,g])?"ort":"land"}),b=[]};for(let T=g*y|0;T<x*y;T++){let _=m.s[Math.min(T,y-1)],v=m.w/2+p,L=_.x-_.dz*v*S,C=_.z+_.dx*v*S,I=o(L,C,m)[0]>.5&&t.boxes.every(F=>Math.hypot(F.x-L,F.z-C)>Math.min(F.r,Math.max(F.hw,F.hd)+.4)+.2);t.near(L,C,F=>{Math.hypot(F.x-L,F.z-C)<F.r+.42&&(I=!1)}),I?b.push({x:L,z:C}):A()}A()}}let f=nb();this.all=[["hut","ort"],["dutt","ort",1],["tuch","ort"],["kappe","ort"],["leiberl","ort"],["hut","land"],["tuch","land"],["kappe","land"]].map(([d,g,x])=>new qf(r[d],g,e,s,x&&f)),this.all.forEach((d,g)=>d.wait=g%4*.5),t.movers=this.all.map(d=>d.c),this.far=[70,95,125][n],this.bang=0}openWin(t,e){if(!t?.w)return;let n=this.win[t.w[0]];n.im.setMatrixAt(t.w[1],e?n.l[t.w[1]].m:n.z),n.im.instanceMatrix.needsUpdate=!0}seen(t,e,n,s){return Math.hypot(t-s.position.x,n-s.position.z)>this.far?!1:(xi.set(t,e+1,n).project(s),xi.z<1&&Math.abs(xi.x)<1.15&&Math.abs(xi.y)<1.3)}place(t,e,n,s,r){let a=!r&&t.d.name!=="leiberl"&&Math.random()<(t.zone==="ort"?.5:.7),o=(u,f)=>this.all.every(d=>d===t||d.state==="weg"||Math.hypot(d.x-u,d.z-f)>14),l=u=>u>230?1e8:Math.abs(u-38)+Math.random()*(t.zone==="ort"?90:160),c=1e9,h=null;if(a){for(let u of this.ways)if(u.zone===t.zone)for(let f=0;f<4;f++){let d=Math.random()*(u.p.length-1)|0,g=u.p[d],x=Math.hypot(g.x-e.x,g.z-e.z);if(!o(g.x,g.z)||x<14||!s&&x<75&&this.seen(g.x,e.y,g.z,n))continue;let p=l(x);p<c&&(c=p,h={w:u,i:d})}}else for(let u of this.spots){if(u.zone!==t.zone||u===t.last||!o(u.x,u.z))continue;let f=l(Math.hypot(u.x-e.x,u.z-e.z))+(u.at==="balkon"?-8:0);f<c&&(c=f,h={s:u})}if(!h)return a?this.place(t,e,n,s,!0):!1;if(Object.assign(t,{g:0,up:0,mad:!1,wave:0,wt:0,hi:0,wk:0,st:0,stay:16+Math.random()*26}),t.ph=Math.random()*9,h.s){let u=h.s;Object.assign(t,{spot:u,way:null,at:u.at,hold:"rail",rail:u.rail,x:u.x,y:u.y,z:u.z,yaw:u.yaw,yaw0:u.yaw,state:"kommt",in:1}),t.c.h=-99,this.openWin(u,!0)}else{let u=h.w.p[h.i];Object.assign(t,{spot:null,way:h.w,u:h.i,dir:Math.random()<.5?1:-1,at:"weg",hold:t.roll?"roll":t.d.name==="hut"?"stick":"",x:u.x,z:u.z,y:this.w.ground(u.x,u.z,!0).h,state:"da",in:0,pause:0,stay:45+Math.random()*40}),t.yaw=this.heading(t),t.c.h=t.y+1.8}return t.last=t.spot,!0}heading(t){let e=t.way.p,n=gt(Math.floor(t.u),0,e.length-2),s=e[n],r=e[n+1];return Math.atan2(-(r.x-s.x)*t.dir,-(r.z-s.z)*t.dir)}live(t,e,n,s){if(t.state==="weg"){(t.wait-=e)<0&&!this.place(t,n,s,this.t<3)&&(t.wait=1.5);return}if(Math.hypot(t.x-n.x,t.z-n.z)>260){t.spot&&this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.c.h=-99,t.wait=Math.random()*2;return}t.stay-=e,t.stay<0&&t.state==="da"&&t.zone==="ort"&&this.all.filter(o=>o.zone==="ort"&&o.state==="da").length<4&&(t.stay=4+Math.random()*6);let a=t.mad||t.g>.25||this.bub.some(o=>o.p===t&&o.t>0);if(t.spot){if(t.state==="kommt")t.in=Math.max(0,t.in-e/1.3),t.in||(t.state="da");else if(t.state==="da")t.stay<0&&!a&&(t.state="geht");else if(t.in+=e/1.5,t.in>=1){this.openWin(t.spot,!1),t.state="weg",t.y=-99,t.wait=1+Math.random()*4;return}let o=t.spot,l=Qt(0,1,t.in)*(o.at==="balkon"?1.25:.85);t.x=o.x+Math.sin(o.yaw)*l,t.z=o.z+Math.cos(o.yaw)*l}else{let o=Math.hypot(t.x-n.x,t.z-n.z);if(t.stay<0&&!a&&o>25&&!this.seen(t.x,t.y,t.z,s)){t.state="weg",t.y=-99,t.c.h=-99,t.wait=1+Math.random()*3;return}let l=a||t.wt>0||(t.pause-=e)>0;!l&&Math.random()<e*.05&&(t.pause=2+Math.random()*4),t.wk+=((l?0:1)-t.wk)*Math.min(1,e*5);let c=(t.hold==="roll"?.42:t.hold==="stick"?.55:.68)*t.wk;t.u+=t.dir*c*e/t.way.step;let h=t.way.p.length-1;(t.u<=.02||t.u>=h-.02)&&(t.u=gt(t.u,.03,h-.03),t.dir*=-1),t.st=(t.st+c*e*.6/(t.hold==="roll"?.26:.36))%1;let u=Math.floor(t.u),f=t.u-u,d=t.way.p[u],g=t.way.p[u+1];t.x=Ht(d.x,g.x,f),t.z=Ht(d.z,g.z,f),t.y=this.w.ground(t.x,t.z,!0).h;let x=(t.mad||t.wt>0)&&o<50?Math.atan2(-(n.x-t.x),-(n.z-t.z)):this.heading(t),p=Math.atan2(Math.sin(x-t.yaw),Math.cos(x-t.yaw));t.yaw+=gt(p,-e*3.2,e*3.2),t.c.x=t.x,t.c.z=t.z,t.c.h=t.y+1.8}t.root.position.set(t.x,t.y,t.z),t.root.rotation.y=t.yaw}say(t,e,n){let s=Q1[e],r;do r=s[Math.random()*s.length|0];while(r===this.last);this.last=r;let a=this.bub.find(o=>o.t<=0)||this.bub.find(o=>o.p!==t)||this.bub[0];a.t=3.2+r.length*.05,a.p=t,a.e.textContent=r,a.e.className="sag on"+(e==="hallo"||e==="ruhig"?" nett":""),t.cool=a.t+1.5,this.mute=.9,n.rede(r,t.d.name==="dutt"||t.d.name==="tuch",e!=="hallo"&&e!=="ruhig",t.dd,t.me.id)}update(t,e,n,s,r,a){this.t+=t,this.mute-=t,this.bang*=Math.exp(-t*1.6);let o=e.speed*3.6;for(let l of this.all){if(this.live(l,t,e,r),l.state==="weg"){l.root.visible=!1,l.dd=999;continue}let c=Math.hypot(l.x-r.position.x,l.z-r.position.z);l.root.visible=c<this.far;let h=l.dd=Math.hypot(l.x-e.x,l.z-e.z,(l.y-e.y)*.6);if(l.cool-=t,h>60&&c>this.far){l.g=Math.max(0,l.g-t*.12),l.up=0;continue}let u=n?s*gt(11/(h+4),0,1):0,f=n&&h<24+e.speed*.9?gt((o-48)/22,0,1.6):0,d=n&&h<34?this.bang:0,g=n&&h<22&&e.wh&&e.P-e.Ps>.35?.5:0,x=e.crash&&h<30?1:0,p=Math.max(0,u-.34)*3.2+f*3.4+d*1.5+g,m=l.g;l.g=gt(l.g+p*t-(p<.02?t*.11:0),0,1),p>.02&&(l.why=x?"sturz":d*1.5>Math.max(f*3.4,.5)?"knall":f*3.4>Math.max(0,u-.34)*3.2&&f*3.4>g?"schnell":g>Math.max(0,u-.34)*3.2?"wheelie":"laut"),x&&!l.cr&&l.cool<1&&(l.cr=1,this.mute<0&&this.say(l,"sturz",a),l.g=Math.max(l.g,.4)),e.crash||(l.cr=0);let y=l.g>.5&&h<55;l.mad=y||l.mad&&l.g>.28&&h<60,l.up+=((l.mad?1:0)-l.up)*Math.min(1,t*(l.mad?7:2.5)),l.mad&&h<46&&l.cool<0&&this.mute<0&&p>.02&&this.say(l,l.why||"laut",a),m>.15&&l.g<=.15&&h<20&&l.cool<0&&this.mute<0&&n&&this.say(l,"ruhig",a),n&&!e.crash&&l.g<.1&&h<13&&!l.hi&&l.cool<0&&o>2&&(l.hi=1,l.wt=2.6,this.mute<0&&this.say(l,"hallo",a)),h>30&&(l.hi=0),l.wt=Math.max(0,(l.wt||0)-t),l.wave+=((l.wt>0&&!l.mad?1:0)-l.wave)*Math.min(1,t*6),l.root.visible&&l.pose(t,this.t,e,h)}for(let l of this.bub){if(l.t-=t,l.t<=0||!n||!l.p){l.e.classList.remove("on");continue}let c=l.p.head.clone().project(r),h=c.z<1&&l.p.dd<65,u=gt((c.x*.5+.5)*innerWidth,110,innerWidth-110),f=gt((-c.y*.5+.5)*innerHeight,90,innerHeight-60);l.e.style.visibility=h?"visible":"hidden",l.e.style.transform=`translate(${u|0}px,${f|0}px) translate(-50%,-100%)`}}};var ib=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],sb=[-1,-1,-1,-1,2,4,6,8];function rb(i){let t=atob(i.d),e=i.n+i.pre,n=new Float32Array(i.n),s=0,r=0;for(let a=0;a<e;a++){let o=t.charCodeAt(a>>1),l=a&1?o>>4:o&15,c=ib[r],h=c>>3;l&4&&(h+=c),l&2&&(h+=c>>1),l&1&&(h+=c>>2),s=gt(l&8?s-h:s+h,-32768,32767),r=gt(r+sb[l&7],0,88),a>=i.pre&&(n[a-i.pre]=s/32768)}return n}var F0={},xr=i=>F0[i]||=fetch(`sounds/${{foehn:"foehn-v4",fx:"fx-v8",krampus:"krampus-v7"}[i]||i}.json`).then(t=>{if(!t.ok)throw new Error(i);return t.json()}).then(t=>{let e=t.loops||Object.entries(t.fx).map(([n,s])=>({k:n,...s}));return{rate:t.rate,list:e.map(n=>({...n,d:null,data:rb(n)}))}}).catch(t=>{throw delete F0[i],t}),U0=i=>i==="krampus"||i==="hornisse",Yf={hornisse:{vol:.95,pop:0,max:12400},gelse50:{vol:.62,pop:0,max:7300},gelse70:{vol:.8,pop:0,max:11400},gelse100:{vol:.95,pop:0,max:11800},gams:{vol:.62,pop:.25,max:11e3},krampus:{vol:1,pop:0,max:9500},lawine:{vol:1,pop:1,max:11e3},foehn:{vol:1.95,pop:0,max:10400}},O0=.72,z0={hornisse:.8,gelse50:.25,gelse70:.6,gelse100:.85,gams:.5,krampus:.85,lawine:.9,foehn:1.35},eh=class{constructor(){this.on=!0,this.lp=0,this.rev=1,this.eng=[],this.fx={},this.next={bird:2,cow:3,church:20,pop:0},this.alive=0,this.hit=0}start(t){if(this.ac){this.ac.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;let n=this.ac=t||new e;t||n.resume?.().catch(()=>{});let s=(d,g)=>{let x=n.createGain();return x.gain.value=d,g&&x.connect(g),x};this.G=s;let r=n.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=10,r.attack.value=.004,r.release.value=.16;let a=n.createWaveShaper(),o=new Float32Array(2049);for(let d=0;d<2049;d++){let g=(d/1024-1)*2,x=Math.abs(g);o[d]=Math.sign(g)*(x<.6?x:.6+.36*Math.tanh((x-.6)/.36))}a.curve=o;let l=s(.5);r.connect(l).connect(a).connect(n.destination);try{window.speechSynthesis?.getVoices()}catch{}this.master=s(this.on?O0:0,r),this.bb=s(this.on?1:0,l),this.duck=0;let c=n.sampleRate,h=n.createBuffer(2,c*2.2|0,c);for(let d=0;d<2;d++){let g=h.getChannelData(d),x=0;for(let[p,m]of[[.011,.5],[.019,.42],[.031,.34],[.047,.28],[.068,.2],[.39,.15],[.62,.11],[.97,.07]]){let y=p*(d?1.07:1)*c|0,S=(p>.2?.05:.004)*c|0;for(let b=0;b<S;b++)g[y+b]+=(Math.random()*2-1)*m*Math.exp(-b/S*3)*(p>.2?.5:1)}for(let p=0;p<g.length;p++){let m=p/c,y=(Math.random()*2-1)*(.1*Math.exp(-m/.16)+.022*Math.exp(-m/.75));x+=(g[p]+y-x)*(.42-.3*Math.min(1,m)),g[p]=x}}this.conv=n.createConvolver(),this.conv.buffer=h,this.wet=s(.8,this.master),this.conv.connect(this.wet),this.send=s(.16,this.conv),this.bus=s(1,this.master),this.eb=s(0),this.tone=n.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=9e3,this.tone.Q.value=.4,this.eb.connect(this.tone);let u=(d,g,x)=>{let p=n.createBiquadFilter();return p.type=d,p.frequency.value=g,p.Q.value=x,p.gain.value=0,p};this.tq={bas:u("lowshelf",170,.7),mid:u("peaking",460,1.1),pk:u("peaking",2700,.9),hi:u("highshelf",3600,.7),lp:u("lowpass",2e4,.5)};let f=this.tone;for(let d of["bas","mid","pk","hi","lp"])f.connect(this.tq[d]),f=this.tq[d];f.connect(this.master),f.connect(this.send),this.tn&&this.setTone(this.tn),this.bus.connect(this.send),this.ready=xr("fx").then(d=>{for(let g of d.list){let x=n.createBuffer(1,g.data.length,d.rate);x.copyToChannel(g.data,0),this.fx[g.k]=x}this.loops={};for(let g of["skid","gravel","dirt","scrape","wind","roll","air"])this.loops[g]=this.loop(g);this.cars=[0,1].map(()=>{let g=n.createStereoPanner(),x=this.loop("car",g);return g.connect(this.bus),{...x,p:g}})}).catch(()=>{}),this.id&&this.setBike(this.spec,this.id)}loop(t,e){let n=this.ac,s=n.createBufferSource(),r=this.G(0,e||this.bus);return s.buffer=this.fx[t],s.loop=!0,s.connect(r),s.start(0,Math.random()*s.buffer.duration*.9),{s,g:r}}play(t,e=1,n=1,s=0,r=0,a=0){if(!this.ac||!this.fx[t])return;let o=this.ac,l=o.createBufferSource(),c=this.G(e),h=o.createStereoPanner();if(l.buffer=this.fx[t],l.playbackRate.value=n,h.pan.value=gt(s,-1,1),l.connect(c).connect(h),h.connect(this.bus),a){let u=this.G(a,this.conv);h.connect(u)}l.start(o.currentTime+r)}setBike(t,e){return this.spec=t,this.id=e,this.ac?this.bikeReady=xr(e).then(n=>{if(this.id!==e)return;let s=this.ac,r=s.currentTime+.03,a=this.eng;for(let o of a)o.g.gain.setTargetAtTime(0,s.currentTime,.01),o.s.stop(r+.1);this.eng=n.list.map(o=>{let l=s.createBuffer(1,o.data.length,n.rate);l.copyToChannel(o.data,0);let c=s.createBufferSource(),h=this.G(0,this.eb);return c.buffer=l,c.loop=!0,c.playbackRate.value=2e3/o.rpm,c.connect(h),c.start(r),{s:c,g:h,rpm:o.rpm,load:o.load}}),this.rpms=[...new Set(this.eng.map(o=>o.rpm))]}).catch(()=>{}):(xr(e).catch(()=>{}),Promise.resolve())}setTone(t){if(this.tn=t,!this.ac)return;let e=this.ac.currentTime,n=(r,a)=>r.setTargetAtTime(a,e,.03),s=this.tq;n(s.bas.gain,t.bas),n(s.mid.frequency,t.mid[0]),n(s.mid.gain,t.mid[1]),n(s.pk.frequency,t.pk[0]),n(s.pk.gain,t.pk[1]),n(s.hi.gain,t.hi),n(s.lp.frequency,t.lp)}ignite(){this.alive||(this.alive=1,this.play("starter",.5,1),this.on0=this.ac.currentTime+.62,this.delay=.62)}update(t,e,n=1/60,s={}){if(!this.ac)return;let r=this.ac,a=r.currentTime,o=(A,T,_=.03)=>A.setTargetAtTime(T,a,_),l=t.speed,c=Yf[this.id]||Yf.lawine,h=this.tn||{vol:1,pop:1},u={max:c.max,vol:c.vol*h.vol,pop:c.pop*h.pop};if(this.delay=Math.max(0,(this.on0||0)-a),this.blip=this.on0?Math.max(0,this.on0+.28-a):0,this.eng.length){let A=t.crash?0:t.thr,T=t.shift>0?0:1,_=t.rpm;this.blip>0&&this.delay<=0&&(_=Math.max(_,.16+.22*Math.sin(Math.min(1,(.28-Math.max(0,this.blip-0))/.28)*Math.PI)));let v=U0(this.id)&&A<.05&&l<1.5&&this.delay<=0?1:0;this.idl=(this.idl||0)+(v-(this.idl||0))*Math.min(1,n*6),v&&(this.hunt=(this.hunt||0)+(Math.random()-.5)*n*1.1,this.hunt*=1-n*5,(this.bl=(this.bl??2)-n)<0&&(this.bl=1.1+Math.random()*2.2,this.kick=.05+Math.random()*.07),this.kick=(this.kick||0)*Math.exp(-n*7),_+=.035+this.hunt+this.kick);let L=t.spec.limit||u.max,C=gt(_*L*(1+(A<.05&&l<.5?.025*Math.sin(a*2.3)+.015*Math.sin(a*5.1):0)),1050,L*(t.man&&!t.air?1.36:1.03));this.lp+=(A*T-this.lp)*Math.min(1,n*22);let I=this.rpms,F=0;for(;F<I.length-2&&C>I[F+1];)F++;let Z=gt((C-I[F])/(I[F+1]-I[F]),0,1),D=Math.cos(Z*Math.PI/2),J=Math.sin(Z*Math.PI/2),Q=gt(Math.max(this.lp*1.15,(this.idl||0)*(.3+(this.kick||0)*3.5)),0,1),tt=Math.cos(Q*Math.PI/2),dt=Math.sin(Q*Math.PI/2);for(let ht of this.eng){let bt=ht.rpm===I[F]?D:ht.rpm===I[F+1]?J:0;o(ht.s.playbackRate,C/ht.rpm,.022),o(ht.g.gain,bt*(ht.load?dt:tt*.52),.022)}let $=C/L,X=(.34+.66*$**.9+(this.idl||0)*.2)*u.vol;if(t.spec.hard&&t.cut?X*=.018:!t.spec.hard&&t.rpm>.985&&A>.5&&!t.crash&&(this.lim=(this.lim||0)+n,!U0(this.id)&&!this.id.startsWith("gelse")&&this.lim%.085<.038&&(X*=.12),Math.random()<n*5*u.pop&&this.pop(.5)),this.spec?.pb){let ht=t.band||0;X*=Ht(1,.6+.62*ht+.22*(t.hitT||0),gt(A*1.5,0,1)),e&&A>.5&&ht<.25&&l>1&&!(this.miss>0)&&Math.random()<n*11&&(this.miss=.012+Math.random()*.022)}this.miss>0&&(this.miss-=n,X*=.06),this.duck>0&&(X*=1-.6*Math.min(1,this.duck/.05),this.duck-=n),e||(X=this.alive?.16*u.vol:0),(this.delay>0||t.crash>.55)&&(X=0),o(this.eb.gain,X*.95,t.crash?.12:.018),o(this.tone.frequency,s.helmet?2300:Ht(5200,this.spec?.pb?Ht(2600,15500,(t.band||0)**1.4):12500,Q),.05),o(this.tone.Q,this.spec?.pb?.4+5*Q*gt((t.band||0)*(1-(t.band||0))*4,0,1)+(t.hitT||0)*3:.4,.04),this.was>.6&&A<.25&&$>.42&&(this.over=.9+$*.5),this.was=Math.max(A,(this.was||0)-n*5),t.spec.pops&&(this.over=0),this.over>0&&e&&(this.over-=n,A>.3?this.over=0:Math.random()<n*8*u.pop*$&&this.pop(.35+Math.random()*.55))}let f=this.loops;if(!f)return;let d=e&&!t.air&&!t.crash,g=t.surf==="asphalt",x=t.slideV||0,p=d&&t.spin<l*1.4&&l>4,m=d&&g?Math.max(gt((x-1.6)/7,0,1),p?.35:0,(t.ov||0)*.75):0,y=gt(l/20,0,1),S=d?gt(x/8,0,1):0;o(f.skid.g.gain,m*.62,m?.04:.07),o(f.skid.s.playbackRate,.8+gt(x,0,12)*.02+l*.003,.08),o(f.roll.g.gain,d&&g?y**1.3*(this.spec?.knob?.62:.34):0,.06),o(f.roll.s.playbackRate,.55+l*.022,.1),o(f.gravel.g.gain,d&&t.surf==="gravel"?y*.62+S*.5:0,.05),o(f.gravel.s.playbackRate,.72+l*.014,.1),o(f.dirt.g.gain,d&&(t.surf==="grass"||t.surf==="dirt")?y*.75+S*.4:0,.05),o(f.dirt.s.playbackRate,.6+l*.025,.1),o(f.scrape.g.gain,e&&t.scr>.05||t.crash&&l>1.5&&t.crash>.4?(.35+gt(l/22,0,1)*.45)*(t.crash?.5:1):0,.03),o(f.scrape.s.playbackRate,.72+l*.016,.06);let b=gt(l/42,0,1.1);if(o(f.wind.g.gain,e?b**1.7*(s.helmet?1.5:.8):0,.12),o(f.wind.s.playbackRate,.7+b*.75,.15),o(f.air.g.gain,.3*(1-.6*y),.4),s.cam){let A=(v,L)=>{let C=v-s.cam.x,I=L-s.cam.z,F=Math.hypot(C,I),Z=(C*Math.cos(s.yaw)-I*Math.sin(s.yaw))/Math.max(F,.1);return[F,Z]},T=(s.cars||[]).map(v=>[v,...A(v.box.x,v.box.z)]).sort((v,L)=>v[1]-L[1]);this.cars.forEach((v,L)=>{let C=T[L];if(!C)return;let[I,F,Z]=C,D=((I.box.vx-t.vx)*(s.cam.x-I.box.x)+(I.box.vz-t.vz)*(s.cam.z-I.box.z))/Math.max(F,1);o(v.g.gain,gt(5/(F+2),0,1)**1.35*.62*(F<90?1:0),.08),o(v.s.playbackRate,(.62+I.sp*.03)*340/(340-gt(D,-60,60)),.08),o(v.p.pan,Z*.85,.08)});let _=this.next;for(let v in _)_[v]-=n;if(_.bird<0&&(_.bird=2.5+Math.random()*7,this.play("bird"+(Math.random()*4|0),.1+Math.random()*.13,.9+Math.random()*.25,Math.random()*1.8-.9,0,.25)),_.cow<0&&s.cows){_.cow=.9+Math.random()*2.2;let v=null,L=75;for(let C of s.cows){let I=A(C.x,C.z);I[0]<L&&Math.random()<.5&&(L=I[0],v=[C,...I])}v&&this.play("bell",gt(7/(v[1]+5),0,.8)*.55,.72+Math.abs(v[0].x*7+v[0].z)%10*.055,v[2]*.8,0,.12)}if(_.church<0){_.church=70;let[v,L]=A(-34,118);if(v<380)for(let C=0;C<4;C++)this.play("church",gt(60/(v+40),.12,.9)*.5,1,L*.6,C*1.9,.3)}if((this.rt=(this.rt||0)-n)<0&&s.boxes){this.rt=.3;let v=0;for(let L of s.boxes)Math.abs(L.x-t.x)<28&&Math.abs(L.z-t.z)<28&&v++;o(this.send.gain,t.tun?.95:.13+Math.min(v,5)*.06,t.tun?.12:.4)}}this.hit=Math.max(0,this.hit-n)}bang(t,e,n=0){let s=this.ac,r=this.fx[["crk","pow","boom"][t]+(Math.random()*4|0)];if(!s||!r||this.delay>0)return;let a=s.createBufferSource(),o=this.G(e*[.75,1.15,1.5][t],this.bb),l=this.G([.25,.5,.7][t],this.conv);a.buffer=r,a.playbackRate.value=(.86+Math.random()*.3)*(this.tn?.deep||1),a.connect(o),o.connect(l),a.start(s.currentTime+n),this.duck=Math.max(this.duck,[.02,.05,.09][t])}crack(t,e=0){let n=this.ac,s=this.fx["two"+(Math.random()*8|0)];if(!n||!s||this.delay>0)return;let r=n.createBufferSource(),a=this.G(t*1.45,this.bb),o=this.G(.45,this.conv);r.buffer=s,r.playbackRate.value=(1.05+Math.random()*.2)*(this.tn?.deep||1);let l=n.createBiquadFilter(),c=n.createBiquadFilter(),h=n.createBiquadFilter(),u=this.G(1),f=n.currentTime+e;l.type="highpass",l.frequency.value=360,l.Q.value=.7,c.type="highshelf",c.frequency.value=2e3,c.gain.value=8,h.type="peaking",h.frequency.value=3200,h.Q.value=1.2,h.gain.value=3,u.gain.setValueAtTime(1,f+.05),u.gain.setTargetAtTime(0,f+.05,.05),r.connect(l).connect(c).connect(h).connect(u).connect(a),a.connect(o),r.start(f),this.duck=Math.max(this.duck,.075)}pop(t){this.play("pop"+(Math.random()*3|0),t,.85+Math.random()*.35,0,0,.35)}shift(){this.play("shift",this.id==="foehn"?.6:.34,.95+Math.random()*.12),this.lp>.6&&Math.random()<.55*(Yf[this.id]?.pop||0)*(this.tn?.pop??1)&&this.pop(.4)}rede(t,e,n,s,r){let a=window.speechSynthesis;if(!(!this.on||!a||!window.SpeechSynthesisUtterance||s>30))try{let o=a.getVoices().filter(f=>/^de/i.test(f.lang));if(!o.length)return;let l=o.filter(f=>/AT/i.test(f.lang)),c=l.length?l:o,h=new SpeechSynthesisUtterance(t),u=c.filter(f=>/female|frau|katja|hedda|ingrid|anna|petra|google deutsch|amala|seraphina/i.test(f.name)===e);h.voice=(u.length?u:c)[r%(u.length||c.length)],h.lang=h.voice.lang,h.pitch=(e?1.05:.55)+(n?.18:0),h.rate=n?1.18:.92,h.volume=gt(1.25-s/32,.25,1),a.speaking&&a.cancel(),a.speak(h)}catch{}}thump(t){this.hit>.09||(this.hit=.12,this.play("land",gt(t,.06,1)*.95,Ht(1.25,.85,gt(t,0,1))*(.94+Math.random()*.12),0,0,.06))}crash(){this.over=0,this.play("crash",.95,.94+Math.random()*.12,0,0,.3)}bell(){this.play("bell",.75,1.12,0,0,.3)}bank(t){if(!this.ac)return;let e=this.ac;[0,4,7,12].slice(0,t>5e3?4:t>1500?3:2).forEach((n,s)=>{let r=e.currentTime+s*.07,a=e.createOscillator(),o=this.G(0,this.master);a.type="sine",a.frequency.value=523*2**(n/12),o.gain.setValueAtTime(.07,r),o.gain.exponentialRampToValueAtTime(.001,r+.3),a.connect(o),a.start(r),a.stop(r+.32)})}toggle(){if(this.on=!this.on,!this.on)try{window.speechSynthesis?.cancel()}catch{}return this.master&&this.bb.gain.setTargetAtTime(this.on?1:0,this.ac.currentTime,.02),this.master&&this.master.gain.setTargetAtTime(this.on?O0:0,this.ac.currentTime,.02),this.on}};var nh=class{constructor(){this.q=[],this.reset()}reset(){this.q.length=0,this.was=0,this.over=0,this.lim=0,this.cool=0,this.n=0}at(t,e,n){this.q.push({t,k:e,v:n})}shift(t,e,n){if(t&&e>.35)this.at(.015,2,1),Math.random()<.6&&this.at(.07+Math.random()*.03,1,.7),Math.random()<.4&&this.at(.12+Math.random()*.04,0,.6);else if(!t&&n>.3){this.at(.03,1,.85);for(let s=0,r=1+Math.random()*3|0;s<r;s++)this.at(.09+s*.055+Math.random()*.03,0,.5+Math.random()*.4)}}step(t,e,n,s){if(s?(this.lim-=t,this.n++,this.lim<=0&&(this.lim=.078,this.beat=!this.beat,this.at(0,this.beat?2:1,.75+Math.random()*.25),Math.random()<.5&&this.at(.03+Math.random()*.02,0,.6))):this.lim=0,e>this.was?this.was=e:this.was=Math.max(e,this.was-t*4),this.was>.55&&e<.2&&n>.34&&this.over<=0&&this.cool<=0&&(this.over=.7+n*1.5,this.cool=.35,this.at(.05,2,.7+n*.3),n>.55&&this.at(.13+Math.random()*.04,2,.8),this.gap=.2),this.cool-=t,this.over>0){if(this.over-=t,e>.3)this.over=0;else if((this.gap-=t)<=0){let a=Math.random()<.22+.22*n,o=a?1:2+Math.random()*4|0;for(let l=0;l<o;l++)this.at(l*(.034+Math.random()*.022),a?2:Math.random()<.3?1:0,a?.85:.45+Math.random()*.5);this.gap=o*.045+.05+Math.random()*.16*(1.5-n)}}else e<.1&&n>.5&&Math.random()<t*3&&this.at(0,0,.5);let r=[];for(let a=this.q.length;a--;)(this.q[a].t-=t)<=0&&r.push(this.q.splice(a,1)[0]);return r}},ih=class{constructor(){this.reset()}reset(){this.was=0,this.over=0,this.q=[],this.lim=0}step(t,e,n,s){let r=[];if(s){if(this.over=0,this.q.length=0,(this.lim-=t)<=0){let a=Math.random()<.8,o=.03+Math.random()*.045;r.push({cut:o,v:0,when:0}),a&&r.push({v:.85+Math.random()*.45,when:o*.8}),this.lim=o+.045+Math.random()*(Math.random()<.25?.15:.05)}return this.was=e,r}if(this.lim=0,this.was=Math.max(e,this.was-t*4),this.was>.5&&e<.2&&n>.34&&!this.over){this.over=1;let a=.07,o=1.25,l=2+Math.round(n*2.4);for(let c=0;c<l;c++){let h=c?1+Math.random()*3|0:1;for(let u=0;u<h;u++)this.q.push({t:a,v:o*(u?.78+Math.random()*.2:1)}),a+=.085+Math.random()*.045+c*.006;a+=.1+Math.random()*.14+c*.02,o*=.86}}e>.25&&(this.over=0,this.q.length=0);for(let a of this.q)a.t-=t,a.t<0&&r.push({v:a.v*(.55+.45*Math.min(1,n*1.3)),when:Math.max(0,a.t+t)});return this.q=this.q.filter(a=>a.t>=0),!this.q.length&&e<.05&&this.was<.1&&(this.over=0),r}},k0=`uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`,ab="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",ob=k0+`void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`,lb=k0+"void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}",B0=i=>new Sn({vertexShader:ab,fragmentShader:i,uniforms:{t:{value:0},seed:{value:0},a:{value:0}},transparent:!0,depthWrite:!1,side:Ne,blending:Wl,blendSrc:Xl,blendDst:ro}),sh=class{constructor(t){let e=new sn(1,1).translate(.5,0,0),n=new sn(1,1);this.i=0,this.P=new O,this.D=new O,this.X=new O(1,0,0),this.f=[0,1,2,3].map(()=>{let s=B0(ob),r=B0(lb),a=new ke,o=new jt(n,r);for(let l of[0,Math.PI/3,-Math.PI/3]){let c=new jt(e,s);c.rotation.x=l,c.frustumCulled=!1,c.renderOrder=5,a.add(c)}return o.frustumCulled=!1,o.renderOrder=6,a.visible=o.visible=!1,t.add(a,o),{o:a,s:o,j:s,k:r,l:0,L:1,z:1}})}fire(t,e){let n=this.f[this.i=(this.i+1)%4];n.L=n.l=[.055,.085,.13][t]*(.85+Math.random()*.4),n.z=[.26,.48,.85][t]*(.7+e*.4)*(.85+Math.random()*.3),n.j.uniforms.seed.value=n.k.uniforms.seed.value=Math.random()*90,n.fresh=!0}tip(t){t.updateWorldMatrix(!0,!1);let[e,n,s,r]=t.userData.exhaustTip||[.182,.822,.735,.37];return this.P.set(e,n,s).applyMatrix4(t.matrixWorld),this.D.set(0,r,1).transformDirection(t.matrixWorld),this}step(t,e,n){if(!this.f.some(s=>s.l>0)){for(let s of this.f)s.o.visible=s.s.visible=!1;return}this.tip(e);for(let s of this.f){s.fresh||(s.l-=t),s.fresh=!1;let r=s.l>0;if(s.o.visible=s.s.visible=r,!r)continue;let a=1-s.l/s.L,o=s.z*(.55+.6*Math.sqrt(a)),l=1-gt((a-.45)/.55,0,1)**1.5;s.o.position.copy(this.P),s.o.quaternion.setFromUnitVectors(this.X,this.D),s.o.scale.set(o,s.z*.46,s.z*.46),s.s.position.copy(this.P).addScaledVector(this.D,o*.34),s.s.quaternion.copy(n.quaternion),s.s.scale.setScalar(s.z*(.62+.25*a));for(let c of[s.j,s.k])c.uniforms.t.value=a*s.L,c.uniforms.a.value=l}}};function H0(i){switch(i){case"puch":return[.144,.152,.805,.053];case"puchti":return[.144,.201,.854,.235];case"voca":return[.194,.492,.832,.38];case"rr555":return[.119,.782,.751,.525];case"radical":case"rr50":return[.119,.798,.775,.64];case"rr125":case"rr125fmf":return[.08,.872,.922,.51];case"gelse":return[.15,.341,.925,.2];case"krampus":case"hornisse":return[.15,.825,.696,.22];case"gams":case"lawine":return[.172,.796,.678,.325];case"foehn":return[.182,.822,.735,.37];default:return[.075,.917,.984,.505]}}var rh=class{reset(t){this.bike=t.spec.id,this.pulses=t.cutCount,this.loaded=!1,this.queue=[],this.peak=0}step(t,e,n){if((!n||this.bike!==e.spec.id||this.pulses>e.cutCount)&&this.reset(e),!n)return[];let s=[];if(e.spec.hard&&e.cutCount!==this.pulses&&(this.pulses=e.cutCount,s.push({k:e.cutCount%3===0?2:1,v:.76})),!e.spec.pops)return this.queue=[],this.loaded=!1,s;e.thr>.56&&e.rpm>.47&&!e.shift&&(this.loaded=!0,this.peak=e.rpm,this.queue=[]),this.loaded&&e.thr<.18&&(this.loaded=!1,this.queue=this.peak>.74?[.025,.115,.26,.44]:[.036,.16]),(e.thr>.32||e.rpm<.22)&&(this.queue=[]);for(let r=0;r<this.queue.length;r++)this.queue[r]-=t;for(;this.queue.length&&this.queue[0]<=0;){let r=this.queue.length;this.queue.shift(),s.push({k:r>=4?2:r>=2?1:0,v:.38+.11*r})}return s}};var mt=i=>document.getElementById(i),Be=i=>Math.round(i).toLocaleString("de-AT"),G0=matchMedia("(pointer:coarse)").matches;var cb=["Niedrig","Mittel","Hoch"],Is=(()=>{try{let i=localStorage.getItem("gatsch-q");return i===null?G0?0:2:+i}catch{return G0?0:2}})(),ad=["gelse","gams","hornisse","krampus","lawine","foehn"],Cs=[...Object.keys(li),...ad],ut=Object.assign({bike:"rr555",pts:0,best:0,bells:[],done:[],rec:{},coins:0,own:{},fit:{},paint:{}},(()=>{try{return JSON.parse(localStorage.getItem("gatsch-v1"))||{}}catch{return{}}})());Cs.includes(ut.bike)||(ut.bike="rr555");var On=()=>{try{localStorage.setItem("gatsch-v1",JSON.stringify(ut))}catch{}};ut.gschenk||(ut.coins+=500,ut.gschenk=1,On());var nd=[["w50","Wheelie \xFCber 50 m"],["w200","Wheelie \xFCber 200 m"],["sch","Wheelie 10 m schleifen"],["sch50","Wheelie 50 m schleifen"],["st","Stoppie \xFCber 8 m"],["dr","Drift \xFCber 40 m"],["j25","Sprung \xFCber 25 m"],["air","2,2 Sekunden in der Luft"],["flip","Backflip landen"],["sup","Superman landen"],["spin","360 landen"],["c5","Combo mit 5.000 Punkten"],["c20","Combo mit 20.000 Punkten"],["alm","Rauf zur Alm"],["v","140 km/h fahren"],["car","5 Autos knapp \xFCberholen"],["bell","Alle 15 Kuhglocken finden"],["kart","Kartbahn unter 38 Sekunden"],["cross","Crossstrecke unter 150 Sekunden"],["drag","400 Meter unter 13 Sekunden"],["tun","Durch den langen Tunnel"],["ok","Nach Oberkrach fahren"],["j50","Sprung \xFCber 50 m"]],ri;try{ri=new Oc({canvas:mt("c"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw mt("msg").textContent="Dein Browser kann kein WebGL. Probier Chrome oder Firefox.",i}ri.shadowMap.enabled=!0;ri.shadowMap.type=nr;ri.toneMapping=ao;ri.toneMappingExposure=.92;var Ao=Math.min(devicePixelRatio,[1.25,1.5,1.75][Is]);ri.setPixelRatio(Ao);var si=new Xs,Ee=new rn(58,1,.12,2600),od=()=>{let i=innerWidth,t=innerHeight;ri.setSize(i,t,!1),Ee.aspect=i/t,Ee.updateProjectionMatrix()};addEventListener("resize",od);od();try{window.createImageBitmap=void 0}catch{}var Mr={},V0={},ah=m0;async function Ro(i){let t=await fetch(`models/${Cs.includes(i)?i+"-v4":i}.json`);if(!t.ok)throw new Error(i+" "+t.status);let e=[],n=0,s=t.body.getReader();for(;;){let{done:l,value:c}=await s.read();if(l)break;if(e.push(c),Le!=="load")continue;V0[i]=n+=c.length;let h=Object.values(V0).reduce((f,d)=>f+d,0),u=ah.props+ah.trees+ah.rider+ah[ut.bike];mt("bar").style.width=Math.min(96,h/u*96)+"%"}let r=atob(JSON.parse(await new Blob(e).text()).base64),a=new Uint8Array(r.length);for(let l=0;l<r.length;l++)a[l]=r.charCodeAt(l);let o=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Mr[i]=(await new kc().parseAsync(o,"")).scene}var hb=new rh,ge=new eh,Ps=new nh,Co=new ih,_r=new sh(si),Yn=null,Ue,P,ya={},Ze,xa,$0,yr=[],Fo=[],Le="load",J0,Ke={steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1};J0=(async()=>{await Promise.all([Ro("props"),Ro("rider"),Ro("trees"),L0().catch(i=>console.error(i)),e0(),xr("fx").catch(()=>{}),xr(_h(ut.bike)).catch(()=>{}),Ro(ut.bike),document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(()=>{})]),mt("msg").textContent="Stra\xDFen werden asphaltiert",await new Promise(i=>setTimeout(i,30)),$0=s0(si,ri,Is),Ue=new Xc,xa=i0(Ue,Mr.props,si,Is,Mr.trees);try{Yn=new th(Ue,si,Is)}catch(i){console.error(i)}P=new Kc(Ue),await fh(ut.bike),P.man=!!ut.man,document.body.classList.toggle("man",P.man),ub(),fb(),wb(),ko(ut.bike,!0),mt("load").remove(),wa(),requestAnimationFrame(ug);for(let i of ad)xr(_h(i)).catch(()=>{})})().catch(i=>{console.error(i),mt("msg").textContent="Laden hat nicht geklappt. Lad die Seite neu."});var vr={};function j0(i){let t=So(ut,i).suit,e=t===ei.gams.suit?null:t;return n=>{let s=i+n.uuid;if(vr[s])return vr[s];let r=n;if(["suit","helmet","strap","peak","baccent"].includes(n.name)&&(r=n.clone(),r.name=n.name,r.userData={src:n},e))if(!n.map)r.color.set(e);else{let a=n.map.image,o=document.createElement("canvas");o.width=a.width,o.height=a.height;let l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(a,0,0);let c=l.getImageData(0,0,o.width,o.height),h=c.data,u=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16));for(let d=0;d<h.length;d+=4){let g=Math.max(0,Math.min(1.15,(h[d]-Math.max(h[d+1],h[d+2]))/174));g>.02&&(h[d]+=g*(u[0]-200),h[d+1]+=g*(u[1]-16),h[d+2]+=g*(u[2]-26))}l.putImageData(c,0,0);let f=new Zs(o);for(let d of["colorSpace","flipY","wrapS","wrapT","channel"])f[d]=n.map[d];f.offset.copy(n.map.offset),f.repeat.copy(n.map.repeat),r.map=f}return r.map&&(r.map.anisotropy=8),vr[s]=r}}var W0={};function fh(i){return W0[i]||=(async()=>{Mr[i]||await Ro(i);let t=new Zc(Mr[i],Mr.rider,j0(i),Ts[i]);return Is<2&&t.root.traverse(e=>{e.material?.clearcoat&&(e.material.clearcoat=0)}),ya[i]=t,Ls(i),t})().catch(t=>{throw delete W0[i],t})}function ub(){["#b3262c","#e8e8e6","#2c4f7c","#1f2226","#d9a520","#6b7f74","#f2f2f0","#7c8790","#4a5a3a","#b3262c","#d8d8d4","#31506e","#8a5a2c"].forEach((t,e)=>{let n=new ke,[s,r]=n0(Mr.props.getObjectByName("auto"),t);for(let[c,h]of[[s,If],[r,Lf]])if(c){let u=new jt(c,h);u.castShadow=!0,n.add(u)}si.add(n);let a=e>8,o=Ue.roads.find(c=>c.id===(a?"ring":"tal")),l=o.s.length;yr.push({g:n,r:o,u:a?(e-8.5)/4*l:(e+.5)/9*l,dir:e%2?1:-1,v:12+e%3*1.5,sp:12,box:{kind:"auto",hw:.88,hd:2.1,r:2.3,vx:0,vz:0},near:0})}),P.boxesNow=null}function X0(i){for(let t of yr){let e=t.r.s.length,n=Math.floor(t.u),s=t.u-n,r=t.r.s[(n%e+e)%e],a=t.r.s[((n+1)%e+e)%e],o=Ht(r.dx,a.dx,s)*t.dir,l=Ht(r.dz,a.dz,s)*t.dir,c=Ht(r.x,a.x,s)-l*2,h=Ht(r.z,a.z,s)+o*2,u=Ht(r.h,a.h,s),f=t.v,d=P.x-c,g=P.z-h,x=d*o+g*l,p=Math.abs(d*-l+g*o);x>0&&x<16&&p<2.3&&(f=x<6?0:Math.min(f,P.speed*.9));for(let A of yr)if(A!==t&&A.dir===t.dir&&A.r===t.r){let T=(A.u-t.u)*t.dir;T=(T%e+e)%e,T<5&&(f=Math.min(f,A.sp*.7))}t.sp+=gt(f-t.sp,-9*i,3*i),t.u=((t.u+t.dir*t.sp/t.r.step*i)%e+e)%e;let m=Math.atan2(-o,-l),y=t.r.s[((n+1)%e+e)%e];t.g.position.set(c,u,h),t.g.rotation.set(Math.atan2((y.h-r.h)*t.dir,t.r.step),m,0,"YXZ"),Object.assign(t.box,{x:c,z:h,c:Math.cos(m),s:Math.sin(m),top:u+1.35,vx:o*t.sp,vz:l*t.sp}),t.near=Math.max(0,t.near-i);let S=Math.hypot(d,g),b=Math.hypot(P.vx-t.box.vx,P.vz-t.box.vz);Le==="ride"&&!t.near&&!P.crash&&p<2.5&&Math.abs(x)<2&&b>7&&S<3&&(t.near=4,Kn.add("Knapp vorbei",250,"car"),ut.cars=(ut.cars||0)+1,ut.cars>=5&&Xe("car"))}P.boxesNow=P.boxesNow&&P.boxesNow.length===Ue.boxes.length+yr.length?P.boxesNow:[...Ue.boxes,...yr.map(t=>t.box)]}function fb(){let i=[];for(let r of Ue.ramps)r.t==="L"&&i.push([r.x+r.fx*14,r.a+4.6,r.z+r.fz*14]);let t=(r,a)=>{let o=Ue.roads.find(c=>c.id===r),l=o.s[Math.floor(a*(o.s.length-1))];i.push([l.x,l.h+1.1,l.z])};t("pass",.5),t("pass",.72),t("pass",.28),t("schotter",.35),t("schotter",.75),t("seeweg",.5),t("gasse",.55),t("tal",.42),i.length=15;let e=[[0,.42],[.05,.42],[.16,.36],[.2,.2],[.26,-.2],[.34,-.34],[.31,-.36],[.22,-.2],[0,-.2]].map(r=>new Jt(...r)),n=new $s(e,18),s=new ae({color:"#f0b428",metalness:.9,roughness:.22,emissive:"#7a4a00",emissiveIntensity:.5,side:Ne});Fo=i.map(([r,a,o],l)=>{let c=new jt(n,s);return c.scale.setScalar(1.5),c.position.set(r,a,o),c.castShadow=!0,c.visible=!ut.bells.includes(l),si.add(c),{o:c,i:l,y:a}})}var Kf={super:["Superman",900],nohand:["No Hander",450],heel:["Heel Clicker",600],nacnac:["Nac Nac",500]},Kn={list:[],mult:0,sum:0,timer:0,act:{},pose:{},add(i,t,e){this.sum+=t;let n=this.list.find(s=>s.n===i);n?n.k++:this.list.push({n:i,k:1}),this.mult=Math.min(12,this.mult+1),this.timer=2.6,this.draw()},run(i,t,e,n){let s=this.act[i];return t?(s?(s.d+=e,s.t+=n,s.off=0):this.act[i]={d:e,t:n},this.timer=2.6,null):s&&(s.off=(s.off||0)+n,s.off>.18)?(delete this.act[i],s):null},end(i,t){if(i==="w"&&t.d>5&&t.tricks)for(let n of t.tricks)this.add(...qc[n]);let e=Math.round(t.d);i==="w"&&Do(M0(t.d)),i==="k"&&Do(Math.round(t.d/3)),i==="w"&&t.d>5&&(this.add(`Wheelie ${e} m`,t.d*9+(t.d>100?t.d*6:0)),Eo("wheelie",t.d),e>=50&&Xe("w50"),e>=200&&Xe("w200")),i==="k"&&t.d>1&&(this.add(`Geschliffen ${e} m`,200+t.d*32),Eo("schliff",t.d),t.d>=10&&Xe("sch"),t.d>=50&&Xe("sch50")),i==="s"&&t.d>1.5&&(this.add(`Stoppie ${e} m`,t.d*55),Eo("stoppie",t.d),t.d>=8&&Xe("st")),i==="d"&&t.d>6&&(this.add(`Drift ${e} m`,t.d*14),Eo("drift",t.d),e>=40&&Xe("dr"))},step(i){if(P.crash)return;let t=P.speed,e=this.act;for(let[n,s]of[["w",vo(P)],["k",P.scr>0&&t>1.5],["s",!P.air&&P.stop>.13&&t>1],["d",!P.air&&Math.abs(P.beta)>.2&&t>6]]){let r=this.run(n,s,t*i,i);r&&this.end(n,r)}e.w&&P.stunt.key&&P.stunt.age>=.35&&(e.w.tricks??=new Set).add(P.stunt.key),this.timer>0&&!P.air&&!e.w&&!e.s&&!e.d&&(this.timer-=i,this.timer<=0&&this.bank()),this.draw()},land(i){if(i.t<.55)return;let t=[],e=i.t*i.t*130+i.dist*5;this.add(i.dist>14?`Sprung ${Math.round(i.dist)} m`:"Hupfer",e),Eo("sprung",i.dist),i.dist>=25&&Xe("j25"),i.dist>=50&&Xe("j50"),i.t>=2.2&&Xe("air"),i.flips>0&&(this.add((i.flips>1?{2:"Doppel-",3:"Dreifach-"}[i.flips]||"Mega-":"")+(i.back?"Backflip":"Frontflip"),1500*i.flips*i.flips),i.back&&Xe("flip")),i.spin>=360&&(this.add(i.spin+"",i.spin*4),Xe("spin"));for(let n in this.pose)this.pose[n]>.25&&(this.add(Kf[n][0],Kf[n][1]*Math.min(2.5,.6+this.pose[n])),n==="super"&&Xe("sup"));this.pose={},i.clean&&this.add("Saubere Landung",120)},total(){let i=this.sum,t=this.act;return t.w&&(i+=t.w.d*9),t.k&&(i+=200+t.k.d*32),t.s&&(i+=t.s.d*55),t.d&&(i+=t.d.d*14),i},bank(){let i=Math.round(this.sum*this.mult);i>0&&(Do(Math.floor(i/50)),ut.pts+=i,i>ut.best&&(ut.best=i,i>800&&rs("Neue beste Combo: "+Be(i))),i>=5e3&&Xe("c5"),i>=2e4&&Xe("c20"),On(),ge.bank(i),mt("combo").classList.add("ok"),mt("pts").textContent=Be(ut.pts),setTimeout(()=>mt("combo").classList.remove("ok","on"),700)),this.clear()},lose(){this.total()>40&&mt("combo").classList.add("lost"),setTimeout(()=>mt("combo").classList.remove("lost","on"),900),this.clear()},clear(){this.list=[],this.mult=0,this.sum=0,this.timer=0,this.act={},this.pose={},this.last=""},draw(){let i=this.act,t=i.k?`Schleift ${i.k.d|0} m`:i.w?`Wheelie ${i.w.d|0} m`:i.s?`Stoppie ${i.s.d.toFixed(1).replace(".",",")} m`:i.d?`Drift ${i.d.d|0} m`:P.air&&P.airT>.45?Math.abs(P.flip)>4.2?P.flip>0?"Backflip":"Frontflip":P.pose>.3?Kf[P.poseK][0]:`Luft ${P.airT.toFixed(1).replace(".",",")} s`:"",e=this.total(),n=mt("combo");if(!t&&!this.sum){!n.classList.contains("ok")&&!n.classList.contains("lost")&&n.classList.remove("on");return}if(i.w&&i.w.d<4&&!this.sum&&!P.stunt.key)return;n.classList.add("on"),n.classList.remove("ok","lost");let s=i.w&&P.stunt.key?qc[P.stunt.key][0]:"";mt("cl").textContent=[...this.list.slice(-3).map(r=>r.n+(r.k>1?` \xD7${r.k}`:"")),t,s].filter(Boolean).join("  +  "),mt("cp").textContent=Be(e),mt("cm").textContent="\xD7"+Math.max(1,this.mult+(t?1:0)),mt("ct").style.width=gt(this.timer/2.6,0,1)*100+"%"}},ga=i=>i.toFixed(1).replace(".",",")+" s",db={r:null,last:-1,acc:0,t:0,on:!1,out:0,msg:0};function pb(i){let t=db,e=1e9,n=-1,s=null;for(let o of Ue.roads)if(o.id==="kart"||o.id==="cross")for(let l=0;l<o.s.length;l++){let c=o.s[l],h=(c.x-P.x)**2+(c.z-P.z)**2;h<e&&(e=h,n=l,s=o)}let r=Math.sqrt(e)>s.w/2+3.5;if(t.r!==s||r?(t.out+=i,(t.r!==s&&!r||t.out>4)&&Object.assign(t,{r:r?null:s,last:n,acc:0,on:!1,out:0})):t.out=0,t.r===s&&!r&&t.last>=0){let o=s.s.length,l=n-t.last;if(l>o/2&&(l-=o),l<-o/2&&(l+=o),Math.abs(l)>o*.07&&(t.on=!1),t.acc+=l,t.last>o*.8&&n<o*.2&&l>0){if(t.on&&t.acc>o*.9){let c=ut.rec[s.id];ut.pts+=1500,mt("pts").textContent=Be(ut.pts),!c||t.t<c?(ut.rec[s.id]=t.t,rs(`${s.name}: neue Bestzeit ${ga(t.t)}`)):rs(`${s.name}: ${ga(t.t)}`),On(),ge.bank(3e3),s.id==="kart"&&t.t<38&&Xe("kart"),s.id==="cross"&&t.t<150&&Xe("cross")}t.on=!0,t.t=0,t.acc=0}t.last=n}t.on&&(t.t+=i);let a=mt("lap");a.classList.toggle("on",!!t.r),t.r&&(a.textContent=`${t.r.name}  ${t.on?ga(t.t):"\xDCber den Start fahren"}${ut.rec[t.r.id]?"  Best "+ga(ut.rec[t.r.id]):""}`)}var tn={on:0,t:0,msg:0};function mb(i){let t=Math.abs(P.z-Cn.z)<13&&P.x>-235&&P.x<200,e=mt("lap");if(!t||P.crash){tn.on=0;return}if(P.x<-212&&P.speed<.6&&(tn.on=1),tn.on===1&&P.x>=-212&&(tn.on=2,tn.t=0),tn.on===2&&(tn.t+=i,P.x<-216&&(tn.on=0),P.x>=188)){tn.on=3;let s=ut.rec.drag,r=Math.round(P.speed*3.6);ut.pts+=1e3,mt("pts").textContent=Be(ut.pts),(!s||tn.t<s)&&(ut.rec.drag=tn.t),On(),ge.bank(3e3),tn.txt=`400 m: ${tn.t.toFixed(2).replace(".",",")} s mit ${r} km/h`,rs((!s||tn.t<s?"Neue Bestzeit! ":"")+tn.txt),tn.t<13&&Xe("drag")}e.classList.add("on"),e.textContent=tn.on===1?"Bereit. Vollgas!":tn.on===2?`400 m  ${tn.t.toFixed(1).replace(".",",")} s`:tn.on===3?tn.txt:"Vor der Startlinie stehen bleiben"+(ut.rec.drag?`  Best ${ut.rec.drag.toFixed(2).replace(".",",")} s`:"")}var q0=new Vt,gb=new He,xb=new fn,_b=new O(1,1,1),yb=new O;function vb(i){let t=!1;if(Ue.cones.forEach((e,n)=>{if(!e.v)if(!P.crash&&Math.hypot(e.x-P.x-P.fwd().x*.7,e.z-P.z-P.fwd().z*.7)<.75&&P.y<e.y+.5&&P.speed>1.5)e.v=[P.vx*1.1+(Math.random()-.5)*3,1.5+P.speed*.18,P.vz*1.1+(Math.random()-.5)*3],e.r=[0,0,0],e.w=[(Math.random()-.5)*12,3,(Math.random()-.5)*12],e.t=0,ge.thump(.25);else return;if(e.t>4)return;t=!0,e.t+=i,e.v[1]-=9.8*i,e.x+=e.v[0]*i,e.z+=e.v[2]*i,e.y+=e.v[1]*i;let s=Ue.ground(e.x,e.z,!0).h+.06;if(e.y<s){e.y=s,e.v[1]=Math.abs(e.v[1])*.35;for(let r of[0,2])e.v[r]*=1-4*i;for(let r=0;r<3;r++)e.w[r]*=1-5*i}for(let r=0;r<3;r++)e.r[r]+=e.w[r]*i;q0.compose(yb.set(e.x,e.y,e.z),gb.setFromEuler(xb.set(...e.r)),_b);for(let r of xa.cones)r.setMatrixAt(n,q0)}),t)for(let e of xa.cones)e.instanceMatrix.needsUpdate=!0}function Eo(i,t){t>(ut.rec[i]||0)&&(ut.rec[i]=t,On())}function Xe(i){ut.done.includes(i)||(ut.done.push(i),Do(100),ut.pts+=2500,On(),rs("Geschafft: "+nd.find(t=>t[0]===i)[1]),mt("pts").textContent=Be(ut.pts))}var Po=[];function rs(i){Po.push(i),Po.length===1&&Q0()}function Q0(){let i=mt("toast");Po.length&&(i.textContent=Po[0],i.classList.add("on"),setTimeout(()=>{i.classList.remove("on"),setTimeout(()=>{Po.shift(),Q0()},250)},2300))}var Uo={},_i={},vi=null,va=0,zo=p0({riding:()=>Le==="ride",garage:wa,sound:ge,toast:rs,clearInput(){for(let i in Uo)Uo[i]=0;for(let i in _i)_i[i]=0;document.querySelectorAll("[data-t].dn").forEach(i=>i.classList.remove("dn")),Object.assign(Ke,{steer:0,gas:0,brake:0,rear:0,body:0,scrape:!1,pose:""}),vi=null},drawOverview(){d0(mt("overview"),ud,P,Fo)}});addEventListener("keydown",i=>{if(Le==="load"||zo.handleKey(i)||i.altKey||i.ctrlKey||i.metaKey||["INPUT","SELECT"].includes(i.target.tagName))return;let t=i.code,e=/^(Digit|Numpad)[1-4]$/.test(t);if((Le==="ride"&&e||["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","Enter","NumpadEnter"].includes(t)&&!(i.target.tagName==="BUTTON"&&Le!=="ride"))&&i.preventDefault(),!i.repeat){if(Uo[t]=1,Le==="garage"){if(kt.on){t==="Escape"&&mt("back").click();return}t==="ArrowLeft"&&ba(-1),t==="ArrowRight"&&ba(1),t==="Enter"&&i.target.tagName!=="BUTTON"&&Si();return}Le==="ride"&&(e&&P.stunt.toggle(Number(t.at(-1)),P),t==="KeyR"&&ph(),(t==="Enter"||t==="NumpadEnter")&&Y0(1),t==="ShiftRight"&&Y0(-1),t==="KeyG"&&tg(!P.man),t==="KeyT"&&ag(),(t==="Escape"||t==="KeyP")&&wa(),t==="KeyH"&&mt("help").classList.toggle("on"))}});addEventListener("keyup",i=>{Uo[i.code]=0});mt("c").addEventListener("pointerdown",i=>{Le!=="garage"||i.button!==0||(vi={x:i.clientX,y:i.clientY,l:va})});addEventListener("pointermove",i=>{vi&&Le==="garage"&&(va=vi.l-(i.clientX-vi.x)*.006)});addEventListener("pointerup",i=>{i.button===0&&(vi&&Math.hypot(i.clientX-vi.x,i.clientY-vi.y)<6&&Rb(i),vi=null)});addEventListener("pointercancel",()=>vi=null);document.querySelectorAll("[data-t]").forEach(i=>{let t=i.dataset.t,e=n=>s=>{if(s.preventDefault(),s.stopPropagation(),_i[t]=n,i.classList.toggle("dn",!!n),n)try{i.setPointerCapture(s.pointerId)}catch{}};i.addEventListener("pointerdown",e(1));for(let n of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(n,e(0));i.addEventListener("contextmenu",n=>n.preventDefault())});document.querySelector('[data-t="trick"]')?.addEventListener("pointerdown",()=>{Le==="ride"&&vo(P)&&P.stunt.toggle(1,P)});function tg(i){P.man=ut.man=i,P.want=0,On(),document.body.classList.toggle("man",i),rs(i?"Selber schalten: Enter rauf, Shift rechts runter":"Automatik")}function Y0(i){if(P.spec.auto)return rs(P.spec.name+" schaltet von selber");P.man||tg(!0),!P.crash&&(P.want=gt((P.want||0)+i,-5,5))}var K0={};function Mb(){let i=l=>Uo[l]?1:0,t=Math.max(i("KeyD"),i("ArrowRight"),_i.r||0)-Math.max(i("KeyA"),i("ArrowLeft"),_i.l||0),e=Math.max(i("KeyW"),_i.gas||0),n=Math.max(i("KeyS"),_i.br||0),s=Math.max(i("Space"),_i.rear||0),r=Math.max(i("ArrowDown"),i("ShiftLeft"),_i.back||0)-Math.max(i("ArrowUp"),_i.fw||0),a=i("KeyE")?"super":i("KeyQ")?"nohand":i("KeyF")?"heel":i("KeyX")?"nacnac":_i.trick?"super":"",o=navigator.getGamepads?.()?.[0]||null;if(o){let l=u=>Math.abs(u)<.14?0:u,c=u=>o.buttons[u]?.value||0,h=u=>{let f=c(u)>.5,d=f&&!K0[u];return K0[u]=f,d};t=t||l(o.axes[0]),r=r||l(o.axes[3]||0)||l(o.axes[1]||0)*(P.air?1:0),e=Math.max(e,c(7)),n=Math.max(n,c(6)),s=Math.max(s,c(0)),a||(a=c(2)>.5?"super":c(1)>.5?"nohand":c(3)>.5?"heel":c(5)>.5?"nacnac":""),Le==="ride"?(h(8)&&ph(),h(9)&&wa()):Le==="garage"&&(h(14)&&ba(-1),h(15)&&ba(1),h(0)&&Si())}Ke.scrape=!!i("KeyV"),id?Object.assign(Ke,id):(Ke.steer=t,Ke.gas=e,Ke.brake=n,Ke.rear=s,Ke.body=gt(r,-1,1),Ke.pose=a)}var id=null,Sa=520,Bo=new ue,Io=new Float32Array(Sa*3),ld=new Float32Array(Sa*4),sd=new Float32Array(Sa),eg=Array.from({length:Sa},()=>({t:0,v:new O})),oh=0;Bo.setAttribute("position",new ee(Io,3));Bo.setAttribute("col",new ee(ld,4));Bo.setAttribute("sz",new ee(sd,1));var cd=new Ks(Bo,new Sn({transparent:!0,depthWrite:!1,uniforms:{h:{value:800}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}",fragmentShader:`varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);
#include <colorspace_fragment>
}`}));cd.frustumCulled=!1;si.add(cd);function ss(i,t,e,n,s,r,a,o,l,c,h=0){let u=eg[oh],f=oh;u.g=h,oh=(oh+1)%Sa,u.t=u.l=c,u.a=o,u.s=l,u.v.set(n,s,r),Io.set([i,t,e],f*3),ld.set([...a,o],f*4)}function bb(i){for(let t=0;t<Sa;t++){let e=eg[t];if(e.t<=0){sd[t]=0;continue}e.t-=i;let n=Math.max(0,e.t/e.l);e.v.multiplyScalar(1-(e.g?.4:1.6)*i),e.v.y-=e.g*i,Io[t*3]+=e.v.x*i,Io[t*3+1]+=e.v.y*i,Io[t*3+2]+=e.v.z*i,ld[t*4+3]=e.a*n,sd[t]=e.g?e.s*(.4+.6*n):e.s*(1+(1-n)*2.6)}for(let t of["position","col","sz"])Bo.attributes[t].needsUpdate=!0;cd.material.uniforms.h.value=ri.domElement.height*.9}var hd=700,dh=new ue,ng=new Float32Array(hd*12),ig=[];for(let i=0;i<hd;i++){let t=i*4;ig.push(t,t+1,t+2,t+1,t+3,t+2)}dh.setAttribute("position",new ee(ng,3));dh.setIndex(ig);var sg=new jt(dh,new dn({color:"#111214",transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Ne}));sg.frustumCulled=!1;si.add(sg);var Zf=0,As=null;function Sb(i){if(!i){As=null;return}let t=Math.cos(P.yaw)*.055,e=-Math.sin(P.yaw)*.055,n=P.y+.022,s=[P.x-t,n,P.z-e,P.x+t,n,P.z+e];if(As){if(Math.hypot(As[0]-s[0],As[2]-s[2])<.22)return;Math.hypot(As[0]-s[0],As[2]-s[2])<4&&(ng.set([...As,...s],Zf*12),Zf=(Zf+1)%hd,dh.attributes.position.needsUpdate=!0)}As=s}var ud;function wb(){let i=ud=document.createElement("canvas"),t=i.width=i.height=1225,e=i.getContext("2d"),n=e.createImageData(t,t),s=ti/t;for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=o*s-Ot,c=a*s-Ot,h=Ue.terrain(l,c),u=h-Ue.terrain(l-4,c-4),f=Ue.forest(l,c)>.55&&h<150,d=h<Wn||Math.hypot(l-ze.x,c-ze.z)<ze.r*1.5&&h<ze.y,g=(a*t+o)*4,x=gt(1+u*.1,.6,1.35),p=d?[92,158,188]:h>165?[240,243,246]:h>130?[176,174,168]:f?[126,160,104]:[190,208,146];for(let m=0;m<3;m++)n.data[g+m]=p[m]*(d?1:x);n.data[g+3]=255}e.putImageData(n,0,0);let r=a=>[(a.x+Ot)/s,(a.z+Ot)/s];for(let[a,o]of[[2.2,"#3b3f45"],[0,"#fff"]])for(let l of Ue.roads)e.beginPath(),l.s.forEach((c,h)=>e[h?"lineTo":"moveTo"](...r(c))),l.closed&&e.closePath(),e.lineWidth=l.w/s+1+a,e.strokeStyle=a?o:l.type==="gravel"?"#e6cf9f":l.type==="dirt"?"#b98450":o,e.lineJoin="round",e.stroke();e.fillStyle="#6a6e74",e.fillRect((Zt.x-Zt.w/2+Ot)/s,(Zt.z-Zt.d/2+Ot)/s,Zt.w/s,Zt.d/s),e.fillStyle="#c4161d";for(let a of Ue.ramps)e.save(),e.translate(...r(a)),e.rotate(-a.yaw),e.beginPath(),e.moveTo(0,-5),e.lineTo(4,4),e.lineTo(-4,4),e.fill(),e.restore();e.fillStyle="#7d3b2b";for(let a of Ue.boxes)e.fillRect((a.x+Ot)/s-2.5,(a.z+Ot)/s-2.5,5,5)}function Eb(){let i=mt("map"),t=i.getContext("2d"),e=i.width,n=e/360,s=ti/700;t.save(),t.clearRect(0,0,e,e),t.beginPath(),t.arc(e/2,e/2,e/2-2,0,7),t.clip(),t.fillStyle="#b0aea8",t.fillRect(0,0,e,e),t.translate(e/2,e/2),t.rotate(P.yaw),t.scale(n,n),t.translate(-P.x,-P.z),t.drawImage(ud,-Ot,-Ot,ti,ti);for(let r of Fo)r.o.visible&&(t.fillStyle="#f0b428",t.strokeStyle="#3a2a00",t.lineWidth=1.5,t.beginPath(),t.arc(r.o.position.x,r.o.position.z,5.5,0,7),t.fill(),t.stroke());t.fillStyle="#1742c8";for(let r of yr)t.fillRect(r.box.x-3,r.box.z-3,6,6);t.restore(),t.fillStyle="#e0141c",t.strokeStyle="#fff",t.lineWidth=e/70,t.beginPath(),t.moveTo(e/2,e/2-e*.055),t.lineTo(e/2+e*.04,e/2+e*.045),t.lineTo(e/2,e/2+e*.02),t.lineTo(e/2-e*.04,e/2+e*.045),t.closePath(),t.stroke(),t.fill()}function Lo(i,t,e=1){let n=1e9,s;for(let r of Ue.roads)for(let a of r.s){let o=Math.hypot(a.x-i,a.z-t);o<n&&(n=o,s=a)}return{x:s.x-s.dz*1.8*e,z:s.z+s.dx*1.8*e,yaw:Math.atan2(-s.dx,-s.dz)}}var Ma=!1;function rg(){mt("riderSwitch").textContent=Ma?"Fahrer ausblenden":"Fahrer anzeigen",Ze&&Le==="garage"&&!kt.on&&(Ze.r.visible=Ma)}mt("riderSwitch").onclick=()=>{Ma=!Ma,rg()};var _a=mt("family"),Rs=mt("variant"),br=new Map;for(let[i,[t]]of Object.entries(li))br.has(t)||br.set(t,[]),br.get(t).push(i);br.set("Originale",ad);for(let[i]of br)_a.add(new Option(i,i));function hh(i){_a.value=li[i]?.[0]||"Originale",Rs.replaceChildren();for(let t of br.get(_a.value)){let e=Us(ut,t);Rs.add(new Option((li[t]?.[1]||Ts[t].name)+(e?" \xB7 "+Be(e.price)+" Cr":""),t))}Rs.value=i,Rs.disabled=Rs.length<2,mt("bikeIndex").textContent=String(Cs.indexOf(i)+1).padStart(2,"0")+" / "+Cs.length}_a.onchange=()=>{fd(br.get(_a.value)[0]),_a.blur()};Rs.onchange=()=>{fd(Rs.value),Rs.blur()};function No(i){let t=Us(ut,i),e=Mi!==ut.bike||!ya[i];if(mt("shopB").disabled=e||!!t,mt("garage").classList.toggle("locked",!!t),mt("exhaust").hidden=!t,mt("c2").textContent=Be(ut.coins),!t)return;let n=t.price-ut.coins;mt("exName").textContent=t.name,mt("exCost").textContent=Be(t.price)+" Credits",mt("exBuy").disabled=e||n>0,mt("exBuy").textContent=n>0?"Noch "+Be(n)+" Credits n\xF6tig":"Auspuff kaufen",mt("exNote").textContent=n>0?"10 Credits pro 250 m. Tricks und Ziele bringen extra Credits.":t.key==="dbr"?"Ein Kauf f\xFCr alle vier KTM-Dekore.":"Einmal kaufen und dauerhaft freischalten."}mt("exBuy").onclick=()=>{Le!=="garage"||Mi!==ut.bike||!Pd(ut,ut.bike)||(On(),hh(ut.bike),No(ut.bike),ge.bank(1800))};function fd(i){hh(i),ko(i),P.reset(yi.x,yi.z,yi.yaw)}var uh=i=>i.cc?"gelse"+Math.min(i.cc,100):oi(i.id),Mi=null;function ko(i,t){if(Mi=i,hh(i),No(i),!ya[i]){mt("shopB").disabled=!0,mt("bt").textContent="Bike wird geladen",fh(i).then(()=>{Mi===i&&Le==="garage"&&ko(i)}).catch(()=>{Mi===i&&(mt("shopB").disabled=!1,Mi=ut.bike,hh(ut.bike),No(ut.bike),mt("bt").textContent="Laden hat nicht geklappt")});return}mt("shopB").disabled=!1,ut.bike=i,No(i),On(),Ze&&si.remove(Ze.root),Ze=ya[i],Ze.b.userData.exhaustTip=H0(i),Ze.r.visible=Ma&&!kt.on,si.add(Ze.root),kt.try={},kt.draft={},ii=0,P.spec=Gf(i,gr(ut,i)),P.L=1.485*P.spec.s,P.XF=P.L-.7,ge.setBike(P.spec,uh(P.spec)),Ls(i),mt("bn").textContent=P.spec.name,mt("bx").textContent=P.spec.txt,dd(),kt.on&&bi(),document.querySelectorAll("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===i))}function dd(){let i=P.spec,t=n=>n.toLocaleString("de-AT",{maximumFractionDigits:1});mt("bt").textContent=i.typ;let e=[["Leistung",t(i.ps),"PS"],["Drehmoment",t(i.torque),"Nm"],["Vmax",i.vmax,"km/h"]];mt("bars").innerHTML=e.map(([n,s,r])=>"<li><span>"+n+"</span><strong>"+s+" <small>"+r+"</small></strong></li>").join(""),mt("bars").title="Maximales Drehmoment bei "+Be(i.rpmPeak)+" U/min \xB7 Vmax auf ebener Strecke"}function ba(i){kt.on||fd(Cs[(Cs.indexOf(Mi||ut.bike)+i+Cs.length)%Cs.length])}var yi={},$f=0;function wa(){zo.stop(),P.man=!!ut.man,Le==="ride"&&(Tb={x:P.x,z:P.z},Kn.act.w&&Kn.end("w",Kn.act.w),Kn.bank()),mh(!1),mt("c2").textContent=Be(ut.coins),Le="garage",rg(),document.body.className="garage",yi.x===void 0&&Object.assign(yi,Lo(34,160)),P.reset(yi.x,yi.z,yi.yaw),Ke.gas=Ke.steer=Ke.brake=Ke.rear=Ke.body=0,mt("goals").innerHTML=nd.map(([t,e])=>`<li class="${ut.done.includes(t)?"d":""}">${e}</li>`).join(""),mt("gs").textContent=`${ut.done.length} von ${nd.length}`;let i=ut.rec;mt("rec").innerHTML=[["Punkte",Be(ut.pts)],["Beste Combo",Be(ut.best)],["Wheelie",Be(i.wheelie||0)+" m"],["Geschliffen",Be(i.schliff||0)+" m"],["Sprung",Be(i.sprung||0)+" m"],["Drift",Be(i.drift||0)+" m"],["Glocken",`${ut.bells.length} von 15`],["Kartbahn",i.kart?ga(i.kart):"offen"],["Cross",i.cross?ga(i.cross):"offen"],["400 Meter",i.drag?i.drag.toFixed(2).replace(".",",")+" s":"offen"]].map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}var Tb=null;function Si(i){if(kt.on)return;if(Mi!==ut.bike){let e=Mi;fh(e).then(()=>{Le==="garage"&&Mi===e&&ut.bike===e&&Si(i)}).catch(()=>{});return}if(Us(ut,ut.bike)){No(ut.bike);return}mh(!1),Ze.r.visible=!0,mt("coins").textContent=Be(ut.coins),ge.start(),ge.ready&&ge.ready.then(()=>ge.ignite());let t=i==="park"?{x:Zt.x-52,z:Zt.z-26.5,yaw:-Math.PI/2}:i==="kart"||i==="cross"?(()=>{let e=Ue.roads.find(n=>n.id===i).s.at(i==="kart"?-6:-11);return{x:e.x,z:e.z,yaw:Math.atan2(-e.dx,-e.dz)}})():i==="feld"?{x:-218,z:Cn.z+3,yaw:-Math.PI/2}:i==="ost"?Lo(960,-122):i==="alm"?Lo(15,-350):Lo(-14,154);P.reset(t.x,t.z,t.yaw),Le="ride",document.body.className="ride",vi=null,zo.start(),va=0,Kn.clear(),mt("combo").classList.remove("on","ok","lost"),mt("why").classList.remove("on"),mt("pts").textContent=Be(ut.pts),mt("bells").textContent=ut.bells.length,ut.seen||(ut.seen=1,On(),mt("help").classList.add("on"),setTimeout(()=>mt("help").classList.remove("on"),9e3))}function ph(){let i=Math.abs(P.x-Zt.x)<Zt.w/2&&Math.abs(P.z-Zt.z)<Zt.d/2?{x:Zt.x-52,z:Zt.z-26.5,yaw:-Math.PI/2}:Lo(P.x,P.z);Kn.lose(),P.reset(i.x,i.z,i.yaw),mt("why").classList.remove("on")}function ag(){mt("snd").textContent=ge.toggle()?"Ton aus":"Ton an"}mt("go").onclick=()=>Si();mt("go2").onclick=()=>Si("park");mt("go3").onclick=()=>Si("alm");mt("go4").onclick=()=>Si("kart");mt("go5").onclick=()=>Si("cross");mt("go6").onclick=()=>Si("feld");mt("go7").onclick=()=>Si("ost");mt("ql").textContent="Grafik: "+cb[Is];mt("ql").onclick=()=>{try{localStorage.setItem("gatsch-q",(Is+1)%3)}catch{}mt("ql").textContent="Wird neu geladen",location.reload()};mt("prev").onclick=()=>ba(-1);mt("next").onclick=()=>ba(1);mt("menu").onclick=wa;mt("snd").onclick=ag;mt("rst").onclick=ph;mt("hb").onclick=()=>mt("help").classList.toggle("on");document.querySelectorAll("[data-b]").forEach(i=>i.onclick=()=>{ko(i.dataset.b),P.reset(yi.x,yi.z,yi.yaw)});var ii=0,kt={on:!1,tab:"teile",try:{},draft:{},area:"main"};function Do(i){if(i<=0)return;ut.coins+=i,On(),mt("coins").textContent=Be(ut.coins);let t=mt("cplus");t.textContent="+"+i,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}function Ls(i){let t=ya[i];if(!t)return;let e=gr(ut,i,i===ut.bike?kt.try:null);T0(t,e),E0(t,i,So(ut,i,i===ut.bike?kt.draft:null),Is>1),i===ut.bike&&P&&(P.spec=Gf(i,e),ge.setTone(v0(i,e)),ge.spec=P.spec,ge.id!==uh(P.spec)&&ge.setBike(P.spec,uh(P.spec)),mt("bn").textContent=P.spec.name)}function mh(i){i&&(Mi!==ut.bike||Us(ut,ut.bike))||(kt.on=i,kt.try={},kt.draft={},ii=0,va=0,P&&(P.thr=0),document.body.classList.toggle("shop",i),Ze&&(Ze.r.visible=Ma&&!i,Ls(ut.bike),dd(),i&&(bi(),mt("garage").scrollTop=0)))}function pd(i){let t=ya[i];for(let e in vr)if(e.startsWith(i)&&vr[e].userData.src){let n=vr[e];delete vr[e];let s=j0(i)(n.userData.src);t.root.traverse(r=>{r.material===n&&(r.material=s)})}}function bi(){let i=ut.bike,t=gr(ut,i),e=gr(ut,i,kt.try),n=(r,a)=>r?`${r>0?"+":""}${String(Math.round(r*10)/10).replace(".",",")} ${a}`:"";document.body.classList.toggle("farben",kt.tab==="farben"),mt("c2").textContent=Be(ut.coins),mt("tabT").setAttribute("aria-pressed",kt.tab==="teile"),mt("tabF").setAttribute("aria-pressed",kt.tab==="farben"),Ze.r.visible=kt.tab==="farben"&&kt.area==="suit";let s="";if(kt.tab==="teile")for(let[r,a,o]of Bf(i)){s+=`<h3>${a}</h3><div class="opts">`;for(let l in o){let[c,,h]=o[l],u=Jc(ut,i,r,l),f=kf(i,r,l),d=Hf(i,{...e,[r]:l})-Hf(i,{...e,[r]:"S"});s+=`<button data-s="${r}" data-o="${l}" aria-pressed="${e[r]===l}"><b>${c}</b><span>${[h,n(d,"PS")].filter(Boolean).join(". ")||"Wie ab Werk"}</span><em>${t[r]===l?"Montiert":u?"Geh\xF6rt dir":Be(f)+" Credits"}</em></button>`}s+="</div>"}else{let r=So(ut,i,kt.draft),a=Vf.filter(c=>ei[i][c[0]]);ei[i][kt.area]||(kt.area="main");let o=r[kt.area],l=(c,h)=>c.toLowerCase()===h.toLowerCase();s+=`<div class="sw">${a.map(([c,h])=>`<button data-a="${c}" aria-pressed="${c===kt.area}"><i style="background:${r[c]}"></i>${h}</button>`).join("")}</div><h3>Farbe f\xFCr: ${Vf.find(c=>c[0]===kt.area)[1]}</h3><div class="cols">${[["Original",ei[i][kt.area]],...b0].map(([c,h],u)=>`<button data-h="${h}" data-i="${u}" aria-label="${c}" title="${c}" style="background:${h};color:${parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5),16)*.11>140?"#14161b":"#fff"}" aria-pressed="${l(h,o)&&(!u||!l(h,ei[i][kt.area]))}">${u?"":c}</button>`).join("")}</div><h3>Lack</h3><div class="sw fin">${Object.entries(w0).map(([c,h])=>`<button data-f="${c}" aria-pressed="${r.fin===c}">${h}</button>`).join("")}</div><button id="orig">Alles wieder original</button>`}mt("shopIn").innerHTML=s,Ab()}function og(){let i=ut.bike;return kt.tab==="farben"?lg().length*S0:Object.entries(kt.try).reduce((t,[e,n])=>t+(Jc(ut,i,e,n)?0:kf(i,e,n)),0)}var lg=()=>{let i=So(ut,ut.bike);return Object.keys(kt.draft).filter(t=>kt.draft[t].toLowerCase()!==i[t].toLowerCase())};function Ab(){let i=og(),t=mt("buy"),e=kt.tab==="farben"?lg().length:Object.entries(kt.try).some(([s,r])=>gr(ut,ut.bike)[s]!==r),n=i-ut.coins;t.disabled=!e||n>0,t.textContent=e?n>0?`Dir fehlen ${Be(n)} Credits`:i?`Kaufen um ${Be(i)} Credits`:kt.tab==="farben"?"Lackieren":"Montieren":kt.tab==="farben"?"Such dir eine Farbe aus":"Such dir ein Teil aus",dd()}function rd(i){kt.draft[kt.area]=i.toLowerCase(),Ls(ut.bike),kt.area==="suit"&&(clearTimeout(rd.t),rd.t=setTimeout(()=>{let t=ut.paint[ut.bike];ut.paint[ut.bike]={...t,suit:i},pd(ut.bike),t?ut.paint[ut.bike]=t:delete ut.paint[ut.bike]},60)),bi()}mt("shopIn").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.s){gr(ut,ut.bike)[e.s]===e.o?delete kt.try[e.s]:kt.try[e.s]=e.o;let n=mt("garage").scrollTop;Ls(ut.bike),bi(),mt("garage").scrollTop=n,(e.s==="pops"||e.s==="hard"||e.s==="esd"||e.s==="hdr"||e.s==="map"||e.s==="luft")&&md(),document.querySelector(`[data-s="${e.s}"][data-o="${e.o}"]`)?.focus({preventScroll:!0})}if(e.a){kt.area=e.a;let n=mt("garage").scrollTop;bi(),mt("garage").scrollTop=n}if(e.h){let n=mt("garage").scrollTop;rd(e.h),mt("garage").scrollTop=n,document.querySelector(`[data-i="${e.i}"]`)?.focus({preventScroll:!0})}if(e.f&&(kt.draft.fin=e.f,Ls(ut.bike),bi()),t.id==="orig"){let n=ei[ut.bike];kt.draft={},delete ut.paint[ut.bike],On(),pd(ut.bike),Ls(ut.bike),bi(),Oo("Originalfarben, kostet nix")}});function Rb(i){if(!kt.on||kt.tab!=="farben"||!Ze)return;let t=new io;Ee.updateMatrixWorld(),t.setFromCamera(new Jt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Ee);for(let e of t.intersectObject(Ze.m,!0)){let n=e.object,s=!0;for(;n;n=n.parent)n.visible||(s=!1);if(!s)continue;let r=Ze.trim?.find(a=>a.m===e.object.material)?.area||A0(e.object.material.name);r&&ei[ut.bike][r]&&(kt.area=r,bi());return}}function md(){ge.start();let i=()=>{ge.alive||(ge.alive=1),P.thr=0,ii=3.4};(ge.ready||Promise.resolve()).then(()=>ge.bikeReady).then(i)}function Oo(i){mt("note").textContent=i,clearTimeout(Oo.t),Oo.t=setTimeout(()=>mt("note").textContent="",2600)}mt("buy").onclick=()=>{let i=ut.bike,t=og();if(t>ut.coins||!kt.on||Us(ut,i))return;if(ut.coins-=t,kt.tab==="farben")ut.paint[i]={...ut.paint[i],...kt.draft},kt.draft={},Oo("Frisch lackiert");else{ut.own[i]||=[];for(let[n,s]of Object.entries(kt.try))Jc(ut,i,n,s)||ut.own[i].push(n+s);ut.fit[i]={...ut.fit[i],...kt.try},kt.try={},Oo(t?"Gekauft und montiert":"Montiert"),md()}On(),t&&ge.bank(3e3),Ls(i);let e=mt("garage").scrollTop;bi(),mt("garage").scrollTop=e};mt("shopB").onclick=()=>mh(!0);mt("back").onclick=()=>{kt.draft.suit&&(kt.draft={},pd(ut.bike)),mh(!1)};mt("tabT").onclick=()=>{kt.tab="teile",bi()};mt("tabF").onclick=()=>{kt.tab="farben",bi()};mt("hear").onclick=md;function Cb(i){let t=P.spec.hard||P.spec.pops,e=Le==="ride"&&!P.crash||ii>0,n=hb.step(i,P,e&&t);if(t){Co.reset();for(let{k:o,v:l}of n)P.spec.two?ge.crack(l):ge.bang(o,l),_r.fire(P.spec.two?Math.min(o,1):o,l),Yn&&(Yn.bang=Math.min(1,Yn.bang+.13));if(e)for(let o of Ps.step(i,1,P.rpm,!1))Z0(o,1,!1);else Ps.reset();_r.step(i,Ze.b,Ee);return}let s=Le==="ride"&&!P.crash||ii>0,r=ge.tn?.pop??1,a=(P.spec.pb||P.spec.cc>50)&&s;if(a){for(let o of Co.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))if(!(Math.random()>r*1.1)){if(o.v*=.45+.55*Math.min(1.15,r),o.cut){ge.miss=o.cut;continue}ge.crack(o.v*(P.spec.cc?.55:1),o.when),Yn&&(Yn.bang=Math.min(1,Yn.bang+o.v*.2))}}else Co.reset();if(!s){Ps.reset(),_r.step(i,Ze.b,Ee);return}for(let o of Ps.step(i,P.thr,P.rpm,P.rpm>.985&&P.thr>.5))Z0(o,r,a);_r.step(i,Ze.b,Ee)}function Z0(i,t,e){t=Math.max(t,.85);{if(Math.random()>t*1.1)return;i.v*=.45+.55*Math.min(1.15,t),e||(P.spec.two?ge.crack(i.v*(P.spec.cc?.55:1)):ge.bang(i.k,i.v)),_r.fire(P.spec.two?Math.min(i.k,1):i.k,i.v),Yn&&(Yn.bang=Math.min(1,Yn.bang+i.k*.16));let{P:n,D:s}=_r.tip(Ze.b);for(let r=0;r<i.k*4;r++){let a=3+Math.random()*6;ss(n.x,n.y,n.z,P.vx+s.x*a+(Math.random()-.5)*2.4,s.y*a+(Math.random()-.5)*2,P.vz+s.z*a+(Math.random()-.5)*2.4,[1,.5+Math.random()*.4,.12],1,.018+Math.random()*.02,.12+Math.random()*.22,6)}i.k===2&&ss(n.x+s.x*.4,n.y+.1,n.z+s.z*.4,P.vx*.6+s.x*2,.5,P.vz*.6+s.z*2,[.16,.15,.15],.22,.16,.55)}}function Pb(){for(let[i,t]of P.ev){if(i==="thump"&&ge.thump(t),(i==="shift"||i==="down"&&P.man)&&ge.shift(),i==="ueberdreht"&&(Co.was=Ps.was=1,Co.over=0,Ps.over=Ps.cool=0),(i==="shift"||i==="down")&&Ps.shift(i==="shift",P.thr,P.rpm),i==="land"){if(t.vn>2.5){ge.thump(t.vn/10);for(let e=0;e<12;e++)ss(P.x,P.y+.1,P.z,(Math.random()-.5)*6+P.vx*.3,Math.random()*1.6,(Math.random()-.5)*6+P.vz*.3,P.surf==="asphalt"?[.5,.5,.5]:[.45,.36,.22],.35,.3,.7)}Kn.land(t)}if(i==="band"){Ze.b.updateWorldMatrix(!0,!1);let e=_r.tip(Ze.b).P;for(let n=0;n<9*t;n++)ss(e.x,e.y,e.z,P.vx*.7+(Math.random()-.5)*1.6,.4+Math.random()*.8,P.vz*.7+(Math.random()-.5)*1.6,[.74,.77,.82],.16,.16,.8)}if(i==="scrape"&&ge.thump(.35),i==="crash"){ge.crash(),Kn.lose(),mt("why").textContent=t,mt("why").classList.add("on");for(let e=0;e<22;e++)ss(P.x,P.y+.4,P.z,(Math.random()-.5)*8+P.vx*.4,Math.random()*4,(Math.random()-.5)*8+P.vz*.4,[.42,.38,.3],.5,.4,1.1)}}P.ev.length=0}var Jf=0;function Ib(i){let t=P.fwd();if(Le==="garage"){$f+=i;let c=innerWidth<820,h=kt.on?P.yaw+(kt.tab==="teile"?1.18:1.5)+va+Math.sin($f*.25)*(kt.tab==="teile"?.16:.5):P.yaw+(P.spec.angelEye?2.26:1.98)+va+Math.sin($f*.22)*.4,u=(c?innerWidth<innerHeight*.7?6.6:4.6:3.7)*(kt.on&&kt.tab==="teile"?.82:1),f=P.x+t.x*.75,d=P.z+t.z*.75,g=P.y+(c?innerWidth<innerHeight*.7?-.15:.25:.72);Ee.position.set(f+Math.sin(h)*u,P.y+1,d+Math.cos(h)*u),Ee.position.y=Math.max(Ee.position.y,Ue.ground(Ee.position.x,Ee.position.z).h+.5),Ee.fov=42,Ee.updateProjectionMatrix(),Ee.lookAt(f,g,d),c?Ee.clearViewOffset():Ee.setViewOffset(innerWidth,innerHeight,-innerWidth*.14,0,innerWidth,innerHeight);return}P.crash||(Jf=P.yaw);let e=-Math.sin(Jf),n=-Math.cos(Jf),s=P.crash&&P.bail?P.bail.p:P,r=s.x-e*4.1,a=s.z-n*4.1,o=Math.max(s.y+2.35,Ue.ground(r,a).h+.55);P.tun=!!Ue.tunnelAt(P.x,P.z);let l=P.tun&&Ue.tunnelAt(r,a);if(l){let{q:c,w:h}=l,u=(r-c.x)*-c.dz+(a-c.z)*c.dx,f=gt(u,.7-h,h-.7);r-=c.dz*(f-u),a+=c.dx*(f-u),o=Math.min(o,c.h+4.6-Math.abs(f)*.35)}Ee.view?.enabled&&Ee.clearViewOffset(),Ee.fov!==60&&(Ee.fov=60,Ee.updateProjectionMatrix()),Ee.position.set(r,o,a),Ee.lookAt(s.x+e*2.4,s.y+1.28,s.z+n*2.4)}var jf={d:0},Qf=0,cg=1.6;mt("bal").style.setProperty("--tip",zf/cg*100+"%");function Lb(i){let t=gt((P.P-P.Ps)/cg,0,1),e=t>.07&&P.wh&&!P.air&&!P.crash,n=mt("bal");n.classList.toggle("on",e),e&&(mt("ba").style.left=t*100+"%",n.classList.toggle("hot",P.press>.55),n.classList.toggle("scraping",P.scr>0)),mt("rpm").style.transform=`scaleX(${gt(P.rpm,0,1)})`,mt("rpm").classList.toggle("red",P.rpm>.93),mt("rpm").classList.toggle("pb",!!P.inBand&&P.rpm<=.93),mt("pbz").style.left=P.spec.pb?P.spec.pb[1]*100+4+"%":"100%",Qf-=i,!(Qf>0)&&(Qf=.06,mt("kmh").textContent=Math.round(P.speed*3.6),mt("gear").textContent=P.speed<.4&&!Ke.gas&&!P.man?"N":P.gear+1,Eb())}var td=0,ed=0,lh=0,ch=0,To=1/120;function hg(i){if(!zo.paused){if(Mb(),Le==="ride"){Ke.pose&&P.air&&(!P.poseK||P.pose<.05)&&(P.poseK=Ke.pose);let t=P.air&&Ke.pose&&Ke.pose===P.poseK;for(P.pose=gt(P.pose+(t?i*5:-i*5.5),0,1),t&&P.pose>.6&&(Kn.pose[P.poseK]=(Kn.pose[P.poseK]||0)+i),!P.air&&P.pose<=0&&(P.poseK=""),td+=i;td>=To;)X0(To),P.step(To,Ke),!P.crash&&!P.air&&Do(Id(ut,P.speed*To)),td-=To;Pb(),Kn.step(i),pb(i),mb(i),P.tun?(jf.d+=P.speed*i,jf.d>330&&Xe("tun")):jf.d=0,Math.hypot(P.x-840,P.z-75)<40&&Xe("ok"),vb(i),P.crash>2.6&&ph();let e=P.speed;e*3.6>=140&&Xe("v"),Math.hypot(P.x-15,P.z+350)<45&&Xe("alm");for(let s of Fo)s.o.visible&&Math.hypot(s.o.position.x-P.x,s.o.position.y-P.y-.9,s.o.position.z-P.z)<2.7&&(s.o.visible=!1,ut.bells.push(s.i),ut.pts+=500,On(),ge.bell(),rs(`Kuhglocke ${ut.bells.length} von 15`),mt("bells").textContent=ut.bells.length,mt("pts").textContent=Be(ut.pts),ut.bells.length>=15&&Xe("bell"));if(P.scr>.05&&e>2){let s=P.fwd(),r=P.surf==="asphalt"||P.surf==="gravel";for(let a=0;a<(r?10:1);a++){let o=Math.random(),l=2.5+e*.35;r?ss(P.tx+(Math.random()-.5)*.14,P.ty+.03,P.tz+(Math.random()-.5)*.14,P.vx*.45-s.x*l*o+(Math.random()-.5)*3,.6+Math.random()*2.6,P.vz*.45-s.z*l*o+(Math.random()-.5)*3,o<.3?[1,.95,.7]:[1,.55+o*.25,.12],1,.028+Math.random()*.035,.25+Math.random()*.5,9):ss(P.tx,P.ty+.05,P.tz,P.vx*.2,1,P.vz*.2,[.36,.3,.2],.3,.25,.7)}}let n=!P.air&&!P.crash&&(Math.abs(P.beta)>.14&&e>5||Ke.rear&&e>4||P.ov>.12);if(Sb(n&&P.surf==="asphalt"),ch-=i,ch<0&&!P.air&&!P.crash){if(n&&P.surf==="asphalt"&&(P.slideV>3||P.ov>.25))ss(P.x,P.y+.1,P.z,P.vx*.2,.5,P.vz*.2,[.72,.73,.75],.2,.28,1),ch=.035;else if(P.surf!=="asphalt"&&e>5){let s=P.fwd();ss(P.x,P.y+.1,P.z,-s.x*2+(Math.random()-.5)*2+P.vx*.25,.7+Math.random(),-s.z*2+(Math.random()-.5)*2+P.vz*.25,P.surf==="gravel"?[.62,.55,.42]:[.36,.34,.2],P.surf==="gravel"?.3:.2,.3,.9),ch=.04}}Lb(i)}else{if(ii>0){ii-=i;let t=3.4-ii,e=t<.5?1:t<.8?0:t<1.7?1:0;P.thr+=gt(e-P.thr,-i*9,i*7),P.rpm+=((e?1.03:P.spec.idle)-P.rpm)*Math.min(1,i*(e?5:1.9)),ii<=0&&(ii=0,P.thr=0)}else P.rpm=P.spec.idle+.015*Math.sin(performance.now()/300);Xo(P,i,ii>0&&P.spec.hard),X0(Math.min(i,.05))}for(let t of Fo)t.o.rotation.y+=i*1.6,t.o.position.y=t.y+Math.sin(performance.now()/500+t.i)*.12;Ze.update(i,P,Ke,Le==="garage"||P.speed<.6&&!P.air),Ib(i),Cb(i),bb(i),$0(P.x,P.y,P.z),xa.lod(Ee.position.x,Ee.position.z),xa.grass(P.x+P.vx*.5,P.z+P.vz*.5),xa.tick(i),Yn&&Yn.update(i,P,Le==="ride",z0[uh(P.spec)]*(ge.tn?.vol??1)*(.12+.88*P.thr*P.rpm)*(P.rpm*.6+.4),Ee,ge),ge.update(P,Le==="ride"||ii>0,i,{helmet:!1,cam:Ee.position,yaw:Math.atan2(-(P.x-Ee.position.x),-(P.z-Ee.position.z)),cars:yr,cows:Ue.cows,boxes:Ue.boxes})}}function ug(i){if(requestAnimationFrame(ug),window.__hold||zo.paused){ed=i;return}let t=(i-ed)/1e3;ed=i;let e=gt(t,.001,.05);t<.2&&(lh=lh*.97+t*.03,lh>.027&&Ao>.75&&Le==="ride"&&(Ao=Math.max(.75,Ao-.15),ri.setPixelRatio(Ao),od(),lh=.016)),hg(e),ri.render(si,Ee)}window.__sm={get B(){return P},get world(){return Ue},get leute(){return Yn},getBike:fh,scene:si,cam:Ee,renderer:ri,save:ut,T:Kn,ready:J0,ride:Si,garage:wa,select:ko,tick:hg,set in(i){id=i},get mode(){return Le},sound:ge};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
