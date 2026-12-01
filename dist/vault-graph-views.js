var VaultGraphViews=(()=>{var Hc=Object.defineProperty;var Dm=Object.getOwnPropertyDescriptor;var Lm=Object.getOwnPropertyNames;var km=Object.prototype.hasOwnProperty;var Bm=(i,t)=>{for(var e in t)Hc(i,e,{get:t[e],enumerable:!0})},Om=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Lm(t))!km.call(i,s)&&s!==e&&Hc(i,s,{get:()=>t[s],enumerable:!(n=Dm(t,s))||n.enumerable});return i};var Vm=i=>Om(Hc({},"__esModule",{value:!0}),i);var vv={};Bm(vv,{RETIRED:()=>Fm,VIEWS:()=>_v,bench:()=>Nm,check:()=>Wc,checkInputs:()=>Zc,mountViews:()=>Mv});var Or={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},zm={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Gm={guide:"string",where:"string",notes:"array"},Hm={ids:"array",level:"array",edges:"array",stats:"object"},Wm={lines:"array",stations:"array"};var Qe=i=>Array.isArray(i)?"array":i===null?"null":typeof i,bi=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))Qe(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${Qe(e[s])}`)};function Wc(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(bi(t,"data",i,Or.top),t.length)return t;i.nodes[0]&&bi(t,"nodes[0]",i.nodes[0],Or.node),i.links[0]&&bi(t,"links[0]",i.links[0],Or.link),i.clusters[0]&&bi(t,"clusters[0]",i.clusters[0],Or.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var Xu=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function Zc(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(Qe(r)!=="object")return[`data.strand should be object, is ${Qe(r)}`];if(bi(n,"data.strand",r,Or.strand),Qe(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${Qe(s.fold)}`);if(bi(n,"inputs.fold",s.fold,zm),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(Qe(s.web)!=="object")return n.concat(`inputs.web should be object, is ${Qe(s.web)}`);if(bi(n,"inputs.web",s.web,Hm),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),Xu(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${Qe(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(Qe(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${Qe(s.subway)}`);if(bi(n,"inputs.subway",s.subway,Wm),Qe(s.subway.lines)!=="array"||Qe(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),Xu(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(Qe(s.scan)!=="object")return[`inputs.scan should be object, is ${Qe(s.scan)}`];bi(n,"inputs.scan",s.scan,Gm),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${Qe(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${Qe(s.night)}`),s.plan!=null&&typeof s.plan!="string"&&n.push(`inputs.plan should be string, is ${Qe(s.plan)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${Qe(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${Qe(s.selected)}`),n}var Zm=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"];function ma(i){return Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:Zm},i||{})}var Pd=0,Ih=1,Ud=2;var Uo=1,El=2,hr=3,ts=0,He=1,Ie=2,Ni=0,ur=1,ni=2,Ph=3,Uh=4,Nd=5;var vs=100,Fd=101,Dd=102,Ld=103,kd=104,Bd=200,Od=201,Vd=202,zd=203,Nh=204,Fh=205,Gd=206,Hd=207,Wd=208,Zd=209,Yd=210,Xd=211,Jd=212,jd=213,qd=214,Za=0,Ya=1,Xa=2,Qs=3,Ja=4,ja=5,qa=6,Qa=7,No=0,Qd=1,Kd=2,di=0,Fo=1,Do=2,Lo=3,ko=4,bs=5,Bo=6,Oo=7;var Dh=300,Ss=301,dr=302,Tl=303,Al=304,Xi=1e3,ci=1001,Ka=1002,$e=1003,$d=1004;var Vo=1005;var wn=1006,Rl=1007;var Fi=1008;var Rn=1009,Lh=1010,kh=1011,fr=1012,Cl=1013,ii=1014,Hn=1015,en=1016,Il=1017,Pl=1018,ws=1020,Bh=35902,Oh=35899,Vh=1021,zh=1022,si=1023,Ci=1026,Di=1027,Ul=1028,Nl=1029,es=1030,Fl=1031;var Dl=1033,zo=33776,Go=33777,Ho=33778,Wo=33779,Ll=35840,kl=35841,Bl=35842,Ol=35843,Vl=36196,zl=37492,Gl=37496,Hl=37488,Wl=37489,Zo=37490,Zl=37491,Yl=37808,Xl=37809,Jl=37810,jl=37811,ql=37812,Ql=37813,Kl=37814,$l=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Yo=36285,uc=36286;var Qr=2300,$a=2301,Ha=2302,yh=2303,_h=2400,Mh=2401,vh=2402;var tf=3200;var pr=0,ef=1,Li="",on="srgb",Kr="srgb-linear",$r="linear",Ce="srgb";var Wa=7680;var nf=519,sf=512,rf=513,of=514,Gh=515,af=516,lf=517,Hh=518,Wh=519,cf=35044;var Zh="300 es",Vn=2e3,Ks=2001;function Ym(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hf(){let i=to("canvas");return i.style.display="block",i}var Ju={},$s=null;function Yh(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=uf(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=uf(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jr(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,he(...i))}function df(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ff={[Za]:Za,[Xa]:qa,[Ja]:Ja,[Qs]:ja,[Ya]:Ya,[qa]:Xa,[Qa]:Qa,[ja]:Qs},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yc=Math.PI/180,tl=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Jm(i,t){return(i%t+t)%t}function Xc(i,t,e){return(1-e)*i+e*t}function pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jm(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qm(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==p||h!==f){let x=l*u+c*p+h*f+d*_;x<0&&(u=-u,p=-p,f=-f,_=-_,x=-x);let m=1-a;if(x<.9995){let M=Math.acos(x),v=Math.sin(M);m=Math.sin(m*M)/v,a=Math.sin(a*M)/v,l=l*m+u*a,c=c*m+p*a,h=h*m+f*a,d=d*m+_*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+f*a,d=d*m+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-a*p,t[e+2]=c*f+h*p+a*u-l*d,t[e+3]=h*f-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new H,ju=new Ze,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],_=s[0],x=s[3],m=s[6],M=s[1],v=s[4],y=s[7],S=s[2],E=s[5],g=s[8];return r[0]=o*_+a*M+l*S,r[3]=o*x+a*v+l*E,r[6]=o*m+a*y+l*g,r[1]=c*_+h*M+d*S,r[4]=c*x+h*v+d*E,r[7]=c*m+h*y+d*g,r[2]=u*_+p*M+f*S,r[5]=u*x+p*v+f*E,r[8]=u*m+p*y+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,p=c*r-o*l,f=e*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new ge,qu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:qu,fromXYZ:Qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:qu,fromXYZ:Qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ve=Qm();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=to("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Km=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var $m=0,Qc=new H,En=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=wn,o=Fi,a=si,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=mr(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Dh;En.DEFAULT_ANISOTROPY=1;var Oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(f-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(f+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,S=(m+1)/2,E=(h+u)/4,g=(d+_)/4,w=(f+x)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=g/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-f)*(x-f)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(x-f)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,p,f,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,p,f,_,x)}set(t,e,n,s,r,o,a,l,c,h,d,u,p,f,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*d,f=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,_=c*d;e[0]=u+_*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,f=a*h,_=a*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,f=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=f*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,p=o*c,f=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),zi.crossVectors(n,Cn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),zi.crossVectors(n,Cn)),zi.normalize(),ga.crossVectors(Cn,zi),s[0]=zi.x,s[4]=ga.x,s[8]=Cn.x,s[1]=zi.y,s[5]=ga.y,s[9]=Cn.y,s[2]=zi.z,s[6]=ga.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],_=n[6],x=n[10],m=n[14],M=n[3],v=n[7],y=n[11],S=n[15],E=s[0],g=s[4],w=s[8],R=s[12],T=s[1],D=s[5],N=s[9],V=s[13],A=s[2],k=s[6],O=s[10],Z=s[14],z=s[3],Q=s[7],K=s[11],$=s[15];return r[0]=o*E+a*T+l*A+c*z,r[4]=o*g+a*D+l*k+c*Q,r[8]=o*w+a*N+l*O+c*K,r[12]=o*R+a*V+l*Z+c*$,r[1]=h*E+d*T+u*A+p*z,r[5]=h*g+d*D+u*k+p*Q,r[9]=h*w+d*N+u*O+p*K,r[13]=h*R+d*V+u*Z+p*$,r[2]=f*E+_*T+x*A+m*z,r[6]=f*g+_*D+x*k+m*Q,r[10]=f*w+_*N+x*O+m*K,r[14]=f*R+_*V+x*Z+m*$,r[3]=M*E+v*T+y*A+S*z,r[7]=M*g+v*D+y*k+S*Q,r[11]=M*w+v*N+y*O+S*K,r[15]=M*R+v*V+y*Z+S*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],_=t[7],x=t[11],m=t[15],M=l*p-c*u,v=a*p-c*d,y=a*u-l*d,S=o*p-c*h,E=o*u-l*h,g=o*d-a*h;return e*(_*M-x*v+m*y)-n*(f*M-x*S+m*E)+s*(f*v-_*S+m*g)-r*(f*y-_*E+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],_=t[13],x=t[14],m=t[15],M=e*a-n*o,v=e*l-s*o,y=e*c-r*o,S=n*l-s*a,E=n*c-r*a,g=s*c-r*l,w=h*_-d*f,R=h*x-u*f,T=h*m-p*f,D=d*x-u*_,N=d*m-p*_,V=u*m-p*x,A=M*V-v*N+y*D+S*T-E*R+g*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/A;return t[0]=(a*V-l*N+c*D)*k,t[1]=(s*N-n*V-r*D)*k,t[2]=(_*g-x*E+m*S)*k,t[3]=(u*E-d*g-p*S)*k,t[4]=(l*T-o*V-c*R)*k,t[5]=(e*V-s*T+r*R)*k,t[6]=(x*y-f*g-m*v)*k,t[7]=(h*g-u*y+p*v)*k,t[8]=(o*N-a*T+c*w)*k,t[9]=(n*T-e*N-r*w)*k,t[10]=(f*E-_*y+m*M)*k,t[11]=(d*y-h*E-p*M)*k,t[12]=(a*R-o*D-l*w)*k,t[13]=(e*D-n*R+s*w)*k,t[14]=(_*v-f*S-x*M)*k,t[15]=(h*S-d*v+u*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,p=r*h,f=r*d,_=o*h,x=o*d,m=a*d,M=l*c,v=l*h,y=l*d,S=n.x,E=n.y,g=n.z;return s[0]=(1-(_+m))*S,s[1]=(p+y)*S,s[2]=(f-v)*S,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+m))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(f+v)*g,s[9]=(x-M)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,_;if(l)f=r/(o-r),_=o*r/(o-r);else if(a===Vn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ks)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),f,_;if(l)f=1/(o-r),_=o/(o-r);else if(a===Vn)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ks)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new H,jn=new oe,tg=new H(0,0,0),eg=new H(1,1,1),zi=new H,ga=new H,Cn=new H,Ku=new oe,$u=new Ze,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,td=new H,Bs=new Ze,Si=new oe,xa=new H,Vr=new H,ig=new H,sg=new Ze,ed=new H(1,0,0),nd=new H(0,1,0),id=new H(0,0,1),sd={type:"added"},rg={type:"removed"},Os={type:"childadded",child:null},Kc={type:"childremoved",child:null},dn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new un,n=new Ze,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ge}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Vr,xa,this.up):Si.lookAt(xa,Vr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Si),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),Os.child=t,this.dispatchEvent(Os),Os.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),Kc.child=t,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new H(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Jm(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$c(o,r,t+1/3),this.g=$c(o,r,t),this.b=$c(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ve.workingToColorSpace(xn.copy(this),t),Math.round(we(xn.r*255,0,255))*65536+Math.round(we(xn.g*255,0,255))*256+Math.round(we(xn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=on){ve.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(ya);let n=Xc(Gi.h,ya.h,e),s=Xc(Gi.s,ya.s,e),r=Xc(Gi.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Gt;Gt.NAMES=mf;var io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new H,wi=new H,th=new H,Ei=new H,Vs=new H,zs=new H,rd=new H,eh=new H,nh=new H,ih=new H,sh=new Oe,rh=new Oe,oh=new Oe,Yi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),wi.subVectors(n,e),th.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(wi),l=qn.dot(th),c=wi.dot(wi),h=wi.dot(th),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),wi.subVectors(t,e),qn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),zs.subVectors(r,n),eh.subVectors(t,n);let l=Vs.dot(eh),c=zs.dot(eh);if(l<=0&&c<=0)return e.copy(n);nh.subVectors(t,s);let h=Vs.dot(nh),d=zs.dot(nh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Vs,o);ih.subVectors(t,r);let p=Vs.dot(ih),f=zs.dot(ih);if(f>=0&&p<=f)return e.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(zs,a);let x=h*f-p*d;if(x<=0&&d-h>=0&&p-f>=0)return rd.subVectors(r,s),a=(d-h)/(d-h+(p-f)),e.copy(s).addScaledVector(rd,a);let m=1/(x+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(Vs,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Ma.subVectors(this.max,zr),Gs.subVectors(t.a,zr),Hs.subVectors(t.b,zr),Ws.subVectors(t.c,zr),Hi.subVectors(Hs,Gs),Wi.subVectors(Ws,Hs),hs.subVectors(Gs,Ws);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-hs.y,hs.x,0];return!ah(e,Gs,Hs,Ws,Ma)||(e=[1,0,0,0,1,0,0,0,1],!ah(e,Gs,Hs,Ws,Ma))?!1:(va.crossVectors(Hi,Wi),e=[va.x,va.y,va.z],ah(e,Gs,Hs,Ws,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new H,new H,new H,new H,new H,new H,new H,new H],Qn=new H,_a=new zn,Gs=new H,Hs=new H,Ws=new H,Hi=new H,Wi=new H,hs=new H,zr=new H,Ma=new H,va=new H,us=new H;function ah(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new H,ba=new Wt,ag=0,Pn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qm(t,this.array)}};var so=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},lg=new zn,Gr=new H,lh=new H,ui=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(lh)),this.expandByPoint(Gr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cg=0,On=new oe,ch=new dn,Zs=new H,In=new zn,Hr=new zn,rn=new H,ye=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ym(t)?ro:so)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(In.min,Hr.min),In.expandByPoint(rn),rn.addVectors(In.max,Hr.max),In.expandByPoint(rn)):(In.expandByPoint(Hr.min),In.expandByPoint(Hr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),rn.add(Zs)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new H,l[R]=new H;let h=new H,d=new H,u=new H,p=new Wt,f=new Wt,_=new Wt,x=new H,m=new H;function M(R,T,D){c[R]=c[T]=c[D]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),_.fromBufferAttribute(r,D),d.sub(h),u.sub(h),f.sub(p),_.sub(p);let N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(N),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(N),a[R].add(x),a[T].add(x),a[D].add(x),l[R].add(m),l[T].add(m),l[D].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){let D=v[R],N=D.start,V=D.count;for(let A=N,k=N+V;A<k;A+=3)M(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let y=new H,S=new H,E=new H,g=new H;function w(R){E.fromBufferAttribute(s,R),g.copy(E);let T=a[R];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(g,T);let N=S.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,N)}for(let R=0,T=n.count;R<T;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new Pn(u,h,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hh=new H,hg=new H,ug=new ge,Kn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hh.subVectors(n,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ug.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dg=0,Gn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=ur,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ai=new H,uh=new H,Sa=new H,wa=new H,nr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),h=Math.abs(1-o*o),d,u,p,f;if(h>0)if(d=o*l-a,u=o*a-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let _=1/h;d*=_,u*=_,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uh).addScaledVector(Sa,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,p=t.z-o.z,f=e.x-o.x,_=e.y-o.y,x=e.z-o.z,m=n.x-o.x,M=n.y-o.y,v=n.z-o.z,y=Math.abs(l),S=Math.abs(c),E=Math.abs(h),g,w,R,T,D,N,V,A,k,O,Z,z;if(y>=S&&y>=E?(R=l,N=d,k=f,z=m,l>=0?(g=c,w=h,T=u,D=p,V=_,A=x,O=M,Z=v):(g=h,w=c,T=p,D=u,V=x,A=_,O=v,Z=M)):S>=E?(R=c,N=u,k=_,z=M,c>=0?(g=h,w=l,T=p,D=d,V=x,A=f,O=v,Z=m):(g=l,w=h,T=d,D=p,V=f,A=x,O=m,Z=v)):(R=h,N=p,k=x,z=v,h>=0?(g=l,w=c,T=d,D=u,V=f,A=_,O=m,Z=M):(g=c,w=l,T=u,D=d,V=_,A=f,O=M,Z=m)),R===0)return null;let Q=g/R,K=w/R,$=1/R,q=T-Q*N,Y=D-K*N,j=V-Q*k,U=A-K*k,G=O-Q*z,dt=Z-K*z,pt=G*U-dt*j,Mt=q*dt-Y*G,At=j*Y-U*q;if(s){if(pt<0||Mt<0||At<0)return null}else if((pt<0||Mt<0||At<0)&&(pt>0||Mt>0||At>0))return null;let Ft=pt+Mt+At;if(Ft===0)return null;let Ot=$*(pt*N+Mt*k+At*z);return(Ft>0?Ot<0:Ot>0)?null:this.at(Ot/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},od=new oe,ds=new nr,Ea=new ui,ad=new H,Ta=new H,Aa=new H,Ra=new H,dh=new H,Ca=new H,ld=new H,Ia=new H,le=class extends dn{constructor(t=new ye,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(dh.fromBufferAttribute(d,t),o?Ca.addScaledVector(dh,h):Ca.addScaledVector(dh.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ea.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ea,ad)===null||ds.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),ds.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=u.length;f<_;f++){let x=u[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,S=v;y<S;y+=3){let E=a.getX(y),g=a.getX(y+1),w=a.getX(y+2);s=Pa(this,m,t,n,c,h,d,E,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let M=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);s=Pa(this,o,t,n,c,h,d,M,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,_=u.length;f<_;f++){let x=u[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,S=v;y<S;y+=3){let E=y,g=y+1,w=y+2;s=Pa(this,m,t,n,c,h,d,E,g,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=f,m=_;x<m;x+=3){let M=x,v=x+1,y=x+2;s=Pa(this,o,t,n,c,h,d,M,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function fg(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ts,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ta),i.getVertexPosition(l,Aa),i.getVertexPosition(c,Ra);let h=fg(i,t,e,n,Ta,Aa,Ra,ld);if(h){let d=new H;Yi.getBarycoord(ld,Ta,Aa,Ra,d),s&&(h.uv=Yi.getInterpolatedAttribute(s,a,l,c,d,new Wt)),r&&(h.uv1=Yi.getInterpolatedAttribute(r,a,l,c,d,new Wt)),o&&(h.normal=Yi.getInterpolatedAttribute(o,a,l,c,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Yi.getNormal(Ta,Aa,Ra,u.normal),h.face=u,h.barycoord=d}return h}var oo=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=$e,h=$e,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new oe,cd=new oe,Ua=[],hd=new zn,pg=new oe,Wr=new le,Zr=new ui,de=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),hd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Zr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),cd.multiplyMatrices(n,Ys),Wr.matrixWorld=cd,Wr.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=r,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Ul,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fs=new ui,mg=new Wt(.5,.5),Na=new H,Ji=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],_=r[9],x=r[10],m=r[11],M=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,m-f,S-M).normalize(),s[1].setComponents(c+o,p+h,m+f,S+M).normalize(),s[2].setComponents(c+a,p+d,m+_,S+v).normalize(),s[3].setComponents(c-a,p-d,m-_,S-v).normalize(),n)s[4].setComponents(l,u,x,y).normalize(),s[5].setComponents(c-l,p-u,m-x,S-y).normalize();else if(s[4].setComponents(c-l,p-u,m-x,S-y).normalize(),e===Vn)s[5].setComponents(c+l,p+u,m+x,S+y).normalize();else if(e===Ks)s[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=mg.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new oe,sl=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var tn=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rl=new H,ol=new H,dd=new oe,Yr=new nr,Fa=new ui,fh=new H,fd=new H,lo=class extends dn{constructor(t=new ye,e=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rl.fromBufferAttribute(e,s-1),ol.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rl.distanceTo(ol);t.setAttribute("lineDistance",new te(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;dd.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=p,x=f-1;_<x;_+=c){let m=h.getX(_),M=h.getX(_+1),v=Da(this,t,Yr,l,m,M,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(f-1),x=h.getX(p),m=Da(this,t,Yr,l,_,x,f-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=p,x=f-1;_<x;_+=c){let m=Da(this,t,Yr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Da(this,t,Yr,l,f-1,p,f-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Da(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),e.distanceSqToSegment(rl,ol,fh,fd)>n)return;fh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pd=new H,md=new H,fn=class extends lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pd.fromBufferAttribute(e,s),md.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pd.distanceTo(md);t.setAttribute("lineDistance",new te(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends lo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new oe,bh=new nr,La=new ui,ka=new H,gs=class extends dn{constructor(t=new ye,e=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;gd.copy(s).invert(),bh.copy(t.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=u,_=p;f<_;f++){let x=c.getX(f);ka.fromBufferAttribute(d,x),xd(ka,x,l,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let f=u,_=p;f<_;f++)ka.fromBufferAttribute(d,f),xd(ka,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(i,t,e,n,s,r,o){let a=bh.distanceSqToPoint(i);if(a<e){let l=new H;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends En{constructor(t=[],e=Ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends En{constructor(t,e,n=ii,s,r,o,a=$e,l=$e,c,h=Ci,d=1){if(h!==Ci&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends Ii{constructor(t,e=ii,n=Ss,s,r,o=$e,a=$e,l,c=Ci){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function f(_,x,m,M,v,y,S,E,g,w,R){let T=y/g,D=S/w,N=y/2,V=S/2,A=E/2,k=g+1,O=w+1,Z=0,z=0,Q=new H;for(let K=0;K<O;K++){let $=K*D-V;for(let q=0;q<k;q++){let Y=q*T-N;Q[_]=Y*M,Q[x]=$*v,Q[m]=A,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[x]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(q/g),d.push(1-K/w),Z+=1}}for(let K=0;K<w;K++)for(let $=0;$<g;$++){let q=u+$+k*K,Y=u+$+k*(K+1),j=u+($+1)+k*(K+1),U=u+($+1)+k*K;l.push(q,Y,U),l.push(Y,j,U),z+=6}a.addGroup(p,z,R),p+=z,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pi=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],f=0,_=[],x=n/2,m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function M(){let y=new H,S=new H,E=0,g=(e-t)/n;for(let w=0;w<=r;w++){let R=[],T=w/r,D=T*(e-t)+t;for(let N=0;N<=s;N++){let V=N/s,A=V*l+a,k=Math.sin(A),O=Math.cos(A);S.x=D*k,S.y=-T*n+x,S.z=D*O,d.push(S.x,S.y,S.z),y.set(k,g,O).normalize(),u.push(y.x,y.y,y.z),p.push(V,1-T),R.push(f++)}_.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=_[R][w],D=_[R+1][w],N=_[R+1][w+1],V=_[R][w+1];(t>0||R!==0)&&(h.push(T,D,V),E+=3),(e>0||R!==r-1)&&(h.push(D,N,V),E+=3)}c.addGroup(m,E,0),m+=E}function v(y){let S=f,E=new Wt,g=new H,w=0,R=y===!0?t:e,T=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,x*T,0),u.push(0,T,0),p.push(.5,.5),f++;let D=f;for(let N=0;N<=s;N++){let A=N/s*l+a,k=Math.cos(A),O=Math.sin(A);g.x=R*O,g.y=x*T,g.z=R*k,d.push(g.x,g.y,g.z),u.push(0,T,0),E.x=k*.5+.5,E.y=O*.5*T+.5,p.push(E.x,E.y),f++}for(let N=0;N<s;N++){let V=S+N,A=D+N;y===!0?h.push(A,A+1,V):h.push(A+1,A,V),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ti=class i extends be{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new H,y=new H,S=new H;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],y),p(e[E+2],S),l(v,y,S,M)}function l(M,v,y,S){let E=S+1,g=[];for(let w=0;w<=E;w++){g[w]=[];let R=M.clone().lerp(y,w/E),T=v.clone().lerp(y,w/E),D=E-w;for(let N=0;N<=D;N++)N===0&&w===E?g[w][N]=R:g[w][N]=R.clone().lerp(T,N/D)}for(let w=0;w<E;w++)for(let R=0;R<2*(E-w)-1;R++){let T=Math.floor(R/2);R%2===0?(u(g[w][T+1]),u(g[w+1][T]),u(g[w][T])):(u(g[w][T+1]),u(g[w+1][T+1]),u(g[w+1][T]))}}function c(M){let v=new H;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new H;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=x(M)/2/Math.PI+.5,S=m(M)/Math.PI+.5;o.push(y,1-S)}f(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],S=o[M+4],E=Math.max(v,y,S),g=Math.min(v,y,S);E>.9&&g<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function f(){let M=new H,v=new H,y=new H,S=new H,E=new Wt,g=new Wt,w=new Wt;for(let R=0,T=0;R<r.length;R+=9,T+=6){M.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),E.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),S.copy(M).add(v).add(y).divideScalar(3);let D=x(S);_(E,T+0,M,D),_(g,T+2,v,D),_(w,T+4,y,D)}}function _(M,v,y,S){S<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},mo=class i extends po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Wt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new oe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(we(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var yd=new H,_d=new H,ph=new Jh,mh=new Jh,gh=new Jh,sr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_d.subVectors(s[0],s[1]).add(s[0]),c=_d);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),x<1e-4&&(x=_),ph.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,f,_,x),mh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,f,_,x),gh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,f,_,x)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),mh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function gg(i,t){let e=1-i;return e*e*t}function xg(i,t){return 2*(1-i)*i*t}function yg(i,t){return i*i*t}function jr(i,t,e,n){return gg(i,t)+xg(i,e)+yg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function Mg(i,t){let e=1-i;return 3*e*e*i*t}function vg(i,t){return 3*(1-i)*i*i*t}function bg(i,t){return i*i*i*t}function qr(i,t,e,n,s){return _g(i,t)+Mg(i,e)+vg(i,n)+bg(i,s)}var go=class extends Un{constructor(t=new Wt,e=new Wt,n=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Un{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Un{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Un{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Un{constructor(t=new Wt,e=new Wt,n=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ui=class extends Un{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,l.x,c.x,h.x,d.x),Md(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:sr,CubicBezierCurve:go,CubicBezierCurve3:ll,EllipseCurve:ir,LineCurve:xo,LineCurve3:cl,QuadraticBezierCurve:yo,QuadraticBezierCurve3:Ui,SplineCurve:_o}),ul=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new Wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new Wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yo(this.currentPoint.clone(),new Wt(t,e),new Wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new go(this.currentPoint.clone(),new Wt(t,e),new Wt(n,s),new Wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class extends Mo{constructor(t){super(t),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}};function Sg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let p=i[u],f=i[u+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return vo(r,o,e,a,l,c,0),o}function gf(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=vd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=vd(o/n|0,i[o],i[o+1],r);return r&&or(r,r.next)&&(So(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(or(e,e.next)||Ge(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Eg(i,n,s,r):wg(i)){t.push(l.i,i.i,c.i),So(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Tg(xs(i),t),vo(i,t,e,n,s,r,2)):o===2&&Ag(i,t,e,n,s,r):vo(xs(i),t,e,n,s,r,1);break}}}function wg(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Xr(s,a,r,l,o,c,f.x,f.y)&&Ge(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Eg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,p=Math.min(a,l,c),f=Math.min(h,d,u),_=Math.max(a,l,c),x=Math.max(h,d,u),m=Sh(p,f,t,e,n),M=Sh(_,x,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&Xr(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Xr(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&Xr(a,h,l,d,c,u,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=x&&y!==s&&y!==o&&Xr(a,h,l,d,c,u,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!or(n,s)&&yf(n,e,e.next,s)&&bo(n,s)&&bo(s,n)&&(t.push(n.i,e.i,s.i),So(e),So(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function Ag(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let l=_f(o,a);o=xs(o,o.next),l=xs(l,l.next),vo(o,t,e,n,s,r,0),vo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=gf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dg(c))}s.sort(Cg);for(let r=0;r<s.length;r++)e=Ig(s[r],e);return e}function Cg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ig(i,t){let e=Pg(i,t);if(!e)return t;let n=_f(e,i);return xs(n,n.next),xs(e,e.next)}function Pg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(or(i,e))return e;do{if(or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);bo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Ug(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Ug(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Ng(i,t,e,n){let s=i;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&xf(i,t,e,n,s,r,o,a)}function Lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kg(i,t)&&(bo(i,t)&&bo(t,i)&&Bg(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||or(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function or(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=Oa(Ge(i,t,e)),r=Oa(Ge(i,t,n)),o=Oa(Ge(e,n,i)),a=Oa(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Ba(i,e,t)||r===0&&Ba(i,n,t)||o===0&&Ba(e,i,n)||a===0&&Ba(e,t,n))}function Ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function bo(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Bg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _f(i,t){let e=wh(i.i,i.x,i.y),n=wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vd(i,t,e,n){let s=wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function So(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Eh=class{static triangulate(t,e,n=2){return Sg(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bd(t),Sd(n,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Sd(n,e[l]);let a=Eh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Sd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wo=class i extends ye{constructor(t=new rr([new Wt(.5,.5),new Wt(-.5,.5),new Wt(-.5,-.5),new Wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Vg,v,y=!1,S,E,g,w;if(m){v=m.getSpacedPoints(h),y=!0,u=!1;let at=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,at),E=new H,g=new H,w=new H}u||(x=0,p=0,f=0,_=0);let R=a.extractPoints(c),T=R.shape,D=R.holes;if(!ps.isClockWise(T)){T=T.reverse();for(let at=0,Et=D.length;at<Et;at++){let Rt=D[at];ps.isClockWise(Rt)&&(D[at]=Rt.reverse())}}function V(at){let Rt=10000000000000001e-36,Tt=at[0];for(let Lt=1;Lt<=at.length;Lt++){let J=Lt%at.length,St=at[J],Nt=St.x-Tt.x,Jt=St.y-Tt.y,jt=Nt*Nt+Jt*Jt,tt=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(Tt.x),Math.abs(Tt.y)),ue=Rt*tt*tt;if(jt<=ue){at.splice(J,1),Lt--;continue}Tt=St}}V(T),D.forEach(V);let A=D.length,k=T;for(let at=0;at<A;at++){let Et=D[at];T=T.concat(Et)}function O(at,Et,Rt){return Et||fe("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(Et,Rt)}let Z=T.length;function z(at,Et,Rt){let Tt,Lt,J,St=at.x-Et.x,Nt=at.y-Et.y,Jt=Rt.x-at.x,jt=Rt.y-at.y,tt=St*St+Nt*Nt,ue=St*jt-Nt*Jt;if(Math.abs(ue)>Number.EPSILON){let $t=Math.sqrt(tt),ce=Math.sqrt(Jt*Jt+jt*jt),L=Et.x-Nt/$t,wt=Et.y+St/$t,mt=Rt.x-jt/ce,it=Rt.y+Jt/ce,P=((mt-L)*jt-(it-wt)*Jt)/(St*jt-Nt*Jt);Tt=L+St*P-at.x,Lt=wt+Nt*P-at.y;let b=Tt*Tt+Lt*Lt;if(b<=2)return new Wt(Tt,Lt);J=Math.sqrt(b/2)}else{let $t=!1;St>Number.EPSILON?Jt>Number.EPSILON&&($t=!0):St<-Number.EPSILON?Jt<-Number.EPSILON&&($t=!0):Math.sign(Nt)===Math.sign(jt)&&($t=!0),$t?(Tt=-Nt,Lt=St,J=Math.sqrt(tt)):(Tt=St,Lt=Nt,J=Math.sqrt(tt/2))}return new Wt(Tt/J,Lt/J)}let Q=[];for(let at=0,Et=k.length,Rt=Et-1,Tt=at+1;at<Et;at++,Rt++,Tt++)Rt===Et&&(Rt=0),Tt===Et&&(Tt=0),Q[at]=z(k[at],k[Rt],k[Tt]);let K=[],$,q=Q.concat();for(let at=0,Et=A;at<Et;at++){let Rt=D[at];$=[];for(let Tt=0,Lt=Rt.length,J=Lt-1,St=Tt+1;Tt<Lt;Tt++,J++,St++)J===Lt&&(J=0),St===Lt&&(St=0),$[Tt]=z(Rt[Tt],Rt[J],Rt[St]);K.push($),q=q.concat($)}let Y;if(x===0)Y=ps.triangulateShape(k,D);else{let at=[],Et=[];for(let Rt=0;Rt<x;Rt++){let Tt=Rt/x,Lt=p*Math.cos(Tt*Math.PI/2),J=f*Math.sin(Tt*Math.PI/2)+_;for(let St=0,Nt=k.length;St<Nt;St++){let Jt=O(k[St],Q[St],J);Mt(Jt.x,Jt.y,-Lt),Tt===0&&at.push(Jt)}for(let St=0,Nt=A;St<Nt;St++){let Jt=D[St];$=K[St];let jt=[];for(let tt=0,ue=Jt.length;tt<ue;tt++){let $t=O(Jt[tt],$[tt],J);Mt($t.x,$t.y,-Lt),Tt===0&&jt.push($t)}Tt===0&&Et.push(jt)}}Y=ps.triangulateShape(at,Et)}let j=Y.length,U=f+_;for(let at=0;at<Z;at++){let Et=u?O(T[at],q[at],U):T[at];y?(g.copy(S.normals[0]).multiplyScalar(Et.x),E.copy(S.binormals[0]).multiplyScalar(Et.y),w.copy(v[0]).add(g).add(E),Mt(w.x,w.y,w.z)):Mt(Et.x,Et.y,0)}for(let at=1;at<=h;at++)for(let Et=0;Et<Z;Et++){let Rt=u?O(T[Et],q[Et],U):T[Et];y?(g.copy(S.normals[at]).multiplyScalar(Rt.x),E.copy(S.binormals[at]).multiplyScalar(Rt.y),w.copy(v[at]).add(g).add(E),Mt(w.x,w.y,w.z)):Mt(Rt.x,Rt.y,d/h*at)}for(let at=x-1;at>=0;at--){let Et=at/x,Rt=p*Math.cos(Et*Math.PI/2),Tt=f*Math.sin(Et*Math.PI/2)+_;for(let Lt=0,J=k.length;Lt<J;Lt++){let St=O(k[Lt],Q[Lt],Tt);Mt(St.x,St.y,d+Rt)}for(let Lt=0,J=D.length;Lt<J;Lt++){let St=D[Lt];$=K[Lt];for(let Nt=0,Jt=St.length;Nt<Jt;Nt++){let jt=O(St[Nt],$[Nt],Tt);y?Mt(jt.x,jt.y+v[h-1].y,v[h-1].x+Rt):Mt(jt.x,jt.y,d+Rt)}}}G(),dt();function G(){let at=s.length/3;if(u){let Et=0,Rt=Z*Et;for(let Tt=0;Tt<j;Tt++){let Lt=Y[Tt];At(Lt[2]+Rt,Lt[1]+Rt,Lt[0]+Rt)}Et=h+x*2,Rt=Z*Et;for(let Tt=0;Tt<j;Tt++){let Lt=Y[Tt];At(Lt[0]+Rt,Lt[1]+Rt,Lt[2]+Rt)}}else{for(let Et=0;Et<j;Et++){let Rt=Y[Et];At(Rt[2],Rt[1],Rt[0])}for(let Et=0;Et<j;Et++){let Rt=Y[Et];At(Rt[0]+Z*h,Rt[1]+Z*h,Rt[2]+Z*h)}}n.addGroup(at,s.length/3-at,0)}function dt(){let at=s.length/3,Et=0;pt(k,Et),Et+=k.length;for(let Rt=0,Tt=D.length;Rt<Tt;Rt++){let Lt=D[Rt];pt(Lt,Et),Et+=Lt.length}n.addGroup(at,s.length/3-at,1)}function pt(at,Et){let Rt=at.length;for(;--Rt>=0;){let Tt=Rt,Lt=Rt-1;Lt<0&&(Lt=at.length-1);for(let J=0,St=h+x*2;J<St;J++){let Nt=Z*J,Jt=Z*(J+1),jt=Et+Tt+Nt,tt=Et+Lt+Nt,ue=Et+Lt+Jt,$t=Et+Tt+Jt;Ft(jt,tt,ue,$t)}}}function Mt(at,Et,Rt){l.push(at),l.push(Et),l.push(Rt)}function At(at,Et,Rt){Ot(at),Ot(Et),Ot(Rt);let Tt=s.length/3,Lt=M.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);bt(Lt[0]),bt(Lt[1]),bt(Lt[2])}function Ft(at,Et,Rt,Tt){Ot(at),Ot(Et),Ot(Tt),Ot(Et),Ot(Rt),Ot(Tt);let Lt=s.length/3,J=M.generateSideWallUV(n,s,Lt-6,Lt-3,Lt-2,Lt-1);bt(J[0]),bt(J[1]),bt(J[3]),bt(J[1]),bt(J[2]),bt(J[3])}function Ot(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function bt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,t.options)}},Vg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Wt(r,o),new Wt(a,l),new Wt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],p=t[s*3+1],f=t[s*3+2],_=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Wt(o,1-l),new Wt(c,1-d),new Wt(u,1-f),new Wt(_,1-m)]:[new Wt(a,1-l),new Wt(h,1-d),new Wt(p,1-f),new Wt(x,1-m)]}};function zg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var An=class i extends po{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ei=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],f=[],_=[],x=[];for(let m=0;m<h;m++){let M=m*u-o;for(let v=0;v<c;v++){let y=v*d-r;f.push(y,-M,0),_.push(0,0,1),x.push(v/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+c*m,y=M+c*(m+1),S=M+1+c*(m+1),E=M+1+c*m;p.push(v,y,E),p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ys=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,p=new H,f=new Wt;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}d+=u}for(let _=0;_<s;_++){let x=_*(n+1);for(let m=0;m<n;m++){let M=m+x,v=M,y=M+n+1,S=M+n+2,E=M+1;a.push(v,y,E),a.push(y,S,E)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Se=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new H,u=new H,p=[],f=[],_=[],x=[];for(let m=0;m<=n;m++){let M=[],v=m/n,y=o+v*a,S=t*Math.cos(y),E=Math.sqrt(t*t-S*S),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let R=w/e,T=s+R*r;d.x=-E*Math.cos(T),d.y=S,d.z=E*Math.sin(T),f.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),x.push(R+g,1-v),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let v=h[m][M+1],y=h[m][M],S=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&p.push(v,y,E),(m!==n-1||l<Math.PI)&&p.push(y,S,E)}this.setIndex(p),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new H,p=new H,f=new H;for(let _=0;_<=n;_++){let x=o+_/n*a;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(x))*Math.cos(M),p.y=(t+e*Math.cos(x))*Math.sin(M),p.z=e*Math.sin(x),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,M=(s+1)*(_-1)+x-1,v=(s+1)*(_-1)+x,y=(s+1)*_+x;l.push(m,M,y),l.push(M,v,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qi=class i extends ye{constructor(t=new Ui(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Wt,h=new H,d=[],u=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function _(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),M(),m()}function x(v){h=t.getPointAt(v/e,h);let y=o.normals[v],S=o.binormals[v];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,w=Math.sin(g),R=-Math.cos(g);l.x=R*y.x+w*S.x,l.y=R*y.y+w*S.y,l.z=R*y.z+w*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),E=(s+1)*v+(y-1),g=(s+1)*v+y,w=(s+1)*(v-1)+y;f.push(S,E,w),f.push(E,g,w)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wd(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var ki={clone:Es,merge:_n},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Gg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pn=class extends Gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _s=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=No,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dl=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:r=t,a=2*e-n;break;case vh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:o=t,l=2*n-e;break;case vh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),_=f*f,x=_*f,m=-u*x+2*u*_-u*f,M=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*f+1,v=(-1-p)*x+(1.5+p)*_+.5*f,y=p*x-p*_;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+M*o[c+S]+v*o[l+S]+y*o[d+S];return r}},ml=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},gl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(n-e)/(s-e),_=1-f;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*f;return r}let u=a*2,p=t-1;for(let f=0;f!==a;++f){let _=o[c+f],x=o[l+f],m=p*u+f*2,M=d[m],v=d[m+1],y=t*u+f*2,S=h[y],E=h[y+1],g=Yg(n,e,M,S,s);r[f]=Mf(g,_,v,E,x)}return r}};function Mf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Mf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Zg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Va(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Va(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Va(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let f=0;f!==n;++f){let _=e[d+f];if(_!==e[u+f]||_!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=$a;var Ki=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Qr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var _l=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var Ml=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},Eo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Fn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Qr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new bl,Sl=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var xh=new oe,Ad=new H,Rd=new H,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new H,Ga=new Ze,li=new H,Ao=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ga,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Ga,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new H,Cd=new Wt,Id=new Wt,yn=class extends Ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Id),e.subVectors(Id,Cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Th=class extends To{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ms=class extends Ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ah=class extends To{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Io=class extends lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Js=-90,js=1,cr=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new yn(Js,js,t,e);r.layers=this.layers,this.add(r);let o=new yn(Js,js,t,e);o.layers=this.layers,this.add(o);let a=new yn(Js,js,t,e);a.layers=this.layers,this.add(a);let l=new yn(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new yn(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},wl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Po=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Xg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xg(){this._document.hidden===!1&&this.reset()}var qh="\\[\\]\\.:\\/",Jg=new RegExp("["+qh+"]","g"),Qh="[^"+qh+"]",jg="[^"+qh.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Qh),Qg=/(WCOD+)?/.source.replace("WCOD",jg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),t0=new RegExp("^"+qg+Qg+Kg+$g+"$"),e0=["material","materials","bones","map"],Rh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=t0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Rh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Ch=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Kh(i,t,e,n){let s=n0(n);switch(e){case Vh:return i*t;case Ul:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case zo:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case zl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Zo:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yo:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(i){switch(i){case Rn:case Lh:return{byteLength:1,components:1};case fr:case kh:case en:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case ii:case Cl:case Hn:return{byteLength:4,components:1};case Bh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function s0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],_=d[p];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,nx=`uniform sampler2D dfgLUT;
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,ay=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,by=`#define MATCAP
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
}`,Sy=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Py=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Dy=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,ky=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:x0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:A0,common:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:U0,emissivemap_pars_fragment:N0,colorspace_fragment:F0,colorspace_pars_fragment:D0,envmap_fragment:L0,envmap_common_pars_fragment:k0,envmap_pars_fragment:B0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:q0,envmap_vertex:V0,fog_vertex:z0,fog_pars_vertex:G0,fog_fragment:H0,fog_pars_fragment:W0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:Y0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:J0,lights_pars_begin:j0,lights_toon_fragment:Q0,lights_toon_pars_fragment:K0,lights_phong_fragment:$0,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,lightprobes_pars_fragment:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:xx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:Mx,morphtarget_vertex:vx,normal_fragment_begin:bx,normal_fragment_maps:Sx,normal_pars_fragment:wx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Px,opaque_fragment:Ux,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:Dx,dithering_fragment:Lx,dithering_pars_fragment:kx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:zx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Hx,skinbase_vertex:Wx,skinning_pars_vertex:Zx,skinning_vertex:Yx,skinnormal_vertex:Xx,specularmap_fragment:Jx,specularmap_pars_fragment:jx,tonemapping_fragment:qx,tonemapping_pars_fragment:Qx,transmission_fragment:Kx,transmission_pars_fragment:$x,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:xy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:My,meshlambert_frag:vy,meshmatcap_vert:by,meshmatcap_frag:Sy,meshnormal_vert:wy,meshnormal_frag:Ey,meshphong_vert:Ty,meshphong_frag:Ay,meshphysical_vert:Ry,meshphysical_frag:Cy,meshtoon_vert:Iy,meshtoon_frag:Py,points_vert:Uy,points_frag:Ny,shadow_vert:Fy,shadow_frag:Dy,sprite_vert:Ly,sprite_frag:ky},Kt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},pi={basic:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:_n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:_n([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:_n([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:_n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:_n([Kt.points,Kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:_n([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:_n([Kt.common,Kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:_n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:_n([Kt.sprite,Kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:_n([Kt.common,Kt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:_n([Kt.lights,Kt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};pi.physical={uniforms:_n([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var dc={r:0,b:0,g:0},By=new oe,Wf=new ge;Wf.set(-1,0,0,0,1,0,0,0,1);function Oy(i,t,e,n,s,r){let o=new Gt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let y=M.backgroundBlurriness>0;v=t.get(v,y)}return v}function f(M){let v=!1,y=p(M);y===null?x(o,a):y&&y.isColor&&(x(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,v){let y=p(v);y&&y.isCubeTexture?(c===void 0&&(c=new le(new Pe(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Es(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(By.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ce,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new le(new ei(2,2),new an({name:"BackgroundMaterial",uniforms:Es(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ve.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,v){M.getRGB(dc,jh(i)),e.buffers.color.setClear(dc.r,dc.g,dc.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:f,addToRenderList:_,dispose:m}}function Vy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,N,V,A,k){let O=!1,Z=d(D,A,V,N);r!==Z&&(r=Z,c(r.object)),O=p(D,A,V,k),O&&f(D,A,V,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(D,N,V,A),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,N,V,A){let k=A.wireframe===!0,O=n[N.id];O===void 0&&(O={},n[N.id]=O);let Z=D.isInstancedMesh===!0?D.id:0,z=O[Z];z===void 0&&(z={},O[Z]=z);let Q=z[V.id];Q===void 0&&(Q={},z[V.id]=Q);let K=Q[k];return K===void 0&&(K=u(l()),Q[k]=K),K}function u(D){let N=[],V=[],A=[];for(let k=0;k<e;k++)N[k]=0,V[k]=0,A[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:A,object:D,attributes:{},index:null}}function p(D,N,V,A){let k=r.attributes,O=N.attributes,Z=0,z=V.getAttributes();for(let Q in z)if(z[Q].location>=0){let $=k[Q],q=O[Q];if(q===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),$===void 0||$.attribute!==q||q&&$.data!==q.data)return!0;Z++}return r.attributesNum!==Z||r.index!==A}function f(D,N,V,A){let k={},O=N.attributes,Z=0,z=V.getAttributes();for(let Q in z)if(z[Q].location>=0){let $=O[Q];$===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let q={};q.attribute=$,$&&$.data&&(q.data=$.data),k[Q]=q,Z++}r.attributes=k,r.attributesNum=Z,r.index=A}function _(){let D=r.newAttributes;for(let N=0,V=D.length;N<V;N++)D[N]=0}function x(D){m(D,0)}function m(D,N){let V=r.newAttributes,A=r.enabledAttributes,k=r.attributeDivisors;V[D]=1,A[D]===0&&(i.enableVertexAttribArray(D),A[D]=1),k[D]!==N&&(i.vertexAttribDivisor(D,N),k[D]=N)}function M(){let D=r.newAttributes,N=r.enabledAttributes;for(let V=0,A=N.length;V<A;V++)N[V]!==D[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function v(D,N,V,A,k,O,Z){Z===!0?i.vertexAttribIPointer(D,N,V,k,O):i.vertexAttribPointer(D,N,V,A,k,O)}function y(D,N,V,A){_();let k=A.attributes,O=V.getAttributes(),Z=N.defaultAttributeValues;for(let z in O){let Q=O[z];if(Q.location>=0){let K=k[z];if(K===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let $=K.normalized,q=K.itemSize,Y=t.get(K);if(Y===void 0)continue;let j=Y.buffer,U=Y.type,G=Y.bytesPerElement,dt=U===i.INT||U===i.UNSIGNED_INT||K.gpuType===Cl;if(K.isInterleavedBufferAttribute){let pt=K.data,Mt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,At=K.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ft=0;Ft<Q.locationSize;Ft++)m(Q.location+Ft,pt.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ft=0;Ft<Q.locationSize;Ft++)x(Q.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ft=0;Ft<Q.locationSize;Ft++)v(Q.location+Ft,q/Q.locationSize,U,$,Mt*G,(At+q/Q.locationSize*Ft)*G,dt)}else{if(K.isInstancedBufferAttribute){for(let pt=0;pt<Q.locationSize;pt++)m(Q.location+pt,K.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pt=0;pt<Q.locationSize;pt++)x(Q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let pt=0;pt<Q.locationSize;pt++)v(Q.location+pt,q/Q.locationSize,U,$,q*G,q/Q.locationSize*pt*G,dt)}}else if(Z!==void 0){let $=Z[z];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(Q.location,$);break;case 3:i.vertexAttrib3fv(Q.location,$);break;case 4:i.vertexAttrib4fv(Q.location,$);break;default:i.vertexAttrib1fv(Q.location,$)}}}}M()}function S(){R();for(let D in n){let N=n[D];for(let V in N){let A=N[V];for(let k in A){let O=A[k];for(let Z in O)h(O[Z].object),delete O[Z];delete A[k]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let V in N){let A=N[V];for(let k in A){let O=A[k];for(let Z in O)h(O[Z].object),delete O[Z];delete A[k]}}delete n[D.id]}function g(D){for(let N in n){let V=n[N];for(let A in V){let k=V[A];if(k[D.id]===void 0)continue;let O=k[D.id];for(let Z in O)h(O[Z].object),delete O[Z];delete k[D.id]}}}function w(D){for(let N in n){let V=n[N],A=D.isInstancedMesh===!0?D.id:0,k=V[A];if(k!==void 0){for(let O in k){let Z=k[O];for(let z in Z)h(Z[z].object),delete Z[z];delete k[O]}delete V[A],Object.keys(V).length===0&&delete n[N]}}}function R(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function zy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==si&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===en&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==Hn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:E}}function Hy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,_=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||f===null||f.length===0||r&&!x)r?h(null):c();else{let M=r?0:n,v=M*4,y=m.clippingState||null;l.value=y,y=h(f,u,v,p);for(let S=0;S!==v;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){let _=d!==null?d.length:0,x=null;if(_!==0){if(x=l.value,f!==!0||x===null){let m=p+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,y=p;v!==_;++v,y+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var jo=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Ni});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=wn),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bf=256,Wy=3,Zy=20,Zf=256,Yf=16,Yy=3,Xy=new H,Jy=new Gt,xr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new le(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Jy));let x=new cr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,pf(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===dr?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sf(t,!1,!1),n=Math.log2(t)-Wy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=qy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Sf(i,t,e){return new jo(i,{minFilter:Fi,generateMipmaps:t,type:en,colorSpace:Kr,depthBuffer:e})}function qo(i,t,e){return new an({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:He,blending:Ni,depthTest:!1,depthWrite:!1})}function jy(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function qy(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function Qy(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zy}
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
	`)}function wf(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ky(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Tl||p===Al)if(t.has(u)){let f=t.get(u).texture;return a(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let _=new jo(f.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===Tl||p===Al,_=p===Ss||p===dr;if(f||_){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new xr(i)),x=f?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return f&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new xr(i)),x=f?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,p){return p===Tl?u.mapping=Ss:p===Al&&(u.mapping=dr),u}function l(u){let p=0,f=6;for(let _=0;_<f;_++)u[_]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jr("WebGLRenderer: "+n+" extension not supported."),s}}}function t_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(t.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(f){let _=f.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function d(f){let _=f.index,x=f.attributes.position,m=0;if(x===void 0)return;let M=_!==null?_.array.length:x.array.length/3-1,v=x.count>=65535?ro:so,y=new v(Math.ceil(M/3)*6,1),S=y.array;if(_!==null){let g=_.array;m=_.version;for(let w=0,R=0;w<M;w+=3){let T=g[w+0],D=g[w+1],N=g[w+2];S[R++]=T,S[R++]=D,S[R++]=D,S[R++]=N,S[R++]=N,S[R++]=T}}else{m=x.version;for(let g=0,w=0;g<M;g+=3){let R=g+0,T=g+1,D=g+2;S[w++]=R,S[w++]=T,S[w++]=T,S[w++]=D,S[w++]=D,S[w++]=R}}y.version=m;let E=r.get(f);E&&t.remove(E),r.set(f,y)}function u(f){let _=r.get(f);if(_){let x=f.index;x!==null&&_.version<x.version&&d(f)}else d(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function e_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*d),g=new eo(E,y,S,d);g.type=Hn,g.needsUpdate=!0;let w=v*4;for(let T=0;T<d;T++){let D=x[T],N=m[T],V=M[T],A=y*S*4*T;for(let k=0;k<D.count;k++){let O=k*w;p===!0&&(s.fromBufferAttribute(D,k),E[A+O+0]=s.x,E[A+O+1]=s.y,E[A+O+2]=s.z,E[A+O+3]=0),f===!0&&(s.fromBufferAttribute(N,k),E[A+O+4]=s.x,E[A+O+5]=s.y,E[A+O+6]=s.z,E[A+O+7]=0),_===!0&&(s.fromBufferAttribute(V,k),E[A+O+8]=s.x,E[A+O+9]=s.y,E[A+O+10]=s.z,E[A+O+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Wt(y,S)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function s_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var r_={[Fo]:"LINEAR_TONE_MAPPING",[Do]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[ko]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[Oo]:"NEUTRAL_TONE_MAPPING",[bs]:"CUSTOM_TONE_MAPPING"};function o_(i,t,e,n,s,r){let o=new je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ye;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),p=new Ms(-1,1,1,-1,0,1),f=null,_=null,x=!1,m,M=null,v=[],y=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let g=0;g<v.length;g++){let w=v[g];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let E=o.width,g=o.height;v.length>0&&a===null&&(a=new je(E,g,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new je(E,g,{type:en,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ii(E,g),r===!0&&(c.format=Di,c.type=ws)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(E,g),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,E){if(x||S.toneMapping===di&&v.length===0)return!1;if(M=E,E!==null){let g=E.width,w=E.height;(o.width!==g||o.height!==w)&&this.setSize(g,w)}return y===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(S,E){S.toneMapping=m,x=!0;let g=o,w=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(S,w,g,E),T.needsSwap!==!1&&(g=w,w=w===a?l:a))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,d.defines={},ve.getTransfer(f)===Ce&&(d.defines.SRGB_TRANSFER="");let R=r_[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(M),S.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Xf=new En,Jf=new Ii(1,1),jf=new uo(1),qf=new eo,Qf=new il,Kf=new ho,Tf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),If=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mc(i,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),sn(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),sn(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),sn(e,n)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function gc(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gc(Jf):r=Xf,e.setTexture2D(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qf,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gc(jf):r=Kf,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function T_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return M_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}function A_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function C_(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function P_(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U_(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N_(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function k_(i,t){i.uniform4iv(this.addr,t)}function B_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function V_(i,t){i.uniform3uiv(this.addr,t)}function z_(i,t){i.uniform4uiv(this.addr,t)}function G_(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gc(Jf):o=Xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function W_(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gc(jf):o=Kf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Z_(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qf,r[o])}function Y_(i){switch(i){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return D_;case 35668:case 35672:return L_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return O_;case 36295:return V_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return Z_}}var eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T_(e.type)}},nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function X_(i,t,e){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),o=$h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new eu(a,i,t):new nu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new iu(a),Pf(e,d)),e=d}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);X_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J_=37297,j_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nf=new ge;function Q_(i){ve._getMatrix(Nf,ve.workingColorSpace,i);let t=`mat3( ${Nf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ff(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),a)}else return r}function K_(i,t){let e=Q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $_={[Fo]:"Linear",[Do]:"Reinhard",[Lo]:"Cineon",[ko]:"ACESFilmic",[Bo]:"AgX",[Oo]:"Neutral",[bs]:"Custom"};function tM(i,t){let e=$_[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new H;function eM(){ve.getLuminanceCoefficients(fc);let i=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Jo(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(i){return i.replace(rM,oM)}function oM(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return su(e)}var aM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(aM,lM)}function lM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var cM={[Uo]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function hM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[dr]:"ENVMAP_MODE_REFRACTION"};function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[No]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(e),d=pM(e),u=nM(e),p=iM(r),f=s.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jo).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Jo).join(`
`),x.length>0&&(x+=`
`)):(_=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),x=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?xe.tonemapping_pars_fragment:"",e.toneMapping!==di?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,K_("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),o=su(o),o=Df(o,e),o=Lf(o,e),a=su(a),a=Df(a,e),a=Lf(a,e),o=kf(o),a=kf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+_+o,v=m+x+a,y=Uf(s,s.VERTEX_SHADER,M),S=Uf(s,s.FRAGMENT_SHADER,v);s.attachShader(f,y),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(S)||"",A=D.trim(),k=N.trim(),O=V.trim(),Z=!0,z=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,S);else{let Q=Ff(s,y,"vertex"),K=Ff(s,S,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+Q+`
`+K)}else A!==""?he("WebGLProgram: Program Info Log:",A):(k===""||O==="")&&(z=!1);z&&(T.diagnostics={runnable:Z,programLog:A,vertexShader:{log:k,prefix:_},fragmentShader:{log:O,prefix:x}})}s.deleteShader(y),s.deleteShader(S),g=new gr(s,f),w=sM(s,f)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,J_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var gM=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function xM(i){return i===es||i===Zo||i===Yo}function yM(i,t,e,n,s,r){let o=new no,a=new ru,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,w,R,T,D,N){let V=T.fog,A=D.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||k,O),z=u[g.type],Q=n.precision;g.precision!==null&&(Q=n.getMaxPrecision(g.precision),Q!==g.precision&&he("WebGLProgram.getParameters:",g.precision,"not supported, using",Q,"instead."));let K=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,$=K!==void 0?K.length:0,q=0;A.morphAttributes.position!==void 0&&(q=1),A.morphAttributes.normal!==void 0&&(q=2),A.morphAttributes.color!==void 0&&(q=3);let Y,j,U,G;if(z){let Dt=pi[z];Y=Dt.vertexShader,j=Dt.fragmentShader}else{Y=g.vertexShader,j=g.fragmentShader;let Dt=a.getVertexShaderStage(g),se=a.getFragmentShaderStage(g);a.update(g,Dt,se),U=Dt.id,G=se.id}let dt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Mt=D.isInstancedMesh===!0,At=D.isBatchedMesh===!0,Ft=!!g.map,Ot=!!g.matcap,bt=!!Z,at=bt&&Z.isPMREMTexture===!0,Et=!!g.aoMap,Rt=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,Lt=!!g.normalMap,J=!!g.displacementMap,St=!!g.emissiveMap,Nt=!!g.metalnessMap,Jt=!!g.roughnessMap,jt=g.anisotropy>0,tt=g.clearcoat>0,ue=g.diffuseRoughness>0,$t=g.dispersion>0,ce=g.retroreflectivity>0,L=g.iridescence>0,wt=g.sheen>0,mt=g.transmission>0,it=jt&&!!g.anisotropyMap,P=tt&&!!g.clearcoatMap,b=tt&&!!g.clearcoatNormalMap,B=tt&&!!g.clearcoatRoughnessMap,X=ue&&!!g.diffuseRoughnessMap,nt=L&&!!g.iridescenceMap,lt=L&&!!g.iridescenceThicknessMap,ht=wt&&!!g.sheenColorMap,st=wt&&!!g.sheenRoughnessMap,ct=!!g.specularMap,Vt=!!g.specularColorMap,I=!!g.specularIntensityMap,ot=mt&&!!g.transmissionMap,rt=mt&&!!g.thicknessMap,It=!!g.gradientMap,kt=!!g.alphaMap,Ht=g.alphaTest>0,W=!!g.alphaHash,Pt=!!g.extensions,gt=di;g.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let zt=at?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Bt={shaderID:z,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:j,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:G,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Q,batching:At,batchingColor:At&&D._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&D.instanceColor!==null,instancingMorph:Mt&&D.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ft,matcap:Ot,envMap:bt,envMapMode:bt&&Z.mapping,envMapPMREM:at,envMapMaxLod:at?zt.length-1:null,envMapSize:at?zt[0].width:null,aoMap:Et,lightMap:Rt,bumpMap:Tt,normalMap:Lt,displacementMap:J,emissiveMap:St,normalMapObjectSpace:Lt&&g.normalMapType===ef,normalMapTangentSpace:Lt&&g.normalMapType===pr,packedNormalMap:Lt&&g.normalMapType===pr&&xM(g.normalMap.format),metalnessMap:Nt,roughnessMap:Jt,anisotropy:jt,anisotropyMap:it,clearcoat:tt,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:ue,diffuseRoughnessMap:X,dispersion:$t,retroreflection:ce,iridescence:L,iridescenceMap:nt,iridescenceThicknessMap:lt,sheen:wt,sheenColorMap:ht,sheenRoughnessMap:st,specularMap:ct,specularColorMap:Vt,specularIntensityMap:I,transmission:mt,transmissionMap:ot,thicknessMap:rt,gradientMap:It,opaque:g.transparent===!1&&g.blending===ur&&g.alphaToCoverage===!1,alphaMap:kt,alphaTest:Ht,alphaHash:W,combine:g.combine,mapUv:Ft&&p(g.map.channel),aoMapUv:Et&&p(g.aoMap.channel),lightMapUv:Rt&&p(g.lightMap.channel),bumpMapUv:Tt&&p(g.bumpMap.channel),normalMapUv:Lt&&p(g.normalMap.channel),displacementMapUv:J&&p(g.displacementMap.channel),emissiveMapUv:St&&p(g.emissiveMap.channel),metalnessMapUv:Nt&&p(g.metalnessMap.channel),roughnessMapUv:Jt&&p(g.roughnessMap.channel),anisotropyMapUv:it&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(g.sheenRoughnessMap.channel),specularMapUv:ct&&p(g.specularMap.channel),specularColorMapUv:Vt&&p(g.specularColorMap.channel),specularIntensityMapUv:I&&p(g.specularIntensityMap.channel),transmissionMapUv:ot&&p(g.transmissionMap.channel),thicknessMapUv:rt&&p(g.thicknessMap.channel),alphaMapUv:kt&&p(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Lt||jt),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(Ft||kt),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&Lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:q,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ft&&g.map.isVideoTexture===!0&&ve.getTransfer(g.map.colorSpace)===Ce,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&ve.getTransfer(g.emissiveMap.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ie,flipSided:g.side===He,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Pt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&g.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)w.push(R),w.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(x(w,g),m(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let w=u[g.type],R;if(w){let T=pi[w];R=ki.clone(T.uniforms)}else R=g.uniforms;return R}function v(g,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new mM(i,w,g,s),c.push(R),h.set(w,R)),R}function y(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function E(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function _M(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,f,_,x,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=f,M.materialVariant=o(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=x,M.group=m),t++,M}function l(u,p,f,_,x,m,M){M.reversedDepth===!0&&(x=-x);let v=a(u,p,f,_,x,m);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function c(u,p,f,_,x,m){let M=a(u,p,f,_,x,m);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||MM),n.length>1&&n.sort(p||Of),s.length>1&&s.sort(p||Of)}function d(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vf,i.set(n,[o])):s>=r.length?(o=new Vf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Gt};break;case"SpotLight":e={position:new H,direction:new H,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wM=0;function EM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function TM(i){let t=new bM,e=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new oe,o=new oe;function a(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,f=0,_=0,x=0,m=0,M=0,v=0,y=0,S=0,E=0,g=0,w=0,R=0,T=0;c.sort(EM);for(let N=0,V=c.length;N<V;N++){let A=c[N],k=A.color,O=A.intensity,Z=A.distance,z=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===es?z=A.shadow.map.texture:z=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=k.r*O,d+=k.g*O,u+=k.b*O;else if(A.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(A.sh.coefficients[Q],O);T++}else if(A.isSunLight){let Q=t.get(A);if(Q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,$=e.get(A);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[f]=$,n.sunShadowMap[f]=z;let q=K.getViewportCount();for(let Y=0;Y<q;Y++)n.sunShadowMatrix[_+Y]=K.getMatrix(Y),n.sunShadowCascade[_+Y]=K._cascadeData[Y];_+=q,f++}n.sun[p]=Q,p++}else if(A.isDirectionalLight){let Q=t.get(A);if(Q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,$=e.get(A);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=A.shadow.matrix,S++}n.directional[x]=Q,x++}else if(A.isSpotLight){let Q=t.get(A);Q.position.setFromMatrixPosition(A.matrixWorld),Q.color.copy(k).multiplyScalar(O),Q.distance=Z,Q.coneCos=Math.cos(A.angle),Q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Q.decay=A.decay,n.spot[M]=Q;let K=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,K.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[M]=K.matrix,A.castShadow){let $=e.get(A);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=z,g++}M++}else if(A.isRectAreaLight){let Q=t.get(A);Q.color.copy(k).multiplyScalar(O),Q.halfWidth.set(A.width*.5,0,0),Q.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=Q,v++}else if(A.isPointLight){let Q=t.get(A);if(Q.color.copy(A.color).multiplyScalar(A.intensity),Q.distance=A.distance,Q.decay=A.decay,A.castShadow){let K=A.shadow,$=e.get(A);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=A.shadow.matrix,E++}n.point[m]=Q,m++}else if(A.isHemisphereLight){let Q=t.get(A);Q.skyColor.copy(A.color).multiplyScalar(O),Q.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[y]=Q,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==x||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==v||D.hemiLength!==y||D.numSunShadows!==f||D.numDirectionalShadows!==S||D.numPointShadows!==E||D.numSpotShadows!==g||D.numSpotMaps!==w||D.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=x,n.spot.length=M,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,D.sunLength=p,D.directionalLength=x,D.pointLength=m,D.spotLength=M,D.rectAreaLength=v,D.hemiLength=y,D.numSunShadows=f,D.numDirectionalShadows=S,D.numPointShadows=E,D.numSpotShadows=g,D.numSpotMaps=w,D.numLightProbes=T,n.version=wM++)}function l(c,h){let d=0,u=0,p=0,f=0,_=0,x=0,m=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let y=c[M];if(y.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(y.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function zf(i){let t=new TM(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function AM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,IM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],PM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Gf=new oe,Xo=new H,tu=new H;function UM(i,t,e){let n=new Ji,s=new Wt,r=new Wt,o=new Oe,a=new dl,l=new fl,c={},h=e.maxTextureSize,d={[ts]:He,[He]:ts,[Ie]:Ie},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ye;f.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(f,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uo;let m=this.type;this.render=function(E,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===El&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uo);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ni),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=m!==this.type;V&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(k=>k.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,k=E.length;A<k;A++){let O=E[A],Z=O.shadow;if(Z===void 0){he("WebGLShadowMap:",O,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let z=Z.getFrameExtents();s.multiply(z),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,Z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||V===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===hr){if(O.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new je(s.x,s.y,{format:es,type:en,minFilter:wn,magFilter:wn,generateMipmaps:!1}),Z.map.texture.name=O.name+".shadowMap",Z.map.depthTexture=new Ii(s.x,s.y,Hn),Z.map.depthTexture.name=O.name+".shadowMapDepth",Z.map.depthTexture.format=Ci,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=$e,Z.map.depthTexture.magFilter=$e}else O.isPointLight?(Z.map=new jo(s.x),Z.map.depthTexture=new uo(s.x,ii)):(Z.map=new je(s.x,s.y),Z.map.depthTexture=new Ii(s.x,s.y,ii)),Z.map.depthTexture.name=O.name+".shadowMap",Z.map.depthTexture.format=Ci,this.type===Uo?(Z.map.depthTexture.compareFunction=Q?Hh:Gh,Z.map.depthTexture.minFilter=wn,Z.map.depthTexture.magFilter=wn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=$e,Z.map.depthTexture.magFilter=$e);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let K=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();O.isPointLight!==!0&&Z.updateMatrices(O,w);let $=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:w.layers;for(let q=0;q<K;q++){let Y=Z.getCamera(q);if(O.isPointLight){let j=Z.camera,U=Z.matrix,G=O.distance||j.far;G!==j.far&&(j.far=G,j.updateProjectionMatrix()),Xo.setFromMatrixPosition(O.matrixWorld),j.position.copy(Xo),tu.copy(j.position),tu.add(IM[q]),j.up.copy(PM[q]),j.lookAt(tu),j.updateMatrixWorld(),U.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Gf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Gf,j.coordinateSystem,j.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,q),i.clear();else{q===0&&(i.setRenderTarget(Z.map),i.clear());let j=Z.getViewport(q);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(o)}n=Z.getFrustum(q),y(g,w,Y,O,$,this.type)}Z.isPointLightShadow!==!0&&this.type===hr&&M(Z,w),Z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(R,T,D)};function M(E,g){let w=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new je(s.x,s.y,{format:es,type:en}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,w,p,_,null)}function v(E,g,w,R){let T=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)T=D;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=T.uuid,V=g.uuid,A=c[N];A===void 0&&(A={},c[N]=A);let k=A[V];k===void 0&&(k=T.clone(),A[V]=k,g.addEventListener("dispose",S)),T=k}if(T.visible=g.visible,T.wireframe=g.wireframe,R===hr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=w}return T}function y(E,g,w,R,T,D){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===hr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let A=t.update(E),k=E.material;if(Array.isArray(k)){let O=A.groups;for(let Z=0,z=O.length;Z<z;Z++){let Q=O[Z],K=k[Q.materialIndex];if(K&&K.visible){let $=v(E,K,R,D);E.onBeforeShadow(i,E,g,w,A,$,Q),i.renderBufferDirect(w,null,A,$,E,Q),E.onAfterShadow(i,E,g,w,A,$,Q)}}}else if(k.visible){let O=v(E,k,R,D);E.onBeforeShadow(i,E,g,w,A,O,null),i.renderBufferDirect(w,null,A,O,E,null),E.onAfterShadow(i,E,g,w,A,O,null)}}let V=E.children;for(let A=0,k=V.length;A<k;A++)y(V[A],g,w,R,T,D)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function NM(i,t){function e(){let I=!1,ot=new Oe,rt=null,It=new Oe(0,0,0,0);return{setMask:function(kt){rt!==kt&&!I&&(i.colorMask(kt,kt,kt,kt),rt=kt)},setLocked:function(kt){I=kt},setClear:function(kt,Ht,W,Pt,gt){gt===!0&&(kt*=Pt,Ht*=Pt,W*=Pt),ot.set(kt,Ht,W,Pt),It.equals(ot)===!1&&(i.clearColor(kt,Ht,W,Pt),It.copy(ot))},reset:function(){I=!1,rt=null,It.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,rt=null,It=null,kt=null;return{setReversed:function(Ht){if(ot!==Ht){let W=t.get("EXT_clip_control");Ht?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),ot=Ht;let Pt=kt;kt=null,this.setClear(Pt)}},getReversed:function(){return ot},setTest:function(Ht){Ht?pt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Ht){rt!==Ht&&!I&&(i.depthMask(Ht),rt=Ht)},setFunc:function(Ht){if(ot&&(Ht=ff[Ht]),It!==Ht){switch(Ht){case Za:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Ht}},setLocked:function(Ht){I=Ht},setClear:function(Ht){kt!==Ht&&(kt=Ht,ot&&(Ht=1-Ht),i.clearDepth(Ht))},reset:function(){I=!1,rt=null,It=null,kt=null,ot=!1}}}function s(){let I=!1,ot=null,rt=null,It=null,kt=null,Ht=null,W=null,Pt=null,gt=null;return{setTest:function(zt){I||(zt?pt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(zt){ot!==zt&&!I&&(i.stencilMask(zt),ot=zt)},setFunc:function(zt,Bt,Dt){(rt!==zt||It!==Bt||kt!==Dt)&&(i.stencilFunc(zt,Bt,Dt),rt=zt,It=Bt,kt=Dt)},setOp:function(zt,Bt,Dt){(Ht!==zt||W!==Bt||Pt!==Dt)&&(i.stencilOp(zt,Bt,Dt),Ht=zt,W=Bt,Pt=Dt)},setLocked:function(zt){I=zt},setClear:function(zt){gt!==zt&&(i.clearStencil(zt),gt=zt)},reset:function(){I=!1,ot=null,rt=null,It=null,kt=null,Ht=null,W=null,Pt=null,gt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],_=null,x=!1,m=null,M=null,v=null,y=null,S=null,E=null,g=null,w=new Gt(0,0,0),R=0,T=!1,D=null,N=null,V=null,A=null,k=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,z=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=z>=1):Q.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=z>=2);let K=null,$={},q=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),j=new Oe().fromArray(q),U=new Oe().fromArray(Y);function G(I,ot,rt,It){let kt=new Uint8Array(4),Ht=i.createTexture();i.bindTexture(I,Ht),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let W=0;W<rt;W++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(ot+W,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Ht}let dt={};dt[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Qs),Tt(!1),Lt(Ih),pt(i.CULL_FACE),Et(Ni);function pt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Mt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function At(I,ot){return u[I]!==ot?(i.bindFramebuffer(I,ot),u[I]=ot,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ft(I,ot){let rt=f,It=!1;if(I){rt=p.get(ot),rt===void 0&&(rt=[],p.set(ot,rt));let kt=I.textures;if(rt.length!==kt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ht=0,W=kt.length;Ht<W;Ht++)rt[Ht]=i.COLOR_ATTACHMENT0+Ht;rt.length=kt.length,It=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,It=!0);It&&i.drawBuffers(rt)}function Ot(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let bt={[vs]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};bt[Ld]=i.MIN,bt[kd]=i.MAX;let at={[Bd]:i.ZERO,[Od]:i.ONE,[Vd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(I,ot,rt,It,kt,Ht,W,Pt,gt,zt){if(I===Ni){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),I!==Nd){if(I!==m||zt!==T){if((M!==vs||S!==vs)&&(i.blendEquation(i.FUNC_ADD),M=vs,S=vs),zt)switch(I){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",I);break}else switch(I){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",I);break}v=null,y=null,E=null,g=null,w.set(0,0,0),R=0,m=I,T=zt}return}kt=kt||ot,Ht=Ht||rt,W=W||It,(ot!==M||kt!==S)&&(i.blendEquationSeparate(bt[ot],bt[kt]),M=ot,S=kt),(rt!==v||It!==y||Ht!==E||W!==g)&&(i.blendFuncSeparate(at[rt],at[It],at[Ht],at[W]),v=rt,y=It,E=Ht,g=W),(Pt.equals(w)===!1||gt!==R)&&(i.blendColor(Pt.r,Pt.g,Pt.b,gt),w.copy(Pt),R=gt),m=I,T=!1}function Rt(I,ot){I.side===Ie?Mt(i.CULL_FACE):pt(i.CULL_FACE);let rt=I.side===He;ot&&(rt=!rt),Tt(rt),I.blending===ur&&I.transparent===!1?Et(Ni):Et(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let It=I.stencilWrite;a.setTest(It),It&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),St(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Lt(I){I!==Pd?(pt(i.CULL_FACE),I!==N&&(I===Ih?i.cullFace(i.BACK):I===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),N=I}function J(I){I!==V&&(Z&&i.lineWidth(I),V=I)}function St(I,ot,rt){I?(pt(i.POLYGON_OFFSET_FILL),(A!==ot||k!==rt)&&(A=ot,k=rt,o.getReversed()&&(ot=-ot,rt=-rt),i.polygonOffset(ot,rt))):Mt(i.POLYGON_OFFSET_FILL)}function Nt(I){I?pt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Jt(I){I===void 0&&(I=i.TEXTURE0+O-1),K!==I&&(i.activeTexture(I),K=I)}function jt(I,ot,rt){rt===void 0&&(K===null?rt=i.TEXTURE0+O-1:rt=K);let It=$[rt];It===void 0&&(It={type:void 0,texture:void 0},$[rt]=It),(It.type!==I||It.texture!==ot)&&(K!==rt&&(i.activeTexture(rt),K=rt),i.bindTexture(I,ot||dt[I]),It.type=I,It.texture=ot)}function tt(){let I=$[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function L(){try{i.texSubImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function it(){try{i.texStorage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function P(){try{i.texStorage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function B(){try{i.texImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function X(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function nt(I,ot){d[I]!==ot&&(i.pixelStorei(I,ot),d[I]=ot)}function lt(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function ht(I){U.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),U.copy(I))}function st(I,ot){let rt=c.get(ot);rt===void 0&&(rt=new WeakMap,c.set(ot,rt));let It=rt.get(I);It===void 0&&(It=i.getUniformBlockIndex(ot,I.name),i.uniformBlockBinding(ot,It,It),rt.set(I,It))}function ct(I,ot,rt){let kt=c.get(ot).get(I);l[kt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,kt,rt),l[kt]=rt)}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,$={},u={},l={},p=new WeakMap,f=[],_=null,x=!1,m=null,M=null,v=null,y=null,S=null,E=null,g=null,w=new Gt(0,0,0),R=0,T=!1,D=null,N=null,V=null,A=null,k=null,j.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Mt,bindFramebuffer:At,drawBuffers:Ft,useProgram:Ot,setBlending:Et,setMaterial:Rt,setFlipSided:Tt,setCullFace:Lt,setLineWidth:J,setPolygonOffset:St,setScissorTest:Nt,activeTexture:Jt,bindTexture:jt,unbindTexture:tt,compressedTexImage2D:ue,compressedTexImage3D:$t,texImage2D:b,texImage3D:B,pixelStorei:nt,getParameter:X,updateUBOMapping:st,uniformBlockBinding:ct,texStorage2D:it,texStorage3D:P,texSubImage2D:ce,texSubImage3D:L,compressedTexSubImage2D:wt,compressedTexSubImage3D:mt,scissor:lt,viewport:ht,reset:Vt}}function FM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,d=new Set,u,p=new WeakMap,f=new Set,_=new FinalizationRegistry(P=>f.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return x?new OffscreenCanvas(P,b):to("canvas")}function M(P,b,B){let X=1,nt=it(P);if((nt.width>B||nt.height>B)&&(X=B/Math.max(nt.width,nt.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let lt=Math.floor(X*nt.width),ht=Math.floor(X*nt.height);u===void 0&&(u=m(lt,ht));let st=b?m(lt,ht):u;return st.width=lt,st.height=ht,st.getContext("2d").drawImage(P,0,0,lt,ht),he("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+lt+"x"+ht+")."),st}else return"data"in P&&he("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function v(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,b,B,X,nt,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht;X&&(ht=t.get("EXT_texture_norm16"),ht||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===i.RED&&(B===i.FLOAT&&(st=i.R32F),B===i.HALF_FLOAT&&(st=i.R16F),B===i.UNSIGNED_BYTE&&(st=i.R8),B===i.UNSIGNED_SHORT&&ht&&(st=ht.R16_EXT),B===i.SHORT&&ht&&(st=ht.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.R8UI),B===i.UNSIGNED_SHORT&&(st=i.R16UI),B===i.UNSIGNED_INT&&(st=i.R32UI),B===i.BYTE&&(st=i.R8I),B===i.SHORT&&(st=i.R16I),B===i.INT&&(st=i.R32I)),b===i.RG&&(B===i.FLOAT&&(st=i.RG32F),B===i.HALF_FLOAT&&(st=i.RG16F),B===i.UNSIGNED_BYTE&&(st=i.RG8),B===i.UNSIGNED_SHORT&&ht&&(st=ht.RG16_EXT),B===i.SHORT&&ht&&(st=ht.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.RG8UI),B===i.UNSIGNED_SHORT&&(st=i.RG16UI),B===i.UNSIGNED_INT&&(st=i.RG32UI),B===i.BYTE&&(st=i.RG8I),B===i.SHORT&&(st=i.RG16I),B===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.RGB8UI),B===i.UNSIGNED_SHORT&&(st=i.RGB16UI),B===i.UNSIGNED_INT&&(st=i.RGB32UI),B===i.BYTE&&(st=i.RGB8I),B===i.SHORT&&(st=i.RGB16I),B===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),B===i.UNSIGNED_INT&&(st=i.RGBA32UI),B===i.BYTE&&(st=i.RGBA8I),B===i.SHORT&&(st=i.RGBA16I),B===i.INT&&(st=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&ht&&(st=ht.RGB16_EXT),B===i.SHORT&&ht&&(st=ht.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),b===i.RGBA){let ct=lt?$r:ve.getTransfer(nt);B===i.FLOAT&&(st=i.RGBA32F),B===i.HALF_FLOAT&&(st=i.RGBA16F),B===i.UNSIGNED_BYTE&&(st=ct===Ce?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ht&&(st=ht.RGBA16_EXT),B===i.SHORT&&ht&&(st=ht.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function g(P,b){let B;return P?b===null||b===ii||b===ws?B=i.DEPTH24_STENCIL8:b===Hn?B=i.DEPTH32F_STENCIL8:b===fr&&(B=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===ws?B=i.DEPTH_COMPONENT24:b===Hn?B=i.DEPTH_COMPONENT32F:b===fr&&(B=i.DEPTH_COMPONENT16),B}function w(P,b){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==$e&&P.minFilter!==wn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){let b=new WeakRef(P);n.get(P).__ref=b,f.add(b),_.register(P,b,b)}function T(P){let b=n.get(P).__ref;b!==void 0&&(f.delete(b),_.unregister(b))}function D(P){V(P.target)}function N(P){A(P.target)}function V(P){P.removeEventListener("dispose",D),T(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function A(P){P.removeEventListener("dispose",N),T(P),z(P)}function k(){for(let P of f){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?A(b):V(b))}f.clear(),d.clear()}function O(P){let b=n.get(P);if(b.__webglInit===void 0)return;let B=P.source,X=p.get(B);if(X){let nt=X[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Z(P),Object.keys(X).length===0&&p.delete(B)}n.remove(P)}function Z(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let B=P.source,X=p.get(B);delete X[b.__cacheKey],o.memory.textures--}function z(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=P.depthTexture;if(B&&B.renderTarget===P&&V(B),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(b.__webglFramebuffer[nt]))for(let lt=0;lt<b.__webglFramebuffer[nt].length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[nt][lt]);else i.deleteFramebuffer(b.__webglFramebuffer[nt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[nt])}else{if(Array.isArray(b.__webglFramebuffer))for(let nt=0;nt<b.__webglFramebuffer.length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[nt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let nt=0;nt<b.__webglColorRenderbuffer.length;nt++)b.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[nt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=P.textures;for(let nt=0,lt=X.length;nt<lt;nt++){let ht=n.get(X[nt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(X[nt])}n.remove(P)}let Q=0;function K(){Q=0}function $(){return Q}function q(P){Q=P}function Y(){let P=Q;return P>=s.maxTextures&&he("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function j(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function U(P,b){let B=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let X=P.image;if(X===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function G(P,b){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Rt(B,P,b);return}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function dt(P,b){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Rt(B,P,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function pt(P,b){let B=n.get(P);if(P.version>0&&B.__version!==P.version){Tt(B,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Mt={[Xi]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},At={[$e]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Ft={[sf]:i.NEVER,[Wh]:i.ALWAYS,[rf]:i.LESS,[Gh]:i.LEQUAL,[of]:i.EQUAL,[Hh]:i.GEQUAL,[af]:i.GREATER,[lf]:i.NOTEQUAL};function Ot(P,b){if(b.type===Hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===wn||b.magFilter===Rl||b.magFilter===Vo||b.magFilter===Fi||b.minFilter===wn||b.minFilter===Rl||b.minFilter===Vo||b.minFilter===Fi)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Mt[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Mt[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Mt[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,At[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,At[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$e||b.minFilter!==Vo&&b.minFilter!==Fi||b.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function bt(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",D),R(b));let X=b.source,nt=p.get(X);nt===void 0&&(nt={},p.set(X,nt));let lt=j(b);if(lt!==P.__cacheKey){nt[lt]===void 0&&(nt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[lt].usedTimes++;let ht=nt[P.__cacheKey];ht!==void 0&&(nt[P.__cacheKey].usedTimes--,ht.usedTimes===0&&Z(b)),P.__cacheKey=lt,P.__webglTexture=nt[lt].texture}return B}function at(P,b,B){return Math.floor(Math.floor(P/B)/b)}function Et(P,b,B,X){let lt=P.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,X,b.data);else{lt.sort((I,ot)=>I.start-ot.start);let ht=0;for(let I=1;I<lt.length;I++){let ot=lt[ht],rt=lt[I],It=ot.start+ot.count,kt=at(rt.start,b.width,4),Ht=at(ot.start,b.width,4);rt.start<=It+1&&kt===Ht&&at(rt.start+rt.count-1,b.width,4)===kt?ot.count=Math.max(ot.count,rt.start+rt.count-ot.start):(++ht,lt[ht]=rt)}lt.length=ht+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,ot=lt.length;I<ot;I++){let rt=lt[I],It=Math.floor(rt.start/4),kt=Math.ceil(rt.count/4),Ht=It%b.width,W=Math.floor(It/b.width),Pt=kt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Ht,W,Pt,gt,B,X,b.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function Rt(P,b,B){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);let nt=bt(P,b),lt=b.source;e.bindTexture(X,P.__webglTexture,i.TEXTURE0+B);let ht=n.get(lt);if(lt.version!==ht.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),zt=b.colorSpace===Li?null:ve.getPrimaries(b.colorSpace),Bt=b.colorSpace===Li||gt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ct=M(b.image,!1,s.maxTextureSize);ct=mt(b,ct);let Vt=r.convert(b.format,b.colorSpace),I=r.convert(b.type),ot=E(b.internalFormat,Vt,I,b.normalized,b.colorSpace,b.isVideoTexture);Ot(X,b);let rt,It=b.mipmaps,kt=b.isVideoTexture!==!0,Ht=ht.__version===void 0||nt===!0,W=lt.dataReady,Pt=w(b,ct);if(b.isDepthTexture)ot=g(b.format===Di,b.type),Ht&&(kt?e.texStorage2D(i.TEXTURE_2D,1,ot,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,ot,ct.width,ct.height,0,Vt,I,null));else if(b.isDataTexture)if(It.length>0){kt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Pt,ot,It[0].width,It[0].height);for(let gt=0,zt=It.length;gt<zt;gt++)rt=It[gt],kt?W&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Vt,I,rt.data):e.texImage2D(i.TEXTURE_2D,gt,ot,rt.width,rt.height,0,Vt,I,rt.data);b.generateMipmaps=!1}else kt?(Ht&&e.texStorage2D(i.TEXTURE_2D,Pt,ot,ct.width,ct.height),W&&Et(b,ct,Vt,I)):e.texImage2D(i.TEXTURE_2D,0,ot,ct.width,ct.height,0,Vt,I,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,ot,It[0].width,It[0].height,ct.depth);for(let gt=0,zt=It.length;gt<zt;gt++)if(rt=It[gt],b.format!==si)if(Vt!==null)if(kt){if(W)if(b.layerUpdates.size>0){let Bt=Kh(rt.width,rt.height,b.format,b.type);for(let Dt of b.layerUpdates){let se=rt.data.subarray(Dt*Bt/rt.data.BYTES_PER_ELEMENT,(Dt+1)*Bt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Dt,rt.width,rt.height,1,Vt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,ct.depth,Vt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,ot,rt.width,rt.height,ct.depth,0,rt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,ct.depth,Vt,I,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,ot,rt.width,rt.height,ct.depth,0,Vt,I,rt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{kt&&Ht&&e.texStorage2D(i.TEXTURE_2D,Pt,ot,It[0].width,It[0].height);for(let gt=0,zt=It.length;gt<zt;gt++)rt=It[gt],b.format!==si?Vt!==null?kt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Vt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,ot,rt.width,rt.height,0,rt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?W&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Vt,I,rt.data):e.texImage2D(i.TEXTURE_2D,gt,ot,rt.width,rt.height,0,Vt,I,rt.data)}else if(b.isDataArrayTexture)if(kt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,ot,ct.width,ct.height,ct.depth),W)if(b.layerUpdates.size>0){let gt=Kh(ct.width,ct.height,b.format,b.type);for(let zt of b.layerUpdates){let Bt=ct.data.subarray(zt*gt/ct.data.BYTES_PER_ELEMENT,(zt+1)*gt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,ct.width,ct.height,1,Vt,I,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Vt,I,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,ct.width,ct.height,ct.depth,0,Vt,I,ct.data);else if(b.isData3DTexture)kt?(Ht&&e.texStorage3D(i.TEXTURE_3D,Pt,ot,ct.width,ct.height,ct.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Vt,I,ct.data)):e.texImage3D(i.TEXTURE_3D,0,ot,ct.width,ct.height,ct.depth,0,Vt,I,ct.data);else if(b.isFramebufferTexture){if(Ht)if(kt)e.texStorage2D(i.TEXTURE_2D,Pt,ot,ct.width,ct.height);else{let gt=ct.width,zt=ct.height;for(let Bt=0;Bt<Pt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ot,gt,zt,0,Vt,I,null),gt>>=1,zt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),ct.parentNode!==gt){gt.appendChild(ct),d.add(b),gt.onpaint=zt=>{let Bt=zt.changedElements;for(let Dt of d)Bt.includes(Dt.image)&&(Dt.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let Bt=i.RGBA,Dt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,Dt,se,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(kt&&Ht){let gt=it(It[0]);e.texStorage2D(i.TEXTURE_2D,Pt,ot,gt.width,gt.height)}for(let gt=0,zt=It.length;gt<zt;gt++)rt=It[gt],kt?W&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Vt,I,rt):e.texImage2D(i.TEXTURE_2D,gt,ot,Vt,I,rt);b.generateMipmaps=!1}else if(kt){if(Ht){let gt=it(ct);e.texStorage2D(i.TEXTURE_2D,Pt,ot,gt.width,gt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,I,ct)}else e.texImage2D(i.TEXTURE_2D,0,ot,Vt,I,ct);v(b)&&b.mipmapsAutoUpdate===!0&&y(X),ht.__version=lt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Tt(P,b,B){if(b.image.length!==6)return;let X=bt(P,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let lt=n.get(nt);if(nt.version!==lt.__version||X===!0){e.activeTexture(i.TEXTURE0+B);let ht=ve.getPrimaries(ve.workingColorSpace),st=b.colorSpace===Li?null:ve.getPrimaries(b.colorSpace),ct=b.colorSpace===Li||ht===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,ot=[];for(let Dt=0;Dt<6;Dt++)!Vt&&!I?ot[Dt]=M(b.image[Dt],!0,s.maxCubemapSize):ot[Dt]=I?b.image[Dt].image:b.image[Dt],ot[Dt]=mt(b,ot[Dt]);let rt=ot[0],It=r.convert(b.format,b.colorSpace),kt=r.convert(b.type),Ht=E(b.internalFormat,It,kt,b.normalized,b.colorSpace),W=b.isVideoTexture!==!0,Pt=lt.__version===void 0||X===!0,gt=nt.dataReady,zt=w(b,rt);Ot(i.TEXTURE_CUBE_MAP,b);let Bt;if(b.isDepthTexture){if(Ht=g(b.format===Di,b.type),Pt)if(W)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ht,rt.width,rt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ht,rt.width,rt.height,0,It,kt,null)}else if(Vt){W&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ht,rt.width,rt.height);for(let Dt=0;Dt<6;Dt++){Bt=ot[Dt].mipmaps;for(let se=0;se<Bt.length;se++){let Ue=Bt[se];b.format!==si?It!==null?W?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se,0,0,Ue.width,Ue.height,It,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se,Ht,Ue.width,Ue.height,0,Ue.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se,0,0,Ue.width,Ue.height,It,kt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se,Ht,Ue.width,Ue.height,0,It,kt,Ue.data)}}}else{if(Bt=b.mipmaps,W&&Pt){Bt.length>0&&zt++;let Dt=it(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,Ht,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(I){W?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,ot[Dt].width,ot[Dt].height,It,kt,ot[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ht,ot[Dt].width,ot[Dt].height,0,It,kt,ot[Dt].data);for(let se=0;se<Bt.length;se++){let Xn=Bt[se].image[Dt].image;W?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se+1,0,0,Xn.width,Xn.height,It,kt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se+1,Ht,Xn.width,Xn.height,0,It,kt,Xn.data)}}else{W?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,It,kt,ot[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Ht,It,kt,ot[Dt]);for(let se=0;se<Bt.length;se++){let Ue=Bt[se];W?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se+1,0,0,It,kt,Ue.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,se+1,Ht,It,kt,Ue.image[Dt])}}}v(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),lt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Lt(P,b,B,X,nt,lt){let ht=r.convert(B.format,B.colorSpace),st=r.convert(B.type),ct=E(B.internalFormat,ht,st,B.normalized,B.colorSpace),Vt=n.get(b),I=n.get(B);if(I.__renderTarget=b,!Vt.__hasExternalTextures){let ot=Math.max(1,b.width>>lt),rt=Math.max(1,b.height>>lt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,lt,ct,ot,rt,b.depth,0,ht,st,null):e.texImage2D(nt,lt,ct,ot,rt,0,ht,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),L(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,nt,I.__webglTexture,0,ce(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,nt,I.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let X=b.depthTexture,nt=X&&X.isDepthTexture?X.type:null,lt=g(b.stencilBuffer,nt),ht=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;L(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(b),lt,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(b),lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,P)}else{let X=b.textures;for(let nt=0;nt<X.length;nt++){let lt=X[nt],ht=r.convert(lt.format,lt.colorSpace),st=r.convert(lt.type),ct=E(lt.internalFormat,ht,st,lt.normalized,lt.colorSpace);L(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(b),ct,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(b),ct,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ct,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,b,B){let X=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(b.depthTexture);nt.__renderTarget=b;let lt=X?b.depthTexture.image[0]:b.depthTexture.image;(!nt.__webglTexture||lt.width!==b.width||lt.height!==b.height)&&(lt.width=b.width,lt.height=b.height,b.depthTexture.needsUpdate=!0),X?pt(b.depthTexture,0):U(b.depthTexture,0);let ht=nt.__webglTexture,st=ce(b),ct=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Vt=b.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ci)L(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,ct,ht,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,ct,ht,0);else if(b.depthTexture.format===Di)L(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,ct,ht,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,ct,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(P){let b=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",nt)};X.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=X}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let X=0;X<6;X++)St(b.__webglFramebuffer[X],P,X);else P.texture.mipmaps.length>0?St(b.__webglFramebuffer[0],P,0):St(b.__webglFramebuffer,P,0);else if(B){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),J(b.__webglDepthbuffer[X],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),J(b.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(P,b,B){let X=n.get(P);b!==void 0&&Lt(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Nt(P)}function jt(P){let b=P.texture,B=n.get(P),X=n.get(b);P.addEventListener("dispose",N),R(P);let nt=P.textures,lt=P.isWebGLCubeRenderTarget===!0,ht=nt.length>1;if(ht||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,o.memory.textures++),lt){B.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps.length>0){B.__webglFramebuffer[st]=[];for(let ct=0;ct<b.mipmaps.length;ct++)B.__webglFramebuffer[st][ct]=i.createFramebuffer()}else B.__webglFramebuffer[st]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)B.__webglFramebuffer[st]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ht)for(let st=0,ct=nt.length;st<ct;st++){let Vt=n.get(nt[st]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&L(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let st=0;st<nt.length;st++){let ct=nt[st];B.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let Vt=r.convert(ct.format,ct.colorSpace),I=r.convert(ct.type),ot=E(ct.internalFormat,Vt,I,ct.normalized,ct.colorSpace,P.isXRRenderTarget===!0),rt=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ot,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,B.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),J(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Lt(B.__webglFramebuffer[st][ct],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ct);else Lt(B.__webglFramebuffer[st],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);v(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let st=0,ct=nt.length;st<ct;st++){let Vt=nt[st],I=n.get(Vt),ot=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,I.__webglTexture),Ot(ot,Vt),Lt(B.__webglFramebuffer,P,Vt,i.COLOR_ATTACHMENT0+st,ot,0),v(Vt)&&y(ot)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,X.__webglTexture),Ot(st,b),b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)Lt(B.__webglFramebuffer[ct],P,b,i.COLOR_ATTACHMENT0,st,ct);else Lt(B.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,st,0);v(b)?y(st):b.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Nt(P)}function tt(P){let b=P.textures;for(let B=0,X=b.length;B<X;B++){let nt=b[B];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let lt=S(P),ht=n.get(nt).__webglTexture;e.bindTexture(lt,ht),y(lt),e.unbindTexture()}}}let ue=[];function $t(P){if(P.samples>0){if(L(P)===!1){let b=P.textures,B=P.width,X=P.height,nt=i.COLOR_BUFFER_BIT,lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(P),st=b.length>1;if(st)for(let Vt=0;Vt<b.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Vt=0;Vt<b.length;Vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Vt]);let I=n.get(b[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,B,X,0,0,B,X,nt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ue.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Vt=0;Vt<b.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Vt]);let I=n.get(b[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function L(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(P){let b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function mt(P,b){let B=P.colorSpace,X=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Kr&&B!==Li&&(ve.getTransfer(B)===Ce?(X!==si||nt!==Rn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",B)),b}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=q,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=dt,this.setTextureCube=pt,this.rebindTextures=Jt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=L,this.dispose=k}function DM(i,t){function e(n,s=Li){let r,o=ve.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===kh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===zh)return i.RGB;if(n===si)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===zo||n===Go||n===Ho||n===Wo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===kl||n===Bl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===zl||n===Gl||n===Hl||n===Wl||n===Zo||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===zl)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zo)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Xl||n===Jl||n===jl||n===ql||n===Ql||n===Kl||n===$l||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Yo||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:LM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,_=typeof XRWebGLBinding<"u",x=new au,m={},M=e.getContextAttributes(),v=null,y=null,S=[],E=[],g=new Wt,w=null,R=null,T=new yn;T.viewport=new Oe;let D=new yn;D.viewport=new Oe;let N=[T,D],V=new wl,A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let U=S[j];return U===void 0&&(U=new er,S[j]=U),U.getTargetRaySpace()},this.getControllerGrip=function(j){let U=S[j];return U===void 0&&(U=new er,S[j]=U),U.getGripSpace()},this.getHand=function(j){let U=S[j];return U===void 0&&(U=new er,S[j]=U),U.getHandSpace()};function O(j){let U=E.indexOf(j.inputSource);if(U===-1)return;let G=S[U];G!==void 0&&(G.update(j.inputSource,j.frame,c||o),G.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",z);for(let j=0;j<S.length;j++){let U=E[j];U!==null&&(E[j]=null,S[j].disconnect(U))}A=null,k=null,x.reset();for(let j in m)delete m[j];if(t.setRenderTarget(v),p=null,u=null,d=null,s=null,y=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,dt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=M.stencil?Di:Ci,dt=M.stencil?ws:ii);let Mt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new je(u.textureWidth,u.textureHeight,{format:si,type:Rn,depthTexture:new Ii(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new je(p.framebufferWidth,p.framebufferHeight,{format:si,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(j){for(let U=0;U<j.removed.length;U++){let G=j.removed[U],dt=E.indexOf(G);dt>=0&&(E[dt]=null,S[dt].disconnect(G))}for(let U=0;U<j.added.length;U++){let G=j.added[U],dt=E.indexOf(G);if(dt===-1){for(let Mt=0;Mt<S.length;Mt++)if(Mt>=E.length){E.push(G),dt=Mt;break}else if(E[Mt]===null){E[Mt]=G,dt=Mt;break}if(dt===-1)break}let pt=S[dt];pt&&pt.connect(G)}}function Q(j,U){U===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(U.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let U=j.near,G=j.far;x.texture!==null&&(x.depthNear>0&&(U=x.depthNear),x.depthFar>0&&(G=x.depthFar)),V.near=D.near=T.near=U,V.far=D.far=T.far=G,(A!==V.near||k!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),A=V.near,k=V.far),V.layers.mask=j.layers.mask|6,T.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let dt=j.parent,pt=V.cameras;Q(V,dt);for(let Mt=0;Mt<pt.length;Mt++)Q(pt[Mt],dt);V.projectionMatrix.copy(T.projectionMatrix),V.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),K(j,V,dt)};function K(j,U,G){G===null?j.matrix.copy(U.matrixWorld):(j.matrix.copy(G.matrixWorld),j.matrix.invert(),j.matrix.multiply(U.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(U.projectionMatrix),j.projectionMatrixInverse.copy(U.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=tl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(j){return m[j]};let $=null;function q(j,U){if(h=U.getViewerPose(c||o),f=U,h!==null){let G=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let dt=!1;G.length!==V.cameras.length&&(V.cameras.length=0,dt=!0);for(let Ft=0;Ft<G.length;Ft++){let Ot=G[Ft],bt=null;if(p!==null)bt=p.getViewport(Ot);else{let Et=d.getViewSubImage(u,Ot);bt=Et.viewport,Ft===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let at=N[Ft];at===void 0&&(at=new yn,at.layers.enable(Ft),at.viewport=new Oe,N[Ft]=at),at.matrix.fromArray(Ot.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ot.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(bt.x,bt.y,bt.width,bt.height),Ft===0&&(V.matrix.copy(at.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),dt===!0&&V.cameras.push(at)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ft=d.getDepthInformation(G[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(Ft,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<G.length;Ft++){let Ot=G[Ft].camera;if(Ot){let bt=m[Ot];bt||(bt=new fo,m[Ot]=bt);let at=d.getCameraImage(Ot);bt.sourceTexture=at}}}}for(let G=0;G<S.length;G++){let dt=E[G],pt=S[G];dt!==null&&pt!==void 0&&pt.update(dt,U,c||o)}$&&$(j,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),f=null}let Y=new Hf;Y.setAnimationLoop(q),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}},BM=new oe,$f=new ge;$f.set(-1,0,0,0,1,0,0,0,1);function OM(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,jh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,y)):m.isMeshMatcapMaterial?(r(x,m),f(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,M,v):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===He&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===He&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,y=M.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($f),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,t,e,n){let s={},r={};function o(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function a(M,v){let y=s[M.id];y===void 0&&(f(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",x));let S=v.program;n.updateUBOMapping(M,S);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let v=i.createBuffer(),y=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],y=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,g=y.length;E<g;E++){let w=y[E];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)h(w[R],E,R,S);else h(w,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,v,y,S){if(u(M,v,y,S)===!0){let E=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let R=0;R<g.length;R++){let T=g[R],D=_(T,!0);d(T,M.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function d(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function u(M,v,y,S){let E=M.value,g=v+"_"+y;if(Array.isArray(E)){S[g]===void 0&&(S[g]=[]);let w=S[g],R=!1;for(let T=0;T<E.length;T++)p(E[T],w,T)===!0&&(R=!0);return R}return p(E,S,g)}function p(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let S=v[y];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function f(M){let v=M.uniforms,y=0,S=16;for(let g=0,w=v.length;g<w;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let T=0,D=R.length;T<D;T++){let N=R[T],V=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(v[g])||Array.isArray(N.value),k=y;for(let Z=0,z=V.length;Z<z;Z++){let Q=V[Z],K=_(Q,A),$=y%S,q=$%K.boundary,Y=$+q;y+=q,Y!==0&&S-Y<K.storage&&(y+=S-Y),Z===0&&(k=y),y+=K.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let E=y%S;return E>0&&(y+=S-E),M.__size=y,M.__cache={},this}function _(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(M){let v=M.target;v.removeEventListener("dispose",x),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function GM(){return fi===null&&(fi=new oo(zM,16,16,es,en),fi.name="DFG_LUT",fi.minFilter=wn,fi.magFilter=wn,fi.wrapS=ci,fi.wrapT=ci,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var pc=class{constructor(t={}){let{canvas:e=hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=p,x=new Set([Dl,Fl,Nl]),m=new Set([Rn,ii,fr,ws,Il,Pl]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,E=null,g=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,N=null,V=null,A=null,k=null;this._outputColorSpace=on;let O=0,Z=0,z=null,Q=-1,K=null,$=new Oe,q=new Oe,Y=null,j=new Gt(0),U=0,G=e.width,dt=e.height,pt=1,Mt=null,At=null,Ft=new Oe(0,0,G,dt),Ot=new Oe(0,0,G,dt),bt=!1,at=new Ji,Et=new sl,Rt=!1,Tt=!1,Lt=new oe,J=new H,St=new Oe,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function jt(){return z===null?pt:1}let tt=n;function ue(F,et){return e.getContext(F,et)}let $t,ce,L,wt,mt,it,P,b,B,X,nt,lt,ht,st,ct,Vt,I,ot,rt,It,kt,Ht,W;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),tt===null){let et="webgl2";if(tt=ue(et,F),tt===null)throw ue(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(F){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),fe("WebGLRenderer: "+F.message),F}function Pt(){$t=new $y(tt),$t.init(),kt=new DM(tt,$t),ce=new Gy(tt,$t,t,kt),L=new NM(tt,$t),ce.reversedDepthBuffer&&u&&L.buffers.depth.setReversed(!0),V=tt.createFramebuffer(),A=tt.createFramebuffer(),k=tt.createFramebuffer(),wt=new n_(tt),mt=new _M,it=new FM(tt,$t,L,mt,ce,kt,wt),P=new Ky(T),b=new s0(tt),Ht=new Vy(tt,b),B=new t_(tt,b,wt,Ht),X=new s_(tt,B,b,Ht,wt),ot=new i_(tt,ce,it),ct=new Hy(mt),nt=new yM(T,P,$t,ce,Ht,ct),lt=new OM(T,mt),ht=new vM,st=new AM($t),I=new Oy(T,P,L,X,f,l),Vt=new UM(T,X,ce),W=new VM(tt,wt,ce,L),rt=new zy(tt,$t,wt),It=new e_(tt,$t,wt),wt.programs=nt.programs,T.capabilities=ce,T.extensions=$t,T.properties=mt,T.renderLists=ht,T.shadowMap=Vt,T.state=L,T.info=wt}_!==Rn&&(R=new o_(_,e.width,e.height,a,s,r));let gt=new lu(T,tt);this.xr=gt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let F=$t.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=$t.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(F){F!==void 0&&(pt=F,this.setSize(G,dt,!1))},this.getSize=function(F){return F.set(G,dt)},this.setSize=function(F,et,vt=!0){if(gt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}G=F,dt=et,e.width=Math.floor(F*pt),e.height=Math.floor(et*pt),vt===!0&&(e.style.width=F+"px",e.style.height=et+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,F,et)},this.getDrawingBufferSize=function(F){return F.set(G*pt,dt*pt).floor()},this.setDrawingBufferSize=function(F,et,vt){G=F,dt=et,pt=vt,e.width=Math.floor(F*vt),e.height=Math.floor(et*vt),this.setViewport(0,0,F,et)},this.setEffects=function(F){if(_===Rn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let et=0;et<F.length;et++)if(F[et].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy($)},this.getViewport=function(F){return F.copy(Ft)},this.setViewport=function(F,et,vt,ut){F.isVector4?Ft.set(F.x,F.y,F.z,F.w):Ft.set(F,et,vt,ut),L.viewport($.copy(Ft).multiplyScalar(jt()).round())},this.getScissor=function(F){return F.copy(Ot)},this.setScissor=function(F,et,vt,ut){F.isVector4?Ot.set(F.x,F.y,F.z,F.w):Ot.set(F,et,vt,ut),L.scissor(q.copy(Ot).multiplyScalar(jt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(F){L.setScissorTest(bt=F)},this.setOpaqueSort=function(F){Mt=F},this.setTransparentSort=function(F){At=F},this.getClearColor=function(F){return F.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(F=!0,et=!0,vt=!0){let ut=0;if(F){let ft=!1;if(z!==null){let Yt=z.texture.format;ft=x.has(Yt)}if(ft){let Yt=z.texture.type,ne=m.has(Yt),Xt=I.getClearColor(),Qt=I.getClearAlpha(),ie=Xt.r,pe=Xt.g,Me=Xt.b;ne?(M[0]=ie,M[1]=pe,M[2]=Me,M[3]=Qt,tt.clearBufferuiv(tt.COLOR,0,M)):(v[0]=ie,v[1]=pe,v[2]=Me,v[3]=Qt,tt.clearBufferiv(tt.COLOR,0,v))}else ut|=tt.COLOR_BUFFER_BIT}et&&(ut|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ut|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&tt.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),N=F},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),I.dispose(),ht.dispose(),st.dispose(),it.dispose(),mt.dispose(),P.dispose(),X.dispose(),B.dispose(),Ht.dispose(),W.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Ns),gt.removeEventListener("sessionend",Lr),Jn.stop()};function zt(F){F.preventDefault(),Yh("WebGLRenderer: Context Lost."),D=!0}function Bt(){Yh("WebGLRenderer: Context Restored."),D=!1;let F=wt.autoReset,et=Vt.enabled,vt=Vt.autoUpdate,ut=Vt.needsUpdate,ft=Vt.type;Pt(),wt.autoReset=F,Vt.enabled=et,Vt.autoUpdate=vt,Vt.needsUpdate=ut,Vt.type=ft}function Dt(F){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function se(F){let et=F.target;et.removeEventListener("dispose",se),Ue(et)}function Ue(F){Xn(F),mt.remove(F)}function Xn(F){let et=mt.get(F).programs;et!==void 0&&(et.forEach(function(vt){nt.releaseProgram(vt)}),F.isShaderMaterial&&nt.releaseShaderCache(F))}this.renderBufferDirect=function(F,et,vt,ut,ft,Yt){et===null&&(et=Nt);let ne=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Xt=fa(F,et,vt,ut,ft);L.setMaterial(ut,ne);let Qt=vt.index,ie=1;if(ut.wireframe===!0){if(Qt=B.getWireframeAttribute(vt),Qt===void 0)return;ie=2}let pe=vt.drawRange,Me=vt.attributes.position,ee=pe.start*ie,C=(pe.start+pe.count)*ie;Yt!==null&&(ee=Math.max(ee,Yt.start*ie),C=Math.min(C,(Yt.start+Yt.count)*ie)),Qt!==null?(ee=Math.max(ee,0),C=Math.min(C,Qt.count)):Me!=null&&(ee=Math.max(ee,0),C=Math.min(C,Me.count));let xt=C-ee;if(xt<0||xt===1/0)return;Ht.setup(ft,ut,Xt,vt,Qt);let Ct,yt=rt;if(Qt!==null&&(Ct=b.get(Qt),yt=It,yt.setIndex(Ct)),ft.isMesh)ut.wireframe===!0?(L.setLineWidth(ut.wireframeLinewidth*jt()),yt.setMode(tt.LINES)):yt.setMode(tt.TRIANGLES);else if(ft.isLine){let Zt=ut.linewidth;Zt===void 0&&(Zt=1),L.setLineWidth(Zt*jt()),ft.isLineSegments?yt.setMode(tt.LINES):ft.isLineLoop?yt.setMode(tt.LINE_LOOP):yt.setMode(tt.LINE_STRIP)}else ft.isPoints?yt.setMode(tt.POINTS):ft.isSprite&&yt.setMode(tt.TRIANGLES);if(ft.isBatchedMesh)if($t.get("WEBGL_multi_draw"))yt.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Zt=ft._multiDrawStarts,_t=ft._multiDrawCounts,qt=ft._multiDrawCount,ae=Qt?b.get(Qt).bytesPerElement:1,Ee=mt.get(ut).currentProgram.getUniforms();for(let me=0;me<qt;me++)Ee.setValue(tt,"_gl_DrawID",me),yt.render(Zt[me]/ae,_t[me])}else if(ft.isInstancedMesh)yt.renderInstances(ee,xt,ft.count);else if(vt.isInstancedBufferGeometry){let Zt=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,_t=Math.min(vt.instanceCount,Zt);yt.renderInstances(ee,xt,_t)}else yt.render(ee,xt)};function Nr(F,et,vt,ut){N!==null&&F.isNodeMaterial&&N.setObject(ut,F),Rt===!0&&ct.setState(F,vt,!1),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=He,F.needsUpdate=!0,ai(F,et,ut),F.side=ts,F.needsUpdate=!0,ai(F,et,ut),F.side=Ie):ai(F,et,ut)}this.compile=function(F,et,vt=null){vt===null&&(vt=F),N!==null&&N.renderStart(F,et,vt),E=st.get(vt),E.init(et),w.push(E),vt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(et.layers)&&(E.pushLight(ft),ft.castShadow&&E.pushShadow(ft))}),F!==vt&&F.traverseVisible(function(ft){ft.isLight&&ft.layers.test(et.layers)&&(E.pushLight(ft),ft.castShadow&&E.pushShadow(ft))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,Rt=ct.init(this.clippingPlanes,Tt),Rt===!0&&ct.setGlobalState(this.clippingPlanes,et),N!==null&&Vt.render(E.state.shadowsArray,vt,et);let ut=new Set;return F.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Yt=ft.material;if(Yt)if(Array.isArray(Yt))for(let ne=0;ne<Yt.length;ne++){let Xt=Yt[ne];Nr(Xt,vt,et,ft),ut.add(Xt)}else Nr(Yt,vt,et,ft),ut.add(Yt)}),E=w.pop(),N!==null&&N.renderEnd(),ut},this.compileAsync=function(F,et,vt=null){let ut=this.compile(F,et,vt);return new Promise(ft=>{function Yt(){if(ut.forEach(function(ne){let Qt=mt.get(ne).currentProgram;(Qt===void 0||Qt.isReady())&&ut.delete(ne)}),ut.size===0){ft(F);return}setTimeout(Yt,10)}$t.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let Fr=null;function Dr(F){Fr&&Fr(F)}function Ns(){Jn.stop()}function Lr(){Jn.start()}let Jn=new Hf;Jn.setAnimationLoop(Dr),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(F){Fr=F,gt.setAnimationLoop(F),F===null?Jn.stop():Jn.start()},gt.addEventListener("sessionstart",Ns),gt.addEventListener("sessionend",Lr),this.render=function(F,et){if(et!==void 0&&et.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(F,et);let vt=gt.enabled===!0&&gt.isPresenting===!0,ut=R!==null&&(z===null||vt)&&R.begin(T,z);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(et),et=gt.getCamera()),F.isScene===!0&&F.onBeforeRender(T,F,et,z),E=st.get(F,w.length),E.init(et),E.state.textureUnits=it.getTextureUnits(),w.push(E),Lt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?Et.setFromArrayCamera(et):at.setFromProjectionMatrix(Lt,Vn,et.reversedDepth),Tt=this.localClippingEnabled,Rt=ct.init(this.clippingPlanes,Tt),S=ht.get(F,g.length),S.init(),g.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let ne=T.xr.getDepthSensingMesh();ne!==null&&Bn(ne,et,-1/0,T.sortObjects)}Bn(F,et,0,T.sortObjects),S.finish(),N!==null&&N.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(Mt,At),Jt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Jt&&I.addToRenderList(S,F),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ct.beginShadows();let ft=E.state.shadowsArray;if(Vt.render(ft,F,et),Rt===!0&&ct.endShadows(),(ut&&R.hasRenderPass())===!1){let ne=S.opaque,Xt=S.transmissive;if(E.setupLights(),et.isArrayCamera){let Qt=et.cameras;if(Xt.length>0)for(let ie=0,pe=Qt.length;ie<pe;ie++){let Me=Qt[ie];Fs(ne,Xt,F,Me)}Jt&&I.render(F);for(let ie=0,pe=Qt.length;ie<pe;ie++){let Me=Qt[ie];_i(S,F,Me,Me.viewport)}}else Xt.length>0&&Fs(ne,Xt,F,et),Jt&&I.render(F),_i(S,F,et)}z!==null&&Z===0&&(it.updateMultisampleRenderTarget(z),it.updateRenderTargetMipmap(z)),ut&&R.end(T),F.isScene===!0&&F.onAfterRender(T,F,et),Ht.resetDefaultState(),Q=-1,K=null,w.pop(),w.length>0?(E=w[w.length-1],it.setTextureUnits(E.state.textureUnits),Rt===!0&&ct.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,N!==null&&N.renderEnd()};function Bn(F,et,vt,ut){if(F.visible===!1)return;if(F.layers.test(et.layers)){if(F.isGroup)vt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(et);else if(F.isLight)E.pushLight(F),F.castShadow&&E.pushShadow(F);else if(F.isSprite){let ne=et.isArrayCamera?Et:at;if(!F.frustumCulled||F.intersectsFrustum(ne)){ut&&St.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Lt);let Xt=X.update(F),Qt=F.material;Qt.visible&&S.push(F,Xt,Qt,vt,St.z,null,et)}}else if(F.isMesh||F.isLine||F.isPoints){let ne=et.isArrayCamera?Et:at;if(!F.frustumCulled||F.intersectsFrustum(ne)){let Xt=X.update(F),Qt=F.material;if(ut&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),St.copy(F.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),St.copy(Xt.boundingSphere.center)),St.applyMatrix4(F.matrixWorld).applyMatrix4(Lt)),Array.isArray(Qt)){let ie=Xt.groups;for(let pe=0,Me=ie.length;pe<Me;pe++){let ee=ie[pe],C=Qt[ee.materialIndex];C&&C.visible&&S.push(F,Xt,C,vt,St.z,ee,et)}}else Qt.visible&&S.push(F,Xt,Qt,vt,St.z,null,et)}}}let Yt=F.children;for(let ne=0,Xt=Yt.length;ne<Xt;ne++)Bn(Yt[ne],et,vt,ut)}function _i(F,et,vt,ut){let{opaque:ft,transmissive:Yt,transparent:ne}=F;E.setupLightsView(vt),Rt===!0&&ct.setGlobalState(T.clippingPlanes,vt),ut&&L.viewport($.copy(ut)),ft.length>0&&Xe(ft,et,vt),Yt.length>0&&Xe(Yt,et,vt),ne.length>0&&Xe(ne,et,vt),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Fs(F,et,vt,ut){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ut.id]===void 0){let ee=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ut.id]=new je(1,1,{generateMipmaps:!0,type:ee?en:Rn,minFilter:Fi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Yt=E.state.transmissionRenderTarget[ut.id],ne=ut.viewport||$;Yt.setSize(ne.z*T.transmissionResolutionScale,ne.w*T.transmissionResolutionScale);let Xt=T.getRenderTarget(),Qt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Yt),T.getClearColor(j),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),Jt&&I.render(vt);let pe=T.toneMapping;T.toneMapping=di;let Me=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),E.setupLightsView(ut),Rt===!0&&ct.setGlobalState(T.clippingPlanes,ut),Xe(F,vt,ut),it.updateMultisampleRenderTarget(Yt),it.updateRenderTargetMipmap(Yt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let C=0,xt=et.length;C<xt;C++){let Ct=et[C],{object:yt,geometry:Zt,material:_t,group:qt}=Ct;if(_t.side===Ie&&yt.layers.test(ut.layers)){let ae=_t.side;_t.side=He,_t.needsUpdate=!0,Ds(yt,vt,ut,Zt,_t,qt),_t.side=ae,_t.needsUpdate=!0,ee=!0}}ee===!0&&(it.updateMultisampleRenderTarget(Yt),it.updateRenderTargetMipmap(Yt))}T.setRenderTarget(Xt,Qt,ie),T.setClearColor(j,U),Me!==void 0&&(ut.viewport=Me),T.toneMapping=pe}function Xe(F,et,vt){let ut=et.isScene===!0?et.overrideMaterial:null;for(let ft=0,Yt=F.length;ft<Yt;ft++){let ne=F[ft],{object:Xt,geometry:Qt,group:ie}=ne,pe=ne.material;pe.allowOverride===!0&&ut!==null&&(pe=ut),Xt.layers.test(vt.layers)&&Ds(Xt,et,vt,Qt,pe,ie)}}function Ds(F,et,vt,ut,ft,Yt){N!==null&&ft.isNodeMaterial&&N.setObject(F,ft),F.onBeforeRender(T,et,vt,ut,ft,Yt),F.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ft.onBeforeRender(T,et,vt,ut,F,Yt),ft.transparent===!0&&ft.side===Ie&&ft.forceSinglePass===!1?(ft.side=He,ft.needsUpdate=!0,T.renderBufferDirect(vt,et,ut,ft,F,Yt),ft.side=ts,ft.needsUpdate=!0,T.renderBufferDirect(vt,et,ut,ft,F,Yt),ft.side=Ie):T.renderBufferDirect(vt,et,ut,ft,F,Yt),F.onAfterRender(T,et,vt,ut,ft,Yt)}function ls(F){let et=0;for(let vt of F)vt.texture!==null&&et++;return et}function ai(F,et,vt){et.isScene!==!0&&(et=Nt);let ut=mt.get(F),ft=E.state.lights,Yt=E.state.shadowsArray,ne=ft.state.version,Xt=nt.getParameters(F,ft.state,Yt,et,vt,E.state.lightProbeGridArray),Qt=nt.getProgramCacheKey(Xt),ie=ut.programs;ut.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?et.environment:null,ut.fog=et.fog;let pe=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ut.envMap=P.get(F.envMap||ut.environment,pe),ut.envMapRotation=ut.environment!==null&&F.envMap===null?et.environmentRotation:F.envMapRotation,ie===void 0&&(F.addEventListener("dispose",se),ie=new Map,ut.programs=ie,ut.programVariants=new Map);let Me=ie.get(Qt);if(Me!==void 0){if(ut.currentProgram===Me&&ut.lightsStateVersion===ne)return da(F,Xt),Me}else Xt.uniforms=nt.getUniforms(F),N!==null&&F.isNodeMaterial&&N.build(F,vt,Xt),F.onBeforeCompile(Xt,T),Me=nt.acquireProgram(Xt,Qt),ie.set(Qt,Me),ut.uniforms=Xt.uniforms;let ee=ut.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(ee.clippingPlanes=ct.uniform),da(F,Xt),ut.needsLights=vi(F),ut.lightsStateVersion=ne,ut.needsLights&&(ee.ambientLightColor.value=ft.state.ambient,ee.lightProbe.value=ft.state.probe,ee.sunLights.value=ft.state.sun,ee.sunLightShadows.value=ft.state.sunShadow,ee.directionalLights.value=ft.state.directional,ee.directionalLightShadows.value=ft.state.directionalShadow,ee.spotLights.value=ft.state.spot,ee.spotLightShadows.value=ft.state.spotShadow,ee.rectAreaLights.value=ft.state.rectArea,ee.ltc_1.value=ft.state.rectAreaLTC1,ee.ltc_2.value=ft.state.rectAreaLTC2,ee.pointLights.value=ft.state.point,ee.pointLightShadows.value=ft.state.pointShadow,ee.hemisphereLights.value=ft.state.hemi,ee.sunShadowMatrix.value=ft.state.sunShadowMatrix,ee.sunShadowCascade.value=ft.state.sunShadowCascade,ee.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,ee.spotLightMatrix.value=ft.state.spotLightMatrix,ee.spotLightMap.value=ft.state.spotLightMap,ee.pointShadowMatrix.value=ft.state.pointShadowMatrix),ut.numLightProbeGrids=ls(E.state.lightProbeGridArray),ut.currentProgram=Me,ut.uniformsList=null,Me}function kr(F,et,vt,ut,ft){let Yt=mt.get(F),ne=Yt.currentProgram.id+","+ut+","+ft,Xt=Yt.programVariants.get(ne);return Xt===void 0?(Xt=ai(F,et,vt),Yt.programVariants.set(ne,Xt)):(Yt.currentProgram=Xt,Yt.uniformsList=null,Yt.outputColorSpace=ut,Yt.toneMapping=ft),Xt}function cs(F){if(F.uniformsList===null){let et=F.currentProgram.getUniforms();F.uniformsList=gr.seqWithValue(et.seq,F.uniforms)}return F.uniformsList}function da(F,et){let vt=mt.get(F);vt.outputColorSpace=et.outputColorSpace,vt.batching=et.batching,vt.batchingColor=et.batchingColor,vt.instancing=et.instancing,vt.instancingColor=et.instancingColor,vt.instancingMorph=et.instancingMorph,vt.skinning=et.skinning,vt.morphTargets=et.morphTargets,vt.morphNormals=et.morphNormals,vt.morphColors=et.morphColors,vt.morphTargetsCount=et.morphTargetsCount,vt.numClippingPlanes=et.numClippingPlanes,vt.numIntersection=et.numClipIntersection,vt.vertexAlphas=et.vertexAlphas,vt.vertexTangents=et.vertexTangents,vt.toneMapping=et.toneMapping}function fa(F,et,vt,ut,ft){et.isScene!==!0&&(et=Nt),it.resetTextureUnits();let Yt=et.fog,ne=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?et.environment:null,Xt=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ve.workingColorSpace,Qt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,ie=P.get(ut.envMap||ne,Qt),pe=ut.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Me=!!vt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ee=!!vt.morphAttributes.position,C=!!vt.morphAttributes.normal,xt=!!vt.morphAttributes.color,Ct=di;ut.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ct=T.toneMapping);let yt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Zt=yt!==void 0?yt.length:0,_t=mt.get(ut),qt=E.state.lights;if(Rt===!0&&(Tt===!0||F!==K)){let Fe=F===K&&ut.id===Q;ct.setState(ut,F,Fe)}let ae=!1,Ee=!1;ut.version===_t.__version?_t.needsLights&&_t.lightsStateVersion!==qt.state.version||ft.isBatchedMesh&&_t.batching===!1||!ft.isBatchedMesh&&_t.batching===!0||ft.isBatchedMesh&&_t.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&_t.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&_t.instancing===!1||!ft.isInstancedMesh&&_t.instancing===!0||ft.isSkinnedMesh&&_t.skinning===!1||!ft.isSkinnedMesh&&_t.skinning===!0||ft.isInstancedMesh&&_t.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&_t.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&_t.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&_t.instancingMorph===!1&&ft.morphTexture!==null||_t.envMap!==ie||ut.fog===!0&&_t.fog!==Yt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==ct.numPlanes||_t.numIntersection!==ct.numIntersection)||_t.vertexAlphas!==pe||_t.vertexTangents!==Me||_t.morphTargets!==ee||_t.morphNormals!==C||_t.morphColors!==xt||_t.morphTargetsCount!==Zt||_t.numLightProbeGrids!==ls(E.state.lightProbeGridArray)?ae=!0:(_t.outputColorSpace!==Xt||_t.toneMapping!==Ct)&&(Ee=!0):(ae=!0,_t.__version=ut.version);let me=_t.currentProgram;(ae===!0||Ee===!0)&&(me=Ee===!0?kr(ut,et,ft,Xt,Ct):ai(ut,et,ft),N&&ut.isNodeMaterial&&N.onUpdateProgram(ut,me,_t));let Re=!1,Ne=!1,bn=!1,_e=me.getUniforms(),ze=_t.uniforms;if(L.useProgram(me.program)&&(Re=!0,Ne=!0,bn=!0),ut.id!==Q&&(Q=ut.id,Ne=!0),Re||K!==F){L.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),_e.setValue(tt,"projectionMatrix",F.projectionMatrix),_e.setValue(tt,"viewMatrix",F.matrixWorldInverse);let We=_e.map.cameraPosition;We!==void 0&&We.setValue(tt,J.setFromMatrixPosition(F.matrixWorld)),ce.logarithmicDepthBuffer&&_e.setValue(tt,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&_e.setValue(tt,"isOrthographic",F.isOrthographicCamera===!0),K!==F&&(K=F,Ne=!0,bn=!0)}if(_t.needsLights&&(qt.state.sunShadowMap.length>0&&_e.setValue(tt,"sunShadowMap",qt.state.sunShadowMap,it),qt.state.directionalShadowMap.length>0&&_e.setValue(tt,"directionalShadowMap",qt.state.directionalShadowMap,it),qt.state.spotShadowMap.length>0&&_e.setValue(tt,"spotShadowMap",qt.state.spotShadowMap,it),qt.state.pointShadowMap.length>0&&_e.setValue(tt,"pointShadowMap",qt.state.pointShadowMap,it)),ft.isSkinnedMesh){_e.setOptional(tt,ft,"bindMatrix"),_e.setOptional(tt,ft,"bindMatrixInverse");let Fe=ft.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),_e.setValue(tt,"boneTexture",Fe.boneTexture,it))}ft.isBatchedMesh&&(_e.setOptional(tt,ft,"batchingTexture"),_e.setValue(tt,"batchingTexture",ft._matricesTexture,it),_e.setOptional(tt,ft,"batchingIdTexture"),_e.setValue(tt,"batchingIdTexture",ft._indirectTexture,it),_e.setOptional(tt,ft,"batchingColorTexture"),ft._colorsTexture!==null&&_e.setValue(tt,"batchingColorTexture",ft._colorsTexture,it));let Sn=vt.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ot.update(ft,vt,me),(Ne||_t.receiveShadow!==ft.receiveShadow)&&(_t.receiveShadow=ft.receiveShadow,_e.setValue(tt,"receiveShadow",ft.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&et.environment!==null&&(ze.envMapIntensity.value=et.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=GM()),Ne){if(_e.setValue(tt,"toneMappingExposure",T.toneMappingExposure),_t.needsLights&&Mi(ze,bn),Yt&&ut.fog===!0&&lt.refreshFogUniforms(ze,Yt),lt.refreshMaterialUniforms(ze,ut,pt,dt,E.state.transmissionRenderTarget[F.id]),_t.needsLights&&_t.numLightProbeGrids>0){let Fe=y,We=0;for(let mn of E.state.lightProbeGridArray)mn.texture!==null&&(Fe.textures[We]=mn.texture,Fe.min[We]=mn.boundingBox.min,Fe.max[We]=mn.boundingBox.max,Fe.resolution[We]=mn.resolution,We++);for(let mn in Fe)Fe[mn].length=We;ze.probesSH.value=Fe.textures,ze.probesMin.value=Fe.min,ze.probesMax.value=Fe.max,ze.probesResolution.value=Fe.resolution}gr.upload(tt,cs(_t),ze,it)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(gr.upload(tt,cs(_t),ze,it),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&_e.setValue(tt,"center",ft.center),_e.setValue(tt,"modelViewMatrix",ft.modelViewMatrix),_e.setValue(tt,"normalMatrix",ft.normalMatrix),_e.setValue(tt,"modelMatrix",ft.matrixWorld),ut.uniformsGroups!==void 0){let Fe=ut.uniformsGroups;for(let We=0,mn=Fe.length;We<mn;We++){let Br=Fe[We];W.update(Br,me),W.bind(Br,me)}}return me}function Mi(F,et){F.ambientLightColor.needsUpdate=et,F.lightProbe.needsUpdate=et,F.sunLights.needsUpdate=et,F.sunLightShadows.needsUpdate=et,F.directionalLights.needsUpdate=et,F.directionalLightShadows.needsUpdate=et,F.pointLights.needsUpdate=et,F.pointLightShadows.needsUpdate=et,F.spotLights.needsUpdate=et,F.spotLightShadows.needsUpdate=et,F.rectAreaLights.needsUpdate=et,F.hemisphereLights.needsUpdate=et}function vi(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(F,et,vt){let ut=mt.get(F);ut.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),mt.get(F.texture).__webglTexture=et,mt.get(F.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:vt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,et){let vt=mt.get(F);vt.__webglFramebuffer=et,vt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(F,et=0,vt=0){z=F,O=et,Z=vt;let ut=null,ft=!1,Yt=!1;if(F){let Xt=mt.get(F);if(Xt.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(tt.FRAMEBUFFER,Xt.__webglFramebuffer),$.copy(F.viewport),q.copy(F.scissor),Y=F.scissorTest,L.viewport($),L.scissor(q),L.setScissorTest(Y),Q=-1;return}else if(Xt.__webglFramebuffer===void 0)it.setupRenderTarget(F);else if(Xt.__hasExternalTextures)it.rebindTextures(F,mt.get(F.texture).__webglTexture,mt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let pe=F.depthTexture;if(Xt.__boundDepthTexture!==pe){if(pe!==null&&mt.has(pe)&&(F.width!==pe.image.width||F.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(F)}}let Qt=F.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Yt=!0);let ie=mt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(ie[et])?ut=ie[et][vt]:ut=ie[et],ft=!0):F.samples>0&&it.useMultisampledRTT(F)===!1?ut=mt.get(F).__webglMultisampledFramebuffer:Array.isArray(ie)?ut=ie[vt]:ut=ie,$.copy(F.viewport),q.copy(F.scissor),Y=F.scissorTest}else $.copy(Ft).multiplyScalar(pt).floor(),q.copy(Ot).multiplyScalar(pt).floor(),Y=bt;if(vt!==0&&(ut=V),L.bindFramebuffer(tt.FRAMEBUFFER,ut)&&L.drawBuffers(F,ut),L.viewport($),L.scissor(q),L.setScissorTest(Y),ft){let Xt=mt.get(F.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+et,Xt.__webglTexture,vt)}else if(Yt){let Xt=et;for(let Qt=0;Qt<F.textures.length;Qt++){let ie=mt.get(F.textures[Qt]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,vt,Xt)}}else if(F!==null&&vt!==0){let Xt=mt.get(F.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Xt.__webglTexture,vt)}Q=-1};function pa(F){let et=mt.get(F);return(et.__readFormat!==F.format||et.__readType!==F.type)&&(et.__readFormat=F.format,et.__readType=F.type,et.__formatReadable=ce.textureFormatReadable(F.format),et.__typeReadable=ce.textureTypeReadable(F.type)),et}this.readRenderTargetPixels=function(F,et,vt,ut,ft,Yt,ne,Xt=0){if(!(F&&F.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){L.bindFramebuffer(tt.FRAMEBUFFER,Qt);try{let ie=F.textures[Xt],pe=ie.format,Me=ie.type;F.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Xt);let ee=pa(ie);if(ee.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=F.width-ut&&vt>=0&&vt<=F.height-ft&&tt.readPixels(et,vt,ut,ft,kt.convert(pe),kt.convert(Me),Yt)}finally{let ie=z!==null?mt.get(z).__webglFramebuffer:null;L.bindFramebuffer(tt.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(F,et,vt,ut,ft,Yt,ne,Xt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=mt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(et>=0&&et<=F.width-ut&&vt>=0&&vt<=F.height-ft){L.bindFramebuffer(tt.FRAMEBUFFER,Qt);let ie=F.textures[Xt],pe=ie.format,Me=ie.type;F.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Xt);let ee=pa(ie);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let C=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,C),tt.bufferData(tt.PIXEL_PACK_BUFFER,Yt.byteLength,tt.STREAM_READ),tt.readPixels(et,vt,ut,ft,kt.convert(pe),kt.convert(Me),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null);let xt=z!==null?mt.get(z).__webglFramebuffer:null;L.bindFramebuffer(tt.FRAMEBUFFER,xt);let Ct=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await df(tt,Ct,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,C),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Yt),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(C),tt.deleteSync(Ct),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,et=null,vt=0){let ut=Math.pow(2,-vt),ft=Math.floor(F.image.width*ut),Yt=Math.floor(F.image.height*ut),ne=et!==null?et.x:0,Xt=et!==null?et.y:0;it.setTexture2D(F,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,vt,0,0,ne,Xt,ft,Yt),L.unbindTexture()},this.copyTextureToTexture=function(F,et,vt=null,ut=null,ft=0,Yt=0){let ne,Xt,Qt,ie,pe,Me,ee,C,xt,Ct=F.isCompressedTexture?F.mipmaps[Yt]:F.image;if(vt!==null)ne=vt.max.x-vt.min.x,Xt=vt.max.y-vt.min.y,Qt=vt.isBox3?vt.max.z-vt.min.z:1,ie=vt.min.x,pe=vt.min.y,Me=vt.isBox3?vt.min.z:0;else{let _e=Math.pow(2,-ft);ne=Math.floor(Ct.width*_e),Xt=Math.floor(Ct.height*_e),F.isDataArrayTexture?Qt=Ct.depth:F.isData3DTexture?Qt=Math.floor(Ct.depth*_e):Qt=1,ie=0,pe=0,Me=0}ut!==null?(ee=ut.x,C=ut.y,xt=ut.z):(ee=0,C=0,xt=0);let yt=kt.convert(et.format),Zt=kt.convert(et.type),_t;et.isData3DTexture?(it.setTexture3D(et,0),_t=tt.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(it.setTexture2DArray(et,0),_t=tt.TEXTURE_2D_ARRAY):(it.setTexture2D(et,0),_t=tt.TEXTURE_2D),L.activeTexture(tt.TEXTURE0),L.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,et.flipY),L.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),L.pixelStorei(tt.UNPACK_ALIGNMENT,et.unpackAlignment);let qt=L.getParameter(tt.UNPACK_ROW_LENGTH),ae=L.getParameter(tt.UNPACK_IMAGE_HEIGHT),Ee=L.getParameter(tt.UNPACK_SKIP_PIXELS),me=L.getParameter(tt.UNPACK_SKIP_ROWS),Re=L.getParameter(tt.UNPACK_SKIP_IMAGES);L.pixelStorei(tt.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(tt.UNPACK_SKIP_PIXELS,ie),L.pixelStorei(tt.UNPACK_SKIP_ROWS,pe),L.pixelStorei(tt.UNPACK_SKIP_IMAGES,Me);let Ne=F.isDataArrayTexture||F.isData3DTexture,bn=et.isDataArrayTexture||et.isData3DTexture;if(F.isDepthTexture){let _e=mt.get(F),ze=mt.get(et),Sn=mt.get(_e.__renderTarget),Fe=mt.get(ze.__renderTarget);L.bindFramebuffer(tt.READ_FRAMEBUFFER,Sn.__webglFramebuffer),L.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let We=0;We<Qt;We++)Ne&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,ft,Me+We),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,mt.get(et).__webglTexture,Yt,xt+We)),tt.blitFramebuffer(ie,pe,ie+ne,pe+Xt,ee,C,ee+ne,C+Xt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);L.bindFramebuffer(tt.READ_FRAMEBUFFER,null),L.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ft!==0||F.isRenderTargetTexture||mt.has(F)){let _e=mt.get(F),ze=mt.get(et);L.bindFramebuffer(tt.READ_FRAMEBUFFER,A),L.bindFramebuffer(tt.DRAW_FRAMEBUFFER,k);for(let Sn=0;Sn<Qt;Sn++)Ne?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,_e.__webglTexture,ft,Me+Sn):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,_e.__webglTexture,ft),bn?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ze.__webglTexture,Yt,xt+Sn):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ze.__webglTexture,Yt),ft!==0?tt.blitFramebuffer(ie,pe,ie+ne,pe+Xt,ee,C,ee+ne,C+Xt,tt.COLOR_BUFFER_BIT,tt.NEAREST):bn?tt.copyTexSubImage3D(_t,Yt,ee,C,xt+Sn,ie,pe,ne,Xt):tt.copyTexSubImage2D(_t,Yt,ee,C,ie,pe,ne,Xt);L.bindFramebuffer(tt.READ_FRAMEBUFFER,null),L.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else bn?F.isDataTexture||F.isData3DTexture?tt.texSubImage3D(_t,Yt,ee,C,xt,ne,Xt,Qt,yt,Zt,Ct.data):et.isCompressedArrayTexture?tt.compressedTexSubImage3D(_t,Yt,ee,C,xt,ne,Xt,Qt,yt,Ct.data):tt.texSubImage3D(_t,Yt,ee,C,xt,ne,Xt,Qt,yt,Zt,Ct):F.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Yt,ee,C,ne,Xt,yt,Zt,Ct.data):F.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Yt,ee,C,Ct.width,Ct.height,yt,Ct.data):tt.texSubImage2D(tt.TEXTURE_2D,Yt,ee,C,ne,Xt,yt,Zt,Ct);L.pixelStorei(tt.UNPACK_ROW_LENGTH,qt),L.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(tt.UNPACK_SKIP_PIXELS,Ee),L.pixelStorei(tt.UNPACK_SKIP_ROWS,me),L.pixelStorei(tt.UNPACK_SKIP_IMAGES,Re),Yt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&tt.generateMipmap(_t),L.unbindTexture()},this.initRenderTarget=function(F){mt.get(F).__webglFramebuffer===void 0&&it.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?it.setTextureCube(F,0):F.isData3DTexture?it.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?it.setTexture2DArray(F,0):it.setTexture2D(F,0),L.unbindTexture()},this.resetState=function(){O=0,Z=0,z=null,L.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var _r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},HM=new Ms(-1,1,1,-1,0,1),cu=class extends ye{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},WM=new cu,ns=class{constructor(t){this._mesh=new le(WM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,HM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xc=class extends Dn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof an?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ki.clone(t.uniforms),this.material=new an({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ns(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qo=class extends Dn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yc=class extends Dn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _c=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Wt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:en}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(_r),this.copyPass.material.blending=Ni,this.timer=new Po}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(o instanceof Qo?n=!0:o instanceof yc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mc=class extends Dn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var tp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class i extends Dn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Wt(t.x,t.y):new Wt(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:en,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new je(r,o,{type:en,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new je(r,o,{type:en,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=tp;this.highPassUniforms=ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Wt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ki.clone(_r.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader,premultipliedAlpha:!0,blending:ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Te,this._fsQuad=new ns(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Wt(.5,.5)},direction:{value:new Wt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Mr.BlurDirectionX=new Wt(1,0);Mr.BlurDirectionY=new Wt(0,1);var Ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vc=class extends Dn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(Ko.uniforms),this.material=new ar({name:Ko.name,uniforms:this.uniforms,vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader}),this._fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hu={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},ZM=/swiftshader|llvmpipe|softpipe|software|basic render/i,ep=({gpu:i="",phone:t=!1}={})=>ZM.test(i)?"plain":t?"light":"full";function np(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var $o=null;function ip(){if($o!=null)return $o;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return $o="";let t=i.getExtension("WEBGL_debug_renderer_info");return $o=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),$o}var uu={matte:i=>new Le({color:i,roughness:.85,metalness:0}),metal:i=>new Le({color:i,roughness:.28,metalness:.9}),glass:i=>new Le({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new Te({color:i})};function YM(i){let t=new Se(50,32,24),e=t.getAttribute("position"),n=[],s=new Gt,r=new H,o=new Gt("#cfd8ea"),a=new Gt("#5b6478"),l=new Gt("#14161c"),c=new Gt("#fff2dc"),h=[new H(.6,.55,.55).normalize(),new H(-.8,.3,-.2).normalize()];for(let _=0;_<e.count;_++){r.fromBufferAttribute(e,_).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let x of h)s.lerp(c,Math.max(0,r.dot(x)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new te(n,3));let d=new ms,u=new le(t,new Te({vertexColors:!0,side:He}));d.add(u);let p=new xr(i),f=p.fromScene(d,.02);return p.dispose(),t.dispose(),u.material.dispose(),f}function sp({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=YM(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=El,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let c=l.reduce((d,u)=>Math.max(d,u.distanceTo(a)),1)*1.4+2,h=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,c*2),h.left=h.bottom=-c,h.right=h.top=c,h.near=.1,h.far=c*4,h.updateProjectionMatrix(),t.traverse(d=>{!d.isMesh||!d.material.isMeshStandardMaterial||(d.receiveShadow=!0,d.castShadow=!d.userData.backdrop&&!d.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function rp(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new $n(s),a=new de(new ei(1,1).rotateX(-Math.PI/2),new Te({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new oe,c=new H;return i.forEach((h,d)=>a.setMatrixAt(d,l.makeRotationY(h.a||0).scale(c.set(h.w*e,1,h.d*e)).setPosition(h.x,t,h.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var ta=50,op=9,XM=1.12;xe.tonemapping_pars_fragment=xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function bc(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:c=2.2,around:h=1,watch:d=a==null,clock:u=()=>performance.now()}={}){let p=a||ep({gpu:ip(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),f=hu[p],_=[],x=d,m=new pc({antialias:f.samples>0});m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),m.setClearColor(new Gt(t.bg)),i.appendChild(m.domElement),r&&(m.toneMapping=bs);let M=new ms;e&&(M.fog=new io(new Gt(t.bg),e[0],e[1]));let v=new yn(ta,1,.1,400);M.add(new Io(16777215,l?s*.35:s));let y=new Co(16777215,c);n==="camera"?(y.position.set(-.5,.9,.45),v.add(y),v.add(y.target),y.target.position.set(0,0,-1),M.add(v)):(y.position.set(20,30,25),M.add(y));let S=l?sp({renderer:m,scene:M,sun:y,size:f.shadows,around:h}):null;function E(){let U=i.clientWidth||300,G=i.clientHeight||300;m.setSize(U,G),g&&(g.setPixelRatio(m.getPixelRatio()),g.setSize(U,G)),v.aspect=U/G,v.updateProjectionMatrix()}let g=null;r&&(g=new _c(m,new je(1,1,{type:en,samples:f.samples})),g.addPass(new Mc(M,v)),g.addPass(new Mr(new Wt(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),g.addPass(new vc)),E();function w(U){if(p=U,f=hu[p],m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),y.shadow.map?.dispose(),y.shadow.map=null,f.shadows?y.shadow.mapSize.set(f.shadows,f.shadows):m.shadowMap.enabled&&(m.shadowMap.enabled=!1,M.traverse(G=>{G.material&&(G.material.needsUpdate=!0)})),g)for(let G of[g.renderTarget1,g.renderTarget2])G.samples=f.samples,G.dispose();E()}let R=new H,T=new H,D=new zn,N=new H,V=new oe,A=new H,k=1,O="",Z=[0,0],z=()=>{let U=0;return M.traverse(G=>{(G.isMesh||G.isLine||G.isPoints)&&!G.userData.backdrop&&(U+=1+(G.isInstancedMesh?G.count:0)+(G.geometry&&G.geometry.attributes.position?G.geometry.attributes.position.count:0))}),U},Q=o?0:.02,K=o?1:.98,$=U=>{U.sort((dt,pt)=>dt-pt);let G=U.length;return(U[Math.floor(G*Q)]+U[Math.min(G-1,Math.floor(G*K))])/2};function q(){M.updateMatrixWorld(!0);let U=[];return M.traverse(G=>{if(!(!(G.isMesh||G.isLine||G.isPoints)||G.userData.backdrop)){if(G.isInstancedMesh)for(let dt=0;dt<G.count;dt++)G.getMatrixAt(dt,V),U.push(N.setFromMatrixPosition(V).applyMatrix4(G.matrixWorld).clone());else if(D.makeEmpty().expandByObject(G),!D.isEmpty())for(let dt=0;dt<8;dt++)U.push(A.set(dt&1?D.max.x:D.min.x,dt&2?D.max.y:D.min.y,dt&4?D.max.z:D.min.z).clone())}}),U.filter(G=>Number.isFinite(G.x+G.y+G.z))}function Y({dist:U,yaw:G,pitch:dt,long:pt=!1,room:Mt,fill:At=.92,also:Ft=[],keep:Ot=[]}){let bt=q().concat(Ft.map(b=>new H(b[0],b[1],b[2])));if(O=z(),Z=[0,0],k=1,!bt.length)return R.set(0,0,0),0;R.set($(bt.map(b=>b.x)),$(bt.map(b=>b.y)),$(bt.map(b=>b.z)));let at=m.domElement.clientWidth||1,Et=m.domElement.clientHeight||1,Rt=Mt?Mt.top:0,Tt=Mt?Mt.bottom:Et,Lt=Math.max(.3*Et,Tt-Rt),J=Math.sin(G),St=Math.cos(G),Nt=Math.sin(dt),Jt=Math.cos(dt),jt=bt.concat(Ot.map(b=>new H(b[0],b[1],b[2]))).map(b=>{let B=b.x-R.x,X=b.y-R.y,nt=b.z-R.z;return[B*J*Jt+X*Nt+nt*St*Jt,B*St-nt*J,-B*J*Nt+X*Jt-nt*St*Nt]}),tt=pt?op:ta,ue=Math.tan(tt*Math.PI/360),$t=Math.tan(ta*Math.PI/360)/ue,ce=b=>{let B=b.slice(bt.length),X=b.slice(0,bt.length).sort((ct,Vt)=>ct-Vt),nt=X[Math.floor(X.length*Q)],lt=X[Math.min(X.length-1,Math.floor(X.length*K))],[ht,st]=X[X.length-1]-X[0]<=(lt-nt)*XM?[X[0],X[X.length-1]]:[nt,lt];return[Math.min(ht,...B),Math.max(st,...B)]},L=b=>{let B=b*$t,X=[],nt=[];for(let[lt,ht,st]of jt){let ct=B-lt;if(ct<=v.near)return null;X.push(ht/(ct*ue*(at/Et))),nt.push(st/(ct*ue))}return{x:ce(X),y:ce(nt)}},wt=b=>!!b&&b.x[1]-b.x[0]<=2*At&&b.y[1]-b.y[0]<=2*At*Lt/Et,mt=0,it=1;for(;!wt(L(it))&&it<1e7;)it*=2;for(let b=0;b<30;b++){let B=(mt+it)/2;wt(L(B))?it=B:mt=B}let P=L(it);return P?(S?.cover(R,bt),k=it/U,Z=[(P.x[0]+P.x[1])/2*(at/2),(1-(P.y[0]+P.y[1])/2)/2*Et-(Rt+Lt/2)],(P.x[1]-P.x[0])/2*((P.y[1]-P.y[0])/2)*(Et/Lt)):0}let j=null;return{kinds:uu,material:(U,G)=>uu[U](G),contact:rp,get quality(){return p},renderer:m,scene:M,camera:v,resize:E,canvas:m.domElement,fit:Y,changed:()=>z()!==O,centre:R,extent(){v.updateMatrixWorld();let U=m.domElement.clientWidth,G=m.domElement.clientHeight,dt=[],pt=[];for(let at of q())at.applyMatrix4(v.matrixWorldInverse),!(-at.z<=v.near)&&(at.applyMatrix4(v.projectionMatrix),dt.push((at.x+1)/2*U),pt.push((1-at.y)/2*G));if(!dt.length)return null;let Mt=(at,Et)=>(at.sort((Rt,Tt)=>Rt-Tt),[at[Math.floor(at.length*Q)],at[Math.min(at.length-1,Math.floor(at.length*K))]].map(Rt=>Math.max(0,Math.min(Et,Rt)))),[At,Ft]=Mt(dt,U),[Ot,bt]=Mt(pt,G);return{left:At,top:Ot,right:Ft,bottom:bt,width:U,height:G}},orbit(U,G,dt,pt,Mt=!1){let At=k,Ft=dt*At,Ot=Mt?op:ta,bt=Ft*(Math.tan(ta*Math.PI/360)/Math.tan(Ot*Math.PI/360)),at=bt-Ft,Et=Math.max(400,bt*3),Rt=m.domElement.clientWidth||1,Tt=m.domElement.clientHeight||1,Lt=v.view;(v.fov!==Ot||v.far!==Et||!Lt||Lt.offsetX!==Z[0]||Lt.offsetY!==Z[1]||Lt.fullWidth!==Rt||Lt.fullHeight!==Tt)&&(v.fov=Ot,v.far=Et,v.setViewOffset(Rt,Tt,Z[0],Z[1],Rt,Tt));let J=pt?(T.set(R.x+pt.x*Ft,R.y,R.z+pt.z*Ft),T):R;e&&(M.fog.near=e[0]*At+at,M.fog.far=e[1]*At+at),v.position.set(J.x+Math.sin(U)*Math.cos(G)*bt,J.y+Math.sin(G)*bt,J.z+Math.cos(U)*Math.cos(G)*bt),v.lookAt(J),j&&j.position.copy(v.position),v.updateMatrixWorld()},sky({top:U,haze:G,stars:dt=0,starColor:pt="#ffffff"}){j&&(M.remove(j),j.traverse(Rt=>{Rt.geometry&&(Rt.geometry.dispose(),Rt.material.dispose())}));let Mt=300,At=new Se(Mt,24,16),Ft=At.getAttribute("position"),Ot=[],bt=new Gt(G),at=new Gt(U),Et=new Gt;for(let Rt=0;Rt<Ft.count;Rt++){let Tt=Math.max(0,Math.min(1,Ft.getY(Rt)/Mt/.5));Et.copy(bt).lerp(at,Tt*Tt*(3-2*Tt)),Ot.push(Et.r,Et.g,Et.b)}if(At.setAttribute("color",new te(Ot,3)),j=new le(At,new Te({vertexColors:!0,side:He,fog:!1,depthTest:!1,depthWrite:!1})),j.renderOrder=-10,j.frustumCulled=!1,j.userData.backdrop=!0,dt>0){let Rt=[];for(let Lt=0;Lt<dt;Lt++){let J=Lt*2654435761%6283/1e3,St=.12+Lt*40503%1e3/1e3*.85,Nt=Math.sqrt(1-St*St);Rt.push(Math.cos(J)*Nt*Mt*.98,St*Mt*.98,Math.sin(J)*Nt*Mt*.98)}let Tt=new gs(new ye().setAttribute("position",new te(Rt,3)),new ji({color:pt,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Tt.renderOrder=-9,Tt.frustumCulled=!1,Tt.userData.backdrop=!0,j.add(Tt)}M.add(j),j.position.copy(v.position),m.setClearColor(bt),e&&M.fog.color.copy(bt)},render(){let U=x&&p!=="plain",G=U?u():0;if(g&&M.children.some(pt=>pt.isMesh||pt.isPoints||pt.isLine||pt.isGroup)?g.render():m.render(M,v),!U||(m.getContext().finish(),_.push(u()-G),_.length<20))return;let dt=np(p,_);dt===p?x=!1:(_.length=0,w(dt),this.render())},cost(){let U=m.info;U.autoReset=!1,U.reset();let G=performance.now();this.render(),m.getContext().finish();let dt={calls:U.render.calls,triangles:U.render.triangles,ms:performance.now()-G};return U.autoReset=!0,dt},snapshot(){return this.render(),m.domElement.toDataURL("image/png")},dispose(){M.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose(),U.isInstancedMesh&&U.dispose()}),g&&g.dispose(),S?.dispose(),m.dispose(),m.domElement.remove()}}}function ap(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:c,onClick:h,onHover:d}){let u=i.canvas,p={yaw:t,pitch:e,dist:n,x:0,z:0},f=new Map,_=1.55,x=.75,m=l?{pitch:e,yaw:t}:{pitch:_,yaw:0},M={pitch:e},v=!1,y=!l,S=!1,E=null,g=0;u.style.touchAction="none";let w=A=>Math.max(s,Math.min(r,A)),R=A=>Math.max(o,Math.min(a,A)),T=A=>Math.max(-.7,Math.min(.7,A)),D=(A,k)=>{let O=2*Math.tan(25*Math.PI/180)/(u.clientHeight||300);p.x=T(p.x-(Math.cos(p.yaw)*A+Math.sin(p.yaw)*k)*O),p.z=T(p.z+(Math.sin(p.yaw)*A-Math.cos(p.yaw)*k)*O)},N=()=>{let[A,k]=[...f.values()];return Math.hypot(A.x-k.x,A.y-k.y)},V={pointerdown(A){f.set(A.pointerId,{x:A.clientX,y:A.clientY});try{u.setPointerCapture(A.pointerId)}catch{}f.size===1?(S=!1,E={x:A.clientX,y:A.clientY}):(S=!0,g=N())},pointermove(A){let k=f.get(A.pointerId);if(!k){A.pointerType==="mouse"&&d&&d(A.clientX,A.clientY);return}let O=A.clientX-k.x,Z=A.clientY-k.y;if(k.x=A.clientX,k.y=A.clientY,f.size===2){let z=N();g>0&&z>0&&(p.dist=w(p.dist*g/z),v=!0,c()),g=z;return}!S&&Math.abs(A.clientX-E.x)+Math.abs(A.clientY-E.y)>4&&(S=!0),S&&(v=!0,y?(p.yaw-=O*.008,p.pitch=R(p.pitch+Z*.008)):D(O,Z),c())},pointerup(A){f.delete(A.pointerId)&&!S&&!f.size&&h&&h(A.clientX,A.clientY)},pointercancel(A){f.delete(A.pointerId)},wheel(A){A.preventDefault(),v=!0,p.dist=w(p.dist*(1+Math.sign(A.deltaY)*.08)),c()}};for(let[A,k]of Object.entries(V))u.addEventListener(A,k,{passive:A!=="wheel"});return{get yaw(){return p.yaw},get pitch(){return p.pitch},get dist(){return p.dist},get x(){return p.x},get z(){return p.z},rest:()=>y?{yaw:t,pitch:l?R(x):M.pitch,long:!1}:{...m,long:!l},open(A){M.pitch=A==null?e:R(A),!v&&y&&!l&&(p.pitch=M.pitch)},set(A){Object.assign(p,A),p.dist=w(p.dist),p.pitch=y?R(p.pitch):m.pitch,p.x=T(p.x),p.z=T(p.z),c()},get tilted(){return y},tilt(A=!y){return y=!!A,y?l?p.pitch=R(x):(v=!1,Object.assign(p,{yaw:t,pitch:M.pitch,x:0,z:0})):Object.assign(p,m),c(),y},apply(){i.orbit(p.yaw,p.pitch,p.dist,p,!l&&!y)},dispose(){for(let[A,k]of Object.entries(V))u.removeEventListener(A,k)}}}var ea=new H;function vr(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;ea.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-ea.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return ea.applyMatrix4(e.projectionMatrix),{x:(ea.x+1)/2*n,y:(1-ea.y)/2*s,depth:r,px:o/r}}function lp(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,c=null,h=1/0;for(let d of t){let u=vr(i,d.at);if(!u)continue;let p=Math.hypot(u.x-e,u.y-n),f=d.r*u.px;p<=f&&d.under?u.depth<l&&(l=u.depth,a=d.key):p<=f?u.depth<o&&(o=u.depth,r=d.key):p-f<=s&&p-f<h&&(h=p-f,c=d.key)}return r||a||c}var na=(i,t)=>(Object.assign(i.style,t),i),JM=30,jM=7,qM=4,QM=500;function du(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(N,V,A)=>{let k=document.createElement(N);return na(k,V),(A||r).appendChild(k),k},r=na(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let c=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});c.className="vgv-insights";let h=s("div",{display:"none",justifyContent:"center"},o);h.className="vgv-chip";let d=s("div",{position:"absolute",inset:"0"});d.className="vgv-labels";let u=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});u.className="vgv-rings";let p=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});p.className="vgv-controls";let f=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});f.className="vgv-tip",r.appendChild(c);let _=40,x=24;function m(N,{label:V,title:A,run:k,off:O},Z){let z=s("button",Object.assign({pointerEvents:O?"none":"auto",cursor:"pointer",minHeight:_+"px",height:"auto",minWidth:_+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:O?"0.35":"1",lineHeight:"1.2"},Z||{}),N);return z.type="button",z.textContent=V,z.disabled=!!O,A&&(z.title=A,z.setAttribute("aria-label",A)),z.addEventListener("click",Q=>{Q.stopPropagation(),k()}),z}let M=N=>{let V=N.canvas.getBoundingClientRect(),A=r.getBoundingClientRect();return{x:V.left-A.left,y:V.top-A.top}},v=null,y=[],S=null,E=!1,g={},w=null,R=[],T=()=>{let N=l.querySelector(".vgv-mark");if(N&&N.remove(),!w)return;let V=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);V.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},V),V.append(w)},D=()=>{if(c.style.display=S&&E?"flex":"none",c.replaceChildren(),!(!S||!E)){if(S.plain){let N=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},c);N.textContent=S.plain}S.about&&(s("div",{color:t.fg,lineHeight:"1.35"},c).textContent=S.about);for(let N of S.insights||[]){let V=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},c);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},V).textContent=N.text;let A=[...N.run?[{label:N.label||"Show",title:N.title||N.label||"Show",run:N.run}]:[],...N.extra||[]];for(let k of A)m(V,k,{minHeight:_+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(N){a.textContent=N||""},explain(N){S=N||null,l.replaceChildren();for(let V of S&&S.legend||[]){let A=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:V.color,display:"inline-block",flex:"none"},A),s("span",{},A).textContent=V.text}S||(E=!1),T(),D(),this.controls(g)},card(N){E=!!N&&!!S,D(),this.controls(g)},mark(N){w=N||null,T()},rings(N,V){for(;R.length<N.length;){let z=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},u);R.push(z)}let A=M(V),k=N.length>JM,O=i.clientWidth<QM?qM:jM,Z=l.querySelector(".vgv-mark i");Z&&(Z.style.background=k?t.warn:""),R.forEach((z,Q)=>{let K=N[Q],$=K&&vr(V,K.at);if(!$){z.style.display="none";return}$.x+=A.x,$.y+=A.y;let q=Math.max(4,Math.min(24,K.r*$.px))+4,Y=k?O:2*q+(K.n>1?8:0);k&&($.x+=(q-4)*.7,$.y-=(q-4)*.7),na(z,{display:"",width:Y+"px",height:Y+"px",border:`2px solid ${t.warn}`,background:k?t.warn:"",boxShadow:K.n>1&&!k?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round($.x-Y/2)}px, ${Math.round($.y-Y/2)}px)`})})},controls(N={}){g=N;let{at:V="bottom",lines:A=[],buttons:k=[]}=N,O=S&&V==="bottom"?[...k,{label:E?"Close":"Insights",title:E?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{E=!E,D(),this.controls(g)}}]:k;if(p.replaceChildren(),na(p,V==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),A.forEach((Z,z)=>{s("div",{textAlign:"center",textShadow:e,color:z||V!=="centre"?t.muted:t.fg,fontWeight:z||V!=="centre"?"400":"600",fontSize:z||V!=="centre"?"13px":"14px"},p).textContent=Z}),O.length){let Z=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},p);O.forEach(z=>m(Z,z,z.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(N,V){h.replaceChildren(),h.style.display=N?"flex":"none",N&&m(h,{label:`${N}  \u2715`,title:`${N}. Clear`,run:V},{borderRadius:"18px",fontWeight:"400"})},labels(N){d.replaceChildren(),y=N.map(V=>{let A={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:V.color||t.fg,textShadow:e,font:`${V.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},k=V.run?m(d,{label:V.text,title:V.title,run:V.run},Object.assign(A,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",A,d);return V.run||(k.textContent=V.text),{l:V,n:k,w:k.offsetWidth,h:k.offsetHeight}})},tip(N,V,A){f.style.display=N?"block":"none",N&&(f.textContent=N,na(f,{left:Math.max(4,Math.min(r.clientWidth-264,V+14))+"px",top:Math.max(4,A+16)+"px"}))},room(N){let V=M(N),A=N.canvas.clientHeight,k=p.firstElementChild,O=k&&g.at!=="centre"?p.offsetTop+k.offsetTop-V.y:A;return{top:Math.max(0,o.offsetTop+o.offsetHeight-V.y),bottom:Math.min(A,O)}},under(N){v=N},place(N){let V=r.clientWidth,A=r.clientHeight,k=[],O=M(N);for(let{l:Z,n:z,w:Q,h:K}of y){let $=vr(N,Z.at);$&&($.x+=O.x,$.y+=O.y);let q=!!$&&$.x>-Q&&$.x<V+Q&&$.y>-K&&$.y<A+K,Y=0,j=0;if(q){Y=Math.max(6,Math.min(V-Q-6,Z.side==="right"?$.x+(Z.dx||0):$.x-Q/2)),j=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(A-110,$.y+(Z.dy||0)-K/2));let U=()=>k.find(G=>Y<G[0]+G[2]&&Y+Q>G[0]&&j<G[1]+G[3]&&j+K>G[1]);for(let G=0,dt=U();Z.stack&&dt&&G<3;G++,dt=U())j=dt[1]+dt[3]+2;q=!U()}z.style.display=q?"":"none",q&&(z.style.transform=`translate(${Math.round(Y)}px, ${Math.round(j)}px)`,k.push([Y,j,Q,K])),Z.run&&(z.style.pointerEvents=q&&v&&v.x+O.x>=Y&&v.x+O.x<=Y+Q&&v.y+O.y>=j&&v.y+O.y<=j+K?"none":"auto")}},dispose(){r.remove()}}}function is(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function KM(i,t,e){let n=du(i,e.theme),s=e.onAction||(()=>{}),r=is(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function cp(i,t,e){let n,s=typeof t.stage=="function"?t.stage(e.inputs):t.stage;try{n=bc(i,e.theme,{...s,quality:e.inputs?.quality||null})}catch(T){return console.warn("vault-graph-views: no 3D graphics:",T.message),KM(i,t,e)}let r=du(i,e.theme),o=0,a=!1,l=null,c=new Map,h=!1,d=0,u=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{h=!0}),n.canvas.addEventListener("pointerleave",()=>{h=!1});let p=()=>r.rings(c.size?g.targets().filter(T=>T.key.kind==="note"&&c.has(T.key.id)).map(T=>({at:T.at,r:T.r,n:c.get(T.key.id)})):[],n),f=null,_=()=>{let T=r.room(n);return!f||Math.abs(T.top-f.top)>12||Math.abs(T.bottom-f.bottom)>12},x=()=>{(n.changed()||_())&&R(),S.apply(),g.frame&&g.frame(),r.place(n),p()},m=()=>{if(o=0,!a){if(u){let T=performance.now(),D=Math.min(.1,(T-d)/1e3);d=T,g.tick&&g.tick(T/1e3,D),t.drift&&!h&&S.tilted&&S.set({yaw:S.yaw+D*t.drift})}x(),n.render(),u&&M()}},M=()=>{!o&&!a&&(o=requestAnimationFrame(m))},v=(T,D)=>{let N=n.canvas.getBoundingClientRect();return S.apply(),lp(n,g.targets(),T-N.left,D-N.top)},y=()=>{r.tip(null),r.under(null),l=null},S=ap(n,{...t.home,onChange:M,onClick(T,D){let N=v(T,D);N&&(g.click(N),y(),M())},onHover(T,D){let N=v(T,D),V=n.canvas.getBoundingClientRect();n.canvas.style.cursor=N?"pointer":"",r.tip(N&&N.tip?N.tip:null,T-V.left,D-V.top),r.under(N?{x:T-V.left,y:D-V.top}:null),M(),(N&&N.kind+N.id)!==(l&&l.kind+l.id)&&(l=N,g.hover&&(g.hover(N),M()))}}),E=()=>{S.tilt(),g.relabel&&g.relabel(),R(),e.onTilt&&e.onTilt(S.tilted)},g=t.build({stage:n,frame:r,orbit:S,invalidate:M,lift:E,...e}),w=T=>n.fit({...T,dist:t.home&&t.home.dist||48,room:r.room(n),fill:t.home&&t.home.fill,also:g.framing&&g.framing(),keep:g.keep&&g.keep()}),R=()=>{S.open(null);let T=S.rest();if(S.tilted&&!T.long&&(n.camera.aspect||1)<.85){let D=[0,.2,.4].map(A=>({...T,pitch:Math.min(t.home&&t.home.maxPitch||1.4,T.pitch+A)})),N=D.map(w),V=0;for(let A=1;A<N.length;A++)N[A]>N[V]*1.12&&(V=A);S.open(D[V].pitch)}w(S.rest()),f=r.room(n)};return R(),M(),{view:t.id,resize(){n.resize(),R(),M()},fits:()=>!g.fits||g.fits(n.camera.aspect||1),keyAt:v,noteAt(T,D){let N=v(T,D);return N&&N.kind==="note"?N.id:null},pageAt(T){S.apply();let D=vr(n,T),N=n.canvas.getBoundingClientRect();return D&&{x:D.x+N.left,y:D.y+N.top}},mark(T,D){c=T instanceof Map?T:new Map(Object.entries(T||{})),r.mark(c.size?D||"needs attention":null),M()},update(T){g.update(T||{}),y(),R(),M()},stat:()=>g.stat(),today:()=>g.today?g.today():null,turn(T){return T&&S.set(T),{yaw:S.yaw,pitch:S.pitch,dist:S.dist}},snapshot(){return x(),n.snapshot()},extent(){return x(),n.extent()},cost(){return x(),n.cost()},tilt(T){return T!==void 0&&!!T!==S.tilted&&(S.tilt(T),g.relabel&&g.relabel(),R(),M()),S.tilted},api:g.api||{},dispose(){a=!0,cancelAnimationFrame(o),S.dispose(),g.dispose&&g.dispose(),r.dispose(),n.dispose()}}}var hp={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var qe=i=>!!(i.person||i.ghost||i.moc);function ln(i){let t=i.filter(s=>!qe(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var Ve=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},br=i=>{let t=Math.max(1,...i.filter(e=>!qe(e)).map(e=>e.recent||0));return e=>qe(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},ss=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!qe(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var cn={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function up(i,t,e,n){let s=new Float64Array(t*12),r=(M,v)=>M[0]*v[0]+M[1]*v[1]+M[2]*v[2],o=(M,v)=>[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]],a=M=>{let v=Math.hypot(M[0],M[1],M[2])||1;return[M[0]/v,M[1]/v,M[2]/v]},l=(M,v,y)=>{let S=Math.cos(y),E=Math.sin(y);return[M.map((g,w)=>S*g+E*v[w]),v.map((g,w)=>S*g-E*M[w])]},c=i.o.slice(),h=a(i.z),d=a(i.x),u=o(h,d),p=0,f=null,_=null,x=0,m=0;if(n){let M=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+M*M)),m=x*M;let v=n.axis,y=r(v,h);_=a([v[0]-y*h[0],v[1]-y*h[1],v[2]-y*h[2]]),f=o(_,h)}for(let M=0;M<t;M++){let v=i.phase+M*e.turn,y=Math.cos(v),S=Math.sin(v),E=M*12;for(let g=0;g<3;g++)s[E+g]=c[g],s[E+3+g]=y*d[g]+S*u[g],s[E+6+g]=y*u[g]-S*d[g],s[E+9+g]=h[g];if(n&&p>=n.lead){let g=Math.min(1,(p-n.lead)/(n.ease||1)+1e-9),w=g*g*(3-2*g);[h,f]=l(h,f,x*w*e.rise),[f,_]=l(f,_,m*w*e.rise),h=a(h);let R=r(d,h);d=a([d[0]-R*h[0],d[1]-R*h[1],d[2]-R*h[2]]),u=o(h,d)}for(let g=0;g<3;g++)c[g]+=h[g]*e.rise;p+=e.rise}return s}var fu=null;function ia(){if(fu)return fu;let i=hp,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let y=0;y<e*3;y++)n[y]=t.charCodeAt(y)*i.q+i.lo[y%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((y,S)=>y.forEach(([E,g])=>{for(let w=0;w<g;w++,l++)s[l]=S+1,r[l]=E})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let y=0;y<e;y++)i.flank.forEach(([S,E],g)=>{(s[y]===2&&r[y]===S||s[y]===3&&r[y]===E)&&(o[y]=g)});let c=12,h=new Map,d=y=>`${Math.floor(n[y*3]/c)},${Math.floor(n[y*3+1]/c)},${Math.floor(n[y*3+2]/c)}`,u=new Uint16Array(e);for(let y=0;y<e;y++){let S=d(y);h.has(S)||h.set(S,[]),h.get(S).push(y)}for(let y=0;y<e;y++){let S=n[y*3],E=n[y*3+1],g=n[y*3+2],w=Math.floor(S/c),R=Math.floor(E/c),T=Math.floor(g/c),D=0;for(let N=-1;N<=1;N++)for(let V=-1;V<=1;V++)for(let A=-1;A<=1;A++)for(let k of h.get(`${w+N},${R+V},${T+A}`)||[]){let O=n[k*3]-S,Z=n[k*3+1]-E,z=n[k*3+2]-g;O*O+Z*Z+z*z<c*c&&D++}u[y]=D}let p=Array.from(u).sort((y,S)=>y-S),f=p[Math.floor(e*.08)],_=p[Math.floor(e*.97)];for(let y=0;y<e;y++)a[y]=1-.72*Math.max(0,Math.min(1,(u[y]-f)/Math.max(1,_-f)));let x=y=>{let S=[0,0,0],E=0;for(let g=0;g<e;g++)y(g)&&(S[0]+=n[g*3],S[1]+=n[g*3+1],S[2]+=n[g*3+2],E++);return S.map(g=>g/(E||1))},m=(y,S)=>{let E=-1,g=-1/0;for(let w=0;w<e;w++)if(y(w)){let R=S(w);R>g&&(g=R,E=w)}return[n[E*3],n[E*3+1],n[E*3+2]]},M=i.pair.map(([y,S,E,g,w])=>({x:y,y:S,z:E,strand:g,base:w,r:cn.ATOM})),v=[];for(let y of[0,1])for(let S of[0,1]){let E=M.filter(w=>w.strand===y&&w.base===S),g=w=>E.reduce((R,T)=>R+T[w],0)/E.length;v.push({x:g("x"),y:g("y"),z:g("z"),strand:y,base:S,r:S?3.3:3.6})}return fu={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:M,beads:v,base:[cn.PROTEIN,cn.RNA,cn.TARGET,cn.OTHER],flankAt:i.flank.map((y,S)=>x(E=>o[E]===S)),held:x(y=>s[y]===1&&r[y]<=i.spacer+1||s[y]===2&&r[y]>30-i.spacer),labels:{protein:m(y=>s[y]===0,y=>-n[y*3+1]),rna:m(y=>s[y]===1,y=>Math.hypot(n[y*3],n[y*3+1],n[y*3+2]))}}}function dp(i,t,e){let n=ia(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(y=>!qe(y)&&(!r||r.has(y.id))).sort((y,S)=>y.id<S.id?-1:y.id>S.id?1:0),l=new Set(a.map(y=>y.id));t&&t.notes.forEach(y=>{l.has(y.path)&&o.set(y.path,y.hits?"hit":"near")});let c=a.filter(y=>o.get(y.id)==="hit"),h=c.find(y=>y.id===e)||c[0]||null,d=h?a.indexOf(h):a.length>>1,u=a.slice(h?d+1:d),p=u.slice(0,s.flank.length).map(y=>y.id),f=u.slice(s.flank.length).map(y=>y.id),_=a.slice(0,d).reverse().map(y=>y.id),x=up(s.tails.near,f.length,s.step,{...cn.COIL,axis:cn.NEAR_AXIS}),m=up(s.tails.far,_.length,s.step,{...cn.COIL,axis:cn.FAR_AXIS}),M=new Map,v=new Map;return h&&(M.set(h.id,n.held),v.set(h.id,"held")),p.forEach((y,S)=>{M.set(y,n.flankAt[S]),v.set(y,"flank")}),[[f,x,"near"],[_,m,"far"]].forEach(([y,S,E])=>y.forEach((g,w)=>{M.set(g,[S[w*12],S[w*12+1],S[w*12+2]]),v.set(g,E)})),{pos:M,where:v,all:a,hits:o,sites:c,site:h?h.id:null,flankIds:p,nearIds:f,farIds:_,near:x,far:m,scan:t||null}}var $M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ut=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,re=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,ri=i=>{let[,t,e]=i.split("-");return`${$M[+t-1]} ${+e}`},Sc=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var sa=cn.SCALE,pu=28,t1=.3,Sr=i=>[i[0]*sa,-i[1]*sa,-i[2]*sa];function mu(i,t,e){let n=new Je,s=new de(t,e,i.n),r=new oe,o=new Gt;for(let a=0;a<i.n;a++){r.makeScale(cn.ATOM,cn.ATOM,cn.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],on).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(sa),n.add(s),{root:n,mesh:s}}var fp={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=ia(),l=new Map(e.nodes.map(q=>[q.id,q])),c=q=>l.get(q)?l.get(q).name:q,h=new An(1,1),d=new _s,{root:u,mesh:p}=mu(a,h,d);i.scene.add(u);let f=new oe,_=new Gt,x=(q,Y)=>_.setRGB(q[0],q[1],q[2],on).multiplyScalar(Y),m=null,M=null,v=[],y={atoms:0,pairs:0,fine:0,beads:0},S=n.scan||null,E=n.selected||null,g=null,w=null,R=q=>{let Y=M.hits.get(q);return Y==="hit"?cn.HIT:Y==="near"?cn.NEAR:null},T=q=>w&&!w.has(q)?t1:1;function D(){for(let q=0;q<a.n;q++){let Y=a.flank[q]>=0?M.flankIds[a.flank[q]]:null,j=Y?R(Y):null;p.setColorAt(q,x(j||a.base[a.kind[q]],a.shade[q]*(Y?T(Y):1)))}p.instanceColor.needsUpdate=!0}function N(){m&&(u.remove(m),m.dispose());let q=[M.nearIds,M.farIds].reduce((j,U)=>j+Math.min(U.length,pu)*a.pair.length+Math.max(0,U.length-pu)*a.beads.length,0);m=new de(h,d,Math.max(q,1)),m.count=q;let Y=0;y={atoms:a.n,pairs:M.nearIds.length+M.farIds.length,fine:0,beads:0},[[M.nearIds,M.near,!0],[M.farIds,M.far,!1]].forEach(([j,U,G])=>j.forEach((dt,pt)=>{let Mt=pt<pu,At=pt*12,Ft=R(dt),Ot=T(dt);Mt?y.fine++:y.beads++;for(let bt of Mt?a.pair:a.beads){f.makeScale(bt.r,bt.r,bt.r).setPosition(U[At]+U[At+3]*bt.x+U[At+6]*bt.y+U[At+9]*bt.z,U[At+1]+U[At+4]*bt.x+U[At+7]*bt.y+U[At+10]*bt.z,U[At+2]+U[At+5]*bt.x+U[At+8]*bt.y+U[At+11]*bt.z),m.setMatrixAt(Y,f);let at=bt.strand===0===G?cn.OTHER:cn.TARGET;m.setColorAt(Y++,x(Ft&&(bt.base||!Mt)?Ft:at,(bt.base?.78:1)*Ot))}})),y.atoms+=Y,u.add(m)}let V=()=>{if(!S)return`${Ut(M.all.length,"note")} \xB7 no guide`;let q=`\u201C${S.guide}\u201D${S.where?" "+S.where:""}`,Y=[...M.hits.values()].filter(j=>j==="near").length;return M.sites.length?`${q}: exact in ${Ut(M.sites.length,"note")} of ${M.all.length}${Y?` \xB7 look-alikes in ${Y}`:""}`:`${q}: no match in ${Ut(M.all.length,"note")}`},A={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},k=()=>M.sites.findIndex(q=>q.id===M.site);function O(q){let Y=M.sites.length;Y&&(g=M.sites[(k()+q+Y)%Y].id,K(),o())}function Z(q){M.hits.get(q)==="hit"&&(g=q,K(),o())}function z(){t.stat(V());let q=[{text:"Cas9 protein",at:Sr(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:S?`RNA \xB7 ${re(S.guide,24)}`:"RNA",at:Sr(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:Sr(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:M.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!M.sites.length)return r("guide-scan");w=new Set(M.sites.map(j=>j.id)),Q(),o()}}],Y=M.site||(E&&M.pos.has(E)?E:null);if(Y&&q.unshift({text:re(c(Y),34),at:Sr(M.pos.get(Y)),strong:!0,dy:30,run:()=>s(Y),title:`Open ${c(Y)}`}),t.labels(q),t.chip(w?`Exact matches of \u201C${re(S.guide,24)}\u201D`:null,()=>{w=null,Q(),o()}),!S)t.controls({lines:[`${Ut(M.all.length,"note")}, a base pair each. No guide yet.`],buttons:[A]});else if(!M.sites.length)t.controls({lines:[`No \u201C${re(S.guide,24)}\u201D in these ${Ut(M.all.length,"note")}.`],buttons:[A]});else{let j=M.sites.length===1;t.controls({lines:[`Site ${k()+1} of ${M.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:j,run:()=>O(-1)},{label:c(M.site),title:`Open ${c(M.site)}`,wide:!0,run:()=>s(M.site)},{label:"\u203A",title:"Next site",off:j,run:()=>O(1)}]})}}function Q(){D(),N(),z()}function K(){M=dp(e.nodes,S,g),w&&!M.sites.length&&(w=null),v=[];for(let[q,Y]of M.pos){let j=M.where.get(q);v.push({at:Sr(Y),r:(j==="held"?14:j==="flank"?6:7)*sa,key:{kind:"note",id:q,tip:c(q)}})}Q()}function $(){E&&M.hits.get(E)==="hit"&&M.site!==E?(g=E,K()):g=M.site}return K(),$(),{targets:()=>v,click(q){E=q.id,M.hits.get(q.id)==="hit"?(g=q.id,K()):z(),s(q.id)},update(q){"scan"in q&&(S=q.scan||null,w=null),"selected"in q&&(E=q.selected||null),K(),$()},stat:V,today(){if(!M.site)return null;let q=M.sites.length;return{text:`Cas9 is on ${c(M.site)}: site ${k()+1} of ${q} for \u201C${S.guide}\u201D`,label:q>1?"Next site":"Open it",run:()=>q>1?O(1):s(M.site)}},api:{layout:()=>M,drew:()=>y,at:q=>M.pos.has(q)?Sr(M.pos.get(q)):null,step:O,go:Z,highlighted:()=>w?[...w]:null}}}};var e1=new H(0,1,0),gu=new H,wc=new H,pp=new H,n1=new H,mp=new Ze,i1=new Gt;function Ts(i,t,e,n){gu.set(t[0],t[1],t[2]),wc.set(e[0],e[1],e[2]).sub(gu);let s=wc.length()||1e-6;return pp.copy(gu).addScaledVector(wc,.5),mp.setFromUnitVectors(e1,wc.multiplyScalar(1/s)),i.compose(pp,mp,n1.set(n,s,n))}function Ln(i,t,e,n){let s=new de(i,t,Math.max(1,e.length)),r=new oe;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,i1.set(l))}),s}var xu=null;function s1(){if(xu||typeof document>"u")return xu;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),xu=new $n(i)}function De(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new ye().setAttribute("position",new te(new Float32Array(Math.max(1,i)*3),3)),o=new gs(r,new ji({color:n,size:e*2,map:s1(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:ni,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let c=r.getAttribute("position");for(let h=0;h<i;h++){let d=t(h,l);c.setXYZ(h,d[0],d[1],d[2])}c.needsUpdate=!0};return a(0),{object:o,tick:a}}function Bi(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var ke=(i,t,e)=>"#"+new Gt(i).lerp(new Gt(t),e).getHexString();var Ec=18,gp=4,Tc="#facc15",xp="#7dd3fc",yp=10,r1=6,Ac=34,o1=6.5,a1=2.5,yu=12;function l1(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([m,M],v)=>{for(let y=m;y<=M&&y<t.n;y++)s[y]=v});let a=t.X.map(m=>[m[0]*Ec,m[1]*Ec,(m[2]||0)*Ec]),l=a.map(m=>[...m]),c=[],h=e?1:0,d=e?0:1,u=e?-1:1,p=0;n.forEach((m,M)=>{let v=l.map((w,R)=>R).filter(w=>s[w]===M),y=[0,1,2].map(w=>v.reduce((R,T)=>R+a[T][w]/v.length,0)),S=o1*Math.cbrt(v.length/(t.n/n.length)),E=Math.max(0,...v.map(w=>Math.hypot(...a[w].map((R,T)=>R-y[T])))),g=[0,0,0];g[h]=u*(p+S),g[d]=(M%2?-1:1)*S*(e?1.5:.3),g[2]=(M%2?1:-1)*S*.25,p+=2*S+a1,v.forEach((w,R)=>{let T=E>1e-9?a[w].map((D,N)=>(D-y[N])*(S/E)):[Math.cos(R*2.4)*S*.6,(R/v.length-.5)*S,Math.sin(R*2.4)*S*.6];l[w]=T.map((D,N)=>D+g[N])}),c.push({c:g,r:S})});let f=t.loops.map(m=>{let M=l[m.a],v=l[m.b],y=[0,1,2].map(S=>(M[S]+v[S])/2);return y[d]+=Math.hypot(...M.map((S,E)=>S-v[E]))*(e?.28:.42),y}),_=[...l,...t.loops.map((m,M)=>f[M].map((v,y)=>(v+(l[m.a][y]+l[m.b][y])/2)/2))],x=[0,1,2].map(m=>(Math.min(..._.map(M=>M[m]))+Math.max(..._.map(M=>M[m])))/2);for(let m of[...l,...f,...c.map(M=>M.c)])for(let M=0;M<3;M++)m[M]-=x[M];i.rows.forEach((m,M)=>{for(let v of new Set(m)){let y=i.ids[v];r.has(y)||r.set(y,[]),r.get(y).push(M)}});for(let[m,M]of r){let v=c.map((D,N)=>M.filter(V=>s[V]===N).length),y=v.lastIndexOf(Math.max(...v)),S=M.filter(D=>s[D]===y),E=[0,0,0],g=Ve(m),w=g%628/100,R=(g>>>10)%314/100-1.57,T=Ec*.07;for(let D of S)for(let N=0;N<3;N++)E[N]+=l[D][N]/S.length;o.set(m,[E[0]+Math.cos(w)*Math.cos(R)*T,E[1]+Math.sin(R)*T,E[2]+Math.sin(w)*Math.cos(R)*T])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:c,arcs:f}}function c1(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var _p={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:c}){let h=s.strand,d=r.fold,u=d.n;if(u<gp){let W=()=>`${Ut(u,"day")} of journals`;return t.stat(W()),t.controls({at:"centre",lines:[`Genome fold needs ${gp} days of journals that name notes.`,`${Ut(u,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:W,today:()=>null,api:{empty:!0}}}let p=(i.camera.aspect||1)<1,f=l1(h,d,p),_=new Map(s.nodes.map(W=>[W.id,W])),x=ln(s.nodes),m=[...f.notes.keys()].filter(W=>_.has(W)),M=new Map(m.map(W=>[W,x(_.get(W))])),v=W=>.12+.34*Math.sqrt(Math.max(0,M.get(W))),y=l.palette,S=W=>y[W%y.length],E=new oe,g=new Gt,w=W=>(i.scene.add(W),W),R=p,T=new sr(f.beads.map(W=>new H(...W)),!1,"centripetal");T.getPointAt=(W,Pt)=>T.getPoint(W,Pt),T.getTangentAt=(W,Pt)=>T.getTangent(W,Pt);let D=(u-1)*yu,N=10,V=new qi(T,D,.13,N),A=[];for(let W=0;W<=D;W++){let Pt=Math.min(Math.floor(W/yu),u-2),gt=f.domainOf[Pt],zt=f.domainOf[Pt+1],Bt=W/yu-Pt;g.set(S(Bt<.5?gt:zt)),gt!==zt&&g.lerp(new Gt(l.bg),.55*Math.sin(Math.PI*Bt));for(let Dt=0;Dt<=N;Dt++)A.push(g.r,g.g,g.b)}V.setAttribute("color",new te(A,3));let k=w(new le(V,new Le({vertexColors:!0,roughness:.4,metalness:.15}))),O=w(new de(new Se(1,20,14),new Le({roughness:.35,metalness:.15}),u)),Z=w(new de(new Se(1,16,12),new Le({roughness:.4}),Math.max(m.length,1)));Z.count=m.length,Z.frustumCulled=O.frustumCulled=!1;function z(W,Pt){let gt=[...new Set(h.rows[W].filter(Dt=>h.rows[Pt].includes(Dt)))].map(Dt=>h.ids[Dt]),zt=Sc(h.days[W],h.days[Pt]),Bt=`${ri(h.days[W])} and ${ri(h.days[Pt])}`;return{a:W,b:Pt,ids:gt,apart:zt,pair:Bt,tip:`${Bt}: ${Ut(gt.length,"note")} named on both, ${Ut(zt,"day")} apart`}}let Q=new Te({color:Tc,transparent:!0,opacity:.8}),K=new Se(.24,12,8),$=d.loops.map((W,Pt)=>{let gt=f.beads[W.a],zt=f.beads[W.b],Bt=new Ui(new H(...gt),new H(...f.arcs[Pt]),new H(...zt)),Dt=Bt.getPoint(.5),se=w(new le(new qi(Bt,32,.035+.015*Math.min(4,W.count),6),Q)),Ue=w(new le(K,Q));return Ue.position.copy(Dt),{...z(W.a,W.b),k:Pt,count:W.count,arc:Bt,body:se,dot:Ue,mid:[Dt.x,Dt.y,Dt.z]}}),q=[...$].sort((W,Pt)=>Pt.count-W.count||Pt.apart-W.apart||W.k-Pt.k),Y=new ys(1,1.18,40),j=W=>w(new le(Y,new Te({color:W,side:Ie,fog:!1}))),U=j(l.fg),G=j(l.accent);U.position.set(...f.beads[u-1]),U.scale.setScalar(.62);let dt=w(new fn(new ye,new tn({color:l.accent,transparent:!0,opacity:.7})));dt.frustumCulled=!1;let pt=Ac/u,Mt=W=>-Ac/2+(W+.5)*pt,At=(W,Pt)=>[Mt(W),0,Mt(Pt)],Ft=c1(h.rows),Ot=Ft.reduce((W,Pt)=>Math.max(W,Pt.count),1),bt=[...f.beads.map((W,Pt)=>({i:Pt,j:Pt})),...Ft.flatMap(W=>[{i:W.a,j:W.b,count:W.count},{i:W.b,j:W.a,count:W.count}])],at=new Set($.map(W=>`${W.a}-${W.b}`)),Et=w(new de(new Pe(pt*.88,.1,pt*.88),new Te({fog:!1,toneMapped:!1}),bt.length));Et.frustumCulled=!1;let Rt=[];d.domains.forEach(([W,Pt],gt)=>{let zt=Mt(W)-pt/2,Bt=Mt(Math.min(Pt,u-1))+pt/2,Dt=[zt,.1,zt,Bt,.1,zt,Bt,.1,zt,Bt,.1,Bt,Bt,.1,Bt,zt,.1,Bt,zt,.1,Bt,zt,.1,zt];Rt.push(w(new fn(new ye().setAttribute("position",new te(Dt,3)),new tn({color:S(gt),fog:!1}))))});let Tt=r.selected||null,Lt=null,J=null,St=!e.tilted,Nt=[],Jt=()=>Lt&&f.notes.has(Lt)?Lt:Tt&&f.notes.has(Tt)?Tt:null,jt=null;function tt(){let W=Jt();if(J)return $.filter(gt=>gt.a===J.a&&gt.b===J.b);let Pt=jt===null?[]:$.filter(gt=>gt.a===jt||gt.b===jt);return Pt.length?Pt:W?$.filter(gt=>gt.ids.includes(W)):q.slice(0,yp)}let ue=7,$t=De(ue,(W,Pt)=>T.getPoint(((Pt*5-W*.18)%u+u)%u/u).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ce=yp*2,L=De(ce,(W,Pt)=>{let gt=Nt.length,zt=W%Math.max(1,2*gt),Bt=Nt[zt%Math.max(1,gt)];return Bt?Bt.arc.getPoint((Pt*.12+(zt>=gt?.5:0)+zt%gt*.137)%1).toArray():f.beads[u-1]},{size:4,color:Tc,opacity:1}),wt=[$t,L],mt=0;for(let W of wt)w(W.object);i.sky({top:"#04060c",haze:"#0e121c"});let it=W=>_.get(W)?_.get(W).name:W,P=()=>`${Ut(u,"day")} \xB7 ${Ut(d.domains.length,"stretch","stretches")} \xB7 ${Ut(d.loops.length,"loop")}`,b=q[0]||null,B=[...m].sort((W,Pt)=>M.get(Pt)-M.get(W)).slice(0,R?4:r1),X=W=>W.filter(Pt=>_.has(Pt));function nt(){let W=Jt(),Pt=W?new Set(f.daysOf.get(W)):null,gt=J?new Set(J.ids):null;for(let Bt=0;Bt<u;Bt++){let Dt=J&&(J.a===Bt||J.b===Bt),se=Dt?.55:Pt&&Pt.has(Bt)?.45:.24;E.makeScale(se,se,se).setPosition(...f.beads[Bt]),O.setMatrixAt(Bt,E),O.setColorAt(Bt,g.set(S(f.domainOf[Bt])).multiplyScalar(Pt&&!Pt.has(Bt)||J&&!Dt?.35:1))}m.forEach((Bt,Dt)=>{let se=v(Bt)*(Bt===W||gt&&gt.has(Bt)?1.35:1);E.makeScale(se,se,se).setPosition(...f.notes.get(Bt)),Z.setMatrixAt(Dt,E),Z.setColorAt(Dt,g.set(y[(_.get(Bt).cluster||0)%y.length]).multiplyScalar(gt&&!gt.has(Bt)||W&&Bt!==W?.25:.8))});for(let Bt of[O,Z])Bt.instanceMatrix.needsUpdate=!0,Bt.instanceColor&&(Bt.instanceColor.needsUpdate=!0),Bt.boundingSphere=null;let zt=[];if(W)for(let Bt of f.daysOf.get(W))zt.push(...f.notes.get(W),...f.beads[Bt]);dt.geometry.dispose(),dt.geometry=new ye().setAttribute("position",new te(zt,3))}function lt(){let W=Jt(),Pt=W?new Set(f.daysOf.get(W)):null;bt.forEach((gt,zt)=>{let Bt=J&&(gt.i===J.a&&gt.j===J.b||gt.i===J.b&&gt.j===J.a),Dt=!J&&!Pt?!0:Bt||Pt&&Pt.has(gt.i)&&Pt.has(gt.j)||J&&gt.i===gt.j&&(gt.i===J.a||gt.i===J.b);gt.i===gt.j?g.set(S(f.domainOf[gt.i])):g.set(ke(l.bg,at.has(`${Math.min(gt.i,gt.j)}-${Math.max(gt.i,gt.j)}`)?Tc:xp,.3+.7*(gt.count/Ot))),Bt&&g.set(l.fg),Dt||g.lerp(new Gt(l.bg),.75),E.makeScale(1,1,1).setPosition(...At(gt.i,gt.j)),Et.setMatrixAt(zt,E),Et.setColorAt(zt,g)}),Et.instanceMatrix.needsUpdate=!0,Et.instanceColor&&(Et.instanceColor.needsUpdate=!0),Et.boundingSphere=null}let ht=W=>({title:`Open the journal of ${h.days[W]}`,run:()=>o(h.paths[W])});function st(){let W=Jt(),Pt=[],gt=(zt,Bt)=>({text:re(it(zt),26),at:f.notes.get(zt),dy:14,run:()=>rt(zt),title:`Open ${it(zt)}`,...Bt});if(St){d.domains.forEach(([Bt,Dt],se)=>{Dt-Bt>=3&&Pt.push({text:ri(h.days[Bt]),at:[Mt(Bt),0,-Ac/2-1],color:S(se)})});let zt=J?[J.a,J.b]:W?f.daysOf.get(W).slice(-3):[0,u-1];for(let Bt of zt)Pt.push({text:ri(h.days[Bt]),at:[-Ac/2-2.6,0,Mt(Bt)],strong:!!J,...J?ht(Bt):{}})}else{if(W&&Pt.push(gt(W,{text:re(it(W),34),strong:!0,dy:-22})),J)for(let zt of[J.a,J.b])Pt.push({text:ri(h.days[zt]),at:f.beads[zt],strong:!0,dy:-20,...ht(zt)});J||d.domains.forEach(([zt,Bt],Dt)=>{let se=f.knots[Dt];Bt-zt>=3&&Pt.push({text:`${ri(h.days[zt])} \u2013 ${ri(h.days[Math.min(Bt,u-1)])}`,at:[se.c[0],se.c[1]-se.r,se.c[2]],color:S(Dt),dy:16,strong:!0})});for(let zt of J?X(J.ids).slice(0,6):W?[]:B)zt!==W&&Pt.push(gt(zt))}t.labels(Pt)}function ct(){let W=Tt&&f.notes.has(Tt)&&_.has(Tt)?Tt:null,Pt={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},gt={label:"Clear",title:"Show the whole strand",run:()=>ot(null)},zt=St?"A square is two days: press one":"Pick a day, a note or a loop",Bt=b?[{label:"Strongest loop",title:b.tip,run:()=>I(b)}]:[];if(J){let Dt=X(J.ids);zt=Dt.length?`${J.pair} both name ${re(Dt.map(it).join(", "),R?40:80)}`:`${J.pair} name no note in common`,Bt=[...Dt.slice(0,R?1:3).map(se=>({label:re(it(se),18),title:`Open ${it(se)}`,run:()=>rt(se)})),...R?[]:[J.a,J.b].map(se=>({label:ri(h.days[se]),...ht(se)})),gt]}else if(W){let Dt=$.filter(se=>se.ids.includes(W));zt=`${re(it(W),40)} \xB7 named on ${Ut(f.daysOf.get(W).length,"day")} \xB7 in ${Ut(Dt.length,"loop")}`,Bt=[...Dt.length?[{label:"Its strongest loop",title:Dt[0].tip,run:()=>I(q.find(se=>se.ids.includes(W)))}]:[],gt]}t.controls({lines:[zt],buttons:[...Bt,Pt]})}function Vt(){Nt=St?[]:tt();for(let W of $)W.body.visible=W.dot.visible=Nt.includes(W);for(let W of[k,O,Z,dt,$t.object])W.visible=!St;U.visible=!St,L.object.visible=!St&&Nt.length>0,Et.visible=St;for(let W of Rt)W.visible=St;G.visible=!St&&!!(Tt&&f.notes.has(Tt)&&_.has(Tt)),G.visible&&(G.position.set(...f.notes.get(Tt)),G.scale.setScalar(v(Tt)+.25)),St?lt():nt(),L.tick(mt),st(),ct(),t.stat(P())}function I(W){J=W,jt=null,Vt(),c()}function ot(W){Tt=W,J=null,Vt(),c()}function rt(W){Tt=W,J=null,Vt(),c(),o(W)}let It=W=>`${h.days[W]} \xB7 ${Ut(new Set(h.rows[W]).size,"note")} named`,kt=[...f.beads.map((W,Pt)=>({at:W,r:.4,key:{kind:"day",id:Pt,tip:It(Pt)}})),...m.map(W=>({at:f.notes.get(W),r:v(W),key:{kind:"note",id:W,tip:it(W)}}))],Ht=[...f.beads.map((W,Pt)=>({at:At(Pt,Pt),r:pt*.45,key:{kind:"day",id:Pt,tip:It(Pt)}})),...Ft.flatMap(W=>{let Pt=z(W.a,W.b).tip;return[[W.a,W.b],[W.b,W.a]].map(([gt,zt])=>({at:At(gt,zt),r:pt*.45,key:{kind:"cell",id:`${gt}-${zt}`,tip:Pt}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${d.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:S(0),text:"a day; one colour a stretch"},{color:Tc,text:"a loop: far-apart days, same notes"},{color:xp,text:"grid: notes two days share"}],insights:b?[{text:`Strongest loop: ${b.pair} name the same ${Ut(b.count,"note")}, ${Ut(b.apart,"day")} apart.`,label:"Show it",run:()=>I(b)}]:[]}),Vt(),{targets:()=>St?Ht:[...kt,...Nt.map(W=>({at:W.mid,r:.7,under:!0,key:{kind:"loop",id:W.k,tip:W.tip}}))],click(W){if(W.kind==="note")rt(W.id);else if(W.kind==="day")o(h.paths[W.id]);else if(W.kind==="loop")I($[W.id]);else{let[Pt,gt]=W.id.split("-").map(Number),zt=Math.min(Pt,gt),Bt=Math.max(Pt,gt);I($.find(Dt=>Dt.a===zt&&Dt.b===Bt)||z(zt,Bt))}},hover(W){let Pt=W&&W.kind==="note"?W.id:null,gt=!St&&W&&W.kind==="day"?W.id:null;W&&W.kind==="loop"||(Pt!==Lt||gt!==jt)&&(Lt=Pt,jt=gt,Vt())},frame(){U.quaternion.copy(i.camera.quaternion),G.quaternion.copy(i.camera.quaternion)},relabel(){St=!e.tilted,jt=Lt=null,Vt(),c()},update(W){"selected"in W&&(Tt=W.selected||null,J=null,Vt())},tick(W){mt=W;for(let Pt of wt)Pt.tick(W)},fits:W=>W<1===R,stat:P,today:()=>b?{text:`Strongest loop: ${b.pair} name the same ${Ut(b.count,"note")}, ${Ut(b.apart,"day")} apart`,label:"Show them",run:()=>I(b)}:null,api:{layout:()=>f,loops:()=>$.map(W=>({a:W.a,b:W.b,count:W.count,ids:W.ids,mid:W.mid})),drawn:()=>Nt.map(W=>W.k).sort((W,Pt)=>W-Pt),shown:()=>J&&J.k!==void 0?J.k:null,pair:()=>J?{a:J.a,b:J.b,ids:J.ids}:null,cell:At,selected:()=>Tt,notes:()=>m,show:W=>I($[W])},dispose(){for(let W of wt)i.scene.remove(W.object),W.object.geometry.dispose(),W.object.material.dispose();Q.dispose(),K.dispose(),Y.dispose()}}}};var Rs=18,rs="#60a5fa",As="#f59e0b",ra=864e5,oi=Rs*.8,h1=600,u1=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],d1=140,Rc={long:40,across:24,tallLong:42,tallAcross:20};function f1(i,t){let e=new Map;for(let o of i)!qe(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/ra);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],c=a+`
`+l;r.has(c)||(r.add(c),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function Ic(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var Cc=i=>2+.45*Math.abs(i),vp=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},bp=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function Sp(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let c=a+l>>1;t[c]<=o?a=c:l=c}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var wp=i=>{let t=Sp(i);return e=>(t(e)-.5)*oi*2},Ep=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function Mp(i,t,e=null){let{from:n,to:s}=vp(t),r=wp(t),{byId:o,clusters:a}=bp(i,t),l=Math.PI*2/Math.max(a.length,1),c=a.map((f,_)=>({cluster:f,angle:_*l})),h=e&&t.day.has(e)?Ic(t.older,e):null,d=h&&Ic(t.newer,e),u=h?r(t.day.get(e)):0,p=new Map;for(let f of t.day.keys()){let[_,x]=Ep(Ve(f)),m=a.indexOf(o.get(f).cluster||0)*l+(_-.5)*l*.8,M=r(t.day.get(f)),v=Rs*(.25+.65*x);if(h){let y=Cc(M-u);v=f===e?0:h.has(f)||d.has(f)?y*(.2+.65*x):Math.max(v,y+2+3*x)}p.set(f,[Math.cos(m)*v,M,Math.sin(m)*v])}return{pos:p,from:n,to:s,sectors:c,axis:[[0,-oi,0],[0,oi,0]]}}function p1(i,t,e){let{from:n,to:s}=vp(t),r=Sp(t),{byId:o,clusters:a}=bp(i,t),l=e?Rc.tallLong:Rc.long,c=e?Rc.tallAcross:Rc.across,h=c/Math.max(a.length,1),d=a.map((f,_)=>({cluster:f,at:-c/2+(_+.5)*h,width:h})),u=f=>(r(f)-.5)*l,p=new Map;for(let f of t.day.keys()){let[_]=Ep(Ve(f)),x=d[a.indexOf(o.get(f).cluster||0)],m=u(t.day.get(f)),M=x.at+(_-.5)*x.width*.7;p.set(f,e?[M,0,m]:[m,0,M])}return{pos:p,lanes:d,long:l,across:c,from:n,to:s,timeAt:u}}function m1(i,t){let e=new Date(i*ra),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/ra<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/ra;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${u1[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var _u=i=>new Date(i*ra).toISOString().slice(0,10),Tp={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:c,invalidate:h}){let d=f1(s.nodes,s.links),u=[...d.day.keys()];if(u.length<2){let b=()=>Ut(u.length,"dated note");return t.stat(b()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${Ut(u.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:b,today:()=>null,api:{empty:!0}}}let p=new Map(s.nodes.map(b=>[b.id,b])),f=ln(s.nodes),_=b=>p.get(b).name,x=new Map((s.clusters||[]).map(b=>[b.id,b.name])),m=b=>.28+.62*Math.sqrt(Math.max(0,f(p.get(b)))),M=c.palette,v=b=>M[(p.get(b).cluster||0)%M.length],y=new oe,S=new Gt,E=(b,B=i.scene)=>(B.add(b),b),g=(b,B,X)=>new fn(new ye().setAttribute("position",new te(b,3)),new tn({color:B,transparent:!0,opacity:X,depthWrite:!1})),w=b=>{for(let B of[...b.children])b.remove(B),B.geometry&&B.geometry.dispose(),B.material&&B.material.dispose()},R=(i.camera.aspect||1)<1,T=p1(s.nodes,d,R),{from:D,to:N}=T,V=wp(d),A=m1(D,N).reduceRight((b,B)=>!b.length||V(b[0].day)-V(B.day)>oi*.16?[B,...b]:b,[]),k=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),O=r.selected&&d.day.has(r.selected)?r.selected:null,Z=null,z=!e.tilted,Q=Mp(s.nodes,d,O),K=()=>z?T.pos:Q.pos,$=new Map(u.map(b=>[b,[...K().get(b)]])),q=null,Y=new Map,j=b=>(Y.has(b)||Y.set(b,{past:Ic(d.older,b),future:Ic(d.newer,b)}),Y.get(b)),U=()=>O||Z,G=E(new de(new Se(1,20,14),new Le({roughness:.35,metalness:.15}),u.length));G.frustumCulled=!1;let dt=[];for(let[b,B]of d.older)for(let X of B)dt.push([X,b]);let pt=E(g(new Array(dt.length*6).fill(0),c.muted,.14));pt.frustumCulled=!1;let Mt=E(new Je),At=E(new Je),Ft=E(new Je),Ot=[],bt=null,at=De(24,(b,B)=>[0,((b/24+B*.03)%1-.5)*oi*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});E(at.object),i.sky({top:"#03050b",haze:"#0b1020"});let Et=A.map(()=>[0,0,0]);function Rt(){if(w(Ft),z){let B=T.across/2,X=[],nt=(lt,ht)=>R?[ht,-.4,lt]:[lt,-.4,ht];for(let lt of A){let ht=T.timeAt(lt.day);X.push(...nt(ht,-B),...nt(ht,B))}for(let lt of T.lanes)X.push(...nt(-T.long/2,lt.at-lt.width/2),...nt(T.long/2,lt.at-lt.width/2));X.push(...nt(-T.long/2,B),...nt(T.long/2,B)),E(g(X,c.muted,.22),Ft);return}E(g([...Q.axis[0],...Q.axis[1]],c.muted,.5),Ft),[-oi,...A.map(B=>V(B.day))].forEach((B,X)=>{let nt=[],lt=Rs*1.05;for(let st=0;st<96;st++)nt.push(Math.cos(st/96*Math.PI*2)*lt,B,Math.sin(st/96*Math.PI*2)*lt);E(new co(new ye().setAttribute("position",new te(nt,3)),new tn({color:rs,transparent:!0,opacity:X?.22:.45,depthWrite:!1})),Ft);let ht=E(new le(new Pi(lt,96),new Te({color:"#16233f",transparent:!0,opacity:X?.05:.4,side:Ie,depthWrite:!1})),Ft);ht.rotation.x=-Math.PI/2,ht.position.y=B})}function Tt(){if(w(At),!O||z)return;let b=Q.pos.get(O)[1],B=j(O);for(let[X,nt,lt,ht]of[[b+oi,rs,-1,B.past.size],[oi-b,As,1,B.future.size]]){if(X<.5||!ht)continue;let st=Cc(0),ct=Cc(X),Vt=E(new le(new be(lt>0?ct:st,lt>0?st:ct,X,72,1,!0),new Le({color:nt,emissive:nt,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:Ie,depthWrite:!1})),At);Vt.position.y=b+lt*X/2;let I=[];for(let ot=0;ot<72;ot++){let rt=ot/72*Math.PI*2,It=(ot+1)/72*Math.PI*2;for(let[kt,Ht]of[[ct,b+lt*X],[st,b]])I.push(Math.cos(rt)*kt,Ht,Math.sin(rt)*kt,Math.cos(It)*kt,Ht,Math.sin(It)*kt);ot%6===0&&I.push(Math.cos(rt)*st,b,Math.sin(rt)*st,Math.cos(rt)*ct,b+lt*X,Math.sin(rt)*ct)}E(g(I,nt,.28),At)}}function Lt([b,B]){let X=new H(...$.get(b)),nt=new H(...$.get(B)),lt=X.clone().add(nt).multiplyScalar(.5),ht=X.distanceTo(nt)*.14;if(z)lt.add(R?new H(ht,0,0):new H(0,0,-ht));else{let st=new H(lt.x,0,lt.z);st.lengthSq()>.01&&lt.add(st.normalize().multiplyScalar(ht))}return new Ui(X,lt,nt)}function J(){w(Mt),bt&&(bt.object.removeFromParent(),bt.object.geometry.dispose(),bt.object.material.dispose(),bt=null);let b=U(),B=b?j(b):null;if(Ot=b?dt.filter(([st,ct])=>B.past.has(st)&&(ct===b||B.past.has(ct))||B.future.has(ct)&&(st===b||B.future.has(st))):[],pt.material.opacity=b?.04:.14,!Ot.length)return;let X=Ot.map(Lt),nt=[[],[]];Ot.forEach(([st,ct],Vt)=>{let I=B.future.has(ct),ot=st===b||ct===b;if(Ot.length<=d1)E(new le(new qi(X[Vt],20,ot?.1:.05,6),new Te({color:I?As:rs,transparent:!0,opacity:ot?.95:.6})),Mt);else{let rt=X[Vt].getPoints(12);for(let It=0;It<12;It++)nt[I?1:0].push(...rt[It].toArray(),...rt[It+1].toArray())}}),nt.forEach((st,ct)=>{st.length&&E(g(st,ct?As:rs,.7),Mt)});let lt=Math.min(X.length,80),ht=new H;bt=De(lt*2,(st,ct)=>X[st%lt].getPoint((ct*.25+Math.floor(st/lt)*.5+st%lt*.137)%1,ht).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),E(bt.object),bt.tick(0)}function St(){let b=U(),B=b?j(b):null;u.forEach((nt,lt)=>{let ht=!B||nt===b||B.past.has(nt)||B.future.has(nt),st=m(nt)*(nt===b?1.4:ht?1:.6)*(z?.75:1);y.makeScale(st,st,st).setPosition(...$.get(nt)),G.setMatrixAt(lt,y),B?nt===b?S.set(c.accent):B.past.has(nt)?S.set(rs):B.future.has(nt)?S.set(As):S.set(v(nt)).multiplyScalar(.25):S.set(v(nt)),G.setColorAt(lt,S)}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0),G.boundingSphere=null;let X=pt.geometry.attributes.position;dt.forEach(([nt,lt],ht)=>{X.array.set($.get(nt),ht*6),X.array.set($.get(lt),ht*6+3)}),X.needsUpdate=!0,pt.geometry.computeBoundingSphere()}let Nt=()=>O?`${_(O)} \xB7 ${Ut(j(O).past.size,"note")} in its past \xB7 ${Ut(j(O).future.size,"note")} in its future`:`${Ut(u.length,"dated note")} \xB7 ${Ut(dt.length,"link")} \xB7 ${Sc(_u(D),_u(N))} days`,Jt=b=>[...b].sort((B,X)=>f(p.get(X))-f(p.get(B)));function jt(){let b=U(),B=b?j(b):null,X=[],nt=[],lt=(ht,st)=>({text:re(_(ht),28),at:$.get(ht),dy:-16,run:()=>it(ht),title:`Open ${_(ht)}`,...st});if(b){X.push(lt(b,{text:re(_(b),34),strong:!0,dy:-20}));for(let[ht,st,ct]of[[d.older.get(b),rs,16],[d.newer.get(b),As,-16]])for(let Vt of Jt(ht).slice(0,4))X.push(lt(Vt,{color:st,dy:ct}));z||(B.past.size&&X.push({text:`Rested on ${B.past.size}`,at:[0,-oi,0],dy:16,color:rs,strong:!0}),B.future.size&&X.push({text:`Could have touched ${B.future.size}`,at:[0,oi,0],dy:-16,color:As,strong:!0}))}if(A.forEach((ht,st)=>X.push({text:ht.text,at:Et[st],color:c.muted,dy:z&&!R?14:0})),z)T.lanes.forEach((ht,st)=>{let ct=-T.long/2-.6,Vt=ht.at;nt.push({text:re(x.get(ht.cluster)||"No topic",R?12:22),at:R?[Vt,0,ct]:[ct,0,Vt-ht.width*.32],color:M[ht.cluster%M.length],...R?{dy:-(st%3)*22}:{side:"right",dx:12}})});else if(!b)for(let ht of Q.sectors.slice(0,6))X.push({text:re(x.get(ht.cluster)||"No topic",20),at:[Math.cos(ht.angle)*Rs*.95,oi+3,Math.sin(ht.angle)*Rs*.95],color:M[ht.cluster%M.length]});if(!b)for(let ht of Jt(u).slice(0,4))X.push(lt(ht));X.splice(b?1:X.length,0,...nt),t.labels(X)}function tt(){A.forEach((b,B)=>{let X=Et[B];if(z){let nt=T.timeAt(b.day),lt=-T.across/2-.7;X.splice(0,3,...R?[T.across/2+.6,0,nt]:[nt,0,-lt])}else X.splice(0,3,-Math.cos(e.yaw)*Rs*1.1,V(b.day),Math.sin(e.yaw)*Rs*1.1)})}function ue(){let b=O,B=(ht,st)=>[...ht].sort((ct,Vt)=>st*(d.day.get(ct)-d.day.get(Vt)))[0],X=b&&B(d.older.get(b),-1),nt=b&&B(d.newer.get(b),1),lt=$t();t.controls({lines:b?[`${re(_(b),40)} \xB7 ${ri(_u(d.day.get(b)))}`]:["Pick a note to open its cones"],buttons:[...X?[{label:"Earlier",title:`Step back to ${_(X)}`,run:()=>it(X)}]:[],...nt?[{label:"Later",title:`Step on to ${_(nt)}`,run:()=>it(nt)}]:[],...b?[{label:"Clear",title:"Show every note",run:()=>mt(null)}]:lt?[{label:"Furthest reach",title:`Show ${_(lt)}`,run:()=>it(lt)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let $t=()=>{let b=u.reduce((B,X)=>B&&j(B).future.size>=j(X).future.size?B:X,null);return b&&j(b).future.size?b:null};function ce(){J(),St(),jt(),t.stat(Nt()),ue()}function L(){Q=Mp(s.nodes,d,O),q={start:performance.now(),from:new Map(u.map(b=>[b,[...$.get(b)]]))},at.object.visible=!z,Tt(),h()}function wt(){if(!q)return;let b=k?1:Math.min(1,(performance.now()-q.start)/h1),B=b*b*(3-2*b),X=K();for(let nt of u){let lt=q.from.get(nt),ht=X.get(nt),st=$.get(nt);for(let ct=0;ct<3;ct++)st[ct]=lt[ct]+(ht[ct]-lt[ct])*B}b>=1&&(q=null),J(),St(),q&&h()}function mt(b){O=b&&d.day.has(b)?b:null,Z=null,L(),ce()}function it(b){mt(b),a(b)}let P=$t();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:rs,text:"what it rested on"},{color:As,text:"what it could have touched"},{color:c.muted,text:"a dot: a note, bigger with more links"}],insights:P?[{text:`${re(_(P),40)} reaches the most: ${Ut(j(P).future.size,"note")} in its future.`,label:"Show it",run:()=>it(P)}]:[]}),w(At),Rt(),Tt(),tt(),at.object.visible=!z,ce(),{targets:()=>u.map(b=>({at:$.get(b),r:m(b),key:{kind:"note",id:b,tip:`${_(b)} \xB7 ${p.get(b).born}`}})),tick(b){at.tick(b),bt&&bt.tick(b)},frame(){wt(),tt()},click(b){b.kind==="note"&&it(b.id)},hover(b){let B=b&&b.kind==="note"?b.id:null;B!==Z&&(Z=B,O||(J(),St(),jt()))},update(b){"selected"in b&&b.selected!==O&&mt(b.selected)},relabel(){z=!e.tilted,Rt(),L(),tt(),ce()},fits:b=>b<1===R,keep:()=>z&&R?[[0,0,-T.long/2-T.long*.13]]:[],stat:Nt,today:()=>{let b=$t();return b?{text:`${_(b)} reaches the most: ${Ut(j(b).future.size,"note")} in its future`,label:"Show it",run:()=>{mt(b),h()}}:null},api:{layout:()=>Q,graph:()=>d,cones:b=>j(b),selected:()=>O,notes:()=>u,pos:()=>Object.fromEntries($),settled:()=>!q,lit:()=>O?Ot.length:0,walls:()=>At.children.filter(b=>b.isMesh).length,curves:()=>Mt.children.length,coneRadius:Cc},dispose(){w(Mt),w(At),w(Ft)}}}};function oa(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!qe(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function wr(i,t,{max:e=120,hubs:n=0}={}){let s=ln(i),{own:r,adj:o}=oa(i,t,{hubs:!!n}),a=new Set,l=[];for(let _ of[...o.keys()].sort()){if(a.has(_)||!o.get(_).size)continue;let x=[_];a.add(_);for(let m=0;m<x.length;m++)for(let M of o.get(x[m]))a.has(M)||(a.add(M),x.push(M));x.length>l.length&&(l=x)}let c=(_,x)=>s(r.get(x))-s(r.get(_))||(_<x?-1:1),h=_=>!!r.get(_).moc,u=[...l.filter(h).sort((_,x)=>o.get(x).size-o.get(_).size||(_<x?-1:1)).slice(0,n),...l.filter(_=>!h(_)).sort(c)].slice(0,e),p=new Map(u.map((_,x)=>[_,x])),f=[];for(let _ of u)for(let x of o.get(_))p.has(x)&&p.get(_)<p.get(x)&&f.push([p.get(_),p.get(x)]);return{ids:u,bars:f,own:r,imp:s}}function Er(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=Ve(o)%6283/1e3,c=e*Math.sqrt((a+1)/s);return[Math.cos(l)*c,Math.sin(l)*c]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let c=0;c<s;c++)for(let h=c+1;h<s;h++){let d=r[c][0]-r[h][0],u=r[c][1]-r[h][1],p=6/(d*d+u*u+.01);a[c][0]+=d*p,a[c][1]+=u*p,a[h][0]-=d*p,a[h][1]-=u*p}for(let[c,h]of t){let d=r[h][0]-r[c][0],u=r[h][1]-r[c][1],p=Math.hypot(d,u)||1e-6,f=(p-n)*.08;a[c][0]+=d*f,a[c][1]+=u*f,a[h][0]-=d*f,a[h][1]-=u*f}for(let c=0;c<s;c++){let h=Math.hypot(...a[c])||1,d=Math.min(h,l*4)/h;r[c][0]+=a[c][0]*d,r[c][1]+=a[c][1]*d}}return r}function g1(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let c=new Float64Array(n);return c[l]=1,c});for(let a=0;a<t;a++){let l=0;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)l+=s[c][h]*s[c][h];if(l<e*e)break;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++){if(Math.abs(s[c][h])<1e-300)continue;let d=(s[h][h]-s[c][c])/(2*s[c][h]),u=Math.sign(d||1)/(Math.abs(d)+Math.sqrt(d*d+1)),p=1/Math.sqrt(u*u+1),f=u*p;for(let _=0;_<n;_++){let x=s[_][c],m=s[_][h];s[_][c]=p*x-f*m,s[_][h]=f*x+p*m}for(let _=0;_<n;_++){let x=s[c][_],m=s[h][_];s[c][_]=p*x-f*m,s[h][_]=f*x+p*m}for(let _=0;_<n;_++){let x=r[_][c],m=r[_][h];r[_][c]=p*x-f*m,r[_][h]=f*x+p*m}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,c)=>r[c][a]))}}function x1(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function y1(i,t){let{values:e,vectors:n}=g1(x1(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(c=>Math.abs(c)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(c=>l*c/a)})}return s}var Ap=.05,Cs=(i,t=Ap)=>i>t?1:i<-t?-1:0;function Mu(i,t=Ap){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][Cs(r,t)+1].push(o)),{up:e,down:n,rest:s}}function Rp(i,t,{max:e=100}={}){let{ids:n,bars:s}=wr(i,t,{max:e});return{ids:n,bars:s,pos:Er(n,s),modes:n.length>=3?y1(n.length,s):[]}}var Cp=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function Ip({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let c=Cp(i,t),h=[];n[s]>0&&h.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${Ut(c[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&h.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&h.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let d=c.map((u,p)=>[u,p]).filter(([u,p])=>u===1&&!e.includes(p)).length;return d&&h.push({text:`${Ut(d,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:h}}function Pp({bars:i,vector:t,freq:e,k:n,count:s},r){let o=f=>Cs(t[f]),a=t.filter((f,_)=>o(_)>0).length,l=t.filter((f,_)=>o(_)<0).length,c=i.filter(([f,_])=>o(f)*o(_)<0).length,h=t.indexOf(Math.max(...t)),d=t.indexOf(Math.min(...t)),u=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${Ut(c,"link")} cross the cut${c<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];h!==d&&u.push({text:`${r(h)} and ${r(d)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(h).slice(0,18),note:h});let p=t.filter((f,_)=>o(_)===0).length;return p&&u.push({text:`${Ut(p,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:u,freq:e,count:s}}function Up({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([d,u],p)=>{e[p]&&(o[d]++,o[u]++)});let a=s.filter(d=>!o[d]&&!n.includes(d)),l=Cp(i,t),c=e.filter(Boolean).length,h=[];return h.push({text:`${c} of ${Ut(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&h.push({text:`${Ut(a.length,"note")} are off the backbone. ${r(a[0])} has ${Ut(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),h.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:h}}function Np({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let y of e)l[y]=0;let c=t.map(([y,S])=>{let E=[0,1,2].map(w=>i[S][w]-i[y][w]),g=Math.hypot(...E)||1e-9;return{L:g,c:E.map(w=>w/g)}}),h=o,d=y=>{let S=new Float64Array(3*a);t.forEach(([E,g],w)=>{let{L:R,c:T}=c[w],D=0;for(let N=0;N<3;N++)D+=T[N]*(y[3*g+N]-y[3*E+N]);D/=R;for(let N=0;N<3;N++)S[3*g+N]+=T[N]*D,S[3*E+N]-=T[N]*D});for(let E=0;E<a;E++)for(let g=0;g<3;g++)S[3*E+g]=l[E]?S[3*E+g]+h*y[3*E+g]:0;return S},u=new Float64Array(3*a),p=0;for(let y=0;y<a;y++)if(l[y]&&n[y])for(let S=0;S<3;S++)u[3*y+S]=n[y][S],p+=u[3*y+S]**2;let f=new Float64Array(3*a),_=Float64Array.from(u),x=Float64Array.from(u),m=_.reduce((y,S)=>y+S*S,0);for(let y=0;y<s&&m>r*Math.max(p,1e-30);y++){let S=d(x),E=0;for(let T=0;T<x.length;T++)E+=x[T]*S[T];if(E<=0)break;let g=m/E,w=0;for(let T=0;T<f.length;T++)f[T]+=g*x[T],_[T]-=g*S[T],w+=_[T]*_[T];let R=w/m;m=w;for(let T=0;T<x.length;T++)x[T]=_[T]+R*x[T]}let M=Array.from({length:a},(y,S)=>[f[3*S],f[3*S+1],f[3*S+2]]),v=t.map(([y,S],E)=>{let{L:g,c:w}=c[E],R=0;for(let T=0;T<3;T++)R+=w[T]*(M[S][T]-M[y][T]);return R/g});return{u:M,force:v,residual:p?Math.sqrt(m/p):0}}function Fp(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=wr(i,t,{max:e}),l=s.length,c=Er(s,r),h=Math.max(1e-9,...s.map(x=>a(o.get(x)))),d=10,u=s.map((x,m)=>[c[m][0],(.5-a(o.get(x))/h)*2*d,c[m][1]]),p=Math.min(l,Math.max(3,Math.round(l*n))),f=[...Array(p).keys()],_=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:u,bars:r,fixed:f,loads:_.map(x=>[0,-x,0]),weight:_,ground:f.map(x=>s[x])}}function Dp(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(c=>i.pos[l][c]-i.pos[a][c]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,c,h)=>c>a[l]?h:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var _1=.01,Lp="#60a5fa",vu="#f87171",kp="#f59e0b",Bp={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Fp(e.nodes,e.links);if(l.ids.length<4){let U=()=>Ut(l.ids.length,"linked note");return t.stat(U()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${Ut(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:U,today:()=>null,api:{empty:!0}}}let c=Np(l,{sway:_1}),h=Dp(l,c),d=new Map(e.nodes.map(U=>[U.id,U])),u=ln(e.nodes),p=l.ids.length,f=U=>d.get(l.ids[U]).name,_=new Map(l.ids.map((U,G)=>[U,G])),x=U=>.3+.55*Math.sqrt(Math.max(0,u(d.get(l.ids[U])))),m=Math.max(...h.carry,1e-9),M=o.palette,v=new oe,y=new Ze,S=new Gt,E=new H(0,1,0),g=U=>(i.scene.add(U),U),w=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let R=[!1,!0].map(U=>{let G=[];l.bars.forEach(([Mt,At],Ft)=>{if(c.force[Ft]<0!==U)return;let Ot=Math.min(6,Math.round(1+5*h.carry[Ft]/m));for(let bt=0;bt<Ot;bt++)G.push({i:Mt,j:At,phase:(Ft*.618+bt/Ot)%1,dir:U?-1:1})});let dt=(Mt,At)=>{let Ft=G[Mt],Ot=((Ft.phase+Ft.dir*At*.12)%1+1)%1,bt=l.pos[Ft.i],at=l.pos[Ft.j];return[bt[0]+(at[0]-bt[0])*Ot,bt[1]+(at[1]-bt[1])*Ot,bt[2]+(at[2]-bt[2])*Ot]},pt=De(G.length,dt,{color:U?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return g(pt.object),pt}),T=g(new de(new Se(1,16,12),new Le({roughness:.45}),p)),D=g(new de(new be(1,1,1,8,1),new Le({roughness:.6}),Math.max(l.bars.length,1))),N=U=>.03+.17*Math.sqrt(h.carry[U]/m),V=n.selected&&_.has(n.selected)?_.get(n.selected):null,A=null,k=null,O=U=>l.bars.map((G,dt)=>G[0]===U||G[1]===U?dt:-1).filter(G=>G>=0),Z=U=>c.force[U]<0?"pushed":"pulled",z=U=>h.carry[U].toFixed(h.carry[U]<10?2:1),Q=()=>{if(A!=null)return`${f(l.bars[A][0])} \u2013 ${f(l.bars[A][1])} \xB7 ${Z(A)} with ${z(A)}`;let U=k??V;if(U!=null){let G=O(U),dt=G.reduce((pt,Mt)=>pt+h.carry[Mt],0);return`${f(U)} \xB7 ${w.has(U)?"ground":`sags ${h.sag[U].toFixed(2)}`} \xB7 ${Ut(G.length,"bar")} carrying ${dt.toFixed(1)}`}return`${Ut(p,"note")} \xB7 ${Ut(l.bars.length,"bar")} \xB7 ${Ut(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((G,dt)=>G+dt,0).toFixed(1)}`};function K(){let U=k??V,G=new Set(U!=null?O(U):A!=null?[A]:[]),dt=new Set(A!=null?l.bars[A]:[]);for(let At=0;At<p;At++){let Ft=x(At)*(At===U?1.4:1);v.makeScale(Ft,Ft,Ft).setPosition(...l.pos[At]),T.setMatrixAt(At,v);let Ot=(U!=null||A!=null)&&At!==U&&!dt.has(At)&&!O(At).some(bt=>G.has(bt));S.set(w.has(At)?kp:M[(d.get(l.ids[At]).cluster||0)%M.length]),At===U&&S.set(o.fg),Ot&&S.multiplyScalar(.25),T.setColorAt(At,S)}l.bars.forEach(([At,Ft],Ot)=>{let bt=new H(...l.pos[At]),at=new H(...l.pos[Ft]),Et=at.clone().sub(bt),Rt=Et.length()||1e-6,Tt=N(Ot)*(G.has(Ot)?1.6:1);y.setFromUnitVectors(E,Et.normalize()),v.compose(bt.add(at).multiplyScalar(.5),y,new H(Tt,Rt,Tt)),D.setMatrixAt(Ot,v),S.set(c.force[Ot]<0?vu:Lp),(U!=null||A!=null)&&!G.has(Ot)&&S.multiplyScalar(.25),D.setColorAt(Ot,S)});for(let At of[T,D])At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0);let pt=[],Mt=(At,Ft,Ot)=>pt.push({text:re(Ft,34),at:l.pos[At],dy:-14,color:Ot});if(U!=null)pt.push({text:re(f(U),34),at:l.pos[U],strong:!0,dy:-18,run:()=>$(U),title:`Open ${f(U)}`});else if(A==null){if(h.sag[h.sagging]>0&&Mt(h.sagging,`${f(h.sagging)} sags most`,o.fg),h.weakest>=0){let[At,Ft]=l.bars[h.weakest];Mt(h.sag[At]>=h.sag[Ft]?At:Ft,"closest to buckling",vu)}}else for(let At of l.bars[A])Mt(At,f(At),o.fg);t.labels(pt),t.stat(Q())}function $(U){V=U,A=null,K(),a(),s(l.ids[U])}let q=U=>[0,1,2].map(G=>(l.pos[l.bars[U][0]][G]+l.pos[l.bars[U][1]][G])/2),Y=[...l.ids.map((U,G)=>({at:l.pos[G],r:x(G),key:{kind:"note",id:U,tip:`${f(G)} \xB7 ${w.has(G)?"ground":`sags ${h.sag[G].toFixed(2)}`}`}})),...l.bars.map((U,G)=>({at:q(G),r:Math.max(N(G)*2,.35),key:{kind:"bar",id:String(G),tip:`${f(U[0])} \u2013 ${f(U[1])} \xB7 ${Z(G)} with ${z(G)}`}}))];return(()=>{let U=Ip({n:p,bars:l.bars,ground:l.ground,sag:h.sag,sagging:h.sagging,weakest:h.weakest,busiest:h.busiest,carry:h.carry},f);t.explain({plain:U.plain,about:U.about,legend:[{color:Lp,text:"pulled"},{color:vu,text:"pushed"},{color:kp,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:U.insights.map(G=>({text:G.text,label:G.label,run:()=>{G.bar!=null?(A=G.bar,V=null,K(),a()):$(G.note)}}))})})(),K(),{targets:()=>Y,tick(U){for(let G of R)G.tick(U)},click(U){U.kind==="note"?$(_.get(U.id)):U.kind==="bar"&&(A=+U.id,V=null,K(),a())},hover(U){let G=U&&U.kind==="note"?_.get(U.id):null;G!==k&&(k=G,K())},update(U){"selected"in U&&(V=U.selected&&_.has(U.selected)?_.get(U.selected):null,A=null,K())},stat:Q,today:()=>h.busiest<0?null:{text:`${f(l.bars[h.busiest][0])} \u2013 ${f(l.bars[h.busiest][1])} carries the most (${z(h.busiest)}), ${Z(h.busiest)}`,label:"Show it",run:()=>{A=h.busiest,V=null,K(),a()}},api:{truss:()=>l,solved:()=>c,read:()=>h,selected:()=>V==null?null:l.ids[V],bar:()=>A,notes:()=>l.ids},dispose(){T.material.dispose(),D.material.dispose()}}}};var bu="#f59e0b",Su="#38bdf8",M1=6,v1=.18,Op=44,Vp={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Rp(e.nodes,e.links,{max:80}),c=l.ids.length;if(!l.modes.length){let it=()=>Ut(c,"linked note");return t.stat(it()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${Ut(c,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:it,today:()=>null,api:{empty:!0}}}let h=new Map(e.nodes.map(it=>[it.id,it])),d=it=>h.get(l.ids[it]).name,u=new Map(l.ids.map((it,P)=>[it,P])),p=new Gt(bu),f=new Gt(Su),_=new Gt(o.bg).lerp(new Gt(o.muted),.12),x=new oe,m=new Gt,M=it=>(i.scene.add(it),it),v=l.pos.map(it=>it[0]),y=l.pos.map(it=>it[1]),S=2,E=Math.min(...v)-S,g=Math.max(...v)+S,w=Math.min(...y)-S,R=Math.max(...y)+S,T=(E+g)/2,D=(w+R)/2,N=g-E,V=R-w,A=it=>[l.pos[it][0]-T,l.pos[it][1]-D],k=Math.max(M1,v1*Math.max(N,V)),O=new ei(N,V,Op,Op).rotateX(-Math.PI/2),Z=O.attributes.position.count,z=new Float32Array(Z*c);for(let it=0;it<Z;it++){let P=O.attributes.position.getX(it),b=O.attributes.position.getZ(it),B=0;for(let X=0;X<c;X++){let[nt,lt]=A(X),ht=1/((P-nt)**2+(b-lt)**2+4);z[it*c+X]=ht,B+=ht}for(let X=0;X<c;X++)z[it*c+X]/=B}O.setAttribute("color",new te(new Float32Array(Z*3),3));let Q=M(new le(O,new Le({vertexColors:!0,roughness:.55,metalness:.05,side:Ie,transparent:!0,opacity:.9}))),K=M(new le(O,new Le({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),$=M(new de(new Se(1,16,12),new Le({roughness:.4}),c)),q=new ye;q.setAttribute("position",new Pn(new Float32Array(l.bars.length*6),3));let Y=M(new fn(q,new tn({color:o.fg,transparent:!0,opacity:.55})));Y.frustumCulled=$.frustumCulled=Q.frustumCulled=K.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let j=it=>.4+(it<6?.2:0),U=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,G=!1,dt=0,pt=0,Mt=!U,At=U?.25:0,Ft=null,Ot=n.selected&&u.has(n.selected)?u.get(n.selected):null,bt=null,at=()=>l.modes[pt],Et=()=>Math.sin(At*2*Math.PI),Rt=new Float64Array(c),Tt=()=>Mu(at().vector),Lt=it=>at().vector[it],J=()=>{let it=bt??Ot;if(it!=null)return`${d(it)} \xB7 ${["swings down","on a nodal line","swings up"][Cs(Lt(it))+1]} ${Math.abs(Lt(it)).toFixed(2)} in mode ${pt+1}`;let P=Tt();return`Mode ${pt+1} of ${l.modes.length} \xB7 ${P.up.length} up, ${P.down.length} down \xB7 frequency ${at().freq.toFixed(2)}`};function St(){let it=Tt(),P=[pt===0?"The cleanest cut of the vault into two halves":`${Ut(it.up.length,"note")} swinging up, ${Ut(it.down.length,"note")} down, ${Ut(it.rest.length,"note")} on a nodal line`];t.controls({lines:P,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:pt===0,run:()=>$t(pt-1)},{label:`Mode ${pt+1}`,title:"Back to mode 1, the slowest",run:()=>$t(0)},{label:"\u25B6",title:"Next mode (faster)",off:pt===l.modes.length-1,run:()=>$t(pt+1)},{label:Mt?"Hold":"Ring",title:Mt?"Hold the sheet still":"Let the sheet ring",run:()=>{Mt=!Mt,Ft=null,St(),a()}}]})}function Nt(){let it=[],P=at().vector,b=P.indexOf(Math.max(...P)),B=P.indexOf(Math.min(...P)),X=bt??Ot,nt=(lt,ht,st)=>it.push({text:re(ht,34),at:[A(lt)[0],0,A(lt)[1]],dy:-14,color:st});X!=null?it.push({text:re(d(X),34),at:[A(X)[0],0,A(X)[1]],strong:!0,dy:-18,run:()=>ce(X),title:`Open ${d(X)}`}):(nt(b,d(b),bu),B!==b&&nt(B,d(B),Su)),t.labels(it)}function Jt(){let it=at().vector,P=O.attributes.color;for(let b=0;b<Z;b++){let B=0;for(let X=0;X<c;X++)B+=z[b*c+X]*it[X];m.copy(_).lerp(B>=0?p:f,Math.min(1,Math.abs(B)**.8*1.25)),P.setXYZ(b,m.r,m.g,m.b)}P.needsUpdate=!0,tt()}function jt(){let it=Pp({bars:l.bars,vector:at().vector,freq:at().freq,k:pt,count:l.modes.length},d);t.explain({plain:it.plain,about:it.about,legend:[{color:bu,text:"swings up"},{color:Su,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:it.insights.map(P=>({text:P.text,label:P.label,run:()=>{P.note!=null?ce(P.note):(Ot=null,$t(pt))}}))})}function tt(){Nt(),t.stat(J())}function ue(){let it=at().vector,P=Et(),b=O.attributes.position;for(let X=0;X<Z;X++){let nt=0;for(let lt=0;lt<c;lt++)nt+=z[X*c+lt]*it[lt];b.setY(X,nt*k*P)}b.needsUpdate=!0,O.computeVertexNormals();let B=q.attributes.position;for(let X=0;X<c;X++)Rt[X]=it[X]*k*P;l.bars.forEach(([X,nt],lt)=>{let[ht,st]=A(X),[ct,Vt]=A(nt);B.setXYZ(2*lt,ht,Rt[X]+.05,st),B.setXYZ(2*lt+1,ct,Rt[nt]+.05,Vt)}),B.needsUpdate=!0;for(let X=0;X<c;X++){let[nt,lt]=A(X),ht=X===(bt??Ot),st=j(X)*(ht?1.5:1);x.makeScale(st,st,st).setPosition(nt,Rt[X]+st*.6,lt),$.setMatrixAt(X,x),Cs(it[X])?m.copy(_).lerp(it[X]>0?p:f,Math.min(1,Math.abs(it[X])**.8*1.25+.25)):m.set(o.muted),ht&&m.set(o.fg),$.setColorAt(X,m)}$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0)}function $t(it){pt=Math.max(0,Math.min(l.modes.length-1,it)),Jt(),jt(),St(),ue(),a()}function ce(it){Ot=it,tt(),ue(),a(),s(l.ids[it])}let L=()=>l.ids.map((it,P)=>{let[b,B]=A(P);return{at:[b,Rt[P]+.4,B],r:j(P)*1.2,key:{kind:"note",id:it,tip:`${d(P)} \xB7 ${["down","still","up"][Cs(Lt(P))+1]} ${Math.abs(Lt(P)).toFixed(2)}`}}}),wt=()=>{G=!0,clearTimeout(dt)},mt=()=>{clearTimeout(dt),dt=setTimeout(()=>{G=!1,Ft=null,a()},1500)};return i.canvas.addEventListener("pointerdown",wt,!0),addEventListener("pointerup",mt),addEventListener("pointercancel",mt),jt(),Jt(),St(),ue(),{targets:L,click(it){it.kind==="note"&&ce(u.get(it.id))},hover(it){let P=it&&it.kind==="note"?u.get(it.id):null;P!==bt&&(bt=P,tt(),ue())},update(it){"selected"in it&&(Ot=it.selected&&u.has(it.selected)?u.get(it.selected):null,tt(),ue())},frame(){if(Mt&&!G){let it=performance.now();Ft!=null&&(At=(At+(it-Ft)/1e3*.5*Math.min(2.2,.45+at().freq*.8))%1),Ft=it,ue(),a()}else Ft=null},stat:J,today:()=>{let it=Mu(l.modes[0].vector);return{text:`The vault's cleanest cut is ${it.up.length} notes against ${it.down.length}`,label:"Show it",run:()=>{Ot=null,$t(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>pt,setMode:$t,playing:()=>Mt,moving:()=>Mt&&!G,hold(it){Mt=!1,it!=null&&(At=it),ue(),St(),a()},span:()=>Math.max(N,V),rise:()=>k,selected:()=>Ot==null?null:l.ids[Ot],heights:()=>Array.from(Rt),sheetHeights:()=>Array.from(O.attributes.position.array.filter((it,P)=>P%3===1)),split:Tt,tones:()=>l.ids.map((it,P)=>($.getColorAt(P,m),m.getHexString()))},dispose(){clearTimeout(dt),i.canvas.removeEventListener("pointerdown",wt,!0),removeEventListener("pointerup",mt),removeEventListener("pointercancel",mt);for(let it of[Q,K,$,Y])it.material.dispose();O.dispose(),q.dispose()}}}};function wu(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let h=0;h<i;h++)h!==s&&(o[h]=r.length,r.push(h));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([h,d],u)=>{let p=e[u];for(let[f,_]of[[h,d],[d,h]])o[f]>=0&&(l[o[f]][o[f]]+=p,o[_]>=0&&(l[o[f]][o[_]]-=p))}),o[n]>=0&&(l[o[n]][a]=1);for(let h=0;h<a;h++)l[h][h]<1e-300&&(l[h][h]=1);for(let h=0;h<a;h++){let d=h;for(let p=h+1;p<a;p++)Math.abs(l[p][h])>Math.abs(l[d][h])&&(d=p);[l[h],l[d]]=[l[d],l[h]];let u=l[h][h];if(!(Math.abs(u)<1e-300))for(let p=h+1;p<a;p++){let f=l[p][h]/u;if(f)for(let _=h;_<=a;_++)l[p][_]-=f*l[h][_]}}let c=new Float64Array(a);for(let h=a-1;h>=0;h--){let d=l[h][a];for(let u=h+1;u<a;u++)d-=l[h][u]*c[u];c[h]=Math.abs(l[h][h])<1e-300?0:d/l[h][h]}return Array.from({length:i},(h,d)=>o[d]>=0?c[o[d]]:0)}function b1(i,t,e,n,s,r){let o=wu(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],c)=>e[c]/n[c]*(o[a]-o[l]))}function S1(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),c=t.map(()=>1),h=[Float32Array.from(c)],d=Math.max(1,Math.floor(s/(a-1)));for(let u=0;u<s&&n.length;u++){let[p,f]=n[u%n.length],_=b1(i,t,c,l,p,f);for(let x=0;x<c.length;x++)c[x]=Math.max(o,c[x]+r*(Math.abs(_[x])-c[x]));(u+1)%d===0&&h.length<a&&h.push(Float32Array.from(c))}for(;h.length<a;)h.push(Float32Array.from(c));return h[h.length-1]=Float32Array.from(c),{D:c,frames:h,steps:s}}function w1(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var E1=24;function zp(i,t,{max:e=80,hubs:n=6,hubMax:s=E1,steps:r=200}={}){let{ids:o,bars:a,own:l}=wr(i,t,{max:e,hubs:s}),c=o.map((m,M)=>l.get(m).moc?M:-1).filter(m=>m>=0),h=c.length>=2?"hubs":"top",d=o.map((m,M)=>M).filter(m=>!c.includes(m)),u=h==="hubs"?c:d.slice(0,Math.min(n,d.length)),p=[];for(let m=0;m<u.length;m++)for(let M=m+1;M<u.length;M++)p.push([u[m],u[M]]);let f=p.length?S1(o.length,a,{pairs:p,steps:Math.max(r,p.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:_,kept:x}=w1(f.D);return{ids:o,bars:a,pos:Er(o,a),hubs:u,fed:h,D:f.D,frames:f.frames,share:_,kept:x}}function Gp(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Hp(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function Pc(i,t,e){if(e.length<2)return 0;let n=Hp(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:wu(i,t,s,e[a],e[l])[e[a]];return r/o}function Wp(i,t,e){if(i<2)return null;let n=Hp(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let f=0;f<i;f++)r.has(n[f])?s[f]=o++:r.add(n[f]);let a=Array.from({length:o},(f,_)=>{let x=new Float64Array(2*o);return x[o+_]=1,x});for(let[f,_]of t){let x=s[f],m=s[_];x>=0&&a[x][x]++,m>=0&&a[m][m]++,x>=0&&m>=0&&(a[x][m]--,a[m][x]--)}for(let f=0;f<o;f++){let _=f;for(let m=f+1;m<o;m++)Math.abs(a[m][f])>Math.abs(a[_][f])&&(_=m);[a[f],a[_]]=[a[_],a[f]];let x=a[f][f];for(let m=f;m<2*o;m++)a[f][m]/=x;for(let m=0;m<o;m++){if(m===f||!a[m][f])continue;let M=a[m][f];for(let v=f;v<2*o;v++)a[m][v]-=M*a[f][v]}}let l=(f,_)=>s[f]<0||s[_]<0?0:a[s[f]][o+s[_]],c=(f,_)=>l(f,f)+l(_,_)-2*l(f,_),h=[];for(let f=0;f<e.length;f++)for(let _=f+1;_<e.length;_++)h.push([e[f],e[_]]);let d=(f,_)=>n[f]!==n[_],u=(f,_)=>d(f,_)?i:c(f,_),p=f=>h.length?h.reduce((_,[x,m])=>_+f(x,m),0)/h.length:0;return{base:p(u),after:([f,_])=>{if(d(f,_))return p((m,M)=>n[m]===n[f]&&n[M]===n[_]?c(m,f)+1+c(_,M):n[m]===n[_]&&n[M]===n[f]?c(m,_)+1+c(f,M):u(m,M));let x=c(f,_);return p((m,M)=>{if(d(m,M)||n[m]!==n[f])return u(m,M);let v=l(m,f)-l(m,_)-l(M,f)+l(M,_);return c(m,M)-v*v/(1+x)})}}}var Tr=(i,t)=>i<t?i+","+t:t+","+i;function T1(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(Tr(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function A1(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?Wp(i,t,e):o,c=l?l.base:Pc(i,t,e),h=m=>l?l.after(m):Pc(i,[...t,m],e),d=new Set(t.map(([m,M])=>Tr(m,M))),u=a&&a.length?new Set(a):null;if(n[0]===n[1]||d.has(Tr(n[0],n[1]))||u&&(u.has(n[0])||u.has(n[1])))return{gain:0,p:1,valid:!1};let p=c-h(n),f=Gp(r),_=0,x=new Set(d);x.add(Tr(n[0],n[1]));for(let m=0;m<s;m++){let M=T1(i,x,f,u);if(!M)break;c-h(M)>=p&&_++}return{gain:p,p:(1+_)/(1+s),valid:!0}}function R1(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let c=Wp(i,t,e);return n.map(h=>({link:h,...A1(i,t,e,h,{shuffles:s,seed:r,fast:c,skip:l})})).filter(h=>h.valid&&h.p<o&&h.gain>=a).sort((h,d)=>d.gain-h.gain||h.p-d.p)}function C1(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([c,h])=>Tr(c,h))),o=[],a=new Set(s||[]);for(let c=0;c<i;c++)if(!a.has(c))for(let h=c+1;h<i;h++)!a.has(h)&&!r.has(Tr(c,h))&&o.push([c,h]);if(o.length<=e)return o;let l=Gp(n);for(let c=o.length-1;c>0;c--){let h=Math.floor(l()*(c+1));[o[c],o[h]]=[o[h],o[c]]}return o.slice(0,e).sort((c,h)=>c[0]-h[0]||c[1]-h[1])}function Zp(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:c=null}={}){let h=t.map(([p,f])=>[p,f]),d=[],u=Pc(i,h,e);for(let p=0;p<n;p++){let f=R1(i,h,e,C1(i,h,{max:s,seed:o+p,skip:c}),{shuffles:r,seed:o+p,alpha:a,minGain:l,skip:c})[0];if(!f)break;h=[...h,f.link],d.push(f)}return{added:d,before:u,after:Pc(i,h,e)}}var I1=8,Eu=.1,Yp={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=zp(e.nodes,e.links,{max:80}),c=l.ids.length,h=l.frames.length-1;if(c<3||l.hubs.length<2){let I=()=>Ut(c,"linked note");return t.stat(I()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${Ut(c,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:I,today:()=>null,api:{empty:!0}}}let d=new Map(e.nodes.map(I=>[I.id,I])),u=I=>d.get(l.ids[I]).name,p=new Map(l.ids.map((I,ot)=>[I,ot])),f=l.fed==="hubs"?"hubs":"most linked notes",_=new Set(l.hubs),x=Math.max(...l.D,1e-12),m=I=>(i.scene.add(I),I),M=l.pos.map(I=>I[0]),v=l.pos.map(I=>I[1]),y=(Math.min(...M)+Math.max(...M))/2,S=(Math.min(...v)+Math.max(...v))/2,E=20,g=Math.max(1e-9,...l.pos.map(I=>Math.hypot(I[0]-y,I[1]-S))),w=E/g,R=I=>[(l.pos[I][0]-y)*w,(l.pos[I][1]-S)*w],T=9,D=new Float64Array(c),N=[],V=I=>[R(I)[0],D[I],R(I)[1]],A=()=>{let I=new Float64Array(c);l.bars.forEach(([rt,It],kt)=>{let Ht=Tt[kt]/x;I[rt]+=Ht,I[It]+=Ht});let ot=Math.max(...I,1e-9);for(let rt=0;rt<c;rt++)D[rt]=T*Math.sqrt(I[rt]/ot)*(_.has(rt)?1:.85)},k=new oe,O=new Gt,Z=new Gt(o.bg).lerp(new Gt(o.muted),.55),z=new Gt("#f59e0b"),Q=new Gt(o.accent||"#38bdf8"),K=new Gt(o.fg),$=new H(0,1,0),q=new H,Y=new H,j=new Ze,U=new H,G=m(new de(new be(1,1,1,10,1),new Le({roughness:.5}),l.bars.length)),dt=m(new de(new Se(1,16,12),new Le({roughness:.4}),c));G.frustumCulled=dt.frustumCulled=!1;let pt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=pt?h:0,At=!pt,Ft=null,Ot=n.selected&&p.has(n.selected)?p.get(n.selected):null,bt=null,at=()=>{let I=l.frames[Math.floor(Mt)],ot=l.frames[Math.min(h,Math.floor(Mt)+1)],rt=Mt-Math.floor(Mt);return Array.from(I,(It,kt)=>It+(ot[kt]-It)*rt)},Et=I=>I.filter(ot=>ot/x>=Eu).length,Rt=I=>_.has(I)?.75:.4,Tt=at(),Lt=new Float64Array(c),J=new Float64Array(c).fill(1/0);for(let I=0;I<=h;I++)Tt=l.frames[I],A(),D.forEach((ot,rt)=>{Lt[rt]=Math.max(Lt[rt],ot),J[rt]=Math.min(J[rt],ot)});Tt=at(),A();let St=2,Nt=[..._],Jt=De(Math.max(1,Nt.length),I=>Nt[I]===void 0?[0,-99,0]:V(Nt[I]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),jt=De(l.bars.length*St,(I,ot)=>{let rt=I%l.bars.length,[It,kt]=l.bars[rt],Ht=Tt[rt]/x>=Eu,[W,Pt]=D[It]<=D[kt]?[It,kt]:[kt,It];if(!Ht)return V(W);let gt=(ot*.35+Math.floor(I/l.bars.length)/St+rt*.173)%1,zt=V(W),Bt=V(Pt);return[0,1,2].map(Dt=>zt[Dt]+(Bt[Dt]-zt[Dt])*gt)},{size:8,color:"#fde68a",opacity:.95}),tt=[Jt,jt];for(let I of tt)m(I.object);i.sky({top:"#04060c",haze:"#0e121c"});let ue=()=>{let I=bt??Ot;if(I!=null){let ot=l.bars.map((It,kt)=>It[0]===I||It[1]===I?kt:-1).filter(It=>It>=0),rt=ot.filter(It=>Tt[It]/x>=Eu).length;return`${u(I)} \xB7 ${_.has(I)?"hub \xB7 ":""}${rt} of ${Ut(ot.length,"link")} carry on`}return`${Et(Tt)} of ${Ut(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${f} \xB7 step ${Math.round(Mt)} of ${h}`};function $t(){let I=Mt>=h;t.controls({lines:[I?`The links that carry flow between the ${f}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:At&&!I?"Hold":I?"Grow again":"Play",title:At&&!I?"Hold the growth":I?"Start again from tubes of equal width":"Let the mould grow",run:()=>{Mt>=h&&(Mt=0),At=!(At&&!I),Ft=null,L(),a()}},{label:"Start",title:"Back to tubes of equal width",off:Mt===0,run:()=>{Mt=0,At=!1,Ft=null,L(),a()}},{label:"End",title:"Jump to the finished backbone",off:Mt>=h,run:()=>{Mt=h,At=!1,L(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${f}, and test each against random links`,run:st}]})}function ce(){let I=[],ot=bt??Ot;N.length=0;let rt=(It,kt)=>{kt.at=V(It),N.push([It,kt.at]),I.push(kt)};for(let It of l.hubs.slice(0,4))It!==ot&&rt(It,{text:re(u(It),30),dy:-16,color:o.accent});ot!=null&&rt(ot,{text:re(u(ot),34),strong:!0,dy:-20,run:()=>mt(ot),title:`Open ${u(ot)}`}),t.labels(I)}function L(){Tt=at(),wt(),ce(),$t(),t.stat(ue())}function wt(){A(),l.bars.forEach(([I,ot],rt)=>{let[It,kt,Ht]=V(I),[W,Pt,gt]=V(ot),zt=Math.min(1,Tt[rt]/x),Bt=.05+.4*Math.sqrt(zt);q.set(W-It,Pt-kt,gt-Ht);let Dt=q.length()||1e-6;q.normalize(),Y.set((It+W)/2,(kt+Pt)/2,(Ht+gt)/2),j.setFromUnitVectors($,q),U.set(Bt,Dt,Bt),k.compose(Y,j,U),G.setMatrixAt(rt,k),O.copy(Z).lerp(z,Math.min(1,Math.sqrt(zt)*1.1)),G.setColorAt(rt,O)}),G.instanceMatrix.needsUpdate=!0,G.instanceColor&&(G.instanceColor.needsUpdate=!0);for(let I=0;I<c;I++){let[ot,rt,It]=V(I),kt=I===(bt??Ot),Ht=Rt(I)*(kt?1.4:1);k.makeScale(Ht,Ht,Ht).setPosition(ot,rt,It),dt.setMatrixAt(I,k),O.copy(_.has(I)?Q:Z).lerp(K,_.has(I)?0:.35),kt&&O.copy(K),dt.setColorAt(I,O)}for(let[I,ot]of N)ot[1]=D[I];dt.instanceMatrix.needsUpdate=!0,dt.instanceColor&&(dt.instanceColor.needsUpdate=!0)}function mt(I){Ot=I,L(),a(),s(l.ids[I])}let it=()=>l.ids.flatMap((I,ot)=>[Lt[ot],J[ot]].map(rt=>[R(ot)[0],rt,R(ot)[1]])),P=()=>l.ids.map((I,ot)=>({at:V(ot),r:Rt(ot)*1.3,key:{kind:"note",id:I,tip:`${u(ot)}${_.has(ot)?" \xB7 hub":""}`}})),b=Up({n:c,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((I,ot)=>ot)},u),B=null,X=new Set,nt=()=>{X.clear();for(let I of n.declined||[])X.add(I.from+">"+I.to)};nt();let lt=()=>B?B.rows.filter(I=>!X.has(I.from+">"+I.to)):[],ht=I=>{let ot=I.from+">"+I.to,rt=[p.get(I.from),p.get(I.to)],It=`about 1 in ${Math.max(2,Math.round(1/I.p))}`;return{text:`Link ${u(rt[0])} to ${u(rt[1])}: routes between your ${f} get ${Math.max(1,Math.round(I.pct*100))}% shorter. A random link would do this ${It} times.`,label:"Add link",title:`Add a link between ${u(rt[0])} and ${u(rt[1])}`,run:()=>{X.add(ot),ct(),r("add-link",{from:I.from,to:I.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{X.add(ot),ct(),r("decline-link",{from:I.from,to:I.to})}},{label:"Show",title:`Show ${u(rt[0])}`,run:()=>mt(rt[0])}]}};function st(){let I=Zp(c,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),ot=I.before;B={rows:I.added.map(It=>{let kt={from:l.ids[It.link[0]],to:l.ids[It.link[1]],p:It.p,pct:ot>0?It.gain/ot:0};return ot-=It.gain,kt})},nt(),ct(),t.card(!0)}function ct(){let I=lt(),ot=B&&!I.length?[{text:B.rows.length?"No more links to test.":`No link does better than a random one would. Your ${f} already reach each other about as well as links can.`,label:"Show it",run:()=>{Ot=null,Mt=h,At=!1,L(),a()}}]:[];t.explain({plain:b.plain,about:b.about,legend:Vt,insights:[...I.map(ht),...ot,...b.insights.map(rt=>({text:rt.text,label:rt.label,run:()=>{rt.note!=null?mt(rt.note):(Ot=null,Mt=h,At=!1,L(),a())}}))]})}let Vt=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return ct(),L(),{targets:P,framing:it,keep:()=>l.hubs.flatMap(I=>[[R(I)[0],Lt[I],R(I)[1]],[R(I)[0],J[I],R(I)[1]]]),click(I){I.kind==="note"&&mt(p.get(I.id))},hover(I){let ot=I&&I.kind==="note"?p.get(I.id):null;ot!==bt&&(bt=ot,L())},update(I){"declined"in I&&(n={...n,declined:I.declined},B&&(nt(),ct())),"selected"in I&&(Ot=I.selected&&p.has(I.selected)?p.get(I.selected):null,L())},frame(){if(At&&Mt<h){let I=performance.now();Ft!=null&&(Mt=Math.min(h,Mt+(I-Ft)/1e3*I1)),Ft=I,Mt>=h?(At=!1,L()):(Tt=at(),wt(),t.stat(ue())),a()}else Ft=null},tick(I){for(let ot of tt)ot.tick(I)},stat:ue,today:()=>({text:`${Et(l.frames[h])} of ${Ut(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${f}`,label:"Show it",run:()=>{Ot=null,Mt=h,At=!1,L()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(I=>l.ids[I]),step:()=>Mt,steps:()=>h,playing:()=>At&&Mt<h,widths:()=>Array.from(Tt),final:()=>Array.from(l.D),setStep(I){Mt=Math.max(0,Math.min(h,I)),At=!1,L(),a()},hold(){At=!1,L()},selected:()=>Ot==null?null:l.ids[Ot],carrying:()=>Et(Tt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(V)},dispose(){for(let I of tt)i.scene.remove(I.object),I.object.geometry.dispose(),I.object.material.dispose();for(let I of[G,dt])I.material.dispose(),I.geometry.dispose()}}}};function Uc(i,{linkedOnly:t=!0}={}){let e=ln(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!qe(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var os=i=>{let t=Ve(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};var mi=Math.PI*2,Fc=(i,t,e,n,s)=>[i+n*Math.cos(e)+s*Math.sin(e),t-n*Math.sin(e)+s*Math.cos(e)];function Tu(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n}function Au(i,t,e){let n=1/0;for(let s=1;s<i.length;s++){let[r,o]=i[s-1],a=i[s][0]-r,l=i[s][1]-o,c=Math.max(0,Math.min(1,((t-r)*a+(e-o)*l)/(a*a+l*l||1)));n=Math.min(n,Math.hypot(t-r-a*c,e-o-l*c))}return n}function Ru(i){let t=i.slice(1).map(([n,s],r)=>{let[o,a]=i[r];return{ax:o,az:a,dx:n-o,dz:s-a,run:Math.hypot(n-o,s-a)}}).filter(n=>n.run>1e-9),e=t.reduce((n,s)=>n+s.run,0);return{length:e,at(n){let s=Math.max(0,Math.min(e,n)),r=0;for(;r<t.length-1&&s>t[r].run;)s-=t[r++].run;let o=t[r]||{ax:i[0][0],az:i[0][1],dx:1,dz:0,run:1},a=Math.min(1,s/o.run);return{x:o.ax+o.dx*a,z:o.az+o.dz*a,dx:o.dx/o.run,dz:o.dz/o.run}}}}var Wn=(i,t,e,n=36,s=()=>0)=>Array.from({length:n},(r,o)=>{let a=o/n*mi,l=e+s(o);return[i+l*Math.sin(a),t+l*Math.cos(a)]}),Nc=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],Is=i=>[...i,i[0]];function Xp(i,{from:t,span:e,inner:n,cycle:s,avenue:r}){let o=(S,E)=>[S*Math.sin(E),S*Math.cos(E)],a=(S,E,g)=>{let w=Math.max(2,Math.ceil((g-E)/.09));return Array.from({length:w+1},(R,T)=>o(S,E+(g-E)*T/w))},l=(S,E,g,w)=>[...a(S,g,w),...a(E,g,w).reverse()],c=i.reduce((S,E)=>S+E.n+1,0),h=i.map(S=>Math.max(S.n+1,c/i.length*.4)),d=h.reduce((S,E)=>S+E,0),u=[],p=[],f=[],_=[],x=t;i.forEach((S,E)=>{let g=e*h[E]/d,w=x,R=x+g,T=(w+R)/2;x=R;let D=S.n+(S.hall?1:0),N=[],V=n,A=n;for(let $=0;N.length<D;$++){let[q,Y,j]=s[$%s.length];if(q==="row"){let U=V+Y/2,G=(r/2+1.15)/(U-1.2),dt=2.4/(U-1),pt=g-2*G,Mt=pt<0?0:Math.floor(pt/dt)+1,At=Math.min(Mt,D-N.length),Ft=Array.from({length:At},(Ot,bt)=>T+(bt-(At-1)/2)*dt).sort((Ot,bt)=>Math.abs(Ot-T)-Math.abs(bt-T)||Ot-bt);for(let Ot of Ft){let[bt,at]=o(U,Ot);N.push({x:bt,z:at,a:j>0?Ot:Ot+Math.PI})}At&&(A=V+Y)}else q==="road"?p.push({pts:a(V+Y/2,w,R),w:Y,d:E,r:V}):f.push({poly:l(V,V+Y,w,R),d:E,r:V});V+=Y}let k=s.find($=>$[0]==="road")[1],O=A+k+.1;p.push({pts:a(A+k/2,w,R),w:k,d:E,r:A});let[Z,z]=o(O+1.3,T),[Q,K]=o((n+O)/2,T);u.push({hall:S.hall?N[0]:null,lots:N.slice(S.hall?1:0),poly:l(n,O+1.3+.2,w,R),centre:[Q,K],nameAt:[Z,0,z],edge:O}),_.push([w,R,O])});let m=S=>S.filter(E=>E.r<u[E.d].edge-.2).map(({r:E,...g})=>g),M=e>=mi-1e-6,v=M?_.length:_.length+1,y=Array.from({length:_.length?v:0},(S,E)=>{let g=_[(E-1+_.length)%_.length],w=_[E%_.length],R=Math.max(M||E>0?g[2]:0,M||E<_.length?w[2]:0),T=E<_.length?w[0]:g[1];return{pts:[o(n-.6,T),o(R,T)],w:r,d:-1}});return{blocks:u.map(({edge:S,...E})=>E),roads:[...m(p),...y,{pts:Is(Wn(0,0,n-.6,48)),w:1.2,d:-1}],water:m(f),greens:[{poly:Wn(0,0,n-1.6,36),d:-1}],centre:[0,0],monument:e>=mi-1e-6?[[-1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[0,2.6,0,2.9,.8,1.3,"#e6dcc3"]]:[]}}var P1=i=>Xp(i,{from:0,span:mi,inner:8,avenue:1.8,cycle:[["road",1.2],["row",2.4,-1],["row",2.4,1]]}),U1=i=>Xp(i,{from:Math.PI*.28,span:Math.PI*1.44,inner:9,avenue:1.6,cycle:[["water",1.8],["road",1],["row",2.4,-1],["row",2.4,1],["road",1]]});function N1({n:i,hall:t}){let s=[],r=[2.75],o=2.2+1.1,a=0;for(;s.length<i;){let c=o+1.2,h=c-2.4,d=h<0?0:Math.floor(h*2/2.4)+1,u=a%2===1;for(let[p,f]of[[[0,-1],0],[[-1,0],Math.PI/2],[[1,0],-Math.PI/2],[[0,1],Math.PI]])for(let _=0;_<d&&s.length<i;_++){let x=(_-(d-1)/2)*2.4;s.push({x:p[0]?p[0]*c:x,z:p[1]?p[1]*c:x,a:u?f+Math.PI:f})}o+=2.4,a++,a%2===0&&s.length<i&&(r.push(o+1.1/2),o+=1.1)}r.push(o+1.1/2);let l=o+1.1+.1;return{lots:s,hall:t?{x:0,z:0,a:0}:null,green:2.2,streets:r,half:l,front:l+1.3}}function F1(i){let t=i.map(N1),e=h=>h.half*2,n=h=>h.half+h.front,s=Math.max(Math.sqrt(t.reduce((h,d)=>h+e(d)*n(d),0)*1.5),...t.map(e)),r=[];t.forEach((h,d)=>{let u=r[r.length-1];u&&u.width+e(h)<=s?(u.list.push([h,d]),u.width+=e(h),u.deep=Math.max(u.deep,n(h))):r.push({list:[[h,d]],width:e(h),deep:n(h)})});let o=[],a=[],l=[],c=0;for(let h of r){let d=-h.width/2;for(let[u,p]of h.list){let f=d+u.half,_=c+(h.deep-n(u))/2+u.half;d+=e(u);let x=m=>m&&{x:m.x+f,z:m.z+_,a:m.a};o[p]={lots:u.lots.map(x),hall:x(u.hall),poly:Nc(f-u.half,_-u.half,f+u.half,_+u.front),centre:[f,_],nameAt:[f,0,_+u.front-.1]},l.push({poly:Nc(f-u.green,_-u.green,f+u.green,_+u.green),d:p});for(let m of u.streets)a.push({pts:Is(Nc(f-m,_-m,f+m,_+m)),w:1.1,d:p})}c+=h.deep}return{blocks:o,roads:a,water:[],greens:l,centre:[0,c/2]}}function Jp(i,t,e=1){let n=[];return i.forEach((s,r)=>{let o=r?null:[0,0];for(let[a,[l,c]]of n.entries())for(let h=0;r&&h<48;h++){let d=h/48*mi,u=i[a]+s+t,p=l+u*Math.sin(d),f=c+u*Math.cos(d),_=p*p+f*f*e;(!o||_<o[2])&&n.every(([x,m],M)=>Math.hypot(p-x,f-m)>=i[M]+s+t-.01)&&(o=[p,f,_])}n.push([o[0],o[1]])}),n}function D1({n:i,hall:t}){let n=[],s=[],r=c=>2.7+3.5*c/mi,o=0,a=r(0);for(;n.length<i;){let c=r(o);n.push({x:c*Math.sin(o),z:c*Math.cos(o),a:o+Math.PI}),a=c,o+=2.55/(c-.35)}for(let c=0;c<=o;c+=.15){let h=r(c)+1.75;s.push([h*Math.sin(c),h*Math.cos(c)])}let l=a+3.5/2+.5;return{lots:n,hall:t?{x:0,z:0,a:0}:null,lane:s.filter(([c,h])=>Math.hypot(c,h)<=l),r:l+1.3}}function L1(i){let t=i.map(D1),e=Jp(t.map(o=>o.r),.7,1.8),n=[],s=[],r=[];return t.forEach((o,a)=>{let[l,c]=e[a],h=u=>u&&{x:u.x+l,z:u.z+c,a:u.a},d=Wn(l,c,o.r,30,u=>.25*Math.abs(Math.sin(u*2.3+a)));n.push({lots:o.lots.map(h),hall:h(o.hall),poly:d,centre:[l,c],nameAt:[l,0,c+o.r-.1]}),s.push({pts:o.lane.map(([u,p])=>[u+l,p+c]),w:1,d:a}),r.push({poly:Wn(l,c,1.3,14),d:a})}),{blocks:n,roads:s.filter(o=>o.pts.length>1),water:[],greens:r,centre:e[0]||[0,0]}}function k1(i){let s=f=>11.5+8*f/mi,r=(f,_=0)=>{let x=s(f)+_;return[x*Math.sin(f),x*Math.cos(f)]},o=(f,_,x)=>{let m=Math.max(2,Math.ceil((_-f)/.09));return Array.from({length:m+1},(M,v)=>r(f+(_-f)*v/m,x))},a=(f,_,x,m)=>[...o(f,_,x),...o(f,_,m).reverse()],l=[],c=[],h=[],d=0;i.forEach(({n:f,hall:_},x)=>{let m=d,M=m+(5-2.2)/s(m),v=[],y=f+(_?1:0),S=R=>2.45/(s(R)-2.2);d+=5/s(d);let E=d;for(;v.length<y;){for(let R of[-1,1])if(v.length<y){let[T,D]=r(d,R*1.2);v.push({x:T,z:D,a:R>0?d:d+Math.PI})}E=d,d+=S(d)}d=E+1.65/(s(E)-2.2);let[g,w]=r(M);l.push({hall:_?v[0]:null,lots:v.slice(_?1:0),poly:a(m,d,-3.35,3.35),centre:r((m+d)/2),nameAt:[g,0,w]});for(let R of[-2.85,2.85])c.push({pts:o(m,d,R),w:.9,d:x});c.push({pts:[r(m+.5/s(m),-2.85),r(m+.5/s(m),2.85)],w:.9,d:x}),h.push({poly:a(m,d,3.4,4.6),d:x})});let u=[[5,"#8d8a83"],[3.8,"#e8e4da"],[3,"#3f4a56"],[2.4,"#e8e4da"],[1.8,"#3f4a56"],[1.2,"#e8e4da"],[.7,"#facc15"]].map(([f,_],x)=>[0,.45+x*.8,0,f,x%2||!x?.9:.7,f,_]),p=[...Is(Wn(0,0,6.8,36)),...Is(Wn(0,0,5.4,36)).reverse()];return{blocks:l,roads:[...c,{pts:Is(Wn(0,0,4.6,36)),w:.9,d:-1}],water:[...h,{poly:p,d:-1}],greens:[{poly:Wn(0,0,4,28),d:-1}],monument:u,centre:[0,0]}}function B1({n:i,hall:t}){let e=[],n=[2],s=3.5,r=0,o=s;for(;e.length<i;){let a=Math.asin(Math.min(.95,1.75/(s-.9))),l=(2.4+.05)/(s-.9),c=mi-a*2,h=Math.max(1,Math.floor(c/l)),d=Math.min(h,i-e.length),u=Array.from({length:h},(p,f)=>a+c/h*(f+.5)).sort((p,f)=>Math.abs(p-Math.PI)-Math.abs(f-Math.PI)||p-f).slice(0,d);for(let p of u)e.push({p,r:s,a:r%2?p:p+Math.PI});o=s,s+=2.4,r++,r%2===0&&e.length<i&&(n.push(s-2.4+1.7),s+=1)}return{lots:e,hall:!!t,lanes:n,r:o+2.45}}function O1(i){let t=i.map(B1),e=.5,n=(v,y)=>2*Math.asin(Math.min(1,(v.r+.15)/y)),s=v=>{let y=t.slice(0,v),S=t.slice(v),E=Jp(y.map(A=>A.r),.4),g=A=>(E.reduce((k,O)=>Math.min(k,O[A]),0)+E.reduce((k,O)=>Math.max(k,O[A]),0))/2,w=g(0),R=g(1),T=E.map(([A,k])=>[A-w,k-R]),D=T.reduce((A,[k,O],Z)=>Math.max(A,Math.hypot(k,O)+y[Z].r),0),N=S.reduce((A,k)=>Math.max(A,k.r),0),V=D+N+2.8;for(;S.reduce((A,k)=>A+n(k,V),0)>mi-e;)V+=.5;return{k:v,spots:T,outer:N,R:V,extent:V+N}},r=s(Math.min(1,t.length));for(let v=2;v<=Math.floor(t.length/2);v++){let y=s(v);y.extent<r.extent-.01&&(r=y)}let{k:o,spots:a,outer:l,R:c}=r,h=t.slice(o),d=[];h.forEach((v,y)=>y%2?d.unshift(y+o):d.push(y+o));let u=(mi-e-h.reduce((v,y)=>v+n(y,c),0))/(h.length||1),p=c-l-1,f=[],_=[],x=[],m=(v,y,S,E,g)=>{let w=t[v],R=T=>({x:y+T.r*Math.sin(E+T.p),z:S+T.r*Math.cos(E+T.p),a:E+T.a});f[v]={lots:w.lots.map(R),hall:w.hall?{x:y,z:S,a:E}:null,poly:Wn(y,S,w.r,40),centre:[y,S],nameAt:[y,0,S+w.r-.1]},x.push({poly:Wn(y,S,1.4,16),d:v});for(let T of w.lanes)_.push({pts:Is(Wn(y,S,T,36)),w:.9,d:v});g>2&&_.push({pts:[2,g].map(T=>[y+T*Math.sin(E),S+T*Math.cos(E)]),w:.9,d:v})},M=e/2;for(let v of d){let y=n(t[v],c)+u,S=M+y/2;M+=y,m(v,c*Math.sin(S),c*Math.cos(S),S+Math.PI,c-p)}return a.forEach(([v,y],S)=>m(S,v,y,0,0)),h.length&&_.push({pts:Is(Wn(0,0,p,72)),w:1,d:-1}),{blocks:f,roads:_,water:[],greens:x,centre:[0,0],inside:o}}function V1(i){let t=i.reduce((v,y)=>v+y.n+1,0),e=Math.max(2,2*Math.round(Math.sqrt(t/3)/2)),n=v=>2.5+v*2.4+Math.floor(v/2)*.9,s=n(e/2-1)+3,r=i.map(v=>Math.max(1,Math.ceil((v.n+(v.hall?1:0))/e))),o=r.reduce((v,y)=>v+y*2.4+2.4,0),a=Math.max(o/1.5,s*3.5),l=(v,y)=>[(a-y)*Math.sin(v),a-(a-y)*Math.cos(v)],c=(v,y,S)=>{let E=Math.max(2,Math.ceil(Math.abs(y-v)/.03));return Array.from({length:E+1},(g,w)=>l(v+(y-v)*w/E,S))},h=(2.4+.05)/(a-s),d=2.1/(a-s),u=3.6/(a-s),p=[u,u],f=[],_=[];i.forEach(({n:v,hall:y},S)=>{let E=S%2,g=E?-1:1,w=p[E],R=w+r[S]*h+d;p[E]=R;let T=v+(y?1:0),D=[];for(let K=0;K<e/2&&D.length<T;K++)for(let $ of[1,-1])for(let q=0;q<r[S]&&D.length<T;q++){let Y=g*(w+d/2+(q+.5)*h),j=$*n(K),[U,G]=l(Y,j);D.push({o:j,lot:{x:U,z:G,a:-Y+($>0==(K%2===0)?Math.PI:0)}})}let N=D.reduce((K,$)=>Math.max(K,$.o),0)+2.5,V=D.reduce((K,$)=>Math.min(K,$.o),0)-1.4,A=Math.min(g*w,g*R),k=Math.max(g*w,g*R),O=(A+k)/2,Z=D.map(K=>K.lot),[z,Q]=l(O,N-.1);f[S]={hall:y?Z[0]:null,lots:Z.slice(y?1:0),poly:[...c(A,k,V),...c(A,k,N).reverse()],centre:l(O,0),nameAt:[z,0,Q]};for(let K=2;K<e/2;K+=2)for(let $ of[1,-1]){let q=$*(n(K)-1.2-.45);q<N&&q>V&&_.push({pts:c(A,k,q),w:.9,d:S})}_.push({pts:[l(g*R,V),l(g*R,N-.4)],w:1,d:S})});let x=[-p[1],p[0]],m=s+3;_.push({pts:c(x[0],x[1],0),w:2,d:-1});for(let v of[-2.2,2.2])_.push({pts:[[v,-m-6],[v,m+6]],w:.9,d:-1});let M=[[-.45,3,-m-5,.55,6,1.1,"#e8e4da"],[.45,3,-m-5,.55,6,1.1,"#e8e4da"],[0,.35,-m-5,3.2,.7,2.2,"#cfd4dc"],[0,3.4,-m-5,.5,.25,.5,"#cfd4dc"]];return{blocks:f,roads:_,water:[],greens:[{poly:Nc(-1.5,2,1.5,m+6),d:-1}],monument:M,centre:[0,0]}}var Ar=[{id:"radial",name:"Paris",continent:"Europe",like:"Paris round the Arc de Triomphe: avenues fan out from a central square",build:P1},{id:"canals",name:"Amsterdam",continent:"Europe",like:"Amsterdam's canal belt: curved rows of houses with water between them",build:U1},{id:"wards",name:"Savannah",continent:"North America",like:"Savannah: each district is built round its own green square",build:F1},{id:"oldtown",name:"Siena",continent:"Europe",like:"Siena's quarters: round neighbourhoods, each with a lane winding out from its hall",build:L1},{id:"spiral",name:"Edo",continent:"Asia",like:"Edo, old Tokyo: streets and moats spiral out from the castle",build:k1},{id:"rings",name:"Ba-ila",continent:"Africa",like:"a Ba-ila village in Zambia: rings of houses, themselves set round one great ring",build:O1},{id:"wings",name:"Bras\xEDlia",continent:"South America",like:"Bras\xEDlia: superblocks along two curved wings, either side of a ceremonial avenue",build:V1}],Dc=i=>Ar.find(t=>t.id===i)||Ar[0];function jp(i,t){let e=Dc(i).build(t),n=[...[...e.blocks,...e.water,...e.greens].flatMap(u=>u.poly),...e.roads.flatMap(u=>u.pts),...(e.monument||[]).flatMap(([u,,p,f,,_])=>[[u-f/2,p-_/2],[u+f/2,p+_/2]])];if(!e.blocks.length)return{blocks:[],roads:[],water:[],greens:[],monument:[],centre:[0,0],bounds:{x:[-6,6],z:[-6,6]}};let s=u=>[n.reduce((p,f)=>Math.min(p,f[u]),1/0),n.reduce((p,f)=>Math.max(p,f[u]),-1/0)],r=s(0),o=s(1),a=-(r[0]+r[1])/2,l=-(o[0]+o[1])/2,c=([u,p])=>[u+a,p+l],h=u=>u&&{x:u.x+a,z:u.z+l,a:u.a},d=u=>({...u,poly:u.poly.map(c)});return{...e.inside?{inside:e.inside}:{},blocks:e.blocks.map(u=>({lots:u.lots.map(h),hall:h(u.hall),poly:u.poly.map(c),centre:c(u.centre),nameAt:[u.nameAt[0]+a,0,u.nameAt[2]+l]})),roads:e.roads.map(u=>({...u,pts:u.pts.map(c)})),water:e.water.map(d),greens:e.greens.map(d),centre:c(e.centre),monument:(e.monument||[]).map(([u,p,f,..._])=>[u+a,p,f+l,..._]),bounds:{x:[r[0]+a,r[1]+a],z:[o[0]+l,o[1]+l]}}}var Ae=256;function z1(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var hn=(i,t=1)=>{let e=Math.max(0,Math.min(255,Math.round(i*255)));return`rgba(${e},${e},${e},${t})`},aa=(i,t,e,n)=>{for(let s of[0,Ae,-Ae])for(let r of[0,Ae,-Ae])i+s>-e&&i+s<Ae+e&&t+r>-e&&t+r<Ae+e&&n(i+s,t+r)};function Lc(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let c=t()*Ae,h=t()*Ae,d=n+t()*(s-n),u=r+t()*(o-r);aa(c,h,d,(p,f)=>{let _=i.createRadialGradient(p,f,0,p,f,d);_.addColorStop(0,hn(u,a)),_.addColorStop(1,hn(u,0)),i.fillStyle=_,i.fillRect(p-d,f-d,d*2,d*2)})}}function Cu(i,t,e,n,[s,r],o=1){for(let a=0;a<e;a++)i.fillStyle=hn(s+t()*(r-s),o),i.fillRect(t()*Ae,t()*Ae,n,n)}function G1(i,t,e,n,[s,r],o=0){let a=Ae/e;for(let l=0;l<e;l++)for(let c=0;c<e;c++){let h=(c+l%2*o)*a,d=s+t()*(r-s);aa(h%Ae,l*a,a,(u,p)=>{i.fillStyle=hn(n),i.fillRect(u,p,a,a),i.fillStyle=hn(d),i.fillRect(u+1.5,p+1.5,a-3,a-3),i.fillStyle=hn(1,.35),i.fillRect(u+1.5,p+1.5,a-3,1.5)})}}var qp={asphalt:{units:3,paint(i,t){i.fillStyle=hn(.86),i.fillRect(0,0,Ae,Ae),Lc(i,t,70,[12,50],[.7,1],.5),Cu(i,t,5200,2,[.55,1],.8)}},paving:{units:3.2,paint(i,t){G1(i,t,4,.55,[.8,.99],.5),Cu(i,t,1800,2,[.65,1],.45),Lc(i,t,24,[10,40],[.6,1],.25)}},grass:{units:14,paint(i,t){i.fillStyle=hn(.84),i.fillRect(0,0,Ae,Ae),Lc(i,t,140,[8,44],[.62,1],.6);for(let e=0;e<2600;e++)i.fillStyle=hn(.55+t()*.45,.75),i.fillRect(t()*Ae,t()*Ae,1.5,3+t()*4)}},gravel:{units:2,paint(i,t){i.fillStyle=hn(.82),i.fillRect(0,0,Ae,Ae);for(let e=0;e<1500;e++){let n=t()*Ae,s=t()*Ae,r=2+t()*6;aa(n,s,r,(o,a)=>{i.fillStyle=hn(.5+t()*.5),i.beginPath(),i.arc(o,a,r/2,0,Math.PI*2),i.fill()})}}},cobble:{units:2.6,paint(i,t){i.fillStyle=hn(.5),i.fillRect(0,0,Ae,Ae);let e=8,n=Ae/e;for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=.72+t()*.28,a=t()*4-2;aa(((r+s%2*.5)*n+n/2)%Ae,s*n+n/2+a,n,(l,c)=>{i.fillStyle=hn(o),i.beginPath(),i.ellipse(l,c,n*.44,n*.4,0,0,Math.PI*2),i.fill(),i.fillStyle=hn(1,.35),i.beginPath(),i.ellipse(l-3,c-4,n*.2,n*.14,0,0,Math.PI*2),i.fill()})}}},plaster:{units:2.4,paint(i,t){i.fillStyle=hn(.9),i.fillRect(0,0,Ae,Ae),Lc(i,t,60,[14,60],[.76,1],.45),Cu(i,t,2600,2,[.72,1],.5);for(let e=0;e<Ae;e+=32)i.fillStyle=hn(.62,.5),i.fillRect(0,e,Ae,1.5)}},water:{units:12,paint(i,t){i.fillStyle=hn(.78),i.fillRect(0,0,Ae,Ae);for(let e=0;e<420;e++){let n=t()*Ae,s=t()*Ae,r=8+t()*38,o=t()<.5?1:.55;aa(n,s,r,(a,l)=>{i.strokeStyle=hn(o,.4),i.lineWidth=1.5,i.beginPath(),i.ellipse(a,l,r/2,2.5,0,0,Math.PI),i.stroke()})}}}},Iu=new Map;function H1(i){if(!Iu.has(i)){let t=document.createElement("canvas");t.width=t.height=Ae,qp[i].paint(t.getContext("2d"),z1(i)),Iu.set(i,t)}return Iu.get(i)}function kn(i,t,{units:e=qp[t].units,strength:n=1}={}){let s=new $n(H1(t));return s.wrapS=s.wrapT=Xi,s.anisotropy=8,i.userData.surface=s,i.addEventListener("dispose",()=>s.dispose()),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{surfaceMap:{value:s},surfaceUnits:{value:e},surfaceStrength:{value:n}}),r.vertexShader=`varying vec3 vSurfaceAt;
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
      diffuseColor.rgb *= mix(1.0, texture2D(surfaceMap, surfaceUv / surfaceUnits).r / 0.88, surfaceStrength);`)},i.customProgramCacheKey=()=>"surface",i.needsUpdate=!0,i}var Rr=5,Oi=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Ye=(i,t)=>Ve(`land:${i}:${t}`)%1e5/1e5;function Ps(i,t){let e=Math.floor(i),n=Math.floor(t),s=Oi(0,1,i-e),r=Oi(0,1,t-n),o=Ye(e,n)+(Ye(e+1,n)-Ye(e,n))*s,a=Ye(e,n+1)+(Ye(e+1,n+1)-Ye(e,n+1))*s;return o+(a-o)*r}var Qp=(i,t,e)=>[(t-i.x)*Math.cos(i.turn)+(e-i.z)*Math.sin(i.turn),(e-i.z)*Math.cos(i.turn)-(t-i.x)*Math.sin(i.turn)],Pu=(i,t,e)=>{let[n,s]=Qp(i,t,e);return Math.abs(n)<=i.w/2&&Math.abs(s)<=i.d/2};function W1(i){let t=(i.x[0]+i.x[1])/2,e=(i.z[0]+i.z[1])/2,n=i.x[1]-i.x[0],s=i.z[1]-i.z[0],r=Math.max(n,s,30),o=r*4,a=Math.min(14,r*.16),l=(g,w)=>Math.hypot(Math.max(i.x[0]-Rr-g,0,g-i.x[1]-Rr),Math.max(i.z[0]-Rr-w,0,w-i.z[1]-Rr)),c=r*.2,h={x:i.x[1]+Rr+c*1.25,z:e+s*.15,r:c,level:-.35},d=(g,w)=>{let R=l(g,w);if(R===0)return 0;let T=Oi(r*.25,r*1.1,R)*(.25+Ps(g/26,w/26)*.55+Ps(g/9,w/9)*.2)*a,D=Oi(0,r*.3,R)*(Ps(g/14+40,w/14+40)-.45)*1.2,N=1-Oi(c*.75,c*1.35,Math.hypot(g-h.x,w-h.z));return(T+D)*(1-N)-1.6*N},u=(g,w)=>l(g,w)>1.5&&Math.hypot(g-h.x,w-h.z)>c*1.2,p=[],f=[],_=Math.max(2.4,r/28),x=o*.6;for(let g=-x;g<=x;g+=_)for(let w=-x;w<=x;w+=_){let R=t+g+(Ye(g,w)-.5)*_,T=e+w+(Ye(w,g)-.5)*_;if(!u(R,T)||Math.hypot(g,w)>x)continue;let D=Ps(R/17+7,T/17+7),N=Ye(R,T);(D>.55?N<.75:N<.05)?p.push({x:R,y:d(R,T),z:T,size:.6+Ye(T,R)*.9,kind:Ps(R/31,T/31)>.5?1:0}):N>.975&&f.push({x:R,y:d(R,T),z:T,size:.25+Ye(T,R)*.7,turn:N*90})}let m=[],M=13,v=Math.hypot(n,s)/2+36;for(let g=-v;g<=v;g+=M)for(let w=-v;w<=v;w+=M){let R=t+g+(Ye(g,w+1)-.5)*3,T=e+w+(Ye(w,g+1)-.5)*3,D=6+Ye(R,1)*5,N=5+Ye(T,2)*4,V=Math.hypot(D,N)/2;l(R,T)+Rr>V+1&&l(R,T)<r*.5&&Math.hypot(R-h.x,T-h.z)>V+c*1.35&&Ye(R,3)<.7&&m.push({x:R,z:T,w:D,d:N,turn:(Ye(R,T+5)-.5)*.5,kind:Math.floor(Ye(T,R+5)*3)})}let y=[],S=1.7,E=24;for(let g=i.x[0]-E;g<=i.x[1]+E;g+=S)for(let w=i.z[0]-E;w<=i.z[1]+E;w+=S){let R=g+(Ye(g,w+9)-.5)*S,T=w+(Ye(w,g+9)-.5)*S,D=Math.hypot(Math.max(i.x[0]-R,0,R-i.x[1]),Math.max(i.z[0]-T,0,T-i.z[1]));Math.max(i.x[0]-R,R-i.x[1],i.z[0]-T,T-i.z[1])<2.6||Math.hypot(R-h.x,T-h.z)<c*1.2||m.some(N=>Pu(N,R,T))||Ps(R/8+3,T/8+3)>.5&&Ye(R,T+11)<.6*(1-Oi(8,E,D))&&y.push({x:R,y:d(R,T),z:T,size:.18+Ye(T,R+11)*.3})}return{height:d,reach:o,mid:[t,e],lake:h,trees:p.filter(g=>!m.some(w=>Pu(w,g.x,g.z))),rocks:f,bushes:y,fields:m}}var Zn={meadow:"#5f8a52",dry:"#8a9a5b",high:"#7c7f72",shore:"#bfae84",water:"#3d7ea6",trunk:"#6b4f3a",pine:"#3f7a4f",leaf:"#6f9e48",rock:"#8d9096",bush:"#55803f",fields:["#c3ab5a","#8c6a45","#86ad4f"]};function Kp(i,{core:t,base:e,dim:n=.3,floor:s=-.16}){let r=W1(t),o=new Je,a=A=>new Gt(A).lerp(new Gt(e),n),l=A=>(A.userData.backdrop=!0,A.frustumCulled=!1,o.add(A),A),c=new ei(r.reach*2,r.reach*2,360,360).rotateX(-Math.PI/2),h=c.getAttribute("position"),d=[],u=a(Zn.meadow),p=a(Zn.dry),f=a(Zn.high),_=a(Zn.shore),x=new Gt,m=Zn.fields.map(a);for(let A=0;A<h.count;A++){let k=h.getX(A)+r.mid[0],O=h.getZ(A)+r.mid[1],Z=r.height(k,O);h.setXYZ(A,k,s+Z,O),x.copy(u).lerp(p,Oi(.35,.75,Ps(k/21+90,O/21+90))).lerp(f,Oi(5,11,Z)).lerp(_,1-Oi(r.lake.r*1.05,r.lake.r*1.4,Math.hypot(k-r.lake.x,O-r.lake.z)));let z=r.fields.find(Q=>Pu(Q,k,O));z&&x.copy(m[z.kind]).multiplyScalar(Math.floor(Qp(z,k,O)[1]/1.3)%2?.88:1.04),d.push(x.r,x.g,x.b)}c.setAttribute("color",new te(d,3)),c.computeVertexNormals();let M=kn(i.material("matte","#ffffff"),"grass");M.vertexColors=!0,l(new le(c,M));let v=kn(i.material("metal",a(Zn.water)),"water");v.roughness=.18,v.metalness=.55,l(new le(new Pi(r.lake.r*1.3,64).rotateX(-Math.PI/2),v)).position.set(r.lake.x,s+r.lake.level,r.lake.z);let y=new oe,S=new Ze,E=new H,g=new H,w=new un,R=(A,k,O,Z,z)=>{let Q=l(new de(k,O,Math.max(1,A.length)));return Q.count=A.length,A.forEach((K,$)=>{Z(K),Q.setMatrixAt($,y.compose(E,S,g)),z&&Q.setColorAt($,z(K,$))}),Q},T=(A,k,O=A.size)=>{S.identity(),E.set(A.x,s+A.y+k*A.size,A.z),g.setScalar(O)},D=(A,k)=>a(A).multiplyScalar(.8+k%7*.065),N=r.trees.filter(A=>A.kind===0),V=r.trees.filter(A=>A.kind===1);return R(r.trees,new be(.09,.13,.7,5),i.material("matte",a(Zn.trunk)),A=>T(A,.35)),R(N,new ti(.62,1.2,8),i.material("matte","#ffffff"),A=>T(A,.95),(A,k)=>D(Zn.pine,k)),R(N,new ti(.45,.95,8),i.material("matte","#ffffff"),A=>T(A,1.55),(A,k)=>D(Zn.pine,k+2)),R(V,new An(.65,1),i.material("matte","#ffffff"),A=>T(A,1.15),(A,k)=>D(Zn.leaf,k)),R(r.bushes,new An(1,0),i.material("matte","#ffffff"),A=>{S.identity(),E.set(A.x,s+A.y+A.size*.45,A.z),g.set(A.size,A.size*.75,A.size)},(A,k)=>D(Zn.bush,k)),R(r.rocks,new mo(.7),kn(i.material("matte",a(Zn.rock)),"gravel"),A=>{S.setFromEuler(w.set(A.turn,A.turn*1.7,0)),E.set(A.x,s+A.y+A.size*.15,A.z),g.set(A.size,A.size*.7,A.size)}),{group:o,layout:r,counts:{trees:r.trees.length,rocks:r.rocks.length,bushes:r.bushes.length,fields:r.fields.length,water:1}}}var Z1=(i,t,e)=>e(i)?0:t(i)>.3?2:1,Cr=1.7;function Y1(i,{now:t=Date.now(),plan:e}={}){let n=ln(i.nodes),s=br(i.nodes),r=ss(i),o=Uc(i),a=jp(e,o.map(y=>({n:y.notes.length,hall:!!y.moc}))),l=[],c=new Set;o.forEach((y,S)=>{let E=a.blocks[S];[y.x,y.z]=E.centre,y.nameAt=E.nameAt,y.notes.forEach((g,w)=>{let R=Math.max(.7,Math.min(1.8,.35+Math.log1p(g.words||0)*.2)),T=.9+9*Math.sqrt(Math.max(0,n(g)));l.push({n:g,...E.lots[w],w:R,h:T,kind:"tower",d:S,level:Z1(g,s,r)}),c.add(g.id)}),y.moc&&(l.push({n:y.moc,...E.hall,w:1.4,h:1.1,kind:"hall",d:S,level:2}),c.add(y.moc.id)),y.cars=Math.round(2+10*Math.min(1,y.notes.reduce((g,w)=>g+s(w),0)/6))});let h=i.nodes.filter(y=>!qe(y)&&!c.has(y.id)).sort((y,S)=>Ve(y.id)-Ve(S.id)||(y.id<S.id?-1:1)),d=Math.max(a.bounds.x[1]-a.bounds.x[0],12),u=a.bounds.z[1]+3,p=Math.max(1,Math.min(Math.floor((d-2)/Cr),Math.max(8,Math.ceil(Math.sqrt(h.length*6))))),f=Math.ceil(h.length/p);h.forEach((y,S)=>{let E=Math.floor(S/p),g=Math.min(p,h.length-E*p);l.push({n:y,x:(S%p-(g-1)/2)*Cr,z:u+E*Cr,a:0,w:.7,h:.8,kind:"stall",d:-1,level:1})});let _=h.length?{x:0,z:u+(f-1)*Cr/2,w:Math.min(d,Math.min(p,h.length)*Cr+.4),deep:f*Cr+.8,notes:h.length}:null,x=t-7*864e5,m=y=>typeof y.n.born=="string"?Date.parse(y.n.born):NaN,M=l.filter(y=>y.kind==="tower"&&m(y)>=x).sort((y,S)=>m(S)-m(y)).slice(0,15).map(y=>y.n.id),v=l.filter(y=>y.kind==="tower").sort((y,S)=>S.h-y.h||(y.n.id<S.n.id?-1:1)).slice(0,3).map(y=>y.n.id);return{plan:Dc(e).id,town:a,towers:l,districts:o,front:u,fresh:M,landmarks:v,market:_,bounds:{x:[-d/2,d/2],z:[a.bounds.z[0],_?_.z+_.deep/2+.5:u]}}}function Fu(i=3){let t=new Map,e=(s,r)=>s*4096+r,n=s=>Math.floor(s/i);return{add(s,r,o,a=r,l=o){for(let c=n(r);c<=n(a);c++)for(let h=n(o);h<=n(l);h++){let d=e(c,h);t.has(d)||t.set(d,[]),t.get(d).push(s)}},near:(s,r)=>t.get(e(n(s),n(r)))||[]}}function X1(i){let t=Fu(),e=Fu();for(let a of i.towers)t.add(a,a.x-3,a.z-3,a.x+3,a.z+3);return i.town.roads.forEach(a=>a.pts.slice(1).forEach(([l,c],h)=>{let[d,u]=a.pts[h],p=a.w/2+2;e.add({road:a,seg:[[d,u],[l,c]]},Math.min(l,d)-p,Math.min(c,u)-p,Math.max(l,d)+p,Math.max(c,u)+p)})),{built:(a,l,c=0)=>t.near(a,l).some(h=>{let[d,u]=Fc(0,0,-h.a,a-h.x,l-h.z);return Math.abs(d)<h.w/2+c&&Math.abs(u)<h.w/2+c}),onStreet:(a,l,c=0,h=null)=>e.near(a,l).some(d=>d.road!==h&&Au(d.seg,a,l)<d.road.w/2+c),wet:(a,l)=>i.town.water.some(c=>Tu(c.poly,a,l)),named:(a,l)=>i.districts.some(c=>Math.hypot(a-c.nameAt[0],l-c.nameAt[2])<1.4)}}function $p(i,t,e=-.17){let n=i.map(s=>new rr(s.map(([r,o])=>new Wt(r,-o))));return new wo(n,{depth:t-e,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,e,0)}var tm=([i,t],[e,n],s,r=0)=>[(i+e)/2,(t+n)/2,Math.hypot(e-i,n-t)+r,s,Math.atan2(t-n,e-i)];function J1(i,t){let e=(l,c)=>{let h=document.createElement("canvas");h.width=h.height=256;let d=h.getContext("2d");d.scale(2,2),d.fillStyle=l;for(let p=0;p<8;p++)for(let f=0;f<8;f++){let _=Ve(`${i}:${f}:${p}`)%1e3/1e3,x=_<i;c(d,x,_,f,p)}let u=new $n(h);return u.wrapS=u.wrapT=Xi,u.anisotropy=8,u},n=(l,c,h)=>l.fillRect(c*16+3,h*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,c,h,d,u)=>{l.fillStyle=c?t.lit[(d+u*3)%t.lit.length]:t.pane,l.globalAlpha=c?s(h):.75,n(l,d,u),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(d*16+3,u*16+2,10,1),l.fillStyle="#fff",l.fillRect(d*16+2,u*16+14,12,1),l.globalAlpha=.85,l.fillStyle=t.wall,l.fillRect(d*16+7.6,u*16+3,.8,11),l.fillRect(d*16+3,u*16+6.6,10,.8),l.globalAlpha=.16,l.fillStyle="#000",l.fillRect(d*16,u*16,16,.8),l.globalAlpha=.4,l.fillStyle="#fff",l.fillRect(d*16,u*16+.8,16,.5);for(let p=0;p<5;p++){let f=Ve(`wall:${d}:${u}:${p}`);l.globalAlpha=.07,l.fillStyle=p%2?"#000":"#fff",l.fillRect(d*16+f%15,u*16+(p%2?1.6:14.8),1,1)}}),o=e("#000",(l,c,h,d,u)=>{c&&(l.globalAlpha=s(h),l.fillStyle=t.lit[(d+u*3)%t.lit.length],n(l,d,u))}),a=e("#e8e8e8",(l,c,h,d,u)=>{l.fillStyle=c?"#808080":"#202020",n(l,d,u)});return r.colorSpace=o.colorSpace=on,{colour:r,shine:o,gloss:a}}var Yn=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),Uu=["#e5e7eb","#475569","#b91c1c","#1d4ed8","#0f766e"],Nu=2.4,Du="#e5e7eb",la="#facc15",em="#5e626d",j1="#6b7280",q1={night:!1,stage:{fog:[55,135],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",green:"#6f9e55",water:"#4d86ad",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",land:{dim:.75,light:.15},cobble:"#c2b8a3",door:"#4a3428",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:em,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Yn(i,em,.72):Yn(i,"#ffffff",.18),cars:["#f87171","#fef08a"],awnings:["#b91c1c","#0f766e","#b45309"],kerb:0,tint:.86},Q1={night:!0,stage:{fog:[55,170],ambient:.55,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",green:"#1f3d33",water:"#1b3358",land:{dim:.85,light:.85},cobble:"#3b4264",door:"#b98a45",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:j1,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Yn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"],awnings:["#f472b6","#22d3ee","#facc15"],kerb:.85,tint:.7},nm=i=>i&&i.night?Q1:q1,K1=(i,t)=>({stat:e=>`${Ut(e.towers,"building")} \xB7 ${e.fresh} new this week \xB7 tallest: ${e.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time. The streets are laid out like ${t.like}.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:la,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:Du,text:"hall = the topic's map"}]}),im={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...nm(i).stage,whole:!0}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=nm(n),c=Dc(n.plan),h=Ar[(Ar.indexOf(c)+1)%Ar.length],d=K1(l,c),u=Y1(e,{plan:c.id}),p=u.towers,f=p.filter(C=>C.kind!=="stall");if(f.length<3){let C=()=>Ut(p.length,"note");return t.stat(C()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${Ut(f.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:C,today:()=>null,api:{empty:!0}}}let _=new Map(p.map(C=>[C.n.id,C])),x=C=>C.n.name,m=C=>(i.scene.add(C),C),M=C=>C.kind==="stall"?l.stall:C.kind==="hall"?Du:o.palette[(C.n.cluster||0)%o.palette.length],v=new Map,y=(C,xt)=>{v.has(C)||v.set(C,new Set),v.get(C).add(xt)};for(let C of e.links)C.kind!=="wanted"&&_.has(C.source)&&_.has(C.target)&&(y(C.source,C.target),y(C.target,C.source));let S=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,E=new oe,g=new H,w=(C,xt,Ct,yt,Zt,_t,qt=0)=>E.makeRotationY(qt).scale(g.set(yt,Zt,_t)).setPosition(C,xt,Ct),R=(C,xt,Ct,yt)=>{let[Zt,_t]=Fc(C.x,C.z,C.a,xt,yt);return[Zt,Ct,_t]},T=typeof n.hour=="number"?n.hour:new Date().getHours(),D=T<5||T>=21,N=new Gt(o.bg).getHSL({}).l<.5,V=l.sky?l.sky(T):null,A=C=>N?Yn(C,o.bg,.45):new Gt(C);!V&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),V&&i.sky({top:Yn(o.bg,V,N?0:.3),haze:Yn(o.bg,V,N?.025:.1),stars:D&&N?160:0});let k=Kp(i,{core:{x:[u.bounds.x[0]-1.5,u.bounds.x[1]+1.5],z:[u.bounds.z[0]-1.5,u.bounds.z[1]+1]},base:V?o.bg:"#0e121c",dim:N?l.land.dim:l.land.light});m(k.group);let O=()=>i.material("matte","#ffffff"),Z=C=>o.palette[u.districts[C].cluster%o.palette.length],z=u.town.blocks.map((C,xt)=>m(new le($p([C.poly],0),kn(i.material("matte",Yn(Z(xt),o.bg,l.tint)),"paving")))),Q=(C,xt,Ct,yt,Zt)=>{if(!C.length)return null;let _t=m(new le($p(C.map(qt=>qt.poly),xt,Zt),kn(i.material("matte",Ct),yt)));return _t.userData.backdrop=!0,_t},K=Q(u.town.greens,.03,A(l.green),"grass"),$=Q(u.town.water,.05,A(l.water),"water"),q=u.market||{x:0,z:u.front,w:0,deep:0},Y=m(new le(new Pe(1,.1,1),kn(i.material("matte",A(l.cobble)),"cobble")));Y.scale.set(q.w,1,q.deep),Y.position.set(q.x,-.06,q.z),Y.visible=!!u.market;let j=l.kerb?u.town.blocks.flatMap((C,xt)=>C.poly.map((Ct,yt)=>[...tm(Ct,C.poly[(yt+1)%C.poly.length],.14,.1),xt])):[],U=m(new de(new Pe(1,.06,1),i.material("light","#ffffff"),Math.max(j.length,1)));U.count=j.length,U.frustumCulled=!1,U.userData.backdrop=!0;let G=C=>new Gt(Z(C)).multiplyScalar(l.kerb);j.forEach(([C,xt,Ct,yt,Zt,_t],qt)=>{U.setMatrixAt(qt,w(C,.05,xt,Ct,1,yt,Zt)),U.setColorAt(qt,G(_t))});let dt=u.town.roads.flatMap(C=>C.pts.slice(1).map((xt,Ct)=>tm(C.pts[Ct],xt,C.w,C.w*.6))),pt=u.town.roads.flatMap(C=>{let xt=Ru(C.pts);return Array.from({length:Math.floor(xt.length/1.2)},(Ct,yt)=>{let Zt=xt.at(.6+yt*1.2);return[Zt.x,Zt.z,.5,.06,Math.atan2(-Zt.dz,Zt.dx)]})}),Mt=(C,xt,Ct,yt,Zt)=>{let _t=i.material("matte",yt),qt=m(new de(new Pe(1,1,1),Zt?kn(_t,Zt):_t,Math.max(C.length,1)));return C.forEach(([ae,Ee,me,Re,Ne],bn)=>qt.setMatrixAt(bn,w(ae,xt-Ct/2,Ee,me,Ct,Re,Ne))),qt.count=C.length,qt.frustumCulled=!1,qt.userData.backdrop=!0,qt},At=Mt(dt,.09,.25,A(l.road),"asphalt"),Ft=Mt(pt,.115,.03,A(l.paint)),Ot=m(i.contact(p.map(C=>({x:C.x,z:C.z,w:C.w,d:C.w,a:C.a})),{y:.13,spread:2.1,strength:.45})),bt=[0,1,2].map(C=>{let xt=p.filter(me=>me.level===C&&me.kind==="tower"),Ct=[],yt=[],Zt=[];xt.forEach(me=>{let Re=me.w/2,Ne=Ve(me.n.id)%8/8,bn=[[-Re,-Re],[Re,-Re],[Re,Re],[-Re,Re]].map(([_e,ze])=>Fc(me.x,me.z,me.a,_e,ze));for(let[_e,[ze,Sn]]of bn.entries()){let[Fe,We]=bn[(_e+1)%4],mn=Ct.length/3,Br=Math.hypot(Fe-ze,We-Sn)/4,Yu=me.h/4;Ct.push(ze,0,Sn,Fe,0,We,Fe,me.h,We,ze,me.h,Sn),yt.push(Ne,0,Ne+Br,0,Ne+Br,Yu,Ne,Yu),Zt.push(mn,mn+2,mn+1,mn,mn+3,mn+2)}});let _t=new ye().setAttribute("position",new te(Ct,3)).setAttribute("uv",new te(yt,2)).setAttribute("color",new te(new Float32Array(Ct.length),3));_t.setIndex(Zt),_t.computeVertexNormals();let qt=J1([.04,.28,.7][C],l.sheet),ae=i.material("matte","#ffffff");Object.assign(ae,{map:qt.colour,emissiveMap:qt.shine,roughnessMap:qt.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),ae.emissive.set("#ffffff");let Ee=m(new le(_t,ae));return Ee.frustumCulled=!1,{list:xt,geo:_t,mesh:Ee}}),at=m(new de(new Pe(1,1,1),kn(O(),"gravel",{strength:.75}),p.length));at.frustumCulled=!1;let Et=p.filter(C=>C.n.tasks>0),Rt=m(new de(new Se(1,10,8),i.material("light",l.beacon.color),Math.max(Et.length,1)));Rt.count=Et.length,Rt.frustumCulled=!1;let Tt=C=>C.kind==="tower"&&C.h>4?Math.min(1.4,C.h*.12):0;Et.forEach((C,xt)=>Rt.setMatrixAt(xt,E.makeScale(.28,.28,.28).setPosition(C.x,C.h+Tt(C)+(C.kind==="stall"?.75:.35),C.z)));let Lt=p.filter(C=>Tt(C)>0),J=m(new de(new Pe(1,1,1),kn(O(),"plaster"),Math.max(Lt.length,1)));J.count=Lt.length,J.frustumCulled=!1,Lt.forEach((C,xt)=>{let Ct=Tt(C);J.setMatrixAt(xt,w(C.x,C.h+.12+Ct/2,C.z,C.w*.66,Ct,C.w*.66,C.a)),J.setColorAt(xt,l.wall(M(C),C.level).multiplyScalar(.7))});let St=u.landmarks.map(C=>_.get(C)),Nt=Lt.filter(C=>Ve(C.n.id)%3===0&&!St.includes(C)),Jt=m(new de(new Pe(1,1,1),i.material("metal","#ffffff"),Math.max(Nt.length,1)));Jt.count=Nt.length,Jt.frustumCulled=!1,Nt.forEach((C,xt)=>{let Ct=1.2+Ve(C.n.id)%5*.35;Jt.setMatrixAt(xt,E.makeScale(.05,Ct,.05).setPosition(C.x,C.h+.12+Tt(C)+Ct/2,C.z)),Jt.setColorAt(xt,Yn(M(C),"#ffffff",.4))});let jt=m(new de(new ti(.2,1,6),i.material("metal",la),Math.max(St.length,1)));jt.count=St.length,jt.frustumCulled=!1,St.forEach((C,xt)=>jt.setMatrixAt(xt,E.makeScale(1,Nu,1).setPosition(C.x,C.h+.12+Tt(C)+Nu/2,C.z)));let tt=p.filter(C=>C.kind==="stall"),ue=m(new de(new ti(Math.SQRT1_2,1,4).rotateY(Math.PI/4),O(),Math.max(tt.length,1)));ue.count=tt.length,ue.frustumCulled=!1,tt.forEach((C,xt)=>{ue.setMatrixAt(xt,w(C.x,C.h+.21,C.z,C.w*1.5,.42,C.w*1.5,C.a)),ue.setColorAt(xt,new Gt(l.awnings[Ve(C.n.id)%l.awnings.length]))});let $t=X1(u),ce=u.town.roads.map((C,xt)=>({r:C,way:Ru(C.pts),parks:C.d>=0&&Ve(`kerbside:${xt}`)%4===0})).filter(C=>C.way.length>1.5),L=ce.filter(C=>!C.parks).length?ce.filter(C=>!C.parks):ce,wt=u.districts.flatMap((C,xt)=>{let Ct=L.filter(_t=>_t.r.d===xt),yt=Ct.length?Ct:L,Zt=yt.reduce((_t,qt)=>_t+qt.way.length,0);return Array.from({length:yt.length?C.cars:0},(_t,qt)=>{let[ae,Ee]=os(`car:${C.cluster}:${qt}`),me=ae*Zt,Re=0;for(;Re<yt.length-1&&me>yt[Re].way.length;)me-=yt[Re++].way.length;return{street:yt[Re],from:me,side:qt%2?1:-1,speed:.4+Ee*.7,c:l.cars[qt%2]}})}),mt=m(new de(new Pe(.5,.2,.26),i.material(l.night?"light":"matte","#ffffff"),Math.max(wt.length,1)));mt.count=wt.length,mt.frustumCulled=!1,wt.forEach((C,xt)=>mt.setColorAt(xt,new Gt(C.c)));let it=ce.filter(C=>C.parks).flatMap(({r:C,way:xt},Ct)=>[-1,1].flatMap(yt=>{let Zt=[];for(let _t=.7;_t<xt.length-.5;_t+=.9){let[qt,ae]=os(`park:${Ct}:${yt}:${_t.toFixed(1)}`),Ee=xt.at(_t),me=yt*(C.w/2-.14),Re=Ee.x-Ee.dz*me,Ne=Ee.z+Ee.dx*me;(qt<.35||yt===1&&!Zt.length)&&!$t.built(Re,Ne,.14)&&!$t.onStreet(Re,Ne,-.1,C)&&!$t.wet(Re,Ne)&&Zt.push({x:Re,z:Ne,a:Math.atan2(-Ee.dz,Ee.dx),c:Uu[Math.floor(ae*Uu.length)%Uu.length]})}return Zt})),P=m(new de(new Pe(.5,.18,.24),O(),Math.max(it.length,1)));P.count=it.length,P.frustumCulled=!1,P.userData.backdrop=!0,it.forEach((C,xt)=>{P.setMatrixAt(xt,w(C.x,.18,C.z,1,1,1,C.a)),P.setColorAt(xt,A(C.c))});let b=m(new de(new Pe(.22,.13,.22),i.material("glass","#9fb8d0"),Math.max(wt.length+it.length,1)));b.count=wt.length+it.length,b.frustumCulled=!1,b.userData.backdrop=!0,it.forEach((C,xt)=>b.setMatrixAt(wt.length+xt,w(C.x,.33,C.z,1,1,1,C.a)));let B=m(new fn(new ye,new tn({color:l.arc,transparent:!0,opacity:.9})));B.frustumCulled=!1;let X=u.fresh.map(C=>_.get(C)),nt=p.filter(C=>C.kind==="hall"),lt=[],ht=[];for(let C of X)lt.push([...R(C,C.w/2,C.h+.8,C.w/2),.09,1.6,.09,la,C.a],[...R(C,C.w/2-.45,C.h+1.55,C.w/2),1.5,.09,.09,la,C.a]);for(let C of nt)lt.push([C.x,C.h+.7,C.z,.07,1.4,.07,"#94a3b8",C.a],[...R(C,.32,C.h+1.2,0),.6,.36,.05,Z(C.d),C.a]);let st=p.filter(C=>C.kind==="tower"&&!Tt(C)),ct=st.filter(C=>!(C.n.tasks>0)&&!St.includes(C)),Vt=ct.filter((C,xt)=>xt===0||Ve(`tank:${C.n.id}`)%4===0),I=m(new de(new Pe(1,1,1),kn(O(),"plaster"),Math.max(st.length*4,1)));I.count=st.length*4,I.frustumCulled=!1,I.userData.backdrop=!0,st.forEach((C,xt)=>{let Ct=C.w*.52-.035,yt=C.w*1.04;[[0,-Ct,yt,.07],[0,Ct,yt,.07],[-Ct,0,.07,yt],[Ct,0,.07,yt]].forEach(([Zt,_t,qt,ae],Ee)=>I.setMatrixAt(xt*4+Ee,w(...R(C,Zt,C.h+.17,_t),qt,.12,ae,C.a)))});let ot=m(new de(new be(.5,.5,1,10),i.material("metal","#b7bcc6"),Math.max(Vt.length,1)));ot.count=Vt.length,ot.frustumCulled=!1,ot.userData.backdrop=!0,Vt.forEach((C,xt)=>{ot.setMatrixAt(xt,E.makeScale(C.w*.42,.34,C.w*.42).setPosition(C.x,C.h+.47,C.z));for(let Ct of[-1,1])ht.push([...R(C,Ct*C.w*.14,C.h+.21,0),.05,.2,.05,"#6b7280",C.a])});for(let C of st)if(!Vt.includes(C)){let[xt,Ct]=os(`roof:${C.n.id}`);lt.push([...R(C,(xt-.5)*C.w*.4,C.h+.24,(Ct-.5)*C.w*.4),C.w*.3,.24,C.w*.24,"#8b92a3",C.a])}let rt=[],It=4.8;for(let{r:C,way:xt}of ce)for(let Ct=.4;Ct<xt.length;Ct+=It){let yt=xt.at(Ct),Zt=C.w/2+.12,_t=yt.x-yt.dz*Zt,qt=yt.z+yt.dx*Zt;!$t.built(_t,qt,.1)&&!$t.onStreet(_t,qt,0,C)&&!$t.wet(_t,qt)&&rt.push([_t,.6,qt])}for(let[C,,xt]of rt)ht.push([C,.3,xt,.05,.6,.05,"#4b5563"]);let kt=p.filter(C=>C.kind==="tower"),Ht=m(new de(new Pe(1,1,1),i.material(l.night?"light":"matte",l.door),Math.max(kt.length,1)));Ht.count=kt.length,Ht.frustumCulled=!1,Ht.userData.backdrop=!0;let W=kt.map(C=>R(C,0,.23,C.w/2+.02));W.forEach((C,xt)=>Ht.setMatrixAt(xt,w(...C,kt[xt].w*.24,.46,.04,kt[xt].a)));let Pt=C=>{let xt=m(new de(new Pe(1,1,1),O(),Math.max(C.length,1)));return xt.count=C.length,xt.frustumCulled=!1,C.forEach(([Ct,yt,Zt,_t,qt,ae,Ee,me],Re)=>{xt.setMatrixAt(Re,w(Ct,yt,Zt,_t,qt,ae,me)),xt.setColorAt(Re,new Gt(Ee))}),xt},gt=Pt(lt),zt=Pt(ht);zt.userData.backdrop=!0;let Bt=Pt(u.town.monument);Bt.userData.backdrop=!0;let Dt=m(new de(new ti(Math.SQRT1_2,1,4).rotateY(Math.PI/4),kn(O(),"paving",{units:.9}),Math.max(nt.length,1)));Dt.count=nt.length,Dt.frustumCulled=!1,nt.forEach((C,xt)=>{Dt.setMatrixAt(xt,w(C.x,C.h+.25,C.z,C.w*1.12,.5,C.w*1.12,C.a)),Dt.setColorAt(xt,new Gt(Du).multiplyScalar(.75))});let se=[];for(let C of u.town.greens){let xt=C.poly.map(yt=>yt[0]),Ct=C.poly.map(yt=>yt[1]);for(let yt=Math.min(...xt)+.5;yt<Math.max(...xt);yt+=1.2)for(let Zt=Math.min(...Ct)+.5;Zt<Math.max(...Ct);Zt+=1.2)Tu(C.poly,yt,Zt)&&se.push([yt,Zt,.3])}for(let{r:C,way:xt}of ce)for(let Ct=.9;Ct<xt.length-.5;Ct+=1.7)for(let yt of[-1,1]){let Zt=xt.at(Ct),_t=yt*(C.w/2+.35);se.push([Zt.x-Zt.dz*_t,Zt.z+Zt.dx*_t,.55])}let Ue=[],Xn=Fu(1);for(let[C,xt,Ct]of se){let[yt,Zt]=os(`tree:${C.toFixed(1)}:${xt.toFixed(1)}`);yt<=Ct||$t.built(C,xt,.3)||$t.onStreet(C,xt,.12)||$t.wet(C,xt)||$t.named(C,xt)||Xn.near(C,xt).some(([_t,qt])=>Math.hypot(C-_t,xt-qt)<.7)||(Ue.push([C,xt,.75+Zt*.5]),Xn.add([C,xt],C-.7,xt-.7,C+.7,xt+.7))}let Nr=Ue.filter((C,xt)=>os(`kind:${xt}`)[0]>.55),Fr=Ue.filter(C=>!Nr.includes(C)),Dr=(C,xt,Ct,yt,Zt)=>{let _t=m(new de(xt,Ct,Math.max(C.length,1)));return _t.count=C.length,_t.frustumCulled=!1,C.forEach(([qt,ae,Ee],me)=>{_t.setMatrixAt(me,E.makeScale(Ee,Ee,Ee).setPosition(qt,yt*Ee,ae)),Zt&&_t.setColorAt(me,Yn(Zt[me%Zt.length],o.bg,N?.18:0))}),_t},Ns=Dr(Ue,new be(.05,.07,.3,5),i.material("matte",A("#7a5a40")),.15);Ns.userData.backdrop=!0;let Lr=Dr(Fr,new ti(.26,.62,8),O(),.54,["#3f7f52","#4f8f5b","#356b48"]),Jn=Dr(Nr,new An(.27,1),O(),.47,["#6da34d","#82b366","#5c9448"]),Bn=p.filter(C=>C.kind==="tower").sort((C,xt)=>xt.h-C.h)[0]||null,_i=n.selected&&_.has(n.selected)?n.selected:null,Fs=null,Xe=null,Ds=S,ls=()=>Fs||_i,ai=new Set,kr=C=>(Xe==null||C.d===Xe||C.d<0)&&(!ls()||ai.has(C.n.id)),cs=p.filter(C=>C.kind==="tower"&&C.level===0),da=C=>cs.filter(xt=>xt.d===C),fa=()=>{let C=ls()&&_.get(ls());return C&&C.kind==="hall"?`${x(C)} \xB7 map of ${Ut(u.districts[C.d].notes.length,"note")}`:C?`${x(C)} \xB7 ${Ut(C.n.inlinks||0,"link")} in \xB7 ${C.level===0?"dark":C.level===2?"busy":"dim"}${C.n.tasks?` \xB7 ${Ut(C.n.tasks,"open task")}`:""}`:d.stat({towers:p.filter(xt=>xt.kind==="tower").length,dark:cs.length,districts:u.districts.length,fresh:u.fresh.length,tallest:Bn?re(x(Bn),22):""})};function Mi(){let C=ls();if(ai.clear(),C){ai.add(C);for(let yt of v.get(C)||[])ai.add(yt)}for(let yt of bt){let Zt=yt.geo.getAttribute("color"),_t=0;yt.list.forEach(qt=>{let ae=l.wall(M(qt),qt.level).multiplyScalar(kr(qt)?1:.16);for(let Ee=0;Ee<16;Ee++)Zt.setXYZ(_t++,ae.r,ae.g,ae.b)}),Zt.needsUpdate=!0}p.forEach((yt,Zt)=>{let _t=yt.kind==="stall"||yt.kind==="hall",qt=_t?yt.w:yt.w*1.04;at.setMatrixAt(Zt,w(yt.x,_t?yt.h/2:yt.h+.06,yt.z,qt,_t?yt.h:.12,qt,yt.a)),at.setColorAt(Zt,Yn(M(yt),o.bg,kr(yt)?yt.level===0?.55:0:.85))}),st.forEach((yt,Zt)=>{let _t=l.wall(M(yt),yt.level).multiplyScalar(kr(yt)?.85:.18);for(let qt=0;qt<4;qt++)I.setColorAt(Zt*4+qt,_t)}),I.instanceColor&&(I.instanceColor.needsUpdate=!0),at.instanceMatrix.needsUpdate=!0,at.instanceColor.needsUpdate=!0;let xt=[];if(C){let yt=_.get(C);for(let Zt of v.get(C)||[]){let _t=_.get(Zt),qt=[yt.x,yt.h,yt.z],ae=[_t.x,_t.h,_t.z],Ee=[(yt.x+_t.x)/2,Math.max(yt.h,_t.h)+3+Math.hypot(yt.x-_t.x,yt.z-_t.z)*.25,(yt.z+_t.z)/2],me=qt;for(let Re=1;Re<=12;Re++){let Ne=Re/12,bn=[0,1,2].map(_e=>(1-Ne)*(1-Ne)*qt[_e]+2*(1-Ne)*Ne*Ee[_e]+Ne*Ne*ae[_e]);xt.push(...me,...bn),me=bn}}}B.geometry.setAttribute("position",new te(xt,3)),B.visible=xt.length>0;let Ct=u.districts.map((yt,Zt)=>({d:yt,i:Zt})).filter(yt=>Xe==null||Xe===yt.i).map(({d:yt})=>({text:re(yt.name,28)+(yt.moc?"":" \xB7 no map"),at:yt.nameAt,color:Yn(o.palette[yt.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(u.market&&Xe==null&&Ct.push({text:`No topic \xB7 ${Ut(u.market.notes,"note")}`,at:[u.market.x,0,u.market.z+u.market.deep/2],dy:12}),!C)for(let yt of St.filter(Zt=>Xe==null||Zt.d===Xe))Ct.unshift({text:re(x(yt),28),at:[yt.x,yt.h+Tt(yt)+Nu+.4,yt.z],strong:!0,stack:!0,color:Yn(la,o.fg,N?.55:.75).getStyle(),dy:-8,run:()=>vi(yt.n.id),title:`Open ${x(yt)}`});if(C){let yt=_.get(C);Ct.unshift({text:re(x(yt),34),at:[yt.x,yt.h,yt.z],strong:!0,dy:-18,run:()=>vi(C),title:`Open ${x(yt)}`})}t.labels(Ct),t.stat(fa()),t.chip(Xe==null?null:`District: ${re(u.districts[Xe].name,24)}`,()=>{Xe=null,Mi(),a()})}function vi(C){_i=C,Mi(),a(),s(C)}let pa=C=>{Xe=null,_i=C,Mi(),a()},F=C=>{Xe=C,_i=null,Mi(),a()},et=u.districts.map((C,xt)=>[da(xt).length,xt]).sort((C,xt)=>xt[0]-C[0])[0],vt=p.filter(C=>C.kind==="stall"),ut=[...cs].sort((C,xt)=>xt.h-C.h)[0],ft=[];et&&et[0]&&ft.push({text:`${u.districts[et[1]].name} is the darkest district: ${Ut(et[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>F(et[1])}),ut&&ut.h>3&&ft.push({text:`${x(ut)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${ut.n.age} days.`,label:"Open note",run:()=>vi(ut.n.id)}),Et.length&&ft.push({text:`${Ut(Et.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>vi([...Et].sort((C,xt)=>xt.h-C.h)[0].n.id)}),vt.length&&ft.push({text:`${Ut(vt.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>vi(vt[0].n.id)}),Bn&&ft.unshift({text:`${x(Bn)} is the tallest building: ${Ut(Bn.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>pa(Bn.n.id)}),X.length&&ft.push({text:`${Ut(X.length,"building")} went up this week, each with a crane. The newest is ${x(X[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>vi(X[0].n.id)});let Yt=u.districts.filter(C=>!C.moc);Yt.length&&ft.push({text:`${Ut(Yt.length,"district")} have no town hall: the topic has no map note. The biggest is ${Yt[0].name}.`,label:"Show district",run:()=>F(u.districts.indexOf(Yt[0]))}),t.explain({plain:d.plain,about:d.about,legend:d.legend,insights:ft}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night,plan:c.id})},{label:`Plan: ${c.name}`,title:"Show the next city plan",run:()=>r("look",{night:l.night,plan:h.id})}]}),Mi();let ne=performance.now(),Xt=(C,xt)=>{let{way:Ct,r:yt}=C.street,Zt=Ct.length,_t=Ct.at(((C.from+C.side*C.speed*xt)%Zt+Zt)%Zt),qt=C.side*yt.w*.2;return[_t.x-_t.dz*qt,.19,_t.z+_t.dx*qt,Math.atan2(-_t.dz,_t.dx)]},Qt=([C,xt,Ct])=>xt<.5&&$t.onStreet(C,Ct),ie=De(rt.length,C=>rt[C],{size:3,color:l.lamp,opacity:.8});m(ie.object);let pe=De(wt.length,(C,xt)=>Xt(wt[C],xt).slice(0,3),{size:3.5,color:l.glow,opacity:.9});m(pe.object);let Me=C=>{pe.tick(C),wt.forEach((xt,Ct)=>{let[yt,Zt,_t,qt]=Xt(xt,C);mt.setMatrixAt(Ct,w(yt,Zt,_t,1,1,1,qt)),b.setMatrixAt(Ct,w(yt,Zt+.15,_t,1,1,1,qt))}),mt.instanceMatrix.needsUpdate=b.instanceMatrix.needsUpdate=!0,mt.instanceColor&&(mt.instanceColor.needsUpdate=!0)};Me(0);let ee=0;return{targets:()=>p.filter(C=>Xe==null||C.d===Xe||C.d<0).map(C=>({at:[C.x,C.h/2,C.z],r:Math.max(C.w*.7,Math.min(C.h*.3,1.5)),key:{kind:"note",id:C.n.id,tip:`${x(C)}${C.level===0?" \xB7 dark":""}${C.n.tasks?` \xB7 ${Ut(C.n.tasks,"open task")}`:""}`}})),click(C){C.kind==="note"&&vi(C.id)},hover(C){let xt=C&&C.kind==="note"?C.id:null;xt!==Fs&&(Fs=xt,Mi())},update(C){"selected"in C&&(_i=C.selected&&_.has(C.selected)?C.selected:null,Mi())},frame(){if(Ds)return;let C=(performance.now()-ne)/1e3;Rt.visible=Math.sin(C*4)>-.3,Me(C),clearTimeout(ee),ee=setTimeout(a,33)},stat:fa,today:()=>et&&et[0]?{text:`Darkest district: ${u.districts[et[1]].name} \xB7 ${Ut(et[0],"stale note")}`,label:"Go there",run:()=>F(et[1])}:null,api:{surfaces:()=>{let C=[...z,...[K,$].filter(Boolean),Bt,Y,At,Ft,Ns,Lr,Jn,Dt,jt,ue,I,ot,P,b,...k.group.children,at,J,Jt,gt,zt,...bt.map(Ct=>Ct.mesh)],xt=0;for(let Ct of bt){let yt=Ct.geo.getAttribute("position"),Zt=Ct.geo.getAttribute("normal");for(let _t=0;_t<yt.count;_t+=4){let qt=Ct.list[Math.floor(_t/16)];((yt.getX(_t)+yt.getX(_t+1))/2-qt.x)*Zt.getX(_t)+((yt.getZ(_t)+yt.getZ(_t+1))/2-qt.z)*Zt.getZ(_t)<=0&&xt++}}return{spires:jt.count,awnings:ue.count,kerbs:U.count,kerbTints:new Set(j.map(Ct=>G(Ct[5]).getHexString())).size,cars:wt.length,carsOffRoad:wt.filter(Ct=>!Qt(Xt(Ct,0))).length,bare:[...z.map(Ct=>["pavements",Ct]),...[["greens",K],["water",$]].filter(([,Ct])=>Ct),["market",Y],["roads",At],["roofs",at],["crowns",J],["halls",Dt]].filter(([,Ct])=>!Ct.material.userData.surface).map(([Ct])=>Ct),windowSheet:{size:bt[0].mesh.material.map.image.width,blocky:bt[0].mesh.material.map.magFilter===$e},land:k.counts,market:u.market?{red:+Y.material.color.r.toFixed(3),blue:+Y.material.color.b.toFixed(3)}:null,doors:Ht.count,doorsInside:W.filter(([Ct,,yt],Zt)=>{let _t=kt[Zt];return(Ct-_t.x)*Math.sin(_t.a)+(yt-_t.z)*Math.cos(_t.a)<=_t.w/2}).length,parapets:I.count/4,tanks:ot.count,parked:it.length,trunks:Ns.count,roundTrees:Jn.count,trees:Lr.count+Jn.count,treesInside:Ue.filter(([Ct,yt])=>$t.built(Ct,yt)).length,treesOnRoad:Ue.filter(([Ct,yt])=>u.town.roads.some(Zt=>Au(Zt.pts,Ct,yt)<Zt.w/2)).length,parkedInside:it.filter(Ct=>$t.built(Ct.x,Ct.z)).length,water:u.town.water.length&&$?$.geometry.getAttribute("position").count:0,monument:Bt.count,gables:Dt.count,offscreen:p.filter(Ct=>[0,Ct.h].some(yt=>(g.set(Ct.x,yt,Ct.z).project(i.camera),Math.abs(g.x)>1||Math.abs(g.y)>1))).length,flat:C.filter(Ct=>!Ct.material.isMeshStandardMaterial).map(Ct=>Ct.material.type),inward:xt,glow:bt[0].mesh.material.emissiveIntensity,feet:Ot.count,roads:At.count,shadows:i.renderer.shadowMap.enabled,casting:bt.every(Ct=>Ct.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>V?{hour:T,glow:V,stars:D&&N}:null,layout:()=>u,selected:()=>_i,district:()=>Xe==null?null:u.districts[Xe].cluster,hold(){Ds=!0,Rt.visible=!0,a()},towers:()=>p.filter(C=>C.kind==="tower").length,stalls:()=>vt.length,dark:()=>cs.length,halls:()=>nt.length,cranes:()=>X.length,tallest:()=>Bn?Bn.n.id:null},dispose(){Ds=!0,clearTimeout(ee);for(let C of[Ot,...bt.map(xt=>xt.mesh)])for(let xt of[C.material.map,C.material.emissiveMap,C.material.roughnessMap])xt&&xt.dispose()}}}};var Bc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],rm=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ir=3.2,ca=1.5,om=1.2,$1=2.2,Lu=12,am=3,kc="#fde047",sm="#f87171",Vi=90,Bu=-1,as=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:Vi,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],Ou=i=>as.findIndex(t=>i<=t.upTo),Mn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,tv=[{key:"wd",n:7,name:"WEEK",labels:Bc},{key:"mo",n:12,name:"YEAR",labels:rm}],ev={key:"age",n:as.length,name:"WAITING",labels:as.map(i=>i.short)},gi=(i,t)=>i/t*2*Math.PI-Math.PI/2;function nv(i){let t=new Map(i.clusters.map(h=>[h.id,h.name])),e=i.nodes.filter(h=>!qe(h)&&h.tasks>0),n=(h,d,u,p)=>({cluster:h,name:d,wd:u?u.wd:new Array(7).fill(0),mo:u?u.mo:new Array(12).fill(0),tot:u?u.wd.reduce((f,_)=>f+_,0):0,tasked:[...p].sort((f,_)=>Mn(_)-Mn(f)||(f.id<_.id?-1:1)),tasks:p.reduce((f,_)=>f+_.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(h=>n(h,t.get(h),s[h],e.filter(d=>d.cluster===h))).filter(h=>h.tot>=am||h.tasks).sort((h,d)=>h.tot-d.tot||h.tasks-d.tasks||h.cluster-d.cluster),a=e.filter(h=>!t.has(h.cluster)).length>0||r.slice(0,-Lu).some(h=>h.tasks),l=r.slice(-(a?Lu-1:Lu));if(!a)return l;let c=new Set(l.map(h=>h.cluster));return[n(Bu,"Other topics",null,e.filter(h=>!c.has(h.cluster))),...l]}function iv(i,t=new Date,e=!1){let n=nv(i),s=Ir+n.length*ca,r=2*s+6,o=n.some(f=>f.tot>=am),a=n.flatMap(f=>f.tasked),l=[...o?tv:[],...a.length?[ev]:[]],c=[],h=l.map((f,_)=>{let x=new Array(f.n).fill(0);n.forEach((M,v)=>{let y=f.key==="age"?as.map((g,w)=>M.tasked.filter(R=>Ou(Mn(R))===w)):null,S=y?y.map(g=>g.length):M[f.key],E=Math.max(1,...S);for(let g=0;g<f.n;g++){let w=S[g],R=w/E;x[g]+=w,c.push({dial:_,ring:v,s:g,v:w,t:R,cluster:M.cluster,a0:gi(g,f.n),a1:gi(g+1,f.n),r0:Ir+v*ca,r1:Ir+v*ca+om,h:w?.15+$1*R:.04,...y?{tasks:y[g].reduce((T,D)=>T+D.tasks,0),holding:w>0&&as[g].upTo>Vi}:{}})}});let m=(_-(l.length-1)/2)*r;return{...f,centre:e?[0,m]:[m,0],totals:x,peak:x.indexOf(Math.max(...x))}}),d=(t.getDay()+6)%7,u=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),p=t.getMonth();return{rings:h.length?n:[],dials:h,cells:c,rOut:s,now:{wd:d,mo:p,frac:{wd:(d+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(p+(t.getDate()-1+t.getHours()/24)/u)/12}},tasks:a.reduce((f,_)=>f+_.tasks,0),notes:a.length,holding:a.filter(f=>Mn(f)>Vi).length}}var ku=(i,t)=>i[t].indexOf(Math.max(...i[t])),lm={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:c}){let h=(i.camera.aspect||1)<1,d=iv(s,r.now||new Date,h),u=L=>(i.scene.add(L),L);if(d.rings.length<1){let L=()=>"Nothing to show yet";return t.stat(L()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:L,today:()=>null,api:{empty:!0}}}let p=L=>L===Bu?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(wt=>wt.id===L))%l.palette.length],f=d.dials.filter(L=>L.key!=="age"),_=new Gt("#1f2933"),x=new Gt("#1a2027"),m=new Gt,M=new Gt,v=(L,wt,mt)=>[L.centre[0]+Math.cos(wt)*mt,L.centre[1]+Math.sin(wt)*mt];i.sky({top:"#02040a",haze:"#070b14"});let y=[],S=[],E=L=>L.n<9?3:2,g=(...L)=>{for(let wt of L)y.push(wt[0],wt[1],wt[2])};for(let L of d.cells){let wt=d.dials[L.dial],mt=y.length/3,it=E(wt),P=(L.a1-L.a0)/it,b=.012,B=(lt,ht,st)=>{let[ct,Vt]=v(wt,lt,ht);return[ct,st,Vt]};for(let lt=0;lt<it;lt++){let ht=L.a0+lt*P+(lt===0?b:0),st=L.a0+(lt+1)*P-(lt===it-1?b:0);g(B(ht,L.r0,L.h),B(st,L.r0,L.h),B(st,L.r1,L.h),B(ht,L.r0,L.h),B(st,L.r1,L.h),B(ht,L.r1,L.h)),g(B(ht,L.r1,0),B(st,L.r1,0),B(st,L.r1,L.h),B(ht,L.r1,0),B(st,L.r1,L.h),B(ht,L.r1,L.h)),g(B(ht,L.r0,0),B(st,L.r0,L.h),B(st,L.r0,0),B(ht,L.r0,0),B(ht,L.r0,L.h),B(st,L.r0,L.h))}let X=L.a0+b,nt=L.a1-b;g(B(X,L.r0,0),B(X,L.r1,0),B(X,L.r1,L.h),B(X,L.r0,0),B(X,L.r1,L.h),B(X,L.r0,L.h)),g(B(nt,L.r0,0),B(nt,L.r1,L.h),B(nt,L.r1,0),B(nt,L.r0,0),B(nt,L.r0,L.h),B(nt,L.r1,L.h)),S.push([mt,y.length/3-mt,it*6])}let w=new ye().setAttribute("position",new te(y,3)),R=new te(new Float32Array(y.length),3);w.setAttribute("color",R),u(new le(w,new Te({vertexColors:!0,side:Ie}))).frustumCulled=!1;let T=[],D=(L,wt,mt)=>{for(let it=0;it<96;it++){let[P,b]=v(L,it/96*2*Math.PI,wt),[B,X]=v(L,(it+1)/96*2*Math.PI,wt);mt.push(P,.02,b,B,.02,X)}};d.dials.forEach(L=>{D(L,Ir-.6,T),D(L,d.rOut+.7,T);for(let wt=0;wt<L.n;wt++){let mt=gi(wt,L.n),[it,P]=v(L,mt,d.rOut+.7),[b,B]=v(L,mt,d.rOut+1.1);T.push(it,.02,P,b,.02,B)}});{let L=new ye().setAttribute("position",new te(T,3));u(new fn(L,new tn({color:"#94a3b8",transparent:!0,opacity:.55})))}let N=[],V=[];f.forEach(L=>{let wt=d.now.frac[L.key],mt=gi(wt*L.n,L.n),it=d.now[L.key],P=Ir-.6,b=d.rOut+.4,[B,X]=v(L,mt,P),[nt,lt]=v(L,mt,b);N.push(B,.3,X,nt,.3,lt);for(let ht of[gi(it,L.n),gi(it+1,L.n)]){let[st,ct]=v(L,ht,P),[Vt,I]=v(L,ht,b);V.push(st,.3,ct,Vt,.3,I)}});let A=(L,wt)=>{let mt=new ye().setAttribute("position",new te(L,3));return u(new fn(mt,new tn({color:kc,transparent:!0,opacity:wt})))};A(N,1);let k=A(V,.55),O=f.map(L=>{let wt=gi(d.now.frac[L.key]*L.n,L.n),[mt,it]=v(L,wt,d.rOut+.4),P=u(new le(new Se(.4,12,8),new Te({color:kc})));return P.position.set(mt,.3,it),P}),Z=new Map(d.rings.map(L=>[L.cluster,L])),z=L=>(L===Bu?Z.get(L).tasked:s.nodes.filter(wt=>wt.cluster===L&&!qe(wt))).slice().sort((wt,mt)=>mt.inlinks+mt.outlinks-(wt.inlinks+wt.outlinks)||(wt.id<mt.id?-1:1)),Q=new Map(d.rings.flatMap(L=>L.tasked.map(wt=>[wt.id,{n:wt,cluster:L.cluster}]))),K=null,$=null,q=null,Y=null,j=L=>d.dials[L.dial].key==="age",U=L=>j(L)?as[L.s].long:d.dials[L.dial].labels[L.s],G=L=>Math.round(100*L.v/Math.max(1,Z.get(L.cluster).tot)),dt=new Map(d.cells.map((L,wt)=>[`${L.dial}:${L.ring}:${L.s}`,wt])),pt=L=>{let wt=Q.get(L);return wt&&d.cells.find(mt=>j(mt)&&mt.cluster===wt.cluster&&mt.s===Ou(Mn(wt.n)))},Mt=L=>Z.get(L.cluster).tasked.filter(wt=>Ou(Mn(wt))===L.s),At=L=>`${re(Z.get(L.cluster).name,28)} \xB7 ${U(L)} \xB7 `+(j(L)?`${Ut(L.v,"note")} \xB7 ${Ut(L.tasks,"open task")}`:Ut(L.v,"mention")),Ft=()=>f.map(L=>L.labels[L.peak]).join(" \xB7 "),Ot=()=>{if(Y!=null)return At(d.cells[Y]);if(q){let L=Q.get(q).n;return`${re(L.name,28)} \xB7 ${Ut(L.tasks,"open task")} \xB7 waiting ${Ut(Mn(L),"day")}`}if($!=null)return At(d.cells[$]);if(K!=null){let L=Z.get(K);return[re(L.name,28),...L.tot?[`busiest ${Bc[ku(L,"wd")]} \xB7 ${rm[ku(L,"mo")]} \xB7 ${Ut(L.tot,"mention")}`]:[],...L.tasks?[Ut(L.tasks,"open task")]:[]].join(" \xB7 ")}return[Ut(d.rings.length,"topic"),...f.length?[`busiest ${Ft()}`]:[],...d.tasks?[Ut(d.tasks,"open task")]:[]].join(" \xB7 ")};function bt(){let L=R.array;d.cells.forEach((mt,it)=>{let P=K==null||mt.cluster===K,[b,B,X]=S[it],nt=it===Y||it===$;mt.v?M.copy(_).lerp(m.set(mt.holding?sm:p(mt.cluster)),mt.holding?.45+.55*mt.t:.15+.85*mt.t):M.copy(x),P||M.multiplyScalar(.3),nt&&M.lerp(m.set(l.fg),.35);for(let lt=0;lt<B;lt++){let ht=lt<X?1:.62;L[(b+lt)*3]=M.r*ht,L[(b+lt)*3+1]=M.g*ht,L[(b+lt)*3+2]=M.b*ht}}),R.needsUpdate=!0;let wt=[];if(d.dials.forEach(mt=>{let it=mt.key==="age"?null:d.now[mt.key];mt.labels.forEach((P,b)=>{let B=(gi(b,mt.n)+gi(b+1,mt.n))/2,[X,nt]=v(mt,B,d.rOut+1.6);wt.push({text:P,at:[X,0,nt],color:b===it?kc:mt.key==="age"&&as[b].upTo>Vi?"#fecaca":"#e2e8f0"})}),wt.push({text:mt.name,at:[mt.centre[0],0,mt.centre[1]],dy:-11,color:"#94a3b8"},{text:mt.key==="age"?`${d.holding} past ${Vi} days`:`busiest: ${mt.labels[mt.peak]}`,at:[mt.centre[0],0,mt.centre[1]],dy:11,color:"#f8fafc"})}),K!=null){let mt=z(K)[0],it=Z.get(K),P=d.dials[0],b=d.rings.indexOf(it),[B,X]=v(P,gi(0,P.n),Ir+b*ca+om/2);wt.push({text:re(it.name,26),at:[B,.5,X],strong:!0,dy:-10,...mt?{run:()=>o(mt.id),title:`Open ${mt.name}`}:{}})}if(q){let mt=pt(q),it=d.dials[mt.dial],[P,b]=v(it,(mt.a0+mt.a1)/2,(mt.r0+mt.r1)/2),B=Q.get(q).n;wt.unshift({text:re(B.name,30),at:[P,mt.h+.5,b],strong:!0,dy:-18,run:()=>J(q),title:`Open ${B.name}`})}t.labels(wt),t.stat(Ot())}let at=()=>{bt(),$t(),c()};function Et(L){K=K===L&&$==null&&!q?null:L,$=q=null,at()}function Rt(L){let wt=d.cells[L],mt=$===L&&!q;$=mt?null:L,K=mt?null:wt.cluster,q=null,at()}function Tt(){K=$=q=null,at()}function Lt(L){let wt=Q.get(L);wt&&(q=L,K=wt.cluster,$=Y=null,at())}function J(L){Lt(L),o(L)}let St=()=>a("triage"),Nt=d.rings.flatMap(L=>L.tasked).filter(L=>Mn(L)>Vi).sort((L,wt)=>Mn(wt)-Mn(L)),Jt=d.rings.flatMap(L=>L.tasked).sort((L,wt)=>Mn(wt)-Mn(L))[0],jt=d.rings.filter(L=>L.tot>=10).map(L=>({r:L,k:Math.max(...L.wd)/L.tot})).sort((L,wt)=>wt.k-L.k)[0],tt=[];Nt.length&&tt.push({text:`${Ut(Nt.length,"note")} ${Nt.length===1?"has":"have"} a task waiting more than ${Vi} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:St}),Jt&&Mn(Jt)>30&&tt.push({text:`${re(Jt.name,40)} has waited longest: ${Mn(Jt)} days.`,label:"Open note",run:()=>J(Jt.id)}),f.length&&tt.push({text:`Mentions peak on ${f[0].labels[f[0].peak]} and in ${f[1].labels[f[1].peak]}.`,label:"Busiest topic",run:()=>Et(d.rings[d.rings.length-1].cluster)}),jt&&jt.k>.3&&tt.push({text:`${jt.r.name} clusters on ${Bc[ku(jt.r,"wd")]}: ${Math.round(jt.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Et(jt.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...d.tasks?[{color:sm,text:`tasks waiting ${Vi}+ days`}]:[],...f.length?[{color:kc,text:"now"}]:[]],insights:tt});let ue=L=>{let wt=((s.timeline||{}).clusters||{})[L];return!wt||wt.length<2?[]:[`This week ${Ut(wt[wt.length-1],"mention")} \xB7 usual ${(wt.slice(0,-1).reduce((mt,it)=>mt+it,0)/(wt.length-1)).toFixed(1)}`]};function $t(){let L=$!=null||q,wt=K!=null&&!L?z(K)[0]:null,mt=q?pt(q):$!=null?d.cells[$]:null,it=mt?Mt(mt).slice(0,3):[];t.controls({lines:mt?[`${Z.get(mt.cluster).name} \xB7 ${as[mt.s].long}`,...ue(mt.cluster)]:K!=null?[Z.get(K).name,...ue(K)]:["Pick a cell to see its topic"],buttons:[...it.map(P=>({label:re(P.name,18),title:`Open ${P.name}, ${Ut(P.tasks,"open task")}, waiting ${Ut(Mn(P),"day")}`,run:()=>J(P.id)})),...wt?[{label:`Open ${re(wt.name,18)}`,title:`Open ${wt.name}, the topic's most linked note`,run:()=>o(wt.id)}]:[],...d.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:St}]:[],...K!=null?[{label:"Clear",title:"Show every topic again",run:Tt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Lt(r.selected),$t(),bt();let ce=d.rings[d.rings.length-1];return{targets:()=>d.cells.map((L,wt)=>{let mt=d.dials[L.dial],it=(L.a0+L.a1)/2,[P,b]=v(mt,it,(L.r0+L.r1)/2),B=(L.a1-L.a0)*(L.r0+L.r1)/2,X=`${Z.get(L.cluster).name} \xB7 ${U(L)} \xB7 `+(j(L)?`${Ut(L.v,"note")}, ${Ut(L.tasks,"open task")}`:`${Ut(L.v,"mention")} (${G(L)}%)`);return{at:[P,L.h/2,b],r:Math.max(.55,Math.min(ca*.6,B*.4)),key:{kind:"ring",id:L.cluster,cell:wt,tip:X}}}),click(L){if(L.kind!=="ring")return;let wt=d.cells[L.cell];j(wt)&&wt.v?Rt(L.cell):Et(L.id)},hover(L){let wt=L&&L.kind==="ring"?L.cell:null;wt!==Y&&(Y=wt,bt())},update(L){!("selected"in L)||L.selected===q||(Q.has(L.selected)?Lt(L.selected):q&&Tt())},tick(L){let wt=.5+.5*Math.sin(L*2*Math.PI/4);O.forEach(mt=>mt.scale.setScalar(.85+.45*wt)),k.material.opacity=.3+.5*wt},stat:Ot,today(){if(Nt.length)return{text:`${Ut(Nt.length,"note")} ${Nt.length===1?"has":"have"} tasks waiting ${Vi}+ days \xB7 oldest: ${re(Nt[0].name,30)} (${Mn(Nt[0])} days)`,label:"Triage",run:St};if(!f.length)return null;let L=d.now.wd,wt=d.rings.filter(it=>it.tot).map(it=>({r:it,k:it.wd[L]/it.tot})).sort((it,P)=>P.k-it.k)[0],mt=wt&&z(wt.r.cluster)[0];return wt&&wt.k>0?{text:`It is ${Bc[L]}: ${re(wt.r.name,30)} usually comes up most on this day (${Math.round(wt.k*100)}% of its mentions)`,label:mt?"Open note":"Show ring",run:()=>mt?o(mt.id):Et(wt.r.cluster)}:null},relabel:()=>$t(),fits:L=>L<1===h,api:{beadScale:()=>O[0]?O[0].scale.x:null,layout:()=>d,focus:()=>K,selected:()=>q,hovered:()=>Y,tilted:()=>e.tilted,rings:()=>d.rings.length,cells:()=>d.cells.length,vertical:()=>h,cell:(L,wt,mt)=>dt.get(`${L}:${wt}:${mt}`),top:()=>ce&&ce.cluster},dispose(){}}}};var sv=4,rv=1.3,ov=1.15,fm=4,cm="#f87171",hm="#fde047",um="#22d3ee",av=2.399963;function lv(i,t){let e=new Map(t.ids.map((f,_)=>[f,_])),n=ln(i.nodes),s=ss(i),r=new Map,o=new Map,a=(f,_,x)=>{f.has(_)||f.set(_,[]),f.get(_).push(x)};for(let[f,_]of t.edges)a(r,t.ids[f],t.ids[_]),a(o,t.ids[_],t.ids[f]);let l=i.nodes.filter(f=>e.has(f.id)&&!qe(f)&&!f.isolated),c=Math.max(2,Math.ceil(Math.max(1,...l.map(f=>t.level[e.get(f.id)])))),h=Array.from({length:c},()=>[]);for(let f of l)h[Math.max(0,Math.min(c-1,Math.round(t.level[e.get(f.id)])-1))].push(f);let d=[];h.forEach((f,_)=>{f.sort((x,m)=>x.cluster-m.cluster||n(m)-n(x)),f.forEach((x,m)=>{let M=t.level[e.get(x.id)],v=ov*Math.sqrt(m+.5)*1.5,y=m*av,S=(o.get(x.id)||[]).length;d.push({n:x,x:v*Math.cos(y),z:v*Math.sin(y),y:M-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:M,band:_,reliedOn:S,leansOn:(r.get(x.id)||[]).length,endangered:S>=fm&&s(x)})})});let u=Math.max(4,...d.map(f=>Math.hypot(f.x,f.z)))+2,p=Math.max(sv,rv*u/(c-1));for(let f of d)f.y*=p;return{notes:d,bands:h.map(f=>f.length),radius:u,gap:p,up:f=>o.get(f)||[],down:f=>r.get(f)||[]}}var dm=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),pm={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=lv(e,n.web),c=l.notes,h=n.web.stats,d=z=>(i.scene.add(z),z);if(c.length<3){let z=()=>Ut(c.length,"note");return t.stat(z()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${Ut(c.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:z,today:()=>null,api:{empty:!0}}}let u=new Map(c.map(z=>[z.n.id,z])),p=z=>z.n.name,f=new oe,_=z=>z.endangered?cm:o.palette[(z.n.cluster||0)%o.palette.length],x=l.bands.map((z,Q)=>{if(!z)return null;let K=d(new le(new Pi(l.radius,48),new Te({color:dm(o.palette[Q%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:Ie})));return K.rotation.x=-Math.PI/2,K.position.y=Q*l.gap-.4,K.frustumCulled=!1,K}),m=d(new de(new Se(1,14,10),new Te,c.length));m.frustumCulled=!1;let M=z=>d(new fn(new ye,new tn({color:z,transparent:!0,opacity:.9}))),v=M(hm),y=M(um);v.frustumCulled=y.frustumCulled=!1;let S=n.selected&&u.has(n.selected)?n.selected:null,E=null,g=()=>E||S,w=new Set,R=c.filter(z=>z.endangered),T=z=>z.endangered?" \xB7 stale, others rest on it":"",D=()=>{let z=g()&&u.get(g());return z?`${p(z)} \xB7 rests on ${Ut(z.leansOn,"note")} \xB7 ${Ut(z.reliedOn,"note")} rest on it${T(z)}`:`mean level ${h.mean.toFixed(1)} \xB7 top ${h.maxLevel.toFixed(1)} \xB7 incoherence ${h.incoherence.toFixed(2)} \xB7 ${Ut(R.length,"endangered note")}`},N=(z,Q,K)=>K.push(z.x,z.y,z.z,Q.x,Q.y,Q.z);function V(){let z=g();w.clear(),z&&(w.add(z),l.up(z).forEach(q=>w.add(q)),l.down(z).forEach(q=>w.add(q))),c.forEach((q,Y)=>{m.setMatrixAt(Y,f.makeScale(q.r,q.r,q.r).setPosition(q.x,q.y,q.z)),m.setColorAt(Y,dm(_(q),o.bg,!z||w.has(q.n.id)?0:.8))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let Q=[],K=[];if(z){let q=u.get(z);l.up(z).forEach(Y=>u.has(Y)&&N(u.get(Y),q,Q)),l.down(z).forEach(Y=>u.has(Y)&&N(q,u.get(Y),K))}v.geometry.setAttribute("position",new te(Q,3)),v.visible=Q.length>0,y.geometry.setAttribute("position",new te(K,3)),y.visible=K.length>0;let $=l.bands.map((q,Y)=>q?{text:`${Y===0?"Level 1 \xB7 the base":"Level "+(Y+1)} (${q})`,at:[-l.radius,Y*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(z){let q=u.get(z);$.unshift({text:re(p(q),34),at:[q.x,q.y+q.r,q.z],strong:!0,dy:-18,run:()=>A(z),title:`Open ${p(q)}`})}t.labels($),t.stat(D())}function A(z){S=z,V(),a(),s(z)}let k=[...R].sort((z,Q)=>Q.reliedOn-z.reliedOn)[0],O=[...c].filter(z=>z.band===0).sort((z,Q)=>Q.reliedOn-z.reliedOn)[0],Z=[];return k&&Z.push({text:`${p(k)} holds up ${Ut(k.reliedOn,"note")} and has not been edited in ${k.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>A(k.n.id)}),O&&O.reliedOn&&Z.push({text:`${p(O)} is the most relied-on note at the base: ${Ut(O.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>A(O.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${h.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${fm} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:cm,text:"stale, and others rest on it"},{color:hm,text:"rests on the picked note"},{color:um,text:"the picked note rests on"}],insights:Z}),t.controls({lines:["Pick a note to see what rests on it"]}),V(),{targets:()=>c.map(z=>({at:[z.x,z.y,z.z],r:Math.max(z.r*1.2,.9),key:{kind:"note",id:z.n.id,tip:`${p(z)} \xB7 level ${z.level.toFixed(1)}${T(z)}`}})),click(z){z.kind==="note"&&A(z.id)},hover(z){let Q=z&&z.kind==="note"?z.id:null;Q!==E&&(E=Q,V())},update(z){"selected"in z&&(S=z.selected&&u.has(z.selected)?z.selected:null,V())},stat:D,today:()=>k?{text:`${p(k)} is stale and ${Ut(k.reliedOn,"note")} rest on it`,label:"Open note",run:()=>A(k.n.id)}:null,api:{layout:()=>l,selected:()=>S,hold(){},notes:()=>c.length},dispose(){for(let z of[...x.filter(Boolean),m,v,y])z.geometry.dispose(),z.material.dispose()}}}};var Vu=18,cv=1.15,hv=1.3,uv=7,dv=.16,fv=.55,gm=1.25,Oc="#f8fafc",pv=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function mv(i,t){let e=new Map(i.nodes.map(m=>[m.id,m])),n=new Map(t.stations.filter(m=>e.has(m.id)).map(m=>[m.id,m])),s=t.lines.map(m=>({...m,stops:m.stops.filter(M=>n.has(M))})).filter(m=>m.stops.length>1),r=[...new Set(s.flatMap(m=>m.stops))],o=r.map(m=>n.get(m).x),a=r.map(m=>n.get(m).y),l=(Math.min(...o)+Math.max(...o))/2,c=(Math.min(...a)+Math.max(...a))/2,h=Math.max(1e-6,...r.map(m=>Math.hypot(n.get(m).x-l,n.get(m).y-c))),d=Vu/h,u=m=>[(n.get(m).x-l)*d,(n.get(m).y-c)*d],p=Math.min(uv,Math.max(hv,cv*Vu/Math.max(1,s.length-1))),f=s.map((m,M)=>{let v=(s.length-1-M)*p,y=[];return m.stops.forEach((S,E)=>{let g=u(S);if(!E)y.push([g[0],v,g[1]]);else for(let[w,R]of pv(u(m.stops[E-1]),g))y.push([w,v,R])}),{c:m.c,name:m.name,y:v,stops:m.stops,track:y}}),_=new Map;for(let m of s)m.stops.forEach((M,v)=>{if(!v)return;let y=u(M),S=u(m.stops[v-1]),E=Math.hypot(y[0]-S[0],y[1]-S[1]);for(let g of[M,m.stops[v-1]])_.set(g,Math.min(_.has(g)?_.get(g):1/0,E))});let x=r.map(m=>{let M=e.get(m),v=f.map((E,g)=>E.stops.includes(m)?g:-1).filter(E=>E>=0),[y,S]=u(m);return{id:m,n:M,x:y,z:S,lines:v,ys:v.map(E=>f[E].y),r:Math.max(dv,Math.min(fv,.26+(M.recent||0)*.02,_.get(m)*.45/gm)),connects:v.length>1||!!M.bridge}});return{lines:f,stations:x,gap:p,radius:Vu}}var mm=(i,t,e)=>new Gt(i).lerp(new Gt(t),e),xm={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=mv(e,n.subway),c=Y=>(i.scene.add(Y),Y.frustumCulled=!1,Y);if(!l.lines.length){let Y=()=>"No lines yet";return t.stat(Y()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Y,today:()=>null,api:{empty:!0}}}let h=Y=>o.palette[(l.lines[Y].c||0)%o.palette.length],d=new Map(l.stations.map(Y=>[Y.id,Y])),u=new oe,p=new Ze,f=new H(0,1,0),_=new H,x=new H,m=new H,M=new H,v=new H,y=[];l.lines.forEach((Y,j)=>Y.track.forEach((U,G)=>{G&&y.push({from:Y.track[G-1],to:U,r:.13,line:j})}));for(let Y of l.stations)Y.ys.length>1&&y.push({from:[Y.x,Math.min(...Y.ys),Y.z],to:[Y.x,Math.max(...Y.ys),Y.z],r:.07,shaft:Y});let S=c(new de(new be(1,1,1,8),new Te,y.length)),E=l.stations.flatMap(Y=>Y.lines.map(j=>({s:Y,line:j,y:l.lines[j].y}))),g=c(new de(new Se(1,14,10),new Te,E.length));y.forEach((Y,j)=>{_.set(...Y.from),x.set(...Y.to),M.subVectors(x,_);let U=M.length();S.setMatrixAt(j,u.compose(m.addVectors(_,x).multiplyScalar(.5),p.setFromUnitVectors(f,U?M.normalize():f),v.set(Y.r,Math.max(.001,U),Y.r)))}),E.forEach((Y,j)=>{let U=Y.s.r*(Y.s.connects?gm:1);g.setMatrixAt(j,u.makeScale(U,U,U).setPosition(Y.s.x,Y.y,Y.s.z))});let w=n.selected&&d.has(n.selected)?n.selected:null,R=null,T=null,D=()=>R||w,N=l.stations.filter(Y=>Y.connects),V=()=>T!=null?[T]:D()?d.get(D()).lines:null,A=()=>{let Y=D()&&d.get(D());return Y?`${re(Y.n.name,40)} \xB7 on ${Y.lines.map(j=>l.lines[j].name).join(" and ")}`:T!=null?`${l.lines[T].name} \xB7 ${Ut(l.lines[T].stops.length,"station")}`:`${Ut(l.lines.length,"line")} \xB7 ${Ut(l.stations.length,"station")} \xB7 ${N.length} connect topics`};function k(){let Y=V(),j=(U,G)=>mm(U,o.bg,G?0:.82);y.forEach((U,G)=>S.setColorAt(G,U.shaft?j(Oc,!Y||U.shaft.lines.some(dt=>Y.includes(dt))):j(h(U.line),!Y||Y.includes(U.line)))),E.forEach((U,G)=>g.setColorAt(G,j(U.s.connects?Oc:mm(h(U.line),Oc,.45),!Y||Y.includes(U.line)))),S.instanceColor.needsUpdate=!0,g.instanceColor.needsUpdate=!0,t.stat(A())}function O(){let Y=w&&d.get(w),j=l.lines.map((U,G)=>({text:U.name,at:U.track[0],color:h(G),dy:-16,run:()=>z(G),title:`Show the ${U.name} line alone`}));if(T!=null)for(let U of l.lines[T].stops){let G=d.get(U);j.push({text:re(G.n.name,28),at:[G.x,l.lines[T].y,G.z],dy:18,run:()=>Z(U),title:`Open ${G.n.name}`})}Y&&j.unshift({text:re(Y.n.name,34),at:[Y.x,Math.max(...Y.ys),Y.z],strong:!0,dy:-20,run:()=>Z(Y.id),title:`Open ${Y.n.name}`}),t.labels(j),t.chip(T!=null?`Line: ${l.lines[T].name}`:null,()=>z(T))}function Z(Y){w=Y,k(),O(),a(),s(Y)}function z(Y){T=T===Y?null:Y,T!=null&&(w=R=null),k(),O(),a()}let Q=Y=>l.lines[Y].stops.reduce((j,U)=>j+(d.get(U).n.recent||0),0),K=l.lines.map((Y,j)=>j).sort((Y,j)=>Q(j)-Q(Y))[0],$=[...l.stations].sort((Y,j)=>j.lines.length-Y.lines.length)[0],q=[];return Q(K)&&q.push({text:`${l.lines[K].name} is the busiest line: ${Ut(Q(K),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>z(K)}),$.lines.length>1&&q.push({text:`${$.n.name} is on ${$.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>Z($.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:Oc,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:q}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),k(),O(),{targets:()=>E.map(Y=>({at:[Y.s.x,Y.y,Y.s.z],r:Math.max(Y.s.r*1.3,.8),key:{kind:"note",id:Y.s.id,tip:`${Y.s.n.name} \xB7 ${l.lines[Y.line].name}`}})),click(Y){Y.kind==="note"&&Z(Y.id)},hover(Y){let j=Y&&Y.kind==="note"?Y.id:null;j!==R&&(R=j,k())},update(Y){"selected"in Y&&(w=Y.selected&&d.has(Y.selected)?Y.selected:null,w&&(T=null),k(),O())},stat:A,today:()=>Q(K)?{text:`Busiest line: ${l.lines[K].name} \xB7 ${Ut(Q(K),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>z(K)}:null,api:{layout:()=>l,selected:()=>w,only:()=>T},dispose(){for(let Y of[S,g])Y.geometry.dispose(),Y.material.dispose()}}}};var Gu=[8,18,32],xi=[6,9,12],Mm=40,ym="#ef4444",Vc="#60a5fa",zc=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],gv=2.399963,ha=.95;function zu(i,t){let{own:e,adj:n}=oa(i.nodes,i.links),s=ln(i.nodes),r=(g,w)=>s(e.get(w))-s(e.get(g))||(g<w?-1:1),o=[...e.keys()].filter(g=>n.get(g).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),c=[a];for(let g=0;g<c.length;g++)for(let w of n.get(c[g]))l.has(w)||(l.set(w,l.get(c[g])+1),c.push(w));let h=Gu.map((g,w)=>{let R=c.filter(T=>l.get(T)===w+1).sort(r);return{all:R.length,ids:R.slice(0,g)}}),d=new Set,u=new Set;for(let g of i.links)g.kind==="link"&&g.source!==g.target&&e.has(g.source)&&e.has(g.target)&&(g.target===a&&d.add(g.source),g.source===a&&u.add(g.target));let p=d.size,f=u.size,_=p+f,x=Math.min(_,Mm),m=_?Math.max(p?1:0,Math.min(x-(f?1:0),Math.round(x*p/_))):0,M=[];for(let g=0,w=0;g<x;g++){let R=x>1?ha*.92*Math.cbrt(g+.35):0,T=1-2*((g*.618034+.5)%1),D=Math.sqrt(1-T*T),N=g*gv,V=Math.floor((g+1)*m/x)>w;V&&w++,M.push({at:[R*D*Math.cos(N),R*T,R*D*Math.sin(N)],proton:V})}let v=new H,y=[];h.forEach((g,w)=>{let R=new un(...zc[w]);g.ids.forEach((T,D)=>{let N=D/g.ids.length*Math.PI*2+w*.7;v.set(xi[w]*Math.cos(N),xi[w]*Math.sin(N),0).applyEuler(R),y.push({id:T,shell:w,at:[v.x,v.y,v.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(T))))})})});let S=h.map((g,w)=>{let R=.5/Math.max(1,g.ids.length)*Math.PI*2+w*.7+Math.PI;return v.set(xi[w]*Math.cos(R),xi[w]*Math.sin(R),0).applyEuler(new un(...zc[w])),[v.x,v.y,v.z]}),E=c[c.length-1];return{centre:a,own:e,protons:p,neutrons:f,shells:h,electrons:y,gaps:S,nucleus:M,nucleusR:ha*(1+.92*Math.cbrt(Math.max(x,1))),dist:g=>l.has(g)?l.get(g):null,within:c.filter(g=>l.get(g)>=1&&l.get(g)<=Gu.length).length,linked:o.length,unreached:o.filter(g=>!l.has(g)),far:{id:E,d:l.get(E)}}}var _m=["one link away","two links away","three links away"],vm={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=zu(e,n.selected),c=null,h=null,d=null,u=null,p=[];if(!l.centre)return is(t,r,Ut(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let f=E=>l.own.get(E).name,_=E=>o.palette[(l.own.get(E).cluster||0)%o.palette.length],x=[],m=()=>new pn({color:"#ffffff",specular:"#777777",shininess:55}),M=()=>`${f(l.centre)} \xB7 ${Ut(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(E=>E.all).join(", ")} notes one, two and three links away`;function v(){c&&Bi(i.scene,c),c=new Je;let E=()=>new Se(1,24,16);c.add(Ln(E(),m(),l.nucleus,(A,k,O)=>(O.makeScale(ha,ha,ha).setPosition(...A.at),A.proton?ym:Vc))),p=[[1.35,.16],[1.9,.07]].map(([A,k])=>{let O=new le(new Se(l.nucleusR*A,32,16),new Te({color:Vc,transparent:!0,opacity:k,blending:ni,depthWrite:!1,side:He}));return c.add(O),O});let g=zc.map(A=>new un(...A)),w=new H;h=De(9,(A,k)=>{let O=Math.floor(A/3),Z=k*(.9-.25*O)+A%3*Math.PI*2/3;return w.set(xi[O]*Math.cos(Z),xi[O]*Math.sin(Z),0).applyEuler(g[O]).toArray()},{size:5,color:"#bfdcff"}),c.add(h.object),d=De(63,(A,k)=>{let O=A%9,Z=Math.floor(A/9)+1,z=Math.floor(O/3),Q=k*(.9-.25*z)+O%3*Math.PI*2/3-Z*.09;return w.set(xi[z]*Math.cos(Q),xi[z]*Math.sin(Q),0).applyEuler(g[z]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),c.add(d.object);let R=720,T=A=>[xi[A%3],(A*2654435761>>>0)%10007/10007,(A*40503>>>0)%7919/7919,(A*69069>>>0)%6007/6007];u=De(R,(A,k)=>{let[O,Z,z,Q]=T(A),K=Z*Math.PI*2+.05*k*(1+A%3),$=Math.acos(2*z-1),q=O*(1+.16*(Q-.5)+.02*Math.sin(k*2+A));return[q*Math.sin($)*Math.cos(K),q*Math.cos($),q*Math.sin($)*Math.sin(K)]},{size:1.6,color:"#7fb6ff",opacity:.5}),c.add(u.object),l.shells.forEach((A,k)=>{let O=new le(new Nn(xi[k],.16-.04*k,8,160),new Te({color:ke(Vc,o.fg,.35+.15*k),transparent:!0,opacity:A.ids.length?.85-.2*k:.25}));O.rotation.set(...zc[k]),c.add(O)}),c.add(Ln(E(),m(),l.electrons,(A,k,O)=>(O.makeScale(A.r,A.r,A.r).setPosition(...A.at),_(A.id)))),i.scene.add(c);let D=[{text:re(f(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${f(l.centre)}`}];l.shells.forEach((A,k)=>{A.ids.length&&D.push({text:`${_m[k]} (${A.ids.length<A.all?`${A.ids.length} of ${A.all}`:A.all})`,at:l.gaps[k],color:o.muted,dy:14})});for(let A of l.electrons.filter(k=>k.shell===0).slice(0,4))D.push({text:re(f(A.id),22),at:A.at,dy:-16,run:()=>T(A.id),title:`Open ${f(A.id)}`});t.labels(D),t.stat(M());let N=l.unreached[0],V=[];V.push({text:`${l.within} of ${Ut(l.linked-1,"other linked note")} are within three links of ${f(l.centre)}.${l.far.d>3?` The farthest, ${f(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>T(l.far.id)}:{}}),l.shells[0].all===1&&V.push({text:`One link holds ${f(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>T(l.shells[0].ids[0])}),N&&V.push({text:`${Ut(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${f(N)} is the most relied-on of them.`,label:"Open note",run:()=>T(N)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${f(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${Mm} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${Gu.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:ym,text:"a note that links to it"},{color:Vc,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:V}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=zu(e,x.pop()),v(),a()}},{label:f(l.centre),title:`Open ${f(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function y(E){if(E===l.centre||!l.own.has(E))return;let g=zu(e,E);g.centre===E&&(x.push(l.centre),l=g,v())}function S(E){y(E),a(),s(E)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),v(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${f(l.centre)} \xB7 ${Ut(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(E=>({at:E.at,r:Math.max(E.r*1.3,.9),key:{kind:"note",id:E.id,tip:`${f(E.id)} \xB7 ${_m[E.shell]}`}}))],click(E){E.kind==="note"&&S(E.id)},update(E){"selected"in E&&E.selected&&y(E.selected)},stat:M,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(E){h&&h.tick(E),d&&d.tick(E),u&&u.tick(E),p.forEach((g,w)=>g.scale.setScalar(1+.05*Math.sin(E*1.6+w)))},dispose(){c&&Bi(i.scene,c)}}}};var vn=9,Tn=1.8,Hu=48,wm=40,bm="#fbbf24";function Sm(i,t){let e=Uc(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(v=>v.cluster===t)),s=e[n],{adj:r}=oa(i.nodes,i.links,{hubs:!0}),o=ln(i.nodes),a=br(i.nodes),l=ss(i),c=s.moc||s.notes[0],h=s.notes.filter(v=>v!==c),d=new Set(h.map(v=>v.id)),u=r.get(c.id)||new Set,p=v=>({id:v.id,state:l(v)?"stale":a(v)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(v)))}),f={docked:[],second:[],adrift:[]};for(let v of h)(u.has(v.id)?f.docked:[...r.get(v.id)||[]].some(y=>d.has(y))?f.second:f.adrift).push(v);let _=f.docked.slice(0,Hu).map((v,y,S)=>{let E=y/S.length*Math.PI*2+Math.PI/2;return{...p(v),a:E,at:[vn*Math.cos(E),vn*Math.sin(E),Tn]}}),x=new Map(_.map(v=>[v.id,v.a])),m=f.second.slice(0,Hu).map(v=>({...p(v),anchor:[...r.get(v.id)].filter(y=>x.has(y)).sort((y,S)=>x.get(y)-x.get(S))[0]||null})).sort((v,y)=>(v.anchor?x.get(v.anchor):99)-(y.anchor?x.get(y.anchor):99)||(v.id<y.id?-1:1)).map((v,y,S)=>{let E=y/S.length*Math.PI*2+Math.PI/2;return{...v,a:E,at:[vn*Math.cos(E),vn*Math.sin(E),-Tn]}}),M=f.adrift.slice(0,wm).map(v=>{let[y,S]=os(v.id),E=y*Math.PI*2,g=vn+4.5+4*S;return{...p(v),at:[g*Math.cos(E),g*Math.sin(E),(Ve(v.id)%100/100-.5)*8]}});return{topics:e.map(v=>({cluster:v.cluster,name:v.name})),index:n,cluster:s.cluster,name:s.name,core:{id:c.id,name:c.name,map:!!c.moc},docked:_,second:m,adrift:M,counts:{docked:f.docked.length,second:f.second.length,adrift:f.adrift.length}}}var Em={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(S=>[S.id,S])),c=S=>l.has(S)?l.get(S).cluster:void 0,h=Sm(e,c(n.selected)),d=null,u=null,p=null;if(!h.core)return is(t,r,Ut(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let f=S=>l.get(S).name,_=(S,E)=>S.length<E?`${S.length} of ${E}`:`${E}`,x=()=>`${h.name} \xB7 ${h.counts.docked} docked \xB7 ${h.counts.second} on the second ring \xB7 ${h.counts.adrift} adrift`;function m(){d&&Bi(i.scene,d),d=new Je;let S=o.palette[(h.cluster||0)%o.palette.length],E=ke(o.muted,o.bg,.25),g=ke(o.muted,o.fg,.3),w=J=>J.state==="stale"?E:J.state==="active"?bm:S,R=J=>new pn({color:J,specular:"#888888",shininess:40}),T=(J,St,Nt,Jt)=>{let jt=new le(J,St);return jt.position.set(...Nt),Jt&&jt.rotation.set(...Jt),d.add(jt),jt},D=ke(g,"#000000",.45),N=ke(S,"#ffffff",.1),V=new H,A=new Ze,k=new oe,O=(J,St,Nt,Jt)=>d.add(Ln(J,St,Nt,Jt));T(new be(1.5,1.5,7,28),R(g),[0,0,0],[Math.PI/2,0,0]),T(new Se(1.5,28,16),R(S),[0,0,3.5]),T(new Se(1.5,28,16),R(D),[0,0,-3.5]),T(new be(.22,.22,16,10),R(g),[0,0,0],[Math.PI/2,0,0]);for(let J of[-2.7,-.9,.9,2.7])T(new Nn(1.56,.07,6,40),R(D),[0,0,J]);for(let J of[Tn,-Tn])T(new be(2.1,2.1,.22,36),R(D),[0,0,J],[Math.PI/2,0,0]),T(new Nn(2.1,.06,6,48),new pn({color:N,emissive:N,emissiveIntensity:.6}),[0,0,J+(J>0?.12:-.12)]);O(new be(.16,.26,.5,8),R(D),Array.from({length:6},(J,St)=>St),(J,St,Nt)=>Nt.makeRotationZ(J/6*Math.PI*2).multiply(k.makeTranslation(1.05,0,-4.8)).multiply(k.makeRotationX(Math.PI/2)));let Z=new Se(1.5,24,8,0,Math.PI*2,0,.8);Z.rotateX(-Math.PI/2),T(Z,new pn({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:Ie}),[0,0,8.4]),T(new be(.05,.05,1.2,6),R(g),[0,0,8.7],[Math.PI/2,0,0]);let z=new pn({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),Q=[];for(let J of[7.2,-7.2]){T(new be(.12,.12,13,8),R(g),[0,0,J],[0,0,Math.PI/2]);for(let St of[4,-4]){T(new Pe(5,2.6,.08),z,[St,0,J]);for(let Nt=-2;Nt<=2;Nt++)Q.push({at:[St+Nt*.83,0,J+.06],sc:[.04,2.6,.05]});for(let Nt of[-.86,.86,1.3,-1.3])Q.push({at:[St,Nt,J+.06],sc:[5,.04,.05]})}}O(new Pe(1,1,1),R("#ffffff"),Q,(J,St,Nt)=>(Nt.compose(V.set(...J.at),A.identity(),new H(...J.sc)),"#6f84ad"));for(let J of[Tn,-Tn]){T(new Nn(vn,.16,8,96),R(g),[0,0,J]);for(let Nt of[.55,-.55])T(new Nn(vn-.15,.05,6,96),R(D),[0,0,J+Nt]);let St=T(new be(vn-.8,vn-.8,.9,96,1,!0),new pn({color:D,specular:"#555555",shininess:30,side:Ie}),[0,0,J],[Math.PI/2,0,0]);St.material.transparent=!0,St.material.opacity=.85}let K=Array.from({length:96},(J,St)=>({a:St/96*Math.PI*2,z:St%2?Tn:-Tn}));O(new Pe(1,1,1),R("#ffffff"),K,(J,St,Nt)=>(Nt.makeRotationZ(J.a).setPosition(vn*Math.cos(J.a),vn*Math.sin(J.a),J.z).multiply(k.makeScale(.12,.12,1.15)),D));let $=Array.from({length:12},(J,St)=>St/12*Math.PI*2);O(new Pe(1,1,1),R("#ffffff"),$,(J,St,Nt)=>(Nt.makeRotationZ(J).setPosition((vn-.8)*Math.cos(J),(vn-.8)*Math.sin(J),0).multiply(k.makeScale(.28,.28,Tn*2+.6)),g));let q=[...h.docked,...h.second],Y=new H,j=(J,St,Nt,Jt)=>St.makeRotationZ(J.a).setPosition(...J.at).multiply(k.compose(V.set(Nt[0],Nt[1],Nt[2]),A.identity(),Y.set(Jt[0],Jt[1],Jt[2]))),U=J=>J.rotateZ(Math.PI/2);O(new Pe(1,1,1),R("#ffffff"),q,(J,St,Nt)=>(j(J,Nt,[0,0,0],[.85*J.size,1.15*J.size,1.1*J.size]),w(J))),O(U(new be(.34,.42,1,10)),R("#ffffff"),q,(J,St,Nt)=>(j(J,Nt,[-.42*J.size-.3,0,0],[.6,J.size,J.size]),D)),O(U(new be(.03,.03,1,5)),R("#ffffff"),q,(J,St,Nt)=>(j(J,Nt,[.42*J.size+.5+St%3*.25,0,.2],[1+St%3*.5,1,1]),"#8a96ad")),O(new Pe(1,1,1),R("#ffffff"),q,(J,St,Nt)=>(j(J,Nt,[0,0,Math.sign(J.at[2])*(.55*J.size+.5)],[.7*J.size,1*J.size,.04]),ke(w(J),"#000000",.35))),O(new Pe(1,1,1),new Te,q,(J,St,Nt)=>(j(J,Nt,[.43*J.size,0,0],[.03,.85*J.size,.14*J.size]),J.state==="stale"?"#3a3f4c":"#c9a05a"));let G=new Map(h.docked.map(J=>[J.id,J.at])),dt=()=>new be(1,1,1,6),pt=()=>new pn({color:g,transparent:!0,opacity:.35,depthWrite:!1});d.add(Ln(dt(),pt(),h.docked,(J,St,Nt)=>{Ts(Nt,[0,0,Tn],J.at,.05)})),d.add(Ln(dt(),pt(),h.second.filter(J=>J.anchor),(J,St,Nt)=>{Ts(Nt,J.at,G.get(J.anchor),.05)}));let Mt=new An(1,1),At=Mt.getAttribute("position");for(let J=0;J<At.count;J++){let St=At.getX(J),Nt=At.getY(J),Jt=At.getZ(J),jt=1+.28*Math.sin(St*4.1+Nt*2.3)*Math.cos(Jt*3.7+St*1.9)+.12*Math.sin(Nt*9+Jt*7);At.setXYZ(J,St*jt,Nt*jt,Jt*jt)}Mt.computeVertexNormals(),d.add(Ln(Mt,new pn({color:"#ffffff",flatShading:!0,shininess:6}),h.adrift,(J,St,Nt)=>(Nt.makeRotationZ(St).scale(Y.set(.6*J.size,.45*J.size,.5*J.size)).setPosition(...J.at),J.state==="stale"?E:ke(S,E,.6))));let Ft=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];d.add(De(Ft.length,J=>Ft[J],{size:5,color:"#ff8a7a"}).object);let Ot=[...h.docked.map(J=>[[0,0,Tn],J.at]),...h.second.filter(J=>J.anchor).map(J=>[G.get(J.anchor),J.at])];u=De(Ot.length,(J,St)=>{let[Nt,Jt]=Ot[J],jt=(St*.35+J*.618)%1;return[Nt[0]+(Jt[0]-Nt[0])*jt,Nt[1]+(Jt[1]-Nt[1])*jt,Nt[2]+(Jt[2]-Nt[2])*jt]},{size:4,color:"#ffe9a8"}),d.add(u.object);let bt=150;p=De(bt,(J,St)=>{let Nt=J/bt*Math.PI*2,Jt=J%2?Tn:-Tn,jt=vn+(J%3-1)*.35;return[jt*Math.cos(Nt),jt*Math.sin(Nt),Jt+.45*(J%5===0?1:-1)*(.6+.4*Math.sin(St*2.5+J*7)*(J%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),d.add(p.object),i.scene.add(d);let at=J=>({run:()=>s(J.id),title:`Open ${f(J.id)}`}),Et=[{text:re(h.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(h.core.id),title:`Open ${h.core.name}`}];for(let J of h.docked.slice(0,5))Et.push({text:re(f(J.id),22),at:J.at,dy:-14,...at(J)});h.docked.length&&Et.push({text:`docked (${_(h.docked,h.counts.docked)})`,at:[0,-vn,Tn],color:o.muted,dy:16}),h.second.length&&Et.push({text:`second ring (${_(h.second,h.counts.second)})`,at:[vn,0,-Tn],color:o.muted,dy:16}),h.adrift.length&&Et.push({text:`adrift (${_(h.adrift,h.counts.adrift)})`,at:h.adrift[0].at,color:o.muted,dy:16}),t.labels(Et),t.stat(x());let Rt=[],Tt=h.counts.docked+h.counts.second+h.counts.adrift;Tt&&Rt.push({text:`${h.counts.docked} of ${Ut(Tt,"note")} in ${h.name} link with ${h.core.name}.`+(h.core.map?"":` ${h.name} has no map; ${h.core.name} is its most relied-on note.`),label:`Open ${re(h.core.name,18)}`,run:()=>s(h.core.id)}),h.second.length&&Rt.push({text:`${Ut(h.counts.second,"note")} link with the topic but not with ${h.core.name}. ${f(h.second[0].id)} is the most relied-on of them; a link from ${h.core.name} docks it.`,label:"Open note",run:()=>s(h.second[0].id)}),h.adrift.length&&Rt.push({text:`${Ut(h.counts.adrift,"note")} link with nothing in ${h.name}. ${f(h.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(h.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${h.core.name}${h.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${Hu} modules and ${wm} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:bm,text:"edited lately"},{color:S,text:"a note of the topic"},{color:E,text:"stale"},{color:g,text:"spoke or strut = a link"}],insights:Rt});let Lt=J=>()=>{M(h.topics[(h.index+J+h.topics.length)%h.topics.length].cluster),a()};t.controls({lines:[`Topic ${h.index+1} of ${h.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:h.topics.length<2,run:Lt(-1)},{label:h.name,title:`Open ${h.core.name}`,wide:!0,run:()=>s(h.core.id)},{label:"\u203A",title:"The next topic",off:h.topics.length<2,run:Lt(1)}]})}function M(S){if(S===void 0||S===h.cluster)return;let E=Sm(e,S);E.cluster===S&&(h=E,m())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),m();let v={active:"edited lately",steady:"",stale:"stale"},y=(S,E)=>[f(S.id),E,v[S.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:h.core.id,tip:`${h.core.name} \xB7 the hub of ${h.name}`}},...h.docked.map(S=>({at:S.at,r:.9*S.size,key:{kind:"note",id:S.id,tip:y(S,"docked")}})),...h.second.map(S=>({at:S.at,r:.9*S.size,key:{kind:"note",id:S.id,tip:y(S,"second ring")}})),...h.adrift.map(S=>({at:S.at,r:.8*S.size,key:{kind:"note",id:S.id,tip:y(S,"adrift")}}))],click(S){S.kind==="note"&&s(S.id)},update(S){"selected"in S&&S.selected&&M(c(S.selected))},stat:x,today:()=>h.adrift.length?{text:`${f(h.adrift[0].id)} links with nothing in ${h.name}.`,label:"Open note",run:()=>s(h.adrift[0].id)}:null,api:{layout:()=>h,go:S=>{M(S),a()}},tick(S){u&&u.tick(S),p&&p.tick(S)},dispose(){d&&Bi(i.scene,d)}}}};var Ur=30,Cm=37,Im=12,Pm=4,Tm=1.5,Am="#ef4444",Wu="#3b82f6",ua=.6,Pr=2.1,yi=7.2,Us=5;function Rm(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=Tm*(o+a/2),c=Tm*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,c])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function xv(i){let t=i.nodes.filter(M=>!qe(M)),e=br(i.nodes),n=ss(i),s=i.quality&&i.quality.stale_days||180,r=(M,v)=>M.id<v.id?-1:1,o=t.filter(M=>(M.age||0)<=Ur).sort((M,v)=>e(v)-e(M)||r(M,v)),a=t.filter(n),l=a.filter(M=>M.age<=s+Ur),c=Rm(3),h=Rm(3,[1/3,2/3]),d=o.slice(0,Cm).map((M,v)=>({id:M.id,cluster:M.cluster,heat:e(M),at:c[v],h:2.2+3.2*e(M)})),u=a.filter(M=>M.inlinks>0).sort((M,v)=>v.inlinks-M.inlinks||r(M,v)),p=u.length?u[0].inlinks:1,f=u.slice(0,Im).map((M,v)=>({id:M.id,cluster:M.cluster,links:M.inlinks,depth:.25+.75*(M.inlinks/p),at:h[v]})),_=new Map;for(let M of o)_.set(M.cluster,(_.get(M.cluster)||0)+1);let x=new Map(i.clusters.map(M=>[M.id,M.label||M.name])),m=[..._].sort((M,v)=>v[1]-M[1]||M[0]-v[0]).slice(0,Pm).map(([M,v])=>({cluster:M,name:x.get(M)||`Topic ${M}`,edited:v,share:v/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:u.length,fuel:d,control:f,loops:m}}var Um={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:ua,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=xv(e),l=new Map(e.nodes.map(g=>[g.id,g])),c=g=>l.get(g).name;if(!a.fuel.length&&!a.control.length)return is(t,s,Ut(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${Ur} days, or stale notes other notes link to.`,"Neither yet."]);let h=null,d=null,u=null,p=null,f=null,_=null,x=g=>r.palette[(g||0)%r.palette.length],m=()=>`${Ut(a.edited,"note")} edited in ${Ur} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:Ut(a.leaned,"control rod")}`,M=g=>ua+Math.PI+(g-(a.loops.length-1)/2)*1,v=(g,w,R)=>[w*Math.sin(g),R,w*Math.cos(g)];function y(){h&&Bi(i.scene,h),h=new Je;let g=ke("#5b6b86",r.bg,.25),w=ke("#1b2742",r.bg,.2),R=ke(r.fg,r.bg,.25),T=U=>d==null||d===U?0:.82,D=(U,G)=>new pn({color:U,specular:"#666666",shininess:35,...G}),N=(U,G,dt)=>{let pt=new le(U,G);return pt.position.y=dt,h.add(pt),pt},V=(U,G)=>new be(U,U,G,64,1,!0,ua+Pr/2,Math.PI*2-Pr),A=(U,G)=>new Se(U,64,20,ua+Pr/2+Math.PI/2,Math.PI*2-Pr,G?0:Math.PI/2,Math.PI/2);N(new be(19,19,1,64),D(w),-5.5);let k=(U,G,dt=Ie)=>new Te({color:U,transparent:!0,opacity:G,blending:ni,depthWrite:!1,side:dt});[8,12.5,16,18.4].forEach((U,G)=>{let dt=N(new ys(U-.07,U+.07,96),k(G===3?"#38bdf8":"#1d4ed8",.55-G*.08),-4.98);dt.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(U=>{let G=N(new Nn(18,.045,6,128),k("#3b82f6",.5),U-1);G.rotation.x=Math.PI/2});for(let U=0;U<12;U++){let G=N(new Nn(18,.045,6,64,Math.PI/2),k("#3b82f6",.38),12);G.scale.y=.6,G.rotation.order="YXZ",G.rotation.y=U/12*Math.PI*2,G.rotation.z=0}let O=new Ro("#38bdf8",90,40,1.6);O.position.set(0,3.5,0),h.add(O),N(new be(5.9,5.9,yi,48,1,!0),k("#22d3ee",.16,He),yi/2);let Z={side:Ie,transparent:!0,opacity:.3,depthWrite:!1};N(V(18,17),D(w,Z),3.5),N(A(18,!0),D(w,Z),12).scale.y=.6,N(V(6.2,12),D(g,{side:Ie}),3),N(A(6.2,!1),D(g,{side:Ie}),-3).scale.y=.5,N(A(6.2,!0),D(g,{side:Ie}),9).scale.y=.5,N(new be(5.9,5.9,.3,48),D(R),-.2),N(new be(5.9,5.9,.3,48),D(R),yi),N(new be(5.8,5.8,yi,48,1,!1,ua+Pr/2,Math.PI*2-Pr),new pn({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:Ie}),yi/2);let z=U=>new be(1,1,1,U);h.add(Ln(z(12),new pn({color:"#ffffff",shininess:70}),a.fuel,(U,G,dt)=>(Ts(dt,[U.at[0],0,U.at[1]],[U.at[0],U.h,U.at[1]],.42),ke(ke(R,x(U.cluster),.5+.5*U.heat),r.bg,T(U.cluster))))),h.add(Ln(z(8),D("#ffffff"),a.control,(U,G,dt)=>{let pt=yi-Us*U.depth;return Ts(dt,[U.at[0],pt,U.at[1]],[U.at[0],pt+Us+1.4,U.at[1]],.2),ke(R,r.bg,T(U.cluster))})),h.add(Ln(new Se(1,12,8),D("#ffffff"),a.control,(U,G,dt)=>(dt.makeScale(.36,.36,.36).setPosition(U.at[0],yi-Us*U.depth+Us+1.4,U.at[1]),ke(R,r.bg,T(U.cluster)))));let Q=[];a.loops.forEach((U,G)=>{let dt=M(G),pt=.28+.5*U.share,Mt=T(U.cluster),At=v(dt,13.5,0),Ft=v(dt+.2,10.5,0),Ot=new le(new be(1.9,1.4,12,24),D(ke(x(U.cluster),r.bg,Mt)));Ot.position.set(At[0],1,At[2]),h.add(Ot);let bt=new le(new Se(1.9,24,12,0,Math.PI*2,0,Math.PI/2),D(ke(x(U.cluster),r.bg,Mt)));bt.position.set(At[0],7,At[2]),h.add(bt);let at=new le(new be(.9,.9,3.4,16),D(ke(g,r.bg,Mt)));at.position.set(Ft[0],1.2,Ft[2]),h.add(at),Q.push({from:v(dt-.07,6.1,5),to:v(dt-.05,12.4,5),w:pt,c:ke(Am,r.bg,Mt)},{from:v(dt+.05,12.6,1),to:[Ft[0],1,Ft[2]],w:pt,c:ke(Wu,r.bg,Mt)},{from:[Ft[0],2.4,Ft[2]],to:v(dt+.12,6.1,3.2),w:pt,c:ke(Wu,r.bg,Mt)})});let K=a.fuel.slice(0,48);u=De(K.length,(U,G)=>{let dt=K[U],pt=(G*(.18+.1*(U*7%5)/5)+U*.37)%1;return[dt.at[0]+.35*Math.sin(G*2+U),pt*yi,dt.at[1]+.35*Math.cos(G*2+U)]},{size:3,color:"#bfe9ff",opacity:.8}),h.add(u.object);let $=a.fuel.map(U=>[U.at[0],U.h,U.at[1]]);p=De($.length,(U,G)=>[$[U][0],$[U][1]+.1+.05*Math.sin(G*3+U),$[U][2]],{size:6,color:"#a5f3fc",opacity:1}),h.add(p.object);let q=a.loops.map((U,G)=>v(M(G),13.5,8));f=q.length?De(q.length*14,(U,G)=>{let dt=q[U%q.length],pt=(G*.12+U*.173)%1;return[dt[0]+.9*Math.sin(U*2.3+pt*4),dt[1]+pt*6,dt[2]+.9*Math.cos(U*1.7+pt*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,f&&h.add(f.object),_=Q.length?De(Q.length*4,(U,G)=>{let dt=Q[U%Q.length],pt=(G*.22+Math.floor(U/Q.length)/4)%1;return[0,1,2].map(Mt=>dt.from[Mt]+(dt.to[Mt]-dt.from[Mt])*pt)},{size:4,color:"#fff1c2",opacity:.95}):null,_&&h.add(_.object),h.add(Ln(z(12),D("#ffffff"),Q,(U,G,dt)=>(Ts(dt,U.from,U.to,U.w),U.c))),i.scene.add(h);let Y=a.loops.map((U,G)=>({text:`${re(U.name,20)} (${U.edited})`,at:v(M(G),13.5,9),dy:-14,run:()=>S(U.cluster),title:`Only ${U.name}`}));for(let U of a.fuel.slice(0,3))Y.push({text:re(c(U.id),22),at:[U.at[0],U.h,U.at[1]],dy:-14,run:()=>n(U.id),title:`Open ${c(U.id)}`});a.control[0]&&Y.push({text:re(c(a.control[0].id),22),at:[a.control[0].at[0],yi+Us+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${c(a.control[0].id)}`}),t.labels(Y),t.stat(m());let j=d==null?null:a.loops.find(U=>U.cluster===d);t.chip(j?`Only ${j.name}`:null,()=>S(null))}function S(g){d=g===d?null:g,y(),o()}let E=[];return E.push({text:`${Ut(a.edited,"note")} edited in the last ${Ur} days, and ${a.wentStale?`${Ut(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&E.push({text:`${Ut(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${c(a.control[0].id)} has the most: ${Ut(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&E.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>S(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${Ur} days, taller and brighter the livelier it is; the ${Cm} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Im} most linked are drawn. Each coolant loop is one of the ${Pm} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:ke(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:Am,text:"hot leg"},{color:Wu,text:"cold leg, back to the vessel"}],insights:E}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),y(),{targets:()=>[...a.fuel.map(g=>({at:[g.at[0],g.h*.6,g.at[1]],r:.7,key:{kind:"note",id:g.id,tip:`${c(g.id)} \xB7 edited ${Ut(l.get(g.id).age||0,"day")} ago`}})),...a.control.map(g=>({at:[g.at[0],yi-Us*g.depth+Us+1.4,g.at[1]],r:.6,key:{kind:"note",id:g.id,tip:`${c(g.id)} \xB7 stale \xB7 ${Ut(g.links,"note")} link to it`}})),...a.loops.map((g,w)=>({at:v(M(w),13.5,4),r:2.4,key:{kind:"loop",id:g.cluster,tip:`${g.name} \xB7 ${Ut(g.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(g){g.kind==="note"?n(g.id):g.kind==="loop"&&S(g.id)},update(){},stat:m,today:()=>a.control[0]?{text:`${c(a.control[0].id)} is stale and ${Ut(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:S,only:()=>d},tick(g){for(let w of[u,p,f,_])w&&w.tick(g)},dispose(){h&&Bi(i.scene,h)}}}};var Gc={low:0,medium:1,high:2},yv=i=>20*(i+1)**2;async function Nm({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in Gc))throw new Error(`bench: detail is one of ${Object.keys(Gc).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=ia(),o=bc(i,ma(),{fog:!1});try{o.scene.add(mu(r,new An(1,Gc[t]),e?new Le({roughness:.6}):new _s).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),c=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),h=()=>new Promise(M=>requestAnimationFrame(M)),d=performance.now(),u=d,p=d,f=0,_=0,x=0;for(;u-d<n+s;)u=await h(),o.orbit(u/2e3,.3,42),o.render(),u-d>=n&&(x?(f++,_=Math.max(_,u-p)):x=u),p=u;let m=u-x;return{atoms:r.n,detail:t,triangles:r.n*yv(Gc[t]),light:e?"pbr":"basic",fps:m>0?Math.round(f*1e3/m*10)/10:0,worstMs:Math.round(_*10)/10,frames:f,gpu:c}}finally{o.dispose()}}var Zu={cas9:fp,genome:_p,cones:Tp,loadpaths:Bp,modes:Vp,slime:Yp,clock:lm,foodweb:pm,subway:xm,city:im,atom:vm,station:Em,reactor:Um},_v=Object.values(Zu).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),Fm={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function Mv(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let c=Fm[t];c&&(t=c.view,n={...c.inputs,...n});let h=Zu[t];if(!h)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(Zu).join(", ")})`);let d=Wc(e);if(d.length||d.push(...Zc(t,e,n)),d.length)throw new Error("vault-graph-views: "+d.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((h.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${h.name} view (it asks the host for: ${h.actions.join(", ")})`);return cp(i,h,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:ma(a)})}return Vm(vv);})();
