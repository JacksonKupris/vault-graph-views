var VaultGraphViews=(()=>{var Xc=Object.defineProperty;var Zm=Object.getOwnPropertyDescriptor;var Ym=Object.getOwnPropertyNames;var Xm=Object.prototype.hasOwnProperty;var Jm=(i,t)=>{for(var e in t)Xc(i,e,{get:t[e],enumerable:!0})},jm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ym(t))!Xm.call(i,s)&&s!==e&&Xc(i,s,{get:()=>t[s],enumerable:!(n=Zm(t,s))||n.enumerable});return i};var qm=i=>jm(Xc({},"__esModule",{value:!0}),i);var Fv={};Jm(Fv,{RETIRED:()=>Wm,VIEWS:()=>Uv,bench:()=>Hm,check:()=>Jc,checkInputs:()=>jc,hostTheme:()=>Wr,mountViews:()=>Nv});var Hr={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},Qm={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Km={guide:"string",where:"string",notes:"array"},$m={ids:"array",level:"array",edges:"array",stats:"object"},tg={lines:"array",stations:"array"};var Qe=i=>Array.isArray(i)?"array":i===null?"null":typeof i,Si=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))Qe(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${Qe(e[s])}`)};function Jc(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(Si(t,"data",i,Hr.top),t.length)return t;i.nodes[0]&&Si(t,"nodes[0]",i.nodes[0],Hr.node),i.links[0]&&Si(t,"links[0]",i.links[0],Hr.link),i.clusters[0]&&Si(t,"clusters[0]",i.clusters[0],Hr.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var Ku=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function jc(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(Qe(r)!=="object")return[`data.strand should be object, is ${Qe(r)}`];if(Si(n,"data.strand",r,Hr.strand),Qe(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${Qe(s.fold)}`);if(Si(n,"inputs.fold",s.fold,Qm),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(Qe(s.web)!=="object")return n.concat(`inputs.web should be object, is ${Qe(s.web)}`);if(Si(n,"inputs.web",s.web,$m),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),Ku(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${Qe(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(Qe(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${Qe(s.subway)}`);if(Si(n,"inputs.subway",s.subway,tg),Qe(s.subway.lines)!=="array"||Qe(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),Ku(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(Qe(s.scan)!=="object")return[`inputs.scan should be object, is ${Qe(s.scan)}`];Si(n,"inputs.scan",s.scan,Km),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${Qe(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${Qe(s.night)}`),s.plan!=null&&typeof s.plan!="string"&&n.push(`inputs.plan should be string, is ${Qe(s.plan)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${Qe(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${Qe(s.selected)}`),n}var eg=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"],ds=null;function $u(i){if(typeof i!="string"||!i.includes("(")||typeof document>"u")return i;if(!ds){let t=document.createElement("canvas");t.width=t.height=1,ds=t.getContext("2d",{willReadFrequently:!0})}return ds.clearRect(0,0,1,1),ds.fillStyle="#000",ds.fillStyle=i,ds.fillRect(0,0,1,1),"#"+[...ds.getImageData(0,0,1,1).data.slice(0,3)].map(t=>t.toString(16).padStart(2,"0")).join("")}function Wr(i){let t=Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:eg},i||{});for(let[e,n]of Object.entries(t))t[e]=Array.isArray(n)?n.map($u):$u(n);return t}var Od=0,Dh=1,Vd=2;var ko=1,Cl=2,fr=3,es=0,He=1,Ie=2,Fi=0,pr=1,ei=2,Lh=3,kh=4,zd=5;var Es=100,Gd=101,Hd=102,Wd=103,Zd=104,Yd=200,Xd=201,Jd=202,jd=203,Bh=204,Oh=205,qd=206,Qd=207,Kd=208,$d=209,tf=210,ef=211,nf=212,sf=213,rf=214,ja=0,qa=1,Qa=2,tr=3,Ka=4,$a=5,tl=6,el=7,Bo=0,of=1,af=2,pi=0,Oo=1,Vo=2,zo=3,Go=4,Ts=5,Ho=6,Wo=7;var Vh=300,As=301,mr=302,Il=303,Pl=304,Ji=1e3,ui=1001,nl=1002,$e=1003,lf=1004;var Zo=1005;var wn=1006,Ul=1007;var Di=1008;var Rn=1009,zh=1010,Gh=1011,gr=1012,Nl=1013,ni=1014,Hn=1015,en=1016,Fl=1017,Dl=1018,Rs=1020,Hh=35902,Wh=35899,Zh=1021,Yh=1022,ii=1023,Ii=1026,Li=1027,Ll=1028,kl=1029,ns=1030,Bl=1031;var Ol=1033,Yo=33776,Xo=33777,Jo=33778,jo=33779,Vl=35840,zl=35841,Gl=35842,Hl=35843,Wl=36196,Zl=37492,Yl=37496,Xl=37488,Jl=37489,qo=37490,jl=37491,ql=37808,Ql=37809,Kl=37810,$l=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,dc=36495,fc=36283,pc=36284,Qo=36285,mc=36286;var no=2300,il=2301,Xa=2302,bh=2303,Sh=2400,wh=2401,Eh=2402;var cf=3200;var xr=0,hf=1,ki="",on="srgb",io="srgb-linear",so="linear",Ce="srgb";var Ja=7680;var uf=519,df=512,ff=513,pf=514,Xh=515,mf=516,gf=517,Jh=518,jh=519,xf=35044;var qh="300 es",Vn=2e3,er=2001;function ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=ro("canvas");return i.style.display="block",i}var td={},nr=null;function Qh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function _f(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=_f(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=_f(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $r(...i){let t=i.join(" ");t in td||(td[t]=!0,he(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vf={[ja]:ja,[Qa]:tl,[Ka]:Ka,[tr]:$a,[qa]:qa,[tl]:Qa,[el]:el,[$a]:tr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,sl=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function sg(i,t){return(i%t+t)%t}function Qc(i,t,e){return(1-e)*i+e*t}function bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rg(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function og(i,t){if(t.constructor===Float32Array)return i;let e=Kh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(d!==_||l!==u||h!==p||c!==f){let x=l*u+h*p+c*f+d*_;x<0&&(u=-u,p=-p,f=-f,_=-_,x=-x);let m=1-a;if(x<.9995){let M=Math.acos(x),v=Math.sin(M);m=Math.sin(m*M)/v,a=Math.sin(a*M)/v,l=l*m+u*a,h=h*m+p*a,c=c*m+f*a,d=d*m+_*a}else{l=l*m+u*a,h=h*m+p*a,c=c*m+f*a,d=d*m+_*a;let M=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=M,h*=M,c*=M,d*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[o],u=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+c*d+l*p-h*u,t[e+1]=l*f+c*u+h*d-a*p,t[e+2]=h*f+c*p+a*u-l*d,t[e+3]=c*f-a*d-l*u-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*p*f,this._y=h*p*d-u*c*f,this._z=h*c*f+u*p*d,this._w=h*c*d-u*p*f;break;case"YXZ":this._x=u*c*d+h*p*f,this._y=h*p*d-u*c*f,this._z=h*c*f-u*p*d,this._w=h*c*d+u*p*f;break;case"ZXY":this._x=u*c*d-h*p*f,this._y=h*p*d+u*c*f,this._z=h*c*f+u*p*d,this._w=h*c*d-u*p*f;break;case"ZYX":this._x=u*c*d-h*p*f,this._y=h*p*d+u*c*f,this._z=h*c*f-u*p*d,this._w=h*c*d+u*p*f;break;case"YZX":this._x=u*c*d+h*p*f,this._y=h*p*d+u*c*f,this._z=h*c*f-u*p*d,this._w=h*c*d-u*p*f;break;case"XZY":this._x=u*c*d-h*p*f,this._y=h*p*d-u*c*f,this._z=h*c*f+u*p*d,this._w=h*c*d+u*p*f;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new W,ed=new Ze,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],p=n[5],f=n[8],_=s[0],x=s[3],m=s[6],M=s[1],v=s[4],y=s[7],S=s[2],E=s[5],g=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*x+a*v+l*E,r[6]=o*m+a*y+l*g,r[1]=h*_+c*M+d*S,r[4]=h*x+c*v+d*E,r[7]=h*m+c*y+d*g,r[2]=u*_+p*M+f*S,r[5]=u*x+p*v+f*E,r[8]=u*m+p*y+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=c*o-a*h,u=a*l-c*r,p=h*r-o*l,f=e*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=d*_,t[1]=(s*h-c*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-h*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return $r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($c.makeScale(t,e)),this}rotate(t){return $r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($c.makeRotation(-t)),this}translate(t,e){return $r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$c=new ge,nd=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[io]:{primaries:t,whitePoint:n,transfer:so,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ve=ag();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=ro("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(th(s[o].image)):r.push(th(s[o]))}else r=th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var cg=0,eh=new W,En=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=wn,o=Di,a=ii,l=Rn,h=i.DEFAULT_ANISOTROPY,c=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=yr(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Vh;En.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],p=l[5],f=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+_)<.1&&Math.abs(f+x)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,y=(p+1)/2,S=(m+1)/2,E=(c+u)/4,g=(d+_)/4,b=(f+x)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=g/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-f)*(x-f)+(d-_)*(d-_)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(x-f)/M,this.y=(d-_)/M,this.z=(u-c)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,d,u,p,f,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,d,u,p,f,_,x)}set(t,e,n,s,r,o,a,l,h,c,d,u,p,f,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*c,p=o*d,f=a*c,_=a*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=p+f*h,e[5]=u-_*h,e[9]=-a*l,e[2]=_-u*h,e[6]=f+p*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,p=l*d,f=h*c,_=h*d;e[0]=u+_*a,e[4]=f*a-p,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=p*a-f,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,p=l*d,f=h*c,_=h*d;e[0]=u-_*a,e[4]=-o*d,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*c,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,p=o*d,f=a*c,_=a*d;e[0]=l*c,e[4]=f*h-p,e[8]=u*h+_,e[1]=l*d,e[5]=_*h+u,e[9]=p*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*h,f=a*l,_=a*h;e[0]=l*c,e[4]=_-u*d,e[8]=f*d+p,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=p*d+f,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,p=o*h,f=a*l,_=a*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+_,e[5]=o*c,e[9]=p*d-f,e[2]=f*d-p,e[6]=a*c,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Gi.crossVectors(n,Cn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Gi.crossVectors(n,Cn)),Gi.normalize(),Ma.crossVectors(Cn,Gi),s[0]=Gi.x,s[4]=Ma.x,s[8]=Cn.x,s[1]=Gi.y,s[5]=Ma.y,s[9]=Cn.y,s[2]=Gi.z,s[6]=Ma.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],p=n[13],f=n[2],_=n[6],x=n[10],m=n[14],M=n[3],v=n[7],y=n[11],S=n[15],E=s[0],g=s[4],b=s[8],R=s[12],T=s[1],C=s[5],L=s[9],G=s[13],A=s[2],V=s[6],N=s[10],B=s[14],z=s[3],Y=s[7],$=s[11],K=s[15];return r[0]=o*E+a*T+l*A+h*z,r[4]=o*g+a*C+l*V+h*Y,r[8]=o*b+a*L+l*N+h*$,r[12]=o*R+a*G+l*B+h*K,r[1]=c*E+d*T+u*A+p*z,r[5]=c*g+d*C+u*V+p*Y,r[9]=c*b+d*L+u*N+p*$,r[13]=c*R+d*G+u*B+p*K,r[2]=f*E+_*T+x*A+m*z,r[6]=f*g+_*C+x*V+m*Y,r[10]=f*b+_*L+x*N+m*$,r[14]=f*R+_*G+x*B+m*K,r[3]=M*E+v*T+y*A+S*z,r[7]=M*g+v*C+y*V+S*Y,r[11]=M*b+v*L+y*N+S*$,r[15]=M*R+v*G+y*B+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],f=t[3],_=t[7],x=t[11],m=t[15],M=l*p-h*u,v=a*p-h*d,y=a*u-l*d,S=o*p-h*c,E=o*u-l*c,g=o*d-a*c;return e*(_*M-x*v+m*y)-n*(f*M-x*S+m*E)+s*(f*v-_*S+m*g)-r*(f*y-_*E+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],f=t[12],_=t[13],x=t[14],m=t[15],M=e*a-n*o,v=e*l-s*o,y=e*h-r*o,S=n*l-s*a,E=n*h-r*a,g=s*h-r*l,b=c*_-d*f,R=c*x-u*f,T=c*m-p*f,C=d*x-u*_,L=d*m-p*_,G=u*m-p*x,A=M*G-v*L+y*C+S*T-E*R+g*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/A;return t[0]=(a*G-l*L+h*C)*V,t[1]=(s*L-n*G-r*C)*V,t[2]=(_*g-x*E+m*S)*V,t[3]=(u*E-d*g-p*S)*V,t[4]=(l*T-o*G-h*R)*V,t[5]=(e*G-s*T+r*R)*V,t[6]=(x*y-f*g-m*v)*V,t[7]=(c*g-u*y+p*v)*V,t[8]=(o*L-a*T+h*b)*V,t[9]=(n*T-e*L-r*b)*V,t[10]=(f*E-_*y+m*M)*V,t[11]=(d*y-c*E-p*M)*V,t[12]=(a*R-o*C-l*b)*V,t[13]=(e*C-n*R+s*b)*V,t[14]=(_*v-f*S-x*M)*V,t[15]=(c*S-d*v+u*M)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,d=a+a,u=r*h,p=r*c,f=r*d,_=o*c,x=o*d,m=a*d,M=l*h,v=l*c,y=l*d,S=n.x,E=n.y,g=n.z;return s[0]=(1-(_+m))*S,s[1]=(p+y)*S,s[2]=(f-v)*S,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+m))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(f+v)*g,s[9]=(x-M)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vs.set(s[0],s[1],s[2]).length(),a=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Jn.copy(this);let h=1/o,c=1/a,d=1/l;return Jn.elements[0]*=h,Jn.elements[1]*=h,Jn.elements[2]*=h,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,_;if(l)f=r/(o-r),_=o*r/(o-r);else if(a===Vn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===er)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),f,_;if(l)f=1/(o-r),_=o/(o-r);else if(a===Vn)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===er)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new W,Jn=new oe,hg=new W(0,0,0),ug=new W(1,1,1),Gi=new W,Ma=new W,Cn=new W,sd=new oe,rd=new Ze,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-we(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,od=new W,zs=new Ze,wi=new oe,va=new W,Zr=new W,fg=new W,pg=new Ze,ad=new W(1,0,0),ld=new W(0,1,0),cd=new W(0,0,1),hd={type:"added"},mg={type:"removed"},Gs={type:"childadded",child:null},nh={type:"childremoved",child:null},dn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new un,n=new Ze,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ge}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Zr,va,this.up):wi.lookAt(va,Zr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new W(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(h,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,f=.005;h.inputState.pinching&&u>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=sg(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ih(o,r,t+1/3),this.g=ih(o,r,t),this.b=ih(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ve.workingToColorSpace(xn.copy(this),t),Math.round(we(xn.r*255,0,255))*65536+Math.round(we(xn.g*255,0,255))*256+Math.round(we(xn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=on){ve.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(ba);let n=Qc(Hi.h,ba.h,e),s=Qc(Hi.s,ba.s,e),r=Qc(Hi.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Gt;Gt.NAMES=Sf;var ao=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new W,Ei=new W,sh=new W,Ti=new W,Hs=new W,Ws=new W,ud=new W,rh=new W,oh=new W,ah=new W,lh=new Oe,ch=new Oe,hh=new Oe,Xi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ei.subVectors(n,e),sh.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ei),l=jn.dot(sh),h=Ei.dot(Ei),c=Ei.dot(sh),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(h*l-a*c)*u,f=(o*c-a*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,n),hh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),rh.subVectors(t,n);let l=Hs.dot(rh),h=Ws.dot(rh);if(l<=0&&h<=0)return e.copy(n);oh.subVectors(t,s);let c=Hs.dot(oh),d=Ws.dot(oh);if(c>=0&&d<=c)return e.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Hs,o);ah.subVectors(t,r);let p=Hs.dot(ah),f=Ws.dot(ah);if(f>=0&&p<=f)return e.copy(r);let _=p*h-l*f;if(_<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(n).addScaledVector(Ws,a);let x=c*f-p*d;if(x<=0&&d-c>=0&&p-f>=0)return ud.subVectors(r,s),a=(d-c)/(d-c+(p-f)),e.copy(s).addScaledVector(ud,a);let m=1/(x+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),wa.subVectors(this.max,Yr),Zs.subVectors(t.a,Yr),Ys.subVectors(t.b,Yr),Xs.subVectors(t.c,Yr),Wi.subVectors(Ys,Zs),Zi.subVectors(Xs,Ys),fs.subVectors(Zs,Xs);let e=[0,-Wi.z,Wi.y,0,-Zi.z,Zi.y,0,-fs.z,fs.y,Wi.z,0,-Wi.x,Zi.z,0,-Zi.x,fs.z,0,-fs.x,-Wi.y,Wi.x,0,-Zi.y,Zi.x,0,-fs.y,fs.x,0];return!uh(e,Zs,Ys,Xs,wa)||(e=[1,0,0,0,1,0,0,0,1],!uh(e,Zs,Ys,Xs,wa))?!1:(Ea.crossVectors(Wi,Zi),e=[Ea.x,Ea.y,Ea.z],uh(e,Zs,Ys,Xs,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new W,new W,new W,new W,new W,new W,new W,new W],qn=new W,Sa=new zn,Zs=new W,Ys=new W,Xs=new W,Wi=new W,Zi=new W,fs=new W,Yr=new W,wa=new W,Ea=new W,ps=new W;function uh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),h=e.dot(ps),c=n.dot(ps);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Ke=new W,Ta=new Wt,xg=0,Pn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Kh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):og(t,this.array)}};var lo=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},yg=new zn,Xr=new W,dh=new W,fi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(dh)),this.expandByPoint(Xr.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_g=0,On=new oe,fh=new dn,Js=new W,In=new zn,Jr=new zn,rn=new W,ye=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ng(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(In.min,Jr.min),In.expandByPoint(rn),rn.addVectors(In.max,Jr.max),In.expandByPoint(rn)):(In.expandByPoint(Jr.min),In.expandByPoint(Jr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)rn.fromBufferAttribute(a,h),l&&(Js.fromBufferAttribute(t,h),rn.add(Js)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;let c=new W,d=new W,u=new W,p=new Wt,f=new Wt,_=new Wt,x=new W,m=new W;function M(R,T,C){h[R]=h[T]=h[C]=1,c.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),d.sub(c),u.sub(c),f.sub(p),_.sub(p);let L=1/(f.x*_.y-_.x*f.y);isFinite(L)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(L),a[R].add(x),a[T].add(x),a[C].add(x),l[R].add(m),l[T].add(m),l[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){let C=v[R],L=C.start,G=C.count;for(let A=L,V=L+G;A<V;A+=3)M(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new W,S=new W,E=new W,g=new W;function b(R){E.fromBufferAttribute(s,R),g.copy(E);let T=a[R];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(g,T);let L=S.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,T=n.count;R<T;++R)h[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,h=new W,c=new W,d=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,x),a.add(c),l.add(c),h.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c),p=0,f=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*c;for(let m=0;m<c;m++)u[f++]=h[p++]}return new Pn(u,c,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ph=new W,Mg=new W,vg=new ge,Qn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ph.subVectors(n,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vg.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bg=0,Gn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=pr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Oh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new W,mh=new W,Aa=new W,Ra=new W,_s=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mh.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),Ra.copy(this.origin).sub(mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Aa),a=Ra.dot(this.direction),l=-Ra.dot(Aa),h=Ra.lengthSq(),c=Math.abs(1-o*o),d,u,p,f;if(c>0)if(d=o*l-a,u=o*a-l,f=r*c,d>=0)if(u>=-f)if(u<=f){let _=1/c;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+h;else u<=-f?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mh).addScaledVector(Aa,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,f=e.x-o.x,_=e.y-o.y,x=e.z-o.z,m=n.x-o.x,M=n.y-o.y,v=n.z-o.z,y=Math.abs(l),S=Math.abs(h),E=Math.abs(c),g,b,R,T,C,L,G,A,V,N,B,z;if(y>=S&&y>=E?(R=l,L=d,V=f,z=m,l>=0?(g=h,b=c,T=u,C=p,G=_,A=x,N=M,B=v):(g=c,b=h,T=p,C=u,G=x,A=_,N=v,B=M)):S>=E?(R=h,L=u,V=_,z=M,h>=0?(g=c,b=l,T=p,C=d,G=x,A=f,N=v,B=m):(g=l,b=c,T=d,C=p,G=f,A=x,N=m,B=v)):(R=c,L=p,V=x,z=v,c>=0?(g=l,b=h,T=d,C=u,G=f,A=_,N=m,B=M):(g=h,b=l,T=u,C=d,G=_,A=f,N=M,B=m)),R===0)return null;let Y=g/R,$=b/R,K=1/R,X=T-Y*L,Z=C-$*L,Q=G-Y*V,I=A-$*V,H=N-Y*z,ct=B-$*z,nt=H*I-ct*Q,ut=X*ct-Z*H,gt=Q*Z-I*X;if(s){if(nt<0||ut<0||gt<0)return null}else if((nt<0||ut<0||gt<0)&&(nt>0||ut>0||gt>0))return null;let wt=nt+ut+gt;if(wt===0)return null;let It=K*(nt*L+ut*V+gt*z);return(wt>0?It<0:It>0)?null:this.at(It/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dd=new oe,ms=new _s,Ca=new fi,fd=new W,Ia=new W,Pa=new W,Ua=new W,gh=new W,Na=new W,pd=new W,Fa=new W,le=class extends dn{constructor(t=new ye,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(gh.fromBufferAttribute(d,t),o?Na.addScaledVector(gh,c):Na.addScaledVector(gh.sub(e),c))}e.add(Na)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Ca.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ca,fd)===null||ms.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(dd.copy(r).invert(),ms.copy(t.ray).applyMatrix4(dd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=u.length;f<_;f++){let x=u[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,S=v;y<S;y+=3){let E=a.getX(y),g=a.getX(y+1),b=a.getX(y+2);s=Da(this,m,t,n,h,c,d,E,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let M=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=Da(this,o,t,n,h,c,d,M,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=u.length;f<_;f++){let x=u[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,S=v;y<S;y+=3){let E=y,g=y+1,b=y+2;s=Da(this,m,t,n,h,c,d,E,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let M=x,v=x+1,y=x+2;s=Da(this,o,t,n,h,c,d,M,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Sg(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Fa);return h<e.near||h>e.far?null:{distance:h,point:Fa.clone(),object:i}}function Da(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Pa),i.getVertexPosition(h,Ua);let c=Sg(i,t,e,n,Ia,Pa,Ua,pd);if(c){let d=new W;Xi.getBarycoord(pd,Ia,Pa,Ua,d),s&&(c.uv=Xi.getInterpolatedAttribute(s,a,l,h,d,new Wt)),r&&(c.uv1=Xi.getInterpolatedAttribute(r,a,l,h,d,new Wt)),o&&(c.normal=Xi.getInterpolatedAttribute(o,a,l,h,d,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new W,materialIndex:0};Xi.getNormal(Ia,Pa,Ua,u.normal),c.face=u,c.barycoord=d}return c}var ho=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,h=$e,c=$e,d,u){super(null,o,a,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new oe,md=new oe,La=[],gd=new zn,wg=new oe,jr=new le,qr=new fi,fe=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),gd.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),qr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),md.multiplyMatrices(n,js),jr.matrixWorld=md,jr.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,Ll,Hn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new fi,Eg=new Wt(.5,.5),ka=new W,ji=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],p=r[7],f=r[8],_=r[9],x=r[10],m=r[11],M=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(h-o,p-c,m-f,S-M).normalize(),s[1].setComponents(h+o,p+c,m+f,S+M).normalize(),s[2].setComponents(h+a,p+d,m+_,S+v).normalize(),s[3].setComponents(h-a,p-d,m-_,S-v).normalize(),n)s[4].setComponents(l,u,x,y).normalize(),s[5].setComponents(h-l,p-u,m-x,S-y).normalize();else if(s[4].setComponents(h-l,p-u,m-x,S-y).normalize(),e===Vn)s[5].setComponents(h+l,p+u,m+x,S+y).normalize();else if(e===er)s[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Eg.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new oe,ll=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var tn=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new W,hl=new W,yd=new oe,Qr=new _s,Ba=new fi,xh=new W,_d=new W,fo=class extends dn{constructor(t=new ye,e=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new te(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;yd.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=p,x=f-1;_<x;_+=h){let m=c.getX(_),M=c.getX(_+1),v=Oa(this,t,Qr,l,m,M,_);v&&e.push(v)}if(this.isLineLoop){let _=c.getX(f-1),x=c.getX(p),m=Oa(this,t,Qr,l,_,x,f-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=p,x=f-1;_<x;_+=h){let m=Oa(this,t,Qr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Oa(this,t,Qr,l,f-1,p,f-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(cl.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(cl,hl,xh,_d)>n)return;xh.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(xh);if(!(h<t.near||h>t.far))return{distance:h,point:_d.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Md=new W,vd=new W,fn=class extends fo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Md.fromBufferAttribute(e,s),vd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(vd);t.setAttribute("lineDistance",new te(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends fo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},qi=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bd=new oe,Th=new _s,Va=new fi,za=new W,Ms=class extends dn{constructor(t=new ye,e=new qi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;bd.copy(s).invert(),Th.copy(t.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=u,_=p;f<_;f++){let x=h.getX(f);za.fromBufferAttribute(d,x),Sd(za,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let f=u,_=p;f<_;f++)za.fromBufferAttribute(d,f),Sd(za,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sd(i,t,e,n,s,r,o){let a=Th.distanceSqToPoint(i);if(a<e){let l=new W;Th.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mo=class extends En{constructor(t=[],e=As,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends En{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends En{constructor(t,e,n=ni,s,r,o,a=$e,l=$e,h,c=Ii,d=1){if(c!==Ii&&c!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},go=class extends Pi{constructor(t,e=ni,n=As,s,r,o=$e,a=$e,l,h=Ii){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(d,2));function f(_,x,m,M,v,y,S,E,g,b,R){let T=y/g,C=S/b,L=y/2,G=S/2,A=E/2,V=g+1,N=b+1,B=0,z=0,Y=new W;for(let $=0;$<N;$++){let K=$*C-G;for(let X=0;X<V;X++){let Z=X*T-L;Y[_]=Z*M,Y[x]=K*v,Y[m]=A,h.push(Y.x,Y.y,Y.z),Y[_]=0,Y[x]=0,Y[m]=E>0?1:-1,c.push(Y.x,Y.y,Y.z),d.push(X/g),d.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let K=0;K<g;K++){let X=u+K+V*$,Z=u+K+V*($+1),Q=u+(K+1)+V*($+1),I=u+(K+1)+V*$;l.push(X,Z,I),l.push(Z,Q,I),z+=6}a.addGroup(p,z,R),p+=z,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ui=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new W,c=new Wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],p=[],f=0,_=[],x=n/2,m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function M(){let y=new W,S=new W,E=0,g=(e-t)/n;for(let b=0;b<=r;b++){let R=[],T=b/r,C=T*(e-t)+t;for(let L=0;L<=s;L++){let G=L/s,A=G*l+a,V=Math.sin(A),N=Math.cos(A);S.x=C*V,S.y=-T*n+x,S.z=C*N,d.push(S.x,S.y,S.z),y.set(V,g,N).normalize(),u.push(y.x,y.y,y.z),p.push(G,1-T),R.push(f++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let T=_[R][b],C=_[R+1][b],L=_[R+1][b+1],G=_[R][b+1];(t>0||R!==0)&&(c.push(T,C,G),E+=3),(e>0||R!==r-1)&&(c.push(C,L,G),E+=3)}h.addGroup(m,E,0),m+=E}function v(y){let S=f,E=new Wt,g=new W,b=0,R=y===!0?t:e,T=y===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,x*T,0),u.push(0,T,0),p.push(.5,.5),f++;let C=f;for(let L=0;L<=s;L++){let A=L/s*l+a,V=Math.cos(A),N=Math.sin(A);g.x=R*N,g.y=x*T,g.z=R*V,d.push(g.x,g.y,g.z),u.push(0,T,0),E.x=V*.5+.5,E.y=N*.5*T+.5,p.push(E.x,E.y),f++}for(let L=0;L<s;L++){let G=S+L,A=C+L;y===!0?c.push(A,A+1,G):c.push(A+1,A,G),b+=3}h.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yo=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new W,y=new W,S=new W;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],y),p(e[E+2],S),l(v,y,S,M)}function l(M,v,y,S){let E=S+1,g=[];for(let b=0;b<=E;b++){g[b]=[];let R=M.clone().lerp(y,b/E),T=v.clone().lerp(y,b/E),C=E-b;for(let L=0;L<=C;L++)L===0&&b===E?g[b][L]=R:g[b][L]=R.clone().lerp(T,L/C)}for(let b=0;b<E;b++)for(let R=0;R<2*(E-b)-1;R++){let T=Math.floor(R/2);R%2===0?(u(g[b][T+1]),u(g[b+1][T]),u(g[b][T])):(u(g[b][T+1]),u(g[b+1][T+1]),u(g[b+1][T]))}}function h(M){let v=new W;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function c(){let M=new W;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=x(M)/2/Math.PI+.5,S=m(M)/Math.PI+.5;o.push(y,1-S)}f(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],S=o[M+4],E=Math.max(v,y,S),g=Math.min(v,y,S);E>.9&&g<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function f(){let M=new W,v=new W,y=new W,S=new W,E=new Wt,g=new Wt,b=new Wt;for(let R=0,T=0;R<r.length;R+=9,T+=6){M.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),S.copy(M).add(v).add(y).divideScalar(3);let C=x(S);_(E,T+0,M,C),_(g,T+2,v,C),_(b,T+4,y,C)}}function _(M,v,y,S){S<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},_o=class i extends yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],u=n[s+1]-c,p=(o-c)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Wt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new oe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(we(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=h-this.aY;l=u*c-p*d+this.aX,h=u*d+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;u*=c,p*=c,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var wd=new W,Ed=new W,yh=new $h,_h=new $h,Mh=new $h,ar=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Ed.subVectors(s[0],s[1]).add(s[0]),h=Ed);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(c),p);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),yh.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,f,_,x),_h.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,f,_,x),Mh.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,f,_,x)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),_h.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),Mh.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return n.set(yh.calc(l),_h.calc(l),Mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tg(i,t){let e=1-i;return e*e*t}function Ag(i,t){return 2*(1-i)*i*t}function Rg(i,t){return i*i*t}function to(i,t,e,n){return Tg(i,t)+Ag(i,e)+Rg(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Ig(i,t){let e=1-i;return 3*e*e*i*t}function Pg(i,t){return 3*(1-i)*i*i*t}function Ug(i,t){return i*i*i*t}function eo(i,t,e,n,s){return Cg(i,t)+Ig(i,e)+Pg(i,n)+Ug(i,s)}var Mo=class extends Un{constructor(t=new Wt,e=new Wt,n=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Un{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Un{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends Un{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends Un{constructor(t=new Wt,e=new Wt,n=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ni=class extends Un{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Td(a,l.x,h.x,c.x,d.x),Td(a,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:ar,CubicBezierCurve:Mo,CubicBezierCurve3:dl,EllipseCurve:or,LineCurve:vo,LineCurve3:fl,QuadraticBezierCurve:bo,QuadraticBezierCurve3:Ni,SplineCurve:So}),ml=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new pl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wo=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new Wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vo(this.currentPoint.clone(),new Wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new bo(this.currentPoint.clone(),new Wt(t,e),new Wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Mo(this.currentPoint.clone(),new Wt(t,e),new Wt(n,s),new Wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends wo{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wo().fromJSON(s))}return this}};function Ng(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Bg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let c=a,d=l;for(let u=e;u<s;u+=e){let p=i[u],f=i[u+1];p<a&&(a=p),f<l&&(l=f),p>c&&(c=p),f>d&&(d=f)}h=Math.max(c-a,d-l),h=h!==0?32767/h:0}return Eo(r,o,e,a,l,h,0),o}function wf(i,t,e,n,s){let r;if(s===jg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ad(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ad(o/n|0,i[o],i[o+1],r);return r&&cr(r,r.next)&&(Ao(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Dg(i,n,s,r):Fg(i)){t.push(l.i,i.i,h.i),Ao(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=Lg(vs(i),t),Eo(i,t,e,n,s,r,2)):o===2&&kg(i,t,e,n,s,r):Eo(vs(i),t,e,n,s,r,1);break}}}function Fg(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,r,o),d=Math.min(a,l,h),u=Math.max(s,r,o),p=Math.max(a,l,h),f=n.next;for(;f!==t;){if(f.x>=c&&f.x<=u&&f.y>=d&&f.y<=p&&Kr(s,a,r,l,o,h,f.x,f.y)&&Ge(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Dg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,d=r.y,u=o.y,p=Math.min(a,l,h),f=Math.min(c,d,u),_=Math.max(a,l,h),x=Math.max(c,d,u),m=Ah(p,f,t,e,n),M=Ah(_,x,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&Kr(a,c,l,d,h,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Kr(a,c,l,d,h,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&Kr(a,c,l,d,h,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Kr(a,c,l,d,h,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&Tf(n,e,e.next,s)&&To(n,s)&&To(s,n)&&(t.push(n.i,e.i,s.i),Ao(e),Ao(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function kg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yg(o,a)){let l=Af(o,a);o=vs(o,o.next),l=vs(l,l.next),Eo(o,t,e,n,s,r,0),Eo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=wf(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Zg(h))}s.sort(Og);for(let r=0;r<s.length;r++)e=Vg(s[r],e);return e}function Og(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vg(i,t){let e=zg(i,t);if(!e)return t;let n=Af(e,i);return vs(n,n.next),vs(e,e.next)}function zg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ef(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);To(e,i)&&(d<c||d===c&&(e.x>o.x||e.x===o.x&&Gg(o,e)))&&(o=e,c=d)}e=e.next}while(e!==a);return o}function Gg(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Hg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ef(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ef(i,t,e,n,s,r,o,a)}function Yg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xg(i,t)&&(To(i,t)&&To(t,i)&&Jg(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||cr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){let s=Ha(Ge(i,t,e)),r=Ha(Ge(i,t,n)),o=Ha(Ge(e,n,i)),a=Ha(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Ga(i,e,t)||r===0&&Ga(i,n,t)||o===0&&Ga(e,i,n)||a===0&&Ga(e,t,n))}function Ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ha(i){return i>0?1:i<0?-1:0}function Xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function To(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=Rh(i.i,i.x,i.y),n=Rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ad(i,t,e,n){let s=Rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ch=class{static triangulate(t,e,n=2){return Ng(t,e,n)}},xs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Rd(t),Cd(n,t);let o=t.length;e.forEach(Rd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cd(n,e[l]);let a=Ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ro=class i extends ye{constructor(t=new lr([new Wt(.5,.5),new Wt(-.5,.5),new Wt(-.5,-.5),new Wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:qg,v,y=!1,S,E,g,b;if(m){v=m.getSpacedPoints(c),y=!0,u=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(c,lt),E=new W,g=new W,b=new W}u||(x=0,p=0,f=0,_=0);let R=a.extractPoints(h),T=R.shape,C=R.holes;if(!xs.isClockWise(T)){T=T.reverse();for(let lt=0,Rt=C.length;lt<Rt;lt++){let Ct=C[lt];xs.isClockWise(Ct)&&(C[lt]=Ct.reverse())}}function G(lt){let Ct=10000000000000001e-36,Tt=lt[0];for(let kt=1;kt<=lt.length;kt++){let q=kt%lt.length,Et=lt[q],Dt=Et.x-Tt.x,Jt=Et.y-Tt.y,jt=Dt*Dt+Jt*Jt,tt=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(Tt.x),Math.abs(Tt.y)),ue=Ct*tt*tt;if(jt<=ue){lt.splice(q,1),kt--;continue}Tt=Et}}G(T),C.forEach(G);let A=C.length,V=T;for(let lt=0;lt<A;lt++){let Rt=C[lt];T=T.concat(Rt)}function N(lt,Rt,Ct){return Rt||de("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Rt,Ct)}let B=T.length;function z(lt,Rt,Ct){let Tt,kt,q,Et=lt.x-Rt.x,Dt=lt.y-Rt.y,Jt=Ct.x-lt.x,jt=Ct.y-lt.y,tt=Et*Et+Dt*Dt,ue=Et*jt-Dt*Jt;if(Math.abs(ue)>Number.EPSILON){let $t=Math.sqrt(tt),ce=Math.sqrt(Jt*Jt+jt*jt),k=Rt.x-Dt/$t,At=Rt.y+Et/$t,xt=Ct.x-jt/ce,st=Ct.y+Jt/ce,F=((xt-k)*jt-(st-At)*Jt)/(Et*jt-Dt*Jt);Tt=k+Et*F-lt.x,kt=At+Dt*F-lt.y;let w=Tt*Tt+kt*kt;if(w<=2)return new Wt(Tt,kt);q=Math.sqrt(w/2)}else{let $t=!1;Et>Number.EPSILON?Jt>Number.EPSILON&&($t=!0):Et<-Number.EPSILON?Jt<-Number.EPSILON&&($t=!0):Math.sign(Dt)===Math.sign(jt)&&($t=!0),$t?(Tt=-Dt,kt=Et,q=Math.sqrt(tt)):(Tt=Et,kt=Dt,q=Math.sqrt(tt/2))}return new Wt(Tt/q,kt/q)}let Y=[];for(let lt=0,Rt=V.length,Ct=Rt-1,Tt=lt+1;lt<Rt;lt++,Ct++,Tt++)Ct===Rt&&(Ct=0),Tt===Rt&&(Tt=0),Y[lt]=z(V[lt],V[Ct],V[Tt]);let $=[],K,X=Y.concat();for(let lt=0,Rt=A;lt<Rt;lt++){let Ct=C[lt];K=[];for(let Tt=0,kt=Ct.length,q=kt-1,Et=Tt+1;Tt<kt;Tt++,q++,Et++)q===kt&&(q=0),Et===kt&&(Et=0),K[Tt]=z(Ct[Tt],Ct[q],Ct[Et]);$.push(K),X=X.concat(K)}let Z;if(x===0)Z=xs.triangulateShape(V,C);else{let lt=[],Rt=[];for(let Ct=0;Ct<x;Ct++){let Tt=Ct/x,kt=p*Math.cos(Tt*Math.PI/2),q=f*Math.sin(Tt*Math.PI/2)+_;for(let Et=0,Dt=V.length;Et<Dt;Et++){let Jt=N(V[Et],Y[Et],q);ut(Jt.x,Jt.y,-kt),Tt===0&&lt.push(Jt)}for(let Et=0,Dt=A;Et<Dt;Et++){let Jt=C[Et];K=$[Et];let jt=[];for(let tt=0,ue=Jt.length;tt<ue;tt++){let $t=N(Jt[tt],K[tt],q);ut($t.x,$t.y,-kt),Tt===0&&jt.push($t)}Tt===0&&Rt.push(jt)}}Z=xs.triangulateShape(lt,Rt)}let Q=Z.length,I=f+_;for(let lt=0;lt<B;lt++){let Rt=u?N(T[lt],X[lt],I):T[lt];y?(g.copy(S.normals[0]).multiplyScalar(Rt.x),E.copy(S.binormals[0]).multiplyScalar(Rt.y),b.copy(v[0]).add(g).add(E),ut(b.x,b.y,b.z)):ut(Rt.x,Rt.y,0)}for(let lt=1;lt<=c;lt++)for(let Rt=0;Rt<B;Rt++){let Ct=u?N(T[Rt],X[Rt],I):T[Rt];y?(g.copy(S.normals[lt]).multiplyScalar(Ct.x),E.copy(S.binormals[lt]).multiplyScalar(Ct.y),b.copy(v[lt]).add(g).add(E),ut(b.x,b.y,b.z)):ut(Ct.x,Ct.y,d/c*lt)}for(let lt=x-1;lt>=0;lt--){let Rt=lt/x,Ct=p*Math.cos(Rt*Math.PI/2),Tt=f*Math.sin(Rt*Math.PI/2)+_;for(let kt=0,q=V.length;kt<q;kt++){let Et=N(V[kt],Y[kt],Tt);ut(Et.x,Et.y,d+Ct)}for(let kt=0,q=C.length;kt<q;kt++){let Et=C[kt];K=$[kt];for(let Dt=0,Jt=Et.length;Dt<Jt;Dt++){let jt=N(Et[Dt],K[Dt],Tt);y?ut(jt.x,jt.y+v[c-1].y,v[c-1].x+Ct):ut(jt.x,jt.y,d+Ct)}}}H(),ct();function H(){let lt=s.length/3;if(u){let Rt=0,Ct=B*Rt;for(let Tt=0;Tt<Q;Tt++){let kt=Z[Tt];gt(kt[2]+Ct,kt[1]+Ct,kt[0]+Ct)}Rt=c+x*2,Ct=B*Rt;for(let Tt=0;Tt<Q;Tt++){let kt=Z[Tt];gt(kt[0]+Ct,kt[1]+Ct,kt[2]+Ct)}}else{for(let Rt=0;Rt<Q;Rt++){let Ct=Z[Rt];gt(Ct[2],Ct[1],Ct[0])}for(let Rt=0;Rt<Q;Rt++){let Ct=Z[Rt];gt(Ct[0]+B*c,Ct[1]+B*c,Ct[2]+B*c)}}n.addGroup(lt,s.length/3-lt,0)}function ct(){let lt=s.length/3,Rt=0;nt(V,Rt),Rt+=V.length;for(let Ct=0,Tt=C.length;Ct<Tt;Ct++){let kt=C[Ct];nt(kt,Rt),Rt+=kt.length}n.addGroup(lt,s.length/3-lt,1)}function nt(lt,Rt){let Ct=lt.length;for(;--Ct>=0;){let Tt=Ct,kt=Ct-1;kt<0&&(kt=lt.length-1);for(let q=0,Et=c+x*2;q<Et;q++){let Dt=B*q,Jt=B*(q+1),jt=Rt+Tt+Dt,tt=Rt+kt+Dt,ue=Rt+kt+Jt,$t=Rt+Tt+Jt;wt(jt,tt,ue,$t)}}}function ut(lt,Rt,Ct){l.push(lt),l.push(Rt),l.push(Ct)}function gt(lt,Rt,Ct){It(lt),It(Rt),It(Ct);let Tt=s.length/3,kt=M.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);yt(kt[0]),yt(kt[1]),yt(kt[2])}function wt(lt,Rt,Ct,Tt){It(lt),It(Rt),It(Tt),It(Rt),It(Ct),It(Tt);let kt=s.length/3,q=M.generateSideWallUV(n,s,kt-6,kt-3,kt-2,kt-1);yt(q[0]),yt(q[1]),yt(q[3]),yt(q[1]),yt(q[2]),yt(q[3])}function It(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function yt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pl[s.type]().fromJSON(s)),new i(n,t.options)}},qg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Wt(r,o),new Wt(a,l),new Wt(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],f=t[s*3+2],_=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Wt(o,1-l),new Wt(h,1-d),new Wt(u,1-f),new Wt(_,1-m)]:[new Wt(a,1-l),new Wt(c,1-d),new Wt(p,1-f),new Wt(x,1-m)]}};function Qg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var An=class i extends yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ti=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,d=t/a,u=e/l,p=[],f=[],_=[],x=[];for(let m=0;m<c;m++){let M=m*u-o;for(let v=0;v<h;v++){let y=v*d-r;f.push(y,-M,0),_.push(0,0,1),x.push(v/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+h*m,y=M+h*(m+1),S=M+1+h*(m+1),E=M+1+h*m;p.push(v,y,E),p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bs=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],d=t,u=(e-t)/s,p=new W,f=new Wt;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}d+=u}for(let _=0;_<s;_++){let x=_*(n+1);for(let m=0;m<n;m++){let M=m+x,v=M,y=M+n+1,S=M+n+2,E=M+1;a.push(v,y,E),a.push(y,S,E)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Se=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new W,u=new W,p=[],f=[],_=[],x=[];for(let m=0;m<=n;m++){let M=[],v=m/n,y=o+v*a,S=t*Math.cos(y),E=Math.sqrt(t*t-S*S),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let R=b/e,T=s+R*r;d.x=-E*Math.cos(T),d.y=S,d.z=E*Math.sin(T),f.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),x.push(R+g,1-v),M.push(h++)}c.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let v=c[m][M+1],y=c[m][M],S=c[m+1][M],E=c[m+1][M+1];(m!==0||o>0)&&p.push(v,y,E),(m!==n-1||l<Math.PI)&&p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],u=new W,p=new W,f=new W;for(let _=0;_<=n;_++){let x=o+_/n*a;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(x))*Math.cos(M),p.y=(t+e*Math.cos(x))*Math.sin(M),p.z=e*Math.sin(x),h.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(p,u).normalize(),c.push(f.x,f.y,f.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,M=(s+1)*(_-1)+x-1,v=(s+1)*(_-1)+x,y=(s+1)*_+x;l.push(m,M,y),l.push(M,v,y)}this.setIndex(l),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Qi=class i extends ye{constructor(t=new Ni(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,h=new Wt,c=new W,d=[],u=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function _(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),M(),m()}function x(v){c=t.getPointAt(v/e,c);let y=o.normals[v],S=o.binormals[v];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,b=Math.sin(g),R=-Math.cos(g);l.x=R*y.x+b*S.x,l.y=R*y.y+b*S.y,l.z=R*y.z+b*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),g=(s+1)*v+y,b=(s+1)*(v-1)+y;f.push(S,E,b),f.push(E,g,b)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)h.x=v/e,h.y=y/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Bi={clone:Cs,merge:_n},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Kg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hr=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pn=class extends Gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ss=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gl=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=t,a=2*e-n;break;case Eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,l=2*n-e;break;case Eh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),_=f*f,x=_*f,m=-u*x+2*u*_-u*f,M=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*f+1,v=(-1-p)*x+(1.5+p)*_+.5*f,y=p*x-p*_;for(let S=0;S!==a;++S)r[S]=m*o[c+S]+M*o[h+S]+v*o[l+S]+y*o[d+S];return r}},_l=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}},Ml=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vl=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let f=(n-e)/(s-e),_=1-f;for(let x=0;x!==a;++x)r[x]=o[h+x]*_+o[l+x]*f;return r}let u=a*2,p=t-1;for(let f=0;f!==a;++f){let _=o[h+f],x=o[l+f],m=p*u+f*2,M=d[m],v=d[m+1],y=t*u+f*2,S=c[y],E=c[y+1],g=n0(n,e,M,S,s);r[f]=Rf(g,_,v,E,x)}return r}};function Rf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Rf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wa(t.settings)&&(n.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wa(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wa(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ig(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){de("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let _=e[d+f];if(_!==e[u+f]||_!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=il;var $i=class extends Fn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=no;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="color";var Sl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var wl=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Ze.slerpFlat(r,0,o,h-a,o,h,l);return r}},Co=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Fn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=no;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],f=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var vh=new oe,Nd=new W,Fd=new W,Io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Za=new W,Ya=new Ze,hi=new W,Po=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ya,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ya,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Za,Ya,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ya,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new W,Dd=new Wt,Ld=new Wt,yn=class extends Po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Ld),e.subVectors(Ld,Dd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ih=class extends Io{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Uo=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ws=class extends Po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends Io{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fo=class extends ur{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Qs=-90,Ks=1,dr=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Qs,Ks,t,e);s.layers=this.layers,this.add(s);let r=new yn(Qs,Ks,t,e);r.layers=this.layers,this.add(r);let o=new yn(Qs,Ks,t,e);o.layers=this.layers,this.add(o);let a=new yn(Qs,Ks,t,e);a.layers=this.layers,this.add(a);let l=new yn(Qs,Ks,t,e);l.layers=this.layers,this.add(l);let h=new yn(Qs,Ks,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Rl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Do=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=i0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function i0(){this._document.hidden===!1&&this.reset()}var eu="\\[\\]\\.:\\/",s0=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",r0="[^"+eu.replace("\\.","")+"]",o0=/((?:WC+[\/:])*)/.source.replace("WC",nu),a0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),h0=new RegExp("^"+o0+a0+l0+c0+"$"),u0=["material","materials","bones","map"],Uh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(t){let e=h0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;de("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Uh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var kd=new oe,Lo=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):de("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,n=[]){return Nh(t,this,n,e),n.sort(Bd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nh(t[s],this,n,e);return n.sort(Bd),n}};function Bd(i,t){return i.distance-t.distance}function Nh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Nh(r[o],t,e,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function iu(i,t,e,n){let s=d0(n);switch(e){case Zh:return i*t;case Ll:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Yh:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case Yo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Gl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case Zl:case Xl:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yl:case qo:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d0(i){switch(i){case Rn:case zh:return{byteLength:1,components:1};case gr:case Gh:case en:return{byteLength:2,components:1};case Fl:case Dl:return{byteLength:2,components:4};case ni:case Nl:case Hn:return{byteLength:4,components:1};case Hh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p0(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,c);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],_=d[p];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let _=d[p];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ex=`#ifdef USE_GRADIENTMAP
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
}`,nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ux=`PhysicalMaterial material;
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
#endif`,dx=`uniform sampler2D dfgLUT;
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
}`,fx=`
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$x=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform float backgroundBlurriness;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,by=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Ly=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,zy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:y0,alphatest_fragment:_0,alphatest_pars_fragment:M0,aomap_fragment:v0,aomap_pars_fragment:b0,batching_pars_vertex:S0,batching_vertex:w0,begin_vertex:E0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:I0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:F0,color_pars_fragment:D0,color_pars_vertex:L0,color_vertex:k0,common:B0,defaultnormal_vertex:O0,displacementmap_pars_vertex:V0,displacementmap_vertex:z0,emissivemap_fragment:G0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:Z0,envmap_fragment:Y0,envmap_common_pars_fragment:X0,envmap_pars_fragment:J0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:ox,envmap_vertex:q0,fog_vertex:Q0,fog_pars_vertex:K0,fog_fragment:$0,fog_pars_fragment:tx,gradientmap_pars_fragment:ex,lightmap_pars_fragment:nx,lights_lambert_fragment:ix,lights_lambert_pars_fragment:sx,lights_pars_begin:rx,lights_toon_fragment:ax,lights_toon_pars_fragment:lx,lights_phong_fragment:cx,lights_phong_pars_fragment:hx,lights_physical_fragment:ux,lights_physical_pars_fragment:dx,lights_fragment_begin:fx,lights_fragment_maps:px,lights_fragment_end:mx,lightprobes_pars_fragment:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:Mx,map_fragment:vx,map_pars_fragment:bx,map_particle_fragment:Sx,map_particle_pars_fragment:wx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Tx,morphinstance_vertex:Ax,morphcolor_vertex:Rx,morphnormal_vertex:Cx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Px,normal_fragment_begin:Ux,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:Dx,normal_vertex:Lx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:zx,opaque_fragment:Gx,packing:Hx,premultiplied_alpha_fragment:Wx,project_vertex:Zx,dithering_fragment:Yx,dithering_pars_fragment:Xx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Qx,shadowmap_vertex:Kx,shadowmask_pars_fragment:$x,skinbase_vertex:ty,skinning_pars_vertex:ey,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:hy,uv_pars_vertex:uy,uv_vertex:dy,worldpos_vertex:fy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:yy,cube_frag:_y,depth_vert:My,depth_frag:vy,distance_vert:by,distance_frag:Sy,equirect_vert:wy,equirect_frag:Ey,linedashed_vert:Ty,linedashed_frag:Ay,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Iy,meshlambert_frag:Py,meshmatcap_vert:Uy,meshmatcap_frag:Ny,meshnormal_vert:Fy,meshnormal_frag:Dy,meshphong_vert:Ly,meshphong_frag:ky,meshphysical_vert:By,meshphysical_frag:Oy,meshtoon_vert:Vy,meshtoon_frag:zy,points_vert:Gy,points_frag:Hy,shadow_vert:Wy,shadow_frag:Zy,sprite_vert:Yy,sprite_frag:Xy},Kt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},gi={basic:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:_n([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:_n([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:_n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:_n([Kt.points,Kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:_n([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:_n([Kt.common,Kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:_n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:_n([Kt.sprite,Kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:_n([Kt.common,Kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:_n([Kt.lights,Kt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};gi.physical={uniforms:_n([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var gc={r:0,b:0,g:0},Jy=new oe,Kf=new ge;Kf.set(-1,0,0,0,1,0,0,0,1);function jy(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,h,c=null,d=0,u=null;function p(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let y=M.backgroundBlurriness>0;v=t.get(v,y)}return v}function f(M){let v=!1,y=p(M);y===null?x(o,a):y&&y.isColor&&(x(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,v){let y=p(v);y&&y.isCubeTexture?(h===void 0&&(h=new le(new Pe(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Cs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Kf),h.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ce,(c!==y||d!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=y,d=y.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new ti(2,2),new an({name:"BackgroundMaterial",uniforms:Cs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,v){M.getRGB(gc,tu(i)),e.buffers.color.setClear(gc.r,gc.g,gc.b,v,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:f,addToRenderList:_,dispose:m}}function qy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(C,L,G,A,V){let N=!1,B=d(C,A,G,L);r!==B&&(r=B,h(r.object)),N=p(C,A,G,V),N&&f(C,A,G,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(C,L,G,A),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function h(C){return i.bindVertexArray(C)}function c(C){return i.deleteVertexArray(C)}function d(C,L,G,A){let V=A.wireframe===!0,N=n[L.id];N===void 0&&(N={},n[L.id]=N);let B=C.isInstancedMesh===!0?C.id:0,z=N[B];z===void 0&&(z={},N[B]=z);let Y=z[G.id];Y===void 0&&(Y={},z[G.id]=Y);let $=Y[V];return $===void 0&&($=u(l()),Y[V]=$),$}function u(C){let L=[],G=[],A=[];for(let V=0;V<e;V++)L[V]=0,G[V]=0,A[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:A,object:C,attributes:{},index:null}}function p(C,L,G,A){let V=r.attributes,N=L.attributes,B=0,z=G.getAttributes();for(let Y in z)if(z[Y].location>=0){let K=V[Y],X=N[Y];if(X===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),K===void 0||K.attribute!==X||X&&K.data!==X.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function f(C,L,G,A){let V={},N=L.attributes,B=0,z=G.getAttributes();for(let Y in z)if(z[Y].location>=0){let K=N[Y];K===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let X={};X.attribute=K,K&&K.data&&(X.data=K.data),V[Y]=X,B++}r.attributes=V,r.attributesNum=B,r.index=A}function _(){let C=r.newAttributes;for(let L=0,G=C.length;L<G;L++)C[L]=0}function x(C){m(C,0)}function m(C,L){let G=r.newAttributes,A=r.enabledAttributes,V=r.attributeDivisors;G[C]=1,A[C]===0&&(i.enableVertexAttribArray(C),A[C]=1),V[C]!==L&&(i.vertexAttribDivisor(C,L),V[C]=L)}function M(){let C=r.newAttributes,L=r.enabledAttributes;for(let G=0,A=L.length;G<A;G++)L[G]!==C[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function v(C,L,G,A,V,N,B){B===!0?i.vertexAttribIPointer(C,L,G,V,N):i.vertexAttribPointer(C,L,G,A,V,N)}function y(C,L,G,A){_();let V=A.attributes,N=G.getAttributes(),B=L.defaultAttributeValues;for(let z in N){let Y=N[z];if(Y.location>=0){let $=V[z];if($===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let K=$.normalized,X=$.itemSize,Z=t.get($);if(Z===void 0)continue;let Q=Z.buffer,I=Z.type,H=Z.bytesPerElement,ct=I===i.INT||I===i.UNSIGNED_INT||$.gpuType===Nl;if($.isInterleavedBufferAttribute){let nt=$.data,ut=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,gt=$.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt,nt.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<Y.locationSize;wt++)x(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let wt=0;wt<Y.locationSize;wt++)v(Y.location+wt,X/Y.locationSize,I,K,ut*H,(gt+X/Y.locationSize*wt)*H,ct)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<Y.locationSize;nt++)m(Y.location+nt,$.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<Y.locationSize;nt++)x(Y.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let nt=0;nt<Y.locationSize;nt++)v(Y.location+nt,X/Y.locationSize,I,K,X*H,X/Y.locationSize*nt*H,ct)}}else if(B!==void 0){let K=B[z];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(Y.location,K);break;case 3:i.vertexAttrib3fv(Y.location,K);break;case 4:i.vertexAttrib4fv(Y.location,K);break;default:i.vertexAttrib1fv(Y.location,K)}}}}M()}function S(){R();for(let C in n){let L=n[C];for(let G in L){let A=L[G];for(let V in A){let N=A[V];for(let B in N)c(N[B].object),delete N[B];delete A[V]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let G in L){let A=L[G];for(let V in A){let N=A[V];for(let B in N)c(N[B].object),delete N[B];delete A[V]}}delete n[C.id]}function g(C){for(let L in n){let G=n[L];for(let A in G){let V=G[A];if(V[C.id]===void 0)continue;let N=V[C.id];for(let B in N)c(N[B].object),delete N[B];delete V[C.id]}}}function b(C){for(let L in n){let G=n[L],A=C.isInstancedMesh===!0?C.id:0,V=G[A];if(V!==void 0){for(let N in V){let B=V[N];for(let z in B)c(B[z].object),delete B[z];delete V[N]}delete G[A],Object.keys(G).length===0&&delete n[L]}}}function R(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function Qy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=h[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ky(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ii&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==Hn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(he("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:E}}function $y(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,_=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||f===null||f.length===0||r&&!x)r?c(null):h();else{let M=r?0:n,v=M*4,y=m.clippingState||null;l.value=y,y=c(f,u,v,p);for(let S=0;S!==v;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,p,f){let _=d!==null?d.length:0,x=null;if(_!==0){if(x=l.value,f!==!0||x===null){let m=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,y=p;v!==_;++v,y+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var ta=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Fi});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=wn),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},If=256,t_=3,e_=20,$f=256,tp=16,n_=3,i_=new W,s_=new Gt,Mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new le(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=i_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(s_));let x=new dr(n,s,c);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(If,bf(t))}_fromTexture(t,e){t.mapping===As||t.mapping===mr?this._setSize(t.image.length===0?If:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pf(t,!1,!1),n=Math.log2(t)-t_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=o_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-n_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/($f*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Pf(i,t,e){return new ta(i,{minFilter:Di,generateMipmaps:t,type:en,colorSpace:io,depthBuffer:e})}function ea(i,t,e){return new an({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:He,blending:Fi,depthTest:!1,depthWrite:!1})}function r_(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$f}u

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
	`)}function o_(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function a_(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function Uf(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function l_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Il||p===Pl)if(t.has(u)){let f=t.get(u).texture;return a(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let _=new ta(f.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",h),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Il||p===Pl,_=p===As||p===mr;if(f||_){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Mr(i)),x=f?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return f&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Mr(i)),x=f?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",c),x.texture):null}}}return u}function a(u,p){return p===Il?u.mapping=As:p===Pl&&(u.mapping=mr),u}function l(u){let p=0,f=6;for(let _=0;_<f;_++)u[_]!==void 0&&p++;return p===f}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function c_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$r("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function c(f){let _=f.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function d(f){let _=f.index,x=f.attributes.position,m=0;if(x===void 0)return;let M=_!==null?_.array.length:x.array.length/3-1,v=x.count>=65535?co:lo,y=new v(Math.ceil(M/3)*6,1),S=y.array;if(_!==null){let g=_.array;m=_.version;for(let b=0,R=0;b<M;b+=3){let T=g[b+0],C=g[b+1],L=g[b+2];S[R++]=T,S[R++]=C,S[R++]=C,S[R++]=L,S[R++]=L,S[R++]=T}}else{m=x.version;for(let g=0,b=0;g<M;g+=3){let R=g+0,T=g+1,C=g+2;S[b++]=R,S[b++]=T,S[b++]=T,S[b++]=C,S[b++]=C,S[b++]=R}}y.version=m;let E=r.get(f);E&&t.remove(E),r.set(f,y)}function u(f){let _=r.get(f);if(_){let x=f.index;x!==null&&_.version<x.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function u_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function h(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function d_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*d),g=new oo(E,y,S,d);g.type=Hn,g.needsUpdate=!0;let b=v*4;for(let T=0;T<d;T++){let C=x[T],L=m[T],G=M[T],A=y*S*4*T;for(let V=0;V<C.count;V++){let N=V*b;p===!0&&(s.fromBufferAttribute(C,V),E[A+N+0]=s.x,E[A+N+1]=s.y,E[A+N+2]=s.z,E[A+N+3]=0),f===!0&&(s.fromBufferAttribute(L,V),E[A+N+4]=s.x,E[A+N+5]=s.y,E[A+N+6]=s.z,E[A+N+7]=0),_===!0&&(s.fromBufferAttribute(G,V),E[A+N+8]=s.x,E[A+N+9]=s.y,E[A+N+10]=s.z,E[A+N+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Wt(y,S)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p_(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var m_={[Oo]:"LINEAR_TONE_MAPPING",[Vo]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[Go]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[Ts]:"CUSTOM_TONE_MAPPING"};function g_(i,t,e,n,s,r){let o=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new ye;c.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new hr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(c,d),p=new ws(-1,1,1,-1,0,1),f=null,_=null,x=!1,m,M=null,v=[],y=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let g=0;g<v.length;g++){let b=v[g];b.setSize&&b.setSize(S,E)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let E=o.width,g=o.height;v.length>0&&a===null&&(a=new je(E,g,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new je(E,g,{type:en,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&h===null&&(h=new Pi(E,g),r===!0&&(h.format=Li,h.type=Rs)),o.dispose(),o.depthTexture=b?h:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(E,g),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(h)}},this.begin=function(S,E){if(x||S.toneMapping===pi&&v.length===0)return!1;if(M=E,E!==null){let g=E.width,b=E.height;(o.width!==g||o.height!==b)&&this.setSize(g,b)}return y===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(S,E){S.toneMapping=m,x=!0;let g=o,b=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(S,b,g,E),T.needsSwap!==!1&&(g=b,b=b===a?l:a))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,d.defines={},ve.getTransfer(f)===Ce&&(d.defines.SRGB_TRANSFER="");let R=m_[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(M),S.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var ep=new En,np=new Pi(1,1),ip=new go(1),sp=new oo,rp=new al,op=new mo,Ff=[],Df=[],Lf=new Float32Array(16),kf=new Float32Array(9),Bf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _c(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),sn(e,n)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),sn(e,n)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Lf.set(n),i.uniformMatrix4fv(this.addr,!1,Lf),sn(e,n)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(np):r=ep,e.setTexture2D(t||r,s)}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(ip):r=op,e.setTextureCube(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function L_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return M_;case 35674:return v_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return D_}}function k_(i,t){i.uniform1fv(this.addr,t)}function B_(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function O_(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G_(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H_(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function Y_(i,t){i.uniform3iv(this.addr,t)}function X_(i,t){i.uniform4iv(this.addr,t)}function J_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function q_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function K_(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mc(np):o=ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $_(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rp,r[o])}function tM(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Mc(ip):o=op;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function eM(i,t,e){let n=this.cache,s=t.length,r=_c(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sp,r[o])}function nM(i){switch(i){case 5126:return k_;case 35664:return B_;case 35665:return O_;case 35666:return V_;case 35674:return z_;case 35675:return G_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return Z_;case 35668:case 35672:return Y_;case 35669:case 35673:return X_;case 5125:return J_;case 36294:return j_;case 36295:return q_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}var ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L_(e.type)}},au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nM(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function iM(i,t,e){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),o=su.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Of(e,h===void 0?new ou(a,i,t):new au(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new lu(a),Of(e,d)),e=d}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);iM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sM=37297,rM=0;function oM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var zf=new ge;function aM(i){ve._getMatrix(zf,ve.workingColorSpace,i);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+oM(i.getShaderSource(t),a)}else return r}function lM(i,t){let e=aM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cM={[Oo]:"Linear",[Vo]:"Reinhard",[zo]:"Cineon",[Go]:"ACESFilmic",[Ho]:"AgX",[Wo]:"Neutral",[Ts]:"Custom"};function hM(i,t){let e=cM[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xc=new W;function uM(){ve.getLuminanceCoefficients(xc);let i=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function fM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $o(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(mM,gM)}function gM(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(xM,yM)}function yM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _M={[ko]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function MM(i){return _M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vM={[mr]:"ENVMAP_MODE_REFRACTION"};function bM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var SM={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":SM[i.combine]||"ENVMAP_BLENDING_NONE"}function EM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=MM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=bM(e),d=wM(e),u=dM(e),p=fM(r),f=s.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($o).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($o).join(`
`),x.length>0&&(x+=`
`)):(_=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),x=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?xe.tonemapping_pars_fragment:"",e.toneMapping!==pi?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),uM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($o).join(`
`)),o=cu(o),o=Hf(o,e),o=Wf(o,e),a=cu(a),a=Hf(a,e),a=Wf(a,e),o=Zf(o),a=Zf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+_+o,v=m+x+a,y=Vf(s,s.VERTEX_SHADER,M),S=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(f,y),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(f)||"",L=s.getShaderInfoLog(y)||"",G=s.getShaderInfoLog(S)||"",A=C.trim(),V=L.trim(),N=G.trim(),B=!0,z=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,S);else{let Y=Gf(s,y,"vertex"),$=Gf(s,S,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+Y+`
`+$)}else A!==""?he("WebGLProgram: Program Info Log:",A):(V===""||N==="")&&(z=!1);z&&(T.diagnostics={runnable:B,programLog:A,vertexShader:{log:V,prefix:_},fragmentShader:{log:N,prefix:x}})}s.deleteShader(y),s.deleteShader(S),g=new _r(s,f),b=pM(s,f)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,sM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rM++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var TM=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uu(t),e.set(t,n)),n}},uu=class{constructor(t){this.id=TM++,this.code=t,this.usedTimes=0}};function AM(i){return i===ns||i===qo||i===Qo}function RM(i,t,e,n,s,r){let o=new sr,a=new hu,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,b,R,T,C,L){let G=T.fog,A=C.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||V,N),z=u[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&he("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let $=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,K=$!==void 0?$.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let Z,Q,I,H;if(z){let Lt=gi[z];Z=Lt.vertexShader,Q=Lt.fragmentShader}else{Z=g.vertexShader,Q=g.fragmentShader;let Lt=a.getVertexShaderStage(g),se=a.getFragmentShaderStage(g);a.update(g,Lt,se),I=Lt.id,H=se.id}let ct=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ut=C.isInstancedMesh===!0,gt=C.isBatchedMesh===!0,wt=!!g.map,It=!!g.matcap,yt=!!B,lt=yt&&B.isPMREMTexture===!0,Rt=!!g.aoMap,Ct=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,kt=!!g.normalMap,q=!!g.displacementMap,Et=!!g.emissiveMap,Dt=!!g.metalnessMap,Jt=!!g.roughnessMap,jt=g.anisotropy>0,tt=g.clearcoat>0,ue=g.diffuseRoughness>0,$t=g.dispersion>0,ce=g.retroreflectivity>0,k=g.iridescence>0,At=g.sheen>0,xt=g.transmission>0,st=jt&&!!g.anisotropyMap,F=tt&&!!g.clearcoatMap,w=tt&&!!g.clearcoatNormalMap,O=tt&&!!g.clearcoatRoughnessMap,j=ue&&!!g.diffuseRoughnessMap,it=k&&!!g.iridescenceMap,ht=k&&!!g.iridescenceThicknessMap,ft=At&&!!g.sheenColorMap,rt=At&&!!g.sheenRoughnessMap,dt=!!g.specularMap,Vt=!!g.specularColorMap,U=!!g.specularIntensityMap,at=xt&&!!g.transmissionMap,ot=xt&&!!g.thicknessMap,Ut=!!g.gradientMap,Bt=!!g.alphaMap,Ht=g.alphaTest>0,J=!!g.alphaHash,Nt=!!g.extensions,_t=pi;g.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(_t=i.toneMapping);let zt=lt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ot={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:Q,defines:g.defines,customVertexShaderID:I,customFragmentShaderID:H,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:gt,batchingColor:gt&&C._colorsTexture!==null,instancing:ut,instancingColor:ut&&C.instanceColor!==null,instancingMorph:ut&&C.morphTexture!==null,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:wt,matcap:It,envMap:yt,envMapMode:yt&&B.mapping,envMapPMREM:lt,envMapMaxLod:lt?zt.length-1:null,envMapSize:lt?zt[0].width:null,aoMap:Rt,lightMap:Ct,bumpMap:Tt,normalMap:kt,displacementMap:q,emissiveMap:Et,normalMapObjectSpace:kt&&g.normalMapType===hf,normalMapTangentSpace:kt&&g.normalMapType===xr,packedNormalMap:kt&&g.normalMapType===xr&&AM(g.normalMap.format),metalnessMap:Dt,roughnessMap:Jt,anisotropy:jt,anisotropyMap:st,clearcoat:tt,clearcoatMap:F,clearcoatNormalMap:w,clearcoatRoughnessMap:O,diffuseRoughness:ue,diffuseRoughnessMap:j,dispersion:$t,retroreflection:ce,iridescence:k,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:At,sheenColorMap:ft,sheenRoughnessMap:rt,specularMap:dt,specularColorMap:Vt,specularIntensityMap:U,transmission:xt,transmissionMap:at,thicknessMap:ot,gradientMap:Ut,opaque:g.transparent===!1&&g.blending===pr&&g.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Ht,alphaHash:J,combine:g.combine,mapUv:wt&&p(g.map.channel),aoMapUv:Rt&&p(g.aoMap.channel),lightMapUv:Ct&&p(g.lightMap.channel),bumpMapUv:Tt&&p(g.bumpMap.channel),normalMapUv:kt&&p(g.normalMap.channel),displacementMapUv:q&&p(g.displacementMap.channel),emissiveMapUv:Et&&p(g.emissiveMap.channel),metalnessMapUv:Dt&&p(g.metalnessMap.channel),roughnessMapUv:Jt&&p(g.roughnessMap.channel),anisotropyMapUv:st&&p(g.anisotropyMap.channel),clearcoatMapUv:F&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(g.sheenRoughnessMap.channel),specularMapUv:dt&&p(g.specularMap.channel),specularColorMapUv:Vt&&p(g.specularColorMap.channel),specularIntensityMapUv:U&&p(g.specularIntensityMap.channel),transmissionMapUv:at&&p(g.transmissionMap.channel),thicknessMapUv:ot&&p(g.thicknessMap.channel),alphaMapUv:Bt&&p(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(kt||jt),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(wt||Bt),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&kt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:X,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:wt&&g.map.isVideoTexture===!0&&ve.getTransfer(g.map.colorSpace)===Ce,decodeVideoTextureEmissive:Et&&g.emissiveMap.isVideoTexture===!0&&ve.getTransfer(g.emissiveMap.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ie,flipSided:g.side===He,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Nt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&g.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)b.push(R),b.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(x(b,g),m(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=u[g.type],R;if(b){let T=gi[b];R=Bi.clone(T.uniforms)}else R=g.uniforms;return R}function v(g,b){let R=c.get(b);return R!==void 0?++R.usedTimes:(R=new EM(i,b,g,s),h.push(R),c.set(b,R)),R}function y(g){if(--g.usedTimes===0){let b=h.indexOf(g);h[b]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function E(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:h,dispose:E}}function CM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function IM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,f,_,x,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=f,M.materialVariant=o(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=x,M.group=m),t++,M}function l(u,p,f,_,x,m,M){M.reversedDepth===!0&&(x=-x);let v=a(u,p,f,_,x,m);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function h(u,p,f,_,x,m){let M=a(u,p,f,_,x,m);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function c(u,p){e.length>1&&e.sort(u||IM),n.length>1&&n.sort(p||Xf),s.length>1&&s.sort(p||Xf)}function d(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function PM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function UM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Gt};break;case"SpotLight":e={position:new W,direction:new W,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function NM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var FM=0;function DM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function LM(i){let t=new UM,e=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new oe,o=new oe;function a(h){let c=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,f=0,_=0,x=0,m=0,M=0,v=0,y=0,S=0,E=0,g=0,b=0,R=0,T=0;h.sort(DM);for(let L=0,G=h.length;L<G;L++){let A=h[L],V=A.color,N=A.intensity,B=A.distance,z=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ns?z=A.shadow.map.texture:z=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=V.r*N,d+=V.g*N,u+=V.b*N;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(A.sh.coefficients[Y],N);T++}else if(A.isSunLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let $=A.shadow,K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=z;let X=$.getViewportCount();for(let Z=0;Z<X;Z++)n.sunShadowMatrix[_+Z]=$.getMatrix(Z),n.sunShadowCascade[_+Z]=$._cascadeData[Z];_+=X,f++}n.sun[p]=Y,p++}else if(A.isDirectionalLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let $=A.shadow,K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=A.shadow.matrix,S++}n.directional[x]=Y,x++}else if(A.isSpotLight){let Y=t.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(V).multiplyScalar(N),Y.distance=B,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,n.spot[M]=Y;let $=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,$.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[M]=$.matrix,A.castShadow){let K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=z,g++}M++}else if(A.isRectAreaLight){let Y=t.get(A);Y.color.copy(V).multiplyScalar(N),Y.halfWidth.set(A.width*.5,0,0),Y.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=Y,v++}else if(A.isPointLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){let $=A.shadow,K=e.get(A);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=A.shadow.matrix,E++}n.point[m]=Y,m++}else if(A.isHemisphereLight){let Y=t.get(A);Y.skyColor.copy(A.color).multiplyScalar(N),Y.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[y]=Y,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==v||C.hemiLength!==y||C.numSunShadows!==f||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==g||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=x,n.spot.length=M,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,C.sunLength=p,C.directionalLength=x,C.pointLength=m,C.spotLength=M,C.rectAreaLength=v,C.hemiLength=y,C.numSunShadows=f,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=g,C.numSpotMaps=b,C.numLightProbes=T,n.version=FM++)}function l(h,c){let d=0,u=0,p=0,f=0,_=0,x=0,m=c.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let y=h[M];if(y.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function jf(i){let t=new LM(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function kM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jf(i),t.set(s,[a])):r>=o.length?(a=new jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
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
}`,VM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],zM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],qf=new oe,Ko=new W,ru=new W;function GM(i,t,e){let n=new ji,s=new Wt,r=new Wt,o=new Oe,a=new gl,l=new xl,h={},c=e.maxTextureSize,d={[es]:He,[He]:es,[Ie]:Ie},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:BM,fragmentShader:OM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ye;f.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(f,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let m=this.type;this.render=function(E,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Cl&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ko);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Fi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=m!==this.type;G&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(V=>V.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,V=E.length;A<V;A++){let N=E[A],B=N.shadow;if(B===void 0){he("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();s.multiply(z),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/z.y),s.y=r.y*z.y,B.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===fr){if(N.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new je(s.x,s.y,{format:ns,type:en,minFilter:wn,magFilter:wn,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new Pi(s.x,s.y,Hn),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else N.isPointLight?(B.map=new ta(s.x),B.map.depthTexture=new go(s.x,ni)):(B.map=new je(s.x,s.y),B.map.depthTexture=new Pi(s.x,s.y,ni)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Ii,this.type===ko?(B.map.depthTexture.compareFunction=Y?Jh:Xh,B.map.depthTexture.minFilter=wn,B.map.depthTexture.magFilter=wn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();N.isPointLight!==!0&&B.updateMatrices(N,b);let K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let X=0;X<$;X++){let Z=B.getCamera(X);if(N.isPointLight){let Q=B.camera,I=B.matrix,H=N.distance||Q.far;H!==Q.far&&(Q.far=H,Q.updateProjectionMatrix()),Ko.setFromMatrixPosition(N.matrixWorld),Q.position.copy(Ko),ru.copy(Q.position),ru.add(VM[X]),Q.up.copy(zM[X]),Q.lookAt(ru),Q.updateMatrixWorld(),I.makeTranslation(-Ko.x,-Ko.y,-Ko.z),qf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qf,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,X),i.clear();else{X===0&&(i.setRenderTarget(B.map),i.clear());let Q=B.getViewport(X);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),L.viewport(o)}n=B.getFrustum(X),y(g,b,Z,N,K,this.type)}B.isPointLightShadow!==!0&&this.type===fr&&M(B,b),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(R,T,C)};function M(E,g){let b=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new je(s.x,s.y,{format:ns,type:en}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,b,p,_,null)}function v(E,g,b,R){let T=null,C=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=T.uuid,G=g.uuid,A=h[L];A===void 0&&(A={},h[L]=A);let V=A[G];V===void 0&&(V=T.clone(),A[G]=V,g.addEventListener("dispose",S)),T=V}if(T.visible=g.visible,T.wireframe=g.wireframe,R===fr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=b}return T}function y(E,g,b,R,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===fr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let A=t.update(E),V=E.material;if(Array.isArray(V)){let N=A.groups;for(let B=0,z=N.length;B<z;B++){let Y=N[B],$=V[Y.materialIndex];if($&&$.visible){let K=v(E,$,R,C);E.onBeforeShadow(i,E,g,b,A,K,Y),i.renderBufferDirect(b,null,A,K,E,Y),E.onAfterShadow(i,E,g,b,A,K,Y)}}}else if(V.visible){let N=v(E,V,R,C);E.onBeforeShadow(i,E,g,b,A,N,null),i.renderBufferDirect(b,null,A,N,E,null),E.onAfterShadow(i,E,g,b,A,N,null)}}let G=E.children;for(let A=0,V=G.length;A<V;A++)y(G[A],g,b,R,T,C)}function S(E){E.target.removeEventListener("dispose",S);for(let b in h){let R=h[b],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function HM(i,t){function e(){let U=!1,at=new Oe,ot=null,Ut=new Oe(0,0,0,0);return{setMask:function(Bt){ot!==Bt&&!U&&(i.colorMask(Bt,Bt,Bt,Bt),ot=Bt)},setLocked:function(Bt){U=Bt},setClear:function(Bt,Ht,J,Nt,_t){_t===!0&&(Bt*=Nt,Ht*=Nt,J*=Nt),at.set(Bt,Ht,J,Nt),Ut.equals(at)===!1&&(i.clearColor(Bt,Ht,J,Nt),Ut.copy(at))},reset:function(){U=!1,ot=null,Ut.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,ot=null,Ut=null,Bt=null;return{setReversed:function(Ht){if(at!==Ht){let J=t.get("EXT_clip_control");Ht?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),at=Ht;let Nt=Bt;Bt=null,this.setClear(Nt)}},getReversed:function(){return at},setTest:function(Ht){Ht?nt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Ht){ot!==Ht&&!U&&(i.depthMask(Ht),ot=Ht)},setFunc:function(Ht){if(at&&(Ht=vf[Ht]),Ut!==Ht){switch(Ht){case ja:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Ht}},setLocked:function(Ht){U=Ht},setClear:function(Ht){Bt!==Ht&&(Bt=Ht,at&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){U=!1,ot=null,Ut=null,Bt=null,at=!1}}}function s(){let U=!1,at=null,ot=null,Ut=null,Bt=null,Ht=null,J=null,Nt=null,_t=null;return{setTest:function(zt){U||(zt?nt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(zt){at!==zt&&!U&&(i.stencilMask(zt),at=zt)},setFunc:function(zt,Ot,Lt){(ot!==zt||Ut!==Ot||Bt!==Lt)&&(i.stencilFunc(zt,Ot,Lt),ot=zt,Ut=Ot,Bt=Lt)},setOp:function(zt,Ot,Lt){(Ht!==zt||J!==Ot||Nt!==Lt)&&(i.stencilOp(zt,Ot,Lt),Ht=zt,J=Ot,Nt=Lt)},setLocked:function(zt){U=zt},setClear:function(zt){_t!==zt&&(i.clearStencil(zt),_t=zt)},reset:function(){U=!1,at=null,ot=null,Ut=null,Bt=null,Ht=null,J=null,Nt=null,_t=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,f=[],_=null,x=!1,m=null,M=null,v=null,y=null,S=null,E=null,g=null,b=new Gt(0,0,0),R=0,T=!1,C=null,L=null,G=null,A=null,V=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=z>=2);let $=null,K={},X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Q=new Oe().fromArray(X),I=new Oe().fromArray(Z);function H(U,at,ot,Ut){let Bt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(U,Ht),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<ot;J++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(at+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ht}let ct={};ct[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(tr),Tt(!1),kt(Dh),nt(i.CULL_FACE),Rt(Fi);function nt(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function ut(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function gt(U,at){return u[U]!==at?(i.bindFramebuffer(U,at),u[U]=at,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function wt(U,at){let ot=f,Ut=!1;if(U){ot=p.get(at),ot===void 0&&(ot=[],p.set(at,ot));let Bt=U.textures;if(ot.length!==Bt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,J=Bt.length;Ht<J;Ht++)ot[Ht]=i.COLOR_ATTACHMENT0+Ht;ot.length=Bt.length,Ut=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(ot)}function It(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let yt={[Es]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};yt[Wd]=i.MIN,yt[Zd]=i.MAX;let lt={[Yd]:i.ZERO,[Xd]:i.ONE,[Jd]:i.SRC_COLOR,[Bh]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[jd]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(U,at,ot,Ut,Bt,Ht,J,Nt,_t,zt){if(U===Fi){x===!0&&(ut(i.BLEND),x=!1);return}if(x===!1&&(nt(i.BLEND),x=!0),U!==zd){if(U!==m||zt!==T){if((M!==Es||S!==Es)&&(i.blendEquation(i.FUNC_ADD),M=Es,S=Es),zt)switch(U){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",U);break}else switch(U){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,g=null,b.set(0,0,0),R=0,m=U,T=zt}return}Bt=Bt||at,Ht=Ht||ot,J=J||Ut,(at!==M||Bt!==S)&&(i.blendEquationSeparate(yt[at],yt[Bt]),M=at,S=Bt),(ot!==v||Ut!==y||Ht!==E||J!==g)&&(i.blendFuncSeparate(lt[ot],lt[Ut],lt[Ht],lt[J]),v=ot,y=Ut,E=Ht,g=J),(Nt.equals(b)===!1||_t!==R)&&(i.blendColor(Nt.r,Nt.g,Nt.b,_t),b.copy(Nt),R=_t),m=U,T=!1}function Ct(U,at){U.side===Ie?ut(i.CULL_FACE):nt(i.CULL_FACE);let ot=U.side===He;at&&(ot=!ot),Tt(ot),U.blending===pr&&U.transparent===!1?Rt(Fi):Rt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ut=U.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function kt(U){U!==Od?(nt(i.CULL_FACE),U!==L&&(U===Dh?i.cullFace(i.BACK):U===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=U}function q(U){U!==G&&(B&&i.lineWidth(U),G=U)}function Et(U,at,ot){U?(nt(i.POLYGON_OFFSET_FILL),(A!==at||V!==ot)&&(A=at,V=ot,o.getReversed()&&(at=-at,ot=-ot),i.polygonOffset(at,ot))):ut(i.POLYGON_OFFSET_FILL)}function Dt(U){U?nt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Jt(U){U===void 0&&(U=i.TEXTURE0+N-1),$!==U&&(i.activeTexture(U),$=U)}function jt(U,at,ot){ot===void 0&&($===null?ot=i.TEXTURE0+N-1:ot=$);let Ut=K[ot];Ut===void 0&&(Ut={type:void 0,texture:void 0},K[ot]=Ut),(Ut.type!==U||Ut.texture!==at)&&($!==ot&&(i.activeTexture(ot),$=ot),i.bindTexture(U,at||ct[U]),Ut.type=U,Ut.texture=at)}function tt(){let U=K[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(U){de("WebGLState:",U)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(U){de("WebGLState:",U)}}function ce(){try{i.texSubImage2D(...arguments)}catch(U){de("WebGLState:",U)}}function k(){try{i.texSubImage3D(...arguments)}catch(U){de("WebGLState:",U)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(U){de("WebGLState:",U)}}function xt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){de("WebGLState:",U)}}function st(){try{i.texStorage2D(...arguments)}catch(U){de("WebGLState:",U)}}function F(){try{i.texStorage3D(...arguments)}catch(U){de("WebGLState:",U)}}function w(){try{i.texImage2D(...arguments)}catch(U){de("WebGLState:",U)}}function O(){try{i.texImage3D(...arguments)}catch(U){de("WebGLState:",U)}}function j(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function it(U,at){d[U]!==at&&(i.pixelStorei(U,at),d[U]=at)}function ht(U){Q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ft(U){I.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),I.copy(U))}function rt(U,at){let ot=h.get(at);ot===void 0&&(ot=new WeakMap,h.set(at,ot));let Ut=ot.get(U);Ut===void 0&&(Ut=i.getUniformBlockIndex(at,U.name),i.uniformBlockBinding(at,Ut,Ut),ot.set(U,Ut))}function dt(U,at,ot){let Bt=h.get(at).get(U);l[Bt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,ot),l[Bt]=ot)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},$=null,K={},u={},l={},p=new WeakMap,f=[],_=null,x=!1,m=null,M=null,v=null,y=null,S=null,E=null,g=null,b=new Gt(0,0,0),R=0,T=!1,C=null,L=null,G=null,A=null,V=null,Q.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:ut,bindFramebuffer:gt,drawBuffers:wt,useProgram:It,setBlending:Rt,setMaterial:Ct,setFlipSided:Tt,setCullFace:kt,setLineWidth:q,setPolygonOffset:Et,setScissorTest:Dt,activeTexture:Jt,bindTexture:jt,unbindTexture:tt,compressedTexImage2D:ue,compressedTexImage3D:$t,texImage2D:w,texImage3D:O,pixelStorei:it,getParameter:j,updateUBOMapping:rt,uniformBlockBinding:dt,texStorage2D:st,texStorage3D:F,texSubImage2D:ce,texSubImage3D:k,compressedTexSubImage2D:At,compressedTexSubImage3D:xt,scissor:ht,viewport:ft,reset:Vt}}function WM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Wt,c=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,_=new FinalizationRegistry(F=>f.delete(F)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,w){return x?new OffscreenCanvas(F,w):ro("canvas")}function M(F,w,O){let j=1,it=st(F);if((it.width>O||it.height>O)&&(j=O/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ht=Math.floor(j*it.width),ft=Math.floor(j*it.height);u===void 0&&(u=m(ht,ft));let rt=w?m(ht,ft):u;return rt.width=ht,rt.height=ft,rt.getContext("2d").drawImage(F,0,0,ht,ft),he("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+ft+")."),rt}else return"data"in F&&he("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),F;return F}function v(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,w,O,j,it,ht=!1){if(F!==null){if(i[F]!==void 0)return i[F];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ft;j&&(ft=t.get("EXT_texture_norm16"),ft||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=w;if(w===i.RED&&(O===i.FLOAT&&(rt=i.R32F),O===i.HALF_FLOAT&&(rt=i.R16F),O===i.UNSIGNED_BYTE&&(rt=i.R8),O===i.UNSIGNED_SHORT&&ft&&(rt=ft.R16_EXT),O===i.SHORT&&ft&&(rt=ft.R16_SNORM_EXT)),w===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(rt=i.R8UI),O===i.UNSIGNED_SHORT&&(rt=i.R16UI),O===i.UNSIGNED_INT&&(rt=i.R32UI),O===i.BYTE&&(rt=i.R8I),O===i.SHORT&&(rt=i.R16I),O===i.INT&&(rt=i.R32I)),w===i.RG&&(O===i.FLOAT&&(rt=i.RG32F),O===i.HALF_FLOAT&&(rt=i.RG16F),O===i.UNSIGNED_BYTE&&(rt=i.RG8),O===i.UNSIGNED_SHORT&&ft&&(rt=ft.RG16_EXT),O===i.SHORT&&ft&&(rt=ft.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(rt=i.RG8UI),O===i.UNSIGNED_SHORT&&(rt=i.RG16UI),O===i.UNSIGNED_INT&&(rt=i.RG32UI),O===i.BYTE&&(rt=i.RG8I),O===i.SHORT&&(rt=i.RG16I),O===i.INT&&(rt=i.RG32I)),w===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),O===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),O===i.UNSIGNED_INT&&(rt=i.RGB32UI),O===i.BYTE&&(rt=i.RGB8I),O===i.SHORT&&(rt=i.RGB16I),O===i.INT&&(rt=i.RGB32I)),w===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),O===i.UNSIGNED_INT&&(rt=i.RGBA32UI),O===i.BYTE&&(rt=i.RGBA8I),O===i.SHORT&&(rt=i.RGBA16I),O===i.INT&&(rt=i.RGBA32I)),w===i.RGB&&(O===i.UNSIGNED_SHORT&&ft&&(rt=ft.RGB16_EXT),O===i.SHORT&&ft&&(rt=ft.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),w===i.RGBA){let dt=ht?so:ve.getTransfer(it);O===i.FLOAT&&(rt=i.RGBA32F),O===i.HALF_FLOAT&&(rt=i.RGBA16F),O===i.UNSIGNED_BYTE&&(rt=dt===Ce?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ft&&(rt=ft.RGBA16_EXT),O===i.SHORT&&ft&&(rt=ft.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function g(F,w){let O;return F?w===null||w===ni||w===Rs?O=i.DEPTH24_STENCIL8:w===Hn?O=i.DEPTH32F_STENCIL8:w===gr&&(O=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ni||w===Rs?O=i.DEPTH_COMPONENT24:w===Hn?O=i.DEPTH_COMPONENT32F:w===gr&&(O=i.DEPTH_COMPONENT16),O}function b(F,w){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==$e&&F.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function R(F){let w=new WeakRef(F);n.get(F).__ref=w,f.add(w),_.register(F,w,w)}function T(F){let w=n.get(F).__ref;w!==void 0&&(f.delete(w),_.unregister(w))}function C(F){G(F.target)}function L(F){A(F.target)}function G(F){F.removeEventListener("dispose",C),T(F),N(F),F.isVideoTexture&&c.delete(F),F.isHTMLTexture&&d.delete(F)}function A(F){F.removeEventListener("dispose",L),T(F),z(F)}function V(){for(let F of f){let w=F.deref();w!==void 0&&(w.isRenderTarget===!0?A(w):G(w))}f.clear(),d.clear()}function N(F){let w=n.get(F);if(w.__webglInit===void 0)return;let O=F.source,j=p.get(O);if(j){let it=j[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(F),Object.keys(j).length===0&&p.delete(O)}n.remove(F)}function B(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let O=F.source,j=p.get(O);delete j[w.__cacheKey],o.memory.textures--}function z(F){let w=n.get(F);w.__depthDisposeCallback&&w.__depthDisposeCallback();let O=F.depthTexture;if(O&&O.renderTarget===F&&G(O),F.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ht=0;ht<w.__webglFramebuffer[it].length;ht++)i.deleteFramebuffer(w.__webglFramebuffer[it][ht]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let j=F.textures;for(let it=0,ht=j.length;it<ht;it++){let ft=n.get(j[it]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(j[it])}n.remove(F)}let Y=0;function $(){Y=0}function K(){return Y}function X(F){Y=F}function Z(){let F=Y;return F>=s.maxTextures&&he("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,F}function Q(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.mipmapsAutoUpdate),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function I(F,w){let O=n.get(F);if(F.isVideoTexture&&At(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&O.__version!==F.version){let j=F.image;if(j===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(O,F,w);return}}else F.isExternalTexture&&(O.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+w)}function H(F,w){let O=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&O.__version!==F.version){Ct(O,F,w);return}else F.isExternalTexture&&(O.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+w)}function ct(F,w){let O=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&O.__version!==F.version){Ct(O,F,w);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+w)}function nt(F,w){let O=n.get(F);if(F.version>0&&O.__version!==F.version){Tt(O,F,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+w)}let ut={[Ji]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},gt={[$e]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},wt={[df]:i.NEVER,[jh]:i.ALWAYS,[ff]:i.LESS,[Xh]:i.LEQUAL,[pf]:i.EQUAL,[Jh]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function It(F,w){if(w.type===Hn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===wn||w.magFilter===Ul||w.magFilter===Zo||w.magFilter===Di||w.minFilter===wn||w.minFilter===Ul||w.minFilter===Zo||w.minFilter===Di)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ut[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ut[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ut[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,gt[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,gt[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==Zo&&w.minFilter!==Di||w.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function yt(F,w){let O=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",C),R(w));let j=w.source,it=p.get(j);it===void 0&&(it={},p.set(j,it));let ht=Q(w);if(ht!==F.__cacheKey){it[ht]===void 0&&(it[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),it[ht].usedTimes++;let ft=it[F.__cacheKey];ft!==void 0&&(it[F.__cacheKey].usedTimes--,ft.usedTimes===0&&B(w)),F.__cacheKey=ht,F.__webglTexture=it[ht].texture}return O}function lt(F,w,O){return Math.floor(Math.floor(F/O)/w)}function Rt(F,w,O,j){let ht=F.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,O,j,w.data);else{ht.sort((U,at)=>U.start-at.start);let ft=0;for(let U=1;U<ht.length;U++){let at=ht[ft],ot=ht[U],Ut=at.start+at.count,Bt=lt(ot.start,w.width,4),Ht=lt(at.start,w.width,4);ot.start<=Ut+1&&Bt===Ht&&lt(ot.start+ot.count-1,w.width,4)===Bt?at.count=Math.max(at.count,ot.start+ot.count-at.start):(++ft,ht[ft]=ot)}ht.length=ft+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let U=0,at=ht.length;U<at;U++){let ot=ht[U],Ut=Math.floor(ot.start/4),Bt=Math.ceil(ot.count/4),Ht=Ut%w.width,J=Math.floor(Ut/w.width),Nt=Bt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,J),e.texSubImage2D(i.TEXTURE_2D,0,Ht,J,Nt,_t,O,j,w.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function Ct(F,w,O){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);let it=yt(F,w),ht=w.source;e.bindTexture(j,F.__webglTexture,i.TEXTURE0+O);let ft=n.get(ht);if(ht.version!==ft.__version||it===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _t=ve.getPrimaries(ve.workingColorSpace),zt=w.colorSpace===ki?null:ve.getPrimaries(w.colorSpace),Ot=w.colorSpace===ki||_t===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let dt=M(w.image,!1,s.maxTextureSize);dt=xt(w,dt);let Vt=r.convert(w.format,w.colorSpace),U=r.convert(w.type),at=E(w.internalFormat,Vt,U,w.normalized,w.colorSpace,w.isVideoTexture);It(j,w);let ot,Ut=w.mipmaps,Bt=w.isVideoTexture!==!0,Ht=ft.__version===void 0||it===!0,J=ht.dataReady,Nt=b(w,dt);if(w.isDepthTexture)at=g(w.format===Li,w.type),Ht&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,at,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,at,dt.width,dt.height,0,Vt,U,null));else if(w.isDataTexture)if(Ut.length>0){Bt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Nt,at,Ut[0].width,Ut[0].height);for(let _t=0,zt=Ut.length;_t<zt;_t++)ot=Ut[_t],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Vt,U,ot.data):e.texImage2D(i.TEXTURE_2D,_t,at,ot.width,ot.height,0,Vt,U,ot.data);w.generateMipmaps=!1}else Bt?(Ht&&e.texStorage2D(i.TEXTURE_2D,Nt,at,dt.width,dt.height),J&&Rt(w,dt,Vt,U)):e.texImage2D(i.TEXTURE_2D,0,at,dt.width,dt.height,0,Vt,U,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Bt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,at,Ut[0].width,Ut[0].height,dt.depth);for(let _t=0,zt=Ut.length;_t<zt;_t++)if(ot=Ut[_t],w.format!==ii)if(Vt!==null)if(Bt){if(J)if(w.layerUpdates.size>0){let Ot=iu(ot.width,ot.height,w.format,w.type);for(let Lt of w.layerUpdates){let se=ot.data.subarray(Lt*Ot/ot.data.BYTES_PER_ELEMENT,(Lt+1)*Ot/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Lt,ot.width,ot.height,1,Vt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,dt.depth,Vt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,at,ot.width,ot.height,dt.depth,0,ot.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,dt.depth,Vt,U,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,at,ot.width,ot.height,dt.depth,0,Vt,U,ot.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Bt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Nt,at,Ut[0].width,Ut[0].height);for(let _t=0,zt=Ut.length;_t<zt;_t++)ot=Ut[_t],w.format!==ii?Vt!==null?Bt?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Vt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,at,ot.width,ot.height,0,ot.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?J&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Vt,U,ot.data):e.texImage2D(i.TEXTURE_2D,_t,at,ot.width,ot.height,0,Vt,U,ot.data)}else if(w.isDataArrayTexture)if(Bt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,at,dt.width,dt.height,dt.depth),J)if(w.layerUpdates.size>0){let _t=iu(dt.width,dt.height,w.format,w.type);for(let zt of w.layerUpdates){let Ot=dt.data.subarray(zt*_t/dt.data.BYTES_PER_ELEMENT,(zt+1)*_t/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,dt.width,dt.height,1,Vt,U,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Vt,U,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,dt.width,dt.height,dt.depth,0,Vt,U,dt.data);else if(w.isData3DTexture)Bt?(Ht&&e.texStorage3D(i.TEXTURE_3D,Nt,at,dt.width,dt.height,dt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Vt,U,dt.data)):e.texImage3D(i.TEXTURE_3D,0,at,dt.width,dt.height,dt.depth,0,Vt,U,dt.data);else if(w.isFramebufferTexture){if(Ht)if(Bt)e.texStorage2D(i.TEXTURE_2D,Nt,at,dt.width,dt.height);else{let _t=dt.width,zt=dt.height;for(let Ot=0;Ot<Nt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,at,_t,zt,0,Vt,U,null),_t>>=1,zt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),dt.parentNode!==_t){_t.appendChild(dt),d.add(w),_t.onpaint=zt=>{let Ot=zt.changedElements;for(let Lt of d)Ot.includes(Lt.image)&&(Lt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let Ot=i.RGBA,Lt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,Lt,se,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Bt&&Ht){let _t=st(Ut[0]);e.texStorage2D(i.TEXTURE_2D,Nt,at,_t.width,_t.height)}for(let _t=0,zt=Ut.length;_t<zt;_t++)ot=Ut[_t],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Vt,U,ot):e.texImage2D(i.TEXTURE_2D,_t,at,Vt,U,ot);w.generateMipmaps=!1}else if(Bt){if(Ht){let _t=st(dt);e.texStorage2D(i.TEXTURE_2D,Nt,at,_t.width,_t.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,U,dt)}else e.texImage2D(i.TEXTURE_2D,0,at,Vt,U,dt);v(w)&&w.mipmapsAutoUpdate===!0&&y(j),ft.__version=ht.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Tt(F,w,O){if(w.image.length!==6)return;let j=yt(F,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+O);let ht=n.get(it);if(it.version!==ht.__version||j===!0){e.activeTexture(i.TEXTURE0+O);let ft=ve.getPrimaries(ve.workingColorSpace),rt=w.colorSpace===ki?null:ve.getPrimaries(w.colorSpace),dt=w.colorSpace===ki||ft===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Vt=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,at=[];for(let Lt=0;Lt<6;Lt++)!Vt&&!U?at[Lt]=M(w.image[Lt],!0,s.maxCubemapSize):at[Lt]=U?w.image[Lt].image:w.image[Lt],at[Lt]=xt(w,at[Lt]);let ot=at[0],Ut=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Ht=E(w.internalFormat,Ut,Bt,w.normalized,w.colorSpace),J=w.isVideoTexture!==!0,Nt=ht.__version===void 0||j===!0,_t=it.dataReady,zt=b(w,ot);It(i.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(Ht=g(w.format===Li,w.type),Nt)if(J)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,ot.width,ot.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ht,ot.width,ot.height,0,Ut,Bt,null)}else if(Vt){J&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ht,ot.width,ot.height);for(let Lt=0;Lt<6;Lt++){Ot=at[Lt].mipmaps;for(let se=0;se<Ot.length;se++){let Ue=Ot[se];w.format!==ii?Ut!==null?J?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,0,0,Ue.width,Ue.height,Ut,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,Ht,Ue.width,Ue.height,0,Ue.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,0,0,Ue.width,Ue.height,Ut,Bt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se,Ht,Ue.width,Ue.height,0,Ut,Bt,Ue.data)}}}else{if(Ot=w.mipmaps,J&&Nt){Ot.length>0&&zt++;let Lt=st(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ht,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(U){J?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,at[Lt].width,at[Lt].height,Ut,Bt,at[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ht,at[Lt].width,at[Lt].height,0,Ut,Bt,at[Lt].data);for(let se=0;se<Ot.length;se++){let Yn=Ot[se].image[Lt].image;J?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,0,0,Yn.width,Yn.height,Ut,Bt,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,Ht,Yn.width,Yn.height,0,Ut,Bt,Yn.data)}}else{J?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ut,Bt,at[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Ht,Ut,Bt,at[Lt]);for(let se=0;se<Ot.length;se++){let Ue=Ot[se];J?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,0,0,Ut,Bt,Ue.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,se+1,Ht,Ut,Bt,Ue.image[Lt])}}}v(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ht.__version=it.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function kt(F,w,O,j,it,ht){let ft=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),dt=E(O.internalFormat,ft,rt,O.normalized,O.colorSpace),Vt=n.get(w),U=n.get(O);if(U.__renderTarget=w,!Vt.__hasExternalTextures){let at=Math.max(1,w.width>>ht),ot=Math.max(1,w.height>>ht);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,dt,at,ot,w.depth,0,ft,rt,null):e.texImage2D(it,ht,dt,at,ot,0,ft,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),k(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,U.__webglTexture,0,ce(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,U.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(F,w,O){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let j=w.depthTexture,it=j&&j.isDepthTexture?j.type:null,ht=g(w.stencilBuffer,it),ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(w),ht,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(w),ht,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,F)}else{let j=w.textures;for(let it=0;it<j.length;it++){let ht=j[it],ft=r.convert(ht.format,ht.colorSpace),rt=r.convert(ht.type),dt=E(ht.internalFormat,ft,rt,ht.normalized,ht.colorSpace);k(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(w),dt,w.width,w.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(w),dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(F,w,O){let j=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let ht=j?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),j?nt(w.depthTexture,0):I(w.depthTexture,0);let ft=it.__webglTexture,rt=ce(w),dt=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Vt=w.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ii)k(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,dt,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,dt,ft,0);else if(w.depthTexture.format===Li)k(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,dt,ft,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,dt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(F){let w=n.get(F),O=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let j=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=j}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)Et(w.__webglFramebuffer[j],F,j);else F.texture.mipmaps.length>0?Et(w.__webglFramebuffer[0],F,0):Et(w.__webglFramebuffer,F,0);else if(O){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),q(w.__webglDepthbuffer[j],F,!1);else{let it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),q(w.__webglDepthbuffer,F,!1);else{let it=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(F,w,O){let j=n.get(F);w!==void 0&&kt(j.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Dt(F)}function jt(F){let w=F.texture,O=n.get(F),j=n.get(w);F.addEventListener("dispose",L),R(F);let it=F.textures,ht=F.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),ht){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let dt=0;dt<w.mipmaps.length;dt++)O.__webglFramebuffer[rt][dt]=i.createFramebuffer()}else O.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)O.__webglFramebuffer[rt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ft)for(let rt=0,dt=it.length;rt<dt;rt++){let Vt=n.get(it[rt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&k(F)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<it.length;rt++){let dt=it[rt];O.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let Vt=r.convert(dt.format,dt.colorSpace),U=r.convert(dt.type),at=E(dt.internalFormat,Vt,U,dt.normalized,dt.colorSpace,F.isXRRenderTarget===!0),ot=ce(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,at,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),q(O.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),It(i.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)kt(O.__webglFramebuffer[rt][dt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt);else kt(O.__webglFramebuffer[rt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);v(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let rt=0,dt=it.length;rt<dt;rt++){let Vt=it[rt],U=n.get(Vt),at=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,U.__webglTexture),It(at,Vt),kt(O.__webglFramebuffer,F,Vt,i.COLOR_ATTACHMENT0+rt,at,0),v(Vt)&&y(at)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(rt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,j.__webglTexture),It(rt,w),w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)kt(O.__webglFramebuffer[dt],F,w,i.COLOR_ATTACHMENT0,rt,dt);else kt(O.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,rt,0);v(w)?y(rt):w.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Dt(F)}function tt(F){let w=F.textures;for(let O=0,j=w.length;O<j;O++){let it=w[O];if(v(it)&&it.mipmapsAutoUpdate===!0){let ht=S(F),ft=n.get(it).__webglTexture;e.bindTexture(ht,ft),y(ht),e.unbindTexture()}}}let ue=[];function $t(F){if(F.samples>0){if(k(F)===!1){let w=F.textures,O=F.width,j=F.height,it=i.COLOR_BUFFER_BIT,ht=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(F),rt=w.length>1;if(rt)for(let Vt=0;Vt<w.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Vt=0;Vt<w.length;Vt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Vt]);let U=n.get(w[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,it,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Vt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ue.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Vt=0;Vt<w.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[Vt]);let U=n.get(w[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ce(F){return Math.min(s.maxSamples,F.samples)}function k(F){let w=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(F){let w=o.render.frame;c.get(F)!==w&&(c.set(F,w),F.update())}function xt(F,w){let O=F.colorSpace,j=F.format,it=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||O!==io&&O!==ki&&(ve.getTransfer(O)===Ce?(j!==ii||it!==Rn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",O)),w}function st(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=$,this.getTextureUnits=K,this.setTextureUnits=X,this.setTexture2D=I,this.setTexture2DArray=H,this.setTexture3D=ct,this.setTextureCube=nt,this.rebindTextures=Jt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=k,this.dispose=V}function ZM(i,t){function e(n,s=ki){let r,o=ve.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===ii)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Yo||n===Xo||n===Jo||n===jo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===zl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Zl||n===Yl||n===Xl||n===Jl||n===qo||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Zl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Ql||n===Kl||n===$l||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===pc||n===Qo||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var YM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XM=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:YM,fragmentShader:XM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,p=null,f=null,_=typeof XRWebGLBinding<"u",x=new du,m={},M=e.getContextAttributes(),v=null,y=null,S=[],E=[],g=new Wt,b=null,R=null,T=new yn;T.viewport=new Oe;let C=new yn;C.viewport=new Oe;let L=[T,C],G=new Rl,A=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let I=S[Q];return I===void 0&&(I=new rr,S[Q]=I),I.getTargetRaySpace()},this.getControllerGrip=function(Q){let I=S[Q];return I===void 0&&(I=new rr,S[Q]=I),I.getGripSpace()},this.getHand=function(Q){let I=S[Q];return I===void 0&&(I=new rr,S[Q]=I),I.getHandSpace()};function N(Q){let I=E.indexOf(Q.inputSource);if(I===-1)return;let H=S[I];H!==void 0&&(H.update(Q.inputSource,Q.frame,h||o),H.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let Q=0;Q<S.length;Q++){let I=E[Q];I!==null&&(E[Q]=null,S[Q].disconnect(I))}A=null,V=null,x.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(v),p=null,u=null,d=null,s=null,y=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ct=null,nt=null;M.depth&&(nt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=M.stencil?Li:Ii,ct=M.stencil?Rs:ni);let ut={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new je(u.textureWidth,u.textureHeight,{format:ii,type:Rn,depthTexture:new Pi(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let H={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new je(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(Q){for(let I=0;I<Q.removed.length;I++){let H=Q.removed[I],ct=E.indexOf(H);ct>=0&&(E[ct]=null,S[ct].disconnect(H))}for(let I=0;I<Q.added.length;I++){let H=Q.added[I],ct=E.indexOf(H);if(ct===-1){for(let ut=0;ut<S.length;ut++)if(ut>=E.length){E.push(H),ct=ut;break}else if(E[ut]===null){E[ut]=H,ct=ut;break}if(ct===-1)break}let nt=S[ct];nt&&nt.connect(H)}}function Y(Q,I){I===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(I.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let I=Q.near,H=Q.far;x.texture!==null&&(x.depthNear>0&&(I=x.depthNear),x.depthFar>0&&(H=x.depthFar)),G.near=C.near=T.near=I,G.far=C.far=T.far=H,(A!==G.near||V!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),A=G.near,V=G.far),G.layers.mask=Q.layers.mask|6,T.layers.mask=G.layers.mask&-5,C.layers.mask=G.layers.mask&-3;let ct=Q.parent,nt=G.cameras;Y(G,ct);for(let ut=0;ut<nt.length;ut++)Y(nt[ut],ct);G.projectionMatrix.copy(T.projectionMatrix),G.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),$(Q,G,ct)};function $(Q,I,H){H===null?Q.matrix.copy(I.matrixWorld):(Q.matrix.copy(H.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(I.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(I.projectionMatrix),Q.projectionMatrixInverse.copy(I.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=sl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(Q){return m[Q]};let K=null;function X(Q,I){if(c=I.getViewerPose(h||o),f=I,c!==null){let H=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ct=!1;H.length!==G.cameras.length&&(G.cameras.length=0,ct=!0);for(let wt=0;wt<H.length;wt++){let It=H[wt],yt=null;if(p!==null)yt=p.getViewport(It);else{let Rt=d.getViewSubImage(u,It);yt=Rt.viewport,wt===0&&(t.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(y))}let lt=L[wt];lt===void 0&&(lt=new yn,lt.layers.enable(wt),lt.viewport=new Oe,L[wt]=lt),lt.matrix.fromArray(It.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(It.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(yt.x,yt.y,yt.width,yt.height),wt===0&&(G.matrix.copy(lt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ct===!0&&G.cameras.push(lt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let wt=d.getDepthInformation(H[0]);wt&&wt.isValid&&wt.texture&&x.init(wt,s.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let wt=0;wt<H.length;wt++){let It=H[wt].camera;if(It){let yt=m[It];yt||(yt=new xo,m[It]=yt);let lt=d.getCameraImage(It);yt.sourceTexture=lt}}}}for(let H=0;H<S.length;H++){let ct=E[H],nt=S[H];ct!==null&&nt!==void 0&&nt.update(ct,I,h||o)}K&&K(Q,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),f=null}let Z=new Qf;Z.setAnimationLoop(X),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}},JM=new oe,ap=new ge;ap.set(-1,0,0,0,1,0,0,0,1);function jM(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,tu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),f(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,M,v):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===He&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===He&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,y=M.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(JM.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ap),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,t,e,n){let s={},r={};function o(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,v){let y=s[M.id];y===void 0&&(f(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",x));let S=v.program;n.updateUBOMapping(M,S);let E=t.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function l(M){let v=i.createBuffer(),y=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function h(M){let v=s[M.id],y=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,g=y.length;E<g;E++){let b=y[E];if(Array.isArray(b))for(let R=0,T=b.length;R<T;R++)c(b[R],E,R,S);else c(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,v,y,S){if(u(M,v,y,S)===!0){let E=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let R=0;R<g.length;R++){let T=g[R],C=_(T,!0);d(T,M.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function d(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function u(M,v,y,S){let E=M.value,g=v+"_"+y;if(Array.isArray(E)){S[g]===void 0&&(S[g]=[]);let b=S[g],R=!1;for(let T=0;T<E.length;T++)p(E[T],b,T)===!0&&(R=!0);return R}return p(E,S,g)}function p(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let S=v[y];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function f(M){let v=M.uniforms,y=0,S=16;for(let g=0,b=v.length;g<b;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let T=0,C=R.length;T<C;T++){let L=R[T],G=Array.isArray(L.value)?L.value:[L.value],A=Array.isArray(v[g])||Array.isArray(L.value),V=y;for(let B=0,z=G.length;B<z;B++){let Y=G[B],$=_(Y,A),K=y%S,X=K%$.boundary,Z=K+X;y+=X,Z!==0&&S-Z<$.storage&&(y+=S-Z),B===0&&(V=y),y+=$.storage}let N=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new N((y-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let E=y%S;return E>0&&(y+=S-E),M.__size=y,M.__cache={},this}function _(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(M){let v=M.target;v.removeEventListener("dispose",x),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var QM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function KM(){return mi===null&&(mi=new ho(QM,16,16,ns,en),mi.name="DFG_LUT",mi.minFilter=wn,mi.magFilter=wn,mi.wrapS=ui,mi.wrapT=ui,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var yc=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=p,x=new Set([Ol,Bl,kl]),m=new Set([Rn,ni,gr,Rs,Fl,Dl]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,E=null,g=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,L=null,G=null,A=null,V=null;this._outputColorSpace=on;let N=0,B=0,z=null,Y=-1,$=null,K=new Oe,X=new Oe,Z=null,Q=new Gt(0),I=0,H=e.width,ct=e.height,nt=1,ut=null,gt=null,wt=new Oe(0,0,H,ct),It=new Oe(0,0,H,ct),yt=!1,lt=new ji,Rt=new ll,Ct=!1,Tt=!1,kt=new oe,q=new W,Et=new Oe,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function jt(){return z===null?nt:1}let tt=n;function ue(D,et){return e.getContext(D,et)}let $t,ce,k,At,xt,st,F,w,O,j,it,ht,ft,rt,dt,Vt,U,at,ot,Ut,Bt,Ht,J;try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),tt===null){let et="webgl2";if(tt=ue(et,D),tt===null)throw ue(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(D){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),de("WebGLRenderer: "+D.message),D}function Nt(){$t=new c_(tt),$t.init(),Bt=new ZM(tt,$t),ce=new Ky(tt,$t,t,Bt),k=new HM(tt,$t),ce.reversedDepthBuffer&&u&&k.buffers.depth.setReversed(!0),G=tt.createFramebuffer(),A=tt.createFramebuffer(),V=tt.createFramebuffer(),At=new d_(tt),xt=new CM,st=new WM(tt,$t,k,xt,ce,Bt,At),F=new l_(T),w=new p0(tt),Ht=new qy(tt,w),O=new h_(tt,w,At,Ht),j=new p_(tt,O,w,Ht,At),at=new f_(tt,ce,st),dt=new $y(xt),it=new RM(T,F,$t,ce,Ht,dt),ht=new jM(T,xt),ft=new PM,rt=new kM($t),U=new jy(T,F,k,j,f,l),Vt=new GM(T,j,ce),J=new qM(tt,At,ce,k),ot=new Qy(tt,$t,At),Ut=new u_(tt,$t,At),At.programs=it.programs,T.capabilities=ce,T.extensions=$t,T.properties=xt,T.renderLists=ft,T.shadowMap=Vt,T.state=k,T.info=At}_!==Rn&&(R=new g_(_,e.width,e.height,a,s,r));let _t=new fu(T,tt);this.xr=_t,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let D=$t.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=$t.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(D){D!==void 0&&(nt=D,this.setSize(H,ct,!1))},this.getSize=function(D){return D.set(H,ct)},this.setSize=function(D,et,St=!0){if(_t.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}H=D,ct=et,e.width=Math.floor(D*nt),e.height=Math.floor(et*nt),St===!0&&(e.style.width=D+"px",e.style.height=et+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,D,et)},this.getDrawingBufferSize=function(D){return D.set(H*nt,ct*nt).floor()},this.setDrawingBufferSize=function(D,et,St){H=D,ct=et,nt=St,e.width=Math.floor(D*St),e.height=Math.floor(et*St),this.setViewport(0,0,D,et)},this.setEffects=function(D){if(_===Rn){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let et=0;et<D.length;et++)if(D[et].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(K)},this.getViewport=function(D){return D.copy(wt)},this.setViewport=function(D,et,St,pt){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,et,St,pt),k.viewport(K.copy(wt).multiplyScalar(jt()).round())},this.getScissor=function(D){return D.copy(It)},this.setScissor=function(D,et,St,pt){D.isVector4?It.set(D.x,D.y,D.z,D.w):It.set(D,et,St,pt),k.scissor(X.copy(It).multiplyScalar(jt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(D){k.setScissorTest(yt=D)},this.setOpaqueSort=function(D){ut=D},this.setTransparentSort=function(D){gt=D},this.getClearColor=function(D){return D.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(D=!0,et=!0,St=!0){let pt=0;if(D){let mt=!1;if(z!==null){let Yt=z.texture.format;mt=x.has(Yt)}if(mt){let Yt=z.texture.type,ne=m.has(Yt),Xt=U.getClearColor(),Qt=U.getClearAlpha(),ie=Xt.r,pe=Xt.g,Me=Xt.b;ne?(M[0]=ie,M[1]=pe,M[2]=Me,M[3]=Qt,tt.clearBufferuiv(tt.COLOR,0,M)):(v[0]=ie,v[1]=pe,v[2]=Me,v[3]=Qt,tt.clearBufferiv(tt.COLOR,0,v))}else pt|=tt.COLOR_BUFFER_BIT}et&&(pt|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(pt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pt!==0&&tt.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),L=D},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),U.dispose(),ft.dispose(),rt.dispose(),st.dispose(),xt.dispose(),F.dispose(),j.dispose(),O.dispose(),Ht.dispose(),J.dispose(),it.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ls),_t.removeEventListener("sessionend",Vr),Xn.stop()};function zt(D){D.preventDefault(),Qh("WebGLRenderer: Context Lost."),C=!0}function Ot(){Qh("WebGLRenderer: Context Restored."),C=!1;let D=At.autoReset,et=Vt.enabled,St=Vt.autoUpdate,pt=Vt.needsUpdate,mt=Vt.type;Nt(),At.autoReset=D,Vt.enabled=et,Vt.autoUpdate=St,Vt.needsUpdate=pt,Vt.type=mt}function Lt(D){de("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function se(D){let et=D.target;et.removeEventListener("dispose",se),Ue(et)}function Ue(D){Yn(D),xt.remove(D)}function Yn(D){let et=xt.get(D).programs;et!==void 0&&(et.forEach(function(St){it.releaseProgram(St)}),D.isShaderMaterial&&it.releaseShaderCache(D))}this.renderBufferDirect=function(D,et,St,pt,mt,Yt){et===null&&(et=Dt);let ne=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Xt=ya(D,et,St,pt,mt);k.setMaterial(pt,ne);let Qt=St.index,ie=1;if(pt.wireframe===!0){if(Qt=O.getWireframeAttribute(St),Qt===void 0)return;ie=2}let pe=St.drawRange,Me=St.attributes.position,ee=pe.start*ie,P=(pe.start+pe.count)*ie;Yt!==null&&(ee=Math.max(ee,Yt.start*ie),P=Math.min(P,(Yt.start+Yt.count)*ie)),Qt!==null?(ee=Math.max(ee,0),P=Math.min(P,Qt.count)):Me!=null&&(ee=Math.max(ee,0),P=Math.min(P,Me.count));let Mt=P-ee;if(Mt<0||Mt===1/0)return;Ht.setup(mt,pt,Xt,St,Qt);let Pt,vt=ot;if(Qt!==null&&(Pt=w.get(Qt),vt=Ut,vt.setIndex(Pt)),mt.isMesh)pt.wireframe===!0?(k.setLineWidth(pt.wireframeLinewidth*jt()),vt.setMode(tt.LINES)):vt.setMode(tt.TRIANGLES);else if(mt.isLine){let Zt=pt.linewidth;Zt===void 0&&(Zt=1),k.setLineWidth(Zt*jt()),mt.isLineSegments?vt.setMode(tt.LINES):mt.isLineLoop?vt.setMode(tt.LINE_LOOP):vt.setMode(tt.LINE_STRIP)}else mt.isPoints?vt.setMode(tt.POINTS):mt.isSprite&&vt.setMode(tt.TRIANGLES);if(mt.isBatchedMesh)if($t.get("WEBGL_multi_draw"))vt.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let Zt=mt._multiDrawStarts,bt=mt._multiDrawCounts,qt=mt._multiDrawCount,ae=Qt?w.get(Qt).bytesPerElement:1,Ee=xt.get(pt).currentProgram.getUniforms();for(let me=0;me<qt;me++)Ee.setValue(tt,"_gl_DrawID",me),vt.render(Zt[me]/ae,bt[me])}else if(mt.isInstancedMesh)vt.renderInstances(ee,Mt,mt.count);else if(St.isInstancedBufferGeometry){let Zt=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,bt=Math.min(St.instanceCount,Zt);vt.renderInstances(ee,Mt,bt)}else vt.render(ee,Mt)};function kr(D,et,St,pt){L!==null&&D.isNodeMaterial&&L.setObject(pt,D),Ct===!0&&dt.setState(D,St,!1),D.transparent===!0&&D.side===Ie&&D.forceSinglePass===!1?(D.side=He,D.needsUpdate=!0,ci(D,et,pt),D.side=es,D.needsUpdate=!0,ci(D,et,pt),D.side=Ie):ci(D,et,pt)}this.compile=function(D,et,St=null){St===null&&(St=D),L!==null&&L.renderStart(D,et,St),E=rt.get(St),E.init(et),b.push(E),St.traverseVisible(function(mt){mt.isLight&&mt.layers.test(et.layers)&&(E.pushLight(mt),mt.castShadow&&E.pushShadow(mt))}),D!==St&&D.traverseVisible(function(mt){mt.isLight&&mt.layers.test(et.layers)&&(E.pushLight(mt),mt.castShadow&&E.pushShadow(mt))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,Ct=dt.init(this.clippingPlanes,Tt),Ct===!0&&dt.setGlobalState(this.clippingPlanes,et),L!==null&&Vt.render(E.state.shadowsArray,St,et);let pt=new Set;return D.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Yt=mt.material;if(Yt)if(Array.isArray(Yt))for(let ne=0;ne<Yt.length;ne++){let Xt=Yt[ne];kr(Xt,St,et,mt),pt.add(Xt)}else kr(Yt,St,et,mt),pt.add(Yt)}),E=b.pop(),L!==null&&L.renderEnd(),pt},this.compileAsync=function(D,et,St=null){let pt=this.compile(D,et,St);return new Promise(mt=>{function Yt(){if(pt.forEach(function(ne){let Qt=xt.get(ne).currentProgram;(Qt===void 0||Qt.isReady())&&pt.delete(ne)}),pt.size===0){mt(D);return}setTimeout(Yt,10)}$t.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let Br=null;function Or(D){Br&&Br(D)}function Ls(){Xn.stop()}function Vr(){Xn.start()}let Xn=new Qf;Xn.setAnimationLoop(Or),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(D){Br=D,_t.setAnimationLoop(D),D===null?Xn.stop():Xn.start()},_t.addEventListener("sessionstart",Ls),_t.addEventListener("sessionend",Vr),this.render=function(D,et){if(et!==void 0&&et.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(D,et);let St=_t.enabled===!0&&_t.isPresenting===!0,pt=R!==null&&(z===null||St)&&R.begin(T,z);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(et),et=_t.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,et,z),E=rt.get(D,b.length),E.init(et),E.state.textureUnits=st.getTextureUnits(),b.push(E),kt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?Rt.setFromArrayCamera(et):lt.setFromProjectionMatrix(kt,Vn,et.reversedDepth),Tt=this.localClippingEnabled,Ct=dt.init(this.clippingPlanes,Tt),S=ft.get(D,g.length),S.init(),g.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let ne=T.xr.getDepthSensingMesh();ne!==null&&Bn(ne,et,-1/0,T.sortObjects)}Bn(D,et,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(ut,gt),Jt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Jt&&U.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&dt.beginShadows();let mt=E.state.shadowsArray;if(Vt.render(mt,D,et),Ct===!0&&dt.endShadows(),(pt&&R.hasRenderPass())===!1){let ne=S.opaque,Xt=S.transmissive;if(E.setupLights(),et.isArrayCamera){let Qt=et.cameras;if(Xt.length>0)for(let ie=0,pe=Qt.length;ie<pe;ie++){let Me=Qt[ie];ks(ne,Xt,D,Me)}Jt&&U.render(D);for(let ie=0,pe=Qt.length;ie<pe;ie++){let Me=Qt[ie];Mi(S,D,Me,Me.viewport)}}else Xt.length>0&&ks(ne,Xt,D,et),Jt&&U.render(D),Mi(S,D,et)}z!==null&&B===0&&(st.updateMultisampleRenderTarget(z),st.updateRenderTargetMipmap(z)),pt&&R.end(T),D.isScene===!0&&D.onAfterRender(T,D,et),Ht.resetDefaultState(),Y=-1,$=null,b.pop(),b.length>0?(E=b[b.length-1],st.setTextureUnits(E.state.textureUnits),Ct===!0&&dt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,L!==null&&L.renderEnd()};function Bn(D,et,St,pt){if(D.visible===!1)return;if(D.layers.test(et.layers)){if(D.isGroup)St=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(et);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let ne=et.isArrayCamera?Rt:lt;if(!D.frustumCulled||D.intersectsFrustum(ne)){pt&&Et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(kt);let Xt=j.update(D),Qt=D.material;Qt.visible&&S.push(D,Xt,Qt,St,Et.z,null,et)}}else if(D.isMesh||D.isLine||D.isPoints){let ne=et.isArrayCamera?Rt:lt;if(!D.frustumCulled||D.intersectsFrustum(ne)){let Xt=j.update(D),Qt=D.material;if(pt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Et.copy(D.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Et.copy(Xt.boundingSphere.center)),Et.applyMatrix4(D.matrixWorld).applyMatrix4(kt)),Array.isArray(Qt)){let ie=Xt.groups;for(let pe=0,Me=ie.length;pe<Me;pe++){let ee=ie[pe],P=Qt[ee.materialIndex];P&&P.visible&&S.push(D,Xt,P,St,Et.z,ee,et)}}else Qt.visible&&S.push(D,Xt,Qt,St,Et.z,null,et)}}}let Yt=D.children;for(let ne=0,Xt=Yt.length;ne<Xt;ne++)Bn(Yt[ne],et,St,pt)}function Mi(D,et,St,pt){let{opaque:mt,transmissive:Yt,transparent:ne}=D;E.setupLightsView(St),Ct===!0&&dt.setGlobalState(T.clippingPlanes,St),pt&&k.viewport(K.copy(pt)),mt.length>0&&Xe(mt,et,St),Yt.length>0&&Xe(Yt,et,St),ne.length>0&&Xe(ne,et,St),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function ks(D,et,St,pt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[pt.id]===void 0){let ee=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[pt.id]=new je(1,1,{generateMipmaps:!0,type:ee?en:Rn,minFilter:Di,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Yt=E.state.transmissionRenderTarget[pt.id],ne=pt.viewport||K;Yt.setSize(ne.z*T.transmissionResolutionScale,ne.w*T.transmissionResolutionScale);let Xt=T.getRenderTarget(),Qt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Yt),T.getClearColor(Q),I=T.getClearAlpha(),I<1&&T.setClearColor(16777215,.5),T.clear(),Jt&&U.render(St);let pe=T.toneMapping;T.toneMapping=pi;let Me=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),E.setupLightsView(pt),Ct===!0&&dt.setGlobalState(T.clippingPlanes,pt),Xe(D,St,pt),st.updateMultisampleRenderTarget(Yt),st.updateRenderTargetMipmap(Yt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let P=0,Mt=et.length;P<Mt;P++){let Pt=et[P],{object:vt,geometry:Zt,material:bt,group:qt}=Pt;if(bt.side===Ie&&vt.layers.test(pt.layers)){let ae=bt.side;bt.side=He,bt.needsUpdate=!0,Bs(vt,St,pt,Zt,bt,qt),bt.side=ae,bt.needsUpdate=!0,ee=!0}}ee===!0&&(st.updateMultisampleRenderTarget(Yt),st.updateRenderTargetMipmap(Yt))}T.setRenderTarget(Xt,Qt,ie),T.setClearColor(Q,I),Me!==void 0&&(pt.viewport=Me),T.toneMapping=pe}function Xe(D,et,St){let pt=et.isScene===!0?et.overrideMaterial:null;for(let mt=0,Yt=D.length;mt<Yt;mt++){let ne=D[mt],{object:Xt,geometry:Qt,group:ie}=ne,pe=ne.material;pe.allowOverride===!0&&pt!==null&&(pe=pt),Xt.layers.test(St.layers)&&Bs(Xt,et,St,Qt,pe,ie)}}function Bs(D,et,St,pt,mt,Yt){L!==null&&mt.isNodeMaterial&&L.setObject(D,mt),D.onBeforeRender(T,et,St,pt,mt,Yt),D.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),mt.onBeforeRender(T,et,St,pt,D,Yt),mt.transparent===!0&&mt.side===Ie&&mt.forceSinglePass===!1?(mt.side=He,mt.needsUpdate=!0,T.renderBufferDirect(St,et,pt,mt,D,Yt),mt.side=es,mt.needsUpdate=!0,T.renderBufferDirect(St,et,pt,mt,D,Yt),mt.side=Ie):T.renderBufferDirect(St,et,pt,mt,D,Yt),D.onAfterRender(T,et,St,pt,mt,Yt)}function hs(D){let et=0;for(let St of D)St.texture!==null&&et++;return et}function ci(D,et,St){et.isScene!==!0&&(et=Dt);let pt=xt.get(D),mt=E.state.lights,Yt=E.state.shadowsArray,ne=mt.state.version,Xt=it.getParameters(D,mt.state,Yt,et,St,E.state.lightProbeGridArray),Qt=it.getProgramCacheKey(Xt),ie=pt.programs;pt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?et.environment:null,pt.fog=et.fog;let pe=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;pt.envMap=F.get(D.envMap||pt.environment,pe),pt.envMapRotation=pt.environment!==null&&D.envMap===null?et.environmentRotation:D.envMapRotation,ie===void 0&&(D.addEventListener("dispose",se),ie=new Map,pt.programs=ie,pt.programVariants=new Map);let Me=ie.get(Qt);if(Me!==void 0){if(pt.currentProgram===Me&&pt.lightsStateVersion===ne)return xa(D,Xt),Me}else Xt.uniforms=it.getUniforms(D),L!==null&&D.isNodeMaterial&&L.build(D,St,Xt),D.onBeforeCompile(Xt,T),Me=it.acquireProgram(Xt,Qt),ie.set(Qt,Me),pt.uniforms=Xt.uniforms;let ee=pt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=dt.uniform),xa(D,Xt),pt.needsLights=bi(D),pt.lightsStateVersion=ne,pt.needsLights&&(ee.ambientLightColor.value=mt.state.ambient,ee.lightProbe.value=mt.state.probe,ee.sunLights.value=mt.state.sun,ee.sunLightShadows.value=mt.state.sunShadow,ee.directionalLights.value=mt.state.directional,ee.directionalLightShadows.value=mt.state.directionalShadow,ee.spotLights.value=mt.state.spot,ee.spotLightShadows.value=mt.state.spotShadow,ee.rectAreaLights.value=mt.state.rectArea,ee.ltc_1.value=mt.state.rectAreaLTC1,ee.ltc_2.value=mt.state.rectAreaLTC2,ee.pointLights.value=mt.state.point,ee.pointLightShadows.value=mt.state.pointShadow,ee.hemisphereLights.value=mt.state.hemi,ee.sunShadowMatrix.value=mt.state.sunShadowMatrix,ee.sunShadowCascade.value=mt.state.sunShadowCascade,ee.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ee.spotLightMatrix.value=mt.state.spotLightMatrix,ee.spotLightMap.value=mt.state.spotLightMap,ee.pointShadowMatrix.value=mt.state.pointShadowMatrix),pt.numLightProbeGrids=hs(E.state.lightProbeGridArray),pt.currentProgram=Me,pt.uniformsList=null,Me}function zr(D,et,St,pt,mt){let Yt=xt.get(D),ne=Yt.currentProgram.id+","+pt+","+mt,Xt=Yt.programVariants.get(ne);return Xt===void 0?(Xt=ci(D,et,St),Yt.programVariants.set(ne,Xt)):(Yt.currentProgram=Xt,Yt.uniformsList=null,Yt.outputColorSpace=pt,Yt.toneMapping=mt),Xt}function us(D){if(D.uniformsList===null){let et=D.currentProgram.getUniforms();D.uniformsList=_r.seqWithValue(et.seq,D.uniforms)}return D.uniformsList}function xa(D,et){let St=xt.get(D);St.outputColorSpace=et.outputColorSpace,St.batching=et.batching,St.batchingColor=et.batchingColor,St.instancing=et.instancing,St.instancingColor=et.instancingColor,St.instancingMorph=et.instancingMorph,St.skinning=et.skinning,St.morphTargets=et.morphTargets,St.morphNormals=et.morphNormals,St.morphColors=et.morphColors,St.morphTargetsCount=et.morphTargetsCount,St.numClippingPlanes=et.numClippingPlanes,St.numIntersection=et.numClipIntersection,St.vertexAlphas=et.vertexAlphas,St.vertexTangents=et.vertexTangents,St.toneMapping=et.toneMapping}function ya(D,et,St,pt,mt){et.isScene!==!0&&(et=Dt),st.resetTextureUnits();let Yt=et.fog,ne=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?et.environment:null,Xt=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ve.workingColorSpace,Qt=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,ie=F.get(pt.envMap||ne,Qt),pe=pt.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Me=!!St.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),ee=!!St.morphAttributes.position,P=!!St.morphAttributes.normal,Mt=!!St.morphAttributes.color,Pt=pi;pt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let vt=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,Zt=vt!==void 0?vt.length:0,bt=xt.get(pt),qt=E.state.lights;if(Ct===!0&&(Tt===!0||D!==$)){let Fe=D===$&&pt.id===Y;dt.setState(pt,D,Fe)}let ae=!1,Ee=!1;pt.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==qt.state.version||mt.isBatchedMesh&&bt.batching===!1||!mt.isBatchedMesh&&bt.batching===!0||mt.isBatchedMesh&&bt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&bt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&bt.instancing===!1||!mt.isInstancedMesh&&bt.instancing===!0||mt.isSkinnedMesh&&bt.skinning===!1||!mt.isSkinnedMesh&&bt.skinning===!0||mt.isInstancedMesh&&bt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&bt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&bt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&bt.instancingMorph===!1&&mt.morphTexture!==null||bt.envMap!==ie||pt.fog===!0&&bt.fog!==Yt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==dt.numPlanes||bt.numIntersection!==dt.numIntersection)||bt.vertexAlphas!==pe||bt.vertexTangents!==Me||bt.morphTargets!==ee||bt.morphNormals!==P||bt.morphColors!==Mt||bt.morphTargetsCount!==Zt||bt.numLightProbeGrids!==hs(E.state.lightProbeGridArray)?ae=!0:(bt.outputColorSpace!==Xt||bt.toneMapping!==Pt)&&(Ee=!0):(ae=!0,bt.__version=pt.version);let me=bt.currentProgram;(ae===!0||Ee===!0)&&(me=Ee===!0?zr(pt,et,mt,Xt,Pt):ci(pt,et,mt),L&&pt.isNodeMaterial&&L.onUpdateProgram(pt,me,bt));let Re=!1,Ne=!1,bn=!1,_e=me.getUniforms(),ze=bt.uniforms;if(k.useProgram(me.program)&&(Re=!0,Ne=!0,bn=!0),pt.id!==Y&&(Y=pt.id,Ne=!0),Re||$!==D){k.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),_e.setValue(tt,"projectionMatrix",D.projectionMatrix),_e.setValue(tt,"viewMatrix",D.matrixWorldInverse);let We=_e.map.cameraPosition;We!==void 0&&We.setValue(tt,q.setFromMatrixPosition(D.matrixWorld)),ce.logarithmicDepthBuffer&&_e.setValue(tt,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&_e.setValue(tt,"isOrthographic",D.isOrthographicCamera===!0),$!==D&&($=D,Ne=!0,bn=!0)}if(bt.needsLights&&(qt.state.sunShadowMap.length>0&&_e.setValue(tt,"sunShadowMap",qt.state.sunShadowMap,st),qt.state.directionalShadowMap.length>0&&_e.setValue(tt,"directionalShadowMap",qt.state.directionalShadowMap,st),qt.state.spotShadowMap.length>0&&_e.setValue(tt,"spotShadowMap",qt.state.spotShadowMap,st),qt.state.pointShadowMap.length>0&&_e.setValue(tt,"pointShadowMap",qt.state.pointShadowMap,st)),mt.isSkinnedMesh){_e.setOptional(tt,mt,"bindMatrix"),_e.setOptional(tt,mt,"bindMatrixInverse");let Fe=mt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(tt,"boneTexture",Fe.boneTexture,st))}mt.isBatchedMesh&&(_e.setOptional(tt,mt,"batchingTexture"),_e.setValue(tt,"batchingTexture",mt._matricesTexture,st),_e.setOptional(tt,mt,"batchingIdTexture"),_e.setValue(tt,"batchingIdTexture",mt._indirectTexture,st),_e.setOptional(tt,mt,"batchingColorTexture"),mt._colorsTexture!==null&&_e.setValue(tt,"batchingColorTexture",mt._colorsTexture,st));let Sn=St.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&at.update(mt,St,me),(Ne||bt.receiveShadow!==mt.receiveShadow)&&(bt.receiveShadow=mt.receiveShadow,_e.setValue(tt,"receiveShadow",mt.receiveShadow)),(pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&et.environment!==null&&(ze.envMapIntensity.value=et.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=KM()),Ne){if(_e.setValue(tt,"toneMappingExposure",T.toneMappingExposure),bt.needsLights&&vi(ze,bn),Yt&&pt.fog===!0&&ht.refreshFogUniforms(ze,Yt),ht.refreshMaterialUniforms(ze,pt,nt,ct,E.state.transmissionRenderTarget[D.id]),bt.needsLights&&bt.numLightProbeGrids>0){let Fe=y,We=0;for(let mn of E.state.lightProbeGridArray)mn.texture!==null&&(Fe.textures[We]=mn.texture,Fe.min[We]=mn.boundingBox.min,Fe.max[We]=mn.boundingBox.max,Fe.resolution[We]=mn.resolution,We++);for(let mn in Fe)Fe[mn].length=We;ze.probesSH.value=Fe.textures,ze.probesMin.value=Fe.min,ze.probesMax.value=Fe.max,ze.probesResolution.value=Fe.resolution}_r.upload(tt,us(bt),ze,st)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(_r.upload(tt,us(bt),ze,st),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&_e.setValue(tt,"center",mt.center),_e.setValue(tt,"modelViewMatrix",mt.modelViewMatrix),_e.setValue(tt,"normalMatrix",mt.normalMatrix),_e.setValue(tt,"modelMatrix",mt.matrixWorld),pt.uniformsGroups!==void 0){let Fe=pt.uniformsGroups;for(let We=0,mn=Fe.length;We<mn;We++){let Gr=Fe[We];J.update(Gr,me),J.bind(Gr,me)}}return me}function vi(D,et){D.ambientLightColor.needsUpdate=et,D.lightProbe.needsUpdate=et,D.sunLights.needsUpdate=et,D.sunLightShadows.needsUpdate=et,D.directionalLights.needsUpdate=et,D.directionalLightShadows.needsUpdate=et,D.pointLights.needsUpdate=et,D.pointLightShadows.needsUpdate=et,D.spotLights.needsUpdate=et,D.spotLightShadows.needsUpdate=et,D.rectAreaLights.needsUpdate=et,D.hemisphereLights.needsUpdate=et}function bi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(D,et,St){let pt=xt.get(D);pt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),xt.get(D.texture).__webglTexture=et,xt.get(D.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:St,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,et){let St=xt.get(D);St.__webglFramebuffer=et,St.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(D,et=0,St=0){z=D,N=et,B=St;let pt=null,mt=!1,Yt=!1;if(D){let Xt=xt.get(D);if(Xt.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(tt.FRAMEBUFFER,Xt.__webglFramebuffer),K.copy(D.viewport),X.copy(D.scissor),Z=D.scissorTest,k.viewport(K),k.scissor(X),k.setScissorTest(Z),Y=-1;return}else if(Xt.__webglFramebuffer===void 0)st.setupRenderTarget(D);else if(Xt.__hasExternalTextures)st.rebindTextures(D,xt.get(D.texture).__webglTexture,xt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let pe=D.depthTexture;if(Xt.__boundDepthTexture!==pe){if(pe!==null&&xt.has(pe)&&(D.width!==pe.image.width||D.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(D)}}let Qt=D.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Yt=!0);let ie=xt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ie[et])?pt=ie[et][St]:pt=ie[et],mt=!0):D.samples>0&&st.useMultisampledRTT(D)===!1?pt=xt.get(D).__webglMultisampledFramebuffer:Array.isArray(ie)?pt=ie[St]:pt=ie,K.copy(D.viewport),X.copy(D.scissor),Z=D.scissorTest}else K.copy(wt).multiplyScalar(nt).floor(),X.copy(It).multiplyScalar(nt).floor(),Z=yt;if(St!==0&&(pt=G),k.bindFramebuffer(tt.FRAMEBUFFER,pt)&&k.drawBuffers(D,pt),k.viewport(K),k.scissor(X),k.setScissorTest(Z),mt){let Xt=xt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+et,Xt.__webglTexture,St)}else if(Yt){let Xt=et;for(let Qt=0;Qt<D.textures.length;Qt++){let ie=xt.get(D.textures[Qt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,St,Xt)}}else if(D!==null&&St!==0){let Xt=xt.get(D.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Xt.__webglTexture,St)}Y=-1};function _a(D){let et=xt.get(D);return(et.__readFormat!==D.format||et.__readType!==D.type)&&(et.__readFormat=D.format,et.__readType=D.type,et.__formatReadable=ce.textureFormatReadable(D.format),et.__typeReadable=ce.textureTypeReadable(D.type)),et}this.readRenderTargetPixels=function(D,et,St,pt,mt,Yt,ne,Xt=0){if(!(D&&D.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){k.bindFramebuffer(tt.FRAMEBUFFER,Qt);try{let ie=D.textures[Xt],pe=ie.format,Me=ie.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Xt);let ee=_a(ie);if(ee.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=D.width-pt&&St>=0&&St<=D.height-mt&&tt.readPixels(et,St,pt,mt,Bt.convert(pe),Bt.convert(Me),Yt)}finally{let ie=z!==null?xt.get(z).__webglFramebuffer:null;k.bindFramebuffer(tt.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(D,et,St,pt,mt,Yt,ne,Xt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(et>=0&&et<=D.width-pt&&St>=0&&St<=D.height-mt){k.bindFramebuffer(tt.FRAMEBUFFER,Qt);let ie=D.textures[Xt],pe=ie.format,Me=ie.type;D.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Xt);let ee=_a(ie);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let P=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,P),tt.bufferData(tt.PIXEL_PACK_BUFFER,Yt.byteLength,tt.STREAM_READ),tt.readPixels(et,St,pt,mt,Bt.convert(pe),Bt.convert(Me),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let Mt=z!==null?xt.get(z).__webglFramebuffer:null;k.bindFramebuffer(tt.FRAMEBUFFER,Mt);let Pt=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await Mf(tt,Pt,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,P),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Yt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(P),tt.deleteSync(Pt),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,et=null,St=0){let pt=Math.pow(2,-St),mt=Math.floor(D.image.width*pt),Yt=Math.floor(D.image.height*pt),ne=et!==null?et.x:0,Xt=et!==null?et.y:0;st.setTexture2D(D,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,St,0,0,ne,Xt,mt,Yt),k.unbindTexture()},this.copyTextureToTexture=function(D,et,St=null,pt=null,mt=0,Yt=0){let ne,Xt,Qt,ie,pe,Me,ee,P,Mt,Pt=D.isCompressedTexture?D.mipmaps[Yt]:D.image;if(St!==null)ne=St.max.x-St.min.x,Xt=St.max.y-St.min.y,Qt=St.isBox3?St.max.z-St.min.z:1,ie=St.min.x,pe=St.min.y,Me=St.isBox3?St.min.z:0;else{let _e=Math.pow(2,-mt);ne=Math.floor(Pt.width*_e),Xt=Math.floor(Pt.height*_e),D.isDataArrayTexture?Qt=Pt.depth:D.isData3DTexture?Qt=Math.floor(Pt.depth*_e):Qt=1,ie=0,pe=0,Me=0}pt!==null?(ee=pt.x,P=pt.y,Mt=pt.z):(ee=0,P=0,Mt=0);let vt=Bt.convert(et.format),Zt=Bt.convert(et.type),bt;et.isData3DTexture?(st.setTexture3D(et,0),bt=tt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(st.setTexture2DArray(et,0),bt=tt.TEXTURE_2D_ARRAY):(st.setTexture2D(et,0),bt=tt.TEXTURE_2D),k.activeTexture(tt.TEXTURE0),k.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,et.flipY),k.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),k.pixelStorei(tt.UNPACK_ALIGNMENT,et.unpackAlignment);let qt=k.getParameter(tt.UNPACK_ROW_LENGTH),ae=k.getParameter(tt.UNPACK_IMAGE_HEIGHT),Ee=k.getParameter(tt.UNPACK_SKIP_PIXELS),me=k.getParameter(tt.UNPACK_SKIP_ROWS),Re=k.getParameter(tt.UNPACK_SKIP_IMAGES);k.pixelStorei(tt.UNPACK_ROW_LENGTH,Pt.width),k.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Pt.height),k.pixelStorei(tt.UNPACK_SKIP_PIXELS,ie),k.pixelStorei(tt.UNPACK_SKIP_ROWS,pe),k.pixelStorei(tt.UNPACK_SKIP_IMAGES,Me);let Ne=D.isDataArrayTexture||D.isData3DTexture,bn=et.isDataArrayTexture||et.isData3DTexture;if(D.isDepthTexture){let _e=xt.get(D),ze=xt.get(et),Sn=xt.get(_e.__renderTarget),Fe=xt.get(ze.__renderTarget);k.bindFramebuffer(tt.READ_FRAMEBUFFER,Sn.__webglFramebuffer),k.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let We=0;We<Qt;We++)Ne&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,xt.get(D).__webglTexture,mt,Me+We),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,xt.get(et).__webglTexture,Yt,Mt+We)),tt.blitFramebuffer(ie,pe,ie+ne,pe+Xt,ee,P,ee+ne,P+Xt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);k.bindFramebuffer(tt.READ_FRAMEBUFFER,null),k.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(mt!==0||D.isRenderTargetTexture||xt.has(D)){let _e=xt.get(D),ze=xt.get(et);k.bindFramebuffer(tt.READ_FRAMEBUFFER,A),k.bindFramebuffer(tt.DRAW_FRAMEBUFFER,V);for(let Sn=0;Sn<Qt;Sn++)Ne?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,_e.__webglTexture,mt,Me+Sn):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,_e.__webglTexture,mt),bn?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ze.__webglTexture,Yt,Mt+Sn):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ze.__webglTexture,Yt),mt!==0?tt.blitFramebuffer(ie,pe,ie+ne,pe+Xt,ee,P,ee+ne,P+Xt,tt.COLOR_BUFFER_BIT,tt.NEAREST):bn?tt.copyTexSubImage3D(bt,Yt,ee,P,Mt+Sn,ie,pe,ne,Xt):tt.copyTexSubImage2D(bt,Yt,ee,P,ie,pe,ne,Xt);k.bindFramebuffer(tt.READ_FRAMEBUFFER,null),k.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else bn?D.isDataTexture||D.isData3DTexture?tt.texSubImage3D(bt,Yt,ee,P,Mt,ne,Xt,Qt,vt,Zt,Pt.data):et.isCompressedArrayTexture?tt.compressedTexSubImage3D(bt,Yt,ee,P,Mt,ne,Xt,Qt,vt,Pt.data):tt.texSubImage3D(bt,Yt,ee,P,Mt,ne,Xt,Qt,vt,Zt,Pt):D.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Yt,ee,P,ne,Xt,vt,Zt,Pt.data):D.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Yt,ee,P,Pt.width,Pt.height,vt,Pt.data):tt.texSubImage2D(tt.TEXTURE_2D,Yt,ee,P,ne,Xt,vt,Zt,Pt);k.pixelStorei(tt.UNPACK_ROW_LENGTH,qt),k.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(tt.UNPACK_SKIP_PIXELS,Ee),k.pixelStorei(tt.UNPACK_SKIP_ROWS,me),k.pixelStorei(tt.UNPACK_SKIP_IMAGES,Re),Yt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&tt.generateMipmap(bt),k.unbindTexture()},this.initRenderTarget=function(D){xt.get(D).__webglFramebuffer===void 0&&st.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?st.setTextureCube(D,0):D.isData3DTexture?st.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?st.setTexture2DArray(D,0):st.setTexture2D(D,0),k.unbindTexture()},this.resetState=function(){N=0,B=0,z=null,k.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$M=new ws(-1,1,1,-1,0,1),pu=class extends ye{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},t1=new pu,is=class{constructor(t){this._mesh=new le(t1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$M)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vc=class extends Dn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof an?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Bi.clone(t.uniforms),this.material=new an({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new is(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var na=class extends Dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Wt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vc(br),this.copyPass.material.blending=Fi,this.timer=new Do}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}na!==void 0&&(o instanceof na?n=!0:o instanceof bc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wc=class extends Dn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var lp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Sr=class i extends Dn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new je(r,o,{type:en,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new je(r,o,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=lp;this.highPassUniforms=Bi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Bi.clone(br.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:br.vertexShader,fragmentShader:br.fragmentShader,premultipliedAlpha:!0,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Te,this._fsQuad=new is(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new an({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sr.BlurDirectionX=new Wt(1,0);Sr.BlurDirectionY=new Wt(0,1);var ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ec=class extends Dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Bi.clone(ia.uniforms),this.material=new hr({name:ia.name,uniforms:this.uniforms,vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ts&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mu={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},e1=/swiftshader|llvmpipe|softpipe|software|basic render/i,cp=({gpu:i="",phone:t=!1}={})=>e1.test(i)?"plain":t?"light":"full";function hp(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var sa=null;function up(){if(sa!=null)return sa;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return sa="";let t=i.getExtension("WEBGL_debug_renderer_info");return sa=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),sa}var gu={matte:i=>new Le({color:i,roughness:.85,metalness:0}),metal:i=>new Le({color:i,roughness:.28,metalness:.9}),glass:i=>new Le({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new Te({color:i})};function n1(i){let t=new Se(50,32,24),e=t.getAttribute("position"),n=[],s=new Gt,r=new W,o=new Gt("#cfd8ea"),a=new Gt("#5b6478"),l=new Gt("#14161c"),h=new Gt("#fff2dc"),c=[new W(.6,.55,.55).normalize(),new W(-.8,.3,-.2).normalize()];for(let _=0;_<e.count;_++){r.fromBufferAttribute(e,_).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let x of c)s.lerp(h,Math.max(0,r.dot(x)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new te(n,3));let d=new ys,u=new le(t,new Te({vertexColors:!0,side:He}));d.add(u);let p=new Mr(i),f=p.fromScene(d,.02);return p.dispose(),t.dispose(),u.material.dispose(),f}function dp({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=n1(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=Cl,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let h=l.reduce((d,u)=>Math.max(d,u.distanceTo(a)),1)*1.4+2,c=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,h*2),c.left=c.bottom=-h,c.right=c.top=h,c.near=.1,c.far=h*4,c.updateProjectionMatrix(),t.traverse(d=>{!d.isMesh||!d.material.isMeshStandardMaterial||(d.receiveShadow=!0,d.castShadow=!d.userData.backdrop&&!d.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function fp(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new Kn(s),a=new fe(new ti(1,1).rotateX(-Math.PI/2),new Te({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new oe,h=new W;return i.forEach((c,d)=>a.setMatrixAt(d,l.makeRotationY(c.a||0).scale(h.set(c.w*e,1,c.d*e)).setPosition(c.x,t,c.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var i1=250,s1=.7,r1=1.5,pp=i=>!!i&&i.visible!==!1&&(!i.transparent||i.opacity>=s1);function mp(i,t,e=()=>performance.now()){let n=new Lo,s=new W,r=new W,o=[],a=new Map,l="",h=0,c=()=>{let u=[],p=f=>{if(!(!f.visible||f.userData.backdrop)){f.isMesh&&(Array.isArray(f.material)?f.material.some(pp):pp(f.material))&&u.push(f);for(let _ of f.children)p(_)}};return p(i),u},d=null;return function(p,f=0){let _=t.matrixWorld.elements.join(","),x=e();(_!==l||x-h>=i1)&&(l=_,h=x,a.clear(),d=null);let m=p[0]+","+p[1]+","+p[2];if(a.has(m))return a.get(m);if(!d){i.updateMatrixWorld(),d=c();for(let y of d)y.isInstancedMesh&&y.userData.boundsAt!==y.instanceMatrix.version&&(y.boundingSphere=null,y.userData.boundsAt=y.instanceMatrix.version)}s.setFromMatrixPosition(t.matrixWorld),r.set(p[0],p[1],p[2]).sub(s);let M=r.length()-Math.max(.2,f*r1),v=!1;if(M>t.near){n.set(s,r.normalize()),n.near=t.near,n.far=M;for(let y of d)if(o.length=0,y.raycast(n,o),o.length){v=!0;break}}return a.set(m,v),v}}var ra=50,gp=9,o1=1.12;xe.tonemapping_pars_fragment=xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function Tc(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:h=2.2,around:c=1,watch:d=a==null,clock:u=()=>performance.now()}={}){let p=a||cp({gpu:up(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),f=mu[p],_=[],x=d,m=new yc({antialias:f.samples>0});m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),m.setClearColor(new Gt(t.bg)),i.appendChild(m.domElement),r&&(m.toneMapping=Ts);let M=new ys;e&&(M.fog=new ao(new Gt(t.bg),e[0],e[1]));let v=new yn(ra,1,.1,400);M.add(new Fo(16777215,l?s*.35:s));let y=new No(16777215,h);n==="camera"?(y.position.set(-.5,.9,.45),v.add(y),v.add(y.target),y.target.position.set(0,0,-1),M.add(v)):(y.position.set(20,30,25),M.add(y));let S=l?dp({renderer:m,scene:M,sun:y,size:f.shadows,around:c}):null;function E(){let I=i.clientWidth||300,H=i.clientHeight||300;m.setSize(I,H),g&&(g.setPixelRatio(m.getPixelRatio()),g.setSize(I,H)),v.aspect=I/H,v.updateProjectionMatrix()}let g=null;r&&(g=new Sc(m,new je(1,1,{type:en,samples:f.samples})),g.addPass(new wc(M,v)),g.addPass(new Sr(new Wt(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),g.addPass(new Ec)),E();function b(I){if(p=I,f=mu[p],m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),y.shadow.map?.dispose(),y.shadow.map=null,f.shadows?y.shadow.mapSize.set(f.shadows,f.shadows):m.shadowMap.enabled&&(m.shadowMap.enabled=!1,M.traverse(H=>{H.material&&(H.material.needsUpdate=!0)})),g)for(let H of[g.renderTarget1,g.renderTarget2])H.samples=f.samples,H.dispose();E()}let R=new W,T=new W,C=new zn,L=new W,G=new oe,A=new W,V=1,N="",B=[0,0],z=()=>{let I=0;return M.traverse(H=>{(H.isMesh||H.isLine||H.isPoints)&&!H.userData.backdrop&&(I+=1+(H.isInstancedMesh?H.count:0)+(H.geometry&&H.geometry.attributes.position?H.geometry.attributes.position.count:0))}),I},Y=o?0:.02,$=o?1:.98,K=I=>{I.sort((ct,nt)=>ct-nt);let H=I.length;return(I[Math.floor(H*Y)]+I[Math.min(H-1,Math.floor(H*$))])/2};function X(){M.updateMatrixWorld(!0);let I=[];return M.traverse(H=>{if(!(!(H.isMesh||H.isLine||H.isPoints)||H.userData.backdrop)){if(H.isInstancedMesh)for(let ct=0;ct<H.count;ct++)H.getMatrixAt(ct,G),I.push(L.setFromMatrixPosition(G).applyMatrix4(H.matrixWorld).clone());else if(C.makeEmpty().expandByObject(H),!C.isEmpty())for(let ct=0;ct<8;ct++)I.push(A.set(ct&1?C.max.x:C.min.x,ct&2?C.max.y:C.min.y,ct&4?C.max.z:C.min.z).clone())}}),I.filter(H=>Number.isFinite(H.x+H.y+H.z))}function Z({dist:I,yaw:H,pitch:ct,long:nt=!1,room:ut,fill:gt=.92,also:wt=[],keep:It=[]}){let yt=X().concat(wt.map(w=>new W(w[0],w[1],w[2])));if(N=z(),B=[0,0],V=1,!yt.length)return R.set(0,0,0),0;R.set(K(yt.map(w=>w.x)),K(yt.map(w=>w.y)),K(yt.map(w=>w.z)));let lt=m.domElement.clientWidth||1,Rt=m.domElement.clientHeight||1,Ct=ut?ut.top:0,Tt=ut?ut.bottom:Rt,kt=Math.max(.3*Rt,Tt-Ct),q=Math.sin(H),Et=Math.cos(H),Dt=Math.sin(ct),Jt=Math.cos(ct),jt=yt.concat(It.map(w=>new W(w[0],w[1],w[2]))).map(w=>{let O=w.x-R.x,j=w.y-R.y,it=w.z-R.z;return[O*q*Jt+j*Dt+it*Et*Jt,O*Et-it*q,-O*q*Dt+j*Jt-it*Et*Dt]}),tt=nt?gp:ra,ue=Math.tan(tt*Math.PI/360),$t=Math.tan(ra*Math.PI/360)/ue,ce=w=>{let O=w.slice(yt.length),j=w.slice(0,yt.length).sort((dt,Vt)=>dt-Vt),it=j[Math.floor(j.length*Y)],ht=j[Math.min(j.length-1,Math.floor(j.length*$))],[ft,rt]=j[j.length-1]-j[0]<=(ht-it)*o1?[j[0],j[j.length-1]]:[it,ht];return[Math.min(ft,...O),Math.max(rt,...O)]},k=w=>{let O=w*$t,j=[],it=[];for(let[ht,ft,rt]of jt){let dt=O-ht;if(dt<=v.near)return null;j.push(ft/(dt*ue*(lt/Rt))),it.push(rt/(dt*ue))}return{x:ce(j),y:ce(it)}},At=w=>!!w&&w.x[1]-w.x[0]<=2*gt&&w.y[1]-w.y[0]<=2*gt*kt/Rt,xt=0,st=1;for(;!At(k(st))&&st<1e7;)st*=2;for(let w=0;w<30;w++){let O=(xt+st)/2;At(k(O))?st=O:xt=O}let F=k(st);return F?(S?.cover(R,yt),V=st/I,B=[(F.x[0]+F.x[1])/2*(lt/2),(1-(F.y[0]+F.y[1])/2)/2*Rt-(Ct+kt/2)],(F.x[1]-F.x[0])/2*((F.y[1]-F.y[0])/2)*(Rt/kt)):0}let Q=null;return{kinds:gu,material:(I,H)=>gu[I](H),contact:fp,get quality(){return p},behind:mp(M,v),renderer:m,scene:M,camera:v,resize:E,canvas:m.domElement,fit:Z,changed:()=>z()!==N,centre:R,aim:()=>({x:(m.domElement.clientWidth||1)/2-B[0],y:(m.domElement.clientHeight||1)/2-B[1]}),extent(){v.updateMatrixWorld();let I=m.domElement.clientWidth,H=m.domElement.clientHeight,ct=[],nt=[];for(let lt of X())lt.applyMatrix4(v.matrixWorldInverse),!(-lt.z<=v.near)&&(lt.applyMatrix4(v.projectionMatrix),ct.push((lt.x+1)/2*I),nt.push((1-lt.y)/2*H));if(!ct.length)return null;let ut=(lt,Rt)=>(lt.sort((Ct,Tt)=>Ct-Tt),[lt[Math.floor(lt.length*Y)],lt[Math.min(lt.length-1,Math.floor(lt.length*$))]].map(Ct=>Math.max(0,Math.min(Rt,Ct)))),[gt,wt]=ut(ct,I),[It,yt]=ut(nt,H);return{left:gt,top:It,right:wt,bottom:yt,width:I,height:H}},orbit(I,H,ct,nt,ut=!1){let gt=V,wt=ct*gt,It=ut?gp:ra,yt=wt*(Math.tan(ra*Math.PI/360)/Math.tan(It*Math.PI/360)),lt=yt-wt,Rt=Math.max(400,yt*3),Ct=m.domElement.clientWidth||1,Tt=m.domElement.clientHeight||1,kt=v.view;(v.fov!==It||v.far!==Rt||!kt||kt.offsetX!==B[0]||kt.offsetY!==B[1]||kt.fullWidth!==Ct||kt.fullHeight!==Tt)&&(v.fov=It,v.far=Rt,v.setViewOffset(Ct,Tt,B[0],B[1],Ct,Tt));let q=nt?(T.set(R.x+nt.x*wt,R.y,R.z+nt.z*wt),T):R;e&&(M.fog.near=e[0]*gt+lt,M.fog.far=e[1]*gt+lt),v.position.set(q.x+Math.sin(I)*Math.cos(H)*yt,q.y+Math.sin(H)*yt,q.z+Math.cos(I)*Math.cos(H)*yt),v.lookAt(q),Q&&Q.position.copy(v.position),v.updateMatrixWorld()},sky({top:I,haze:H,stars:ct=0,starColor:nt="#ffffff"}){Q&&(M.remove(Q),Q.traverse(Ct=>{Ct.geometry&&(Ct.geometry.dispose(),Ct.material.dispose())}));let ut=300,gt=new Se(ut,24,16),wt=gt.getAttribute("position"),It=[],yt=new Gt(H),lt=new Gt(I),Rt=new Gt;for(let Ct=0;Ct<wt.count;Ct++){let Tt=Math.max(0,Math.min(1,wt.getY(Ct)/ut/.5));Rt.copy(yt).lerp(lt,Tt*Tt*(3-2*Tt)),It.push(Rt.r,Rt.g,Rt.b)}if(gt.setAttribute("color",new te(It,3)),Q=new le(gt,new Te({vertexColors:!0,side:He,fog:!1,depthTest:!1,depthWrite:!1})),Q.renderOrder=-10,Q.frustumCulled=!1,Q.userData.backdrop=!0,ct>0){let Ct=[];for(let kt=0;kt<ct;kt++){let q=kt*2654435761%6283/1e3,Et=.12+kt*40503%1e3/1e3*.85,Dt=Math.sqrt(1-Et*Et);Ct.push(Math.cos(q)*Dt*ut*.98,Et*ut*.98,Math.sin(q)*Dt*ut*.98)}let Tt=new Ms(new ye().setAttribute("position",new te(Ct,3)),new qi({color:nt,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Tt.renderOrder=-9,Tt.frustumCulled=!1,Tt.userData.backdrop=!0,Q.add(Tt)}M.add(Q),Q.position.copy(v.position),m.setClearColor(yt),e&&M.fog.color.copy(yt)},render(){let I=x&&p!=="plain",H=I?u():0;if(g&&M.children.some(nt=>nt.isMesh||nt.isPoints||nt.isLine||nt.isGroup)?g.render():m.render(M,v),!I||(m.getContext().finish(),_.push(u()-H),_.length<20))return;let ct=hp(p,_);ct===p?x=!1:(_.length=0,b(ct),this.render())},cost(){let I=m.info;I.autoReset=!1,I.reset();let H=performance.now();this.render(),m.getContext().finish();let ct={calls:I.render.calls,triangles:I.render.triangles,ms:performance.now()-H};return I.autoReset=!0,ct},snapshot(){return this.render(),m.domElement.toDataURL("image/png")},dispose(){M.traverse(I=>{I.geometry&&I.geometry.dispose(),I.material&&I.material.dispose(),I.isInstancedMesh&&I.dispose()}),g&&g.dispose(),S?.dispose(),m.dispose(),m.domElement.remove()}}}var a1=Math.log(1.08)/100;function l1(i){let t=i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?400:1)*(i.ctrlKey?10:1);return Math.exp(Math.max(-100,Math.min(100,t))*a1)}function xp(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:d}){let u=i.canvas,p={yaw:t,pitch:e,dist:n,x:0,z:0},f=new Map,_=1.55,x=.75,m=l?{pitch:e,yaw:t}:{pitch:_,yaw:0},M={pitch:e},v=!1,y=!l,S=!1,E=null,g=0;u.style.touchAction="none";let b=N=>Math.max(s,Math.min(r,N)),R=N=>Math.max(o,Math.min(a,N)),T=N=>Math.max(-.7,Math.min(.7,N)),C=()=>2*Math.tan(25*Math.PI/180)/(u.clientHeight||300),L=(N,B)=>{let z=C();p.x=T(p.x-(Math.cos(p.yaw)*N+Math.sin(p.yaw)*B)*z),p.z=T(p.z+(Math.sin(p.yaw)*N-Math.cos(p.yaw)*B)*z)},G=()=>{let[N,B]=[...f.values()];return Math.hypot(N.x-B.x,N.y-B.y)},A={pointerdown(N){f.set(N.pointerId,{x:N.clientX,y:N.clientY});try{u.setPointerCapture(N.pointerId)}catch{}f.size===1?(S=!1,E={x:N.clientX,y:N.clientY}):(S=!0,g=G())},pointermove(N){let B=f.get(N.pointerId);if(!B){N.pointerType==="mouse"&&d&&d(N.clientX,N.clientY);return}let z=N.clientX-B.x,Y=N.clientY-B.y;if(B.x=N.clientX,B.y=N.clientY,f.size===2){let $=G();g>0&&$>0&&(p.dist=b(p.dist*g/$),v=!0,h()),g=$;return}!S&&Math.hypot(N.clientX-E.x,N.clientY-E.y)>(N.pointerType==="touch"?10:3)&&(S=!0),S&&(v=!0,y?(p.yaw-=z*.008,p.pitch=R(p.pitch+Y*.008)):L(z,Y),h())},pointerup(N){f.delete(N.pointerId)&&!S&&!f.size&&!N.button&&c&&c(N.clientX,N.clientY)},pointercancel(N){f.delete(N.pointerId)},wheel(N){N.preventDefault(),v=!0;let B=p.dist;p.dist=b(B*l1(N)),!y&&p.dist!==B&&V(N,B),h()}},V=(N,B)=>{let z=u.getBoundingClientRect(),Y=i.aim(),$=N.clientX-z.left-Y.x,K=N.clientY-z.top-Y.y,X=B/p.dist,Z=(X-1)*C(),Q=p.x*X+(Math.cos(p.yaw)*$+Math.sin(p.yaw)*K)*Z,I=p.z*X+(-Math.sin(p.yaw)*$+Math.cos(p.yaw)*K)*Z;p.x=T(Q),p.z=T(I)};for(let[N,B]of Object.entries(A))u.addEventListener(N,B,{passive:N!=="wheel"});return{get yaw(){return p.yaw},get pitch(){return p.pitch},get dist(){return p.dist},get x(){return p.x},get z(){return p.z},rest:()=>y?{yaw:t,pitch:l?R(x):M.pitch,long:!1}:{...m,long:!l},open(N){M.pitch=N==null?e:R(N),!v&&y&&!l&&(p.pitch=M.pitch)},set(N){Object.assign(p,N),p.dist=b(p.dist),p.pitch=y?R(p.pitch):m.pitch,p.x=T(p.x),p.z=T(p.z),h()},get tilted(){return y},tilt(N=!y){return y=!!N,y?l?p.pitch=R(x):(v=!1,Object.assign(p,{yaw:t,pitch:M.pitch,x:0,z:0})):Object.assign(p,m),h(),y},apply(){i.orbit(p.yaw,p.pitch,p.dist,p,!l&&!y)},dispose(){for(let[N,B]of Object.entries(A))u.removeEventListener(N,B)}}}var oa=new W;function wr(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;oa.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-oa.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return oa.applyMatrix4(e.projectionMatrix),{x:(oa.x+1)/2*n,y:(1-oa.y)/2*s,depth:r,px:o/r}}function yp(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let d of t){let u=wr(i,d.at);if(!u)continue;let p=Math.hypot(u.x-e,u.y-n),f=d.r*u.px;p<=f&&d.under?u.depth<l&&(l=u.depth,a=d.key):p<=f?u.depth<o&&(o=u.depth,r=d.key):p-f<=s&&p-f<c&&(c=p-f,h=d.key)}return r||a||h}var aa=(i,t)=>(Object.assign(i.style,t),i),Er=12,c1="0.35";function xu(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(N,B,z)=>{let Y=document.createElement(N);return aa(Y,B),(z||r).appendChild(Y),Y},r=aa(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",margin:"0 auto",maxWidth:"640px",boxSizing:"border-box",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let d=s("div",{position:"absolute",inset:"0"});d.className="vgv-labels";let u=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});u.className="vgv-rings";let p=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});p.className="vgv-controls";let f=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});f.className="vgv-tip",r.appendChild(h);let _=40,x=24;function m(N,{label:B,title:z,run:Y,off:$},K){let X=s("button",Object.assign({pointerEvents:$?"none":"auto",cursor:"pointer",minHeight:_+"px",height:"auto",minWidth:_+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:$?"0.35":"1",lineHeight:"1.2"},K||{}),N);return X.type="button",X.textContent=B,X.disabled=!!$,z&&(X.title=z,X.setAttribute("aria-label",z)),X.addEventListener("click",Z=>{Z.stopPropagation(),Y()}),X}let M=N=>{let B=N.canvas.getBoundingClientRect(),z=r.getBoundingClientRect();return{x:B.left-z.left,y:B.top-z.top}},v=null,y=[],S=null,E=!1,g={},b=null,R=[],T=[],C=!1,L=()=>{let N=l.querySelector(".vgv-mark");if(N&&N.remove(),!b)return;let B=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);B.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},B),B.append(b)},G=N=>{let B=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);return s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},B).textContent=N,B},A=(N,B)=>m(N,B,{minHeight:_+"px",padding:"4px 10px",fontWeight:"500"}),V=()=>{let N=!!S&&E;if(h.style.display=C||N?"flex":"none",h.replaceChildren(),C){for(let B of T)A(G(B.n>1?`${B.name} \xB7 ${B.n} things`:B.name),{label:"Open",title:"Open "+B.name,run:B.open});return}if(N){if(S.plain){let B=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);B.textContent=S.plain}S.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=S.about);for(let B of S.insights||[]){let z=G(B.text),Y=[...B.run?[{label:B.label||"Show",title:B.title||B.label||"Show",run:B.run}]:[],...B.extra||[]];for(let $ of Y)A(z,$)}}};return{stat(N){a.textContent=N||""},explain(N){S=N||null,l.replaceChildren();for(let B of S&&S.legend||[]){let z=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:B.color,display:"inline-block",flex:"none"},z),s("span",{},z).textContent=B.text}S||(E=!1),L(),V(),this.controls(g)},card(N){E=!!N&&!!S,E&&(C=!1),V(),this.controls(g)},mark(N){b=N||null,L()},rings(N,B){let z=[...new Map(N.map(I=>[I.id,I])).values()].sort((I,H)=>H.n-I.n),Y=M(B),$=B.canvas.clientWidth,K=B.canvas.clientHeight,X=[];for(let I of z){let H=X.length<Er&&wr(B,I.at);H&&H.x>=0&&H.x<=$&&H.y>=0&&H.y<=K&&X.push({it:I,p:H})}if(z.length!==T.length||z.some((I,H)=>I.id!==T[H].id||I.n!==T[H].n)){let I=T.length;T=z,z.length<=Er&&(C=!1),(I>Er||z.length>Er)&&(V(),this.controls(g))}for(;R.length<X.length;){let I=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},u);R.push(I)}let Q=M(B);R.forEach((I,H)=>{if(!X[H]){I.style.display="none";return}let{it:ct,p:nt}=X[H],ut=2*(Math.max(4,Math.min(24,ct.r*nt.px))+4)+(ct.n>1?8:0);aa(I,{display:"",opacity:(ct.seen||[ct.at]).every(gt=>B.behind(gt,ct.r))?c1:"1",width:ut+"px",height:ut+"px",border:`2px solid ${t.warn}`,boxShadow:ct.n>1?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(nt.x+Q.x-ut/2)}px, ${Math.round(nt.y+Q.y-ut/2)}px)`})})},controls(N={}){g=N;let{at:B="bottom",lines:z=[],buttons:Y=[]}=N,$=()=>{V(),this.controls(g)},K=B!=="bottom"?Y:[...Y,...T.length>Er?[{label:C?"Close list":`+${T.length-Er} marked`,title:C?"Close the list of marked notes":`List all ${T.length} marked notes`,run:()=>{C=!C,E=!1,$()}}]:[],...S?[{label:E?"Close":"Insights",title:E?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{E=!E,C=!1,$()}}]:[]];if(p.replaceChildren(),aa(p,B==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),z.forEach((X,Z)=>{s("div",{textAlign:"center",textShadow:e,color:Z||B!=="centre"?t.muted:t.fg,fontWeight:Z||B!=="centre"?"400":"600",fontSize:Z||B!=="centre"?"13px":"14px"},p).textContent=X}),K.length){let X=s("div",{display:"flex",flexWrap:"wrap",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},p);K.forEach(Z=>m(X,Z,Z.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(N,B){c.replaceChildren(),c.style.display=N?"flex":"none",N&&m(c,{label:`${N}  \u2715`,title:`${N}. Clear`,run:B},{borderRadius:"18px",fontWeight:"400"})},labels(N){d.replaceChildren(),y=N.map(B=>{let z={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:B.color||t.fg,textShadow:e,font:`${B.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},Y=B.run?m(d,{label:B.text,title:B.title,run:B.run},Object.assign(z,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",z,d);return B.run||(Y.textContent=B.text),{l:B,n:Y,w:Y.offsetWidth,h:Y.offsetHeight}})},tip(N,B,z){f.style.display=N?"block":"none",N&&(f.textContent=N,aa(f,{left:Math.max(4,Math.min(r.clientWidth-264,B+14))+"px",top:Math.max(4,z+16)+"px"}))},room(N){let B=M(N),z=N.canvas.clientHeight,Y=p.firstElementChild,$=Y&&g.at!=="centre"?p.offsetTop+Y.offsetTop-B.y:z;return{top:Math.max(0,o.offsetTop+o.offsetHeight-B.y),bottom:Math.min(z,$)}},under(N){v=N},place(N){let B=r.clientWidth,z=r.clientHeight,Y=[],$=M(N);for(let{l:K,n:X,w:Z,h:Q}of y){let I=wr(N,K.at);I&&(I.x+=$.x,I.y+=$.y);let H=!!I&&I.x>-Z&&I.x<B+Z&&I.y>-Q&&I.y<z+Q,ct=0,nt=0;if(H){ct=Math.max(6,Math.min(B-Z-6,K.side==="right"?I.x+(K.dx||0):I.x-Z/2)),nt=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(z-110,I.y+(K.dy||0)-Q/2));let ut=()=>Y.find(gt=>ct<gt[0]+gt[2]&&ct+Z>gt[0]&&nt<gt[1]+gt[3]&&nt+Q>gt[1]);for(let gt=0,wt=ut();K.stack&&wt&&gt<3;gt++,wt=ut())nt=wt[1]+wt[3]+2;H=!ut()}X.style.display=H?"":"none",H&&(X.style.transform=`translate(${Math.round(ct)}px, ${Math.round(nt)}px)`,Y.push([ct,nt,Z,Q])),K.run&&(X.style.pointerEvents=H&&v&&v.x+$.x>=ct&&v.x+$.x<=ct+Z&&v.y+$.y>=nt&&v.y+$.y<=nt+Q?"none":"auto")}},dispose(){r.remove()}}}function ss(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function h1(i,t,e){let n=xu(i,e.theme),s=e.onAction||(()=>{}),r=ss(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function _p(i,t,e){let n,s=typeof t.stage=="function"?t.stage(e.inputs):t.stage;try{n=Tc(i,e.theme,{...s,quality:e.inputs?.quality||null})}catch(C){return console.warn("vault-graph-views: no 3D graphics:",C.message),h1(i,t,e)}let r=xu(i,e.theme),o=0,a=!1,l=null,h=new Map,c=!1,d=0,u=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{c=!0}),n.canvas.addEventListener("pointerleave",()=>{c=!1});let p=new Map((e.data&&e.data.nodes||[]).map(C=>[C.id,C.name])),f=()=>r.rings(h.size?b.targets().filter(C=>C.key.kind==="note"&&h.has(C.key.id)).map(({key:{id:C},at:L,r:G,seen:A})=>({id:C,at:L,r:G,seen:A,n:h.get(C),name:p.get(C)||C,open:()=>e.onOpen&&e.onOpen(C)})):[],n),_=null,x=()=>{let C=r.room(n);return!_||Math.abs(C.top-_.top)>12||Math.abs(C.bottom-_.bottom)>12},m=()=>{(n.changed()||x())&&T(),E.apply(),b.frame&&b.frame(),r.place(n),f()},M=()=>{if(o=0,!a){if(u){let C=performance.now(),L=Math.min(.1,(C-d)/1e3);d=C,b.tick&&b.tick(C/1e3,L),t.drift&&!c&&E.tilted&&E.set({yaw:E.yaw+L*t.drift})}m(),n.render(),u&&v()}},v=()=>{!o&&!a&&(o=requestAnimationFrame(M))},y=(C,L)=>{let G=n.canvas.getBoundingClientRect();return E.apply(),yp(n,b.targets(),C-G.left,L-G.top)},S=()=>{r.tip(null),r.under(null),l=null},E=xp(n,{...t.home,onChange:v,onClick(C,L){let G=y(C,L);G&&(b.click(G),S(),v())},onHover(C,L){let G=y(C,L),A=n.canvas.getBoundingClientRect();n.canvas.style.cursor=G?"pointer":"",r.tip(G&&G.tip?G.tip:null,C-A.left,L-A.top),r.under(G?{x:C-A.left,y:L-A.top}:null),v(),(G&&G.kind+G.id)!==(l&&l.kind+l.id)&&(l=G,b.hover&&(b.hover(G),v()))}}),g=()=>{E.tilt(),b.relabel&&b.relabel(),T(),e.onTilt&&e.onTilt(E.tilted)},b=t.build({stage:n,frame:r,orbit:E,invalidate:v,lift:g,...e}),R=C=>n.fit({...C,dist:t.home&&t.home.dist||48,room:r.room(n),fill:t.home&&t.home.fill,also:b.framing&&b.framing(),keep:b.keep&&b.keep()}),T=()=>{E.open(null);let C=E.rest();if(E.tilted&&!C.long&&(n.camera.aspect||1)<.85){let L=[0,.2,.4].map(V=>({...C,pitch:Math.min(t.home&&t.home.maxPitch||1.4,C.pitch+V)})),G=L.map(R),A=0;for(let V=1;V<G.length;V++)G[V]>G[A]*1.12&&(A=V);E.open(L[A].pitch)}R(E.rest()),_=r.room(n)};return T(),v(),{view:t.id,resize(){n.resize(),T(),v()},fits:()=>!b.fits||b.fits(n.camera.aspect||1),keyAt:y,noteAt(C,L){let G=y(C,L);return G&&G.kind==="note"?G.id:null},pageAt(C){E.apply();let L=wr(n,C),G=n.canvas.getBoundingClientRect();return L&&{x:L.x+G.left,y:L.y+G.top}},mark(C,L){h=C instanceof Map?C:new Map(Object.entries(C||{})),r.mark(h.size?L||"needs attention":null),v()},update(C){b.update(C||{}),S(),T(),v()},stat:()=>b.stat(),today:()=>b.today?b.today():null,turn(C){return C&&E.set(C),{yaw:E.yaw,pitch:E.pitch,dist:E.dist}},snapshot(){return m(),n.snapshot()},extent(){return m(),n.extent()},cost(){return m(),n.cost()},tilt(C){return C!==void 0&&!!C!==E.tilted&&(E.tilt(C),b.relabel&&b.relabel(),T(),v()),E.tilted},api:b.api||{},dispose(){a=!0,cancelAnimationFrame(o),E.dispose(),b.dispose&&b.dispose(),r.dispose(),n.dispose()}}}var Mp={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var qe=i=>!!(i.person||i.ghost||i.moc);function ln(i){let t=i.filter(s=>!qe(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var Ve=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},Tr=i=>{let t=Math.max(1,...i.filter(e=>!qe(e)).map(e=>e.recent||0));return e=>qe(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},rs=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!qe(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var cn={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function vp(i,t,e,n){let s=new Float64Array(t*12),r=(M,v)=>M[0]*v[0]+M[1]*v[1]+M[2]*v[2],o=(M,v)=>[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]],a=M=>{let v=Math.hypot(M[0],M[1],M[2])||1;return[M[0]/v,M[1]/v,M[2]/v]},l=(M,v,y)=>{let S=Math.cos(y),E=Math.sin(y);return[M.map((g,b)=>S*g+E*v[b]),v.map((g,b)=>S*g-E*M[b])]},h=i.o.slice(),c=a(i.z),d=a(i.x),u=o(c,d),p=0,f=null,_=null,x=0,m=0;if(n){let M=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+M*M)),m=x*M;let v=n.axis,y=r(v,c);_=a([v[0]-y*c[0],v[1]-y*c[1],v[2]-y*c[2]]),f=o(_,c)}for(let M=0;M<t;M++){let v=i.phase+M*e.turn,y=Math.cos(v),S=Math.sin(v),E=M*12;for(let g=0;g<3;g++)s[E+g]=h[g],s[E+3+g]=y*d[g]+S*u[g],s[E+6+g]=y*u[g]-S*d[g],s[E+9+g]=c[g];if(n&&p>=n.lead){let g=Math.min(1,(p-n.lead)/(n.ease||1)+1e-9),b=g*g*(3-2*g);[c,f]=l(c,f,x*b*e.rise),[f,_]=l(f,_,m*b*e.rise),c=a(c);let R=r(d,c);d=a([d[0]-R*c[0],d[1]-R*c[1],d[2]-R*c[2]]),u=o(c,d)}for(let g=0;g<3;g++)h[g]+=c[g]*e.rise;p+=e.rise}return s}var yu=null;function la(){if(yu)return yu;let i=Mp,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let y=0;y<e*3;y++)n[y]=t.charCodeAt(y)*i.q+i.lo[y%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((y,S)=>y.forEach(([E,g])=>{for(let b=0;b<g;b++,l++)s[l]=S+1,r[l]=E})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let y=0;y<e;y++)i.flank.forEach(([S,E],g)=>{(s[y]===2&&r[y]===S||s[y]===3&&r[y]===E)&&(o[y]=g)});let h=12,c=new Map,d=y=>`${Math.floor(n[y*3]/h)},${Math.floor(n[y*3+1]/h)},${Math.floor(n[y*3+2]/h)}`,u=new Uint16Array(e);for(let y=0;y<e;y++){let S=d(y);c.has(S)||c.set(S,[]),c.get(S).push(y)}for(let y=0;y<e;y++){let S=n[y*3],E=n[y*3+1],g=n[y*3+2],b=Math.floor(S/h),R=Math.floor(E/h),T=Math.floor(g/h),C=0;for(let L=-1;L<=1;L++)for(let G=-1;G<=1;G++)for(let A=-1;A<=1;A++)for(let V of c.get(`${b+L},${R+G},${T+A}`)||[]){let N=n[V*3]-S,B=n[V*3+1]-E,z=n[V*3+2]-g;N*N+B*B+z*z<h*h&&C++}u[y]=C}let p=Array.from(u).sort((y,S)=>y-S),f=p[Math.floor(e*.08)],_=p[Math.floor(e*.97)];for(let y=0;y<e;y++)a[y]=1-.72*Math.max(0,Math.min(1,(u[y]-f)/Math.max(1,_-f)));let x=y=>{let S=[0,0,0],E=0;for(let g=0;g<e;g++)y(g)&&(S[0]+=n[g*3],S[1]+=n[g*3+1],S[2]+=n[g*3+2],E++);return S.map(g=>g/(E||1))},m=(y,S)=>{let E=-1,g=-1/0;for(let b=0;b<e;b++)if(y(b)){let R=S(b);R>g&&(g=R,E=b)}return[n[E*3],n[E*3+1],n[E*3+2]]},M=i.pair.map(([y,S,E,g,b])=>({x:y,y:S,z:E,strand:g,base:b,r:cn.ATOM})),v=[];for(let y of[0,1])for(let S of[0,1]){let E=M.filter(b=>b.strand===y&&b.base===S),g=b=>E.reduce((R,T)=>R+T[b],0)/E.length;v.push({x:g("x"),y:g("y"),z:g("z"),strand:y,base:S,r:S?3.3:3.6})}return yu={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:M,beads:v,base:[cn.PROTEIN,cn.RNA,cn.TARGET,cn.OTHER],flankAt:i.flank.map((y,S)=>x(E=>o[E]===S)),held:x(y=>s[y]===1&&r[y]<=i.spacer+1||s[y]===2&&r[y]>30-i.spacer),labels:{protein:m(y=>s[y]===0,y=>-n[y*3+1]),rna:m(y=>s[y]===1,y=>Math.hypot(n[y*3],n[y*3+1],n[y*3+2]))}}}function bp(i,t,e){let n=la(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(y=>!qe(y)&&(!r||r.has(y.id))).sort((y,S)=>y.id<S.id?-1:y.id>S.id?1:0),l=new Set(a.map(y=>y.id));t&&t.notes.forEach(y=>{l.has(y.path)&&o.set(y.path,y.hits?"hit":"near")});let h=a.filter(y=>o.get(y.id)==="hit"),c=h.find(y=>y.id===e)||h[0]||null,d=c?a.indexOf(c):a.length>>1,u=a.slice(c?d+1:d),p=u.slice(0,s.flank.length).map(y=>y.id),f=u.slice(s.flank.length).map(y=>y.id),_=a.slice(0,d).reverse().map(y=>y.id),x=vp(s.tails.near,f.length,s.step,{...cn.COIL,axis:cn.NEAR_AXIS}),m=vp(s.tails.far,_.length,s.step,{...cn.COIL,axis:cn.FAR_AXIS}),M=new Map,v=new Map;return c&&(M.set(c.id,n.held),v.set(c.id,"held")),p.forEach((y,S)=>{M.set(y,n.flankAt[S]),v.set(y,"flank")}),[[f,x,"near"],[_,m,"far"]].forEach(([y,S,E])=>y.forEach((g,b)=>{M.set(g,[S[b*12],S[b*12+1],S[b*12+2]]),v.set(g,E)})),{pos:M,where:v,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:p,nearIds:f,farIds:_,near:x,far:m,scan:t||null}}var u1=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ft=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,re=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,si=i=>{let[,t,e]=i.split("-");return`${u1[+t-1]} ${+e}`},Ac=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var ca=cn.SCALE,_u=28,d1=.3,Ar=i=>[i[0]*ca,-i[1]*ca,-i[2]*ca];function Mu(i,t,e){let n=new Je,s=new fe(t,e,i.n),r=new oe,o=new Gt;for(let a=0;a<i.n;a++){r.makeScale(cn.ATOM,cn.ATOM,cn.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],on).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(ca),n.add(s),{root:n,mesh:s}}var Sp={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=la(),l=new Map(e.nodes.map(X=>[X.id,X])),h=X=>l.get(X)?l.get(X).name:X,c=new An(1,1),d=new Ss,{root:u,mesh:p}=Mu(a,c,d);i.scene.add(u);let f=new oe,_=new Gt,x=(X,Z)=>_.setRGB(X[0],X[1],X[2],on).multiplyScalar(Z),m=null,M=null,v=[],y={atoms:0,pairs:0,fine:0,beads:0},S=n.scan||null,E=n.selected||null,g=null,b=null,R=X=>{let Z=M.hits.get(X);return Z==="hit"?cn.HIT:Z==="near"?cn.NEAR:null},T=X=>b&&!b.has(X)?d1:1;function C(){for(let X=0;X<a.n;X++){let Z=a.flank[X]>=0?M.flankIds[a.flank[X]]:null,Q=Z?R(Z):null;p.setColorAt(X,x(Q||a.base[a.kind[X]],a.shade[X]*(Z?T(Z):1)))}p.instanceColor.needsUpdate=!0}function L(){m&&(u.remove(m),m.dispose());let X=[M.nearIds,M.farIds].reduce((Q,I)=>Q+Math.min(I.length,_u)*a.pair.length+Math.max(0,I.length-_u)*a.beads.length,0);m=new fe(c,d,Math.max(X,1)),m.count=X;let Z=0;y={atoms:a.n,pairs:M.nearIds.length+M.farIds.length,fine:0,beads:0},[[M.nearIds,M.near,!0],[M.farIds,M.far,!1]].forEach(([Q,I,H])=>Q.forEach((ct,nt)=>{let ut=nt<_u,gt=nt*12,wt=R(ct),It=T(ct);ut?y.fine++:y.beads++;for(let yt of ut?a.pair:a.beads){f.makeScale(yt.r,yt.r,yt.r).setPosition(I[gt]+I[gt+3]*yt.x+I[gt+6]*yt.y+I[gt+9]*yt.z,I[gt+1]+I[gt+4]*yt.x+I[gt+7]*yt.y+I[gt+10]*yt.z,I[gt+2]+I[gt+5]*yt.x+I[gt+8]*yt.y+I[gt+11]*yt.z),m.setMatrixAt(Z,f);let lt=yt.strand===0===H?cn.OTHER:cn.TARGET;m.setColorAt(Z++,x(wt&&(yt.base||!ut)?wt:lt,(yt.base?.78:1)*It))}})),y.atoms+=Z,u.add(m)}let G=()=>{if(!S)return`${Ft(M.all.length,"note")} \xB7 no guide`;let X=`\u201C${S.guide}\u201D${S.where?" "+S.where:""}`,Z=[...M.hits.values()].filter(Q=>Q==="near").length;return M.sites.length?`${X}: exact in ${Ft(M.sites.length,"note")} of ${M.all.length}${Z?` \xB7 look-alikes in ${Z}`:""}`:`${X}: no match in ${Ft(M.all.length,"note")}`},A={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},V=()=>M.sites.findIndex(X=>X.id===M.site);function N(X){let Z=M.sites.length;Z&&(g=M.sites[(V()+X+Z)%Z].id,$(),o())}function B(X){M.hits.get(X)==="hit"&&(g=X,$(),o())}function z(){t.stat(G());let X=[{text:"Cas9 protein",at:Ar(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:S?`RNA \xB7 ${re(S.guide,24)}`:"RNA",at:Ar(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:Ar(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:M.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!M.sites.length)return r("guide-scan");b=new Set(M.sites.map(Q=>Q.id)),Y(),o()}}],Z=M.site||(E&&M.pos.has(E)?E:null);if(Z&&X.unshift({text:re(h(Z),34),at:Ar(M.pos.get(Z)),strong:!0,dy:30,run:()=>s(Z),title:`Open ${h(Z)}`}),t.labels(X),t.chip(b?`Exact matches of \u201C${re(S.guide,24)}\u201D`:null,()=>{b=null,Y(),o()}),!S)t.controls({lines:[`${Ft(M.all.length,"note")}, a base pair each. No guide yet.`],buttons:[A]});else if(!M.sites.length)t.controls({lines:[`No \u201C${re(S.guide,24)}\u201D in these ${Ft(M.all.length,"note")}.`],buttons:[A]});else{let Q=M.sites.length===1;t.controls({lines:[`Site ${V()+1} of ${M.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:Q,run:()=>N(-1)},{label:h(M.site),title:`Open ${h(M.site)}`,wide:!0,run:()=>s(M.site)},{label:"\u203A",title:"Next site",off:Q,run:()=>N(1)}]})}}function Y(){C(),L(),z()}function $(){M=bp(e.nodes,S,g),b&&!M.sites.length&&(b=null),v=[];for(let[X,Z]of M.pos){let Q=M.where.get(X);v.push({at:Ar(Z),r:(Q==="held"?14:Q==="flank"?6:7)*ca,key:{kind:"note",id:X,tip:h(X)}})}Y()}function K(){E&&M.hits.get(E)==="hit"&&M.site!==E?(g=E,$()):g=M.site}return $(),K(),{targets:()=>v,click(X){E=X.id,M.hits.get(X.id)==="hit"?(g=X.id,$()):z(),s(X.id)},update(X){"scan"in X&&(S=X.scan||null,b=null),"selected"in X&&(E=X.selected||null),$(),K()},stat:G,today(){if(!M.site)return null;let X=M.sites.length;return{text:`Cas9 is on ${h(M.site)}: site ${V()+1} of ${X} for \u201C${S.guide}\u201D`,label:X>1?"Next site":"Open it",run:()=>X>1?N(1):s(M.site)}},api:{layout:()=>M,drew:()=>y,at:X=>M.pos.has(X)?Ar(M.pos.get(X)):null,step:N,go:B,highlighted:()=>b?[...b]:null}}}};var f1=new W(0,1,0),vu=new W,Rc=new W,wp=new W,p1=new W,Ep=new Ze,m1=new Gt;function Is(i,t,e,n){vu.set(t[0],t[1],t[2]),Rc.set(e[0],e[1],e[2]).sub(vu);let s=Rc.length()||1e-6;return wp.copy(vu).addScaledVector(Rc,.5),Ep.setFromUnitVectors(f1,Rc.multiplyScalar(1/s)),i.compose(wp,Ep,p1.set(n,s,n))}function Ln(i,t,e,n){let s=new fe(i,t,Math.max(1,e.length)),r=new oe;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,m1.set(l))}),s}var bu=null;function g1(){if(bu||typeof document>"u")return bu;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),bu=new Kn(i)}function De(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new ye().setAttribute("position",new te(new Float32Array(Math.max(1,i)*3),3)),o=new Ms(r,new qi({color:n,size:e*2,map:g1(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:ei,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let d=t(c,l);h.setXYZ(c,d[0],d[1],d[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function Oi(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var ke=(i,t,e)=>"#"+new Gt(i).lerp(new Gt(t),e).getHexString();var Cc=18,Tp=4,Ic="#facc15",Ap="#7dd3fc",Rp=10,x1=6,Pc=34,y1=6.5,_1=2.5,Su=12;function M1(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([m,M],v)=>{for(let y=m;y<=M&&y<t.n;y++)s[y]=v});let a=t.X.map(m=>[m[0]*Cc,m[1]*Cc,(m[2]||0)*Cc]),l=a.map(m=>[...m]),h=[],c=e?1:0,d=e?0:1,u=e?-1:1,p=0;n.forEach((m,M)=>{let v=l.map((b,R)=>R).filter(b=>s[b]===M),y=[0,1,2].map(b=>v.reduce((R,T)=>R+a[T][b]/v.length,0)),S=y1*Math.cbrt(v.length/(t.n/n.length)),E=Math.max(0,...v.map(b=>Math.hypot(...a[b].map((R,T)=>R-y[T])))),g=[0,0,0];g[c]=u*(p+S),g[d]=(M%2?-1:1)*S*(e?1.5:.3),g[2]=(M%2?1:-1)*S*.25,p+=2*S+_1,v.forEach((b,R)=>{let T=E>1e-9?a[b].map((C,L)=>(C-y[L])*(S/E)):[Math.cos(R*2.4)*S*.6,(R/v.length-.5)*S,Math.sin(R*2.4)*S*.6];l[b]=T.map((C,L)=>C+g[L])}),h.push({c:g,r:S})});let f=t.loops.map(m=>{let M=l[m.a],v=l[m.b],y=[0,1,2].map(S=>(M[S]+v[S])/2);return y[d]+=Math.hypot(...M.map((S,E)=>S-v[E]))*(e?.28:.42),y}),_=[...l,...t.loops.map((m,M)=>f[M].map((v,y)=>(v+(l[m.a][y]+l[m.b][y])/2)/2))],x=[0,1,2].map(m=>(Math.min(..._.map(M=>M[m]))+Math.max(..._.map(M=>M[m])))/2);for(let m of[...l,...f,...h.map(M=>M.c)])for(let M=0;M<3;M++)m[M]-=x[M];i.rows.forEach((m,M)=>{for(let v of new Set(m)){let y=i.ids[v];r.has(y)||r.set(y,[]),r.get(y).push(M)}});for(let[m,M]of r){let v=h.map((C,L)=>M.filter(G=>s[G]===L).length),y=v.lastIndexOf(Math.max(...v)),S=M.filter(C=>s[C]===y),E=[0,0,0],g=Ve(m),b=g%628/100,R=(g>>>10)%314/100-1.57,T=Cc*.07;for(let C of S)for(let L=0;L<3;L++)E[L]+=l[C][L]/S.length;o.set(m,[E[0]+Math.cos(b)*Math.cos(R)*T,E[1]+Math.sin(R)*T,E[2]+Math.sin(b)*Math.cos(R)*T])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:f}}function v1(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var Cp={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,d=r.fold,u=d.n;if(u<Tp){let J=()=>`${Ft(u,"day")} of journals`;return t.stat(J()),t.controls({at:"centre",lines:[`Genome fold needs ${Tp} days of journals that name notes.`,`${Ft(u,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:J,today:()=>null,api:{empty:!0}}}let p=(i.camera.aspect||1)<1,f=M1(c,d,p),_=new Map(s.nodes.map(J=>[J.id,J])),x=ln(s.nodes),m=[...f.notes.keys()].filter(J=>_.has(J)),M=new Map(m.map(J=>[J,x(_.get(J))])),v=J=>.12+.34*Math.sqrt(Math.max(0,M.get(J))),y=l.palette,S=J=>y[J%y.length],E=new oe,g=new Gt,b=J=>(i.scene.add(J),J),R=p,T=new ar(f.beads.map(J=>new W(...J)),!1,"centripetal");T.getPointAt=(J,Nt)=>T.getPoint(J,Nt),T.getTangentAt=(J,Nt)=>T.getTangent(J,Nt);let C=(u-1)*Su,L=10,G=new Qi(T,C,.13,L),A=[];for(let J=0;J<=C;J++){let Nt=Math.min(Math.floor(J/Su),u-2),_t=f.domainOf[Nt],zt=f.domainOf[Nt+1],Ot=J/Su-Nt;g.set(S(Ot<.5?_t:zt)),_t!==zt&&g.lerp(new Gt(l.bg),.55*Math.sin(Math.PI*Ot));for(let Lt=0;Lt<=L;Lt++)A.push(g.r,g.g,g.b)}G.setAttribute("color",new te(A,3));let V=b(new le(G,new Le({vertexColors:!0,roughness:.4,metalness:.15}))),N=b(new fe(new Se(1,20,14),new Le({roughness:.35,metalness:.15}),u)),B=b(new fe(new Se(1,16,12),new Le({roughness:.4}),Math.max(m.length,1)));B.count=m.length,B.frustumCulled=N.frustumCulled=!1;function z(J,Nt){let _t=[...new Set(c.rows[J].filter(Lt=>c.rows[Nt].includes(Lt)))].map(Lt=>c.ids[Lt]),zt=Ac(c.days[J],c.days[Nt]),Ot=`${si(c.days[J])} and ${si(c.days[Nt])}`;return{a:J,b:Nt,ids:_t,apart:zt,pair:Ot,tip:`${Ot}: ${Ft(_t.length,"note")} named on both, ${Ft(zt,"day")} apart`}}let Y=new Te({color:Ic,transparent:!0,opacity:.8}),$=new Se(.24,12,8),K=d.loops.map((J,Nt)=>{let _t=f.beads[J.a],zt=f.beads[J.b],Ot=new Ni(new W(..._t),new W(...f.arcs[Nt]),new W(...zt)),Lt=Ot.getPoint(.5),se=b(new le(new Qi(Ot,32,.035+.015*Math.min(4,J.count),6),Y)),Ue=b(new le($,Y));return Ue.position.copy(Lt),{...z(J.a,J.b),k:Nt,count:J.count,arc:Ot,body:se,dot:Ue,mid:[Lt.x,Lt.y,Lt.z]}}),X=[...K].sort((J,Nt)=>Nt.count-J.count||Nt.apart-J.apart||J.k-Nt.k),Z=new bs(1,1.18,40),Q=J=>b(new le(Z,new Te({color:J,side:Ie,fog:!1}))),I=Q(l.fg),H=Q(l.accent);I.position.set(...f.beads[u-1]),I.scale.setScalar(.62);let ct=b(new fn(new ye,new tn({color:l.accent,transparent:!0,opacity:.7})));ct.frustumCulled=!1;let nt=Pc/u,ut=J=>-Pc/2+(J+.5)*nt,gt=(J,Nt)=>[ut(J),0,ut(Nt)],wt=v1(c.rows),It=wt.reduce((J,Nt)=>Math.max(J,Nt.count),1),yt=[...f.beads.map((J,Nt)=>({i:Nt,j:Nt})),...wt.flatMap(J=>[{i:J.a,j:J.b,count:J.count},{i:J.b,j:J.a,count:J.count}])],lt=new Set(K.map(J=>`${J.a}-${J.b}`)),Rt=b(new fe(new Pe(nt*.88,.1,nt*.88),new Te({fog:!1,toneMapped:!1}),yt.length));Rt.frustumCulled=!1;let Ct=[];d.domains.forEach(([J,Nt],_t)=>{let zt=ut(J)-nt/2,Ot=ut(Math.min(Nt,u-1))+nt/2,Lt=[zt,.1,zt,Ot,.1,zt,Ot,.1,zt,Ot,.1,Ot,Ot,.1,Ot,zt,.1,Ot,zt,.1,Ot,zt,.1,zt];Ct.push(b(new fn(new ye().setAttribute("position",new te(Lt,3)),new tn({color:S(_t),fog:!1}))))});let Tt=r.selected||null,kt=null,q=null,Et=!e.tilted,Dt=[],Jt=()=>kt&&f.notes.has(kt)?kt:Tt&&f.notes.has(Tt)?Tt:null,jt=null;function tt(){let J=Jt();if(q)return K.filter(_t=>_t.a===q.a&&_t.b===q.b);let Nt=jt===null?[]:K.filter(_t=>_t.a===jt||_t.b===jt);return Nt.length?Nt:J?K.filter(_t=>_t.ids.includes(J)):X.slice(0,Rp)}let ue=7,$t=De(ue,(J,Nt)=>T.getPoint(((Nt*5-J*.18)%u+u)%u/u).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ce=Rp*2,k=De(ce,(J,Nt)=>{let _t=Dt.length,zt=J%Math.max(1,2*_t),Ot=Dt[zt%Math.max(1,_t)];return Ot?Ot.arc.getPoint((Nt*.12+(zt>=_t?.5:0)+zt%_t*.137)%1).toArray():f.beads[u-1]},{size:4,color:Ic,opacity:1}),At=[$t,k],xt=0;for(let J of At)b(J.object);i.sky({top:"#04060c",haze:"#0e121c"});let st=J=>_.get(J)?_.get(J).name:J,F=()=>`${Ft(u,"day")} \xB7 ${Ft(d.domains.length,"stretch","stretches")} \xB7 ${Ft(d.loops.length,"loop")}`,w=X[0]||null,O=[...m].sort((J,Nt)=>M.get(Nt)-M.get(J)).slice(0,R?4:x1),j=J=>J.filter(Nt=>_.has(Nt));function it(){let J=Jt(),Nt=J?new Set(f.daysOf.get(J)):null,_t=q?new Set(q.ids):null;for(let Ot=0;Ot<u;Ot++){let Lt=q&&(q.a===Ot||q.b===Ot),se=Lt?.55:Nt&&Nt.has(Ot)?.45:.24;E.makeScale(se,se,se).setPosition(...f.beads[Ot]),N.setMatrixAt(Ot,E),N.setColorAt(Ot,g.set(S(f.domainOf[Ot])).multiplyScalar(Nt&&!Nt.has(Ot)||q&&!Lt?.35:1))}m.forEach((Ot,Lt)=>{let se=v(Ot)*(Ot===J||_t&&_t.has(Ot)?1.35:1);E.makeScale(se,se,se).setPosition(...f.notes.get(Ot)),B.setMatrixAt(Lt,E),B.setColorAt(Lt,g.set(y[(_.get(Ot).cluster||0)%y.length]).multiplyScalar(_t&&!_t.has(Ot)||J&&Ot!==J?.25:.8))});for(let Ot of[N,B])Ot.instanceMatrix.needsUpdate=!0,Ot.instanceColor&&(Ot.instanceColor.needsUpdate=!0),Ot.boundingSphere=null;let zt=[];if(J)for(let Ot of f.daysOf.get(J))zt.push(...f.notes.get(J),...f.beads[Ot]);ct.geometry.dispose(),ct.geometry=new ye().setAttribute("position",new te(zt,3))}function ht(){let J=Jt(),Nt=J?new Set(f.daysOf.get(J)):null;yt.forEach((_t,zt)=>{let Ot=q&&(_t.i===q.a&&_t.j===q.b||_t.i===q.b&&_t.j===q.a),Lt=!q&&!Nt?!0:Ot||Nt&&Nt.has(_t.i)&&Nt.has(_t.j)||q&&_t.i===_t.j&&(_t.i===q.a||_t.i===q.b);_t.i===_t.j?g.set(S(f.domainOf[_t.i])):g.set(ke(l.bg,lt.has(`${Math.min(_t.i,_t.j)}-${Math.max(_t.i,_t.j)}`)?Ic:Ap,.3+.7*(_t.count/It))),Ot&&g.set(l.fg),Lt||g.lerp(new Gt(l.bg),.75),E.makeScale(1,1,1).setPosition(...gt(_t.i,_t.j)),Rt.setMatrixAt(zt,E),Rt.setColorAt(zt,g)}),Rt.instanceMatrix.needsUpdate=!0,Rt.instanceColor&&(Rt.instanceColor.needsUpdate=!0),Rt.boundingSphere=null}let ft=J=>({title:`Open the journal of ${c.days[J]}`,run:()=>o(c.paths[J])});function rt(){let J=Jt(),Nt=[],_t=(zt,Ot)=>({text:re(st(zt),26),at:f.notes.get(zt),dy:14,run:()=>ot(zt),title:`Open ${st(zt)}`,...Ot});if(Et){d.domains.forEach(([Ot,Lt],se)=>{Lt-Ot>=3&&Nt.push({text:si(c.days[Ot]),at:[ut(Ot),0,-Pc/2-1],color:S(se)})});let zt=q?[q.a,q.b]:J?f.daysOf.get(J).slice(-3):[0,u-1];for(let Ot of zt)Nt.push({text:si(c.days[Ot]),at:[-Pc/2-2.6,0,ut(Ot)],strong:!!q,...q?ft(Ot):{}})}else{if(J&&Nt.push(_t(J,{text:re(st(J),34),strong:!0,dy:-22})),q)for(let zt of[q.a,q.b])Nt.push({text:si(c.days[zt]),at:f.beads[zt],strong:!0,dy:-20,...ft(zt)});q||d.domains.forEach(([zt,Ot],Lt)=>{let se=f.knots[Lt];Ot-zt>=3&&Nt.push({text:`${si(c.days[zt])} \u2013 ${si(c.days[Math.min(Ot,u-1)])}`,at:[se.c[0],se.c[1]-se.r,se.c[2]],color:S(Lt),dy:16,strong:!0})});for(let zt of q?j(q.ids).slice(0,6):J?[]:O)zt!==J&&Nt.push(_t(zt))}t.labels(Nt)}function dt(){let J=Tt&&f.notes.has(Tt)&&_.has(Tt)?Tt:null,Nt={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},_t={label:"Clear",title:"Show the whole strand",run:()=>at(null)},zt=Et?"A square is two days: press one":"Pick a day, a note or a loop",Ot=w?[{label:"Strongest loop",title:w.tip,run:()=>U(w)}]:[];if(q){let Lt=j(q.ids);zt=Lt.length?`${q.pair} both name ${re(Lt.map(st).join(", "),R?40:80)}`:`${q.pair} name no note in common`,Ot=[...Lt.slice(0,R?1:3).map(se=>({label:re(st(se),18),title:`Open ${st(se)}`,run:()=>ot(se)})),...R?[]:[q.a,q.b].map(se=>({label:si(c.days[se]),...ft(se)})),_t]}else if(J){let Lt=K.filter(se=>se.ids.includes(J));zt=`${re(st(J),40)} \xB7 named on ${Ft(f.daysOf.get(J).length,"day")} \xB7 in ${Ft(Lt.length,"loop")}`,Ot=[...Lt.length?[{label:"Its strongest loop",title:Lt[0].tip,run:()=>U(X.find(se=>se.ids.includes(J)))}]:[],_t]}t.controls({lines:[zt],buttons:[...Ot,Nt]})}function Vt(){Dt=Et?[]:tt();for(let J of K)J.body.visible=J.dot.visible=Dt.includes(J);for(let J of[V,N,B,ct,$t.object])J.visible=!Et;I.visible=!Et,k.object.visible=!Et&&Dt.length>0,Rt.visible=Et;for(let J of Ct)J.visible=Et;H.visible=!Et&&!!(Tt&&f.notes.has(Tt)&&_.has(Tt)),H.visible&&(H.position.set(...f.notes.get(Tt)),H.scale.setScalar(v(Tt)+.25)),Et?ht():it(),k.tick(xt),rt(),dt(),t.stat(F())}function U(J){q=J,jt=null,Vt(),h()}function at(J){Tt=J,q=null,Vt(),h()}function ot(J){Tt=J,q=null,Vt(),h(),o(J)}let Ut=J=>`${c.days[J]} \xB7 ${Ft(new Set(c.rows[J]).size,"note")} named`,Bt=[...f.beads.map((J,Nt)=>({at:J,r:.4,key:{kind:"day",id:Nt,tip:Ut(Nt)}})),...m.map(J=>({at:f.notes.get(J),r:v(J),key:{kind:"note",id:J,tip:st(J)}}))],Ht=[...f.beads.map((J,Nt)=>({at:gt(Nt,Nt),r:nt*.45,key:{kind:"day",id:Nt,tip:Ut(Nt)}})),...wt.flatMap(J=>{let Nt=z(J.a,J.b).tip;return[[J.a,J.b],[J.b,J.a]].map(([_t,zt])=>({at:gt(_t,zt),r:nt*.45,key:{kind:"cell",id:`${_t}-${zt}`,tip:Nt}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${d.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:S(0),text:"a day; one colour a stretch"},{color:Ic,text:"a loop: far-apart days, same notes"},{color:Ap,text:"grid: notes two days share"}],insights:w?[{text:`Strongest loop: ${w.pair} name the same ${Ft(w.count,"note")}, ${Ft(w.apart,"day")} apart.`,label:"Show it",run:()=>U(w)}]:[]}),Vt(),{targets:()=>Et?Ht:[...Bt,...Dt.map(J=>({at:J.mid,r:.7,under:!0,key:{kind:"loop",id:J.k,tip:J.tip}}))],click(J){if(J.kind==="note")ot(J.id);else if(J.kind==="day")o(c.paths[J.id]);else if(J.kind==="loop")U(K[J.id]);else{let[Nt,_t]=J.id.split("-").map(Number),zt=Math.min(Nt,_t),Ot=Math.max(Nt,_t);U(K.find(Lt=>Lt.a===zt&&Lt.b===Ot)||z(zt,Ot))}},hover(J){let Nt=J&&J.kind==="note"?J.id:null,_t=!Et&&J&&J.kind==="day"?J.id:null;J&&J.kind==="loop"||(Nt!==kt||_t!==jt)&&(kt=Nt,jt=_t,Vt())},frame(){I.quaternion.copy(i.camera.quaternion),H.quaternion.copy(i.camera.quaternion)},relabel(){Et=!e.tilted,jt=kt=null,Vt(),h()},update(J){"selected"in J&&(Tt=J.selected||null,q=null,Vt())},tick(J){xt=J;for(let Nt of At)Nt.tick(J)},fits:J=>J<1===R,stat:F,today:()=>w?{text:`Strongest loop: ${w.pair} name the same ${Ft(w.count,"note")}, ${Ft(w.apart,"day")} apart`,label:"Show them",run:()=>U(w)}:null,api:{layout:()=>f,loops:()=>K.map(J=>({a:J.a,b:J.b,count:J.count,ids:J.ids,mid:J.mid})),drawn:()=>Dt.map(J=>J.k).sort((J,Nt)=>J-Nt),shown:()=>q&&q.k!==void 0?q.k:null,pair:()=>q?{a:q.a,b:q.b,ids:q.ids}:null,cell:gt,selected:()=>Tt,notes:()=>m,show:J=>U(K[J])},dispose(){for(let J of At)i.scene.remove(J.object),J.object.geometry.dispose(),J.object.material.dispose();Y.dispose(),$.dispose(),Z.dispose()}}}};var Us=18,os="#60a5fa",Ps="#f59e0b",ha=864e5,ri=Us*.8,b1=600,S1=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],w1=140,Uc={long:40,across:24,tallLong:42,tallAcross:20};function E1(i,t){let e=new Map;for(let o of i)!qe(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/ha);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function Fc(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var Nc=i=>2+.45*Math.abs(i),Pp=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},Up=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function Np(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var Fp=i=>{let t=Np(i);return e=>(t(e)-.5)*ri*2},Dp=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function Ip(i,t,e=null){let{from:n,to:s}=Pp(t),r=Fp(t),{byId:o,clusters:a}=Up(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((f,_)=>({cluster:f,angle:_*l})),c=e&&t.day.has(e)?Fc(t.older,e):null,d=c&&Fc(t.newer,e),u=c?r(t.day.get(e)):0,p=new Map;for(let f of t.day.keys()){let[_,x]=Dp(Ve(f)),m=a.indexOf(o.get(f).cluster||0)*l+(_-.5)*l*.8,M=r(t.day.get(f)),v=Us*(.25+.65*x);if(c){let y=Nc(M-u);v=f===e?0:c.has(f)||d.has(f)?y*(.2+.65*x):Math.max(v,y+2+3*x)}p.set(f,[Math.cos(m)*v,M,Math.sin(m)*v])}return{pos:p,from:n,to:s,sectors:h,axis:[[0,-ri,0],[0,ri,0]]}}function T1(i,t,e){let{from:n,to:s}=Pp(t),r=Np(t),{byId:o,clusters:a}=Up(i,t),l=e?Uc.tallLong:Uc.long,h=e?Uc.tallAcross:Uc.across,c=h/Math.max(a.length,1),d=a.map((f,_)=>({cluster:f,at:-h/2+(_+.5)*c,width:c})),u=f=>(r(f)-.5)*l,p=new Map;for(let f of t.day.keys()){let[_]=Dp(Ve(f)),x=d[a.indexOf(o.get(f).cluster||0)],m=u(t.day.get(f)),M=x.at+(_-.5)*x.width*.7;p.set(f,e?[M,0,m]:[m,0,M])}return{pos:p,lanes:d,long:l,across:h,from:n,to:s,timeAt:u}}function A1(i,t){let e=new Date(i*ha),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/ha<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/ha;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${S1[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var wu=i=>new Date(i*ha).toISOString().slice(0,10),Lp={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let d=E1(s.nodes,s.links),u=[...d.day.keys()];if(u.length<2){let w=()=>Ft(u.length,"dated note");return t.stat(w()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${Ft(u.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:w,today:()=>null,api:{empty:!0}}}let p=new Map(s.nodes.map(w=>[w.id,w])),f=ln(s.nodes),_=w=>p.get(w).name,x=new Map((s.clusters||[]).map(w=>[w.id,w.name])),m=w=>.28+.62*Math.sqrt(Math.max(0,f(p.get(w)))),M=h.palette,v=w=>M[(p.get(w).cluster||0)%M.length],y=new oe,S=new Gt,E=(w,O=i.scene)=>(O.add(w),w),g=(w,O,j)=>new fn(new ye().setAttribute("position",new te(w,3)),new tn({color:O,transparent:!0,opacity:j,depthWrite:!1})),b=w=>{for(let O of[...w.children])w.remove(O),O.geometry&&O.geometry.dispose(),O.material&&O.material.dispose()},R=(i.camera.aspect||1)<1,T=T1(s.nodes,d,R),{from:C,to:L}=T,G=Fp(d),A=A1(C,L).reduceRight((w,O)=>!w.length||G(w[0].day)-G(O.day)>ri*.16?[O,...w]:w,[]),V=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),N=r.selected&&d.day.has(r.selected)?r.selected:null,B=null,z=!e.tilted,Y=Ip(s.nodes,d,N),$=()=>z?T.pos:Y.pos,K=new Map(u.map(w=>[w,[...$().get(w)]])),X=null,Z=new Map,Q=w=>(Z.has(w)||Z.set(w,{past:Fc(d.older,w),future:Fc(d.newer,w)}),Z.get(w)),I=()=>N||B,H=E(new fe(new Se(1,20,14),new Le({roughness:.35,metalness:.15}),u.length));H.frustumCulled=!1;let ct=[];for(let[w,O]of d.older)for(let j of O)ct.push([j,w]);let nt=E(g(new Array(ct.length*6).fill(0),h.muted,.14));nt.frustumCulled=!1;let ut=E(new Je),gt=E(new Je),wt=E(new Je),It=[],yt=null,lt=De(24,(w,O)=>[0,((w/24+O*.03)%1-.5)*ri*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});E(lt.object),i.sky({top:"#03050b",haze:"#0b1020"});let Rt=A.map(()=>[0,0,0]);function Ct(){if(b(wt),z){let O=T.across/2,j=[],it=(ht,ft)=>R?[ft,-.4,ht]:[ht,-.4,ft];for(let ht of A){let ft=T.timeAt(ht.day);j.push(...it(ft,-O),...it(ft,O))}for(let ht of T.lanes)j.push(...it(-T.long/2,ht.at-ht.width/2),...it(T.long/2,ht.at-ht.width/2));j.push(...it(-T.long/2,O),...it(T.long/2,O)),E(g(j,h.muted,.22),wt);return}E(g([...Y.axis[0],...Y.axis[1]],h.muted,.5),wt),[-ri,...A.map(O=>G(O.day))].forEach((O,j)=>{let it=[],ht=Us*1.05;for(let rt=0;rt<96;rt++)it.push(Math.cos(rt/96*Math.PI*2)*ht,O,Math.sin(rt/96*Math.PI*2)*ht);E(new po(new ye().setAttribute("position",new te(it,3)),new tn({color:os,transparent:!0,opacity:j?.22:.45,depthWrite:!1})),wt);let ft=E(new le(new Ui(ht,96),new Te({color:"#16233f",transparent:!0,opacity:j?.05:.4,side:Ie,depthWrite:!1})),wt);ft.rotation.x=-Math.PI/2,ft.position.y=O})}function Tt(){if(b(gt),!N||z)return;let w=Y.pos.get(N)[1],O=Q(N);for(let[j,it,ht,ft]of[[w+ri,os,-1,O.past.size],[ri-w,Ps,1,O.future.size]]){if(j<.5||!ft)continue;let rt=Nc(0),dt=Nc(j),Vt=E(new le(new be(ht>0?dt:rt,ht>0?rt:dt,j,72,1,!0),new Le({color:it,emissive:it,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:Ie,depthWrite:!1})),gt);Vt.position.y=w+ht*j/2;let U=[];for(let at=0;at<72;at++){let ot=at/72*Math.PI*2,Ut=(at+1)/72*Math.PI*2;for(let[Bt,Ht]of[[dt,w+ht*j],[rt,w]])U.push(Math.cos(ot)*Bt,Ht,Math.sin(ot)*Bt,Math.cos(Ut)*Bt,Ht,Math.sin(Ut)*Bt);at%6===0&&U.push(Math.cos(ot)*rt,w,Math.sin(ot)*rt,Math.cos(ot)*dt,w+ht*j,Math.sin(ot)*dt)}E(g(U,it,.28),gt)}}function kt([w,O]){let j=new W(...K.get(w)),it=new W(...K.get(O)),ht=j.clone().add(it).multiplyScalar(.5),ft=j.distanceTo(it)*.14;if(z)ht.add(R?new W(ft,0,0):new W(0,0,-ft));else{let rt=new W(ht.x,0,ht.z);rt.lengthSq()>.01&&ht.add(rt.normalize().multiplyScalar(ft))}return new Ni(j,ht,it)}function q(){b(ut),yt&&(yt.object.removeFromParent(),yt.object.geometry.dispose(),yt.object.material.dispose(),yt=null);let w=I(),O=w?Q(w):null;if(It=w?ct.filter(([rt,dt])=>O.past.has(rt)&&(dt===w||O.past.has(dt))||O.future.has(dt)&&(rt===w||O.future.has(rt))):[],nt.material.opacity=w?.04:.14,!It.length)return;let j=It.map(kt),it=[[],[]];It.forEach(([rt,dt],Vt)=>{let U=O.future.has(dt),at=rt===w||dt===w;if(It.length<=w1)E(new le(new Qi(j[Vt],20,at?.1:.05,6),new Te({color:U?Ps:os,transparent:!0,opacity:at?.95:.6})),ut);else{let ot=j[Vt].getPoints(12);for(let Ut=0;Ut<12;Ut++)it[U?1:0].push(...ot[Ut].toArray(),...ot[Ut+1].toArray())}}),it.forEach((rt,dt)=>{rt.length&&E(g(rt,dt?Ps:os,.7),ut)});let ht=Math.min(j.length,80),ft=new W;yt=De(ht*2,(rt,dt)=>j[rt%ht].getPoint((dt*.25+Math.floor(rt/ht)*.5+rt%ht*.137)%1,ft).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),E(yt.object),yt.tick(0)}function Et(){let w=I(),O=w?Q(w):null;u.forEach((it,ht)=>{let ft=!O||it===w||O.past.has(it)||O.future.has(it),rt=m(it)*(it===w?1.4:ft?1:.6)*(z?.75:1);y.makeScale(rt,rt,rt).setPosition(...K.get(it)),H.setMatrixAt(ht,y),O?it===w?S.set(h.accent):O.past.has(it)?S.set(os):O.future.has(it)?S.set(Ps):S.set(v(it)).multiplyScalar(.25):S.set(v(it)),H.setColorAt(ht,S)}),H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),H.boundingSphere=null;let j=nt.geometry.attributes.position;ct.forEach(([it,ht],ft)=>{j.array.set(K.get(it),ft*6),j.array.set(K.get(ht),ft*6+3)}),j.needsUpdate=!0,nt.geometry.computeBoundingSphere()}let Dt=()=>N?`${_(N)} \xB7 ${Ft(Q(N).past.size,"note")} in its past \xB7 ${Ft(Q(N).future.size,"note")} in its future`:`${Ft(u.length,"dated note")} \xB7 ${Ft(ct.length,"link")} \xB7 ${Ac(wu(C),wu(L))} days`,Jt=w=>[...w].sort((O,j)=>f(p.get(j))-f(p.get(O)));function jt(){let w=I(),O=w?Q(w):null,j=[],it=[],ht=(ft,rt)=>({text:re(_(ft),28),at:K.get(ft),dy:-16,run:()=>st(ft),title:`Open ${_(ft)}`,...rt});if(w){j.push(ht(w,{text:re(_(w),34),strong:!0,dy:-20}));for(let[ft,rt,dt]of[[d.older.get(w),os,16],[d.newer.get(w),Ps,-16]])for(let Vt of Jt(ft).slice(0,4))j.push(ht(Vt,{color:rt,dy:dt}));z||(O.past.size&&j.push({text:`Rested on ${O.past.size}`,at:[0,-ri,0],dy:16,color:os,strong:!0}),O.future.size&&j.push({text:`Could have touched ${O.future.size}`,at:[0,ri,0],dy:-16,color:Ps,strong:!0}))}if(A.forEach((ft,rt)=>j.push({text:ft.text,at:Rt[rt],color:h.muted,dy:z&&!R?14:0})),z)T.lanes.forEach((ft,rt)=>{let dt=-T.long/2-.6,Vt=ft.at;it.push({text:re(x.get(ft.cluster)||"No topic",R?12:22),at:R?[Vt,0,dt]:[dt,0,Vt-ft.width*.32],color:M[ft.cluster%M.length],...R?{dy:-(rt%3)*22}:{side:"right",dx:12}})});else if(!w)for(let ft of Y.sectors.slice(0,6))j.push({text:re(x.get(ft.cluster)||"No topic",20),at:[Math.cos(ft.angle)*Us*.95,ri+3,Math.sin(ft.angle)*Us*.95],color:M[ft.cluster%M.length]});if(!w)for(let ft of Jt(u).slice(0,4))j.push(ht(ft));j.splice(w?1:j.length,0,...it),t.labels(j)}function tt(){A.forEach((w,O)=>{let j=Rt[O];if(z){let it=T.timeAt(w.day),ht=-T.across/2-.7;j.splice(0,3,...R?[T.across/2+.6,0,it]:[it,0,-ht])}else j.splice(0,3,-Math.cos(e.yaw)*Us*1.1,G(w.day),Math.sin(e.yaw)*Us*1.1)})}function ue(){let w=N,O=(ft,rt)=>[...ft].sort((dt,Vt)=>rt*(d.day.get(dt)-d.day.get(Vt)))[0],j=w&&O(d.older.get(w),-1),it=w&&O(d.newer.get(w),1),ht=$t();t.controls({lines:w?[`${re(_(w),40)} \xB7 ${si(wu(d.day.get(w)))}`]:["Pick a note to open its cones"],buttons:[...j?[{label:"Earlier",title:`Step back to ${_(j)}`,run:()=>st(j)}]:[],...it?[{label:"Later",title:`Step on to ${_(it)}`,run:()=>st(it)}]:[],...w?[{label:"Clear",title:"Show every note",run:()=>xt(null)}]:ht?[{label:"Furthest reach",title:`Show ${_(ht)}`,run:()=>st(ht)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let $t=()=>{let w=u.reduce((O,j)=>O&&Q(O).future.size>=Q(j).future.size?O:j,null);return w&&Q(w).future.size?w:null};function ce(){q(),Et(),jt(),t.stat(Dt()),ue()}function k(){Y=Ip(s.nodes,d,N),X={start:performance.now(),from:new Map(u.map(w=>[w,[...K.get(w)]]))},lt.object.visible=!z,Tt(),c()}function At(){if(!X)return;let w=V?1:Math.min(1,(performance.now()-X.start)/b1),O=w*w*(3-2*w),j=$();for(let it of u){let ht=X.from.get(it),ft=j.get(it),rt=K.get(it);for(let dt=0;dt<3;dt++)rt[dt]=ht[dt]+(ft[dt]-ht[dt])*O}w>=1&&(X=null),q(),Et(),X&&c()}function xt(w){N=w&&d.day.has(w)?w:null,B=null,k(),ce()}function st(w){xt(w),a(w)}let F=$t();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:os,text:"what it rested on"},{color:Ps,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:F?[{text:`${re(_(F),40)} reaches the most: ${Ft(Q(F).future.size,"note")} in its future.`,label:"Show it",run:()=>st(F)}]:[]}),b(gt),Ct(),Tt(),tt(),lt.object.visible=!z,ce(),{targets:()=>u.map(w=>({at:K.get(w),r:m(w),key:{kind:"note",id:w,tip:`${_(w)} \xB7 ${p.get(w).born}`}})),tick(w){lt.tick(w),yt&&yt.tick(w)},frame(){At(),tt()},click(w){w.kind==="note"&&st(w.id)},hover(w){let O=w&&w.kind==="note"?w.id:null;O!==B&&(B=O,N||(q(),Et(),jt()))},update(w){"selected"in w&&w.selected!==N&&xt(w.selected)},relabel(){z=!e.tilted,Ct(),k(),tt(),ce()},fits:w=>w<1===R,keep:()=>z&&R?[[0,0,-T.long/2-T.long*.13]]:[],stat:Dt,today:()=>{let w=$t();return w?{text:`${_(w)} reaches the most: ${Ft(Q(w).future.size,"note")} in its future`,label:"Show it",run:()=>{xt(w),c()}}:null},api:{layout:()=>Y,graph:()=>d,cones:w=>Q(w),selected:()=>N,notes:()=>u,pos:()=>Object.fromEntries(K),settled:()=>!X,lit:()=>N?It.length:0,walls:()=>gt.children.filter(w=>w.isMesh).length,curves:()=>ut.children.length,coneRadius:Nc},dispose(){b(ut),b(gt),b(wt)}}}};function ua(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!qe(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function Rr(i,t,{max:e=120,hubs:n=0}={}){let s=ln(i),{own:r,adj:o}=ua(i,t,{hubs:!!n}),a=new Set,l=[];for(let _ of[...o.keys()].sort()){if(a.has(_)||!o.get(_).size)continue;let x=[_];a.add(_);for(let m=0;m<x.length;m++)for(let M of o.get(x[m]))a.has(M)||(a.add(M),x.push(M));x.length>l.length&&(l=x)}let h=(_,x)=>s(r.get(x))-s(r.get(_))||(_<x?-1:1),c=_=>!!r.get(_).moc,u=[...l.filter(c).sort((_,x)=>o.get(x).size-o.get(_).size||(_<x?-1:1)).slice(0,n),...l.filter(_=>!c(_)).sort(h)].slice(0,e),p=new Map(u.map((_,x)=>[_,x])),f=[];for(let _ of u)for(let x of o.get(_))p.has(x)&&p.get(_)<p.get(x)&&f.push([p.get(_),p.get(x)]);return{ids:u,bars:f,own:r,imp:s}}function Cr(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=Ve(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let d=r[h][0]-r[c][0],u=r[h][1]-r[c][1],p=6/(d*d+u*u+.01);a[h][0]+=d*p,a[h][1]+=u*p,a[c][0]-=d*p,a[c][1]-=u*p}for(let[h,c]of t){let d=r[c][0]-r[h][0],u=r[c][1]-r[h][1],p=Math.hypot(d,u)||1e-6,f=(p-n)*.08;a[h][0]+=d*f,a[h][1]+=u*f,a[c][0]-=d*f,a[c][1]-=u*f}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,d=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*d,r[h][1]+=a[h][1]*d}}return r}function R1(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let d=(s[c][c]-s[h][h])/(2*s[h][c]),u=Math.sign(d||1)/(Math.abs(d)+Math.sqrt(d*d+1)),p=1/Math.sqrt(u*u+1),f=u*p;for(let _=0;_<n;_++){let x=s[_][h],m=s[_][c];s[_][h]=p*x-f*m,s[_][c]=f*x+p*m}for(let _=0;_<n;_++){let x=s[h][_],m=s[c][_];s[h][_]=p*x-f*m,s[c][_]=f*x+p*m}for(let _=0;_<n;_++){let x=r[_][h],m=r[_][c];r[_][h]=p*x-f*m,r[_][c]=f*x+p*m}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function C1(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function I1(i,t){let{values:e,vectors:n}=R1(C1(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var kp=.05,Ns=(i,t=kp)=>i>t?1:i<-t?-1:0;function Eu(i,t=kp){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][Ns(r,t)+1].push(o)),{up:e,down:n,rest:s}}function Bp(i,t,{max:e=100}={}){let{ids:n,bars:s}=Rr(i,t,{max:e});return{ids:n,bars:s,pos:Cr(n,s),modes:n.length>=3?I1(n.length,s):[]}}var Op=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function Vp({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=Op(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${Ft(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let d=h.map((u,p)=>[u,p]).filter(([u,p])=>u===1&&!e.includes(p)).length;return d&&c.push({text:`${Ft(d,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function zp({bars:i,vector:t,freq:e,k:n,count:s},r){let o=f=>Ns(t[f]),a=t.filter((f,_)=>o(_)>0).length,l=t.filter((f,_)=>o(_)<0).length,h=i.filter(([f,_])=>o(f)*o(_)<0).length,c=t.indexOf(Math.max(...t)),d=t.indexOf(Math.min(...t)),u=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${Ft(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==d&&u.push({text:`${r(c)} and ${r(d)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let p=t.filter((f,_)=>o(_)===0).length;return p&&u.push({text:`${Ft(p,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:u,freq:e,count:s}}function Gp({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([d,u],p)=>{e[p]&&(o[d]++,o[u]++)});let a=s.filter(d=>!o[d]&&!n.includes(d)),l=Op(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${Ft(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${Ft(a.length,"note")} are off the backbone. ${r(a[0])} has ${Ft(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function Hp({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let y of e)l[y]=0;let h=t.map(([y,S])=>{let E=[0,1,2].map(b=>i[S][b]-i[y][b]),g=Math.hypot(...E)||1e-9;return{L:g,c:E.map(b=>b/g)}}),c=o,d=y=>{let S=new Float64Array(3*a);t.forEach(([E,g],b)=>{let{L:R,c:T}=h[b],C=0;for(let L=0;L<3;L++)C+=T[L]*(y[3*g+L]-y[3*E+L]);C/=R;for(let L=0;L<3;L++)S[3*g+L]+=T[L]*C,S[3*E+L]-=T[L]*C});for(let E=0;E<a;E++)for(let g=0;g<3;g++)S[3*E+g]=l[E]?S[3*E+g]+c*y[3*E+g]:0;return S},u=new Float64Array(3*a),p=0;for(let y=0;y<a;y++)if(l[y]&&n[y])for(let S=0;S<3;S++)u[3*y+S]=n[y][S],p+=u[3*y+S]**2;let f=new Float64Array(3*a),_=Float64Array.from(u),x=Float64Array.from(u),m=_.reduce((y,S)=>y+S*S,0);for(let y=0;y<s&&m>r*Math.max(p,1e-30);y++){let S=d(x),E=0;for(let T=0;T<x.length;T++)E+=x[T]*S[T];if(E<=0)break;let g=m/E,b=0;for(let T=0;T<f.length;T++)f[T]+=g*x[T],_[T]-=g*S[T],b+=_[T]*_[T];let R=b/m;m=b;for(let T=0;T<x.length;T++)x[T]=_[T]+R*x[T]}let M=Array.from({length:a},(y,S)=>[f[3*S],f[3*S+1],f[3*S+2]]),v=t.map(([y,S],E)=>{let{L:g,c:b}=h[E],R=0;for(let T=0;T<3;T++)R+=b[T]*(M[S][T]-M[y][T]);return R/g});return{u:M,force:v,residual:p?Math.sqrt(m/p):0}}function Wp(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=Rr(i,t,{max:e}),l=s.length,h=Cr(s,r),c=Math.max(1e-9,...s.map(x=>a(o.get(x)))),d=10,u=s.map((x,m)=>[h[m][0],(.5-a(o.get(x))/c)*2*d,h[m][1]]),p=Math.min(l,Math.max(3,Math.round(l*n))),f=[...Array(p).keys()],_=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:u,bars:r,fixed:f,loads:_.map(x=>[0,-x,0]),weight:_,ground:f.map(x=>s[x])}}function Zp(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var P1=.01,Yp="#60a5fa",Tu="#f87171",Xp="#f59e0b",Jp={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Wp(e.nodes,e.links);if(l.ids.length<4){let I=()=>Ft(l.ids.length,"linked note");return t.stat(I()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${Ft(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:I,today:()=>null,api:{empty:!0}}}let h=Hp(l,{sway:P1}),c=Zp(l,h),d=new Map(e.nodes.map(I=>[I.id,I])),u=ln(e.nodes),p=l.ids.length,f=I=>d.get(l.ids[I]).name,_=new Map(l.ids.map((I,H)=>[I,H])),x=I=>.3+.55*Math.sqrt(Math.max(0,u(d.get(l.ids[I])))),m=Math.max(...c.carry,1e-9),M=o.palette,v=new oe,y=new Ze,S=new Gt,E=new W(0,1,0),g=I=>(i.scene.add(I),I),b=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let R=[!1,!0].map(I=>{let H=[];l.bars.forEach(([ut,gt],wt)=>{if(h.force[wt]<0!==I)return;let It=Math.min(6,Math.round(1+5*c.carry[wt]/m));for(let yt=0;yt<It;yt++)H.push({i:ut,j:gt,phase:(wt*.618+yt/It)%1,dir:I?-1:1})});let ct=(ut,gt)=>{let wt=H[ut],It=((wt.phase+wt.dir*gt*.12)%1+1)%1,yt=l.pos[wt.i],lt=l.pos[wt.j];return[yt[0]+(lt[0]-yt[0])*It,yt[1]+(lt[1]-yt[1])*It,yt[2]+(lt[2]-yt[2])*It]},nt=De(H.length,ct,{color:I?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return g(nt.object),nt}),T=g(new fe(new Se(1,16,12),new Le({roughness:.45}),p)),C=g(new fe(new be(1,1,1,8,1),new Le({roughness:.6}),Math.max(l.bars.length,1))),L=I=>.03+.17*Math.sqrt(c.carry[I]/m),G=n.selected&&_.has(n.selected)?_.get(n.selected):null,A=null,V=null,N=I=>l.bars.map((H,ct)=>H[0]===I||H[1]===I?ct:-1).filter(H=>H>=0),B=I=>h.force[I]<0?"pushed":"pulled",z=I=>c.carry[I].toFixed(c.carry[I]<10?2:1),Y=()=>{if(A!=null)return`${f(l.bars[A][0])} \u2013 ${f(l.bars[A][1])} \xB7 ${B(A)} with ${z(A)}`;let I=V??G;if(I!=null){let H=N(I),ct=H.reduce((nt,ut)=>nt+c.carry[ut],0);return`${f(I)} \xB7 ${b.has(I)?"ground":`sags ${c.sag[I].toFixed(2)}`} \xB7 ${Ft(H.length,"bar")} carrying ${ct.toFixed(1)}`}return`${Ft(p,"note")} \xB7 ${Ft(l.bars.length,"bar")} \xB7 ${Ft(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((H,ct)=>H+ct,0).toFixed(1)}`};function $(){let I=V??G,H=new Set(I!=null?N(I):A!=null?[A]:[]),ct=new Set(A!=null?l.bars[A]:[]);for(let gt=0;gt<p;gt++){let wt=x(gt)*(gt===I?1.4:1);v.makeScale(wt,wt,wt).setPosition(...l.pos[gt]),T.setMatrixAt(gt,v);let It=(I!=null||A!=null)&&gt!==I&&!ct.has(gt)&&!N(gt).some(yt=>H.has(yt));S.set(b.has(gt)?Xp:M[(d.get(l.ids[gt]).cluster||0)%M.length]),gt===I&&S.set(o.fg),It&&S.multiplyScalar(.25),T.setColorAt(gt,S)}l.bars.forEach(([gt,wt],It)=>{let yt=new W(...l.pos[gt]),lt=new W(...l.pos[wt]),Rt=lt.clone().sub(yt),Ct=Rt.length()||1e-6,Tt=L(It)*(H.has(It)?1.6:1);y.setFromUnitVectors(E,Rt.normalize()),v.compose(yt.add(lt).multiplyScalar(.5),y,new W(Tt,Ct,Tt)),C.setMatrixAt(It,v),S.set(h.force[It]<0?Tu:Yp),(I!=null||A!=null)&&!H.has(It)&&S.multiplyScalar(.25),C.setColorAt(It,S)});for(let gt of[T,C])gt.instanceMatrix.needsUpdate=!0,gt.instanceColor&&(gt.instanceColor.needsUpdate=!0);let nt=[],ut=(gt,wt,It)=>nt.push({text:re(wt,34),at:l.pos[gt],dy:-14,color:It});if(I!=null)nt.push({text:re(f(I),34),at:l.pos[I],strong:!0,dy:-18,run:()=>K(I),title:`Open ${f(I)}`});else if(A==null){if(c.sag[c.sagging]>0&&ut(c.sagging,`${f(c.sagging)} sags most`,o.fg),c.weakest>=0){let[gt,wt]=l.bars[c.weakest];ut(c.sag[gt]>=c.sag[wt]?gt:wt,"closest to buckling",Tu)}}else for(let gt of l.bars[A])ut(gt,f(gt),o.fg);t.labels(nt),t.stat(Y())}function K(I){G=I,A=null,$(),a(),s(l.ids[I])}let X=I=>[0,1,2].map(H=>(l.pos[l.bars[I][0]][H]+l.pos[l.bars[I][1]][H])/2),Z=[...l.ids.map((I,H)=>({at:l.pos[H],r:x(H),key:{kind:"note",id:I,tip:`${f(H)} \xB7 ${b.has(H)?"ground":`sags ${c.sag[H].toFixed(2)}`}`}})),...l.bars.map((I,H)=>({at:X(H),r:Math.max(L(H)*2,.35),key:{kind:"bar",id:String(H),tip:`${f(I[0])} \u2013 ${f(I[1])} \xB7 ${B(H)} with ${z(H)}`}}))];return(()=>{let I=Vp({n:p,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},f);t.explain({plain:I.plain,about:I.about,legend:[{color:Yp,text:"pulled"},{color:Tu,text:"pushed"},{color:Xp,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:I.insights.map(H=>({text:H.text,label:H.label,run:()=>{H.bar!=null?(A=H.bar,G=null,$(),a()):K(H.note)}}))})})(),$(),{targets:()=>Z,tick(I){for(let H of R)H.tick(I)},click(I){I.kind==="note"?K(_.get(I.id)):I.kind==="bar"&&(A=+I.id,G=null,$(),a())},hover(I){let H=I&&I.kind==="note"?_.get(I.id):null;H!==V&&(V=H,$())},update(I){"selected"in I&&(G=I.selected&&_.has(I.selected)?_.get(I.selected):null,A=null,$())},stat:Y,today:()=>c.busiest<0?null:{text:`${f(l.bars[c.busiest][0])} \u2013 ${f(l.bars[c.busiest][1])} carries the most (${z(c.busiest)}), ${B(c.busiest)}`,label:"Show it",run:()=>{A=c.busiest,G=null,$(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>G==null?null:l.ids[G],bar:()=>A,notes:()=>l.ids},dispose(){T.material.dispose(),C.material.dispose()}}}};var Au="#f59e0b",Ru="#38bdf8",U1=6,N1=.18,jp=44,qp={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Bp(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let st=()=>Ft(h,"linked note");return t.stat(st()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${Ft(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:st,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(st=>[st.id,st])),d=st=>c.get(l.ids[st]).name,u=new Map(l.ids.map((st,F)=>[st,F])),p=new Gt(Au),f=new Gt(Ru),_=new Gt(o.bg).lerp(new Gt(o.muted),.12),x=new oe,m=new Gt,M=st=>(i.scene.add(st),st),v=l.pos.map(st=>st[0]),y=l.pos.map(st=>st[1]),S=2,E=Math.min(...v)-S,g=Math.max(...v)+S,b=Math.min(...y)-S,R=Math.max(...y)+S,T=(E+g)/2,C=(b+R)/2,L=g-E,G=R-b,A=st=>[l.pos[st][0]-T,l.pos[st][1]-C],V=Math.max(U1,N1*Math.max(L,G)),N=new ti(L,G,jp,jp).rotateX(-Math.PI/2),B=N.attributes.position.count,z=new Float32Array(B*h);for(let st=0;st<B;st++){let F=N.attributes.position.getX(st),w=N.attributes.position.getZ(st),O=0;for(let j=0;j<h;j++){let[it,ht]=A(j),ft=1/((F-it)**2+(w-ht)**2+4);z[st*h+j]=ft,O+=ft}for(let j=0;j<h;j++)z[st*h+j]/=O}N.setAttribute("color",new te(new Float32Array(B*3),3));let Y=M(new le(N,new Le({vertexColors:!0,roughness:.55,metalness:.05,side:Ie,transparent:!0,opacity:.9}))),$=M(new le(N,new Le({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),K=M(new fe(new Se(1,16,12),new Le({roughness:.4}),h)),X=new ye;X.setAttribute("position",new Pn(new Float32Array(l.bars.length*6),3));let Z=M(new fn(X,new tn({color:o.fg,transparent:!0,opacity:.55})));Z.frustumCulled=K.frustumCulled=Y.frustumCulled=$.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let Q=st=>.4+(st<6?.2:0),I=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,H=!1,ct=0,nt=0,ut=!I,gt=I?.25:0,wt=null,It=n.selected&&u.has(n.selected)?u.get(n.selected):null,yt=null,lt=()=>l.modes[nt],Rt=()=>Math.sin(gt*2*Math.PI),Ct=new Float64Array(h),Tt=()=>Eu(lt().vector),kt=st=>lt().vector[st],q=()=>{let st=yt??It;if(st!=null)return`${d(st)} \xB7 ${["swings down","on a nodal line","swings up"][Ns(kt(st))+1]} ${Math.abs(kt(st)).toFixed(2)} in mode ${nt+1}`;let F=Tt();return`Mode ${nt+1} of ${l.modes.length} \xB7 ${F.up.length} up, ${F.down.length} down \xB7 frequency ${lt().freq.toFixed(2)}`};function Et(){let st=Tt(),F=[nt===0?"The cleanest cut of the vault into two halves":`${Ft(st.up.length,"note")} swinging up, ${Ft(st.down.length,"note")} down, ${Ft(st.rest.length,"note")} on a nodal line`];t.controls({lines:F,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:nt===0,run:()=>$t(nt-1)},{label:`Mode ${nt+1}`,title:"Back to mode 1, the slowest",run:()=>$t(0)},{label:"\u25B6",title:"Next mode (faster)",off:nt===l.modes.length-1,run:()=>$t(nt+1)},{label:ut?"Hold":"Ring",title:ut?"Hold the sheet still":"Let the sheet ring",run:()=>{ut=!ut,wt=null,Et(),a()}}]})}function Dt(){let st=[],F=lt().vector,w=F.indexOf(Math.max(...F)),O=F.indexOf(Math.min(...F)),j=yt??It,it=(ht,ft,rt)=>st.push({text:re(ft,34),at:[A(ht)[0],0,A(ht)[1]],dy:-14,color:rt});j!=null?st.push({text:re(d(j),34),at:[A(j)[0],0,A(j)[1]],strong:!0,dy:-18,run:()=>ce(j),title:`Open ${d(j)}`}):(it(w,d(w),Au),O!==w&&it(O,d(O),Ru)),t.labels(st)}function Jt(){let st=lt().vector,F=N.attributes.color;for(let w=0;w<B;w++){let O=0;for(let j=0;j<h;j++)O+=z[w*h+j]*st[j];m.copy(_).lerp(O>=0?p:f,Math.min(1,Math.abs(O)**.8*1.25)),F.setXYZ(w,m.r,m.g,m.b)}F.needsUpdate=!0,tt()}function jt(){let st=zp({bars:l.bars,vector:lt().vector,freq:lt().freq,k:nt,count:l.modes.length},d);t.explain({plain:st.plain,about:st.about,legend:[{color:Au,text:"swings up"},{color:Ru,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:st.insights.map(F=>({text:F.text,label:F.label,run:()=>{F.note!=null?ce(F.note):(It=null,$t(nt))}}))})}function tt(){Dt(),t.stat(q())}function ue(){let st=lt().vector,F=Rt(),w=N.attributes.position;for(let j=0;j<B;j++){let it=0;for(let ht=0;ht<h;ht++)it+=z[j*h+ht]*st[ht];w.setY(j,it*V*F)}w.needsUpdate=!0,N.computeVertexNormals();let O=X.attributes.position;for(let j=0;j<h;j++)Ct[j]=st[j]*V*F;l.bars.forEach(([j,it],ht)=>{let[ft,rt]=A(j),[dt,Vt]=A(it);O.setXYZ(2*ht,ft,Ct[j]+.05,rt),O.setXYZ(2*ht+1,dt,Ct[it]+.05,Vt)}),O.needsUpdate=!0;for(let j=0;j<h;j++){let[it,ht]=A(j),ft=j===(yt??It),rt=Q(j)*(ft?1.5:1);x.makeScale(rt,rt,rt).setPosition(it,Ct[j]+rt*.6,ht),K.setMatrixAt(j,x),Ns(st[j])?m.copy(_).lerp(st[j]>0?p:f,Math.min(1,Math.abs(st[j])**.8*1.25+.25)):m.set(o.muted),ft&&m.set(o.fg),K.setColorAt(j,m)}K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0)}function $t(st){nt=Math.max(0,Math.min(l.modes.length-1,st)),Jt(),jt(),Et(),ue(),a()}function ce(st){It=st,tt(),ue(),a(),s(l.ids[st])}let k=()=>l.ids.map((st,F)=>{let[w,O]=A(F);return{at:[w,Ct[F]+.4,O],r:Q(F)*1.2,key:{kind:"note",id:st,tip:`${d(F)} \xB7 ${["down","still","up"][Ns(kt(F))+1]} ${Math.abs(kt(F)).toFixed(2)}`}}}),At=()=>{H=!0,clearTimeout(ct)},xt=()=>{clearTimeout(ct),ct=setTimeout(()=>{H=!1,wt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",At,!0),addEventListener("pointerup",xt),addEventListener("pointercancel",xt),jt(),Jt(),Et(),ue(),{targets:k,click(st){st.kind==="note"&&ce(u.get(st.id))},hover(st){let F=st&&st.kind==="note"?u.get(st.id):null;F!==yt&&(yt=F,tt(),ue())},update(st){"selected"in st&&(It=st.selected&&u.has(st.selected)?u.get(st.selected):null,tt(),ue())},frame(){if(ut&&!H){let st=performance.now();wt!=null&&(gt=(gt+(st-wt)/1e3*.5*Math.min(2.2,.45+lt().freq*.8))%1),wt=st,ue(),a()}else wt=null},stat:q,today:()=>{let st=Eu(l.modes[0].vector);return{text:`The vault's cleanest cut is ${st.up.length} notes against ${st.down.length}`,label:"Show it",run:()=>{It=null,$t(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>nt,setMode:$t,playing:()=>ut,moving:()=>ut&&!H,hold(st){ut=!1,st!=null&&(gt=st),ue(),Et(),a()},span:()=>Math.max(L,G),rise:()=>V,selected:()=>It==null?null:l.ids[It],heights:()=>Array.from(Ct),sheetHeights:()=>Array.from(N.attributes.position.array.filter((st,F)=>F%3===1)),split:Tt,tones:()=>l.ids.map((st,F)=>(K.getColorAt(F,m),m.getHexString()))},dispose(){clearTimeout(ct),i.canvas.removeEventListener("pointerdown",At,!0),removeEventListener("pointerup",xt),removeEventListener("pointercancel",xt);for(let st of[Y,$,K,Z])st.material.dispose();N.dispose(),X.dispose()}}}};function Cu(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,d],u)=>{let p=e[u];for(let[f,_]of[[c,d],[d,c]])o[f]>=0&&(l[o[f]][o[f]]+=p,o[_]>=0&&(l[o[f]][o[_]]-=p))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let d=c;for(let p=c+1;p<a;p++)Math.abs(l[p][c])>Math.abs(l[d][c])&&(d=p);[l[c],l[d]]=[l[d],l[c]];let u=l[c][c];if(!(Math.abs(u)<1e-300))for(let p=c+1;p<a;p++){let f=l[p][c]/u;if(f)for(let _=c;_<=a;_++)l[p][_]-=f*l[c][_]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let d=l[c][a];for(let u=c+1;u<a;u++)d-=l[c][u]*h[u];h[c]=Math.abs(l[c][c])<1e-300?0:d/l[c][c]}return Array.from({length:i},(c,d)=>o[d]>=0?h[o[d]]:0)}function F1(i,t,e,n,s,r){let o=Cu(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function D1(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],d=Math.max(1,Math.floor(s/(a-1)));for(let u=0;u<s&&n.length;u++){let[p,f]=n[u%n.length],_=F1(i,t,h,l,p,f);for(let x=0;x<h.length;x++)h[x]=Math.max(o,h[x]+r*(Math.abs(_[x])-h[x]));(u+1)%d===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function L1(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var k1=24;function Qp(i,t,{max:e=80,hubs:n=6,hubMax:s=k1,steps:r=200}={}){let{ids:o,bars:a,own:l}=Rr(i,t,{max:e,hubs:s}),h=o.map((m,M)=>l.get(m).moc?M:-1).filter(m=>m>=0),c=h.length>=2?"hubs":"top",d=o.map((m,M)=>M).filter(m=>!h.includes(m)),u=c==="hubs"?h:d.slice(0,Math.min(n,d.length)),p=[];for(let m=0;m<u.length;m++)for(let M=m+1;M<u.length;M++)p.push([u[m],u[M]]);let f=p.length?D1(o.length,a,{pairs:p,steps:Math.max(r,p.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:_,kept:x}=L1(f.D);return{ids:o,bars:a,pos:Cr(o,a),hubs:u,fed:c,D:f.D,frames:f.frames,share:_,kept:x}}function Kp(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $p(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function Dc(i,t,e){if(e.length<2)return 0;let n=$p(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:Cu(i,t,s,e[a],e[l])[e[a]];return r/o}function tm(i,t,e){if(i<2)return null;let n=$p(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let f=0;f<i;f++)r.has(n[f])?s[f]=o++:r.add(n[f]);let a=Array.from({length:o},(f,_)=>{let x=new Float64Array(2*o);return x[o+_]=1,x});for(let[f,_]of t){let x=s[f],m=s[_];x>=0&&a[x][x]++,m>=0&&a[m][m]++,x>=0&&m>=0&&(a[x][m]--,a[m][x]--)}for(let f=0;f<o;f++){let _=f;for(let m=f+1;m<o;m++)Math.abs(a[m][f])>Math.abs(a[_][f])&&(_=m);[a[f],a[_]]=[a[_],a[f]];let x=a[f][f];for(let m=f;m<2*o;m++)a[f][m]/=x;for(let m=0;m<o;m++){if(m===f||!a[m][f])continue;let M=a[m][f];for(let v=f;v<2*o;v++)a[m][v]-=M*a[f][v]}}let l=(f,_)=>s[f]<0||s[_]<0?0:a[s[f]][o+s[_]],h=(f,_)=>l(f,f)+l(_,_)-2*l(f,_),c=[];for(let f=0;f<e.length;f++)for(let _=f+1;_<e.length;_++)c.push([e[f],e[_]]);let d=(f,_)=>n[f]!==n[_],u=(f,_)=>d(f,_)?i:h(f,_),p=f=>c.length?c.reduce((_,[x,m])=>_+f(x,m),0)/c.length:0;return{base:p(u),after:([f,_])=>{if(d(f,_))return p((m,M)=>n[m]===n[f]&&n[M]===n[_]?h(m,f)+1+h(_,M):n[m]===n[_]&&n[M]===n[f]?h(m,_)+1+h(f,M):u(m,M));let x=h(f,_);return p((m,M)=>{if(d(m,M)||n[m]!==n[f])return u(m,M);let v=l(m,f)-l(m,_)-l(M,f)+l(M,_);return h(m,M)-v*v/(1+x)})}}}var Ir=(i,t)=>i<t?i+","+t:t+","+i;function B1(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(Ir(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function O1(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?tm(i,t,e):o,h=l?l.base:Dc(i,t,e),c=m=>l?l.after(m):Dc(i,[...t,m],e),d=new Set(t.map(([m,M])=>Ir(m,M))),u=a&&a.length?new Set(a):null;if(n[0]===n[1]||d.has(Ir(n[0],n[1]))||u&&(u.has(n[0])||u.has(n[1])))return{gain:0,p:1,valid:!1};let p=h-c(n),f=Kp(r),_=0,x=new Set(d);x.add(Ir(n[0],n[1]));for(let m=0;m<s;m++){let M=B1(i,x,f,u);if(!M)break;h-c(M)>=p&&_++}return{gain:p,p:(1+_)/(1+s),valid:!0}}function V1(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=tm(i,t,e);return n.map(c=>({link:c,...O1(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,d)=>d.gain-c.gain||c.p-d.p)}function z1(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>Ir(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(Ir(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=Kp(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function em(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([p,f])=>[p,f]),d=[],u=Dc(i,c,e);for(let p=0;p<n;p++){let f=V1(i,c,e,z1(i,c,{max:s,seed:o+p,skip:h}),{shuffles:r,seed:o+p,alpha:a,minGain:l,skip:h})[0];if(!f)break;c=[...c,f.link],d.push(f)}return{added:d,before:u,after:Dc(i,c,e)}}var G1=8,Iu=.1,nm={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Qp(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let U=()=>Ft(h,"linked note");return t.stat(U()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${Ft(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:U,today:()=>null,api:{empty:!0}}}let d=new Map(e.nodes.map(U=>[U.id,U])),u=U=>d.get(l.ids[U]).name,p=new Map(l.ids.map((U,at)=>[U,at])),f=l.fed==="hubs"?"hubs":"most linked notes",_=new Set(l.hubs),x=Math.max(...l.D,1e-12),m=U=>(i.scene.add(U),U),M=l.pos.map(U=>U[0]),v=l.pos.map(U=>U[1]),y=(Math.min(...M)+Math.max(...M))/2,S=(Math.min(...v)+Math.max(...v))/2,E=20,g=Math.max(1e-9,...l.pos.map(U=>Math.hypot(U[0]-y,U[1]-S))),b=E/g,R=U=>[(l.pos[U][0]-y)*b,(l.pos[U][1]-S)*b],T=9,C=new Float64Array(h),L=[],G=U=>[R(U)[0],C[U],R(U)[1]],A=()=>{let U=new Float64Array(h);l.bars.forEach(([ot,Ut],Bt)=>{let Ht=Tt[Bt]/x;U[ot]+=Ht,U[Ut]+=Ht});let at=Math.max(...U,1e-9);for(let ot=0;ot<h;ot++)C[ot]=T*Math.sqrt(U[ot]/at)*(_.has(ot)?1:.85)},V=new oe,N=new Gt,B=new Gt(o.bg).lerp(new Gt(o.muted),.55),z=new Gt("#f59e0b"),Y=new Gt(o.accent||"#38bdf8"),$=new Gt(o.fg),K=new W(0,1,0),X=new W,Z=new W,Q=new Ze,I=new W,H=m(new fe(new be(1,1,1,10,1),new Le({roughness:.5}),l.bars.length)),ct=m(new fe(new Se(1,16,12),new Le({roughness:.4}),h));H.frustumCulled=ct.frustumCulled=!1;let nt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ut=nt?c:0,gt=!nt,wt=null,It=n.selected&&p.has(n.selected)?p.get(n.selected):null,yt=null,lt=()=>{let U=l.frames[Math.floor(ut)],at=l.frames[Math.min(c,Math.floor(ut)+1)],ot=ut-Math.floor(ut);return Array.from(U,(Ut,Bt)=>Ut+(at[Bt]-Ut)*ot)},Rt=U=>U.filter(at=>at/x>=Iu).length,Ct=U=>_.has(U)?.75:.4,Tt=lt(),kt=new Float64Array(h),q=new Float64Array(h).fill(1/0);for(let U=0;U<=c;U++)Tt=l.frames[U],A(),C.forEach((at,ot)=>{kt[ot]=Math.max(kt[ot],at),q[ot]=Math.min(q[ot],at)});Tt=lt(),A();let Et=2,Dt=[..._],Jt=De(Math.max(1,Dt.length),U=>Dt[U]===void 0?[0,-99,0]:G(Dt[U]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),jt=De(l.bars.length*Et,(U,at)=>{let ot=U%l.bars.length,[Ut,Bt]=l.bars[ot],Ht=Tt[ot]/x>=Iu,[J,Nt]=C[Ut]<=C[Bt]?[Ut,Bt]:[Bt,Ut];if(!Ht)return G(J);let _t=(at*.35+Math.floor(U/l.bars.length)/Et+ot*.173)%1,zt=G(J),Ot=G(Nt);return[0,1,2].map(Lt=>zt[Lt]+(Ot[Lt]-zt[Lt])*_t)},{size:8,color:"#fde68a",opacity:.95}),tt=[Jt,jt];for(let U of tt)m(U.object);i.sky({top:"#04060c",haze:"#0e121c"});let ue=()=>{let U=yt??It;if(U!=null){let at=l.bars.map((Ut,Bt)=>Ut[0]===U||Ut[1]===U?Bt:-1).filter(Ut=>Ut>=0),ot=at.filter(Ut=>Tt[Ut]/x>=Iu).length;return`${u(U)} \xB7 ${_.has(U)?"hub \xB7 ":""}${ot} of ${Ft(at.length,"link")} carry on`}return`${Rt(Tt)} of ${Ft(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${f} \xB7 step ${Math.round(ut)} of ${c}`};function $t(){let U=ut>=c;t.controls({lines:[U?`The links that carry flow between the ${f}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:gt&&!U?"Hold":U?"Grow again":"Play",title:gt&&!U?"Hold the growth":U?"Start again from tubes of equal width":"Let the mould grow",run:()=>{ut>=c&&(ut=0),gt=!(gt&&!U),wt=null,k(),a()}},{label:"Start",title:"Back to tubes of equal width",off:ut===0,run:()=>{ut=0,gt=!1,wt=null,k(),a()}},{label:"End",title:"Jump to the finished backbone",off:ut>=c,run:()=>{ut=c,gt=!1,k(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${f}, and test each against random links`,run:rt}]})}function ce(){let U=[],at=yt??It;L.length=0;let ot=(Ut,Bt)=>{Bt.at=G(Ut),L.push([Ut,Bt.at]),U.push(Bt)};for(let Ut of l.hubs.slice(0,4))Ut!==at&&ot(Ut,{text:re(u(Ut),30),dy:-16,color:o.accent});at!=null&&ot(at,{text:re(u(at),34),strong:!0,dy:-20,run:()=>xt(at),title:`Open ${u(at)}`}),t.labels(U)}function k(){Tt=lt(),At(),ce(),$t(),t.stat(ue())}function At(){A(),l.bars.forEach(([U,at],ot)=>{let[Ut,Bt,Ht]=G(U),[J,Nt,_t]=G(at),zt=Math.min(1,Tt[ot]/x),Ot=.05+.4*Math.sqrt(zt);X.set(J-Ut,Nt-Bt,_t-Ht);let Lt=X.length()||1e-6;X.normalize(),Z.set((Ut+J)/2,(Bt+Nt)/2,(Ht+_t)/2),Q.setFromUnitVectors(K,X),I.set(Ot,Lt,Ot),V.compose(Z,Q,I),H.setMatrixAt(ot,V),N.copy(B).lerp(z,Math.min(1,Math.sqrt(zt)*1.1)),H.setColorAt(ot,N)}),H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0);for(let U=0;U<h;U++){let[at,ot,Ut]=G(U),Bt=U===(yt??It),Ht=Ct(U)*(Bt?1.4:1);V.makeScale(Ht,Ht,Ht).setPosition(at,ot,Ut),ct.setMatrixAt(U,V),N.copy(_.has(U)?Y:B).lerp($,_.has(U)?0:.35),Bt&&N.copy($),ct.setColorAt(U,N)}for(let[U,at]of L)at[1]=C[U];ct.instanceMatrix.needsUpdate=!0,ct.instanceColor&&(ct.instanceColor.needsUpdate=!0)}function xt(U){It=U,k(),a(),s(l.ids[U])}let st=()=>l.ids.flatMap((U,at)=>[kt[at],q[at]].map(ot=>[R(at)[0],ot,R(at)[1]])),F=()=>l.ids.map((U,at)=>({at:G(at),r:Ct(at)*1.3,key:{kind:"note",id:U,tip:`${u(at)}${_.has(at)?" \xB7 hub":""}`}})),w=Gp({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((U,at)=>at)},u),O=null,j=new Set,it=()=>{j.clear();for(let U of n.declined||[])j.add(U.from+">"+U.to)};it();let ht=()=>O?O.rows.filter(U=>!j.has(U.from+">"+U.to)):[],ft=U=>{let at=U.from+">"+U.to,ot=[p.get(U.from),p.get(U.to)],Ut=`about 1 in ${Math.max(2,Math.round(1/U.p))}`;return{text:`Link ${u(ot[0])} to ${u(ot[1])}: routes between your ${f} get ${Math.max(1,Math.round(U.pct*100))}% shorter. A random link would do this ${Ut} times.`,label:"Add link",title:`Add a link between ${u(ot[0])} and ${u(ot[1])}`,run:()=>{j.add(at),dt(),r("add-link",{from:U.from,to:U.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{j.add(at),dt(),r("decline-link",{from:U.from,to:U.to})}},{label:"Show",title:`Show ${u(ot[0])}`,run:()=>xt(ot[0])}]}};function rt(){let U=em(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),at=U.before;O={rows:U.added.map(Ut=>{let Bt={from:l.ids[Ut.link[0]],to:l.ids[Ut.link[1]],p:Ut.p,pct:at>0?Ut.gain/at:0};return at-=Ut.gain,Bt})},it(),dt(),t.card(!0)}function dt(){let U=ht(),at=O&&!U.length?[{text:O.rows.length?"No more links to test.":`No link does better than a random one would. Your ${f} already reach each other about as well as links can.`,label:"Show it",run:()=>{It=null,ut=c,gt=!1,k(),a()}}]:[];t.explain({plain:w.plain,about:w.about,legend:Vt,insights:[...U.map(ft),...at,...w.insights.map(ot=>({text:ot.text,label:ot.label,run:()=>{ot.note!=null?xt(ot.note):(It=null,ut=c,gt=!1,k(),a())}}))]})}let Vt=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return dt(),k(),{targets:F,framing:st,keep:()=>l.hubs.flatMap(U=>[[R(U)[0],kt[U],R(U)[1]],[R(U)[0],q[U],R(U)[1]]]),click(U){U.kind==="note"&&xt(p.get(U.id))},hover(U){let at=U&&U.kind==="note"?p.get(U.id):null;at!==yt&&(yt=at,k())},update(U){"declined"in U&&(n={...n,declined:U.declined},O&&(it(),dt())),"selected"in U&&(It=U.selected&&p.has(U.selected)?p.get(U.selected):null,k())},frame(){if(gt&&ut<c){let U=performance.now();wt!=null&&(ut=Math.min(c,ut+(U-wt)/1e3*G1)),wt=U,ut>=c?(gt=!1,k()):(Tt=lt(),At(),t.stat(ue())),a()}else wt=null},tick(U){for(let at of tt)at.tick(U)},stat:ue,today:()=>({text:`${Rt(l.frames[c])} of ${Ft(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${f}`,label:"Show it",run:()=>{It=null,ut=c,gt=!1,k()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(U=>l.ids[U]),step:()=>ut,steps:()=>c,playing:()=>gt&&ut<c,widths:()=>Array.from(Tt),final:()=>Array.from(l.D),setStep(U){ut=Math.max(0,Math.min(c,U)),gt=!1,k(),a()},hold(){gt=!1,k()},selected:()=>It==null?null:l.ids[It],carrying:()=>Rt(Tt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(G)},dispose(){for(let U of tt)i.scene.remove(U.object),U.object.geometry.dispose(),U.object.material.dispose();for(let U of[H,ct])U.material.dispose(),U.geometry.dispose()}}}};function Lc(i,{linkedOnly:t=!0}={}){let e=ln(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!qe(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var as=i=>{let t=Ve(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};var li=Math.PI*2,Pu=2.6,im=(i,t)=>{let e=t.filter(Boolean),n=e.filter(s=>Math.abs(s.x-i)<Pu);return[i,0,n.length?Math.max(...n.map(s=>s.z+Math.sqrt(Pu**2-(s.x-i)**2))):Math.max(...e.map(s=>s.z))+Pu]},Bc=(i,t,e,n,s)=>[i+n*Math.cos(e)+s*Math.sin(e),t-n*Math.sin(e)+s*Math.cos(e)];function Uu(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,h]=i[r];a>e!=h>e&&t<(l-o)*(e-a)/(h-a)+o&&(n=!n)}return n}function oi(i,t,e){let n=1/0;for(let s=1;s<i.length;s++){let[r,o]=i[s-1],a=i[s][0]-r,l=i[s][1]-o,h=Math.max(0,Math.min(1,((t-r)*a+(e-o)*l)/(a*a+l*l||1)));n=Math.min(n,Math.hypot(t-r-a*h,e-o-l*h))}return n}function Nu(i){let t=i.slice(1).map(([n,s],r)=>{let[o,a]=i[r];return{ax:o,az:a,dx:n-o,dz:s-a,run:Math.hypot(n-o,s-a)}}).filter(n=>n.run>1e-9),e=t.reduce((n,s)=>n+s.run,0);return{length:e,at(n){let s=Math.max(0,Math.min(e,n)),r=0;for(;r<t.length-1&&s>t[r].run;)s-=t[r++].run;let o=t[r]||{ax:i[0][0],az:i[0][1],dx:1,dz:0,run:1},a=Math.min(1,s/o.run);return{x:o.ax+o.dx*a,z:o.az+o.dz*a,dx:o.dx/o.run,dz:o.dz/o.run}}}}var ai=(i,t,e,n=36,s=()=>0)=>Array.from({length:n},(r,o)=>{let a=o/n*li,l=e+s(o);return[i+l*Math.sin(a),t+l*Math.cos(a)]}),kc=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],ls=i=>[...i,i[0]];function sm(i,{from:t,span:e,inner:n,cycle:s,avenue:r}){let o=(S,E)=>[S*Math.sin(E),S*Math.cos(E)],a=(S,E,g)=>{let b=Math.max(2,Math.ceil((g-E)/.09));return Array.from({length:b+1},(R,T)=>o(S,E+(g-E)*T/b))},l=(S,E,g,b)=>[...a(S,g,b),...a(E,g,b).reverse()],h=i.reduce((S,E)=>S+E.n+1,0),c=i.map(S=>Math.max(S.n+1,h/i.length*.4)),d=c.reduce((S,E)=>S+E,0),u=[],p=[],f=[],_=[],x=t;i.forEach((S,E)=>{let g=e*c[E]/d,b=x,R=x+g,T=(b+R)/2;x=R;let C=S.n+(S.hall?1:0),L=[],G=n,A=n;for(let K=0;L.length<C;K++){let[X,Z,Q]=s[K%s.length];if(X==="row"){let I=G+Z/2,H=(r/2+1.15)/(I-1.2),ct=2.4/(I-1),nt=g-2*H,ut=nt<0?0:Math.floor(nt/ct)+1,gt=Math.min(ut,C-L.length),wt=Array.from({length:gt},(It,yt)=>T+(yt-(gt-1)/2)*ct).sort((It,yt)=>Math.abs(It-T)-Math.abs(yt-T)||It-yt);for(let It of wt){let[yt,lt]=o(I,It);L.push({x:yt,z:lt,a:Q>0?It:It+Math.PI})}gt&&(A=G+Z)}else X==="road"?p.push({pts:a(G+Z/2,b,R),w:Z,d:E,r:G}):f.push({poly:l(G,G+Z,b,R),d:E,r:G});G+=Z}let V=s.find(K=>K[0]==="road")[1],N=A+V+.1;p.push({pts:a(A+V/2,b,R),w:V,d:E,r:A});let[B,z]=o(N+1.3,T),[Y,$]=o((n+N)/2,T);u.push({hall:S.hall?L[0]:null,lots:L.slice(S.hall?1:0),poly:l(n,N+1.3+.2,b,R),centre:[Y,$],nameAt:[B,0,z],edge:N}),_.push([b,R,N])});let m=S=>S.filter(E=>E.r<u[E.d].edge-.2).map(({r:E,...g})=>g),M=e>=li-1e-6,v=M?_.length:_.length+1,y=Array.from({length:_.length?v:0},(S,E)=>{let g=_[(E-1+_.length)%_.length],b=_[E%_.length],R=Math.max(M||E>0?g[2]:0,M||E<_.length?b[2]:0),T=E<_.length?b[0]:g[1];return{pts:[o(n-.6,T),o(R,T)],w:r,d:-1}});return{blocks:u.map(({edge:S,...E})=>E),roads:[...m(p),...y,{pts:ls(ai(0,0,n-.6,48)),w:1.2,d:-1}],water:m(f),greens:[{poly:ai(0,0,n-1.6,36),d:-1}],centre:[0,0],monument:e>=li-1e-6?[[-1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[0,2.6,0,2.9,.8,1.3,"#e6dcc3"]]:[]}}var H1=i=>sm(i,{from:0,span:li,inner:8,avenue:1.8,cycle:[["road",1.2],["row",2.4,-1],["row",2.4,1]]}),W1=i=>sm(i,{from:Math.PI*.28,span:Math.PI*1.44,inner:9,avenue:1.6,cycle:[["water",1.8],["road",1],["row",2.4,-1],["row",2.4,1],["road",1]]});function Z1({n:i,hall:t}){let s=[],r=[2.75],o=2.2+1.1,a=0;for(;s.length<i;){let h=o+1.2,c=h-2.4,d=c<0?0:Math.floor(c*2/2.4)+1,u=a%2===1;for(let[p,f]of[[[0,-1],0],[[-1,0],Math.PI/2],[[1,0],-Math.PI/2],[[0,1],Math.PI]])for(let _=0;_<d&&s.length<i;_++){let x=(d%2?Math.ceil(_/2)*(_%2?1:-1):(Math.floor(_/2)+.5)*(_%2?-1:1))*2.4;s.push({x:p[0]?p[0]*h:x,z:p[1]?p[1]*h:x,a:u?f+Math.PI:f})}o+=2.4,a++,a%2===0&&s.length<i&&(r.push(o+1.1/2),o+=1.1)}r.push(o+1.1/2);let l=o+1.1+.1;return{lots:s,hall:t?{x:0,z:0,a:0}:null,green:2.2,streets:r,half:l,front:l+1.3}}function Y1(i){let t=i.map(Z1),e=c=>c.half*2,n=c=>c.half+c.front,s=Math.max(Math.sqrt(t.reduce((c,d)=>c+e(d)*n(d),0)*1.5),...t.map(e)),r=[];t.forEach((c,d)=>{let u=r[r.length-1];u&&u.width+e(c)<=s?(u.list.push([c,d]),u.width+=e(c),u.deep=Math.max(u.deep,n(c))):r.push({list:[[c,d]],width:e(c),deep:n(c)})});let o=[],a=[],l=[],h=0;for(let c of r){let d=-c.width/2;for(let[u,p]of c.list){let f=d+u.half,_=h+(c.deep-n(u))/2+u.half;d+=e(u);let x=m=>m&&{x:m.x+f,z:m.z+_,a:m.a};o[p]={lots:u.lots.map(x),hall:x(u.hall),poly:kc(f-u.half,_-u.half,f+u.half,_+u.front),centre:[f,_],nameAt:im(f,[...u.lots.map(x),x(u.hall)])},l.push({poly:kc(f-u.green,_-u.green,f+u.green,_+u.green),d:p});for(let m of u.streets)a.push({pts:ls(kc(f-m,_-m,f+m,_+m)),w:1.1,d:p})}h+=c.deep}return{blocks:o,roads:a,water:[],greens:l,centre:[0,h/2]}}function X1(i,t,e=1){let n=[];return i.forEach((s,r)=>{let o=r?null:[0,0];for(let[a,[l,h]]of n.entries())for(let c=0;r&&c<48;c++){let d=c/48*li,u=i[a]+s+t,p=l+u*Math.sin(d),f=h+u*Math.cos(d),_=p*p+f*f*e;(!o||_<o[2])&&n.every(([x,m],M)=>Math.hypot(p-x,f-m)>=i[M]+s+t-.01)&&(o=[p,f,_])}n.push([o[0],o[1]])}),n}function J1(i){let h=i.reduce((C,L)=>C+L.n+1,0),c=Math.max(1,Math.min(3,Math.round(Math.sqrt(h)/8))),d=[],u=[];for(let C=0,L=1.1/2+1.1;C<c;C++)d.push(L,L+2.65),C+1<c&&u.push(L+2.65+1.9),L+=2.65+1.9*2;let p=d[d.length-1]+1.5,f=1296/(4*Math.PI*Math.PI*p*2),_=C=>{let L=[Math.sin(C),Math.cos(C)],G=[L[1],-L[0]];return{at:(V,N=0)=>{let B=(V-5.5)/36*li,z=f*Math.sin(B),Y=f*li*Math.cos(B)/36,$=Math.hypot(1,Y),K=(G[0]-L[0]*Y)/$,X=(G[1]-L[1]*Y)/$;return[L[0]*V+G[0]*z+K*N,L[1]*V+G[1]*z+X*N]},end:5.5,line:[],lots:[]}},x=[Math.PI,Math.PI/3,-Math.PI/3].map(_),m=(C,L)=>{let G=[];for(let A=5.5-1;A<L;A+=.6)G.push(C.at(A));return G.push(C.at(L)),G};for(let C of x)C.guide=m(C,5.5+h*3+40);let M=[],v=[],y=[],S=[],E=[],g=(C,L)=>E.every(G=>Math.hypot(G.x-C,G.z-L)>=2.56);i.forEach(({n:C,hall:L},G)=>{let A=x.reduce((nt,ut)=>ut.end<nt.end-.01?ut:nt),V=x.filter(nt=>nt!==A),N=A.end+6,B=C+(L?1:0),z=[];for(let nt of[-1,1]){let ut=[A.at(A.end+2)];for(let gt=.7;gt<=p;gt+=.7){let[wt,It]=A.at(A.end+2+.7*Math.sin(gt/2.5),nt*gt);if(!g(wt,It)||V.some(yt=>oi(yt.guide,wt,It)<p))break;ut.push([wt,It])}ut.length>2&&(S.push(ut),v.push({pts:ut,w:.9,d:G}))}let Y=N;for(let nt=N;z.length<B&&nt<N+B*3+200;nt+=.15)for(let[ut,gt]of d.entries())for(let wt of[-1,1]){if(z.length>=B)break;let[It,yt]=A.at(nt,wt*gt),[lt,Rt]=A.at(nt);if(!g(It,yt)||oi(A.guide,It,yt)<1.1/2+.9||S.some(Tt=>oi(Tt,It,yt)<1.4)||Math.hypot(It,yt)<5.5+1.8||u.some(Tt=>Math.abs(oi(A.guide,It,yt)-Tt)<1.4)||V.some(Tt=>oi(Tt.guide,It,yt)-oi(A.guide,It,yt)<2.8))continue;let Ct={x:It,z:yt,a:Math.atan2(lt-It,Rt-yt),s:nt,row:ut};z.push(Ct),E.push(Ct),Y=nt}A.end=Y;let $=(nt,ut)=>{let gt=0;for(;gt+.4<=p;){let[wt,It]=A.at(nt,ut*(gt+.4));if(V.some(yt=>oi(yt.guide,wt,It)<gt+.4))break;gt+=.4}return A.at(nt,ut*gt)},K=[];for(let nt=N-2.4;nt<Y+2.4;nt+=.8)K.push(nt);K.push(Y+2.4);let X=[...K.map(nt=>$(nt,1)),...[...K].reverse().map(nt=>$(nt,-1))];for(let nt of u)for(let ut of[-1,1]){let gt=K.filter(wt=>wt>=N-1&&wt<=Y+1).map(wt=>A.at(wt,ut*nt)).filter(([wt,It])=>V.every(yt=>oi(yt.guide,wt,It)>nt+1));gt.length>2&&v.push({pts:gt,w:.9,d:G})}let Z=(N+Y)/2,[Q,...I]=z,H=(L?I:z).sort((nt,ut)=>nt.row-ut.row||Math.abs(nt.s-Z)-Math.abs(ut.s-Z)),ct=nt=>nt&&{x:nt.x,z:nt.z,a:nt.a};M[G]={lots:H.map(ct),hall:L?ct(Q):null,poly:X,centre:A.at(Z),nameAt:(([nt,ut])=>[nt,0,ut])(A.at(N-1.8))}});let b=x.filter(C=>C.end>5.5).map(C=>({pts:m(C,C.end+2.4),w:1.1,d:-1})),R=[[1.4,2.8],[4.2,2.8]].map(([C,L])=>({pts:ls(ai(0,0,C,36)),w:L,d:-1})),T=[[0,4.5,3.6,.9,9,.9,"#b0603a"],[0,9.4,3.6,1.3,.9,1.3,"#e8e4da"],[0,10.3,3.6,.7,.9,.7,"#b0603a"]];return{blocks:M,roads:[...b,...R,...v],water:[],greens:y,monument:T,centre:[0,0]}}function j1(i){let s=f=>11.5+8*f/li,r=(f,_=0)=>{let x=s(f)+_;return[x*Math.sin(f),x*Math.cos(f)]},o=(f,_,x)=>{let m=Math.max(2,Math.ceil((_-f)/.09));return Array.from({length:m+1},(M,v)=>r(f+(_-f)*v/m,x))},a=(f,_,x,m)=>[...o(f,_,x),...o(f,_,m).reverse()],l=[],h=[],c=[],d=0;i.forEach(({n:f,hall:_},x)=>{let m=d,M=m+(5-2.2)/s(m),v=[],y=f+(_?1:0),S=R=>2.45/(s(R)-2.2);d+=5/s(d);let E=d;for(;v.length<y;){for(let R of[-1,1])if(v.length<y){let[T,C]=r(d,R*1.2);v.push({x:T,z:C,a:R>0?d:d+Math.PI})}E=d,d+=S(d)}d=E+1.65/(s(E)-2.2);let[g,b]=r(M);l.push({hall:_?v[0]:null,lots:v.slice(_?1:0),poly:a(m,d,-3.35,3.35),centre:r((m+d)/2),nameAt:[g,0,b]});for(let R of[-2.85,2.85])h.push({pts:o(m,d,R),w:.9,d:x});h.push({pts:[r(m+.5/s(m),-2.85),r(m+.5/s(m),2.85)],w:.9,d:x}),c.push({poly:a(m,d,3.4,4.6),d:x})});let u=[[5,"#8d8a83"],[3.8,"#e8e4da"],[3,"#3f4a56"],[2.4,"#e8e4da"],[1.8,"#3f4a56"],[1.2,"#e8e4da"],[.7,"#facc15"]].map(([f,_],x)=>[0,.45+x*.8,0,f,x%2||!x?.9:.7,f,_]),p=[...ls(ai(0,0,6.8,36)),...ls(ai(0,0,5.4,36)).reverse()];return{blocks:l,roads:[...h,{pts:ls(ai(0,0,4.6,36)),w:.9,d:-1}],water:[...c,{poly:p,d:-1}],greens:[{poly:ai(0,0,4,28),d:-1}],monument:u,centre:[0,0]}}function q1({n:i,hall:t}){let e=[],n=[2],s=3.5,r=0,o=s;for(;e.length<i;){let a=Math.asin(Math.min(.95,1.75/(s-.9))),l=(2.4+.05)/(s-.9),h=li-a*2,c=Math.max(1,Math.floor(h/l)),d=Math.min(c,i-e.length),u=Array.from({length:c},(p,f)=>a+h/c*(f+.5)).sort((p,f)=>Math.abs(p-Math.PI)-Math.abs(f-Math.PI)||p-f).slice(0,d);for(let p of u)e.push({p,r:s,a:r%2?p:p+Math.PI});o=s,s+=2.4,r++,r%2===0&&e.length<i&&(n.push(s-2.4+1.7),s+=1)}return{lots:e,hall:!!t,lanes:n,r:o+2.45}}function Q1(i){let t=i.map(q1),e=.5,n=(v,y)=>2*Math.asin(Math.min(1,(v.r+.15)/y)),s=v=>{let y=t.slice(0,v),S=t.slice(v),E=X1(y.map(A=>A.r),.4),g=A=>(E.reduce((V,N)=>Math.min(V,N[A]),0)+E.reduce((V,N)=>Math.max(V,N[A]),0))/2,b=g(0),R=g(1),T=E.map(([A,V])=>[A-b,V-R]),C=T.reduce((A,[V,N],B)=>Math.max(A,Math.hypot(V,N)+y[B].r),0),L=S.reduce((A,V)=>Math.max(A,V.r),0),G=C+L+2.8;for(;S.reduce((A,V)=>A+n(V,G),0)>li-e;)G+=.5;return{k:v,spots:T,outer:L,R:G,extent:G+L}},r=s(Math.min(1,t.length));for(let v=2;v<=Math.floor(t.length/2);v++){let y=s(v);y.extent<r.extent-.01&&(r=y)}let{k:o,spots:a,outer:l,R:h}=r,c=t.slice(o),d=[];c.forEach((v,y)=>y%2?d.unshift(y+o):d.push(y+o));let u=(li-e-c.reduce((v,y)=>v+n(y,h),0))/(c.length||1),p=h-l-1,f=[],_=[],x=[],m=(v,y,S,E,g)=>{let b=t[v],R=T=>({x:y+T.r*Math.sin(E+T.p),z:S+T.r*Math.cos(E+T.p),a:E+T.a});f[v]={lots:b.lots.map(R),hall:b.hall?{x:y,z:S,a:E}:null,poly:ai(y,S,b.r,40),centre:[y,S],nameAt:im(y,[...b.lots.map(R),b.hall&&{x:y,z:S}])},x.push({poly:ai(y,S,1.4,16),d:v});for(let T of b.lanes)_.push({pts:ls(ai(y,S,T,36)),w:.9,d:v});g>2&&_.push({pts:[2,g].map(T=>[y+T*Math.sin(E),S+T*Math.cos(E)]),w:.9,d:v})},M=e/2;for(let v of d){let y=n(t[v],h)+u,S=M+y/2;M+=y,m(v,h*Math.sin(S),h*Math.cos(S),S+Math.PI,h-p)}return a.forEach(([v,y],S)=>m(S,v,y,0,0)),c.length&&_.push({pts:ls(ai(0,0,p,72)),w:1,d:-1}),{blocks:f,roads:_,water:[],greens:x,centre:[0,0],inside:o}}function K1(i){let t=i.reduce((y,S)=>y+S.n+1,0),e=Math.max(2,2*Math.round(Math.sqrt(t/3)/2)),n=y=>2.5+y*2.4+Math.floor(y/2)*.9,s=n(e/2-1)+3,r=i.map(y=>Math.max(1,Math.ceil((y.n+(y.hall?1:0))/e))),o=r.reduce((y,S)=>y+S*2.4+2.4,0),a=Math.max(o/1.5,s*3.5),l=(y,S)=>[(a-S)*Math.sin(y),a-(a-S)*Math.cos(y)],h=(y,S,E)=>{let g=Math.max(2,Math.ceil(Math.abs(S-y)/.03));return Array.from({length:g+1},(b,R)=>l(y+(S-y)*R/g,E))},c=(2.4+.05)/(a-s),d=2.1/(a-s),u=3.6/(a-s),p=[u,u],f=[],_=[];i.forEach(({n:y,hall:S},E)=>{let g=E%2,b=g?-1:1,R=p[g],T=R+r[E]*c+d;p[g]=T;let C=y+(S?1:0),L=[];for(let K=0;K<e/2&&L.length<C;K++)for(let X of[1,-1])for(let Z=0;Z<r[E]&&L.length<C;Z++){let Q=b*(R+d/2+(Z+.5)*c),I=X*n(K),[H,ct]=l(Q,I);L.push({o:I,lot:{x:H,z:ct,a:-Q+(X>0==(K%2===0)?Math.PI:0)}})}let G=L.reduce((K,X)=>Math.max(K,X.o),0)+2.5,A=L.reduce((K,X)=>Math.min(K,X.o),0)-1.4,V=Math.min(b*R,b*T),N=Math.max(b*R,b*T),B=(V+N)/2,z=L.map(K=>K.lot),[Y,$]=l(B,G-.1);f[E]={hall:S?z[0]:null,lots:z.slice(S?1:0),poly:[...h(V,N,A),...h(V,N,G).reverse()],centre:l(B,0),nameAt:[Y,0,$]};for(let K=2;K<e/2;K+=2)for(let X of[1,-1]){let Z=X*(n(K)-1.2-.45);Z<G&&Z>A&&_.push({pts:h(V,N,Z),w:.9,d:E})}_.push({pts:[l(b*T,A),l(b*T,G-.4)],w:1,d:E})});let x=[-p[1],p[0]],m=s+3,M=s+1;_.push({pts:h(x[0],x[1],0),w:2,d:-1});for(let y of[-2.2,2.2])_.push({pts:[[y,-m-6],[y,M]],w:.9,d:-1});let v=[[-.45,3,-m-5,.55,6,1.1,"#e8e4da"],[.45,3,-m-5,.55,6,1.1,"#e8e4da"],[0,.35,-m-5,3.2,.7,2.2,"#cfd4dc"],[0,3.4,-m-5,.5,.25,.5,"#cfd4dc"]];return{blocks:f,roads:_,water:[],greens:[{poly:kc(-1.5,2,1.5,M),d:-1}],monument:v,centre:[0,0]}}var Pr=[{id:"radial",name:"Paris",continent:"Europe",like:"Paris round the Arc de Triomphe: avenues fan out from a central square",build:H1},{id:"canals",name:"Amsterdam",continent:"Europe",like:"Amsterdam's canal belt: curved rows of houses with water between them",build:W1},{id:"wards",name:"Savannah",continent:"North America",like:"Savannah: each district is built round its own green square",build:Y1},{id:"oldtown",name:"Siena",continent:"Europe",like:"Siena: three ridge streets wind out from the main square, the quarters strung along them",build:J1},{id:"spiral",name:"Edo",continent:"Asia",like:"Edo, old Tokyo: streets and moats spiral out from the castle",build:j1},{id:"rings",name:"Ba-ila",continent:"Africa",like:"a Ba-ila village in Zambia: rings of houses, themselves set round one great ring",build:Q1},{id:"wings",name:"Bras\xEDlia",continent:"South America",like:"Bras\xEDlia: superblocks along two curved wings, either side of a ceremonial avenue",build:K1}],Oc=i=>Pr.find(t=>t.id===i)||Pr[0];function rm(i,t){let e=Oc(i).build(t),n=[...[...e.blocks,...e.water,...e.greens].flatMap(u=>u.poly),...e.roads.flatMap(u=>u.pts),...(e.monument||[]).flatMap(([u,,p,f,,_])=>[[u-f/2,p-_/2],[u+f/2,p+_/2]])];if(!e.blocks.length)return{blocks:[],roads:[],water:[],greens:[],monument:[],centre:[0,0],bounds:{x:[-6,6],z:[-6,6]}};let s=u=>[n.reduce((p,f)=>Math.min(p,f[u]),1/0),n.reduce((p,f)=>Math.max(p,f[u]),-1/0)],r=s(0),o=s(1),a=-(r[0]+r[1])/2,l=-(o[0]+o[1])/2,h=([u,p])=>[u+a,p+l],c=u=>u&&{x:u.x+a,z:u.z+l,a:u.a},d=u=>({...u,poly:u.poly.map(h)});return{...e.inside?{inside:e.inside}:{},blocks:e.blocks.map(u=>({lots:u.lots.map(c),hall:c(u.hall),poly:u.poly.map(h),centre:h(u.centre),nameAt:[u.nameAt[0]+a,0,u.nameAt[2]+l]})),roads:e.roads.map(u=>({...u,pts:u.pts.map(h)})),water:e.water.map(d),greens:e.greens.map(d),centre:h(e.centre),monument:(e.monument||[]).map(([u,p,f,..._])=>[u+a,p,f+l,..._]),bounds:{x:[r[0]+a,r[1]+a],z:[o[0]+l,o[1]+l]}}}var Ae=256;function $1(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var hn=(i,t=1)=>{let e=Math.max(0,Math.min(255,Math.round(i*255)));return`rgba(${e},${e},${e},${t})`},da=(i,t,e,n)=>{for(let s of[0,Ae,-Ae])for(let r of[0,Ae,-Ae])i+s>-e&&i+s<Ae+e&&t+r>-e&&t+r<Ae+e&&n(i+s,t+r)};function Vc(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let h=t()*Ae,c=t()*Ae,d=n+t()*(s-n),u=r+t()*(o-r);da(h,c,d,(p,f)=>{let _=i.createRadialGradient(p,f,0,p,f,d);_.addColorStop(0,hn(u,a)),_.addColorStop(1,hn(u,0)),i.fillStyle=_,i.fillRect(p-d,f-d,d*2,d*2)})}}function Fu(i,t,e,n,[s,r],o=1){for(let a=0;a<e;a++)i.fillStyle=hn(s+t()*(r-s),o),i.fillRect(t()*Ae,t()*Ae,n,n)}function tv(i,t,e,n,[s,r],o=0){let a=Ae/e;for(let l=0;l<e;l++)for(let h=0;h<e;h++){let c=(h+l%2*o)*a,d=s+t()*(r-s);da(c%Ae,l*a,a,(u,p)=>{i.fillStyle=hn(n),i.fillRect(u,p,a,a),i.fillStyle=hn(d),i.fillRect(u+1.5,p+1.5,a-3,a-3),i.fillStyle=hn(1,.35),i.fillRect(u+1.5,p+1.5,a-3,1.5)})}}var om={asphalt:{units:3,paint(i,t){i.fillStyle=hn(.86),i.fillRect(0,0,Ae,Ae),Vc(i,t,70,[12,50],[.7,1],.5),Fu(i,t,5200,2,[.55,1],.8)}},paving:{units:3.2,paint(i,t){tv(i,t,4,.55,[.8,.99],.5),Fu(i,t,1800,2,[.65,1],.45),Vc(i,t,24,[10,40],[.6,1],.25)}},grass:{units:14,paint(i,t){i.fillStyle=hn(.84),i.fillRect(0,0,Ae,Ae),Vc(i,t,140,[8,44],[.62,1],.6);for(let e=0;e<2600;e++)i.fillStyle=hn(.55+t()*.45,.75),i.fillRect(t()*Ae,t()*Ae,1.5,3+t()*4)}},gravel:{units:2,paint(i,t){i.fillStyle=hn(.82),i.fillRect(0,0,Ae,Ae);for(let e=0;e<1500;e++){let n=t()*Ae,s=t()*Ae,r=2+t()*6;da(n,s,r,(o,a)=>{i.fillStyle=hn(.5+t()*.5),i.beginPath(),i.arc(o,a,r/2,0,Math.PI*2),i.fill()})}}},cobble:{units:2.6,paint(i,t){i.fillStyle=hn(.5),i.fillRect(0,0,Ae,Ae);let e=8,n=Ae/e;for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=.72+t()*.28,a=t()*4-2;da(((r+s%2*.5)*n+n/2)%Ae,s*n+n/2+a,n,(l,h)=>{i.fillStyle=hn(o),i.beginPath(),i.ellipse(l,h,n*.44,n*.4,0,0,Math.PI*2),i.fill(),i.fillStyle=hn(1,.35),i.beginPath(),i.ellipse(l-3,h-4,n*.2,n*.14,0,0,Math.PI*2),i.fill()})}}},plaster:{units:2.4,paint(i,t){i.fillStyle=hn(.9),i.fillRect(0,0,Ae,Ae),Vc(i,t,60,[14,60],[.76,1],.45),Fu(i,t,2600,2,[.72,1],.5);for(let e=0;e<Ae;e+=32)i.fillStyle=hn(.62,.5),i.fillRect(0,e,Ae,1.5)}},water:{units:12,paint(i,t){i.fillStyle=hn(.78),i.fillRect(0,0,Ae,Ae);for(let e=0;e<420;e++){let n=t()*Ae,s=t()*Ae,r=8+t()*38,o=t()<.5?1:.55;da(n,s,r,(a,l)=>{i.strokeStyle=hn(o,.4),i.lineWidth=1.5,i.beginPath(),i.ellipse(a,l,r/2,2.5,0,0,Math.PI),i.stroke()})}}}},Du=new Map;function ev(i){if(!Du.has(i)){let t=document.createElement("canvas");t.width=t.height=Ae,om[i].paint(t.getContext("2d"),$1(i)),Du.set(i,t)}return Du.get(i)}function kn(i,t,{units:e=om[t].units,strength:n=1}={}){let s=new Kn(ev(t));return s.wrapS=s.wrapT=Ji,s.anisotropy=8,i.userData.surface=s,i.addEventListener("dispose",()=>s.dispose()),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{surfaceMap:{value:s},surfaceUnits:{value:e},surfaceStrength:{value:n}}),r.vertexShader=`varying vec3 vSurfaceAt;
varying vec3 vSurfaceUp;
`+r.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
      vec4 surfaceAt = vec4(transformed, 1.0);
      vec3 surfaceUp = objectNormal;
      #ifdef USE_INSTANCING
        surfaceAt = instanceMatrix * surfaceAt;
        surfaceUp = mat3(instanceMatrix) * surfaceUp;
      #endif
      vSurfaceAt = (modelMatrix * surfaceAt).xyz;
      vSurfaceUp = mat3(modelMatrix) * surfaceUp;`),r.fragmentShader=`uniform sampler2D surfaceMap;
uniform float surfaceUnits;
uniform float surfaceStrength;
varying vec3 vSurfaceAt;
varying vec3 vSurfaceUp;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec3 surfaceFace = abs(normalize(vSurfaceUp));
      vec2 surfaceUv = surfaceFace.y > 0.5 ? vSurfaceAt.xz : (surfaceFace.x > surfaceFace.z ? vSurfaceAt.zy : vSurfaceAt.xy);
      diffuseColor.rgb *= mix(1.0, texture2D(surfaceMap, surfaceUv / surfaceUnits).r / 0.88, surfaceStrength);`)},i.customProgramCacheKey=()=>"surface",i.needsUpdate=!0,i}var Ur=5,Vi=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ye=(i,t)=>Ve(`land:${i}:${t}`)%1e5/1e5;function Fs(i,t){let e=Math.floor(i),n=Math.floor(t),s=Vi(0,1,i-e),r=Vi(0,1,t-n),o=Ye(e,n)+(Ye(e+1,n)-Ye(e,n))*s,a=Ye(e,n+1)+(Ye(e+1,n+1)-Ye(e,n+1))*s;return o+(a-o)*r}var am=(i,t,e)=>[(t-i.x)*Math.cos(i.turn)+(e-i.z)*Math.sin(i.turn),(e-i.z)*Math.cos(i.turn)-(t-i.x)*Math.sin(i.turn)],Lu=(i,t,e)=>{let[n,s]=am(i,t,e);return Math.abs(n)<=i.w/2&&Math.abs(s)<=i.d/2};function nv(i){let t=(i.x[0]+i.x[1])/2,e=(i.z[0]+i.z[1])/2,n=i.x[1]-i.x[0],s=i.z[1]-i.z[0],r=Math.max(n,s,30),o=r*4,a=Math.min(14,r*.16),l=(g,b)=>Math.hypot(Math.max(i.x[0]-Ur-g,0,g-i.x[1]-Ur),Math.max(i.z[0]-Ur-b,0,b-i.z[1]-Ur)),h=r*.2,c={x:i.x[1]+Ur+h*1.25,z:e+s*.15,r:h,level:-.35},d=(g,b)=>{let R=l(g,b);if(R===0)return 0;let T=Vi(r*.25,r*1.1,R)*(.25+Fs(g/26,b/26)*.55+Fs(g/9,b/9)*.2)*a,C=Vi(0,r*.3,R)*(Fs(g/14+40,b/14+40)-.45)*1.2,L=1-Vi(h*.75,h*1.35,Math.hypot(g-c.x,b-c.z));return(T+C)*(1-L)-1.6*L},u=(g,b)=>l(g,b)>1.5&&Math.hypot(g-c.x,b-c.z)>h*1.2,p=[],f=[],_=Math.max(2.4,r/28),x=o*.6;for(let g=-x;g<=x;g+=_)for(let b=-x;b<=x;b+=_){let R=t+g+(Ye(g,b)-.5)*_,T=e+b+(Ye(b,g)-.5)*_;if(!u(R,T)||Math.hypot(g,b)>x)continue;let C=Fs(R/17+7,T/17+7),L=Ye(R,T);(C>.55?L<.75:L<.05)?p.push({x:R,y:d(R,T),z:T,size:.6+Ye(T,R)*.9,kind:Fs(R/31,T/31)>.5?1:0}):L>.975&&f.push({x:R,y:d(R,T),z:T,size:.25+Ye(T,R)*.7,turn:L*90})}let m=[],M=13,v=Math.hypot(n,s)/2+36;for(let g=-v;g<=v;g+=M)for(let b=-v;b<=v;b+=M){let R=t+g+(Ye(g,b+1)-.5)*3,T=e+b+(Ye(b,g+1)-.5)*3,C=6+Ye(R,1)*5,L=5+Ye(T,2)*4,G=Math.hypot(C,L)/2;l(R,T)+Ur>G+1&&l(R,T)<r*.5&&Math.hypot(R-c.x,T-c.z)>G+h*1.35&&Ye(R,3)<.7&&m.push({x:R,z:T,w:C,d:L,turn:(Ye(R,T+5)-.5)*.5,kind:Math.floor(Ye(T,R+5)*3)})}let y=[],S=1.7,E=24;for(let g=i.x[0]-E;g<=i.x[1]+E;g+=S)for(let b=i.z[0]-E;b<=i.z[1]+E;b+=S){let R=g+(Ye(g,b+9)-.5)*S,T=b+(Ye(b,g+9)-.5)*S,C=Math.hypot(Math.max(i.x[0]-R,0,R-i.x[1]),Math.max(i.z[0]-T,0,T-i.z[1]));Math.max(i.x[0]-R,R-i.x[1],i.z[0]-T,T-i.z[1])<2.6||Math.hypot(R-c.x,T-c.z)<h*1.2||m.some(L=>Lu(L,R,T))||Fs(R/8+3,T/8+3)>.5&&Ye(R,T+11)<.6*(1-Vi(8,E,C))&&y.push({x:R,y:d(R,T),z:T,size:.18+Ye(T,R+11)*.3})}return{height:d,reach:o,mid:[t,e],lake:c,trees:p.filter(g=>!m.some(b=>Lu(b,g.x,g.z))),rocks:f,bushes:y,fields:m}}var Wn={meadow:"#5f8a52",dry:"#8a9a5b",high:"#7c7f72",shore:"#bfae84",water:"#3d7ea6",trunk:"#6b4f3a",pine:"#3f7a4f",leaf:"#6f9e48",rock:"#8d9096",bush:"#55803f",fields:["#c3ab5a","#8c6a45","#86ad4f"]};function lm(i,{core:t,base:e,dim:n=.3,floor:s=-.16}){let r=nv(t),o=new Je,a=A=>new Gt(A).lerp(new Gt(e),n),l=A=>(A.userData.backdrop=!0,A.frustumCulled=!1,o.add(A),A),h=new ti(r.reach*2,r.reach*2,360,360).rotateX(-Math.PI/2),c=h.getAttribute("position"),d=[],u=a(Wn.meadow),p=a(Wn.dry),f=a(Wn.high),_=a(Wn.shore),x=new Gt,m=Wn.fields.map(a);for(let A=0;A<c.count;A++){let V=c.getX(A)+r.mid[0],N=c.getZ(A)+r.mid[1],B=r.height(V,N);c.setXYZ(A,V,s+B,N),x.copy(u).lerp(p,Vi(.35,.75,Fs(V/21+90,N/21+90))).lerp(f,Vi(5,11,B)).lerp(_,1-Vi(r.lake.r*1.05,r.lake.r*1.4,Math.hypot(V-r.lake.x,N-r.lake.z)));let z=r.fields.find(Y=>Lu(Y,V,N));z&&x.copy(m[z.kind]).multiplyScalar(Math.floor(am(z,V,N)[1]/1.3)%2?.88:1.04),d.push(x.r,x.g,x.b)}h.setAttribute("color",new te(d,3)),h.computeVertexNormals();let M=kn(i.material("matte","#ffffff"),"grass");M.vertexColors=!0,l(new le(h,M));let v=kn(i.material("metal",a(Wn.water)),"water");v.roughness=.18,v.metalness=.55,l(new le(new Ui(r.lake.r*1.3,64).rotateX(-Math.PI/2),v)).position.set(r.lake.x,s+r.lake.level,r.lake.z);let y=new oe,S=new Ze,E=new W,g=new W,b=new un,R=(A,V,N,B,z)=>{let Y=l(new fe(V,N,Math.max(1,A.length)));return Y.count=A.length,A.forEach(($,K)=>{B($),Y.setMatrixAt(K,y.compose(E,S,g)),z&&Y.setColorAt(K,z($,K))}),Y},T=(A,V,N=A.size)=>{S.identity(),E.set(A.x,s+A.y+V*A.size,A.z),g.setScalar(N)},C=(A,V)=>a(A).multiplyScalar(.8+V%7*.065),L=r.trees.filter(A=>A.kind===0),G=r.trees.filter(A=>A.kind===1);return R(r.trees,new be(.09,.13,.7,5),i.material("matte",a(Wn.trunk)),A=>T(A,.35)),R(L,new $n(.62,1.2,8),i.material("matte","#ffffff"),A=>T(A,.95),(A,V)=>C(Wn.pine,V)),R(L,new $n(.45,.95,8),i.material("matte","#ffffff"),A=>T(A,1.55),(A,V)=>C(Wn.pine,V+2)),R(G,new An(.65,1),i.material("matte","#ffffff"),A=>T(A,1.15),(A,V)=>C(Wn.leaf,V)),R(r.bushes,new An(1,0),i.material("matte","#ffffff"),A=>{S.identity(),E.set(A.x,s+A.y+A.size*.45,A.z),g.set(A.size,A.size*.75,A.size)},(A,V)=>C(Wn.bush,V)),R(r.rocks,new _o(.7),kn(i.material("matte",a(Wn.rock)),"gravel"),A=>{S.setFromEuler(b.set(A.turn,A.turn*1.7,0)),E.set(A.x,s+A.y+A.size*.15,A.z),g.set(A.size,A.size*.7,A.size)}),{group:o,layout:r,counts:{trees:r.trees.length,rocks:r.rocks.length,bushes:r.bushes.length,fields:r.fields.length,water:1}}}var iv=(i,t,e)=>e(i)?0:t(i)>.3?2:1,Nr=1.7;function sv(i,t){let e=0,n=(s,r,o)=>s.forEach(([a,l],h)=>{let[c,d]=s[h+1]||(o?s[0]:s[h]),u=Math.max(1,Math.ceil(Math.hypot(c-a,d-l)/.5));for(let p=0;p<u;p++)Math.abs(a+(c-a)*p/u)<=t&&(e=Math.max(e,l+(d-l)*p/u+r))});for(let s of[...i.blocks,...i.water,...i.greens])n(s.poly,0,!0);for(let s of i.roads)n(s.pts,s.w/2);return e}function rv(i,{now:t=Date.now(),plan:e}={}){let n=ln(i.nodes),s=Tr(i.nodes),r=rs(i),o=Lc(i),a=rm(e,o.map(S=>({n:S.notes.length,hall:!!S.moc}))),l=[],h=new Set;o.forEach((S,E)=>{let g=a.blocks[E];[S.x,S.z]=g.centre,S.nameAt=g.nameAt,S.notes.forEach((b,R)=>{let T=Math.max(.7,Math.min(1.8,.35+Math.log1p(b.words||0)*.2)),C=.9+9*Math.sqrt(Math.max(0,n(b)));l.push({n:b,...g.lots[R],w:T,h:C,kind:"tower",d:E,level:iv(b,s,r)}),h.add(b.id)}),S.moc&&(l.push({n:S.moc,...g.hall,w:1.4,h:1.1,kind:"hall",d:E,level:2}),h.add(S.moc.id)),S.cars=Math.round(2+10*Math.min(1,S.notes.reduce((b,R)=>b+s(R),0)/6))});let c=i.nodes.filter(S=>!qe(S)&&!h.has(S.id)).sort((S,E)=>Ve(S.id)-Ve(E.id)||(S.id<E.id?-1:1)),d=Math.max(a.bounds.x[1]-a.bounds.x[0],12),u=Math.max(1,Math.min(Math.floor((d-2)/Nr),Math.max(8,Math.ceil(Math.sqrt(c.length*6))))),p=Math.ceil(c.length/u),f=Math.min(d,Math.min(u,c.length)*Nr+.4),_=sv(a,f/2+1.5)+3;c.forEach((S,E)=>{let g=Math.floor(E/u),b=Math.min(u,c.length-g*u);l.push({n:S,x:(E%u-(b-1)/2)*Nr,z:_+g*Nr,a:0,w:.7,h:.8,kind:"stall",d:-1,level:1})});let x=c.length?{x:0,z:_+(p-1)*Nr/2,w:f,deep:p*Nr+.8,notes:c.length}:null,m=t-7*864e5,M=S=>typeof S.n.born=="string"?Date.parse(S.n.born):NaN,v=l.filter(S=>S.kind==="tower"&&M(S)>=m).sort((S,E)=>M(E)-M(S)).slice(0,15).map(S=>S.n.id),y=l.filter(S=>S.kind==="tower").sort((S,E)=>E.h-S.h||(S.n.id<E.n.id?-1:1)).slice(0,3).map(S=>S.n.id);return{plan:Oc(e).id,town:a,towers:l,districts:o,front:_,fresh:v,landmarks:y,market:x,bounds:{x:[-d/2,d/2],z:[a.bounds.z[0],Math.max(a.bounds.z[1],x?x.z+x.deep/2+.5:_)]}}}function Ou(i=3){let t=new Map,e=(s,r)=>s*4096+r,n=s=>Math.floor(s/i);return{add(s,r,o,a=r,l=o){for(let h=n(r);h<=n(a);h++)for(let c=n(o);c<=n(l);c++){let d=e(h,c);t.has(d)||t.set(d,[]),t.get(d).push(s)}},near:(s,r)=>t.get(e(n(s),n(r)))||[]}}function ov(i){let t=Ou(),e=Ou();for(let a of i.towers)t.add(a,a.x-3,a.z-3,a.x+3,a.z+3);return i.town.roads.forEach(a=>a.pts.slice(1).forEach(([l,h],c)=>{let[d,u]=a.pts[c],p=a.w/2+2;e.add({road:a,seg:[[d,u],[l,h]]},Math.min(l,d)-p,Math.min(h,u)-p,Math.max(l,d)+p,Math.max(h,u)+p)})),{built:(a,l,h=0)=>t.near(a,l).some(c=>{let[d,u]=Bc(0,0,-c.a,a-c.x,l-c.z);return Math.abs(d)<c.w/2+h&&Math.abs(u)<c.w/2+h}),onStreet:(a,l,h=0,c=null)=>e.near(a,l).some(d=>d.road!==c&&oi(d.seg,a,l)<d.road.w/2+h),wet:(a,l)=>i.town.water.some(h=>Uu(h.poly,a,l)),named:(a,l)=>i.districts.some(h=>Math.hypot(a-h.nameAt[0],l-h.nameAt[2])<1.4)}}function cm(i,t,e=-.17){let n=i.map(s=>new lr(s.map(([r,o])=>new Wt(r,-o))));return new Ro(n,{depth:t-e,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,e,0)}var hm=([i,t],[e,n],s,r=0)=>[(i+e)/2,(t+n)/2,Math.hypot(e-i,n-t)+r,s,Math.atan2(t-n,e-i)];function av(i,t){let e=(l,h)=>{let c=document.createElement("canvas");c.width=c.height=256;let d=c.getContext("2d");d.scale(2,2),d.fillStyle=l;for(let p=0;p<8;p++)for(let f=0;f<8;f++){let _=Ve(`${i}:${f}:${p}`)%1e3/1e3,x=_<i;h(d,x,_,f,p)}let u=new Kn(c);return u.wrapS=u.wrapT=Ji,u.anisotropy=8,u},n=(l,h,c)=>l.fillRect(h*16+3,c*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,h,c,d,u)=>{l.fillStyle=h?t.lit[(d+u*3)%t.lit.length]:t.pane,l.globalAlpha=h?s(c):.75,n(l,d,u),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(d*16+3,u*16+2,10,1),l.fillStyle="#fff",l.fillRect(d*16+2,u*16+14,12,1),l.globalAlpha=.85,l.fillStyle=t.wall,l.fillRect(d*16+7.6,u*16+3,.8,11),l.fillRect(d*16+3,u*16+6.6,10,.8),l.globalAlpha=.16,l.fillStyle="#000",l.fillRect(d*16,u*16,16,.8),l.globalAlpha=.4,l.fillStyle="#fff",l.fillRect(d*16,u*16+.8,16,.5);for(let p=0;p<5;p++){let f=Ve(`wall:${d}:${u}:${p}`);l.globalAlpha=.07,l.fillStyle=p%2?"#000":"#fff",l.fillRect(d*16+f%15,u*16+(p%2?1.6:14.8),1,1)}}),o=e("#000",(l,h,c,d,u)=>{h&&(l.globalAlpha=s(c),l.fillStyle=t.lit[(d+u*3)%t.lit.length],n(l,d,u))}),a=e("#e8e8e8",(l,h,c,d,u)=>{l.fillStyle=h?"#808080":"#202020",n(l,d,u)});return r.colorSpace=o.colorSpace=on,{colour:r,shine:o,gloss:a}}var Zn=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),ku=["#e5e7eb","#475569","#b91c1c","#1d4ed8","#0f766e"],Bu=2.4,Vu="#e5e7eb",fa="#facc15",um="#5e626d",lv="#6b7280",cv={night:!1,stage:{fog:[55,135],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",green:"#6f9e55",water:"#4d86ad",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",land:{dim:.78,light:.15},cobble:"#c2b8a3",door:"#4a3428",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:um,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Zn(i,um,.72):Zn(i,"#ffffff",.18),cars:["#f87171","#fef08a"],awnings:["#b91c1c","#0f766e","#b45309"],kerb:0,tint:.86},hv={night:!0,stage:{fog:[55,170],ambient:.55,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",green:"#1f3d33",water:"#1b3358",land:{dim:.85,light:.85},cobble:"#3b4264",door:"#b98a45",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:lv,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Zn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"],awnings:["#f472b6","#22d3ee","#facc15"],kerb:.85,tint:.7},dm=i=>i&&i.night?hv:cv,uv=(i,t)=>({stat:e=>`${Ft(e.towers,"building")} \xB7 ${e.fresh} new this week \xB7 tallest: ${e.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time. The streets are laid out like ${t.like}.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:fa,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:Vu,text:"hall = the topic's map"}]}),fm={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...dm(i).stage,whole:!0}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=dm(n),h=Oc(n.plan),c=Pr[(Pr.indexOf(h)+1)%Pr.length],d=uv(l,h),u=rv(e,{plan:h.id}),p=u.towers,f=p.filter(P=>P.kind!=="stall");if(f.length<3){let P=()=>Ft(p.length,"note");return t.stat(P()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${Ft(f.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:P,today:()=>null,api:{empty:!0}}}let _=new Map(p.map(P=>[P.n.id,P])),x=P=>P.n.name,m=P=>(i.scene.add(P),P),M=P=>P.kind==="stall"?l.stall:P.kind==="hall"?Vu:o.palette[(P.n.cluster||0)%o.palette.length],v=new Map,y=(P,Mt)=>{v.has(P)||v.set(P,new Set),v.get(P).add(Mt)};for(let P of e.links)P.kind!=="wanted"&&_.has(P.source)&&_.has(P.target)&&(y(P.source,P.target),y(P.target,P.source));let S=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,E=new oe,g=new W,b=(P,Mt,Pt,vt,Zt,bt,qt=0)=>E.makeRotationY(qt).scale(g.set(vt,Zt,bt)).setPosition(P,Mt,Pt),R=(P,Mt,Pt,vt)=>{let[Zt,bt]=Bc(P.x,P.z,P.a,Mt,vt);return[Zt,Pt,bt]},T=typeof n.hour=="number"?n.hour:new Date().getHours(),C=T<5||T>=21,L=new Gt(o.bg).getHSL({}).l<.5,G=l.sky?l.sky(T):null,A=P=>L?Zn(P,o.bg,.45):new Gt(P);!G&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),G&&i.sky({top:Zn(o.bg,G,L?0:.3),haze:Zn(o.bg,G,L?.025:.1),stars:C&&L?160:0});let V=lm(i,{core:{x:[u.bounds.x[0]-1.5,u.bounds.x[1]+1.5],z:[u.bounds.z[0]-1.5,u.bounds.z[1]+1]},base:G?o.bg:"#0e121c",dim:L?l.land.dim:l.land.light});m(V.group);let N=()=>i.material("matte","#ffffff"),B=P=>o.palette[u.districts[P].cluster%o.palette.length],z=u.town.blocks.map((P,Mt)=>m(new le(cm([P.poly],0),kn(i.material("matte",Zn(B(Mt),o.bg,l.tint)),"paving")))),Y=(P,Mt,Pt,vt,Zt)=>{if(!P.length)return null;let bt=m(new le(cm(P.map(qt=>qt.poly),Mt,Zt),kn(i.material("matte",Pt),vt)));return bt.userData.backdrop=!0,bt},$=Y(u.town.greens,.03,A(l.green),"grass"),K=Y(u.town.water,.05,A(l.water),"water"),X=u.market||{x:0,z:u.front,w:0,deep:0},Z=m(new le(new Pe(1,.1,1),kn(i.material("matte",A(l.cobble)),"cobble")));Z.scale.set(X.w,1,X.deep),Z.position.set(X.x,-.06,X.z),Z.visible=!!u.market;let Q=l.kerb?u.town.blocks.flatMap((P,Mt)=>P.poly.map((Pt,vt)=>[...hm(Pt,P.poly[(vt+1)%P.poly.length],.14,.1),Mt])):[],I=m(new fe(new Pe(1,.06,1),i.material("light","#ffffff"),Math.max(Q.length,1)));I.count=Q.length,I.frustumCulled=!1,I.userData.backdrop=!0;let H=P=>new Gt(B(P)).multiplyScalar(l.kerb);Q.forEach(([P,Mt,Pt,vt,Zt,bt],qt)=>{I.setMatrixAt(qt,b(P,.05,Mt,Pt,1,vt,Zt)),I.setColorAt(qt,H(bt))});let ct=u.town.roads.flatMap(P=>P.pts.slice(1).map((Mt,Pt)=>hm(P.pts[Pt],Mt,P.w,P.w*.6))),nt=u.town.roads.flatMap(P=>{let Mt=Nu(P.pts);return Array.from({length:Math.floor(Mt.length/1.2)},(Pt,vt)=>{let Zt=Mt.at(.6+vt*1.2);return[Zt.x,Zt.z,.5,.06,Math.atan2(-Zt.dz,Zt.dx)]})}),ut=(P,Mt,Pt,vt,Zt)=>{let bt=i.material("matte",vt),qt=m(new fe(new Pe(1,1,1),Zt?kn(bt,Zt):bt,Math.max(P.length,1)));return P.forEach(([ae,Ee,me,Re,Ne],bn)=>qt.setMatrixAt(bn,b(ae,Mt-Pt/2,Ee,me,Pt,Re,Ne))),qt.count=P.length,qt.frustumCulled=!1,qt.userData.backdrop=!0,qt},gt=ut(ct,.09,.25,A(l.road),"asphalt"),wt=ut(nt,.115,.03,A(l.paint)),It=m(i.contact(p.map(P=>({x:P.x,z:P.z,w:P.w,d:P.w,a:P.a})),{y:.13,spread:2.1,strength:.45})),yt=[0,1,2].map(P=>{let Mt=p.filter(me=>me.level===P&&me.kind==="tower"),Pt=[],vt=[],Zt=[];Mt.forEach(me=>{let Re=me.w/2,Ne=Ve(me.n.id)%8/8,bn=[[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]].map(([_e,ze])=>Bc(me.x,me.z,me.a,_e,ze));for(let[_e,[ze,Sn]]of bn.entries()){let[Fe,We]=bn[(_e+1)%4],mn=Pt.length/3,Gr=Math.hypot(Fe-ze,We-Sn)/4,Qu=me.h/4;Pt.push(ze,0,Sn,Fe,0,We,Fe,me.h,We,ze,me.h,Sn),vt.push(Ne,0,Ne+Gr,0,Ne+Gr,Qu,Ne,Qu),Zt.push(mn,mn+2,mn+1,mn,mn+3,mn+2)}});let bt=new ye().setAttribute("position",new te(Pt,3)).setAttribute("uv",new te(vt,2)).setAttribute("color",new te(new Float32Array(Pt.length),3));bt.setIndex(Zt),bt.computeVertexNormals();let qt=av([.04,.28,.7][P],l.sheet),ae=i.material("matte","#ffffff");Object.assign(ae,{map:qt.colour,emissiveMap:qt.shine,roughnessMap:qt.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),ae.emissive.set("#ffffff");let Ee=m(new le(bt,ae));return Ee.frustumCulled=!1,{list:Mt,geo:bt,mesh:Ee}}),lt=m(new fe(new Pe(1,1,1),kn(N(),"gravel",{strength:.75}),p.length));lt.frustumCulled=!1;let Rt=p.filter(P=>P.n.tasks>0),Ct=m(new fe(new Se(1,10,8),i.material("light",l.beacon.color),Math.max(Rt.length,1)));Ct.count=Rt.length,Ct.frustumCulled=!1;let Tt=P=>P.kind==="tower"&&P.h>4?Math.min(1.4,P.h*.12):0;Rt.forEach((P,Mt)=>Ct.setMatrixAt(Mt,E.makeScale(.28,.28,.28).setPosition(P.x,P.h+Tt(P)+(P.kind==="stall"?.75:.35),P.z)));let kt=p.filter(P=>Tt(P)>0),q=m(new fe(new Pe(1,1,1),kn(N(),"plaster"),Math.max(kt.length,1)));q.count=kt.length,q.frustumCulled=!1,kt.forEach((P,Mt)=>{let Pt=Tt(P);q.setMatrixAt(Mt,b(P.x,P.h+.12+Pt/2,P.z,P.w*.66,Pt,P.w*.66,P.a)),q.setColorAt(Mt,l.wall(M(P),P.level).multiplyScalar(.7))});let Et=u.landmarks.map(P=>_.get(P)),Dt=kt.filter(P=>Ve(P.n.id)%3===0&&!Et.includes(P)),Jt=m(new fe(new Pe(1,1,1),i.material("metal","#ffffff"),Math.max(Dt.length,1)));Jt.count=Dt.length,Jt.frustumCulled=!1,Dt.forEach((P,Mt)=>{let Pt=1.2+Ve(P.n.id)%5*.35;Jt.setMatrixAt(Mt,E.makeScale(.05,Pt,.05).setPosition(P.x,P.h+.12+Tt(P)+Pt/2,P.z)),Jt.setColorAt(Mt,Zn(M(P),"#ffffff",.4))});let jt=m(new fe(new $n(.2,1,6),i.material("metal",fa),Math.max(Et.length,1)));jt.count=Et.length,jt.frustumCulled=!1,Et.forEach((P,Mt)=>jt.setMatrixAt(Mt,E.makeScale(1,Bu,1).setPosition(P.x,P.h+.12+Tt(P)+Bu/2,P.z)));let tt=p.filter(P=>P.kind==="stall"),ue=m(new fe(new $n(Math.SQRT1_2,1,4).rotateY(Math.PI/4),N(),Math.max(tt.length,1)));ue.count=tt.length,ue.frustumCulled=!1,tt.forEach((P,Mt)=>{ue.setMatrixAt(Mt,b(P.x,P.h+.21,P.z,P.w*1.5,.42,P.w*1.5,P.a)),ue.setColorAt(Mt,new Gt(l.awnings[Ve(P.n.id)%l.awnings.length]))});let $t=ov(u),ce=u.town.roads.map((P,Mt)=>({r:P,way:Nu(P.pts),parks:P.d>=0&&Ve(`kerbside:${Mt}`)%4===0})).filter(P=>P.way.length>1.5),k=ce.filter(P=>!P.parks).length?ce.filter(P=>!P.parks):ce,At=u.districts.flatMap((P,Mt)=>{let Pt=k.filter(bt=>bt.r.d===Mt),vt=Pt.length?Pt:k,Zt=vt.reduce((bt,qt)=>bt+qt.way.length,0);return Array.from({length:vt.length?P.cars:0},(bt,qt)=>{let[ae,Ee]=as(`car:${P.cluster}:${qt}`),me=ae*Zt,Re=0;for(;Re<vt.length-1&&me>vt[Re].way.length;)me-=vt[Re++].way.length;return{street:vt[Re],from:me,side:qt%2?1:-1,speed:.4+Ee*.7,c:l.cars[qt%2]}})}),xt=m(new fe(new Pe(.5,.2,.26),i.material(l.night?"light":"matte","#ffffff"),Math.max(At.length,1)));xt.count=At.length,xt.frustumCulled=!1,At.forEach((P,Mt)=>xt.setColorAt(Mt,new Gt(P.c)));let st=ce.filter(P=>P.parks).flatMap(({r:P,way:Mt},Pt)=>[-1,1].flatMap(vt=>{let Zt=[];for(let bt=.7;bt<Mt.length-.5;bt+=.9){let[qt,ae]=as(`park:${Pt}:${vt}:${bt.toFixed(1)}`),Ee=Mt.at(bt),me=vt*(P.w/2-.14),Re=Ee.x-Ee.dz*me,Ne=Ee.z+Ee.dx*me;(qt<.35||vt===1&&!Zt.length)&&!$t.built(Re,Ne,.14)&&!$t.onStreet(Re,Ne,-.1,P)&&!$t.wet(Re,Ne)&&Zt.push({x:Re,z:Ne,a:Math.atan2(-Ee.dz,Ee.dx),c:ku[Math.floor(ae*ku.length)%ku.length]})}return Zt})),F=m(new fe(new Pe(.5,.18,.24),N(),Math.max(st.length,1)));F.count=st.length,F.frustumCulled=!1,F.userData.backdrop=!0,st.forEach((P,Mt)=>{F.setMatrixAt(Mt,b(P.x,.18,P.z,1,1,1,P.a)),F.setColorAt(Mt,A(P.c))});let w=m(new fe(new Pe(.22,.13,.22),i.material("glass","#9fb8d0"),Math.max(At.length+st.length,1)));w.count=At.length+st.length,w.frustumCulled=!1,w.userData.backdrop=!0,st.forEach((P,Mt)=>w.setMatrixAt(At.length+Mt,b(P.x,.33,P.z,1,1,1,P.a)));let O=m(new fn(new ye,new tn({color:l.arc,transparent:!0,opacity:.9})));O.frustumCulled=!1;let j=u.fresh.map(P=>_.get(P)),it=p.filter(P=>P.kind==="hall"),ht=[],ft=[];for(let P of j)ht.push([...R(P,P.w/2,P.h+.8,P.w/2),.09,1.6,.09,fa,P.a],[...R(P,P.w/2-.45,P.h+1.55,P.w/2),1.5,.09,.09,fa,P.a]);for(let P of it)ht.push([P.x,P.h+.7,P.z,.07,1.4,.07,"#94a3b8",P.a],[...R(P,.32,P.h+1.2,0),.6,.36,.05,B(P.d),P.a]);let rt=p.filter(P=>P.kind==="tower"&&!Tt(P)),dt=rt.filter(P=>!(P.n.tasks>0)&&!Et.includes(P)),Vt=dt.filter((P,Mt)=>Mt===0||Ve(`tank:${P.n.id}`)%4===0),U=m(new fe(new Pe(1,1,1),kn(N(),"plaster"),Math.max(rt.length*4,1)));U.count=rt.length*4,U.frustumCulled=!1,U.userData.backdrop=!0,rt.forEach((P,Mt)=>{let Pt=P.w*.52-.035,vt=P.w*1.04;[[0,-Pt,vt,.07],[0,Pt,vt,.07],[-Pt,0,.07,vt],[Pt,0,.07,vt]].forEach(([Zt,bt,qt,ae],Ee)=>U.setMatrixAt(Mt*4+Ee,b(...R(P,Zt,P.h+.17,bt),qt,.12,ae,P.a)))});let at=m(new fe(new be(.5,.5,1,10),i.material("metal","#b7bcc6"),Math.max(Vt.length,1)));at.count=Vt.length,at.frustumCulled=!1,at.userData.backdrop=!0,Vt.forEach((P,Mt)=>{at.setMatrixAt(Mt,E.makeScale(P.w*.42,.34,P.w*.42).setPosition(P.x,P.h+.47,P.z));for(let Pt of[-1,1])ft.push([...R(P,Pt*P.w*.14,P.h+.21,0),.05,.2,.05,"#6b7280",P.a])});for(let P of rt)if(!Vt.includes(P)){let[Mt,Pt]=as(`roof:${P.n.id}`);ht.push([...R(P,(Mt-.5)*P.w*.4,P.h+.24,(Pt-.5)*P.w*.4),P.w*.3,.24,P.w*.24,"#8b92a3",P.a])}let ot=[],Ut=4.8;for(let{r:P,way:Mt}of ce)for(let Pt=.4;Pt<Mt.length;Pt+=Ut){let vt=Mt.at(Pt),Zt=P.w/2+.12,bt=vt.x-vt.dz*Zt,qt=vt.z+vt.dx*Zt;!$t.built(bt,qt,.1)&&!$t.onStreet(bt,qt,0,P)&&!$t.wet(bt,qt)&&ot.push([bt,.6,qt])}for(let[P,,Mt]of ot)ft.push([P,.3,Mt,.05,.6,.05,"#4b5563"]);let Bt=p.filter(P=>P.kind==="tower"),Ht=m(new fe(new Pe(1,1,1),i.material(l.night?"light":"matte",l.door),Math.max(Bt.length,1)));Ht.count=Bt.length,Ht.frustumCulled=!1,Ht.userData.backdrop=!0;let J=Bt.map(P=>R(P,0,.23,P.w/2+.02));J.forEach((P,Mt)=>Ht.setMatrixAt(Mt,b(...P,Bt[Mt].w*.24,.46,.04,Bt[Mt].a)));let Nt=P=>{let Mt=m(new fe(new Pe(1,1,1),N(),Math.max(P.length,1)));return Mt.count=P.length,Mt.frustumCulled=!1,P.forEach(([Pt,vt,Zt,bt,qt,ae,Ee,me],Re)=>{Mt.setMatrixAt(Re,b(Pt,vt,Zt,bt,qt,ae,me)),Mt.setColorAt(Re,new Gt(Ee))}),Mt},_t=Nt(ht),zt=Nt(ft);zt.userData.backdrop=!0;let Ot=Nt(u.town.monument);Ot.userData.backdrop=!0;let Lt=m(new fe(new $n(Math.SQRT1_2,1,4).rotateY(Math.PI/4),kn(N(),"paving",{units:.9}),Math.max(it.length,1)));Lt.count=it.length,Lt.frustumCulled=!1,it.forEach((P,Mt)=>{Lt.setMatrixAt(Mt,b(P.x,P.h+.25,P.z,P.w*1.12,.5,P.w*1.12,P.a)),Lt.setColorAt(Mt,new Gt(Vu).multiplyScalar(.75))});let se=[];for(let P of u.town.greens){let Mt=P.poly.map(vt=>vt[0]),Pt=P.poly.map(vt=>vt[1]);for(let vt=Math.min(...Mt)+.5;vt<Math.max(...Mt);vt+=1.2)for(let Zt=Math.min(...Pt)+.5;Zt<Math.max(...Pt);Zt+=1.2)Uu(P.poly,vt,Zt)&&se.push([vt,Zt,.3])}for(let{r:P,way:Mt}of ce)for(let Pt=.9;Pt<Mt.length-.5;Pt+=1.7)for(let vt of[-1,1]){let Zt=Mt.at(Pt),bt=vt*(P.w/2+.35);se.push([Zt.x-Zt.dz*bt,Zt.z+Zt.dx*bt,.55])}let Ue=[],Yn=Ou(1);for(let[P,Mt,Pt]of se){let[vt,Zt]=as(`tree:${P.toFixed(1)}:${Mt.toFixed(1)}`);vt<=Pt||$t.built(P,Mt,.3)||$t.onStreet(P,Mt,.12)||$t.wet(P,Mt)||$t.named(P,Mt)||Yn.near(P,Mt).some(([bt,qt])=>Math.hypot(P-bt,Mt-qt)<.7)||(Ue.push([P,Mt,.75+Zt*.5]),Yn.add([P,Mt],P-.7,Mt-.7,P+.7,Mt+.7))}let kr=Ue.filter((P,Mt)=>as(`kind:${Mt}`)[0]>.55),Br=Ue.filter(P=>!kr.includes(P)),Or=(P,Mt,Pt,vt,Zt)=>{let bt=m(new fe(Mt,Pt,Math.max(P.length,1)));return bt.count=P.length,bt.frustumCulled=!1,P.forEach(([qt,ae,Ee],me)=>{bt.setMatrixAt(me,E.makeScale(Ee,Ee,Ee).setPosition(qt,vt*Ee,ae)),Zt&&bt.setColorAt(me,Zn(Zt[me%Zt.length],o.bg,L?.18:0))}),bt},Ls=Or(Ue,new be(.05,.07,.3,5),i.material("matte",A("#7a5a40")),.15);Ls.userData.backdrop=!0;let Vr=Or(Br,new $n(.26,.62,8),N(),.54,["#3f7f52","#4f8f5b","#356b48"]),Xn=Or(kr,new An(.27,1),N(),.47,["#6da34d","#82b366","#5c9448"]),Bn=p.filter(P=>P.kind==="tower").sort((P,Mt)=>Mt.h-P.h)[0]||null,Mi=n.selected&&_.has(n.selected)?n.selected:null,ks=null,Xe=null,Bs=S,hs=()=>ks||Mi,ci=new Set,zr=P=>(Xe==null||P.d===Xe||P.d<0)&&(!hs()||ci.has(P.n.id)),us=p.filter(P=>P.kind==="tower"&&P.level===0),xa=P=>us.filter(Mt=>Mt.d===P),ya=()=>{let P=hs()&&_.get(hs());return P&&P.kind==="hall"?`${x(P)} \xB7 map of ${Ft(u.districts[P.d].notes.length,"note")}`:P?`${x(P)} \xB7 ${Ft(P.n.inlinks||0,"link")} in \xB7 ${P.level===0?"dark":P.level===2?"busy":"dim"}${P.n.tasks?` \xB7 ${Ft(P.n.tasks,"open task")}`:""}`:d.stat({towers:p.filter(Mt=>Mt.kind==="tower").length,dark:us.length,districts:u.districts.length,fresh:u.fresh.length,tallest:Bn?re(x(Bn),22):""})};function vi(){let P=hs();if(ci.clear(),P){ci.add(P);for(let vt of v.get(P)||[])ci.add(vt)}for(let vt of yt){let Zt=vt.geo.getAttribute("color"),bt=0;vt.list.forEach(qt=>{let ae=l.wall(M(qt),qt.level).multiplyScalar(zr(qt)?1:.16);for(let Ee=0;Ee<16;Ee++)Zt.setXYZ(bt++,ae.r,ae.g,ae.b)}),Zt.needsUpdate=!0}p.forEach((vt,Zt)=>{let bt=vt.kind==="stall"||vt.kind==="hall",qt=bt?vt.w:vt.w*1.04;lt.setMatrixAt(Zt,b(vt.x,bt?vt.h/2:vt.h+.06,vt.z,qt,bt?vt.h:.12,qt,vt.a)),lt.setColorAt(Zt,Zn(M(vt),o.bg,zr(vt)?vt.level===0?.55:0:.85))}),rt.forEach((vt,Zt)=>{let bt=l.wall(M(vt),vt.level).multiplyScalar(zr(vt)?.85:.18);for(let qt=0;qt<4;qt++)U.setColorAt(Zt*4+qt,bt)}),U.instanceColor&&(U.instanceColor.needsUpdate=!0),lt.instanceMatrix.needsUpdate=!0,lt.instanceColor.needsUpdate=!0;let Mt=[];if(P){let vt=_.get(P);for(let Zt of v.get(P)||[]){let bt=_.get(Zt),qt=[vt.x,vt.h,vt.z],ae=[bt.x,bt.h,bt.z],Ee=[(vt.x+bt.x)/2,Math.max(vt.h,bt.h)+3+Math.hypot(vt.x-bt.x,vt.z-bt.z)*.25,(vt.z+bt.z)/2],me=qt;for(let Re=1;Re<=12;Re++){let Ne=Re/12,bn=[0,1,2].map(_e=>(1-Ne)*(1-Ne)*qt[_e]+2*(1-Ne)*Ne*Ee[_e]+Ne*Ne*ae[_e]);Mt.push(...me,...bn),me=bn}}}O.geometry.setAttribute("position",new te(Mt,3)),O.visible=Mt.length>0;let Pt=u.districts.map((vt,Zt)=>({d:vt,i:Zt})).filter(vt=>Xe==null||Xe===vt.i).map(({d:vt})=>({text:re(vt.name,28)+(vt.moc?"":" \xB7 no map"),at:vt.nameAt,color:Zn(o.palette[vt.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(u.market&&Xe==null&&Pt.push({text:`No topic \xB7 ${Ft(u.market.notes,"note")}`,at:[u.market.x,0,u.market.z+u.market.deep/2],dy:12}),!P)for(let vt of Et.filter(Zt=>Xe==null||Zt.d===Xe))Pt.unshift({text:re(x(vt),28),at:[vt.x,vt.h+Tt(vt)+Bu+.4,vt.z],strong:!0,stack:!0,color:Zn(fa,o.fg,L?.55:.75).getStyle(),dy:-8,run:()=>bi(vt.n.id),title:`Open ${x(vt)}`});if(P){let vt=_.get(P);Pt.unshift({text:re(x(vt),34),at:[vt.x,vt.h,vt.z],strong:!0,dy:-18,run:()=>bi(P),title:`Open ${x(vt)}`})}t.labels(Pt),t.stat(ya()),t.chip(Xe==null?null:`District: ${re(u.districts[Xe].name,24)}`,()=>{Xe=null,vi(),a()})}function bi(P){Mi=P,vi(),a(),s(P)}let _a=P=>{Xe=null,Mi=P,vi(),a()},D=P=>{Xe=P,Mi=null,vi(),a()},et=u.districts.map((P,Mt)=>[xa(Mt).length,Mt]).sort((P,Mt)=>Mt[0]-P[0])[0],St=p.filter(P=>P.kind==="stall"),pt=[...us].sort((P,Mt)=>Mt.h-P.h)[0],mt=[];et&&et[0]&&mt.push({text:`${u.districts[et[1]].name} is the darkest district: ${Ft(et[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>D(et[1])}),pt&&pt.h>3&&mt.push({text:`${x(pt)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${pt.n.age} days.`,label:"Open note",run:()=>bi(pt.n.id)}),Rt.length&&mt.push({text:`${Ft(Rt.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>bi([...Rt].sort((P,Mt)=>Mt.h-P.h)[0].n.id)}),St.length&&mt.push({text:`${Ft(St.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>bi(St[0].n.id)}),Bn&&mt.unshift({text:`${x(Bn)} is the tallest building: ${Ft(Bn.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>_a(Bn.n.id)}),j.length&&mt.push({text:`${Ft(j.length,"building")} went up this week, each with a crane. The newest is ${x(j[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>bi(j[0].n.id)});let Yt=u.districts.filter(P=>!P.moc);Yt.length&&mt.push({text:`${Ft(Yt.length,"district")} have no town hall: the topic has no map note. The biggest is ${Yt[0].name}.`,label:"Show district",run:()=>D(u.districts.indexOf(Yt[0]))}),t.explain({plain:d.plain,about:d.about,legend:d.legend,insights:mt}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night,plan:h.id})},{label:`Plan: ${h.name}`,title:"Show the next city plan",run:()=>r("look",{night:l.night,plan:c.id})}]}),vi();let ne=performance.now(),Xt=(P,Mt)=>{let{way:Pt,r:vt}=P.street,Zt=Pt.length,bt=Pt.at(((P.from+P.side*P.speed*Mt)%Zt+Zt)%Zt),qt=P.side*vt.w*.2;return[bt.x-bt.dz*qt,.19,bt.z+bt.dx*qt,Math.atan2(-bt.dz,bt.dx)]},Qt=([P,Mt,Pt])=>Mt<.5&&$t.onStreet(P,Pt),ie=De(ot.length,P=>ot[P],{size:3,color:l.lamp,opacity:.8});m(ie.object);let pe=De(At.length,(P,Mt)=>Xt(At[P],Mt).slice(0,3),{size:3.5,color:l.glow,opacity:.9});m(pe.object);let Me=P=>{pe.tick(P),At.forEach((Mt,Pt)=>{let[vt,Zt,bt,qt]=Xt(Mt,P);xt.setMatrixAt(Pt,b(vt,Zt,bt,1,1,1,qt)),w.setMatrixAt(Pt,b(vt,Zt+.15,bt,1,1,1,qt))}),xt.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0,xt.instanceColor&&(xt.instanceColor.needsUpdate=!0)};Me(0);let ee=0;return{targets:()=>p.filter(P=>Xe==null||P.d===Xe||P.d<0).map(P=>({at:[P.x,P.h/2,P.z],seen:[[P.x,P.h,P.z]],r:Math.max(P.w*.7,Math.min(P.h*.3,1.5)),key:{kind:"note",id:P.n.id,tip:`${x(P)}${P.level===0?" \xB7 dark":""}${P.n.tasks?` \xB7 ${Ft(P.n.tasks,"open task")}`:""}`}})),click(P){P.kind==="note"&&bi(P.id)},hover(P){let Mt=P&&P.kind==="note"?P.id:null;Mt!==ks&&(ks=Mt,vi())},update(P){"selected"in P&&(Mi=P.selected&&_.has(P.selected)?P.selected:null,vi())},frame(){if(Bs)return;let P=(performance.now()-ne)/1e3;Ct.visible=Math.sin(P*4)>-.3,Me(P),clearTimeout(ee),ee=setTimeout(a,33)},stat:ya,today:()=>et&&et[0]?{text:`Darkest district: ${u.districts[et[1]].name} \xB7 ${Ft(et[0],"stale note")}`,label:"Go there",run:()=>D(et[1])}:null,api:{surfaces:()=>{let P=[...z,...[$,K].filter(Boolean),Ot,Z,gt,wt,Ls,Vr,Xn,Lt,jt,ue,U,at,F,w,...V.group.children,lt,q,Jt,_t,zt,...yt.map(Pt=>Pt.mesh)],Mt=0;for(let Pt of yt){let vt=Pt.geo.getAttribute("position"),Zt=Pt.geo.getAttribute("normal");for(let bt=0;bt<vt.count;bt+=4){let qt=Pt.list[Math.floor(bt/16)];((vt.getX(bt)+vt.getX(bt+1))/2-qt.x)*Zt.getX(bt)+((vt.getZ(bt)+vt.getZ(bt+1))/2-qt.z)*Zt.getZ(bt)<=0&&Mt++}}return{spires:jt.count,awnings:ue.count,kerbs:I.count,kerbTints:new Set(Q.map(Pt=>H(Pt[5]).getHexString())).size,cars:At.length,carsOffRoad:At.filter(Pt=>!Qt(Xt(Pt,0))).length,bare:[...z.map(Pt=>["pavements",Pt]),...[["greens",$],["water",K]].filter(([,Pt])=>Pt),["market",Z],["roads",gt],["roofs",lt],["crowns",q],["halls",Lt]].filter(([,Pt])=>!Pt.material.userData.surface).map(([Pt])=>Pt),windowSheet:{size:yt[0].mesh.material.map.image.width,blocky:yt[0].mesh.material.map.magFilter===$e},land:V.counts,market:u.market?{red:+Z.material.color.r.toFixed(3),blue:+Z.material.color.b.toFixed(3)}:null,doors:Ht.count,doorsInside:J.filter(([Pt,,vt],Zt)=>{let bt=Bt[Zt];return(Pt-bt.x)*Math.sin(bt.a)+(vt-bt.z)*Math.cos(bt.a)<=bt.w/2}).length,parapets:U.count/4,tanks:at.count,parked:st.length,trunks:Ls.count,roundTrees:Xn.count,trees:Vr.count+Xn.count,treesInside:Ue.filter(([Pt,vt])=>$t.built(Pt,vt)).length,treesOnRoad:Ue.filter(([Pt,vt])=>u.town.roads.some(Zt=>oi(Zt.pts,Pt,vt)<Zt.w/2)).length,parkedInside:st.filter(Pt=>$t.built(Pt.x,Pt.z)).length,water:u.town.water.length&&K?K.geometry.getAttribute("position").count:0,monument:Ot.count,gables:Lt.count,offscreen:p.filter(Pt=>[0,Pt.h].some(vt=>(g.set(Pt.x,vt,Pt.z).project(i.camera),Math.abs(g.x)>1||Math.abs(g.y)>1))).length,flat:P.filter(Pt=>!Pt.material.isMeshStandardMaterial).map(Pt=>Pt.material.type),inward:Mt,glow:yt[0].mesh.material.emissiveIntensity,feet:It.count,roads:gt.count,shadows:i.renderer.shadowMap.enabled,casting:yt.every(Pt=>Pt.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>G?{hour:T,glow:G,stars:C&&L}:null,layout:()=>u,selected:()=>Mi,district:()=>Xe==null?null:u.districts[Xe].cluster,hold(){Bs=!0,Ct.visible=!0,a()},towers:()=>p.filter(P=>P.kind==="tower").length,stalls:()=>St.length,dark:()=>us.length,halls:()=>it.length,cranes:()=>j.length,tallest:()=>Bn?Bn.n.id:null},dispose(){Bs=!0,clearTimeout(ee);for(let P of[It,...yt.map(Mt=>Mt.mesh)])for(let Mt of[P.material.map,P.material.emissiveMap,P.material.roughnessMap])Mt&&Mt.dispose()}}}};var Gc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],mm=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Fr=3.2,pa=1.5,gm=1.2,dv=2.2,zu=12,xm=3,zc="#fde047",pm="#f87171",zi=90,Hu=-1,cs=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:zi,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],Wu=i=>cs.findIndex(t=>i<=t.upTo),Mn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,fv=[{key:"wd",n:7,name:"WEEK",labels:Gc},{key:"mo",n:12,name:"YEAR",labels:mm}],pv={key:"age",n:cs.length,name:"WAITING",labels:cs.map(i=>i.short)},xi=(i,t)=>i/t*2*Math.PI-Math.PI/2;function mv(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!qe(c)&&c.tasks>0),n=(c,d,u,p)=>({cluster:c,name:d,wd:u?u.wd:new Array(7).fill(0),mo:u?u.mo:new Array(12).fill(0),tot:u?u.wd.reduce((f,_)=>f+_,0):0,tasked:[...p].sort((f,_)=>Mn(_)-Mn(f)||(f.id<_.id?-1:1)),tasks:p.reduce((f,_)=>f+_.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(d=>d.cluster===c))).filter(c=>c.tot>=xm||c.tasks).sort((c,d)=>c.tot-d.tot||c.tasks-d.tasks||c.cluster-d.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-zu).some(c=>c.tasks),l=r.slice(-(a?zu-1:zu));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(Hu,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function gv(i,t=new Date,e=!1){let n=mv(i),s=Fr+n.length*pa,r=2*s+6,o=n.some(f=>f.tot>=xm),a=n.flatMap(f=>f.tasked),l=[...o?fv:[],...a.length?[pv]:[]],h=[],c=l.map((f,_)=>{let x=new Array(f.n).fill(0);n.forEach((M,v)=>{let y=f.key==="age"?cs.map((g,b)=>M.tasked.filter(R=>Wu(Mn(R))===b)):null,S=y?y.map(g=>g.length):M[f.key],E=Math.max(1,...S);for(let g=0;g<f.n;g++){let b=S[g],R=b/E;x[g]+=b,h.push({dial:_,ring:v,s:g,v:b,t:R,cluster:M.cluster,a0:xi(g,f.n),a1:xi(g+1,f.n),r0:Fr+v*pa,r1:Fr+v*pa+gm,h:b?.15+dv*R:.04,...y?{tasks:y[g].reduce((T,C)=>T+C.tasks,0),holding:b>0&&cs[g].upTo>zi}:{}})}});let m=(_-(l.length-1)/2)*r;return{...f,centre:e?[0,m]:[m,0],totals:x,peak:x.indexOf(Math.max(...x))}}),d=(t.getDay()+6)%7,u=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),p=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:d,mo:p,frac:{wd:(d+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(p+(t.getDate()-1+t.getHours()/24)/u)/12}},tasks:a.reduce((f,_)=>f+_.tasks,0),notes:a.length,holding:a.filter(f=>Mn(f)>zi).length}}var Gu=(i,t)=>i[t].indexOf(Math.max(...i[t])),ym={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,d=gv(s,r.now||new Date,c),u=k=>(i.scene.add(k),k);if(d.rings.length<1){let k=()=>"Nothing to show yet";return t.stat(k()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:k,today:()=>null,api:{empty:!0}}}let p=k=>k===Hu?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(At=>At.id===k))%l.palette.length],f=d.dials.filter(k=>k.key!=="age"),_=new Gt("#1f2933"),x=new Gt("#1a2027"),m=new Gt,M=new Gt,v=(k,At,xt)=>[k.centre[0]+Math.cos(At)*xt,k.centre[1]+Math.sin(At)*xt];i.sky({top:"#02040a",haze:"#070b14"});let y=[],S=[],E=k=>k.n<9?3:2,g=(...k)=>{for(let At of k)y.push(At[0],At[1],At[2])};for(let k of d.cells){let At=d.dials[k.dial],xt=y.length/3,st=E(At),F=(k.a1-k.a0)/st,w=.012,O=(ht,ft,rt)=>{let[dt,Vt]=v(At,ht,ft);return[dt,rt,Vt]};for(let ht=0;ht<st;ht++){let ft=k.a0+ht*F+(ht===0?w:0),rt=k.a0+(ht+1)*F-(ht===st-1?w:0);g(O(ft,k.r0,k.h),O(rt,k.r0,k.h),O(rt,k.r1,k.h),O(ft,k.r0,k.h),O(rt,k.r1,k.h),O(ft,k.r1,k.h)),g(O(ft,k.r1,0),O(rt,k.r1,0),O(rt,k.r1,k.h),O(ft,k.r1,0),O(rt,k.r1,k.h),O(ft,k.r1,k.h)),g(O(ft,k.r0,0),O(rt,k.r0,k.h),O(rt,k.r0,0),O(ft,k.r0,0),O(ft,k.r0,k.h),O(rt,k.r0,k.h))}let j=k.a0+w,it=k.a1-w;g(O(j,k.r0,0),O(j,k.r1,0),O(j,k.r1,k.h),O(j,k.r0,0),O(j,k.r1,k.h),O(j,k.r0,k.h)),g(O(it,k.r0,0),O(it,k.r1,k.h),O(it,k.r1,0),O(it,k.r0,0),O(it,k.r0,k.h),O(it,k.r1,k.h)),S.push([xt,y.length/3-xt,st*6])}let b=new ye().setAttribute("position",new te(y,3)),R=new te(new Float32Array(y.length),3);b.setAttribute("color",R),u(new le(b,new Te({vertexColors:!0,side:Ie}))).frustumCulled=!1;let T=[],C=(k,At,xt)=>{for(let st=0;st<96;st++){let[F,w]=v(k,st/96*2*Math.PI,At),[O,j]=v(k,(st+1)/96*2*Math.PI,At);xt.push(F,.02,w,O,.02,j)}};d.dials.forEach(k=>{C(k,Fr-.6,T),C(k,d.rOut+.7,T);for(let At=0;At<k.n;At++){let xt=xi(At,k.n),[st,F]=v(k,xt,d.rOut+.7),[w,O]=v(k,xt,d.rOut+1.1);T.push(st,.02,F,w,.02,O)}});{let k=new ye().setAttribute("position",new te(T,3));u(new fn(k,new tn({color:"#94a3b8",transparent:!0,opacity:.55})))}let L=[],G=[];f.forEach(k=>{let At=d.now.frac[k.key],xt=xi(At*k.n,k.n),st=d.now[k.key],F=Fr-.6,w=d.rOut+.4,[O,j]=v(k,xt,F),[it,ht]=v(k,xt,w);L.push(O,.3,j,it,.3,ht);for(let ft of[xi(st,k.n),xi(st+1,k.n)]){let[rt,dt]=v(k,ft,F),[Vt,U]=v(k,ft,w);G.push(rt,.3,dt,Vt,.3,U)}});let A=(k,At)=>{let xt=new ye().setAttribute("position",new te(k,3));return u(new fn(xt,new tn({color:zc,transparent:!0,opacity:At})))};A(L,1);let V=A(G,.55),N=f.map(k=>{let At=xi(d.now.frac[k.key]*k.n,k.n),[xt,st]=v(k,At,d.rOut+.4),F=u(new le(new Se(.4,12,8),new Te({color:zc})));return F.position.set(xt,.3,st),F}),B=new Map(d.rings.map(k=>[k.cluster,k])),z=k=>(k===Hu?B.get(k).tasked:s.nodes.filter(At=>At.cluster===k&&!qe(At))).slice().sort((At,xt)=>xt.inlinks+xt.outlinks-(At.inlinks+At.outlinks)||(At.id<xt.id?-1:1)),Y=new Map(d.rings.flatMap(k=>k.tasked.map(At=>[At.id,{n:At,cluster:k.cluster}]))),$=null,K=null,X=null,Z=null,Q=k=>d.dials[k.dial].key==="age",I=k=>Q(k)?cs[k.s].long:d.dials[k.dial].labels[k.s],H=k=>Math.round(100*k.v/Math.max(1,B.get(k.cluster).tot)),ct=new Map(d.cells.map((k,At)=>[`${k.dial}:${k.ring}:${k.s}`,At])),nt=k=>{let At=Y.get(k);return At&&d.cells.find(xt=>Q(xt)&&xt.cluster===At.cluster&&xt.s===Wu(Mn(At.n)))},ut=k=>B.get(k.cluster).tasked.filter(At=>Wu(Mn(At))===k.s),gt=k=>`${re(B.get(k.cluster).name,28)} \xB7 ${I(k)} \xB7 `+(Q(k)?`${Ft(k.v,"note")} \xB7 ${Ft(k.tasks,"open task")}`:Ft(k.v,"mention")),wt=()=>f.map(k=>k.labels[k.peak]).join(" \xB7 "),It=()=>{if(Z!=null)return gt(d.cells[Z]);if(X){let k=Y.get(X).n;return`${re(k.name,28)} \xB7 ${Ft(k.tasks,"open task")} \xB7 waiting ${Ft(Mn(k),"day")}`}if(K!=null)return gt(d.cells[K]);if($!=null){let k=B.get($);return[re(k.name,28),...k.tot?[`busiest ${Gc[Gu(k,"wd")]} \xB7 ${mm[Gu(k,"mo")]} \xB7 ${Ft(k.tot,"mention")}`]:[],...k.tasks?[Ft(k.tasks,"open task")]:[]].join(" \xB7 ")}return[Ft(d.rings.length,"topic"),...f.length?[`busiest ${wt()}`]:[],...d.tasks?[Ft(d.tasks,"open task")]:[]].join(" \xB7 ")};function yt(){let k=R.array;d.cells.forEach((xt,st)=>{let F=$==null||xt.cluster===$,[w,O,j]=S[st],it=st===Z||st===K;xt.v?M.copy(_).lerp(m.set(xt.holding?pm:p(xt.cluster)),xt.holding?.45+.55*xt.t:.15+.85*xt.t):M.copy(x),F||M.multiplyScalar(.3),it&&M.lerp(m.set(l.fg),.35);for(let ht=0;ht<O;ht++){let ft=ht<j?1:.62;k[(w+ht)*3]=M.r*ft,k[(w+ht)*3+1]=M.g*ft,k[(w+ht)*3+2]=M.b*ft}}),R.needsUpdate=!0;let At=[];if(d.dials.forEach(xt=>{let st=xt.key==="age"?null:d.now[xt.key];xt.labels.forEach((F,w)=>{let O=(xi(w,xt.n)+xi(w+1,xt.n))/2,[j,it]=v(xt,O,d.rOut+1.6);At.push({text:F,at:[j,0,it],color:w===st?zc:xt.key==="age"&&cs[w].upTo>zi?"#fecaca":"#e2e8f0"})}),At.push({text:xt.name,at:[xt.centre[0],0,xt.centre[1]],dy:-11,color:"#94a3b8"},{text:xt.key==="age"?`${d.holding} past ${zi} days`:`busiest: ${xt.labels[xt.peak]}`,at:[xt.centre[0],0,xt.centre[1]],dy:11,color:"#f8fafc"})}),$!=null){let xt=z($)[0],st=B.get($),F=d.dials[0],w=d.rings.indexOf(st),[O,j]=v(F,xi(0,F.n),Fr+w*pa+gm/2);At.push({text:re(st.name,26),at:[O,.5,j],strong:!0,dy:-10,...xt?{run:()=>o(xt.id),title:`Open ${xt.name}`}:{}})}if(X){let xt=nt(X),st=d.dials[xt.dial],[F,w]=v(st,(xt.a0+xt.a1)/2,(xt.r0+xt.r1)/2),O=Y.get(X).n;At.unshift({text:re(O.name,30),at:[F,xt.h+.5,w],strong:!0,dy:-18,run:()=>q(X),title:`Open ${O.name}`})}t.labels(At),t.stat(It())}let lt=()=>{yt(),$t(),h()};function Rt(k){$=$===k&&K==null&&!X?null:k,K=X=null,lt()}function Ct(k){let At=d.cells[k],xt=K===k&&!X;K=xt?null:k,$=xt?null:At.cluster,X=null,lt()}function Tt(){$=K=X=null,lt()}function kt(k){let At=Y.get(k);At&&(X=k,$=At.cluster,K=Z=null,lt())}function q(k){kt(k),o(k)}let Et=()=>a("triage"),Dt=d.rings.flatMap(k=>k.tasked).filter(k=>Mn(k)>zi).sort((k,At)=>Mn(At)-Mn(k)),Jt=d.rings.flatMap(k=>k.tasked).sort((k,At)=>Mn(At)-Mn(k))[0],jt=d.rings.filter(k=>k.tot>=10).map(k=>({r:k,k:Math.max(...k.wd)/k.tot})).sort((k,At)=>At.k-k.k)[0],tt=[];Dt.length&&tt.push({text:`${Ft(Dt.length,"note")} ${Dt.length===1?"has":"have"} a task waiting more than ${zi} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:Et}),Jt&&Mn(Jt)>30&&tt.push({text:`${re(Jt.name,40)} has waited longest: ${Mn(Jt)} days.`,label:"Open note",run:()=>q(Jt.id)}),f.length&&tt.push({text:`Mentions peak on ${f[0].labels[f[0].peak]} and in ${f[1].labels[f[1].peak]}.`,label:"Busiest topic",run:()=>Rt(d.rings[d.rings.length-1].cluster)}),jt&&jt.k>.3&&tt.push({text:`${jt.r.name} clusters on ${Gc[Gu(jt.r,"wd")]}: ${Math.round(jt.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Rt(jt.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...d.tasks?[{color:pm,text:`tasks waiting ${zi}+ days`}]:[],...f.length?[{color:zc,text:"now"}]:[]],insights:tt});let ue=k=>{let At=((s.timeline||{}).clusters||{})[k];return!At||At.length<2?[]:[`This week ${Ft(At[At.length-1],"mention")} \xB7 usual ${(At.slice(0,-1).reduce((xt,st)=>xt+st,0)/(At.length-1)).toFixed(1)}`]};function $t(){let k=K!=null||X,At=$!=null&&!k?z($)[0]:null,xt=X?nt(X):K!=null?d.cells[K]:null,st=xt?ut(xt).slice(0,3):[];t.controls({lines:xt?[`${B.get(xt.cluster).name} \xB7 ${cs[xt.s].long}`,...ue(xt.cluster)]:$!=null?[B.get($).name,...ue($)]:["Pick a cell to see its topic"],buttons:[...st.map(F=>({label:re(F.name,18),title:`Open ${F.name}, ${Ft(F.tasks,"open task")}, waiting ${Ft(Mn(F),"day")}`,run:()=>q(F.id)})),...At?[{label:`Open ${re(At.name,18)}`,title:`Open ${At.name}, the topic's most linked note`,run:()=>o(At.id)}]:[],...d.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:Et}]:[],...$!=null?[{label:"Clear",title:"Show every topic again",run:Tt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&kt(r.selected),$t(),yt();let ce=d.rings[d.rings.length-1];return{targets:()=>d.cells.map((k,At)=>{let xt=d.dials[k.dial],st=(k.a0+k.a1)/2,[F,w]=v(xt,st,(k.r0+k.r1)/2),O=(k.a1-k.a0)*(k.r0+k.r1)/2,j=`${B.get(k.cluster).name} \xB7 ${I(k)} \xB7 `+(Q(k)?`${Ft(k.v,"note")}, ${Ft(k.tasks,"open task")}`:`${Ft(k.v,"mention")} (${H(k)}%)`);return{at:[F,k.h/2,w],r:Math.max(.55,Math.min(pa*.6,O*.4)),key:{kind:"ring",id:k.cluster,cell:At,tip:j}}}),click(k){if(k.kind!=="ring")return;let At=d.cells[k.cell];Q(At)&&At.v?Ct(k.cell):Rt(k.id)},hover(k){let At=k&&k.kind==="ring"?k.cell:null;At!==Z&&(Z=At,yt())},update(k){!("selected"in k)||k.selected===X||(Y.has(k.selected)?kt(k.selected):X&&Tt())},tick(k){let At=.5+.5*Math.sin(k*2*Math.PI/4);N.forEach(xt=>xt.scale.setScalar(.85+.45*At)),V.material.opacity=.3+.5*At},stat:It,today(){if(Dt.length)return{text:`${Ft(Dt.length,"note")} ${Dt.length===1?"has":"have"} tasks waiting ${zi}+ days \xB7 oldest: ${re(Dt[0].name,30)} (${Mn(Dt[0])} days)`,label:"Triage",run:Et};if(!f.length)return null;let k=d.now.wd,At=d.rings.filter(st=>st.tot).map(st=>({r:st,k:st.wd[k]/st.tot})).sort((st,F)=>F.k-st.k)[0],xt=At&&z(At.r.cluster)[0];return At&&At.k>0?{text:`It is ${Gc[k]}: ${re(At.r.name,30)} usually comes up most on this day (${Math.round(At.k*100)}% of its mentions)`,label:xt?"Open note":"Show ring",run:()=>xt?o(xt.id):Rt(At.r.cluster)}:null},relabel:()=>$t(),fits:k=>k<1===c,api:{beadScale:()=>N[0]?N[0].scale.x:null,layout:()=>d,focus:()=>$,selected:()=>X,hovered:()=>Z,tilted:()=>e.tilted,rings:()=>d.rings.length,cells:()=>d.cells.length,vertical:()=>c,cell:(k,At,xt)=>ct.get(`${k}:${At}:${xt}`),top:()=>ce&&ce.cluster},dispose(){}}}};var xv=4,yv=1.3,_v=1.15,Sm=4,_m="#f87171",Mm="#fde047",vm="#22d3ee",Mv=2.399963;function vv(i,t){let e=new Map(t.ids.map((f,_)=>[f,_])),n=ln(i.nodes),s=rs(i),r=new Map,o=new Map,a=(f,_,x)=>{f.has(_)||f.set(_,[]),f.get(_).push(x)};for(let[f,_]of t.edges)a(r,t.ids[f],t.ids[_]),a(o,t.ids[_],t.ids[f]);let l=i.nodes.filter(f=>e.has(f.id)&&!qe(f)&&!f.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(f=>t.level[e.get(f.id)])))),c=Array.from({length:h},()=>[]);for(let f of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(f.id)])-1))].push(f);let d=[];c.forEach((f,_)=>{f.sort((x,m)=>x.cluster-m.cluster||n(m)-n(x)),f.forEach((x,m)=>{let M=t.level[e.get(x.id)],v=_v*Math.sqrt(m+.5)*1.5,y=m*Mv,S=(o.get(x.id)||[]).length;d.push({n:x,x:v*Math.cos(y),z:v*Math.sin(y),y:M-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:M,band:_,reliedOn:S,leansOn:(r.get(x.id)||[]).length,endangered:S>=Sm&&s(x)})})});let u=Math.max(4,...d.map(f=>Math.hypot(f.x,f.z)))+2,p=Math.max(xv,yv*u/(h-1));for(let f of d)f.y*=p;return{notes:d,bands:c.map(f=>f.length),radius:u,gap:p,up:f=>o.get(f)||[],down:f=>r.get(f)||[]}}var bm=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),wm={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=vv(e,n.web),h=l.notes,c=n.web.stats,d=z=>(i.scene.add(z),z);if(h.length<3){let z=()=>Ft(h.length,"note");return t.stat(z()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${Ft(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:z,today:()=>null,api:{empty:!0}}}let u=new Map(h.map(z=>[z.n.id,z])),p=z=>z.n.name,f=new oe,_=z=>z.endangered?_m:o.palette[(z.n.cluster||0)%o.palette.length],x=l.bands.map((z,Y)=>{if(!z)return null;let $=d(new le(new Ui(l.radius,48),new Te({color:bm(o.palette[Y%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:Ie})));return $.rotation.x=-Math.PI/2,$.position.y=Y*l.gap-.4,$.frustumCulled=!1,$}),m=d(new fe(new Se(1,14,10),new Te,h.length));m.frustumCulled=!1;let M=z=>d(new fn(new ye,new tn({color:z,transparent:!0,opacity:.9}))),v=M(Mm),y=M(vm);v.frustumCulled=y.frustumCulled=!1;let S=n.selected&&u.has(n.selected)?n.selected:null,E=null,g=()=>E||S,b=new Set,R=h.filter(z=>z.endangered),T=z=>z.endangered?" \xB7 stale, others rest on it":"",C=()=>{let z=g()&&u.get(g());return z?`${p(z)} \xB7 rests on ${Ft(z.leansOn,"note")} \xB7 ${Ft(z.reliedOn,"note")} rest on it${T(z)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${Ft(R.length,"endangered note")}`},L=(z,Y,$)=>$.push(z.x,z.y,z.z,Y.x,Y.y,Y.z);function G(){let z=g();b.clear(),z&&(b.add(z),l.up(z).forEach(X=>b.add(X)),l.down(z).forEach(X=>b.add(X))),h.forEach((X,Z)=>{m.setMatrixAt(Z,f.makeScale(X.r,X.r,X.r).setPosition(X.x,X.y,X.z)),m.setColorAt(Z,bm(_(X),o.bg,!z||b.has(X.n.id)?0:.8))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let Y=[],$=[];if(z){let X=u.get(z);l.up(z).forEach(Z=>u.has(Z)&&L(u.get(Z),X,Y)),l.down(z).forEach(Z=>u.has(Z)&&L(X,u.get(Z),$))}v.geometry.setAttribute("position",new te(Y,3)),v.visible=Y.length>0,y.geometry.setAttribute("position",new te($,3)),y.visible=$.length>0;let K=l.bands.map((X,Z)=>X?{text:`${Z===0?"Level 1 \xB7 the base":"Level "+(Z+1)} (${X})`,at:[-l.radius,Z*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(z){let X=u.get(z);K.unshift({text:re(p(X),34),at:[X.x,X.y+X.r,X.z],strong:!0,dy:-18,run:()=>A(z),title:`Open ${p(X)}`})}t.labels(K),t.stat(C())}function A(z){S=z,G(),a(),s(z)}let V=[...R].sort((z,Y)=>Y.reliedOn-z.reliedOn)[0],N=[...h].filter(z=>z.band===0).sort((z,Y)=>Y.reliedOn-z.reliedOn)[0],B=[];return V&&B.push({text:`${p(V)} holds up ${Ft(V.reliedOn,"note")} and has not been edited in ${V.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>A(V.n.id)}),N&&N.reliedOn&&B.push({text:`${p(N)} is the most relied-on note at the base: ${Ft(N.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>A(N.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${Sm} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:_m,text:"stale, and others rest on it"},{color:Mm,text:"rests on the picked note"},{color:vm,text:"the picked note rests on"}],insights:B}),t.controls({lines:["Pick a note to see what rests on it"]}),G(),{targets:()=>h.map(z=>({at:[z.x,z.y,z.z],r:Math.max(z.r*1.2,.9),key:{kind:"note",id:z.n.id,tip:`${p(z)} \xB7 level ${z.level.toFixed(1)}${T(z)}`}})),click(z){z.kind==="note"&&A(z.id)},hover(z){let Y=z&&z.kind==="note"?z.id:null;Y!==E&&(E=Y,G())},update(z){"selected"in z&&(S=z.selected&&u.has(z.selected)?z.selected:null,G())},stat:C,today:()=>V?{text:`${p(V)} is stale and ${Ft(V.reliedOn,"note")} rest on it`,label:"Open note",run:()=>A(V.n.id)}:null,api:{layout:()=>l,selected:()=>S,hold(){},notes:()=>h.length},dispose(){for(let z of[...x.filter(Boolean),m,v,y])z.geometry.dispose(),z.material.dispose()}}}};var Zu=18,bv=1.15,Sv=1.3,wv=7,Ev=.16,Tv=.55,Tm=1.25,Hc="#f8fafc",Av=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function Rv(i,t){let e=new Map(i.nodes.map(m=>[m.id,m])),n=new Map(t.stations.filter(m=>e.has(m.id)).map(m=>[m.id,m])),s=t.lines.map(m=>({...m,stops:m.stops.filter(M=>n.has(M))})).filter(m=>m.stops.length>1),r=[...new Set(s.flatMap(m=>m.stops))],o=r.map(m=>n.get(m).x),a=r.map(m=>n.get(m).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(m=>Math.hypot(n.get(m).x-l,n.get(m).y-h))),d=Zu/c,u=m=>[(n.get(m).x-l)*d,(n.get(m).y-h)*d],p=Math.min(wv,Math.max(Sv,bv*Zu/Math.max(1,s.length-1))),f=s.map((m,M)=>{let v=(s.length-1-M)*p,y=[];return m.stops.forEach((S,E)=>{let g=u(S);if(!E)y.push([g[0],v,g[1]]);else for(let[b,R]of Av(u(m.stops[E-1]),g))y.push([b,v,R])}),{c:m.c,name:m.name,y:v,stops:m.stops,track:y}}),_=new Map;for(let m of s)m.stops.forEach((M,v)=>{if(!v)return;let y=u(M),S=u(m.stops[v-1]),E=Math.hypot(y[0]-S[0],y[1]-S[1]);for(let g of[M,m.stops[v-1]])_.set(g,Math.min(_.has(g)?_.get(g):1/0,E))});let x=r.map(m=>{let M=e.get(m),v=f.map((E,g)=>E.stops.includes(m)?g:-1).filter(E=>E>=0),[y,S]=u(m);return{id:m,n:M,x:y,z:S,lines:v,ys:v.map(E=>f[E].y),r:Math.max(Ev,Math.min(Tv,.26+(M.recent||0)*.02,_.get(m)*.45/Tm)),connects:v.length>1||!!M.bridge}});return{lines:f,stations:x,gap:p,radius:Zu}}var Em=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),Am={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Rv(e,n.subway),h=Z=>(i.scene.add(Z),Z.frustumCulled=!1,Z);if(!l.lines.length){let Z=()=>"No lines yet";return t.stat(Z()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Z,today:()=>null,api:{empty:!0}}}let c=Z=>o.palette[(l.lines[Z].c||0)%o.palette.length],d=new Map(l.stations.map(Z=>[Z.id,Z])),u=new oe,p=new Ze,f=new W(0,1,0),_=new W,x=new W,m=new W,M=new W,v=new W,y=[];l.lines.forEach((Z,Q)=>Z.track.forEach((I,H)=>{H&&y.push({from:Z.track[H-1],to:I,r:.13,line:Q})}));for(let Z of l.stations)Z.ys.length>1&&y.push({from:[Z.x,Math.min(...Z.ys),Z.z],to:[Z.x,Math.max(...Z.ys),Z.z],r:.07,shaft:Z});let S=h(new fe(new be(1,1,1,8),new Te,y.length)),E=l.stations.flatMap(Z=>Z.lines.map(Q=>({s:Z,line:Q,y:l.lines[Q].y}))),g=h(new fe(new Se(1,14,10),new Te,E.length));y.forEach((Z,Q)=>{_.set(...Z.from),x.set(...Z.to),M.subVectors(x,_);let I=M.length();S.setMatrixAt(Q,u.compose(m.addVectors(_,x).multiplyScalar(.5),p.setFromUnitVectors(f,I?M.normalize():f),v.set(Z.r,Math.max(.001,I),Z.r)))}),E.forEach((Z,Q)=>{let I=Z.s.r*(Z.s.connects?Tm:1);g.setMatrixAt(Q,u.makeScale(I,I,I).setPosition(Z.s.x,Z.y,Z.s.z))});let b=n.selected&&d.has(n.selected)?n.selected:null,R=null,T=null,C=()=>R||b,L=l.stations.filter(Z=>Z.connects),G=()=>T!=null?[T]:C()?d.get(C()).lines:null,A=()=>{let Z=C()&&d.get(C());return Z?`${re(Z.n.name,40)} \xB7 on ${Z.lines.map(Q=>l.lines[Q].name).join(" and ")}`:T!=null?`${l.lines[T].name} \xB7 ${Ft(l.lines[T].stops.length,"station")}`:`${Ft(l.lines.length,"line")} \xB7 ${Ft(l.stations.length,"station")} \xB7 ${L.length} connect topics`};function V(){let Z=G(),Q=(I,H)=>Em(I,o.bg,H?0:.82);y.forEach((I,H)=>S.setColorAt(H,I.shaft?Q(Hc,!Z||I.shaft.lines.some(ct=>Z.includes(ct))):Q(c(I.line),!Z||Z.includes(I.line)))),E.forEach((I,H)=>g.setColorAt(H,Q(I.s.connects?Hc:Em(c(I.line),Hc,.45),!Z||Z.includes(I.line)))),S.instanceColor.needsUpdate=!0,g.instanceColor.needsUpdate=!0,t.stat(A())}function N(){let Z=b&&d.get(b),Q=l.lines.map((I,H)=>({text:I.name,at:I.track[0],color:c(H),dy:-16,run:()=>z(H),title:`Show the ${I.name} line alone`}));if(T!=null)for(let I of l.lines[T].stops){let H=d.get(I);Q.push({text:re(H.n.name,28),at:[H.x,l.lines[T].y,H.z],dy:18,run:()=>B(I),title:`Open ${H.n.name}`})}Z&&Q.unshift({text:re(Z.n.name,34),at:[Z.x,Math.max(...Z.ys),Z.z],strong:!0,dy:-20,run:()=>B(Z.id),title:`Open ${Z.n.name}`}),t.labels(Q),t.chip(T!=null?`Line: ${l.lines[T].name}`:null,()=>z(T))}function B(Z){b=Z,V(),N(),a(),s(Z)}function z(Z){T=T===Z?null:Z,T!=null&&(b=R=null),V(),N(),a()}let Y=Z=>l.lines[Z].stops.reduce((Q,I)=>Q+(d.get(I).n.recent||0),0),$=l.lines.map((Z,Q)=>Q).sort((Z,Q)=>Y(Q)-Y(Z))[0],K=[...l.stations].sort((Z,Q)=>Q.lines.length-Z.lines.length)[0],X=[];return Y($)&&X.push({text:`${l.lines[$].name} is the busiest line: ${Ft(Y($),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>z($)}),K.lines.length>1&&X.push({text:`${K.n.name} is on ${K.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>B(K.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:Hc,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:X}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),V(),N(),{targets:()=>E.map(Z=>({at:[Z.s.x,Z.y,Z.s.z],r:Math.max(Z.s.r*1.3,.8),key:{kind:"note",id:Z.s.id,tip:`${Z.s.n.name} \xB7 ${l.lines[Z.line].name}`}})),click(Z){Z.kind==="note"&&B(Z.id)},hover(Z){let Q=Z&&Z.kind==="note"?Z.id:null;Q!==R&&(R=Q,V())},update(Z){"selected"in Z&&(b=Z.selected&&d.has(Z.selected)?Z.selected:null,b&&(T=null),V(),N())},stat:A,today:()=>Y($)?{text:`Busiest line: ${l.lines[$].name} \xB7 ${Ft(Y($),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>z($)}:null,api:{layout:()=>l,selected:()=>b,only:()=>T},dispose(){for(let Z of[S,g])Z.geometry.dispose(),Z.material.dispose()}}}};var Xu=[8,18,32],yi=[6,9,12],Im=40,Rm="#ef4444",Wc="#60a5fa",Zc=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],Cv=2.399963,ma=.95;function Yu(i,t){let{own:e,adj:n}=ua(i.nodes,i.links),s=ln(i.nodes),r=(g,b)=>s(e.get(b))-s(e.get(g))||(g<b?-1:1),o=[...e.keys()].filter(g=>n.get(g).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let g=0;g<h.length;g++)for(let b of n.get(h[g]))l.has(b)||(l.set(b,l.get(h[g])+1),h.push(b));let c=Xu.map((g,b)=>{let R=h.filter(T=>l.get(T)===b+1).sort(r);return{all:R.length,ids:R.slice(0,g)}}),d=new Set,u=new Set;for(let g of i.links)g.kind==="link"&&g.source!==g.target&&e.has(g.source)&&e.has(g.target)&&(g.target===a&&d.add(g.source),g.source===a&&u.add(g.target));let p=d.size,f=u.size,_=p+f,x=Math.min(_,Im),m=_?Math.max(p?1:0,Math.min(x-(f?1:0),Math.round(x*p/_))):0,M=[];for(let g=0,b=0;g<x;g++){let R=x>1?ma*.92*Math.cbrt(g+.35):0,T=1-2*((g*.618034+.5)%1),C=Math.sqrt(1-T*T),L=g*Cv,G=Math.floor((g+1)*m/x)>b;G&&b++,M.push({at:[R*C*Math.cos(L),R*T,R*C*Math.sin(L)],proton:G})}let v=new W,y=[];c.forEach((g,b)=>{let R=new un(...Zc[b]);g.ids.forEach((T,C)=>{let L=C/g.ids.length*Math.PI*2+b*.7;v.set(yi[b]*Math.cos(L),yi[b]*Math.sin(L),0).applyEuler(R),y.push({id:T,shell:b,at:[v.x,v.y,v.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(T))))})})});let S=c.map((g,b)=>{let R=.5/Math.max(1,g.ids.length)*Math.PI*2+b*.7+Math.PI;return v.set(yi[b]*Math.cos(R),yi[b]*Math.sin(R),0).applyEuler(new un(...Zc[b])),[v.x,v.y,v.z]}),E=h[h.length-1];return{centre:a,own:e,protons:p,neutrons:f,shells:c,electrons:y,gaps:S,nucleus:M,nucleusR:ma*(1+.92*Math.cbrt(Math.max(x,1))),dist:g=>l.has(g)?l.get(g):null,within:h.filter(g=>l.get(g)>=1&&l.get(g)<=Xu.length).length,linked:o.length,unreached:o.filter(g=>!l.has(g)),far:{id:E,d:l.get(E)}}}var Cm=["one link away","two links away","three links away"],Pm={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Yu(e,n.selected),h=null,c=null,d=null,u=null,p=[];if(!l.centre)return ss(t,r,Ft(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let f=E=>l.own.get(E).name,_=E=>o.palette[(l.own.get(E).cluster||0)%o.palette.length],x=[],m=()=>new pn({color:"#ffffff",specular:"#777777",shininess:55}),M=()=>`${f(l.centre)} \xB7 ${Ft(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(E=>E.all).join(", ")} notes one, two and three links away`;function v(){h&&Oi(i.scene,h),h=new Je;let E=()=>new Se(1,24,16);h.add(Ln(E(),m(),l.nucleus,(A,V,N)=>(N.makeScale(ma,ma,ma).setPosition(...A.at),A.proton?Rm:Wc))),p=[[1.35,.16],[1.9,.07]].map(([A,V])=>{let N=new le(new Se(l.nucleusR*A,32,16),new Te({color:Wc,transparent:!0,opacity:V,blending:ei,depthWrite:!1,side:He}));return h.add(N),N});let g=Zc.map(A=>new un(...A)),b=new W;c=De(9,(A,V)=>{let N=Math.floor(A/3),B=V*(.9-.25*N)+A%3*Math.PI*2/3;return b.set(yi[N]*Math.cos(B),yi[N]*Math.sin(B),0).applyEuler(g[N]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),d=De(63,(A,V)=>{let N=A%9,B=Math.floor(A/9)+1,z=Math.floor(N/3),Y=V*(.9-.25*z)+N%3*Math.PI*2/3-B*.09;return b.set(yi[z]*Math.cos(Y),yi[z]*Math.sin(Y),0).applyEuler(g[z]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(d.object);let R=720,T=A=>[yi[A%3],(A*2654435761>>>0)%10007/10007,(A*40503>>>0)%7919/7919,(A*69069>>>0)%6007/6007];u=De(R,(A,V)=>{let[N,B,z,Y]=T(A),$=B*Math.PI*2+.05*V*(1+A%3),K=Math.acos(2*z-1),X=N*(1+.16*(Y-.5)+.02*Math.sin(V*2+A));return[X*Math.sin(K)*Math.cos($),X*Math.cos(K),X*Math.sin(K)*Math.sin($)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(u.object),l.shells.forEach((A,V)=>{let N=new le(new Nn(yi[V],.16-.04*V,8,160),new Te({color:ke(Wc,o.fg,.35+.15*V),transparent:!0,opacity:A.ids.length?.85-.2*V:.25}));N.rotation.set(...Zc[V]),h.add(N)}),h.add(Ln(E(),m(),l.electrons,(A,V,N)=>(N.makeScale(A.r,A.r,A.r).setPosition(...A.at),_(A.id)))),i.scene.add(h);let C=[{text:re(f(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${f(l.centre)}`}];l.shells.forEach((A,V)=>{A.ids.length&&C.push({text:`${Cm[V]} (${A.ids.length<A.all?`${A.ids.length} of ${A.all}`:A.all})`,at:l.gaps[V],color:o.muted,dy:14})});for(let A of l.electrons.filter(V=>V.shell===0).slice(0,4))C.push({text:re(f(A.id),22),at:A.at,dy:-16,run:()=>T(A.id),title:`Open ${f(A.id)}`});t.labels(C),t.stat(M());let L=l.unreached[0],G=[];G.push({text:`${l.within} of ${Ft(l.linked-1,"other linked note")} are within three links of ${f(l.centre)}.${l.far.d>3?` The farthest, ${f(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>T(l.far.id)}:{}}),l.shells[0].all===1&&G.push({text:`One link holds ${f(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>T(l.shells[0].ids[0])}),L&&G.push({text:`${Ft(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${f(L)} is the most relied-on of them.`,label:"Open note",run:()=>T(L)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${f(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${Im} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${Xu.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:Rm,text:"a note that links to it"},{color:Wc,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:G}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=Yu(e,x.pop()),v(),a()}},{label:f(l.centre),title:`Open ${f(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function y(E){if(E===l.centre||!l.own.has(E))return;let g=Yu(e,E);g.centre===E&&(x.push(l.centre),l=g,v())}function S(E){y(E),a(),s(E)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),v(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${f(l.centre)} \xB7 ${Ft(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(E=>({at:E.at,r:Math.max(E.r*1.3,.9),key:{kind:"note",id:E.id,tip:`${f(E.id)} \xB7 ${Cm[E.shell]}`}}))],click(E){E.kind==="note"&&S(E.id)},update(E){"selected"in E&&E.selected&&y(E.selected)},stat:M,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(E){c&&c.tick(E),d&&d.tick(E),u&&u.tick(E),p.forEach((g,b)=>g.scale.setScalar(1+.05*Math.sin(E*1.6+b)))},dispose(){h&&Oi(i.scene,h)}}}};var vn=9,Tn=1.8,Ju=48,Fm=40,Um="#fbbf24";function Nm(i,t){let e=Lc(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(v=>v.cluster===t)),s=e[n],{adj:r}=ua(i.nodes,i.links,{hubs:!0}),o=ln(i.nodes),a=Tr(i.nodes),l=rs(i),h=s.moc||s.notes[0],c=s.notes.filter(v=>v!==h),d=new Set(c.map(v=>v.id)),u=r.get(h.id)||new Set,p=v=>({id:v.id,state:l(v)?"stale":a(v)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(v)))}),f={docked:[],second:[],adrift:[]};for(let v of c)(u.has(v.id)?f.docked:[...r.get(v.id)||[]].some(y=>d.has(y))?f.second:f.adrift).push(v);let _=f.docked.slice(0,Ju).map((v,y,S)=>{let E=y/S.length*Math.PI*2+Math.PI/2;return{...p(v),a:E,at:[vn*Math.cos(E),vn*Math.sin(E),Tn]}}),x=new Map(_.map(v=>[v.id,v.a])),m=f.second.slice(0,Ju).map(v=>({...p(v),anchor:[...r.get(v.id)].filter(y=>x.has(y)).sort((y,S)=>x.get(y)-x.get(S))[0]||null})).sort((v,y)=>(v.anchor?x.get(v.anchor):99)-(y.anchor?x.get(y.anchor):99)||(v.id<y.id?-1:1)).map((v,y,S)=>{let E=y/S.length*Math.PI*2+Math.PI/2;return{...v,a:E,at:[vn*Math.cos(E),vn*Math.sin(E),-Tn]}}),M=f.adrift.slice(0,Fm).map(v=>{let[y,S]=as(v.id),E=y*Math.PI*2,g=vn+4.5+4*S;return{...p(v),at:[g*Math.cos(E),g*Math.sin(E),(Ve(v.id)%100/100-.5)*8]}});return{topics:e.map(v=>({cluster:v.cluster,name:v.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:_,second:m,adrift:M,counts:{docked:f.docked.length,second:f.second.length,adrift:f.adrift.length}}}var Dm={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(S=>[S.id,S])),h=S=>l.has(S)?l.get(S).cluster:void 0,c=Nm(e,h(n.selected)),d=null,u=null,p=null;if(!c.core)return ss(t,r,Ft(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let f=S=>l.get(S).name,_=(S,E)=>S.length<E?`${S.length} of ${E}`:`${E}`,x=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function m(){d&&Oi(i.scene,d),d=new Je;let S=o.palette[(c.cluster||0)%o.palette.length],E=ke(o.muted,o.bg,.25),g=ke(o.muted,o.fg,.3),b=q=>q.state==="stale"?E:q.state==="active"?Um:S,R=q=>new pn({color:q,specular:"#888888",shininess:40}),T=(q,Et,Dt,Jt)=>{let jt=new le(q,Et);return jt.position.set(...Dt),Jt&&jt.rotation.set(...Jt),d.add(jt),jt},C=ke(g,"#000000",.45),L=ke(S,"#ffffff",.1),G=new W,A=new Ze,V=new oe,N=(q,Et,Dt,Jt)=>d.add(Ln(q,Et,Dt,Jt));T(new be(1.5,1.5,7,28),R(g),[0,0,0],[Math.PI/2,0,0]),T(new Se(1.5,28,16),R(S),[0,0,3.5]),T(new Se(1.5,28,16),R(C),[0,0,-3.5]),T(new be(.22,.22,16,10),R(g),[0,0,0],[Math.PI/2,0,0]);for(let q of[-2.7,-.9,.9,2.7])T(new Nn(1.56,.07,6,40),R(C),[0,0,q]);for(let q of[Tn,-Tn])T(new be(2.1,2.1,.22,36),R(C),[0,0,q],[Math.PI/2,0,0]),T(new Nn(2.1,.06,6,48),new pn({color:L,emissive:L,emissiveIntensity:.6}),[0,0,q+(q>0?.12:-.12)]);N(new be(.16,.26,.5,8),R(C),Array.from({length:6},(q,Et)=>Et),(q,Et,Dt)=>Dt.makeRotationZ(q/6*Math.PI*2).multiply(V.makeTranslation(1.05,0,-4.8)).multiply(V.makeRotationX(Math.PI/2)));let B=new Se(1.5,24,8,0,Math.PI*2,0,.8);B.rotateX(-Math.PI/2),T(B,new pn({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:Ie}),[0,0,8.4]),T(new be(.05,.05,1.2,6),R(g),[0,0,8.7],[Math.PI/2,0,0]);let z=new pn({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),Y=[];for(let q of[7.2,-7.2]){T(new be(.12,.12,13,8),R(g),[0,0,q],[0,0,Math.PI/2]);for(let Et of[4,-4]){T(new Pe(5,2.6,.08),z,[Et,0,q]);for(let Dt=-2;Dt<=2;Dt++)Y.push({at:[Et+Dt*.83,0,q+.06],sc:[.04,2.6,.05]});for(let Dt of[-.86,.86,1.3,-1.3])Y.push({at:[Et,Dt,q+.06],sc:[5,.04,.05]})}}N(new Pe(1,1,1),R("#ffffff"),Y,(q,Et,Dt)=>(Dt.compose(G.set(...q.at),A.identity(),new W(...q.sc)),"#6f84ad"));for(let q of[Tn,-Tn]){T(new Nn(vn,.16,8,96),R(g),[0,0,q]);for(let Dt of[.55,-.55])T(new Nn(vn-.15,.05,6,96),R(C),[0,0,q+Dt]);let Et=T(new be(vn-.8,vn-.8,.9,96,1,!0),new pn({color:C,specular:"#555555",shininess:30,side:Ie}),[0,0,q],[Math.PI/2,0,0]);Et.material.transparent=!0,Et.material.opacity=.85}let $=Array.from({length:96},(q,Et)=>({a:Et/96*Math.PI*2,z:Et%2?Tn:-Tn}));N(new Pe(1,1,1),R("#ffffff"),$,(q,Et,Dt)=>(Dt.makeRotationZ(q.a).setPosition(vn*Math.cos(q.a),vn*Math.sin(q.a),q.z).multiply(V.makeScale(.12,.12,1.15)),C));let K=Array.from({length:12},(q,Et)=>Et/12*Math.PI*2);N(new Pe(1,1,1),R("#ffffff"),K,(q,Et,Dt)=>(Dt.makeRotationZ(q).setPosition((vn-.8)*Math.cos(q),(vn-.8)*Math.sin(q),0).multiply(V.makeScale(.28,.28,Tn*2+.6)),g));let X=[...c.docked,...c.second],Z=new W,Q=(q,Et,Dt,Jt)=>Et.makeRotationZ(q.a).setPosition(...q.at).multiply(V.compose(G.set(Dt[0],Dt[1],Dt[2]),A.identity(),Z.set(Jt[0],Jt[1],Jt[2]))),I=q=>q.rotateZ(Math.PI/2);N(new Pe(1,1,1),R("#ffffff"),X,(q,Et,Dt)=>(Q(q,Dt,[0,0,0],[.85*q.size,1.15*q.size,1.1*q.size]),b(q))),N(I(new be(.34,.42,1,10)),R("#ffffff"),X,(q,Et,Dt)=>(Q(q,Dt,[-.42*q.size-.3,0,0],[.6,q.size,q.size]),C)),N(I(new be(.03,.03,1,5)),R("#ffffff"),X,(q,Et,Dt)=>(Q(q,Dt,[.42*q.size+.5+Et%3*.25,0,.2],[1+Et%3*.5,1,1]),"#8a96ad")),N(new Pe(1,1,1),R("#ffffff"),X,(q,Et,Dt)=>(Q(q,Dt,[0,0,Math.sign(q.at[2])*(.55*q.size+.5)],[.7*q.size,1*q.size,.04]),ke(b(q),"#000000",.35))),N(new Pe(1,1,1),new Te,X,(q,Et,Dt)=>(Q(q,Dt,[.43*q.size,0,0],[.03,.85*q.size,.14*q.size]),q.state==="stale"?"#3a3f4c":"#c9a05a"));let H=new Map(c.docked.map(q=>[q.id,q.at])),ct=()=>new be(1,1,1,6),nt=()=>new pn({color:g,transparent:!0,opacity:.35,depthWrite:!1});d.add(Ln(ct(),nt(),c.docked,(q,Et,Dt)=>{Is(Dt,[0,0,Tn],q.at,.05)})),d.add(Ln(ct(),nt(),c.second.filter(q=>q.anchor),(q,Et,Dt)=>{Is(Dt,q.at,H.get(q.anchor),.05)}));let ut=new An(1,1),gt=ut.getAttribute("position");for(let q=0;q<gt.count;q++){let Et=gt.getX(q),Dt=gt.getY(q),Jt=gt.getZ(q),jt=1+.28*Math.sin(Et*4.1+Dt*2.3)*Math.cos(Jt*3.7+Et*1.9)+.12*Math.sin(Dt*9+Jt*7);gt.setXYZ(q,Et*jt,Dt*jt,Jt*jt)}ut.computeVertexNormals(),d.add(Ln(ut,new pn({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,(q,Et,Dt)=>(Dt.makeRotationZ(Et).scale(Z.set(.6*q.size,.45*q.size,.5*q.size)).setPosition(...q.at),q.state==="stale"?E:ke(S,E,.6))));let wt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];d.add(De(wt.length,q=>wt[q],{size:5,color:"#ff8a7a"}).object);let It=[...c.docked.map(q=>[[0,0,Tn],q.at]),...c.second.filter(q=>q.anchor).map(q=>[H.get(q.anchor),q.at])];u=De(It.length,(q,Et)=>{let[Dt,Jt]=It[q],jt=(Et*.35+q*.618)%1;return[Dt[0]+(Jt[0]-Dt[0])*jt,Dt[1]+(Jt[1]-Dt[1])*jt,Dt[2]+(Jt[2]-Dt[2])*jt]},{size:4,color:"#ffe9a8"}),d.add(u.object);let yt=150;p=De(yt,(q,Et)=>{let Dt=q/yt*Math.PI*2,Jt=q%2?Tn:-Tn,jt=vn+(q%3-1)*.35;return[jt*Math.cos(Dt),jt*Math.sin(Dt),Jt+.45*(q%5===0?1:-1)*(.6+.4*Math.sin(Et*2.5+q*7)*(q%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),d.add(p.object),i.scene.add(d);let lt=q=>({run:()=>s(q.id),title:`Open ${f(q.id)}`}),Rt=[{text:re(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let q of c.docked.slice(0,5))Rt.push({text:re(f(q.id),22),at:q.at,dy:-14,...lt(q)});c.docked.length&&Rt.push({text:`docked (${_(c.docked,c.counts.docked)})`,at:[0,-vn,Tn],color:o.muted,dy:16}),c.second.length&&Rt.push({text:`second ring (${_(c.second,c.counts.second)})`,at:[vn,0,-Tn],color:o.muted,dy:16}),c.adrift.length&&Rt.push({text:`adrift (${_(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(Rt),t.stat(x());let Ct=[],Tt=c.counts.docked+c.counts.second+c.counts.adrift;Tt&&Ct.push({text:`${c.counts.docked} of ${Ft(Tt,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${re(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&Ct.push({text:`${Ft(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${f(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&Ct.push({text:`${Ft(c.counts.adrift,"note")} link with nothing in ${c.name}. ${f(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${Ju} modules and ${Fm} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:Um,text:"edited lately"},{color:S,text:"a note of the topic"},{color:E,text:"stale"},{color:g,text:"spoke or strut = a link"}],insights:Ct});let kt=q=>()=>{M(c.topics[(c.index+q+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:kt(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:kt(1)}]})}function M(S){if(S===void 0||S===c.cluster)return;let E=Nm(e,S);E.cluster===S&&(c=E,m())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),m();let v={active:"edited lately",steady:"",stale:"stale"},y=(S,E)=>[f(S.id),E,v[S.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(S=>({at:S.at,r:.9*S.size,key:{kind:"note",id:S.id,tip:y(S,"docked")}})),...c.second.map(S=>({at:S.at,r:.9*S.size,key:{kind:"note",id:S.id,tip:y(S,"second ring")}})),...c.adrift.map(S=>({at:S.at,r:.8*S.size,key:{kind:"note",id:S.id,tip:y(S,"adrift")}}))],click(S){S.kind==="note"&&s(S.id)},update(S){"selected"in S&&S.selected&&M(h(S.selected))},stat:x,today:()=>c.adrift.length?{text:`${f(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:S=>{M(S),a()}},tick(S){u&&u.tick(S),p&&p.tick(S)},dispose(){d&&Oi(i.scene,d)}}}};var Lr=30,Om=37,Vm=12,zm=4,Lm=1.5,km="#ef4444",ju="#3b82f6",ga=.6,Dr=2.1,_i=7.2,Ds=5;function Bm(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=Lm*(o+a/2),h=Lm*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function Iv(i){let t=i.nodes.filter(M=>!qe(M)),e=Tr(i.nodes),n=rs(i),s=i.quality&&i.quality.stale_days||180,r=(M,v)=>M.id<v.id?-1:1,o=t.filter(M=>(M.age||0)<=Lr).sort((M,v)=>e(v)-e(M)||r(M,v)),a=t.filter(n),l=a.filter(M=>M.age<=s+Lr),h=Bm(3),c=Bm(3,[1/3,2/3]),d=o.slice(0,Om).map((M,v)=>({id:M.id,cluster:M.cluster,heat:e(M),at:h[v],h:2.2+3.2*e(M)})),u=a.filter(M=>M.inlinks>0).sort((M,v)=>v.inlinks-M.inlinks||r(M,v)),p=u.length?u[0].inlinks:1,f=u.slice(0,Vm).map((M,v)=>({id:M.id,cluster:M.cluster,links:M.inlinks,depth:.25+.75*(M.inlinks/p),at:c[v]})),_=new Map;for(let M of o)_.set(M.cluster,(_.get(M.cluster)||0)+1);let x=new Map(i.clusters.map(M=>[M.id,M.label||M.name])),m=[..._].sort((M,v)=>v[1]-M[1]||M[0]-v[0]).slice(0,zm).map(([M,v])=>({cluster:M,name:x.get(M)||`Topic ${M}`,edited:v,share:v/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:u.length,fuel:d,control:f,loops:m}}var Gm={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:ga,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=Iv(e),l=new Map(e.nodes.map(g=>[g.id,g])),h=g=>l.get(g).name;if(!a.fuel.length&&!a.control.length)return ss(t,s,Ft(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${Lr} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,d=null,u=null,p=null,f=null,_=null,x=g=>r.palette[(g||0)%r.palette.length],m=()=>`${Ft(a.edited,"note")} edited in ${Lr} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:Ft(a.leaned,"control rod")}`,M=g=>ga+Math.PI+(g-(a.loops.length-1)/2)*1,v=(g,b,R)=>[b*Math.sin(g),R,b*Math.cos(g)];function y(){c&&Oi(i.scene,c),c=new Je;let g=ke("#5b6b86",r.bg,.25),b=ke("#1b2742",r.bg,.2),R=ke(r.fg,r.bg,.25),T=I=>d==null||d===I?0:.82,C=(I,H)=>new pn({color:I,specular:"#666666",shininess:35,...H}),L=(I,H,ct)=>{let nt=new le(I,H);return nt.position.y=ct,c.add(nt),nt},G=(I,H)=>new be(I,I,H,64,1,!0,ga+Dr/2,Math.PI*2-Dr),A=(I,H)=>new Se(I,64,20,ga+Dr/2+Math.PI/2,Math.PI*2-Dr,H?0:Math.PI/2,Math.PI/2);L(new be(19,19,1,64),C(b),-5.5);let V=(I,H,ct=Ie)=>new Te({color:I,transparent:!0,opacity:H,blending:ei,depthWrite:!1,side:ct});[8,12.5,16,18.4].forEach((I,H)=>{let ct=L(new bs(I-.07,I+.07,96),V(H===3?"#38bdf8":"#1d4ed8",.55-H*.08),-4.98);ct.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(I=>{let H=L(new Nn(18,.045,6,128),V("#3b82f6",.5),I-1);H.rotation.x=Math.PI/2});for(let I=0;I<12;I++){let H=L(new Nn(18,.045,6,64,Math.PI/2),V("#3b82f6",.38),12);H.scale.y=.6,H.rotation.order="YXZ",H.rotation.y=I/12*Math.PI*2,H.rotation.z=0}let N=new Uo("#38bdf8",90,40,1.6);N.position.set(0,3.5,0),c.add(N),L(new be(5.9,5.9,_i,48,1,!0),V("#22d3ee",.16,He),_i/2);let B={side:Ie,transparent:!0,opacity:.3,depthWrite:!1};L(G(18,17),C(b,B),3.5),L(A(18,!0),C(b,B),12).scale.y=.6,L(G(6.2,12),C(g,{side:Ie}),3),L(A(6.2,!1),C(g,{side:Ie}),-3).scale.y=.5,L(A(6.2,!0),C(g,{side:Ie}),9).scale.y=.5,L(new be(5.9,5.9,.3,48),C(R),-.2),L(new be(5.9,5.9,.3,48),C(R),_i),L(new be(5.8,5.8,_i,48,1,!1,ga+Dr/2,Math.PI*2-Dr),new pn({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:Ie}),_i/2);let z=I=>new be(1,1,1,I);c.add(Ln(z(12),new pn({color:"#ffffff",shininess:70}),a.fuel,(I,H,ct)=>(Is(ct,[I.at[0],0,I.at[1]],[I.at[0],I.h,I.at[1]],.42),ke(ke(R,x(I.cluster),.5+.5*I.heat),r.bg,T(I.cluster))))),c.add(Ln(z(8),C("#ffffff"),a.control,(I,H,ct)=>{let nt=_i-Ds*I.depth;return Is(ct,[I.at[0],nt,I.at[1]],[I.at[0],nt+Ds+1.4,I.at[1]],.2),ke(R,r.bg,T(I.cluster))})),c.add(Ln(new Se(1,12,8),C("#ffffff"),a.control,(I,H,ct)=>(ct.makeScale(.36,.36,.36).setPosition(I.at[0],_i-Ds*I.depth+Ds+1.4,I.at[1]),ke(R,r.bg,T(I.cluster)))));let Y=[];a.loops.forEach((I,H)=>{let ct=M(H),nt=.28+.5*I.share,ut=T(I.cluster),gt=v(ct,13.5,0),wt=v(ct+.2,10.5,0),It=new le(new be(1.9,1.4,12,24),C(ke(x(I.cluster),r.bg,ut)));It.position.set(gt[0],1,gt[2]),c.add(It);let yt=new le(new Se(1.9,24,12,0,Math.PI*2,0,Math.PI/2),C(ke(x(I.cluster),r.bg,ut)));yt.position.set(gt[0],7,gt[2]),c.add(yt);let lt=new le(new be(.9,.9,3.4,16),C(ke(g,r.bg,ut)));lt.position.set(wt[0],1.2,wt[2]),c.add(lt),Y.push({from:v(ct-.07,6.1,5),to:v(ct-.05,12.4,5),w:nt,c:ke(km,r.bg,ut)},{from:v(ct+.05,12.6,1),to:[wt[0],1,wt[2]],w:nt,c:ke(ju,r.bg,ut)},{from:[wt[0],2.4,wt[2]],to:v(ct+.12,6.1,3.2),w:nt,c:ke(ju,r.bg,ut)})});let $=a.fuel.slice(0,48);u=De($.length,(I,H)=>{let ct=$[I],nt=(H*(.18+.1*(I*7%5)/5)+I*.37)%1;return[ct.at[0]+.35*Math.sin(H*2+I),nt*_i,ct.at[1]+.35*Math.cos(H*2+I)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(u.object);let K=a.fuel.map(I=>[I.at[0],I.h,I.at[1]]);p=De(K.length,(I,H)=>[K[I][0],K[I][1]+.1+.05*Math.sin(H*3+I),K[I][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(p.object);let X=a.loops.map((I,H)=>v(M(H),13.5,8));f=X.length?De(X.length*14,(I,H)=>{let ct=X[I%X.length],nt=(H*.12+I*.173)%1;return[ct[0]+.9*Math.sin(I*2.3+nt*4),ct[1]+nt*6,ct[2]+.9*Math.cos(I*1.7+nt*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,f&&c.add(f.object),_=Y.length?De(Y.length*4,(I,H)=>{let ct=Y[I%Y.length],nt=(H*.22+Math.floor(I/Y.length)/4)%1;return[0,1,2].map(ut=>ct.from[ut]+(ct.to[ut]-ct.from[ut])*nt)},{size:4,color:"#fff1c2",opacity:.95}):null,_&&c.add(_.object),c.add(Ln(z(12),C("#ffffff"),Y,(I,H,ct)=>(Is(ct,I.from,I.to,I.w),I.c))),i.scene.add(c);let Z=a.loops.map((I,H)=>({text:`${re(I.name,20)} (${I.edited})`,at:v(M(H),13.5,9),dy:-14,run:()=>S(I.cluster),title:`Only ${I.name}`}));for(let I of a.fuel.slice(0,3))Z.push({text:re(h(I.id),22),at:[I.at[0],I.h,I.at[1]],dy:-14,run:()=>n(I.id),title:`Open ${h(I.id)}`});a.control[0]&&Z.push({text:re(h(a.control[0].id),22),at:[a.control[0].at[0],_i+Ds+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(Z),t.stat(m());let Q=d==null?null:a.loops.find(I=>I.cluster===d);t.chip(Q?`Only ${Q.name}`:null,()=>S(null))}function S(g){d=g===d?null:g,y(),o()}let E=[];return E.push({text:`${Ft(a.edited,"note")} edited in the last ${Lr} days, and ${a.wentStale?`${Ft(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&E.push({text:`${Ft(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${Ft(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&E.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>S(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${Lr} days, taller and brighter the livelier it is; the ${Om} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Vm} most linked are drawn. Each coolant loop is one of the ${zm} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:ke(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:km,text:"hot leg"},{color:ju,text:"cold leg, back to the vessel"}],insights:E}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),y(),{targets:()=>[...a.fuel.map(g=>({at:[g.at[0],g.h*.6,g.at[1]],seen:[.15,.6,1].map(b=>[g.at[0],g.h*b,g.at[1]]),r:.7,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 edited ${Ft(l.get(g.id).age||0,"day")} ago`}})),...a.control.map(g=>({at:[g.at[0],_i-Ds*g.depth+Ds+1.4,g.at[1]],r:.6,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 stale \xB7 ${Ft(g.links,"note")} link to it`}})),...a.loops.map((g,b)=>({at:v(M(b),13.5,4),r:2.4,key:{kind:"loop",id:g.cluster,tip:`${g.name} \xB7 ${Ft(g.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(g){g.kind==="note"?n(g.id):g.kind==="loop"&&S(g.id)},update(){},stat:m,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${Ft(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:S,only:()=>d},tick(g){for(let b of[u,p,f,_])b&&b.tick(g)},dispose(){c&&Oi(i.scene,c)}}}};var Yc={low:0,medium:1,high:2},Pv=i=>20*(i+1)**2;async function Hm({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in Yc))throw new Error(`bench: detail is one of ${Object.keys(Yc).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=la(),o=Tc(i,Wr(),{fog:!1});try{o.scene.add(Mu(r,new An(1,Yc[t]),e?new Le({roughness:.6}):new Ss).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(M=>requestAnimationFrame(M)),d=performance.now(),u=d,p=d,f=0,_=0,x=0;for(;u-d<n+s;)u=await c(),o.orbit(u/2e3,.3,42),o.render(),u-d>=n&&(x?(f++,_=Math.max(_,u-p)):x=u),p=u;let m=u-x;return{atoms:r.n,detail:t,triangles:r.n*Pv(Yc[t]),light:e?"pbr":"basic",fps:m>0?Math.round(f*1e3/m*10)/10:0,worstMs:Math.round(_*10)/10,frames:f,gpu:h}}finally{o.dispose()}}var qu={cas9:Sp,genome:Cp,cones:Lp,loadpaths:Jp,modes:qp,slime:nm,clock:ym,foodweb:wm,subway:Am,city:fm,atom:Pm,station:Dm,reactor:Gm},Uv=Object.values(qu).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),Wm={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function Nv(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=Wm[t];h&&(t=h.view,n={...h.inputs,...n});let c=qu[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(qu).join(", ")})`);let d=Jc(e);if(d.length||d.push(...jc(t,e,n)),d.length)throw new Error("vault-graph-views: "+d.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return _p(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:Wr(a)})}return qm(Fv);})();
