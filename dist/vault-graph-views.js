var VaultGraphViews=(()=>{var vc=Object.defineProperty;var Qp=Object.getOwnPropertyDescriptor;var Kp=Object.getOwnPropertyNames;var $p=Object.prototype.hasOwnProperty;var tm=(i,t)=>{for(var e in t)vc(i,e,{get:t[e],enumerable:!0})},em=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Kp(t))!$p.call(i,s)&&s!==e&&vc(i,s,{get:()=>t[s],enumerable:!(n=Qp(t,s))||n.enumerable});return i};var nm=i=>em(vc({},"__esModule",{value:!0}),i);var c1={};tm(c1,{RETIRED:()=>qp,VIEWS:()=>a1,bench:()=>jp,check:()=>Sc,checkInputs:()=>bc,mountViews:()=>l1});var br={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},im={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},sm={guide:"string",where:"string",notes:"array"},rm={ids:"array",level:"array",edges:"array",stats:"object"},om={lines:"array",stations:"array"};var We=i=>Array.isArray(i)?"array":i===null?"null":typeof i,pi=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))We(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${We(e[s])}`)};function Sc(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(pi(t,"data",i,br.top),t.length)return t;i.nodes[0]&&pi(t,"nodes[0]",i.nodes[0],br.node),i.links[0]&&pi(t,"links[0]",i.links[0],br.link),i.clusters[0]&&pi(t,"clusters[0]",i.clusters[0],br.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var _u=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function bc(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(We(r)!=="object")return[`data.strand should be object, is ${We(r)}`];if(pi(n,"data.strand",r,br.strand),We(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${We(s.fold)}`);if(pi(n,"inputs.fold",s.fold,im),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(We(s.web)!=="object")return n.concat(`inputs.web should be object, is ${We(s.web)}`);if(pi(n,"inputs.web",s.web,rm),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),_u(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${We(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(We(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${We(s.subway)}`);if(pi(n,"inputs.subway",s.subway,om),We(s.subway.lines)!=="array"||We(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),_u(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(We(s.scan)!=="object")return[`inputs.scan should be object, is ${We(s.scan)}`];pi(n,"inputs.scan",s.scan,sm),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${We(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${We(s.night)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${We(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${We(s.selected)}`),n}var am=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"];function Xo(i){return Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:am},i||{})}var td=0,rh=1,ed=2;var oo=1,il=2,tr=3,ji=0,Fe=1,be=2,Ei=0,er=1,jn=2,oh=3,ah=4,nd=5;var ps=100,id=101,sd=102,rd=103,od=104,ad=200,ld=201,cd=202,hd=203,lh=204,ch=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,xd=212,yd=213,_d=214,va=0,Sa=1,ba=2,Ws=3,wa=4,Ea=5,Ta=6,Aa=7,ao=0,Md=1,vd=2,oi=0,lo=1,co=2,ho=3,uo=4,ms=5,fo=6,po=7;var hh=300,gs=301,nr=302,sl=303,rl=304,Gi=1e3,ii=1001,Ra=1002,Ge=1003,Sd=1004;var mo=1005;var xn=1006,ol=1007;var Ti=1008;var vn=1009,uh=1010,dh=1011,ir=1012,al=1013,qn=1014,Ln=1015,Ye=1016,ll=1017,cl=1018,xs=1020,fh=35902,ph=35899,mh=1021,gh=1022,Qn=1023,vi=1026,Ai=1027,hl=1028,ul=1029,qi=1030,dl=1031;var fl=1033,go=33776,xo=33777,yo=33778,_o=33779,pl=35840,ml=35841,gl=35842,xl=35843,yl=36196,_l=37492,Ml=37496,vl=37488,Sl=37489,Mo=37490,bl=37491,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ul=37816,Nl=37817,Fl=37818,Dl=37819,Ll=37820,kl=37821,Bl=36492,Ol=36494,Vl=36495,zl=36283,Gl=36284,vo=36285,Hl=36286;var Fr=2300,Ca=2301,_a=2302,qc=2303,Qc=2400,Kc=2401,$c=2402;var bd=3200;var sr=0,wd=1,Ri="",Qe="srgb",Dr="srgb-linear",Lr="linear",ve="srgb";var Ma=7680;var Ed=519,Td=512,Ad=513,Rd=514,xh=515,Cd=516,Id=517,yh=518,_h=519,Pd=35044;var Mh="300 es",Un=2e3,Zs=2001;function lm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=kr("canvas");return i.style.display="block",i}var Mu={},Ys=null;function vh(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Nd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Nd(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Nd(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pr(...i){let t=i.join(" ");t in Mu||(Mu[t]=!0,ee(...i))}function Fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dd={[va]:va,[ba]:Ta,[wa]:wa,[Ws]:Ea,[Sa]:Sa,[Ta]:ba,[Aa]:Aa,[Ea]:Ws},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,Ia=180/Math.PI;function So(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function hm(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function Ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function um(i,t){if(t.constructor===Float32Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dm(i,t){if(t.constructor===Float32Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],p=r[o+0],g=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==p||h!==g||c!==d){let y=l*p+h*g+c*d+u*v;y<0&&(p=-p,g=-g,d=-d,v=-v,y=-y);let m=1-a;if(y<.9995){let _=Math.acos(y),w=Math.sin(_);m=Math.sin(m*_)/w,a=Math.sin(a*_)/w,l=l*m+p*a,h=h*m+g*a,c=c*m+d*a,u=u*m+v*a}else{l=l*m+p*a,h=h*m+g*a,c=c*m+d*a,u=u*m+v*a;let _=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=_,h*=_,c*=_,u*=_}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],p=r[o+1],g=r[o+2],d=r[o+3];return t[e]=a*d+c*u+l*g-h*p,t[e+1]=l*d+c*p+h*u-a*g,t[e+2]=h*d+c*g+a*p-l*u,t[e+3]=c*d-a*u-l*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),p=l(n/2),g=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*c*u+h*g*d,this._y=h*g*u-p*c*d,this._z=h*c*d+p*g*u,this._w=h*c*u-p*g*d;break;case"YXZ":this._x=p*c*u+h*g*d,this._y=h*g*u-p*c*d,this._z=h*c*d-p*g*u,this._w=h*c*u+p*g*d;break;case"ZXY":this._x=p*c*u-h*g*d,this._y=h*g*u+p*c*d,this._z=h*c*d+p*g*u,this._w=h*c*u-p*g*d;break;case"ZYX":this._x=p*c*u-h*g*d,this._y=h*g*u+p*c*d,this._z=h*c*d-p*g*u,this._w=h*c*u+p*g*d;break;case"YZX":this._x=p*c*u+h*g*d,this._y=h*g*u+p*c*d,this._z=h*c*d-p*g*u,this._w=h*c*u-p*g*d;break;case"XZY":this._x=p*c*u-h*g*d,this._y=h*g*u-p*c*d,this._z=h*c*d+p*g*u,this._w=h*c*u+p*g*d;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],p=n+a+u;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(c-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>u){let g=2*Math.sqrt(1+n-a-u);this._w=(c-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>u){let g=2*Math.sqrt(1+a-n-u);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+c)/g}else{let g=2*Math.sqrt(1+u-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new W,vu=new Le,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],p=n[2],g=n[5],d=n[8],v=s[0],y=s[3],m=s[6],_=s[1],w=s[4],M=s[7],T=s[2],E=s[5],f=s[8];return r[0]=o*v+a*_+l*T,r[3]=o*y+a*w+l*E,r[6]=o*m+a*M+l*f,r[1]=h*v+c*_+u*T,r[4]=h*y+c*w+u*E,r[7]=h*m+c*M+u*f,r[2]=p*v+g*_+d*T,r[5]=p*y+g*w+d*E,r[8]=p*m+g*M+d*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,p=a*l-c*r,g=h*r-o*l,d=e*u+n*p+s*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=g*v,t[7]=(n*l-h*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new le,Su=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Su,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var fe=fm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=kr("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pm=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rc(s[o].image)):r.push(Rc(s[o]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var mm=0,Cc=new W,yn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=xn,o=Ti,a=Qn,l=vn,h=i.DEFAULT_ANISOTROPY,c=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=So(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=hh;yn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],p=l[1],g=l[5],d=l[9],v=l[2],y=l[6],m=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-v)<.01&&Math.abs(d-y)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+v)<.1&&Math.abs(d+y)<.1&&Math.abs(h+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,M=(g+1)/2,T=(m+1)/2,E=(c+p)/4,f=(u+v)/4,b=(d+y)/4;return w>M&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=f/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((y-d)*(y-d)+(u-v)*(u-v)+(p-c)*(p-c));return Math.abs(_)<.001&&(_=1),this.x=(y-d)/_,this.y=(u-v)/_,this.z=(p-c)/_,this.w=Math.acos((h+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ua=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,u,p,g,d,v,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,p,g,d,v,y)}set(t,e,n,s,r,o,a,l,h,c,u,p,g,d,v,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=p,m[3]=g,m[7]=d,m[11]=v,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*c,g=o*u,d=a*c,v=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=g+d*h,e[5]=p-v*h,e[9]=-a*l,e[2]=v-p*h,e[6]=d+g*h,e[10]=o*l}else if(t.order==="YXZ"){let p=l*c,g=l*u,d=h*c,v=h*u;e[0]=p+v*a,e[4]=d*a-g,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=g*a-d,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*c,g=l*u,d=h*c,v=h*u;e[0]=p-v*a,e[4]=-o*u,e[8]=d+g*a,e[1]=g+d*a,e[5]=o*c,e[9]=v-p*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*c,g=o*u,d=a*c,v=a*u;e[0]=l*c,e[4]=d*h-g,e[8]=p*h+v,e[1]=l*u,e[5]=v*h+p,e[9]=g*h-d,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,g=o*h,d=a*l,v=a*h;e[0]=l*c,e[4]=v-p*u,e[8]=d*u+g,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=g*u+d,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,g=o*h,d=a*l,v=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=p*u+v,e[5]=o*c,e[9]=g*u-d,e[2]=d*u-g,e[6]=a*c,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gm,t,xm)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Li.crossVectors(n,wn),Li.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Li.crossVectors(n,wn)),Li.normalize(),Jo.crossVectors(wn,Li),s[0]=Li.x,s[4]=Jo.x,s[8]=wn.x,s[1]=Li.y,s[5]=Jo.y,s[9]=wn.y,s[2]=Li.z,s[6]=Jo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],p=n[9],g=n[13],d=n[2],v=n[6],y=n[10],m=n[14],_=n[3],w=n[7],M=n[11],T=n[15],E=s[0],f=s[4],b=s[8],C=s[12],R=s[1],F=s[5],D=s[9],O=s[13],A=s[2],B=s[6],V=s[10],X=s[14],G=s[3],j=s[7],st=s[11],rt=s[15];return r[0]=o*E+a*R+l*A+h*G,r[4]=o*f+a*F+l*B+h*j,r[8]=o*b+a*D+l*V+h*st,r[12]=o*C+a*O+l*X+h*rt,r[1]=c*E+u*R+p*A+g*G,r[5]=c*f+u*F+p*B+g*j,r[9]=c*b+u*D+p*V+g*st,r[13]=c*C+u*O+p*X+g*rt,r[2]=d*E+v*R+y*A+m*G,r[6]=d*f+v*F+y*B+m*j,r[10]=d*b+v*D+y*V+m*st,r[14]=d*C+v*O+y*X+m*rt,r[3]=_*E+w*R+M*A+T*G,r[7]=_*f+w*F+M*B+T*j,r[11]=_*b+w*D+M*V+T*st,r[15]=_*C+w*O+M*X+T*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],g=t[14],d=t[3],v=t[7],y=t[11],m=t[15],_=l*g-h*p,w=a*g-h*u,M=a*p-l*u,T=o*g-h*c,E=o*p-l*c,f=o*u-a*c;return e*(v*_-y*w+m*M)-n*(d*_-y*T+m*E)+s*(d*w-v*T+m*f)-r*(d*M-v*E+y*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],g=t[11],d=t[12],v=t[13],y=t[14],m=t[15],_=e*a-n*o,w=e*l-s*o,M=e*h-r*o,T=n*l-s*a,E=n*h-r*a,f=s*h-r*l,b=c*v-u*d,C=c*y-p*d,R=c*m-g*d,F=u*y-p*v,D=u*m-g*v,O=p*m-g*y,A=_*O-w*D+M*F+T*R-E*C+f*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return t[0]=(a*O-l*D+h*F)*B,t[1]=(s*D-n*O-r*F)*B,t[2]=(v*f-y*E+m*T)*B,t[3]=(p*E-u*f-g*T)*B,t[4]=(l*R-o*O-h*C)*B,t[5]=(e*O-s*R+r*C)*B,t[6]=(y*M-d*f-m*w)*B,t[7]=(c*f-p*M+g*w)*B,t[8]=(o*D-a*R+h*b)*B,t[9]=(n*R-e*D-r*b)*B,t[10]=(d*E-v*M+m*_)*B,t[11]=(u*M-c*E-g*_)*B,t[12]=(a*C-o*F-l*b)*B,t[13]=(e*F-n*C+s*b)*B,t[14]=(v*w-d*T-y*_)*B,t[15]=(c*T-u*w+p*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,p=r*h,g=r*c,d=r*u,v=o*c,y=o*u,m=a*u,_=l*h,w=l*c,M=l*u,T=n.x,E=n.y,f=n.z;return s[0]=(1-(v+m))*T,s[1]=(g+M)*T,s[2]=(d-w)*T,s[3]=0,s[4]=(g-M)*E,s[5]=(1-(p+m))*E,s[6]=(y+_)*E,s[7]=0,s[8]=(d+w)*f,s[9]=(y-_)*f,s[10]=(1-(p+v))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let h=1/o,c=1/a,u=1/l;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=c,Gn.elements[5]*=c,Gn.elements[6]*=c,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),g=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===Un)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Zs)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),g=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===Un)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===Zs)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=d,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new W,Gn=new Kt,gm=new W(0,0,0),xm=new W(1,1,1),Li=new W,Jo=new W,wn=new W,wu=new Kt,Eu=new Le,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],p=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ym=0,Tu=new W,Ps=new Le,mi=new Kt,jo=new W,wr=new W,_m=new W,Mm=new Le,Au=new W(1,0,0),Ru=new W(0,1,0),Cu=new W(0,0,1),Iu={type:"added"},vm={type:"removed"},Us={type:"childadded",child:null},Ic={type:"childremoved",child:null},rn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new sn,n=new Le,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new le}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(wr,jo,this.up):mi.lookAt(jo,wr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(mi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Us.child=t,this.dispatchEvent(Us),Us.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),Ic.child=t,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),p=o(t.skeletons),g=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new W(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let v of t.hand.values()){let y=e.getJointPose(v,n),m=this._getHandJoint(h,v);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),g=.02,d=.005;h.inputState.pinching&&p>g+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=g-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=hm(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return fe.workingToColorSpace(hn.copy(this),t),Math.round(ge(hn.r*255,0,255))*65536+Math.round(ge(hn.g*255,0,255))*256+Math.round(ge(hn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Qe){fe.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(qo);let n=Ec(ki.h,qo.h,e),s=Ec(ki.s,qo.s,e),r=Ec(ki.l,qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new It;It.NAMES=kd;var Vr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new W,gi=new W,Uc=new W,xi=new W,Ns=new W,Fs=new W,Pu=new W,Nc=new W,Fc=new W,Dc=new W,Lc=new Ue,kc=new Ue,Bc=new Ue,zi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),gi.subVectors(n,e),Uc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(gi),l=Hn.dot(Uc),h=gi.dot(gi),c=gi.dot(Uc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,g=(h*l-a*c)*p,d=(o*c-a*l)*p;return r.set(1-g-d,d,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Lc.setScalar(0),kc.setScalar(0),Bc.setScalar(0),Lc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Bc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),gi.subVectors(t,e),Hn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),Nc.subVectors(t,n);let l=Ns.dot(Nc),h=Fs.dot(Nc);if(l<=0&&h<=0)return e.copy(n);Fc.subVectors(t,s);let c=Ns.dot(Fc),u=Fs.dot(Fc);if(c>=0&&u<=c)return e.copy(s);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Ns,o);Dc.subVectors(t,r);let g=Ns.dot(Dc),d=Fs.dot(Dc);if(d>=0&&g<=d)return e.copy(r);let v=g*h-l*d;if(v<=0&&h>=0&&d<=0)return a=h/(h-d),e.copy(n).addScaledVector(Fs,a);let y=c*d-g*u;if(y<=0&&u-c>=0&&g-d>=0)return Pu.subVectors(r,s),a=(u-c)/(u-c+(g-d)),e.copy(s).addScaledVector(Pu,a);let m=1/(y+v+p);return o=v*m,a=p*m,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Ko.subVectors(this.max,Er),Ds.subVectors(t.a,Er),Ls.subVectors(t.b,Er),ks.subVectors(t.c,Er),Bi.subVectors(Ls,Ds),Oi.subVectors(ks,Ls),rs.subVectors(Ds,ks);let e=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-rs.z,rs.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,rs.z,0,-rs.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-rs.y,rs.x,0];return!Oc(e,Ds,Ls,ks,Ko)||(e=[1,0,0,0,1,0,0,0,1],!Oc(e,Ds,Ls,ks,Ko))?!1:($o.crossVectors(Bi,Oi),e=[$o.x,$o.y,$o.z],Oc(e,Ds,Ls,ks,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,Qo=new Nn,Ds=new W,Ls=new W,ks=new W,Bi=new W,Oi=new W,rs=new W,Er=new W,Ko=new W,$o=new W,os=new W;function Oc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),h=e.dot(os),c=n.dot(os);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var ze=new W,ta=new zt,bm=0,Tn=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):um(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dm(t,this.array)}};var zr=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wm=new Nn,Tr=new W,Vc=new W,ri=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Vc)),this.expandByPoint(Tr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Em=0,Pn=new Kt,zc=new rn,Bs=new W,En=new Nn,Ar=new Nn,qe=new W,de=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lm(t)?Gr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(En.min,Ar.min),En.expandByPoint(qe),qe.addVectors(En.max,Ar.max),En.expandByPoint(qe)):(En.expandByPoint(Ar.min),En.expandByPoint(Ar.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)qe.fromBufferAttribute(a,h),l&&(Bs.fromBufferAttribute(t,h),qe.add(Bs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;let c=new W,u=new W,p=new W,g=new zt,d=new zt,v=new zt,y=new W,m=new W;function _(C,R,F){h[C]=h[R]=h[F]=1,c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,F),g.fromBufferAttribute(r,C),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),u.sub(c),p.sub(c),d.sub(g),v.sub(g);let D=1/(d.x*v.y-v.x*d.y);isFinite(D)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(D),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(y),a[R].add(y),a[F].add(y),l[C].add(m),l[R].add(m),l[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,R=w.length;C<R;++C){let F=w[C],D=F.start,O=F.count;for(let A=D,B=D+O;A<B;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new W,T=new W,E=new W,f=new W;function b(C){E.fromBufferAttribute(s,C),f.copy(E);let R=a[C];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),T.crossVectors(f,R);let D=T.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,R=n.count;C<R;++C)h[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,h=new W,c=new W,u=new W;if(t)for(let p=0,g=t.count;p<g;p+=3){let d=t.getX(p+0),v=t.getX(p+1),y=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,y),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),a.add(c),l.add(c),h.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,p=new h.constructor(l.length*c),g=0,d=0;for(let v=0,y=l.length;v<y;v++){a.isInterleavedBufferAttribute?g=l[v]*a.data.stride+a.offset:g=l[v]*c;for(let m=0;m<c;m++)p[d++]=h[g++]}return new Tn(p,c,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let p=h[c],g=t(p,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let g=h[u];c.push(g.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let p=0,g=u.length;p<g;p++)c.push(u[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new W,Tm=new W,Am=new le,Zn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gc.subVectors(n,e).cross(Tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),s=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rm=0,Fn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=So(),this.name="",this.type="Material",this.blending=er,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new W,Hc=new W,ea=new W,na=new W,js=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),na.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=na.dot(this.direction),l=-na.dot(ea),h=na.lengthSq(),c=Math.abs(1-o*o),u,p,g,d;if(c>0)if(u=o*l-a,p=o*a-l,d=r*c,u>=0)if(p>=-d)if(p<=d){let v=1/c;u*=v,p*=v,g=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+h;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+h):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(ea,p),g}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,p=t.y-o.y,g=t.z-o.z,d=e.x-o.x,v=e.y-o.y,y=e.z-o.z,m=n.x-o.x,_=n.y-o.y,w=n.z-o.z,M=Math.abs(l),T=Math.abs(h),E=Math.abs(c),f,b,C,R,F,D,O,A,B,V,X,G;if(M>=T&&M>=E?(C=l,D=u,B=d,G=m,l>=0?(f=h,b=c,R=p,F=g,O=v,A=y,V=_,X=w):(f=c,b=h,R=g,F=p,O=y,A=v,V=w,X=_)):T>=E?(C=h,D=p,B=v,G=_,h>=0?(f=c,b=l,R=g,F=u,O=y,A=d,V=w,X=m):(f=l,b=c,R=u,F=g,O=d,A=y,V=m,X=w)):(C=c,D=g,B=y,G=w,c>=0?(f=l,b=h,R=u,F=p,O=d,A=v,V=m,X=_):(f=h,b=l,R=p,F=u,O=v,A=d,V=_,X=m)),C===0)return null;let j=f/C,st=b/C,rt=1/C,$=R-j*D,Q=F-st*D,J=O-j*B,U=A-st*B,z=V-j*G,ft=X-st*G,pt=z*U-ft*J,xt=$*ft-Q*z,Mt=J*Q-U*$;if(s){if(pt<0||xt<0||Mt<0)return null}else if((pt<0||xt<0||Mt<0)&&(pt>0||xt>0||Mt>0))return null;let wt=pt+xt+Mt;if(wt===0)return null;let Lt=rt*(pt*D+xt*B+Mt*G);return(wt>0?Lt<0:Lt>0)?null:this.at(Lt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new Kt,as=new js,ia=new ri,Nu=new W,sa=new W,ra=new W,oa=new W,Wc=new W,aa=new W,Fu=new W,la=new W,ie=class extends rn{constructor(t=new de,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Wc.fromBufferAttribute(u,t),o?aa.addScaledVector(Wc,c):aa.addScaledVector(Wc.sub(e),c))}e.add(aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ia.containsPoint(as.origin)===!1&&(as.intersectSphere(ia,Nu)===null||as.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),as.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let y=p[d],m=o[y.materialIndex],_=Math.max(y.start,g.start),w=Math.min(a.count,Math.min(y.start+y.count,g.start+g.count));for(let M=_,T=w;M<T;M+=3){let E=a.getX(M),f=a.getX(M+1),b=a.getX(M+2);s=ca(this,m,t,n,h,c,u,E,f,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let y=d,m=v;y<m;y+=3){let _=a.getX(y),w=a.getX(y+1),M=a.getX(y+2);s=ca(this,o,t,n,h,c,u,_,w,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let y=p[d],m=o[y.materialIndex],_=Math.max(y.start,g.start),w=Math.min(l.count,Math.min(y.start+y.count,g.start+g.count));for(let M=_,T=w;M<T;M+=3){let E=M,f=M+1,b=M+2;s=ca(this,m,t,n,h,c,u,E,f,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let y=d,m=v;y<m;y+=3){let _=y,w=y+1,M=y+2;s=ca(this,o,t,n,h,c,u,_,w,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Cm(i,t,e,n,s,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(la);return h<e.near||h>e.far?null:{distance:h,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,sa),i.getVertexPosition(l,ra),i.getVertexPosition(h,oa);let c=Cm(i,t,e,n,sa,ra,oa,Fu);if(c){let u=new W;zi.getBarycoord(Fu,sa,ra,oa,u),s&&(c.uv=zi.getInterpolatedAttribute(s,a,l,h,u,new zt)),r&&(c.uv1=zi.getInterpolatedAttribute(r,a,l,h,u,new zt)),o&&(c.normal=zi.getInterpolatedAttribute(o,a,l,h,u,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new W,materialIndex:0};zi.getNormal(sa,ra,oa,p.normal),c.face=p,c.barycoord=u}return c}var Hr=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Ge,c=Ge,u,p){super(null,o,a,l,h,c,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new Kt,Du=new Kt,ha=[],Lu=new Nn,Im=new Kt,Rr=new ie,Cr=new ri,se=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Lu.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),Cr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Du.multiplyMatrices(n,Os),Rr.matrixWorld=Du,Rr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(s*this.count),s,this.count,hl,Ln));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new ri,Pm=new zt(.5,.5),ua=new W,Hi=class{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],p=r[6],g=r[7],d=r[8],v=r[9],y=r[10],m=r[11],_=r[12],w=r[13],M=r[14],T=r[15];if(s[0].setComponents(h-o,g-c,m-d,T-_).normalize(),s[1].setComponents(h+o,g+c,m+d,T+_).normalize(),s[2].setComponents(h+a,g+u,m+v,T+w).normalize(),s[3].setComponents(h-a,g-u,m-v,T-w).normalize(),n)s[4].setComponents(l,p,y,M).normalize(),s[5].setComponents(h-l,g-p,m-y,T-M).normalize();else if(s[4].setComponents(h-l,g-p,m-y,T-M).normalize(),e===Un)s[5].setComponents(h+l,g+p,m+y,T+M).normalize();else if(e===Zs)s[5].setComponents(l,p,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Pm.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ku=new Kt,Fa=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ze=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Da=new W,La=new W,Bu=new Kt,Ir=new js,da=new ri,Zc=new W,Ou=new W,Zr=class extends rn{constructor(t=new de,e=new Ze){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Da.fromBufferAttribute(e,s-1),La.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(La);t.setAttribute("lineDistance",new Xt(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Bu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let g=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let v=g,y=d-1;v<y;v+=h){let m=c.getX(v),_=c.getX(v+1),w=fa(this,t,Ir,l,m,_,v);w&&e.push(w)}if(this.isLineLoop){let v=c.getX(d-1),y=c.getX(g),m=fa(this,t,Ir,l,v,y,d-1);m&&e.push(m)}}else{let g=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let v=g,y=d-1;v<y;v+=h){let m=fa(this,t,Ir,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=fa(this,t,Ir,l,d-1,g,d-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),La.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,La,Zc,Ou)>n)return;Zc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Zc);if(!(h<t.near||h>t.far))return{distance:h,point:Ou.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vu=new W,zu=new W,on=class extends Zr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),zu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vu.distanceTo(zu);t.setAttribute("lineDistance",new Xt(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yr=class extends Zr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Wi=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new Kt,th=new js,pa=new ri,ma=new W,hs=class extends rn{constructor(t=new de,e=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Gu.copy(s).invert(),th.copy(t.ray).applyMatrix4(Gu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let d=p,v=g;d<v;d++){let y=h.getX(d);ma.fromBufferAttribute(u,y),Hu(ma,y,l,s,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let d=p,v=g;d<v;d++)ma.fromBufferAttribute(u,d),Hu(ma,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(i,t,e,n,s,r,o){let a=th.distanceSqToPoint(i);if(a<e){let l=new W;th.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends yn{constructor(t=[],e=gs,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yn=class extends yn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends yn{constructor(t,e,n=qn,s,r,o,a=Ge,l=Ge,h,c=vi,u=1){if(c!==vi&&c!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Si{constructor(t,e=qn,n=gs,s,r,o=Ge,a=Ge,l,h=vi){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ee=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],p=0,g=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2));function d(v,y,m,_,w,M,T,E,f,b,C){let R=M/f,F=T/b,D=M/2,O=T/2,A=E/2,B=f+1,V=b+1,X=0,G=0,j=new W;for(let st=0;st<V;st++){let rt=st*F-O;for(let $=0;$<B;$++){let Q=$*R-D;j[v]=Q*_,j[y]=rt*w,j[m]=A,h.push(j.x,j.y,j.z),j[v]=0,j[y]=0,j[m]=E>0?1:-1,c.push(j.x,j.y,j.z),u.push($/f),u.push(1-st/b),X+=1}}for(let st=0;st<b;st++)for(let rt=0;rt<f;rt++){let $=p+rt+B*st,Q=p+rt+B*(st+1),J=p+(rt+1)+B*(st+1),U=p+(rt+1)+B*st;l.push($,Q,U),l.push(Q,J,U),G+=6}a.addGroup(g,G,C),g+=G,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bi=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new W,c=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let g=n+u/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[p]/t+1)/2,c.y=(o[p+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],p=[],g=[],d=0,v=[],y=n/2,m=0;_(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(g,2));function _(){let M=new W,T=new W,E=0,f=(e-t)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,F=R*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,A=O*l+a,B=Math.sin(A),V=Math.cos(A);T.x=F*B,T.y=-R*n+y,T.z=F*V,u.push(T.x,T.y,T.z),M.set(B,f,V).normalize(),p.push(M.x,M.y,M.z),g.push(O,1-R),C.push(d++)}v.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=v[C][b],F=v[C+1][b],D=v[C+1][b+1],O=v[C][b+1];(t>0||C!==0)&&(c.push(R,F,O),E+=3),(e>0||C!==r-1)&&(c.push(F,D,O),E+=3)}h.addGroup(m,E,0),m+=E}function w(M){let T=d,E=new zt,f=new W,b=0,C=M===!0?t:e,R=M===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,y*R,0),p.push(0,R,0),g.push(.5,.5),d++;let F=d;for(let D=0;D<=s;D++){let A=D/s*l+a,B=Math.cos(A),V=Math.sin(A);f.x=C*V,f.y=y*R,f.z=C*B,u.push(f.x,f.y,f.z),p.push(0,R,0),E.x=B*.5+.5,E.y=V*.5*R+.5,g.push(E.x,E.y),d++}for(let D=0;D<s;D++){let O=T+D,A=F+D;M===!0?c.push(A,A+1,O):c.push(A+1,A,O),b+=3}h.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xn=class i extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new W,M=new W,T=new W;for(let E=0;E<e.length;E+=3)g(e[E+0],w),g(e[E+1],M),g(e[E+2],T),l(w,M,T,_)}function l(_,w,M,T){let E=T+1,f=[];for(let b=0;b<=E;b++){f[b]=[];let C=_.clone().lerp(M,b/E),R=w.clone().lerp(M,b/E),F=E-b;for(let D=0;D<=F;D++)D===0&&b===E?f[b][D]=C:f[b][D]=C.clone().lerp(R,D/F)}for(let b=0;b<E;b++)for(let C=0;C<2*(E-b)-1;C++){let R=Math.floor(C/2);C%2===0?(p(f[b][R+1]),p(f[b+1][R]),p(f[b][R])):(p(f[b][R+1]),p(f[b+1][R+1]),p(f[b+1][R]))}}function h(_){let w=new W;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function c(){let _=new W;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=y(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;o.push(M,1-T)}d(),u()}function u(){for(let _=0;_<o.length;_+=6){let w=o[_+0],M=o[_+2],T=o[_+4],E=Math.max(w,M,T),f=Math.min(w,M,T);E>.9&&f<.1&&(w<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function g(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function d(){let _=new W,w=new W,M=new W,T=new W,E=new zt,f=new zt,b=new zt;for(let C=0,R=0;C<r.length;C+=9,R+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),E.set(o[R+0],o[R+1]),f.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),T.copy(_).add(w).add(M).divideScalar(3);let F=y(T);v(E,R+0,_,F),v(f,R+2,w,F),v(b,R+4,M,F)}}function v(_,w,M,T){T<0&&_.x===1&&(o[w]=_.x-1),M.x===0&&M.z===0&&(o[w]=T/2/Math.PI+.5)}function y(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Qr=class i extends qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],p=n[s+1]-c,g=(o-c)/p;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Kt;for(let g=0;g<=t;g++){let d=g/t;s[g]=this.getTangentAt(d,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ge(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,d))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(ge(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],g*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,g=h-this.aY;l=p*c-g*u+this.aX,h=p*u+g*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let p=(o-r)/h-(a-r)/(h+c)+(a-o)/c,g=(a-o)/c-(l-o)/(c+u)+(l-a)/u;p*=c,g*=c,s(o,a,p,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Wu=new W,Zu=new W,Yc=new bh,Xc=new bh,Jc=new bh,qs=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),h=Zu);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Wu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(u),g),v=Math.pow(u.distanceToSquared(p),g),y=Math.pow(p.distanceToSquared(c),g);v<1e-4&&(v=1),d<1e-4&&(d=v),y<1e-4&&(y=v),Yc.initNonuniformCatmullRom(h.x,u.x,p.x,c.x,d,v,y),Xc.initNonuniformCatmullRom(h.y,u.y,p.y,c.y,d,v,y),Jc.initNonuniformCatmullRom(h.z,u.z,p.z,c.z,d,v,y)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(h.x,u.x,p.x,c.x,this.tension),Xc.initCatmullRom(h.y,u.y,p.y,c.y,this.tension),Jc.initCatmullRom(h.z,u.z,p.z,c.z,this.tension));return n.set(Yc.calc(l),Xc.calc(l),Jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Um(i,t){let e=1-i;return e*e*t}function Nm(i,t){return 2*(1-i)*i*t}function Fm(i,t){return i*i*t}function Ur(i,t,e,n){return Um(i,t)+Nm(i,e)+Fm(i,n)}function Dm(i,t){let e=1-i;return e*e*e*t}function Lm(i,t){let e=1-i;return 3*e*e*i*t}function km(i,t){return 3*(1-i)*i*i*t}function Bm(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return Dm(i,t)+Lm(i,e)+km(i,n)+Bm(i,s)}var Ba=class extends Dn{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends Dn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Dn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Dn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Dn{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends Dn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Yu(a,l.x,h.x,c.x,u.x),Yu(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Om=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:qs,CubicBezierCurve:Ba,CubicBezierCurve3:Oa,EllipseCurve:Kr,LineCurve:Va,LineCurve3:za,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:wi,SplineCurve:Ha});var Mn=class i extends qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Jn=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,p=e/l,g=[],d=[],v=[],y=[];for(let m=0;m<c;m++){let _=m*p-o;for(let w=0;w<h;w++){let M=w*u-r;d.push(M,-_,0),v.push(0,0,1),y.push(w/a),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let w=_+h*m,M=_+h*(m+1),T=_+1+h*(m+1),E=_+1+h*m;g.push(w,M,E),g.push(M,T,E)}this.setIndex(g),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},us=class i extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,p=(e-t)/s,g=new W,d=new zt;for(let v=0;v<=s;v++){for(let y=0;y<=n;y++){let m=r+y/n*o;g.x=u*Math.cos(m),g.y=u*Math.sin(m),l.push(g.x,g.y,g.z),h.push(0,0,1),d.x=(g.x/e+1)/2,d.y=(g.y/e+1)/2,c.push(d.x,d.y)}u+=p}for(let v=0;v<s;v++){let y=v*(n+1);for(let m=0;m<n;m++){let _=m+y,w=_,M=_+n+1,T=_+n+2,E=_+1;a.push(w,M,E),a.push(M,T,E)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var me=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new W,p=new W,g=[],d=[],v=[],y=[];for(let m=0;m<=n;m++){let _=[],w=m/n,M=o+w*a,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T),f=0;m===0&&o===0?f=.5/e:m===n&&l===Math.PI&&(f=-.5/e);for(let b=0;b<=e;b++){let C=b/e,R=s+C*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),d.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),y.push(C+f,1-w),_.push(h++)}c.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let w=c[m][_+1],M=c[m][_],T=c[m+1][_],E=c[m+1][_+1];(m!==0||o>0)&&g.push(w,M,E),(m!==n-1||l<Math.PI)&&g.push(M,T,E)}this.setIndex(g),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],p=new W,g=new W,d=new W;for(let v=0;v<=n;v++){let y=o+v/n*a;for(let m=0;m<=s;m++){let _=m/s*r;g.x=(t+e*Math.cos(y))*Math.cos(_),g.y=(t+e*Math.cos(y))*Math.sin(_),g.z=e*Math.sin(y),h.push(g.x,g.y,g.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(g,p).normalize(),c.push(d.x,d.y,d.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let y=1;y<=s;y++){let m=(s+1)*v+y-1,_=(s+1)*(v-1)+y-1,w=(s+1)*(v-1)+y,M=(s+1)*v+y;l.push(m,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zi=class i extends de{constructor(t=new wi(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,h=new zt,c=new W,u=[],p=[],g=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(g,2));function v(){for(let w=0;w<e;w++)y(w);y(r===!1?e:0),_(),m()}function y(w){c=t.getPointAt(w/e,c);let M=o.normals[w],T=o.binormals[w];for(let E=0;E<=s;E++){let f=E/s*Math.PI*2,b=Math.sin(f),C=-Math.cos(f);l.x=C*M.x+b*T.x,l.y=C*M.y+b*T.y,l.z=C*M.z+b*T.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let M=1;M<=s;M++){let T=(s+1)*(w-1)+(M-1),E=(s+1)*w+(M-1),f=(s+1)*w+M,b=(s+1)*(w-1)+M;d.push(T,E,b),d.push(E,f,b)}}function _(){for(let w=0;w<=e;w++)for(let M=0;M<=s;M++)h.x=w/e,h.y=M/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Om[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Ci={clone:ys,merge:dn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qs=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var an=class extends Fn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ds=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ao,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,a=2*e-n;break;case $c:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:o=t,l=2*n-e;break;case $c:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,g=this._weightNext,d=(n-e)/(s-e),v=d*d,y=v*d,m=-p*y+2*p*v-p*d,_=(1+p)*y+(-1.5-2*p)*v+(-.5+p)*d+1,w=(-1-g)*y+(1.5+g)*v+.5*d,M=g*y-g*v;for(let T=0;T!==a;++T)r[T]=m*o[c+T]+_*o[h+T]+w*o[l+T]+M*o[u+T];return r}},Xa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*c;return r}},Ja=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-e)/(s-e),v=1-d;for(let y=0;y!==a;++y)r[y]=o[h+y]*v+o[l+y]*d;return r}let p=a*2,g=t-1;for(let d=0;d!==a;++d){let v=o[h+d],y=o[l+d],m=g*p+d*2,_=u[m],w=u[m+1],M=t*p+d*2,T=c[M],E=c[M+1],f=Wm(n,e,_,T,s);r[d]=Bd(f,v,w,E,y)}return r}};function Bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Hm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ga(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ga(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ga(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cm(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){oe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,g=u+n;for(let d=0;d!==n;++d){let v=e[u+d];if(v!==e[p+d]||v!==e[g+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[u+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ca;var Xi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Fr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Qa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var Ka=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Le.slerpFlat(r,0,o,h-a,o,h,l);return r}},$r=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Fr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="vector";var tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let g=h[u],d=h[u+1];if(g.global&&(g.lastIndex=0),g.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new tl,el=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var jc=new Kt,qu=new W,Qu=new W,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new W,ya=new Le,ni=new W,eo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,ya,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xa,ya,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,ya,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new W,Ku=new zt,$u=new zt,un=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,$u),e.subVectors($u,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eh=class extends to{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fs=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends to{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},so=class extends Ks{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var zs=-90,Gs=1,$s=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(zs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new un(zs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new un(zs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new un(zs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new un(zs,Gs,t,e);l.layers=this.layers,this.add(l);let h=new un(zs,Gs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,p,g),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},nl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ro=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Zm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Zm(){this._document.hidden===!1&&this.reset()}var Eh="\\[\\]\\.:\\/",Ym=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",Xm="[^"+Eh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Th),jm=/(WCOD+)?/.source.replace("WCOD",Xm),qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Km=new RegExp("^"+Jm+jm+qm+Qm+"$"),$m=["material","materials","bones","map"],ih=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=ih;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var sh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ah(i,t,e,n){let s=tg(n);switch(e){case mh:return i*t;case hl:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case yl:case _l:case vl:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Mo:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case Ol:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vo:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tg(i){switch(i){case vn:case uh:return{byteLength:1,components:1};case ir:case dh:case Ye:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case qn:case al:case Ln:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),a.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((g,d)=>g.start-d.start);let p=0;for(let g=1;g<u.length;g++){let d=u[p],v=u[g];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++p,u[p]=v)}u.length=p+1;for(let g=0,d=u.length;g<d;g++){let v=u[g];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:og,alphatest_fragment:ag,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:dg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:vg,color_fragment:Sg,color_pars_fragment:bg,color_pars_vertex:wg,color_vertex:Eg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Rg,displacementmap_vertex:Cg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Pg,colorspace_fragment:Ug,colorspace_pars_fragment:Ng,envmap_fragment:Fg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Lg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Jg,envmap_vertex:Bg,fog_vertex:Og,fog_pars_vertex:Vg,fog_fragment:zg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Wg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Xg,lights_toon_fragment:jg,lights_toon_pars_fragment:qg,lights_phong_fragment:Qg,lights_phong_pars_fragment:Kg,lights_physical_fragment:$g,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:y0,morphtarget_vertex:_0,normal_fragment_begin:M0,normal_fragment_maps:v0,normal_pars_fragment:S0,normal_pars_vertex:b0,normal_vertex:w0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:U0,project_vertex:N0,dithering_fragment:F0,dithering_pars_fragment:D0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:O0,shadowmap_vertex:V0,shadowmask_pars_fragment:z0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:Z0,specularmap_fragment:Y0,specularmap_pars_fragment:X0,tonemapping_fragment:J0,tonemapping_pars_fragment:j0,transmission_fragment:q0,transmission_pars_fragment:Q0,uv_pars_fragment:K0,uv_pars_vertex:$0,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distance_vert:hx,distance_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:yx,meshlambert_frag:_x,meshmatcap_vert:Mx,meshmatcap_frag:vx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Ux,shadow_frag:Nx,sprite_vert:Fx,sprite_frag:Dx},Gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},li={basic:{uniforms:dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:dn([Gt.points,Gt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:dn([Gt.common,Gt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:dn([Gt.sprite,Gt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:dn([Gt.lights,Gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};li.physical={uniforms:dn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Wl={r:0,b:0,g:0},Lx=new Kt,cf=new le;cf.set(-1,0,0,0,1,0,0,0,1);function kx(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,h,c=null,u=0,p=null;function g(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function d(_){let w=!1,M=g(_);M===null?y(o,a):M&&M.isColor&&(y(M,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,w){let M=g(w);M&&M.isCubeTexture?(h===void 0&&(h=new ie(new Ee(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ys(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(cf),h.material.toneMapped=fe.getTransfer(M.colorSpace)!==ve,(c!==M||u!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,c=M,u=M.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ie(new Jn(2,2),new Ke({name:"BackgroundMaterial",uniforms:ys(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=fe.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||u!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,c=M,u=M.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function y(_,w){_.getRGB(Wl,wh(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,w,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,y(o,a)},render:d,addToRenderList:v,dispose:m}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(F,D,O,A,B){let V=!1,X=u(F,A,O,D);r!==X&&(r=X,h(r.object)),V=g(F,A,O,B),V&&d(F,A,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(F,D,O,A),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function u(F,D,O,A){let B=A.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let X=F.isInstancedMesh===!0?F.id:0,G=V[X];G===void 0&&(G={},V[X]=G);let j=G[O.id];j===void 0&&(j={},G[O.id]=j);let st=j[B];return st===void 0&&(st=p(l()),j[B]=st),st}function p(F){let D=[],O=[],A=[];for(let B=0;B<e;B++)D[B]=0,O[B]=0,A[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:A,object:F,attributes:{},index:null}}function g(F,D,O,A){let B=r.attributes,V=D.attributes,X=0,G=O.getAttributes();for(let j in G)if(G[j].location>=0){let rt=B[j],$=V[j];if($===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),rt===void 0||rt.attribute!==$||$&&rt.data!==$.data)return!0;X++}return r.attributesNum!==X||r.index!==A}function d(F,D,O,A){let B={},V=D.attributes,X=0,G=O.getAttributes();for(let j in G)if(G[j].location>=0){let rt=V[j];rt===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor));let $={};$.attribute=rt,rt&&rt.data&&($.data=rt.data),B[j]=$,X++}r.attributes=B,r.attributesNum=X,r.index=A}function v(){let F=r.newAttributes;for(let D=0,O=F.length;D<O;D++)F[D]=0}function y(F){m(F,0)}function m(F,D){let O=r.newAttributes,A=r.enabledAttributes,B=r.attributeDivisors;O[F]=1,A[F]===0&&(i.enableVertexAttribArray(F),A[F]=1),B[F]!==D&&(i.vertexAttribDivisor(F,D),B[F]=D)}function _(){let F=r.newAttributes,D=r.enabledAttributes;for(let O=0,A=D.length;O<A;O++)D[O]!==F[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function w(F,D,O,A,B,V,X){X===!0?i.vertexAttribIPointer(F,D,O,B,V):i.vertexAttribPointer(F,D,O,A,B,V)}function M(F,D,O,A){v();let B=A.attributes,V=O.getAttributes(),X=D.defaultAttributeValues;for(let G in V){let j=V[G];if(j.location>=0){let st=B[G];if(st===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(st=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(st=F.instanceColor)),st!==void 0){let rt=st.normalized,$=st.itemSize,Q=t.get(st);if(Q===void 0)continue;let J=Q.buffer,U=Q.type,z=Q.bytesPerElement,ft=U===i.INT||U===i.UNSIGNED_INT||st.gpuType===al;if(st.isInterleavedBufferAttribute){let pt=st.data,xt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Mt=st.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let wt=0;wt<j.locationSize;wt++)m(j.location+wt,pt.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<j.locationSize;wt++)y(j.location+wt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let wt=0;wt<j.locationSize;wt++)w(j.location+wt,$/j.locationSize,U,rt,xt*z,(Mt+$/j.locationSize*wt)*z,ft)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)m(j.location+pt,st.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<j.locationSize;pt++)y(j.location+pt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pt=0;pt<j.locationSize;pt++)w(j.location+pt,$/j.locationSize,U,rt,$*z,$/j.locationSize*pt*z,ft)}}else if(X!==void 0){let rt=X[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(j.location,rt);break;case 3:i.vertexAttrib3fv(j.location,rt);break;case 4:i.vertexAttrib4fv(j.location,rt);break;default:i.vertexAttrib1fv(j.location,rt)}}}}_()}function T(){C();for(let F in n){let D=n[F];for(let O in D){let A=D[O];for(let B in A){let V=A[B];for(let X in V)c(V[X].object),delete V[X];delete A[B]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let D=n[F.id];for(let O in D){let A=D[O];for(let B in A){let V=A[B];for(let X in V)c(V[X].object),delete V[X];delete A[B]}}delete n[F.id]}function f(F){for(let D in n){let O=n[D];for(let A in O){let B=O[A];if(B[F.id]===void 0)continue;let V=B[F.id];for(let X in V)c(V[X].object),delete V[X];delete B[F.id]}}}function b(F){for(let D in n){let O=n[D],A=F.isInstancedMesh===!0?F.id:0,B=O[A];if(B!==void 0){for(let V in B){let X=B[V];for(let G in X)c(X[G].object),delete X[G];delete B[V]}delete O[A],Object.keys(O).length===0&&delete n[D]}}}function C(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:y,disableUnusedAttributes:_}}function Ox(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let p=0;for(let g=0;g<c;g++)p+=h[g];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==Qn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let b=f===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==vn&&f!==Ln&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ee("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:E}}function zx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let g=u.length!==0||p||n!==0||s;return s=p,n=u.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=c(u,p,0)},this.setState=function(u,p,g){let d=u.clippingPlanes,v=u.clipIntersection,y=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!y)r?c(null):h();else{let _=r?0:n,w=_*4,M=m.clippingState||null;l.value=M,M=c(d,p,w,g);for(let T=0;T!==w;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,p,g,d){let v=u!==null?u.length:0,y=null;if(v!==0){if(y=l.value,d!==!0||y===null){let m=g+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(y===null||y.length<m)&&(y=new Float32Array(m));for(let w=0,M=g;w!==v;++w,M+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(y,M),y[M+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,y}}var Eo=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Ei});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=xn),new $s(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vd=256,Gx=3,Hx=20,hf=256,uf=16,Wx=3,Zx=new W,Yx=new It,or=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new ie(new Ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,g=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Yx));let y=new $s(n,s,c);return y.position.copy(a),y.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=g,l.autoClearStencil=d,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vd,Ld(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===nr?this._setSize(t.image.length===0?Vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zd(t,!1,!1),n=Math.log2(t)-Gx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xx(),this._integrationMaterial=Jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function zd(i,t,e){return new Eo(i,{minFilter:Ti,generateMipmaps:t,type:Ye,colorSpace:Dr,depthBuffer:e})}function To(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Fe,blending:Ei,depthTest:!1,depthWrite:!1})}function Xx(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function Jx(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function jx(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Gd(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hd(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===sl||g===rl)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let v=new Eo(d.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",h),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,d=g===sl||g===rl,v=g===gs||g===nr;if(d||v){let y=e.get(p),m=y!==void 0?y.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new or(i)),y=d?n.fromEquirectangular(p,y):n.fromCubemap(p,y),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),y.texture;if(y!==void 0)return y.texture;{let _=p.image;return d&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new or(i)),y=d?n.fromEquirectangular(p):n.fromCubemap(p),y.texture.pmremVersion=p.pmremVersion,e.set(p,y),p.addEventListener("dispose",c),y.texture):null}}}return p}function a(p,g){return g===sl?p.mapping=gs:g===rl&&(p.mapping=nr),p}function l(p){let g=0,d=6;for(let v=0;v<d;v++)p[v]!==void 0&&g++;return g===d}function h(p){let g=p.target;g.removeEventListener("dispose",h);let d=t.get(g);d!==void 0&&(t.delete(g),d.dispose())}function c(p){let g=p.target;g.removeEventListener("dispose",c);let d=e.get(g);d!==void 0&&(e.delete(g),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let y in d.attributes)t.remove(d.attributes[y]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function c(d){let v=d.attributes;for(let y in v)t.update(v[y],i.ARRAY_BUFFER)}function u(d){let v=d.index,y=d.attributes.position,m=0;if(y===void 0)return;let _=v!==null?v.array.length:y.array.length/3-1,w=y.count>=65535?Gr:zr,M=new w(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let f=v.array;m=v.version;for(let b=0,C=0;b<_;b+=3){let R=f[b+0],F=f[b+1],D=f[b+2];T[C++]=R,T[C++]=F,T[C++]=F,T[C++]=D,T[C++]=D,T[C++]=R}}else{m=y.version;for(let f=0,b=0;f<_;f+=3){let C=f+0,R=f+1,F=f+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=F,T[b++]=F,T[b++]=C}}M.version=m;let E=r.get(d);E&&t.remove(E),r.set(d,M)}function p(d){let v=r.get(d);if(v){let y=d.index;y!==null&&v.version<y.version&&u(d)}else u(d);return r.get(d)}function g(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:p,dispose:g}}function $x(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function h(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),e.update(p,n,g))}function c(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let v=0;for(let y=0;y<g;y++)v+=p[y];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ey(i,t,e){let n=new WeakMap,s=new Ue;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==u){let C=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;g===!0&&(w=1),d===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*u),f=new Br(E,M,T,u);f.type=Ln,f.needsUpdate=!0;let b=w*4;for(let R=0;R<u;R++){let F=y[R],D=m[R],O=_[R],A=M*T*4*R;for(let B=0;B<F.count;B++){let V=B*b;g===!0&&(s.fromBufferAttribute(F,B),E[A+V+0]=s.x,E[A+V+1]=s.y,E[A+V+2]=s.z,E[A+V+3]=0),d===!0&&(s.fromBufferAttribute(D,B),E[A+V+4]=s.x,E[A+V+5]=s.y,E[A+V+6]=s.z,E[A+V+7]=0),v===!0&&(s.fromBufferAttribute(O,B),E[A+V+8]=s.x,E[A+V+9]=s.y,E[A+V+10]=s.z,E[A+V+11]=O.itemSize===4?s.w:1)}}p={count:u,texture:f,size:new zt(M,T)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let v=0;v<h.length;v++)g+=h[v];let d=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ny(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,u=h.geometry,p=t.get(h,u);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return p}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var iy={[lo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[fo]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[ms]:"CUSTOM_TONE_MAPPING"};function sy(i,t,e,n,s,r){let o=new Oe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new de;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ie(c,u),g=new fs(-1,1,1,-1,0,1),d=null,v=null,y=!1,m,_=null,w=[],M=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let f=0;f<w.length;f++){let b=w[f];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let E=o.width,f=o.height;w.length>0&&a===null&&(a=new Oe(E,f,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),l=new Oe(E,f,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&h===null&&(h=new Si(E,f),r===!0&&(h.format=Ai,h.type=xs)),o.dispose(),o.depthTexture=b?h:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<w.length;C++){let R=w[C];R.setSize&&R.setSize(E,f),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(T,E){if(y||T.toneMapping===oi&&w.length===0)return!1;if(_=E,E!==null){let f=E.width,b=E.height;(o.width!==f||o.height!==b)&&this.setSize(f,b)}return M===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=m,y=!0;let f=o,b=a;for(let C=0;C<w.length;C++){let R=w[C];R.enabled!==!1&&(R.render(T,b,f,E),R.needsSwap!==!1&&(f=b,b=b===a?l:a))}if(d!==T.outputColorSpace||v!==T.toneMapping){d=T.outputColorSpace,v=T.toneMapping,u.defines={},fe.getTransfer(d)===ve&&(u.defines.SRGB_TRANSFER="");let C=iy[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=f.texture,T.setRenderTarget(_),T.render(p,g),_=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var df=new yn,ff=new Si(1,1),pf=new Jr(1),mf=new Br,gf=new Na,xf=new Xr,Wd=[],Zd=[],Yd=new Float32Array(16),Xd=new Float32Array(9),Jd=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ry(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Xe(e,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Je(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Xe(e,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),Je(e,n)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Xe(e,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Je(e,n)}}function dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Jl(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(ff):r=df,e.setTexture2D(t||r,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(pf):r=xf,e.setTextureCube(t||r,s)}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Ay(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Ry(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Cy(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iy(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Py(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Uy(i,t){i.uniform1iv(this.addr,t)}function Ny(i,t){i.uniform2iv(this.addr,t)}function Fy(i,t){i.uniform3iv(this.addr,t)}function Dy(i,t){i.uniform4iv(this.addr,t)}function Ly(i,t){i.uniform1uiv(this.addr,t)}function ky(i,t){i.uniform2uiv(this.addr,t)}function By(i,t){i.uniform3uiv(this.addr,t)}function Oy(i,t){i.uniform4uiv(this.addr,t)}function Vy(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jl(ff):o=df;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function zy(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jl(pf):o=xf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function Wy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Py;case 5124:case 35670:return Uy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Dy;case 5125:return Ly;case 36294:return ky;case 36295:return By;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Hy}}var Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function jd(i,t){i.seq.push(t),i.map[t.id]=t}function Zy(i,t,e){let n=i.name,s=n.length;for(Rh.lastIndex=0;;){let r=Rh.exec(n),o=Rh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){jd(e,h===void 0?new Ih(a,i,t):new Ph(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Uh(a),jd(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yy=37297,Xy=0;function Jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new le;function jy(i){fe._getMatrix(Qd,fe.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jy(i.getShaderSource(t),a)}else return r}function qy(i,t){let e=jy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[lo]:"Linear",[co]:"Reinhard",[ho]:"Cineon",[uo]:"ACESFilmic",[fo]:"AgX",[po]:"Neutral",[ms]:"Custom"};function Ky(i,t){let e=Qy[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new W;function $y(){fe.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wo(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(i_,s_)}function s_(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(r_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var a_={[oo]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function l_(i){return a_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[nr]:"ENVMAP_MODE_REFRACTION"};function h_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[ao]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function d_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u_[i.combine]||"ENVMAP_BLENDING_NONE"}function f_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=h_(e),u=d_(e),p=t_(e),g=e_(r),d=s.createProgram(),v,y,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),v.length>0&&(v+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),y.length>0&&(y+=`
`)):(v=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),y=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?he.tonemapping_pars_fragment:"",e.toneMapping!==oi?Ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),o=Nh(o),o=$d(o,e),o=tf(o,e),a=Nh(a),a=$d(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,y=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=m+v+o,w=m+y+a,M=qd(s,s.VERTEX_SHADER,_),T=qd(s,s.FRAGMENT_SHADER,w);s.attachShader(d,M),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(T)||"",A=F.trim(),B=D.trim(),V=O.trim(),X=!0,G=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,T);else{let j=Kd(s,M,"vertex"),st=Kd(s,T,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+A+`
`+j+`
`+st)}else A!==""?ee("WebGLProgram: Program Info Log:",A):(B===""||V==="")&&(G=!1);G&&(R.diagnostics={runnable:X,programLog:A,vertexShader:{log:B,prefix:v},fragmentShader:{log:V,prefix:y}})}s.deleteShader(M),s.deleteShader(T),f=new rr(s,d),b=n_(s,d)}let f;this.getUniforms=function(){return f===void 0&&E(this),f};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,Yy)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=T,this}var p_=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i){return i===qi||i===Mo||i===vo}function g_(i,t,e,n,s,r){let o=new Or,a=new Fh,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function d(f,b,C,R,F,D){let O=R.fog,A=F.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=t.get(f.envMap||B,V),G=p[f.type],j=n.precision;f.precision!==null&&(j=n.getMaxPrecision(f.precision),j!==f.precision&&ee("WebGLProgram.getParameters:",f.precision,"not supported, using",j,"instead."));let st=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,rt=st!==void 0?st.length:0,$=0;A.morphAttributes.position!==void 0&&($=1),A.morphAttributes.normal!==void 0&&($=2),A.morphAttributes.color!==void 0&&($=3);let Q,J,U,z;if(G){let yt=li[G];Q=yt.vertexShader,J=yt.fragmentShader}else{Q=f.vertexShader,J=f.fragmentShader;let yt=a.getVertexShaderStage(f),qt=a.getFragmentShaderStage(f);a.update(f,yt,qt),U=yt.id,z=qt.id}let ft=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),xt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,wt=!!f.map,Lt=!!f.matcap,Et=!!X,Dt=Et&&X.isPMREMTexture===!0,Zt=!!f.aoMap,Ht=!!f.lightMap,Vt=!!f.bumpMap&&f.wireframe===!1,Wt=!!f.normalMap,tt=!!f.displacementMap,Ut=!!f.emissiveMap,Pt=!!f.metalnessMap,te=!!f.roughnessMap,$t=f.anisotropy>0,et=f.clearcoat>0,ue=f.diffuseRoughness>0,ne=f.dispersion>0,ae=f.retroreflectivity>0,N=f.iridescence>0,vt=f.sheen>0,mt=f.transmission>0,it=$t&&!!f.anisotropyMap,P=et&&!!f.clearcoatMap,S=et&&!!f.clearcoatNormalMap,k=et&&!!f.clearcoatRoughnessMap,Y=ue&&!!f.diffuseRoughnessMap,nt=N&&!!f.iridescenceMap,ct=N&&!!f.iridescenceThicknessMap,ut=vt&&!!f.sheenColorMap,ot=vt&&!!f.sheenRoughnessMap,ht=!!f.specularMap,Tt=!!f.specularColorMap,I=!!f.specularIntensityMap,lt=mt&&!!f.transmissionMap,at=mt&&!!f.thicknessMap,_t=!!f.gradientMap,At=!!f.alphaMap,Nt=f.alphaTest>0,Z=!!f.alphaHash,St=!!f.extensions,dt=oi;f.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Rt=Dt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ct={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:Q,fragmentShader:J,defines:f.defines,customVertexShaderID:U,customFragmentShaderID:z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:j,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:xt,instancingColor:xt&&F.instanceColor!==null,instancingMorph:xt&&F.morphTexture!==null,outputColorSpace:ft===null?i.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:wt,matcap:Lt,envMap:Et,envMapMode:Et&&X.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?Rt.length-1:null,envMapSize:Dt?Rt[0].width:null,aoMap:Zt,lightMap:Ht,bumpMap:Vt,normalMap:Wt,displacementMap:tt,emissiveMap:Ut,normalMapObjectSpace:Wt&&f.normalMapType===wd,normalMapTangentSpace:Wt&&f.normalMapType===sr,packedNormalMap:Wt&&f.normalMapType===sr&&m_(f.normalMap.format),metalnessMap:Pt,roughnessMap:te,anisotropy:$t,anisotropyMap:it,clearcoat:et,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:ue,diffuseRoughnessMap:Y,dispersion:ne,retroreflection:ae,iridescence:N,iridescenceMap:nt,iridescenceThicknessMap:ct,sheen:vt,sheenColorMap:ut,sheenRoughnessMap:ot,specularMap:ht,specularColorMap:Tt,specularIntensityMap:I,transmission:mt,transmissionMap:lt,thicknessMap:at,gradientMap:_t,opaque:f.transparent===!1&&f.blending===er&&f.alphaToCoverage===!1,alphaMap:At,alphaTest:Nt,alphaHash:Z,combine:f.combine,mapUv:wt&&g(f.map.channel),aoMapUv:Zt&&g(f.aoMap.channel),lightMapUv:Ht&&g(f.lightMap.channel),bumpMapUv:Vt&&g(f.bumpMap.channel),normalMapUv:Wt&&g(f.normalMap.channel),displacementMapUv:tt&&g(f.displacementMap.channel),emissiveMapUv:Ut&&g(f.emissiveMap.channel),metalnessMapUv:Pt&&g(f.metalnessMap.channel),roughnessMapUv:te&&g(f.roughnessMap.channel),anisotropyMapUv:it&&g(f.anisotropyMap.channel),clearcoatMapUv:P&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(f.sheenRoughnessMap.channel),specularMapUv:ht&&g(f.specularMap.channel),specularColorMapUv:Tt&&g(f.specularColorMap.channel),specularIntensityMapUv:I&&g(f.specularIntensityMap.channel),transmissionMapUv:lt&&g(f.transmissionMap.channel),thicknessMapUv:at&&g(f.thicknessMap.channel),alphaMapUv:At&&g(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Wt||$t),vertexNormals:!!A.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!A.attributes.uv&&(wt||At),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||A.attributes.normal===void 0&&Wt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:$,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:wt&&f.map.isVideoTexture===!0&&fe.getTransfer(f.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&f.emissiveMap.isVideoTexture===!0&&fe.getTransfer(f.emissiveMap.colorSpace)===ve,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===be,flipSided:f.side===Fe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:St&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&f.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let C in f.defines)b.push(C),b.push(f.defines[C]);return f.isRawShaderMaterial===!1&&(y(b,f),m(b,f),b.push(i.outputColorSpace)),b.push(f.customProgramCacheKey),b.join()}function y(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbes),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function m(f,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function _(f){let b=p[f.type],C;if(b){let R=li[b];C=Ci.clone(R.uniforms)}else C=f.uniforms;return C}function w(f,b){let C=c.get(b);return C!==void 0?++C.usedTimes:(C=new f_(i,b,f,s),h.push(C),c.set(b,C)),C}function M(f){if(--f.usedTimes===0){let b=h.indexOf(f);h[b]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function T(f){a.remove(f)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function x_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,d,v,y,m){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:g,material:d,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:y,group:m},i[t]=_):(_.id=p.id,_.object=p,_.geometry=g,_.material=d,_.materialVariant=o(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=y,_.group=m),t++,_}function l(p,g,d,v,y,m,_){_.reversedDepth===!0&&(y=-y);let w=a(p,g,d,v,y,m);d.transmission>0?n.push(w):d.transparent===!0?s.push(w):e.push(w)}function h(p,g,d,v,y,m){let _=a(p,g,d,v,y,m);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function c(p,g){e.length>1&&e.sort(p||y_),n.length>1&&n.sort(g||sf),s.length>1&&s.sort(g||sf)}function u(){for(let p=t,g=i.length;p<g;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function __(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new It};break;case"SpotLight":e={position:new W,direction:new W,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){let t=new M_,e=v_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new Kt,o=new Kt;function a(h){let c=0,u=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let g=0,d=0,v=0,y=0,m=0,_=0,w=0,M=0,T=0,E=0,f=0,b=0,C=0,R=0;h.sort(b_);for(let D=0,O=h.length;D<O;D++){let A=h[D],B=A.color,V=A.intensity,X=A.distance,G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===qi?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=B.r*V,u+=B.g*V,p+=B.b*V;else if(A.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(A.sh.coefficients[j],V);R++}else if(A.isSunLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let st=A.shadow,rt=e.get(A);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[d]=rt,n.sunShadowMap[d]=G;let $=st.getViewportCount();for(let Q=0;Q<$;Q++)n.sunShadowMatrix[v+Q]=st.getMatrix(Q),n.sunShadowCascade[v+Q]=st._cascadeData[Q];v+=$,d++}n.sun[g]=j,g++}else if(A.isDirectionalLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let st=A.shadow,rt=e.get(A);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,n.directionalShadow[y]=rt,n.directionalShadowMap[y]=G,n.directionalShadowMatrix[y]=A.shadow.matrix,T++}n.directional[y]=j,y++}else if(A.isSpotLight){let j=t.get(A);j.position.setFromMatrixPosition(A.matrixWorld),j.color.copy(B).multiplyScalar(V),j.distance=X,j.coneCos=Math.cos(A.angle),j.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),j.decay=A.decay,n.spot[_]=j;let st=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,st.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[_]=st.matrix,A.castShadow){let rt=e.get(A);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=G,f++}_++}else if(A.isRectAreaLight){let j=t.get(A);j.color.copy(B).multiplyScalar(V),j.halfWidth.set(A.width*.5,0,0),j.halfHeight.set(0,A.height*.5,0),n.rectArea[w]=j,w++}else if(A.isPointLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),j.distance=A.distance,j.decay=A.decay,A.castShadow){let st=A.shadow,rt=e.get(A);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,rt.shadowCameraNear=st.camera.near,rt.shadowCameraFar=st.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=A.shadow.matrix,E++}n.point[m]=j,m++}else if(A.isHemisphereLight){let j=t.get(A);j.skyColor.copy(A.color).multiplyScalar(V),j.groundColor.copy(A.groundColor).multiplyScalar(V),n.hemi[M]=j,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=p;let F=n.hash;(F.sunLength!==g||F.directionalLength!==y||F.pointLength!==m||F.spotLength!==_||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==d||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==f||F.numSpotMaps!==b||F.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=y,n.spot.length=_,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,F.sunLength=g,F.directionalLength=y,F.pointLength=m,F.spotLength=_,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=d,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=f,F.numSpotMaps=b,F.numLightProbes=R,n.version=S_++)}function l(h,c){let u=0,p=0,g=0,d=0,v=0,y=0,m=c.matrixWorldInverse;for(let _=0,w=h.length;_<w;_++){let M=h[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function of(i){let t=new w_(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function E_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new of(i),t.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`,R_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],C_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],af=new Kt,bo=new W,Ch=new W;function I_(i,t,e){let n=new Hi,s=new zt,r=new zt,o=new Ue,a=new Wa,l=new Za,h={},c=e.maxTextureSize,u={[ji]:Fe,[Fe]:ji,[be]:be},p=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:T_,fragmentShader:A_}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let d=new de;d.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(d,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let m=this.type;this.render=function(E,f,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||E.length===0)return;this.type===il&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&f.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(B=>B.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,B=E.length;A<B;A++){let V=E[A],X=V.shadow;if(X===void 0){ee("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let G=X.getFrameExtents();s.multiply(G),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/G.x),s.x=r.x*G.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/G.y),s.y=r.y*G.y,X.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===tr){if(V.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Oe(s.x,s.y,{format:qi,type:Ye,minFilter:xn,magFilter:xn,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new Si(s.x,s.y,Ln),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=vi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ge,X.map.depthTexture.magFilter=Ge}else V.isPointLight?(X.map=new Eo(s.x),X.map.depthTexture=new Jr(s.x,qn)):(X.map=new Oe(s.x,s.y),X.map.depthTexture=new Si(s.x,s.y,qn)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=vi,this.type===oo?(X.map.depthTexture.compareFunction=j?yh:xh,X.map.depthTexture.minFilter=xn,X.map.depthTexture.magFilter=xn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ge,X.map.depthTexture.magFilter=Ge);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let st=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,b);let rt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let $=0;$<st;$++){let Q=X.getCamera($);if(V.isPointLight){let J=X.camera,U=X.matrix,z=V.distance||J.far;z!==J.far&&(J.far=z,J.updateProjectionMatrix()),bo.setFromMatrixPosition(V.matrixWorld),J.position.copy(bo),Ch.copy(J.position),Ch.add(R_[$]),J.up.copy(C_[$]),J.lookAt(Ch),J.updateMatrixWorld(),U.makeTranslation(-bo.x,-bo.y,-bo.z),af.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X._frustum.setFromProjectionMatrix(af,J.coordinateSystem,J.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,$),i.clear();else{$===0&&(i.setRenderTarget(X.map),i.clear());let J=X.getViewport($);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=X.getFrustum($),M(f,b,Q,V,rt,this.type)}X.isPointLightShadow!==!0&&this.type===tr&&_(X,b),X.needsUpdate=!1}m=this.type,y.needsUpdate=!1,i.setRenderTarget(C,R,F)};function _(E,f){let b=t.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Oe(s.x,s.y,{format:qi,type:Ye}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(f,null,b,p,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(f,null,b,g,v,null)}function w(E,f,b,C){let R=null,F=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=R.uuid,O=f.uuid,A=h[D];A===void 0&&(A={},h[D]=A);let B=A[O];B===void 0&&(B=R.clone(),A[O]=B,f.addEventListener("dispose",T)),R=B}if(R.visible=f.visible,R.wireframe=f.wireframe,C===tr?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:u[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=b}return R}function M(E,f,b,C,R,F){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===tr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let A=t.update(E),B=E.material;if(Array.isArray(B)){let V=A.groups;for(let X=0,G=V.length;X<G;X++){let j=V[X],st=B[j.materialIndex];if(st&&st.visible){let rt=w(E,st,C,F);E.onBeforeShadow(i,E,f,b,A,rt,j),i.renderBufferDirect(b,null,A,rt,E,j),E.onAfterShadow(i,E,f,b,A,rt,j)}}}else if(B.visible){let V=w(E,B,C,F);E.onBeforeShadow(i,E,f,b,A,V,null),i.renderBufferDirect(b,null,A,V,E,null),E.onAfterShadow(i,E,f,b,A,V,null)}}let O=E.children;for(let A=0,B=O.length;A<B;A++)M(O[A],f,b,C,R,F)}function T(E){E.target.removeEventListener("dispose",T);for(let b in h){let C=h[b],R=E.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function P_(i,t){function e(){let I=!1,lt=new Ue,at=null,_t=new Ue(0,0,0,0);return{setMask:function(At){at!==At&&!I&&(i.colorMask(At,At,At,At),at=At)},setLocked:function(At){I=At},setClear:function(At,Nt,Z,St,dt){dt===!0&&(At*=St,Nt*=St,Z*=St),lt.set(At,Nt,Z,St),_t.equals(lt)===!1&&(i.clearColor(At,Nt,Z,St),_t.copy(lt))},reset:function(){I=!1,at=null,_t.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,at=null,_t=null,At=null;return{setReversed:function(Nt){if(lt!==Nt){let Z=t.get("EXT_clip_control");Nt?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),lt=Nt;let St=At;At=null,this.setClear(St)}},getReversed:function(){return lt},setTest:function(Nt){Nt?pt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Nt){at!==Nt&&!I&&(i.depthMask(Nt),at=Nt)},setFunc:function(Nt){if(lt&&(Nt=Dd[Nt]),_t!==Nt){switch(Nt){case va:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Nt}},setLocked:function(Nt){I=Nt},setClear:function(Nt){At!==Nt&&(At=Nt,lt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){I=!1,at=null,_t=null,At=null,lt=!1}}}function s(){let I=!1,lt=null,at=null,_t=null,At=null,Nt=null,Z=null,St=null,dt=null;return{setTest:function(Rt){I||(Rt?pt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Rt){lt!==Rt&&!I&&(i.stencilMask(Rt),lt=Rt)},setFunc:function(Rt,Ct,yt){(at!==Rt||_t!==Ct||At!==yt)&&(i.stencilFunc(Rt,Ct,yt),at=Rt,_t=Ct,At=yt)},setOp:function(Rt,Ct,yt){(Nt!==Rt||Z!==Ct||St!==yt)&&(i.stencilOp(Rt,Ct,yt),Nt=Rt,Z=Ct,St=yt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){dt!==Rt&&(i.clearStencil(Rt),dt=Rt)},reset:function(){I=!1,lt=null,at=null,_t=null,At=null,Nt=null,Z=null,St=null,dt=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},u={},p={},g=new WeakMap,d=[],v=null,y=!1,m=null,_=null,w=null,M=null,T=null,E=null,f=null,b=new It(0,0,0),C=0,R=!1,F=null,D=null,O=null,A=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=G>=2);let st=null,rt={},$=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),J=new Ue().fromArray($),U=new Ue().fromArray(Q);function z(I,lt,at,_t){let At=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(I,Nt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Z=0;Z<at;Z++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(lt+Z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Nt}let ft={};ft[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Ws),Vt(!1),Wt(rh),pt(i.CULL_FACE),Zt(Ei);function pt(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function xt(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function Mt(I,lt){return p[I]!==lt?(i.bindFramebuffer(I,lt),p[I]=lt,I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=lt),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function wt(I,lt){let at=d,_t=!1;if(I){at=g.get(lt),at===void 0&&(at=[],g.set(lt,at));let At=I.textures;if(at.length!==At.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Z=At.length;Nt<Z;Nt++)at[Nt]=i.COLOR_ATTACHMENT0+Nt;at.length=At.length,_t=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,_t=!0);_t&&i.drawBuffers(at)}function Lt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let Et={[ps]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};Et[rd]=i.MIN,Et[od]=i.MAX;let Dt={[ad]:i.ZERO,[ld]:i.ONE,[cd]:i.SRC_COLOR,[lh]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[ch]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(I,lt,at,_t,At,Nt,Z,St,dt,Rt){if(I===Ei){y===!0&&(xt(i.BLEND),y=!1);return}if(y===!1&&(pt(i.BLEND),y=!0),I!==nd){if(I!==m||Rt!==R){if((_!==ps||T!==ps)&&(i.blendEquation(i.FUNC_ADD),_=ps,T=ps),Rt)switch(I){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",I);break}else switch(I){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",I);break}w=null,M=null,E=null,f=null,b.set(0,0,0),C=0,m=I,R=Rt}return}At=At||lt,Nt=Nt||at,Z=Z||_t,(lt!==_||At!==T)&&(i.blendEquationSeparate(Et[lt],Et[At]),_=lt,T=At),(at!==w||_t!==M||Nt!==E||Z!==f)&&(i.blendFuncSeparate(Dt[at],Dt[_t],Dt[Nt],Dt[Z]),w=at,M=_t,E=Nt,f=Z),(St.equals(b)===!1||dt!==C)&&(i.blendColor(St.r,St.g,St.b,dt),b.copy(St),C=dt),m=I,R=!1}function Ht(I,lt){I.side===be?xt(i.CULL_FACE):pt(i.CULL_FACE);let at=I.side===Fe;lt&&(at=!at),Vt(at),I.blending===er&&I.transparent===!1?Zt(Ei):Zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let _t=I.stencilWrite;a.setTest(_t),_t&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function Wt(I){I!==td?(pt(i.CULL_FACE),I!==D&&(I===rh?i.cullFace(i.BACK):I===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),D=I}function tt(I){I!==O&&(X&&i.lineWidth(I),O=I)}function Ut(I,lt,at){I?(pt(i.POLYGON_OFFSET_FILL),(A!==lt||B!==at)&&(A=lt,B=at,o.getReversed()&&(lt=-lt,at=-at),i.polygonOffset(lt,at))):xt(i.POLYGON_OFFSET_FILL)}function Pt(I){I?pt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function te(I){I===void 0&&(I=i.TEXTURE0+V-1),st!==I&&(i.activeTexture(I),st=I)}function $t(I,lt,at){at===void 0&&(st===null?at=i.TEXTURE0+V-1:at=st);let _t=rt[at];_t===void 0&&(_t={type:void 0,texture:void 0},rt[at]=_t),(_t.type!==I||_t.texture!==lt)&&(st!==at&&(i.activeTexture(at),st=at),i.bindTexture(I,lt||ft[I]),_t.type=I,_t.texture=lt)}function et(){let I=rt[st];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(I){oe("WebGLState:",I)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(I){oe("WebGLState:",I)}}function ae(){try{i.texSubImage2D(...arguments)}catch(I){oe("WebGLState:",I)}}function N(){try{i.texSubImage3D(...arguments)}catch(I){oe("WebGLState:",I)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){oe("WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){oe("WebGLState:",I)}}function it(){try{i.texStorage2D(...arguments)}catch(I){oe("WebGLState:",I)}}function P(){try{i.texStorage3D(...arguments)}catch(I){oe("WebGLState:",I)}}function S(){try{i.texImage2D(...arguments)}catch(I){oe("WebGLState:",I)}}function k(){try{i.texImage3D(...arguments)}catch(I){oe("WebGLState:",I)}}function Y(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function nt(I,lt){u[I]!==lt&&(i.pixelStorei(I,lt),u[I]=lt)}function ct(I){J.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function ut(I){U.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),U.copy(I))}function ot(I,lt){let at=h.get(lt);at===void 0&&(at=new WeakMap,h.set(lt,at));let _t=at.get(I);_t===void 0&&(_t=i.getUniformBlockIndex(lt,I.name),i.uniformBlockBinding(lt,_t,_t),at.set(I,_t))}function ht(I,lt,at){let At=h.get(lt).get(I);l[At]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,at),l[At]=at)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},st=null,rt={},p={},l={},g=new WeakMap,d=[],v=null,y=!1,m=null,_=null,w=null,M=null,T=null,E=null,f=null,b=new It(0,0,0),C=0,R=!1,F=null,D=null,O=null,A=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:xt,bindFramebuffer:Mt,drawBuffers:wt,useProgram:Lt,setBlending:Zt,setMaterial:Ht,setFlipSided:Vt,setCullFace:Wt,setLineWidth:tt,setPolygonOffset:Ut,setScissorTest:Pt,activeTexture:te,bindTexture:$t,unbindTexture:et,compressedTexImage2D:ue,compressedTexImage3D:ne,texImage2D:S,texImage3D:k,pixelStorei:nt,getParameter:Y,updateUBOMapping:ot,uniformBlockBinding:ht,texStorage2D:it,texStorage3D:P,texSubImage2D:ae,texSubImage3D:N,compressedTexSubImage2D:vt,compressedTexSubImage3D:mt,scissor:ct,viewport:ut,reset:Tt}}function U_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap,u=new Set,p,g=new WeakMap,d=new Set,v=new FinalizationRegistry(P=>d.delete(P)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return y?new OffscreenCanvas(P,S):kr("canvas")}function _(P,S,k){let Y=1,nt=it(P);if((nt.width>k||nt.height>k)&&(Y=k/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(Y*nt.width),ut=Math.floor(Y*nt.height);p===void 0&&(p=m(ct,ut));let ot=S?m(ct,ut):p;return ot.width=ct,ot.height=ut,ot.getContext("2d").drawImage(P,0,0,ct,ut),ee("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ct+"x"+ut+")."),ot}else return"data"in P&&ee("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function w(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,S,k,Y,nt,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut;Y&&(ut=t.get("EXT_texture_norm16"),ut||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=S;if(S===i.RED&&(k===i.FLOAT&&(ot=i.R32F),k===i.HALF_FLOAT&&(ot=i.R16F),k===i.UNSIGNED_BYTE&&(ot=i.R8),k===i.UNSIGNED_SHORT&&ut&&(ot=ut.R16_EXT),k===i.SHORT&&ut&&(ot=ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ot=i.R8UI),k===i.UNSIGNED_SHORT&&(ot=i.R16UI),k===i.UNSIGNED_INT&&(ot=i.R32UI),k===i.BYTE&&(ot=i.R8I),k===i.SHORT&&(ot=i.R16I),k===i.INT&&(ot=i.R32I)),S===i.RG&&(k===i.FLOAT&&(ot=i.RG32F),k===i.HALF_FLOAT&&(ot=i.RG16F),k===i.UNSIGNED_BYTE&&(ot=i.RG8),k===i.UNSIGNED_SHORT&&ut&&(ot=ut.RG16_EXT),k===i.SHORT&&ut&&(ot=ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(ot=i.RG8UI),k===i.UNSIGNED_SHORT&&(ot=i.RG16UI),k===i.UNSIGNED_INT&&(ot=i.RG32UI),k===i.BYTE&&(ot=i.RG8I),k===i.SHORT&&(ot=i.RG16I),k===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),k===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),k===i.UNSIGNED_INT&&(ot=i.RGB32UI),k===i.BYTE&&(ot=i.RGB8I),k===i.SHORT&&(ot=i.RGB16I),k===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),k===i.UNSIGNED_INT&&(ot=i.RGBA32UI),k===i.BYTE&&(ot=i.RGBA8I),k===i.SHORT&&(ot=i.RGBA16I),k===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&ut&&(ot=ut.RGB16_EXT),k===i.SHORT&&ut&&(ot=ut.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),S===i.RGBA){let ht=ct?Lr:fe.getTransfer(nt);k===i.FLOAT&&(ot=i.RGBA32F),k===i.HALF_FLOAT&&(ot=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ot=ht===ve?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ut&&(ot=ut.RGBA16_EXT),k===i.SHORT&&ut&&(ot=ut.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function f(P,S){let k;return P?S===null||S===qn||S===xs?k=i.DEPTH24_STENCIL8:S===Ln?k=i.DEPTH32F_STENCIL8:S===ir&&(k=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qn||S===xs?k=i.DEPTH_COMPONENT24:S===Ln?k=i.DEPTH_COMPONENT32F:S===ir&&(k=i.DEPTH_COMPONENT16),k}function b(P,S){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=new WeakRef(P);n.get(P).__ref=S,d.add(S),v.register(P,S,S)}function R(P){let S=n.get(P).__ref;S!==void 0&&(d.delete(S),v.unregister(S))}function F(P){O(P.target)}function D(P){A(P.target)}function O(P){P.removeEventListener("dispose",F),R(P),V(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&u.delete(P)}function A(P){P.removeEventListener("dispose",D),R(P),G(P)}function B(){for(let P of d){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):O(S))}d.clear(),u.clear()}function V(P){let S=n.get(P);if(S.__webglInit===void 0)return;let k=P.source,Y=g.get(k);if(Y){let nt=Y[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&X(P),Object.keys(Y).length===0&&g.delete(k)}n.remove(P)}function X(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let k=P.source,Y=g.get(k);delete Y[S.__cacheKey],o.memory.textures--}function G(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&O(k),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ct=0;ct<S.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[nt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=P.textures;for(let nt=0,ct=Y.length;nt<ct;nt++){let ut=n.get(Y[nt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(Y[nt])}n.remove(P)}let j=0;function st(){j=0}function rt(){return j}function $(P){j=P}function Q(){let P=j;return P>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function J(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function U(P,S){let k=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let Y=P.image;if(Y===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function z(P,S){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ht(k,P,S);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function ft(P,S){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Ht(k,P,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function pt(P,S){let k=n.get(P);if(P.version>0&&k.__version!==P.version){Vt(k,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let xt={[Gi]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},Mt={[Ge]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},wt={[Td]:i.NEVER,[_h]:i.ALWAYS,[Ad]:i.LESS,[xh]:i.LEQUAL,[Rd]:i.EQUAL,[yh]:i.GEQUAL,[Cd]:i.GREATER,[Id]:i.NOTEQUAL};function Lt(P,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===ol||S.magFilter===mo||S.magFilter===Ti||S.minFilter===xn||S.minFilter===ol||S.minFilter===mo||S.minFilter===Ti)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,xt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,xt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,xt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Mt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Mt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ge||S.minFilter!==mo&&S.minFilter!==Ti||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Et(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",F),C(S));let Y=S.source,nt=g.get(Y);nt===void 0&&(nt={},g.set(Y,nt));let ct=J(S);if(ct!==P.__cacheKey){nt[ct]===void 0&&(nt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),nt[ct].usedTimes++;let ut=nt[P.__cacheKey];ut!==void 0&&(nt[P.__cacheKey].usedTimes--,ut.usedTimes===0&&X(S)),P.__cacheKey=ct,P.__webglTexture=nt[ct].texture}return k}function Dt(P,S,k){return Math.floor(Math.floor(P/k)/S)}function Zt(P,S,k,Y){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{ct.sort((I,lt)=>I.start-lt.start);let ut=0;for(let I=1;I<ct.length;I++){let lt=ct[ut],at=ct[I],_t=lt.start+lt.count,At=Dt(at.start,S.width,4),Nt=Dt(lt.start,S.width,4);at.start<=_t+1&&At===Nt&&Dt(at.start+at.count-1,S.width,4)===At?lt.count=Math.max(lt.count,at.start+at.count-lt.start):(++ut,ct[ut]=at)}ct.length=ut+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let I=0,lt=ct.length;I<lt;I++){let at=ct[I],_t=Math.floor(at.start/4),At=Math.ceil(at.count/4),Nt=_t%S.width,Z=Math.floor(_t/S.width),St=At,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Z,St,dt,k,Y,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ht(P,S,k){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let nt=Et(P,S),ct=S.source;e.bindTexture(Y,P.__webglTexture,i.TEXTURE0+k);let ut=n.get(ct);if(ct.version!==ut.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=fe.getPrimaries(fe.workingColorSpace),Rt=S.colorSpace===Ri?null:fe.getPrimaries(S.colorSpace),Ct=S.colorSpace===Ri||dt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ht=_(S.image,!1,s.maxTextureSize);ht=mt(S,ht);let Tt=r.convert(S.format,S.colorSpace),I=r.convert(S.type),lt=E(S.internalFormat,Tt,I,S.normalized,S.colorSpace,S.isVideoTexture);Lt(Y,S);let at,_t=S.mipmaps,At=S.isVideoTexture!==!0,Nt=ut.__version===void 0||nt===!0,Z=ct.dataReady,St=b(S,ht);if(S.isDepthTexture)lt=f(S.format===Ai,S.type),Nt&&(At?e.texStorage2D(i.TEXTURE_2D,1,lt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,lt,ht.width,ht.height,0,Tt,I,null));else if(S.isDataTexture)if(_t.length>0){At&&Nt&&e.texStorage2D(i.TEXTURE_2D,St,lt,_t[0].width,_t[0].height);for(let dt=0,Rt=_t.length;dt<Rt;dt++)at=_t[dt],At?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,at.width,at.height,Tt,I,at.data):e.texImage2D(i.TEXTURE_2D,dt,lt,at.width,at.height,0,Tt,I,at.data);S.generateMipmaps=!1}else At?(Nt&&e.texStorage2D(i.TEXTURE_2D,St,lt,ht.width,ht.height),Z&&Zt(S,ht,Tt,I)):e.texImage2D(i.TEXTURE_2D,0,lt,ht.width,ht.height,0,Tt,I,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,lt,_t[0].width,_t[0].height,ht.depth);for(let dt=0,Rt=_t.length;dt<Rt;dt++)if(at=_t[dt],S.format!==Qn)if(Tt!==null)if(At){if(Z)if(S.layerUpdates.size>0){let Ct=Ah(at.width,at.height,S.format,S.type);for(let yt of S.layerUpdates){let qt=at.data.subarray(yt*Ct/at.data.BYTES_PER_ELEMENT,(yt+1)*Ct/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,yt,at.width,at.height,1,Tt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,at.width,at.height,ht.depth,Tt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,lt,at.width,at.height,ht.depth,0,at.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,at.width,at.height,ht.depth,Tt,I,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,lt,at.width,at.height,ht.depth,0,Tt,I,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{At&&Nt&&e.texStorage2D(i.TEXTURE_2D,St,lt,_t[0].width,_t[0].height);for(let dt=0,Rt=_t.length;dt<Rt;dt++)at=_t[dt],S.format!==Qn?Tt!==null?At?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,at.width,at.height,Tt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,lt,at.width,at.height,0,at.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,at.width,at.height,Tt,I,at.data):e.texImage2D(i.TEXTURE_2D,dt,lt,at.width,at.height,0,Tt,I,at.data)}else if(S.isDataArrayTexture)if(At){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,lt,ht.width,ht.height,ht.depth),Z)if(S.layerUpdates.size>0){let dt=Ah(ht.width,ht.height,S.format,S.type);for(let Rt of S.layerUpdates){let Ct=ht.data.subarray(Rt*dt/ht.data.BYTES_PER_ELEMENT,(Rt+1)*dt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,ht.width,ht.height,1,Tt,I,Ct)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,I,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ht.width,ht.height,ht.depth,0,Tt,I,ht.data);else if(S.isData3DTexture)At?(Nt&&e.texStorage3D(i.TEXTURE_3D,St,lt,ht.width,ht.height,ht.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,I,ht.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ht.width,ht.height,ht.depth,0,Tt,I,ht.data);else if(S.isFramebufferTexture){if(Nt)if(At)e.texStorage2D(i.TEXTURE_2D,St,lt,ht.width,ht.height);else{let dt=ht.width,Rt=ht.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,lt,dt,Rt,0,Tt,I,null),dt>>=1,Rt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),ht.parentNode!==dt){dt.appendChild(ht),u.add(S),dt.onpaint=Rt=>{let Ct=Rt.changedElements;for(let yt of u)Ct.includes(yt.image)&&(yt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{let Ct=i.RGBA,yt=i.RGBA,qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ct,yt,qt,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&Nt){let dt=it(_t[0]);e.texStorage2D(i.TEXTURE_2D,St,lt,dt.width,dt.height)}for(let dt=0,Rt=_t.length;dt<Rt;dt++)at=_t[dt],At?Z&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Tt,I,at):e.texImage2D(i.TEXTURE_2D,dt,lt,Tt,I,at);S.generateMipmaps=!1}else if(At){if(Nt){let dt=it(ht);e.texStorage2D(i.TEXTURE_2D,St,lt,dt.width,dt.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,I,ht)}else e.texImage2D(i.TEXTURE_2D,0,lt,Tt,I,ht);w(S)&&S.mipmapsAutoUpdate===!0&&M(Y),ut.__version=ct.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Vt(P,S,k){if(S.image.length!==6)return;let Y=Et(P,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let ct=n.get(nt);if(nt.version!==ct.__version||Y===!0){e.activeTexture(i.TEXTURE0+k);let ut=fe.getPrimaries(fe.workingColorSpace),ot=S.colorSpace===Ri?null:fe.getPrimaries(S.colorSpace),ht=S.colorSpace===Ri||ut===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let yt=0;yt<6;yt++)!Tt&&!I?lt[yt]=_(S.image[yt],!0,s.maxCubemapSize):lt[yt]=I?S.image[yt].image:S.image[yt],lt[yt]=mt(S,lt[yt]);let at=lt[0],_t=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Nt=E(S.internalFormat,_t,At,S.normalized,S.colorSpace),Z=S.isVideoTexture!==!0,St=ct.__version===void 0||Y===!0,dt=nt.dataReady,Rt=b(S,at);Lt(i.TEXTURE_CUBE_MAP,S);let Ct;if(S.isDepthTexture){if(Nt=f(S.format===Ai,S.type),St)if(Z)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,at.width,at.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Nt,at.width,at.height,0,_t,At,null)}else if(Tt){Z&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Nt,at.width,at.height);for(let yt=0;yt<6;yt++){Ct=lt[yt].mipmaps;for(let qt=0;qt<Ct.length;qt++){let Ae=Ct[qt];S.format!==Qn?_t!==null?Z?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,Ae.width,Ae.height,_t,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,Nt,Ae.width,Ae.height,0,Ae.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,0,0,Ae.width,Ae.height,_t,At,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt,Nt,Ae.width,Ae.height,0,_t,At,Ae.data)}}}else{if(Ct=S.mipmaps,Z&&St){Ct.length>0&&Rt++;let yt=it(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Nt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(I){Z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,lt[yt].width,lt[yt].height,_t,At,lt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Nt,lt[yt].width,lt[yt].height,0,_t,At,lt[yt].data);for(let qt=0;qt<Ct.length;qt++){let Sn=Ct[qt].image[yt].image;Z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,Sn.width,Sn.height,_t,At,Sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,Nt,Sn.width,Sn.height,0,_t,At,Sn.data)}}else{Z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,_t,At,lt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Nt,_t,At,lt[yt]);for(let qt=0;qt<Ct.length;qt++){let Ae=Ct[qt];Z?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,0,0,_t,At,Ae.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,qt+1,Nt,_t,At,Ae.image[yt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Wt(P,S,k,Y,nt,ct){let ut=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),ht=E(k.internalFormat,ut,ot,k.normalized,k.colorSpace),Tt=n.get(S),I=n.get(k);if(I.__renderTarget=S,!Tt.__hasExternalTextures){let lt=Math.max(1,S.width>>ct),at=Math.max(1,S.height>>ct);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ct,ht,lt,at,S.depth,0,ut,ot,null):e.texImage2D(nt,ct,ht,lt,at,0,ut,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),N(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,nt,I.__webglTexture,0,ae(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,nt,I.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(P,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let Y=S.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,ct=f(S.stencilBuffer,nt),ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(S),ct,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,P)}else{let Y=S.textures;for(let nt=0;nt<Y.length;nt++){let ct=Y[nt],ut=r.convert(ct.format,ct.colorSpace),ot=r.convert(ct.type),ht=E(ct.internalFormat,ut,ot,ct.normalized,ct.colorSpace);N(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(S),ht,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(P,S,k){let Y=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(S.depthTexture);nt.__renderTarget=S;let ct=Y?S.depthTexture.image[0]:S.depthTexture.image;(!nt.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),Y?pt(S.depthTexture,0):U(S.depthTexture,0);let ut=nt.__webglTexture,ot=ae(S),ht=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Tt=S.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===vi)N(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,ut,0);else if(S.depthTexture.format===Ai)N(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,ut,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(P){let S=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Y}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)Ut(S.__webglFramebuffer[Y],P,Y);else P.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],P,0):Ut(S.__webglFramebuffer,P,0);else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),tt(S.__webglDepthbuffer[Y],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),tt(S.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,S,k){let Y=n.get(P);S!==void 0&&Wt(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Pt(P)}function $t(P){let S=P.texture,k=n.get(P),Y=n.get(S);P.addEventListener("dispose",D),C(P);let nt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,ut=nt.length>1;if(ut||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),ct){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let ht=0;ht<S.mipmaps.length;ht++)k.__webglFramebuffer[ot][ht]=i.createFramebuffer()}else k.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)k.__webglFramebuffer[ot]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ut)for(let ot=0,ht=nt.length;ot<ht;ot++){let Tt=n.get(nt[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&N(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<nt.length;ot++){let ht=nt[ot];k.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let Tt=r.convert(ht.format,ht.colorSpace),I=r.convert(ht.type),lt=E(ht.internalFormat,Tt,I,ht.normalized,ht.colorSpace,P.isXRRenderTarget===!0),at=ae(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Wt(k.__webglFramebuffer[ot][ht],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else Wt(k.__webglFramebuffer[ot],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);w(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let ot=0,ht=nt.length;ot<ht;ot++){let Tt=nt[ot],I=n.get(Tt),lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,I.__webglTexture),Lt(lt,Tt),Wt(k.__webglFramebuffer,P,Tt,i.COLOR_ATTACHMENT0+ot,lt,0),w(Tt)&&M(lt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),Lt(ot,S),S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Wt(k.__webglFramebuffer[ht],P,S,i.COLOR_ATTACHMENT0,ot,ht);else Wt(k.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ot,0);w(S)?M(ot):S.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Pt(P)}function et(P){let S=P.textures;for(let k=0,Y=S.length;k<Y;k++){let nt=S[k];if(w(nt)&&nt.mipmapsAutoUpdate===!0){let ct=T(P),ut=n.get(nt).__webglTexture;e.bindTexture(ct,ut),M(ct),e.unbindTexture()}}}let ue=[];function ne(P){if(P.samples>0){if(N(P)===!1){let S=P.textures,k=P.width,Y=P.height,nt=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(P),ot=S.length>1;if(ot)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let I=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,nt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ue.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let I=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ae(P){return Math.min(s.maxSamples,P.samples)}function N(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(P){let S=o.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function mt(P,S){let k=P.colorSpace,Y=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Dr&&k!==Ri&&(fe.getTransfer(k)===ve?(Y!==Qn||nt!==vn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",k)),S}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=st,this.getTextureUnits=rt,this.setTextureUnits=$,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=ft,this.setTextureCube=pt,this.rebindTextures=te,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=N,this.dispose=B}function N_(i,t){function e(n,s=Ri){let r,o=fe.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===dh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Qn)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===go||n===xo||n===yo||n===_o)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===_l||n===Ml||n===vl||n===Sl||n===Mo||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===_l)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ul||n===Nl||n===Fl||n===Dl||n===Ll||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===Ol||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Gl||n===vo||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:F_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,p=null,g=null,d=null,v=typeof XRWebGLBinding<"u",y=new Lh,m={},_=e.getContextAttributes(),w=null,M=null,T=[],E=[],f=new zt,b=null,C=null,R=new un;R.viewport=new Ue;let F=new un;F.viewport=new Ue;let D=[R,F],O=new nl,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let U=T[J];return U===void 0&&(U=new Js,T[J]=U),U.getTargetRaySpace()},this.getControllerGrip=function(J){let U=T[J];return U===void 0&&(U=new Js,T[J]=U),U.getGripSpace()},this.getHand=function(J){let U=T[J];return U===void 0&&(U=new Js,T[J]=U),U.getHandSpace()};function V(J){let U=E.indexOf(J.inputSource);if(U===-1)return;let z=T[U];z!==void 0&&(z.update(J.inputSource,J.frame,h||o),z.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let J=0;J<T.length;J++){let U=E[J];U!==null&&(E[J]=null,T[J].disconnect(U))}A=null,B=null,y.reset();for(let J in m)delete m[J];if(t.setRenderTarget(w),g=null,p=null,u=null,s=null,M=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(f.width,f.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(f),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,ft=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Ai:vi,ft=_.stencil?xs:qn);let xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Oe(p.textureWidth,p.textureHeight,{format:Qn,type:vn,depthTexture:new Si(p.textureWidth,p.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Oe(g.framebufferWidth,g.framebufferHeight,{format:Qn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(J){for(let U=0;U<J.removed.length;U++){let z=J.removed[U],ft=E.indexOf(z);ft>=0&&(E[ft]=null,T[ft].disconnect(z))}for(let U=0;U<J.added.length;U++){let z=J.added[U],ft=E.indexOf(z);if(ft===-1){for(let xt=0;xt<T.length;xt++)if(xt>=E.length){E.push(z),ft=xt;break}else if(E[xt]===null){E[xt]=z,ft=xt;break}if(ft===-1)break}let pt=T[ft];pt&&pt.connect(z)}}function j(J,U){U===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(U.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let U=J.near,z=J.far;y.texture!==null&&(y.depthNear>0&&(U=y.depthNear),y.depthFar>0&&(z=y.depthFar)),O.near=F.near=R.near=U,O.far=F.far=R.far=z,(A!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,B=O.far),O.layers.mask=J.layers.mask|6,R.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let ft=J.parent,pt=O.cameras;j(O,ft);for(let xt=0;xt<pt.length;xt++)j(pt[xt],ft);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),st(J,O,ft)};function st(J,U,z){z===null?J.matrix.copy(U.matrixWorld):(J.matrix.copy(z.matrixWorld),J.matrix.invert(),J.matrix.multiply(U.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ia*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(O)},this.getCameraTexture=function(J){return m[J]};let rt=null;function $(J,U){if(c=U.getViewerPose(h||o),d=U,c!==null){let z=c.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let ft=!1;z.length!==O.cameras.length&&(O.cameras.length=0,ft=!0);for(let wt=0;wt<z.length;wt++){let Lt=z[wt],Et=null;if(g!==null)Et=g.getViewport(Lt);else{let Zt=u.getViewSubImage(p,Lt);Et=Zt.viewport,wt===0&&(t.setRenderTargetTextures(M,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(M))}let Dt=D[wt];Dt===void 0&&(Dt=new un,Dt.layers.enable(wt),Dt.viewport=new Ue,D[wt]=Dt),Dt.matrix.fromArray(Lt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Lt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Et.x,Et.y,Et.width,Et.height),wt===0&&(O.matrix.copy(Dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ft===!0&&O.cameras.push(Dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let wt=u.getDepthInformation(z[0]);wt&&wt.isValid&&wt.texture&&y.init(wt,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<z.length;wt++){let Lt=z[wt].camera;if(Lt){let Et=m[Lt];Et||(Et=new jr,m[Lt]=Et);let Dt=u.getCameraImage(Lt);Et.sourceTexture=Dt}}}}for(let z=0;z<T.length;z++){let ft=E[z],pt=T[z];ft!==null&&pt!==void 0&&pt.update(ft,U,h||o)}rt&&rt(J,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let Q=new lf;Q.setAnimationLoop($),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}},L_=new Kt,yf=new le;yf.set(-1,0,0,0,1,0,0,0,1);function k_(i,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,wh(i)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function s(y,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(y,m):m.isMeshLambertMaterial?(r(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(y,m),u(y,m)):m.isMeshPhongMaterial?(r(y,m),c(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(y,m),p(y,m),m.isMeshPhysicalMaterial&&g(y,m,M)):m.isMeshMatcapMaterial?(r(y,m),d(y,m)):m.isMeshDepthMaterial?r(y,m):m.isMeshDistanceMaterial?(r(y,m),v(y,m)):m.isMeshNormalMaterial?r(y,m):m.isLineBasicMaterial?(o(y,m),m.isLineDashedMaterial&&a(y,m)):m.isPointsMaterial?l(y,m,_,w):m.isSpriteMaterial?h(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===Fe&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===Fe&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(y.envMap.value=w,y.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(yf),y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function o(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function a(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,_,w){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*_,y.scale.value=w*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function h(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function p(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function g(y,m,_){y.ior.value=m.ior,m.diffuseRoughness>0&&(y.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.retroreflectivity>0&&(y.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=_.texture,y.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function d(y,m){m.matcap&&(y.matcap.value=m.matcap)}function v(y,m){let _=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(_.matrixWorld),y.nearDistance.value=_.shadow.camera.near,y.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={};function o(_,w){let M=w.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,w){let M=s[_.id];M===void 0&&(d(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",y));let T=w.program;n.updateUBOMapping(_,T);let E=t.render.frame;r[_.id]!==E&&(h(_),r[_.id]=E)}function l(_){let w=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(_){let w=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,f=M.length;E<f;E++){let b=M[E];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)c(b[C],E,C,T);else c(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,w,M,T){if(p(_,w,M,T)===!0){let E=_.__offset,f=_.value;if(Array.isArray(f)){let b=0;for(let C=0;C<f.length;C++){let R=f[C],F=v(R,!0);u(R,_.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function p(_,w,M,T){let E=_.value,f=w+"_"+M;if(Array.isArray(E)){T[f]===void 0&&(T[f]=[]);let b=T[f],C=!1;for(let R=0;R<E.length;R++)g(E[R],b,R)===!0&&(C=!0);return C}return g(E,T,f)}function g(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let T=w[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function d(_){let w=_.uniforms,M=0,T=16;for(let f=0,b=w.length;f<b;f++){let C=Array.isArray(w[f])?w[f]:[w[f]];for(let R=0,F=C.length;R<F;R++){let D=C[R],O=Array.isArray(D.value)?D.value:[D.value],A=Array.isArray(w[f])||Array.isArray(D.value),B=M;for(let X=0,G=O.length;X<G;X++){let j=O[X],st=v(j,A),rt=M%T,$=rt%st.boundary,Q=rt+$;M+=$,Q!==0&&T-Q<st.storage&&(M+=T-Q),X===0&&(B=M),M+=st.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((M-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(_){let w=_.target;w.removeEventListener("dispose",y),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function V_(){return ai===null&&(ai=new Hr(O_,16,16,qi,Ye),ai.name="DFG_LUT",ai.minFilter=xn,ai.magFilter=xn,ai.wrapS=ii,ai.wrapT=ii,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Yl=class{constructor(t={}){let{canvas:e=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:g=vn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=g,y=new Set([fl,dl,ul]),m=new Set([vn,qn,ir,xs,ll,cl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,f=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,D=null,O=null,A=null,B=null;this._outputColorSpace=Qe;let V=0,X=0,G=null,j=-1,st=null,rt=new Ue,$=new Ue,Q=null,J=new It(0),U=0,z=e.width,ft=e.height,pt=1,xt=null,Mt=null,wt=new Ue(0,0,z,ft),Lt=new Ue(0,0,z,ft),Et=!1,Dt=new Hi,Zt=new Fa,Ht=!1,Vt=!1,Wt=new Kt,tt=new W,Ut=new Ue,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function $t(){return G===null?pt:1}let et=n;function ue(x,L){return e.getContext(x,L)}let ne,ae,N,vt,mt,it,P,S,k,Y,nt,ct,ut,ot,ht,Tt,I,lt,at,_t,At,Nt,Z;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",yt,!1),et===null){let L="webgl2";if(et=ue(L,x),et===null)throw ue(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(x){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),oe("WebGLRenderer: "+x.message),x}function St(){ne=new Qx(et),ne.init(),At=new N_(et,ne),ae=new Vx(et,ne,t,At),N=new P_(et,ne),ae.reversedDepthBuffer&&p&&N.buffers.depth.setReversed(!0),O=et.createFramebuffer(),A=et.createFramebuffer(),B=et.createFramebuffer(),vt=new ty(et),mt=new x_,it=new U_(et,ne,N,mt,ae,At,vt),P=new qx(R),S=new ng(et),Nt=new Bx(et,S),k=new Kx(et,S,vt,Nt),Y=new ny(et,k,S,Nt,vt),lt=new ey(et,ae,it),ht=new zx(mt),nt=new g_(R,P,ne,ae,Nt,ht),ct=new k_(R,mt),ut=new __,ot=new E_(ne),I=new kx(R,P,N,Y,d,l),Tt=new I_(R,Y,ae),Z=new B_(et,vt,ae,N),at=new Ox(et,ne,vt),_t=new $x(et,ne,vt),vt.programs=nt.programs,R.capabilities=ae,R.extensions=ne,R.properties=mt,R.renderLists=ut,R.shadowMap=Tt,R.state=N,R.info=vt}v!==vn&&(C=new sy(v,e.width,e.height,a,s,r));let dt=new kh(R,et);this.xr=dt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let x=ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(x){x!==void 0&&(pt=x,this.setSize(z,ft,!1))},this.getSize=function(x){return x.set(z,ft)},this.setSize=function(x,L,q=!0){if(dt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}z=x,ft=L,e.width=Math.floor(x*pt),e.height=Math.floor(L*pt),q===!0&&(e.style.width=x+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(z*pt,ft*pt).floor()},this.setDrawingBufferSize=function(x,L,q){z=x,ft=L,pt=q,e.width=Math.floor(x*q),e.height=Math.floor(L*q),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(v===vn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(rt)},this.getViewport=function(x){return x.copy(wt)},this.setViewport=function(x,L,q,H){x.isVector4?wt.set(x.x,x.y,x.z,x.w):wt.set(x,L,q,H),N.viewport(rt.copy(wt).multiplyScalar($t()).round())},this.getScissor=function(x){return x.copy(Lt)},this.setScissor=function(x,L,q,H){x.isVector4?Lt.set(x.x,x.y,x.z,x.w):Lt.set(x,L,q,H),N.scissor($.copy(Lt).multiplyScalar($t()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(x){N.setScissorTest(Et=x)},this.setOpaqueSort=function(x){xt=x},this.setTransparentSort=function(x){Mt=x},this.getClearColor=function(x){return x.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,q=!0){let H=0;if(x){let K=!1;if(G!==null){let gt=G.texture.format;K=y.has(gt)}if(K){let gt=G.texture.type,kt=m.has(gt),Ft=I.getClearColor(),Bt=I.getClearAlpha(),Ot=Ft.r,Jt=Ft.g,re=Ft.b;kt?(_[0]=Ot,_[1]=Jt,_[2]=re,_[3]=Bt,et.clearBufferuiv(et.COLOR,0,_)):(w[0]=Ot,w[1]=Jt,w[2]=re,w[3]=Bt,et.clearBufferiv(et.COLOR,0,w))}else H|=et.COLOR_BUFFER_BIT}L&&(H|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&et.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),D=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),I.dispose(),ut.dispose(),ot.dispose(),it.dispose(),mt.dispose(),P.dispose(),Y.dispose(),k.dispose(),Nt.dispose(),Z.dispose(),nt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",vr),dt.removeEventListener("sessionend",ti),mn.stop()};function Rt(x){x.preventDefault(),vh("WebGLRenderer: Context Lost."),F=!0}function Ct(){vh("WebGLRenderer: Context Restored."),F=!1;let x=vt.autoReset,L=Tt.enabled,q=Tt.autoUpdate,H=Tt.needsUpdate,K=Tt.type;St(),vt.autoReset=x,Tt.enabled=L,Tt.autoUpdate=q,Tt.needsUpdate=H,Tt.type=K}function yt(x){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function qt(x){let L=x.target;L.removeEventListener("dispose",qt),Ae(L)}function Ae(x){Sn(x),mt.remove(x)}function Sn(x){let L=mt.get(x).programs;L!==void 0&&(L.forEach(function(q){nt.releaseProgram(q)}),x.isShaderMaterial&&nt.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,q,H,K,gt){L===null&&(L=Pt);let kt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ft=Mc(x,L,q,H,K);N.setMaterial(H,kt);let Bt=q.index,Ot=1;if(H.wireframe===!0){if(Bt=k.getWireframeAttribute(q),Bt===void 0)return;Ot=2}let Jt=q.drawRange,re=q.attributes.position,Yt=Jt.start*Ot,ce=(Jt.start+Jt.count)*Ot;gt!==null&&(Yt=Math.max(Yt,gt.start*Ot),ce=Math.min(ce,(gt.start+gt.count)*Ot)),Bt!==null?(Yt=Math.max(Yt,0),ce=Math.min(ce,Bt.count)):re!=null&&(Yt=Math.max(Yt,0),ce=Math.min(ce,re.count));let Pe=ce-Yt;if(Pe<0||Pe===1/0)return;Nt.setup(K,H,Ft,q,Bt);let we,_e=at;if(Bt!==null&&(we=S.get(Bt),_e=_t,_e.setIndex(we)),K.isMesh)H.wireframe===!0?(N.setLineWidth(H.wireframeLinewidth*$t()),_e.setMode(et.LINES)):_e.setMode(et.TRIANGLES);else if(K.isLine){let He=H.linewidth;He===void 0&&(He=1),N.setLineWidth(He*$t()),K.isLineSegments?_e.setMode(et.LINES):K.isLineLoop?_e.setMode(et.LINE_LOOP):_e.setMode(et.LINE_STRIP)}else K.isPoints?_e.setMode(et.POINTS):K.isSprite&&_e.setMode(et.TRIANGLES);if(K.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))_e.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let He=K._multiDrawStarts,jt=K._multiDrawCounts,gn=K._multiDrawCount,Se=Bt?S.get(Bt).bytesPerElement:1,is=mt.get(H).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)is.setValue(et,"_gl_DrawID",ln),_e.render(He[ln]/Se,jt[ln])}else if(K.isInstancedMesh)_e.renderInstances(Yt,Pe,K.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,jt=Math.min(q.instanceCount,He);_e.renderInstances(Yt,Pe,jt)}else _e.render(Yt,Pe)};function Es(x,L,q,H){D!==null&&x.isNodeMaterial&&D.setObject(H,x),Ht===!0&&ht.setState(x,q,!1),x.transparent===!0&&x.side===be&&x.forceSinglePass===!1?(x.side=Fe,x.needsUpdate=!0,ei(x,L,H),x.side=ji,x.needsUpdate=!0,ei(x,L,H),x.side=be):ei(x,L,H)}this.compile=function(x,L,q=null){q===null&&(q=x),D!==null&&D.renderStart(x,L,q),E=ot.get(q),E.init(L),b.push(E),q.traverseVisible(function(K){K.isLight&&K.layers.test(L.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),x!==q&&x.traverseVisible(function(K){K.isLight&&K.layers.test(L.layers)&&(E.pushLight(K),K.castShadow&&E.pushShadow(K))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Vt=this.localClippingEnabled,Ht=ht.init(this.clippingPlanes,Vt),Ht===!0&&ht.setGlobalState(this.clippingPlanes,L),D!==null&&Tt.render(E.state.shadowsArray,q,L);let H=new Set;return x.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let gt=K.material;if(gt)if(Array.isArray(gt))for(let kt=0;kt<gt.length;kt++){let Ft=gt[kt];Es(Ft,q,L,K),H.add(Ft)}else Es(gt,q,L,K),H.add(gt)}),E=b.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(x,L,q=null){let H=this.compile(x,L,q);return new Promise(K=>{function gt(){if(H.forEach(function(kt){let Bt=mt.get(kt).currentProgram;(Bt===void 0||Bt.isReady())&&H.delete(kt)}),H.size===0){K(x);return}setTimeout(gt,10)}ne.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ni=null;function yc(x){Ni&&Ni(x)}function vr(){mn.stop()}function ti(){mn.start()}let mn=new lf;mn.setAnimationLoop(yc),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(x){Ni=x,dt.setAnimationLoop(x),x===null?mn.stop():mn.start()},dt.addEventListener("sessionstart",vr),dt.addEventListener("sessionend",ti),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;D!==null&&D.renderStart(x,L);let q=dt.enabled===!0&&dt.isPresenting===!0,H=C!==null&&(G===null||q)&&C.begin(R,G);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(L),L=dt.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,L,G),E=ot.get(x,b.length),E.init(L),E.state.textureUnits=it.getTextureUnits(),b.push(E),Wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Zt.setFromArrayCamera(L):Dt.setFromProjectionMatrix(Wt,Un,L.reversedDepth),Vt=this.localClippingEnabled,Ht=ht.init(this.clippingPlanes,Vt),T=ut.get(x,f.length),T.init(),f.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let kt=R.xr.getDepthSensingMesh();kt!==null&&Sr(kt,L,-1/0,R.sortObjects)}Sr(x,L,0,R.sortObjects),T.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(xt,Mt),te=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,te&&I.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&ht.beginShadows();let K=E.state.shadowsArray;if(Tt.render(K,x,L),Ht===!0&&ht.endShadows(),(H&&C.hasRenderPass())===!1){let kt=T.opaque,Ft=T.transmissive;if(E.setupLights(),L.isArrayCamera){let Bt=L.cameras;if(Ft.length>0)for(let Ot=0,Jt=Bt.length;Ot<Jt;Ot++){let re=Bt[Ot];bn(kt,Ft,x,re)}te&&I.render(x);for(let Ot=0,Jt=Bt.length;Ot<Jt;Ot++){let re=Bt[Ot];Ts(T,x,re,re.viewport)}}else Ft.length>0&&bn(kt,Ft,x,L),te&&I.render(x),Ts(T,x,L)}G!==null&&X===0&&(it.updateMultisampleRenderTarget(G),it.updateRenderTargetMipmap(G)),H&&C.end(R),x.isScene===!0&&x.onAfterRender(R,x,L),Nt.resetDefaultState(),j=-1,st=null,b.pop(),b.length>0?(E=b[b.length-1],it.setTextureUnits(E.state.textureUnits),Ht===!0&&ht.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,D!==null&&D.renderEnd()};function Sr(x,L,q,H){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)q=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){let kt=L.isArrayCamera?Zt:Dt;if(!x.frustumCulled||x.intersectsFrustum(kt)){H&&Ut.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Wt);let Ft=Y.update(x),Bt=x.material;Bt.visible&&T.push(x,Ft,Bt,q,Ut.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let kt=L.isArrayCamera?Zt:Dt;if(!x.frustumCulled||x.intersectsFrustum(kt)){let Ft=Y.update(x),Bt=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ut.copy(x.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Ut.copy(Ft.boundingSphere.center)),Ut.applyMatrix4(x.matrixWorld).applyMatrix4(Wt)),Array.isArray(Bt)){let Ot=Ft.groups;for(let Jt=0,re=Ot.length;Jt<re;Jt++){let Yt=Ot[Jt],ce=Bt[Yt.materialIndex];ce&&ce.visible&&T.push(x,Ft,ce,q,Ut.z,Yt,L)}}else Bt.visible&&T.push(x,Ft,Bt,q,Ut.z,null,L)}}}let gt=x.children;for(let kt=0,Ft=gt.length;kt<Ft;kt++)Sr(gt[kt],L,q,H)}function Ts(x,L,q,H){let{opaque:K,transmissive:gt,transparent:kt}=x;E.setupLightsView(q),Ht===!0&&ht.setGlobalState(R.clippingPlanes,q),H&&N.viewport(rt.copy(H)),K.length>0&&di(K,L,q),gt.length>0&&di(gt,L,q),kt.length>0&&di(kt,L,q),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function bn(x,L,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Yt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Oe(1,1,{generateMipmaps:!0,type:Yt?Ye:vn,minFilter:Ti,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let gt=E.state.transmissionRenderTarget[H.id],kt=H.viewport||rt;gt.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);let Ft=R.getRenderTarget(),Bt=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(J),U=R.getClearAlpha(),U<1&&R.setClearColor(16777215,.5),R.clear(),te&&I.render(q);let Jt=R.toneMapping;R.toneMapping=oi;let re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),Ht===!0&&ht.setGlobalState(R.clippingPlanes,H),di(x,q,H),it.updateMultisampleRenderTarget(gt),it.updateRenderTargetMipmap(gt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ce=0,Pe=L.length;ce<Pe;ce++){let we=L[ce],{object:_e,geometry:He,material:jt,group:gn}=we;if(jt.side===be&&_e.layers.test(H.layers)){let Se=jt.side;jt.side=Fe,jt.needsUpdate=!0,Fi(_e,q,H,He,jt,gn),jt.side=Se,jt.needsUpdate=!0,Yt=!0}}Yt===!0&&(it.updateMultisampleRenderTarget(gt),it.updateRenderTargetMipmap(gt))}R.setRenderTarget(Ft,Bt,Ot),R.setClearColor(J,U),re!==void 0&&(H.viewport=re),R.toneMapping=Jt}function di(x,L,q){let H=L.isScene===!0?L.overrideMaterial:null;for(let K=0,gt=x.length;K<gt;K++){let kt=x[K],{object:Ft,geometry:Bt,group:Ot}=kt,Jt=kt.material;Jt.allowOverride===!0&&H!==null&&(Jt=H),Ft.layers.test(q.layers)&&Fi(Ft,L,q,Bt,Jt,Ot)}}function Fi(x,L,q,H,K,gt){D!==null&&K.isNodeMaterial&&D.setObject(x,K),x.onBeforeRender(R,L,q,H,K,gt),x.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),K.onBeforeRender(R,L,q,H,x,gt),K.transparent===!0&&K.side===be&&K.forceSinglePass===!1?(K.side=Fe,K.needsUpdate=!0,R.renderBufferDirect(q,L,H,K,x,gt),K.side=ji,K.needsUpdate=!0,R.renderBufferDirect(q,L,H,K,x,gt),K.side=be):R.renderBufferDirect(q,L,H,K,x,gt),x.onAfterRender(R,L,q,H,K,gt)}function Vn(x){let L=0;for(let q of x)q.texture!==null&&L++;return L}function ei(x,L,q){L.isScene!==!0&&(L=Pt);let H=mt.get(x),K=E.state.lights,gt=E.state.shadowsArray,kt=K.state.version,Ft=nt.getParameters(x,K.state,gt,L,q,E.state.lightProbeGridArray),Bt=nt.getProgramCacheKey(Ft),Ot=H.programs;H.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Jt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;H.envMap=P.get(x.envMap||H.environment,Jt),H.envMapRotation=H.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Ot===void 0&&(x.addEventListener("dispose",qt),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let re=Ot.get(Bt);if(re!==void 0){if(H.currentProgram===re&&H.lightsStateVersion===kt)return Ho(x,Ft),re}else Ft.uniforms=nt.getUniforms(x),D!==null&&x.isNodeMaterial&&D.build(x,q,Ft),x.onBeforeCompile(Ft,R),re=nt.acquireProgram(Ft,Bt),Ot.set(Bt,re),H.uniforms=Ft.uniforms;let Yt=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Yt.clippingPlanes=ht.uniform),Ho(x,Ft),H.needsLights=Zo(x),H.lightsStateVersion=kt,H.needsLights&&(Yt.ambientLightColor.value=K.state.ambient,Yt.lightProbe.value=K.state.probe,Yt.sunLights.value=K.state.sun,Yt.sunLightShadows.value=K.state.sunShadow,Yt.directionalLights.value=K.state.directional,Yt.directionalLightShadows.value=K.state.directionalShadow,Yt.spotLights.value=K.state.spot,Yt.spotLightShadows.value=K.state.spotShadow,Yt.rectAreaLights.value=K.state.rectArea,Yt.ltc_1.value=K.state.rectAreaLTC1,Yt.ltc_2.value=K.state.rectAreaLTC2,Yt.pointLights.value=K.state.point,Yt.pointLightShadows.value=K.state.pointShadow,Yt.hemisphereLights.value=K.state.hemi,Yt.sunShadowMatrix.value=K.state.sunShadowMatrix,Yt.sunShadowCascade.value=K.state.sunShadowCascade,Yt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Yt.spotLightMatrix.value=K.state.spotLightMatrix,Yt.spotLightMap.value=K.state.spotLightMap,Yt.pointShadowMatrix.value=K.state.pointShadowMatrix),H.numLightProbeGrids=Vn(E.state.lightProbeGridArray),H.currentProgram=re,H.uniformsList=null,re}function _c(x,L,q,H,K){let gt=mt.get(x),kt=gt.currentProgram.id+","+H+","+K,Ft=gt.programVariants.get(kt);return Ft===void 0?(Ft=ei(x,L,q),gt.programVariants.set(kt,Ft)):(gt.currentProgram=Ft,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=K),Ft}function As(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=rr.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Ho(x,L){let q=mt.get(x);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Mc(x,L,q,H,K){L.isScene!==!0&&(L=Pt),it.resetTextureUnits();let gt=L.fog,kt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,Ft=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fe.workingColorSpace,Bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=P.get(H.envMap||kt,Bt),Jt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,re=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Yt=!!q.morphAttributes.position,ce=!!q.morphAttributes.normal,Pe=!!q.morphAttributes.color,we=oi;H.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(we=R.toneMapping);let _e=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=_e!==void 0?_e.length:0,jt=mt.get(H),gn=E.state.lights;if(Ht===!0&&(Vt===!0||x!==st)){let Ne=x===st&&H.id===j;ht.setState(H,x,Ne)}let Se=!1,is=!1;H.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==gn.state.version||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==Ot||H.fog===!0&&jt.fog!==gt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ht.numPlanes||jt.numIntersection!==ht.numIntersection)||jt.vertexAlphas!==Jt||jt.vertexTangents!==re||jt.morphTargets!==Yt||jt.morphNormals!==ce||jt.morphColors!==Pe||jt.morphTargetsCount!==He||jt.numLightProbeGrids!==Vn(E.state.lightProbeGridArray)?Se=!0:(jt.outputColorSpace!==Ft||jt.toneMapping!==we)&&(is=!0):(Se=!0,jt.__version=H.version);let ln=jt.currentProgram;(Se===!0||is===!0)&&(ln=is===!0?_c(H,L,K,Ft,we):ei(H,L,K),D&&H.isNodeMaterial&&D.onUpdateProgram(H,ln,jt));let Yo=!1,Di=!1,ss=!1,Me=ln.getUniforms(),nn=jt.uniforms;if(N.useProgram(ln.program)&&(Yo=!0,Di=!0,ss=!0),H.id!==j&&(j=H.id,Di=!0),Yo||st!==x){N.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Me.setValue(et,"projectionMatrix",x.projectionMatrix),Me.setValue(et,"viewMatrix",x.matrixWorldInverse);let je=Me.map.cameraPosition;je!==void 0&&je.setValue(et,tt.setFromMatrixPosition(x.matrixWorld)),ae.logarithmicDepthBuffer&&Me.setValue(et,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(et,"isOrthographic",x.isOrthographicCamera===!0),st!==x&&(st=x,Di=!0,ss=!0)}if(jt.needsLights&&(gn.state.sunShadowMap.length>0&&Me.setValue(et,"sunShadowMap",gn.state.sunShadowMap,it),gn.state.directionalShadowMap.length>0&&Me.setValue(et,"directionalShadowMap",gn.state.directionalShadowMap,it),gn.state.spotShadowMap.length>0&&Me.setValue(et,"spotShadowMap",gn.state.spotShadowMap,it),gn.state.pointShadowMap.length>0&&Me.setValue(et,"pointShadowMap",gn.state.pointShadowMap,it)),K.isSkinnedMesh){Me.setOptional(et,K,"bindMatrix"),Me.setOptional(et,K,"bindMatrixInverse");let Ne=K.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Me.setValue(et,"boneTexture",Ne.boneTexture,it))}K.isBatchedMesh&&(Me.setOptional(et,K,"batchingTexture"),Me.setValue(et,"batchingTexture",K._matricesTexture,it),Me.setOptional(et,K,"batchingIdTexture"),Me.setValue(et,"batchingIdTexture",K._indirectTexture,it),Me.setOptional(et,K,"batchingColorTexture"),K._colorsTexture!==null&&Me.setValue(et,"batchingColorTexture",K._colorsTexture,it));let zn=q.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&lt.update(K,q,ln),(Di||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,Me.setValue(et,"receiveShadow",K.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(nn.envMapIntensity.value=L.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=V_()),Di){if(Me.setValue(et,"toneMappingExposure",R.toneMappingExposure),jt.needsLights&&Wo(nn,ss),gt&&H.fog===!0&&ct.refreshFogUniforms(nn,gt),ct.refreshMaterialUniforms(nn,H,pt,ft,E.state.transmissionRenderTarget[x.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ne=M,je=0;for(let fi of E.state.lightProbeGridArray)fi.texture!==null&&(Ne.textures[je]=fi.texture,Ne.min[je]=fi.boundingBox.min,Ne.max[je]=fi.boundingBox.max,Ne.resolution[je]=fi.resolution,je++);for(let fi in Ne)Ne[fi].length=je;nn.probesSH.value=Ne.textures,nn.probesMin.value=Ne.min,nn.probesMax.value=Ne.max,nn.probesResolution.value=Ne.resolution}rr.upload(et,As(jt),nn,it)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rr.upload(et,As(jt),nn,it),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(et,"center",K.center),Me.setValue(et,"modelViewMatrix",K.modelViewMatrix),Me.setValue(et,"normalMatrix",K.normalMatrix),Me.setValue(et,"modelMatrix",K.matrixWorld),H.uniformsGroups!==void 0){let Ne=H.uniformsGroups;for(let je=0,fi=Ne.length;je<fi;je++){let yu=Ne[je];Z.update(yu,ln),Z.bind(yu,ln)}}return ln}function Wo(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Zo(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(x,L,q){let H=mt.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),mt.get(x.texture).__webglTexture=L,mt.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let q=mt.get(x);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,q=0){G=x,V=L,X=q;let H=null,K=!1,gt=!1;if(x){let Ft=mt.get(x);if(Ft.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(et.FRAMEBUFFER,Ft.__webglFramebuffer),rt.copy(x.viewport),$.copy(x.scissor),Q=x.scissorTest,N.viewport(rt),N.scissor($),N.setScissorTest(Q),j=-1;return}else if(Ft.__webglFramebuffer===void 0)it.setupRenderTarget(x);else if(Ft.__hasExternalTextures)it.rebindTextures(x,mt.get(x.texture).__webglTexture,mt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Jt=x.depthTexture;if(Ft.__boundDepthTexture!==Jt){if(Jt!==null&&mt.has(Jt)&&(x.width!==Jt.image.width||x.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(x)}}let Bt=x.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);let Ot=mt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ot[L])?H=Ot[L][q]:H=Ot[L],K=!0):x.samples>0&&it.useMultisampledRTT(x)===!1?H=mt.get(x).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[q]:H=Ot,rt.copy(x.viewport),$.copy(x.scissor),Q=x.scissorTest}else rt.copy(wt).multiplyScalar(pt).floor(),$.copy(Lt).multiplyScalar(pt).floor(),Q=Et;if(q!==0&&(H=O),N.bindFramebuffer(et.FRAMEBUFFER,H)&&N.drawBuffers(x,H),N.viewport(rt),N.scissor($),N.setScissorTest(Q),K){let Ft=mt.get(x.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+L,Ft.__webglTexture,q)}else if(gt){let Ft=L;for(let Bt=0;Bt<x.textures.length;Bt++){let Ot=mt.get(x.textures[Bt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Bt,Ot.__webglTexture,q,Ft)}}else if(x!==null&&q!==0){let Ft=mt.get(x.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ft.__webglTexture,q)}j=-1};function Rs(x){let L=mt.get(x);return(L.__readFormat!==x.format||L.__readType!==x.type)&&(L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=ae.textureFormatReadable(x.format),L.__typeReadable=ae.textureTypeReadable(x.type)),L}this.readRenderTargetPixels=function(x,L,q,H,K,gt,kt,Ft=0){if(!(x&&x.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=mt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){N.bindFramebuffer(et.FRAMEBUFFER,Bt);try{let Ot=x.textures[Ft],Jt=Ot.format,re=Ot.type;x.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Ft);let Yt=Rs(Ot);if(Yt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-H&&q>=0&&q<=x.height-K&&et.readPixels(L,q,H,K,At.convert(Jt),At.convert(re),gt)}finally{let Ot=G!==null?mt.get(G).__webglFramebuffer:null;N.bindFramebuffer(et.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(x,L,q,H,K,gt,kt,Ft=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=mt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&kt!==void 0&&(Bt=Bt[kt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(L>=0&&L<=x.width-H&&q>=0&&q<=x.height-K){N.bindFramebuffer(et.FRAMEBUFFER,Bt);let Ot=x.textures[Ft],Jt=Ot.format,re=Ot.type;x.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Ft);let Yt=Rs(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,ce),et.bufferData(et.PIXEL_PACK_BUFFER,gt.byteLength,et.STREAM_READ),et.readPixels(L,q,H,K,At.convert(Jt),At.convert(re),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Pe=G!==null?mt.get(G).__webglFramebuffer:null;N.bindFramebuffer(et.FRAMEBUFFER,Pe);let we=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Fd(et,we,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,ce),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,gt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(ce),et.deleteSync(we),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,q=0){let H=Math.pow(2,-q),K=Math.floor(x.image.width*H),gt=Math.floor(x.image.height*H),kt=L!==null?L.x:0,Ft=L!==null?L.y:0;it.setTexture2D(x,0),et.copyTexSubImage2D(et.TEXTURE_2D,q,0,0,kt,Ft,K,gt),N.unbindTexture()},this.copyTextureToTexture=function(x,L,q=null,H=null,K=0,gt=0){let kt,Ft,Bt,Ot,Jt,re,Yt,ce,Pe,we=x.isCompressedTexture?x.mipmaps[gt]:x.image;if(q!==null)kt=q.max.x-q.min.x,Ft=q.max.y-q.min.y,Bt=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Jt=q.min.y,re=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-K);kt=Math.floor(we.width*Me),Ft=Math.floor(we.height*Me),x.isDataArrayTexture?Bt=we.depth:x.isData3DTexture?Bt=Math.floor(we.depth*Me):Bt=1,Ot=0,Jt=0,re=0}H!==null?(Yt=H.x,ce=H.y,Pe=H.z):(Yt=0,ce=0,Pe=0);let _e=At.convert(L.format),He=At.convert(L.type),jt;L.isData3DTexture?(it.setTexture3D(L,0),jt=et.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(it.setTexture2DArray(L,0),jt=et.TEXTURE_2D_ARRAY):(it.setTexture2D(L,0),jt=et.TEXTURE_2D),N.activeTexture(et.TEXTURE0),N.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(et.UNPACK_ALIGNMENT,L.unpackAlignment);let gn=N.getParameter(et.UNPACK_ROW_LENGTH),Se=N.getParameter(et.UNPACK_IMAGE_HEIGHT),is=N.getParameter(et.UNPACK_SKIP_PIXELS),ln=N.getParameter(et.UNPACK_SKIP_ROWS),Yo=N.getParameter(et.UNPACK_SKIP_IMAGES);N.pixelStorei(et.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(et.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(et.UNPACK_SKIP_PIXELS,Ot),N.pixelStorei(et.UNPACK_SKIP_ROWS,Jt),N.pixelStorei(et.UNPACK_SKIP_IMAGES,re);let Di=x.isDataArrayTexture||x.isData3DTexture,ss=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let Me=mt.get(x),nn=mt.get(L),zn=mt.get(Me.__renderTarget),Ne=mt.get(nn.__renderTarget);N.bindFramebuffer(et.READ_FRAMEBUFFER,zn.__webglFramebuffer),N.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<Bt;je++)Di&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,mt.get(x).__webglTexture,K,re+je),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,mt.get(L).__webglTexture,gt,Pe+je)),et.blitFramebuffer(Ot,Jt,Ot+kt,Jt+Ft,Yt,ce,Yt+kt,ce+Ft,et.DEPTH_BUFFER_BIT,et.NEAREST);N.bindFramebuffer(et.READ_FRAMEBUFFER,null),N.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(K!==0||x.isRenderTargetTexture||mt.has(x)){let Me=mt.get(x),nn=mt.get(L);N.bindFramebuffer(et.READ_FRAMEBUFFER,A),N.bindFramebuffer(et.DRAW_FRAMEBUFFER,B);for(let zn=0;zn<Bt;zn++)Di?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Me.__webglTexture,K,re+zn):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Me.__webglTexture,K),ss?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,nn.__webglTexture,gt,Pe+zn):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,nn.__webglTexture,gt),K!==0?et.blitFramebuffer(Ot,Jt,Ot+kt,Jt+Ft,Yt,ce,Yt+kt,ce+Ft,et.COLOR_BUFFER_BIT,et.NEAREST):ss?et.copyTexSubImage3D(jt,gt,Yt,ce,Pe+zn,Ot,Jt,kt,Ft):et.copyTexSubImage2D(jt,gt,Yt,ce,Ot,Jt,kt,Ft);N.bindFramebuffer(et.READ_FRAMEBUFFER,null),N.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else ss?x.isDataTexture||x.isData3DTexture?et.texSubImage3D(jt,gt,Yt,ce,Pe,kt,Ft,Bt,_e,He,we.data):L.isCompressedArrayTexture?et.compressedTexSubImage3D(jt,gt,Yt,ce,Pe,kt,Ft,Bt,_e,we.data):et.texSubImage3D(jt,gt,Yt,ce,Pe,kt,Ft,Bt,_e,He,we):x.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,gt,Yt,ce,kt,Ft,_e,He,we.data):x.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,gt,Yt,ce,we.width,we.height,_e,we.data):et.texSubImage2D(et.TEXTURE_2D,gt,Yt,ce,kt,Ft,_e,He,we);N.pixelStorei(et.UNPACK_ROW_LENGTH,gn),N.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Se),N.pixelStorei(et.UNPACK_SKIP_PIXELS,is),N.pixelStorei(et.UNPACK_SKIP_ROWS,ln),N.pixelStorei(et.UNPACK_SKIP_IMAGES,Yo),gt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&et.generateMipmap(jt),N.unbindTexture()},this.initRenderTarget=function(x){mt.get(x).__webglFramebuffer===void 0&&it.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?it.setTextureCube(x,0):x.isData3DTexture?it.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?it.setTexture2DArray(x,0):it.setTexture2D(x,0),N.unbindTexture()},this.resetState=function(){V=0,X=0,G=null,N.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},z_=new fs(-1,1,1,-1,0,1),Bh=class extends de{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},G_=new Bh,Qi=class{constructor(t){this._mesh=new ie(G_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jl=class extends Cn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ao=class extends Cn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ql=class extends Cn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ql=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new zt);this._width=n.width,this._height=n.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jl(lr),this.copyPass.material.blending=Ei,this.timer=new ro}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ao!==void 0&&(o instanceof Ao?n=!0:o instanceof ql&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kl=class extends Cn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _f={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var cr=class i extends Cn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,o,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Oe(r,o,{type:Ye,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Oe(r,o,{type:Ye,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=_f;this.highPassUniforms=Ci.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new zt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(lr.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new xe,this._fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new zt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};cr.BlurDirectionX=new zt(1,0);cr.BlurDirectionY=new zt(0,1);var Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var $l=class extends Cn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Ro.uniforms),this.material=new Qs({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===co?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===po?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ms&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oh={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},H_=/swiftshader|llvmpipe|softpipe|software|basic render/i,Mf=({gpu:i="",phone:t=!1}={})=>H_.test(i)?"plain":t?"light":"full";function vf(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var Co=null;function Sf(){if(Co!=null)return Co;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return Co="";let t=i.getExtension("WEBGL_debug_renderer_info");return Co=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),Co}var Vh={matte:i=>new Re({color:i,roughness:.85,metalness:0}),metal:i=>new Re({color:i,roughness:.28,metalness:.9}),glass:i=>new Re({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new xe({color:i})};function W_(i){let t=new me(50,32,24),e=t.getAttribute("position"),n=[],s=new It,r=new W,o=new It("#cfd8ea"),a=new It("#5b6478"),l=new It("#14161c"),h=new It("#fff2dc"),c=[new W(.6,.55,.55).normalize(),new W(-.8,.3,-.2).normalize()];for(let v=0;v<e.count;v++){r.fromBufferAttribute(e,v).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let y of c)s.lerp(h,Math.max(0,r.dot(y)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new Xt(n,3));let u=new cs,p=new ie(t,new xe({vertexColors:!0,side:Fe}));u.add(p);let g=new or(i),d=g.fromScene(u,.02);return g.dispose(),t.dispose(),p.material.dispose(),d}function bf({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=W_(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=il,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let h=l.reduce((u,p)=>Math.max(u,p.distanceTo(a)),1)*1.4+2,c=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,h*2),c.left=c.bottom=-h,c.right=c.top=h,c.near=.1,c.far=h*4,c.updateProjectionMatrix(),t.traverse(u=>{!u.isMesh||!u.material.isMeshStandardMaterial||(u.receiveShadow=!0,u.castShadow=!u.userData.backdrop&&!u.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function wf(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new Yn(s),a=new se(new Jn(1,1).rotateX(-Math.PI/2),new xe({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new Kt;return i.forEach((h,c)=>a.setMatrixAt(c,l.makeScale(h.w*e,1,h.d*e).setPosition(h.x,t,h.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var Io=50,Ef=9,Z_=1.12;he.tonemapping_pars_fragment=he.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function tc(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:h=2.2,around:c=1,watch:u=a==null,clock:p=()=>performance.now()}={}){let g=a||Mf({gpu:Sf(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),d=Oh[g],v=[],y=u,m=new Yl({antialias:d.samples>0});m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,d.ratio)),m.setClearColor(new It(t.bg)),i.appendChild(m.domElement),r&&(m.toneMapping=ms);let _=new cs;e&&(_.fog=new Vr(new It(t.bg),e[0],e[1]));let w=new un(Io,1,.1,400);_.add(new so(16777215,l?s*.35:s));let M=new io(16777215,h);n==="camera"?(M.position.set(-.5,.9,.45),w.add(M),w.add(M.target),M.target.position.set(0,0,-1),_.add(w)):(M.position.set(20,30,25),_.add(M));let T=l?bf({renderer:m,scene:_,sun:M,size:d.shadows,around:c}):null;function E(){let U=i.clientWidth||300,z=i.clientHeight||300;m.setSize(U,z),f&&(f.setPixelRatio(m.getPixelRatio()),f.setSize(U,z)),w.aspect=U/z,w.updateProjectionMatrix()}let f=null;r&&(f=new Ql(m,new Oe(1,1,{type:Ye,samples:d.samples})),f.addPass(new Kl(_,w)),f.addPass(new cr(new zt(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),f.addPass(new $l)),E();function b(U){if(g=U,d=Oh[g],m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,d.ratio)),M.shadow.map?.dispose(),M.shadow.map=null,d.shadows?M.shadow.mapSize.set(d.shadows,d.shadows):m.shadowMap.enabled&&(m.shadowMap.enabled=!1,_.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),f)for(let z of[f.renderTarget1,f.renderTarget2])z.samples=d.samples,z.dispose();E()}let C=new W,R=new W,F=new Nn,D=new W,O=new Kt,A=new W,B=1,V="",X=[0,0],G=()=>{let U=0;return _.traverse(z=>{(z.isMesh||z.isLine||z.isPoints)&&!z.userData.backdrop&&(U+=1+(z.isInstancedMesh?z.count:0)+(z.geometry&&z.geometry.attributes.position?z.geometry.attributes.position.count:0))}),U},j=o?0:.02,st=o?1:.98,rt=U=>{U.sort((ft,pt)=>ft-pt);let z=U.length;return(U[Math.floor(z*j)]+U[Math.min(z-1,Math.floor(z*st))])/2};function $(){_.updateMatrixWorld(!0);let U=[];return _.traverse(z=>{if(!(!(z.isMesh||z.isLine||z.isPoints)||z.userData.backdrop)){if(z.isInstancedMesh)for(let ft=0;ft<z.count;ft++)z.getMatrixAt(ft,O),U.push(D.setFromMatrixPosition(O).applyMatrix4(z.matrixWorld).clone());else if(F.makeEmpty().expandByObject(z),!F.isEmpty())for(let ft=0;ft<8;ft++)U.push(A.set(ft&1?F.max.x:F.min.x,ft&2?F.max.y:F.min.y,ft&4?F.max.z:F.min.z).clone())}}),U.filter(z=>Number.isFinite(z.x+z.y+z.z))}function Q({dist:U,yaw:z,pitch:ft,long:pt=!1,room:xt,fill:Mt=.92,also:wt=[],keep:Lt=[]}){let Et=$().concat(wt.map(S=>new W(S[0],S[1],S[2])));if(V=G(),X=[0,0],B=1,!Et.length)return C.set(0,0,0),0;C.set(rt(Et.map(S=>S.x)),rt(Et.map(S=>S.y)),rt(Et.map(S=>S.z)));let Dt=m.domElement.clientWidth||1,Zt=m.domElement.clientHeight||1,Ht=xt?xt.top:0,Vt=xt?xt.bottom:Zt,Wt=Math.max(.3*Zt,Vt-Ht),tt=Math.sin(z),Ut=Math.cos(z),Pt=Math.sin(ft),te=Math.cos(ft),$t=Et.concat(Lt.map(S=>new W(S[0],S[1],S[2]))).map(S=>{let k=S.x-C.x,Y=S.y-C.y,nt=S.z-C.z;return[k*tt*te+Y*Pt+nt*Ut*te,k*Ut-nt*tt,-k*tt*Pt+Y*te-nt*Ut*Pt]}),et=pt?Ef:Io,ue=Math.tan(et*Math.PI/360),ne=Math.tan(Io*Math.PI/360)/ue,ae=S=>{let k=S.slice(Et.length),Y=S.slice(0,Et.length).sort((ht,Tt)=>ht-Tt),nt=Y[Math.floor(Y.length*j)],ct=Y[Math.min(Y.length-1,Math.floor(Y.length*st))],[ut,ot]=Y[Y.length-1]-Y[0]<=(ct-nt)*Z_?[Y[0],Y[Y.length-1]]:[nt,ct];return[Math.min(ut,...k),Math.max(ot,...k)]},N=S=>{let k=S*ne,Y=[],nt=[];for(let[ct,ut,ot]of $t){let ht=k-ct;if(ht<=w.near)return null;Y.push(ut/(ht*ue*(Dt/Zt))),nt.push(ot/(ht*ue))}return{x:ae(Y),y:ae(nt)}},vt=S=>!!S&&S.x[1]-S.x[0]<=2*Mt&&S.y[1]-S.y[0]<=2*Mt*Wt/Zt,mt=0,it=1;for(;!vt(N(it))&&it<1e7;)it*=2;for(let S=0;S<30;S++){let k=(mt+it)/2;vt(N(k))?it=k:mt=k}let P=N(it);return P?(T?.cover(C,Et),B=it/U,X=[(P.x[0]+P.x[1])/2*(Dt/2),(1-(P.y[0]+P.y[1])/2)/2*Zt-(Ht+Wt/2)],(P.x[1]-P.x[0])/2*((P.y[1]-P.y[0])/2)*(Zt/Wt)):0}let J=null;return{kinds:Vh,material:(U,z)=>Vh[U](z),contact:wf,get quality(){return g},renderer:m,scene:_,camera:w,resize:E,canvas:m.domElement,fit:Q,changed:()=>G()!==V,centre:C,extent(){w.updateMatrixWorld();let U=m.domElement.clientWidth,z=m.domElement.clientHeight,ft=[],pt=[];for(let Dt of $())Dt.applyMatrix4(w.matrixWorldInverse),!(-Dt.z<=w.near)&&(Dt.applyMatrix4(w.projectionMatrix),ft.push((Dt.x+1)/2*U),pt.push((1-Dt.y)/2*z));if(!ft.length)return null;let xt=(Dt,Zt)=>(Dt.sort((Ht,Vt)=>Ht-Vt),[Dt[Math.floor(Dt.length*j)],Dt[Math.min(Dt.length-1,Math.floor(Dt.length*st))]].map(Ht=>Math.max(0,Math.min(Zt,Ht)))),[Mt,wt]=xt(ft,U),[Lt,Et]=xt(pt,z);return{left:Mt,top:Lt,right:wt,bottom:Et,width:U,height:z}},orbit(U,z,ft,pt,xt=!1){let Mt=B,wt=ft*Mt,Lt=xt?Ef:Io,Et=wt*(Math.tan(Io*Math.PI/360)/Math.tan(Lt*Math.PI/360)),Dt=Et-wt,Zt=Math.max(400,Et*3),Ht=m.domElement.clientWidth||1,Vt=m.domElement.clientHeight||1,Wt=w.view;(w.fov!==Lt||w.far!==Zt||!Wt||Wt.offsetX!==X[0]||Wt.offsetY!==X[1]||Wt.fullWidth!==Ht||Wt.fullHeight!==Vt)&&(w.fov=Lt,w.far=Zt,w.setViewOffset(Ht,Vt,X[0],X[1],Ht,Vt));let tt=pt?(R.set(C.x+pt.x*wt,C.y,C.z+pt.z*wt),R):C;e&&(_.fog.near=e[0]*Mt+Dt,_.fog.far=e[1]*Mt+Dt),w.position.set(tt.x+Math.sin(U)*Math.cos(z)*Et,tt.y+Math.sin(z)*Et,tt.z+Math.cos(U)*Math.cos(z)*Et),w.lookAt(tt),J&&J.position.copy(w.position),w.updateMatrixWorld()},sky({top:U,haze:z,stars:ft=0,starColor:pt="#ffffff"}){J&&(_.remove(J),J.traverse(Ht=>{Ht.geometry&&(Ht.geometry.dispose(),Ht.material.dispose())}));let xt=300,Mt=new me(xt,24,16),wt=Mt.getAttribute("position"),Lt=[],Et=new It(z),Dt=new It(U),Zt=new It;for(let Ht=0;Ht<wt.count;Ht++){let Vt=Math.max(0,Math.min(1,wt.getY(Ht)/xt/.5));Zt.copy(Et).lerp(Dt,Vt*Vt*(3-2*Vt)),Lt.push(Zt.r,Zt.g,Zt.b)}if(Mt.setAttribute("color",new Xt(Lt,3)),J=new ie(Mt,new xe({vertexColors:!0,side:Fe,fog:!1,depthTest:!1,depthWrite:!1})),J.renderOrder=-10,J.frustumCulled=!1,J.userData.backdrop=!0,ft>0){let Ht=[];for(let Wt=0;Wt<ft;Wt++){let tt=Wt*2654435761%6283/1e3,Ut=.12+Wt*40503%1e3/1e3*.85,Pt=Math.sqrt(1-Ut*Ut);Ht.push(Math.cos(tt)*Pt*xt*.98,Ut*xt*.98,Math.sin(tt)*Pt*xt*.98)}let Vt=new hs(new de().setAttribute("position",new Xt(Ht,3)),new Wi({color:pt,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Vt.renderOrder=-9,Vt.frustumCulled=!1,Vt.userData.backdrop=!0,J.add(Vt)}_.add(J),J.position.copy(w.position),m.setClearColor(Et),e&&_.fog.color.copy(Et)},render(){let U=y&&g!=="plain",z=U?p():0;if(f&&_.children.some(pt=>pt.isMesh||pt.isPoints||pt.isLine||pt.isGroup)?f.render():m.render(_,w),!U||(m.getContext().finish(),v.push(p()-z),v.length<20))return;let ft=vf(g,v);ft===g?y=!1:(v.length=0,b(ft),this.render())},cost(){let U=m.info;U.autoReset=!1,U.reset();let z=performance.now();this.render(),m.getContext().finish();let ft={calls:U.render.calls,triangles:U.render.triangles,ms:performance.now()-z};return U.autoReset=!0,ft},snapshot(){return this.render(),m.domElement.toDataURL("image/png")},dispose(){_.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose(),U.isInstancedMesh&&U.dispose()}),f&&f.dispose(),T?.dispose(),m.dispose(),m.domElement.remove()}}}function Tf(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:u}){let p=i.canvas,g={yaw:t,pitch:e,dist:n,x:0,z:0},d=new Map,v=1.55,y=.75,m=l?{pitch:e,yaw:t}:{pitch:v,yaw:0},_={pitch:e},w=!1,M=!l,T=!1,E=null,f=0;p.style.touchAction="none";let b=A=>Math.max(s,Math.min(r,A)),C=A=>Math.max(o,Math.min(a,A)),R=A=>Math.max(-.7,Math.min(.7,A)),F=(A,B)=>{let V=2*Math.tan(25*Math.PI/180)/(p.clientHeight||300);g.x=R(g.x-(Math.cos(g.yaw)*A+Math.sin(g.yaw)*B)*V),g.z=R(g.z+(Math.sin(g.yaw)*A-Math.cos(g.yaw)*B)*V)},D=()=>{let[A,B]=[...d.values()];return Math.hypot(A.x-B.x,A.y-B.y)},O={pointerdown(A){d.set(A.pointerId,{x:A.clientX,y:A.clientY});try{p.setPointerCapture(A.pointerId)}catch{}d.size===1?(T=!1,E={x:A.clientX,y:A.clientY}):(T=!0,f=D())},pointermove(A){let B=d.get(A.pointerId);if(!B){A.pointerType==="mouse"&&u&&u(A.clientX,A.clientY);return}let V=A.clientX-B.x,X=A.clientY-B.y;if(B.x=A.clientX,B.y=A.clientY,d.size===2){let G=D();f>0&&G>0&&(g.dist=b(g.dist*f/G),w=!0,h()),f=G;return}!T&&Math.abs(A.clientX-E.x)+Math.abs(A.clientY-E.y)>4&&(T=!0),T&&(w=!0,M?(g.yaw-=V*.008,g.pitch=C(g.pitch+X*.008)):F(V,X),h())},pointerup(A){d.delete(A.pointerId)&&!T&&!d.size&&c&&c(A.clientX,A.clientY)},pointercancel(A){d.delete(A.pointerId)},wheel(A){A.preventDefault(),w=!0,g.dist=b(g.dist*(1+Math.sign(A.deltaY)*.08)),h()}};for(let[A,B]of Object.entries(O))p.addEventListener(A,B,{passive:A!=="wheel"});return{get yaw(){return g.yaw},get pitch(){return g.pitch},get dist(){return g.dist},get x(){return g.x},get z(){return g.z},rest:()=>M?{yaw:t,pitch:l?C(y):_.pitch,long:!1}:{...m,long:!l},open(A){_.pitch=A==null?e:C(A),!w&&M&&!l&&(g.pitch=_.pitch)},set(A){Object.assign(g,A),g.dist=b(g.dist),g.pitch=M?C(g.pitch):m.pitch,g.x=R(g.x),g.z=R(g.z),h()},get tilted(){return M},tilt(A=!M){return M=!!A,M?l?g.pitch=C(y):(w=!1,Object.assign(g,{yaw:t,pitch:_.pitch,x:0,z:0})):Object.assign(g,m),h(),M},apply(){i.orbit(g.yaw,g.pitch,g.dist,g,!l&&!M)},dispose(){for(let[A,B]of Object.entries(O))p.removeEventListener(A,B)}}}var Po=new W;function hr(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;Po.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-Po.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return Po.applyMatrix4(e.projectionMatrix),{x:(Po.x+1)/2*n,y:(1-Po.y)/2*s,depth:r,px:o/r}}function Af(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let u of t){let p=hr(i,u.at);if(!p)continue;let g=Math.hypot(p.x-e,p.y-n),d=u.r*p.px;g<=d&&u.under?p.depth<l&&(l=p.depth,a=u.key):g<=d?p.depth<o&&(o=p.depth,r=u.key):g-d<=s&&g-d<c&&(c=g-d,h=u.key)}return r||a||h}var Uo=(i,t)=>(Object.assign(i.style,t),i),Y_=30,X_=7,J_=4,j_=500;function zh(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(D,O,A)=>{let B=document.createElement(D);return Uo(B,O),(A||r).appendChild(B),B},r=Uo(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let u=s("div",{position:"absolute",inset:"0"});u.className="vgv-labels";let p=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});p.className="vgv-rings";let g=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});g.className="vgv-controls";let d=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});d.className="vgv-tip",r.appendChild(h);let v=40,y=24;function m(D,{label:O,title:A,run:B,off:V},X){let G=s("button",Object.assign({pointerEvents:V?"none":"auto",cursor:"pointer",minHeight:v+"px",height:"auto",minWidth:v+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:V?"0.35":"1",lineHeight:"1.2"},X||{}),D);return G.type="button",G.textContent=O,G.disabled=!!V,A&&(G.title=A,G.setAttribute("aria-label",A)),G.addEventListener("click",j=>{j.stopPropagation(),B()}),G}let _=D=>{let O=D.canvas.getBoundingClientRect(),A=r.getBoundingClientRect();return{x:O.left-A.left,y:O.top-A.top}},w=null,M=[],T=null,E=!1,f={},b=null,C=[],R=()=>{let D=l.querySelector(".vgv-mark");if(D&&D.remove(),!b)return;let O=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);O.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},O),O.append(b)},F=()=>{if(h.style.display=T&&E?"flex":"none",h.replaceChildren(),!(!T||!E)){if(T.plain){let D=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);D.textContent=T.plain}T.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=T.about);for(let D of T.insights||[]){let O=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},O).textContent=D.text;let A=[...D.run?[{label:D.label||"Show",title:D.title||D.label||"Show",run:D.run}]:[],...D.extra||[]];for(let B of A)m(O,B,{minHeight:v+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(D){a.textContent=D||""},explain(D){T=D||null,l.replaceChildren();for(let O of T&&T.legend||[]){let A=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:O.color,display:"inline-block",flex:"none"},A),s("span",{},A).textContent=O.text}T||(E=!1),R(),F(),this.controls(f)},card(D){E=!!D&&!!T,F(),this.controls(f)},mark(D){b=D||null,R()},rings(D,O){for(;C.length<D.length;){let G=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},p);C.push(G)}let A=_(O),B=D.length>Y_,V=i.clientWidth<j_?J_:X_,X=l.querySelector(".vgv-mark i");X&&(X.style.background=B?t.warn:""),C.forEach((G,j)=>{let st=D[j],rt=st&&hr(O,st.at);if(!rt){G.style.display="none";return}rt.x+=A.x,rt.y+=A.y;let $=Math.max(4,Math.min(24,st.r*rt.px))+4,Q=B?V:2*$+(st.n>1?8:0);B&&(rt.x+=($-4)*.7,rt.y-=($-4)*.7),Uo(G,{display:"",width:Q+"px",height:Q+"px",border:`2px solid ${t.warn}`,background:B?t.warn:"",boxShadow:st.n>1&&!B?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(rt.x-Q/2)}px, ${Math.round(rt.y-Q/2)}px)`})})},controls(D={}){f=D;let{at:O="bottom",lines:A=[],buttons:B=[]}=D,V=T&&O==="bottom"?[...B,{label:E?"Close":"Insights",title:E?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{E=!E,F(),this.controls(f)}}]:B;if(g.replaceChildren(),Uo(g,O==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),A.forEach((X,G)=>{s("div",{textAlign:"center",textShadow:e,color:G||O!=="centre"?t.muted:t.fg,fontWeight:G||O!=="centre"?"400":"600",fontSize:G||O!=="centre"?"13px":"14px"},g).textContent=X}),V.length){let X=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},g);V.forEach(G=>m(X,G,G.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(D,O){c.replaceChildren(),c.style.display=D?"flex":"none",D&&m(c,{label:`${D}  \u2715`,title:`${D}. Clear`,run:O},{borderRadius:"18px",fontWeight:"400"})},labels(D){u.replaceChildren(),M=D.map(O=>{let A={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:O.color||t.fg,textShadow:e,font:`${O.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},B=O.run?m(u,{label:O.text,title:O.title,run:O.run},Object.assign(A,{minHeight:y+"px",minWidth:y+"px",padding:"3px 5px",border:"none",background:n})):s("div",A,u);return O.run||(B.textContent=O.text),{l:O,n:B,w:B.offsetWidth,h:B.offsetHeight}})},tip(D,O,A){d.style.display=D?"block":"none",D&&(d.textContent=D,Uo(d,{left:Math.max(4,Math.min(r.clientWidth-264,O+14))+"px",top:Math.max(4,A+16)+"px"}))},room(D){let O=_(D),A=D.canvas.clientHeight,B=g.firstElementChild,V=B&&f.at!=="centre"?g.offsetTop+B.offsetTop-O.y:A;return{top:Math.max(0,o.offsetTop+o.offsetHeight-O.y),bottom:Math.min(A,V)}},under(D){w=D},place(D){let O=r.clientWidth,A=r.clientHeight,B=[],V=_(D);for(let{l:X,n:G,w:j,h:st}of M){let rt=hr(D,X.at);rt&&(rt.x+=V.x,rt.y+=V.y);let $=!!rt&&rt.x>-j&&rt.x<O+j&&rt.y>-st&&rt.y<A+st,Q=0,J=0;if($){Q=Math.max(6,Math.min(O-j-6,X.side==="right"?rt.x+(X.dx||0):rt.x-j/2)),J=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(A-110,rt.y+(X.dy||0)-st/2));let U=()=>B.find(z=>Q<z[0]+z[2]&&Q+j>z[0]&&J<z[1]+z[3]&&J+st>z[1]);for(let z=0,ft=U();X.stack&&ft&&z<3;z++,ft=U())J=ft[1]+ft[3]+2;$=!U()}G.style.display=$?"":"none",$&&(G.style.transform=`translate(${Math.round(Q)}px, ${Math.round(J)}px)`,B.push([Q,J,j,st])),X.run&&(G.style.pointerEvents=$&&w&&w.x+V.x>=Q&&w.x+V.x<=Q+j&&w.y+V.y>=J&&w.y+V.y<=J+st?"none":"auto")}},dispose(){r.remove()}}}function Ki(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function q_(i,t,e){let n=zh(i,e.theme),s=e.onAction||(()=>{}),r=Ki(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function Rf(i,t,e){let n;try{n=tc(i,e.theme,typeof t.stage=="function"?t.stage(e.inputs):t.stage)}catch(C){return console.warn("vault-graph-views: no 3D graphics:",C.message),q_(i,t,e)}let s=zh(i,e.theme),r=0,o=!1,a=null,l=new Map,h=!1,c=0,u=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{h=!0}),n.canvas.addEventListener("pointerleave",()=>{h=!1});let p=()=>s.rings(l.size?E.targets().filter(C=>C.key.kind==="note"&&l.has(C.key.id)).map(C=>({at:C.at,r:C.r,n:l.get(C.key.id)})):[],n),g=null,d=()=>{let C=s.room(n);return!g||Math.abs(C.top-g.top)>12||Math.abs(C.bottom-g.bottom)>12},v=()=>{(n.changed()||d())&&b(),M.apply(),E.frame&&E.frame(),s.place(n),p()},y=()=>{if(r=0,!o){if(u){let C=performance.now(),R=Math.min(.1,(C-c)/1e3);c=C,E.tick&&E.tick(C/1e3,R),t.drift&&!h&&M.tilted&&M.set({yaw:M.yaw+R*t.drift})}v(),n.render(),u&&m()}},m=()=>{!r&&!o&&(r=requestAnimationFrame(y))},_=(C,R)=>{let F=n.canvas.getBoundingClientRect();return M.apply(),Af(n,E.targets(),C-F.left,R-F.top)},w=()=>{s.tip(null),s.under(null),a=null},M=Tf(n,{...t.home,onChange:m,onClick(C,R){let F=_(C,R);F&&(E.click(F),w(),m())},onHover(C,R){let F=_(C,R),D=n.canvas.getBoundingClientRect();n.canvas.style.cursor=F?"pointer":"",s.tip(F&&F.tip?F.tip:null,C-D.left,R-D.top),s.under(F?{x:C-D.left,y:R-D.top}:null),m(),(F&&F.kind+F.id)!==(a&&a.kind+a.id)&&(a=F,E.hover&&(E.hover(F),m()))}}),T=()=>{M.tilt(),E.relabel&&E.relabel(),b(),e.onTilt&&e.onTilt(M.tilted)},E=t.build({stage:n,frame:s,orbit:M,invalidate:m,lift:T,...e}),f=C=>n.fit({...C,dist:t.home&&t.home.dist||48,room:s.room(n),fill:t.home&&t.home.fill,also:E.framing&&E.framing(),keep:E.keep&&E.keep()}),b=()=>{M.open(null);let C=M.rest();if(M.tilted&&!C.long&&(n.camera.aspect||1)<.85){let R=[0,.2,.4].map(O=>({...C,pitch:Math.min(t.home&&t.home.maxPitch||1.4,C.pitch+O)})),F=R.map(f),D=0;for(let O=1;O<F.length;O++)F[O]>F[D]*1.12&&(D=O);M.open(R[D].pitch)}f(M.rest()),g=s.room(n)};return b(),m(),{view:t.id,resize(){n.resize(),b(),m()},fits:()=>!E.fits||E.fits(n.camera.aspect||1),keyAt:_,noteAt(C,R){let F=_(C,R);return F&&F.kind==="note"?F.id:null},pageAt(C){M.apply();let R=hr(n,C),F=n.canvas.getBoundingClientRect();return R&&{x:R.x+F.left,y:R.y+F.top}},mark(C,R){l=C instanceof Map?C:new Map(Object.entries(C||{})),s.mark(l.size?R||"needs attention":null),m()},update(C){E.update(C||{}),w(),b(),m()},stat:()=>E.stat(),today:()=>E.today?E.today():null,turn(C){return C&&M.set(C),{yaw:M.yaw,pitch:M.pitch,dist:M.dist}},snapshot(){return v(),n.snapshot()},extent(){return v(),n.extent()},cost(){return v(),n.cost()},tilt(C){return C!==void 0&&!!C!==M.tilted&&(M.tilt(C),E.relabel&&E.relabel(),b(),m()),M.tilted},api:E.api||{},dispose(){o=!0,cancelAnimationFrame(r),M.dispose(),E.dispose&&E.dispose(),s.dispose(),n.dispose()}}}var Cf={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var Ve=i=>!!(i.person||i.ghost||i.moc);function $e(i){let t=i.filter(s=>!Ve(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var De=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},ur=i=>{let t=Math.max(1,...i.filter(e=>!Ve(e)).map(e=>e.recent||0));return e=>Ve(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},$i=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!Ve(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var tn={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function If(i,t,e,n){let s=new Float64Array(t*12),r=(_,w)=>_[0]*w[0]+_[1]*w[1]+_[2]*w[2],o=(_,w)=>[_[1]*w[2]-_[2]*w[1],_[2]*w[0]-_[0]*w[2],_[0]*w[1]-_[1]*w[0]],a=_=>{let w=Math.hypot(_[0],_[1],_[2])||1;return[_[0]/w,_[1]/w,_[2]/w]},l=(_,w,M)=>{let T=Math.cos(M),E=Math.sin(M);return[_.map((f,b)=>T*f+E*w[b]),w.map((f,b)=>T*f-E*_[b])]},h=i.o.slice(),c=a(i.z),u=a(i.x),p=o(c,u),g=0,d=null,v=null,y=0,m=0;if(n){let _=n.pitch/(2*Math.PI*n.radius);y=1/(n.radius*(1+_*_)),m=y*_;let w=n.axis,M=r(w,c);v=a([w[0]-M*c[0],w[1]-M*c[1],w[2]-M*c[2]]),d=o(v,c)}for(let _=0;_<t;_++){let w=i.phase+_*e.turn,M=Math.cos(w),T=Math.sin(w),E=_*12;for(let f=0;f<3;f++)s[E+f]=h[f],s[E+3+f]=M*u[f]+T*p[f],s[E+6+f]=M*p[f]-T*u[f],s[E+9+f]=c[f];if(n&&g>=n.lead){let f=Math.min(1,(g-n.lead)/(n.ease||1)+1e-9),b=f*f*(3-2*f);[c,d]=l(c,d,y*b*e.rise),[d,v]=l(d,v,m*b*e.rise),c=a(c);let C=r(u,c);u=a([u[0]-C*c[0],u[1]-C*c[1],u[2]-C*c[2]]),p=o(c,u)}for(let f=0;f<3;f++)h[f]+=c[f]*e.rise;g+=e.rise}return s}var Gh=null;function No(){if(Gh)return Gh;let i=Cf,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let M=0;M<e*3;M++)n[M]=t.charCodeAt(M)*i.q+i.lo[M%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((M,T)=>M.forEach(([E,f])=>{for(let b=0;b<f;b++,l++)s[l]=T+1,r[l]=E})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let M=0;M<e;M++)i.flank.forEach(([T,E],f)=>{(s[M]===2&&r[M]===T||s[M]===3&&r[M]===E)&&(o[M]=f)});let h=12,c=new Map,u=M=>`${Math.floor(n[M*3]/h)},${Math.floor(n[M*3+1]/h)},${Math.floor(n[M*3+2]/h)}`,p=new Uint16Array(e);for(let M=0;M<e;M++){let T=u(M);c.has(T)||c.set(T,[]),c.get(T).push(M)}for(let M=0;M<e;M++){let T=n[M*3],E=n[M*3+1],f=n[M*3+2],b=Math.floor(T/h),C=Math.floor(E/h),R=Math.floor(f/h),F=0;for(let D=-1;D<=1;D++)for(let O=-1;O<=1;O++)for(let A=-1;A<=1;A++)for(let B of c.get(`${b+D},${C+O},${R+A}`)||[]){let V=n[B*3]-T,X=n[B*3+1]-E,G=n[B*3+2]-f;V*V+X*X+G*G<h*h&&F++}p[M]=F}let g=Array.from(p).sort((M,T)=>M-T),d=g[Math.floor(e*.08)],v=g[Math.floor(e*.97)];for(let M=0;M<e;M++)a[M]=1-.72*Math.max(0,Math.min(1,(p[M]-d)/Math.max(1,v-d)));let y=M=>{let T=[0,0,0],E=0;for(let f=0;f<e;f++)M(f)&&(T[0]+=n[f*3],T[1]+=n[f*3+1],T[2]+=n[f*3+2],E++);return T.map(f=>f/(E||1))},m=(M,T)=>{let E=-1,f=-1/0;for(let b=0;b<e;b++)if(M(b)){let C=T(b);C>f&&(f=C,E=b)}return[n[E*3],n[E*3+1],n[E*3+2]]},_=i.pair.map(([M,T,E,f,b])=>({x:M,y:T,z:E,strand:f,base:b,r:tn.ATOM})),w=[];for(let M of[0,1])for(let T of[0,1]){let E=_.filter(b=>b.strand===M&&b.base===T),f=b=>E.reduce((C,R)=>C+R[b],0)/E.length;w.push({x:f("x"),y:f("y"),z:f("z"),strand:M,base:T,r:T?3.3:3.6})}return Gh={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:_,beads:w,base:[tn.PROTEIN,tn.RNA,tn.TARGET,tn.OTHER],flankAt:i.flank.map((M,T)=>y(E=>o[E]===T)),held:y(M=>s[M]===1&&r[M]<=i.spacer+1||s[M]===2&&r[M]>30-i.spacer),labels:{protein:m(M=>s[M]===0,M=>-n[M*3+1]),rna:m(M=>s[M]===1,M=>Math.hypot(n[M*3],n[M*3+1],n[M*3+2]))}}}function Pf(i,t,e){let n=No(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(M=>!Ve(M)&&(!r||r.has(M.id))).sort((M,T)=>M.id<T.id?-1:M.id>T.id?1:0),l=new Set(a.map(M=>M.id));t&&t.notes.forEach(M=>{l.has(M.path)&&o.set(M.path,M.hits?"hit":"near")});let h=a.filter(M=>o.get(M.id)==="hit"),c=h.find(M=>M.id===e)||h[0]||null,u=c?a.indexOf(c):a.length>>1,p=a.slice(c?u+1:u),g=p.slice(0,s.flank.length).map(M=>M.id),d=p.slice(s.flank.length).map(M=>M.id),v=a.slice(0,u).reverse().map(M=>M.id),y=If(s.tails.near,d.length,s.step,{...tn.COIL,axis:tn.NEAR_AXIS}),m=If(s.tails.far,v.length,s.step,{...tn.COIL,axis:tn.FAR_AXIS}),_=new Map,w=new Map;return c&&(_.set(c.id,n.held),w.set(c.id,"held")),g.forEach((M,T)=>{_.set(M,n.flankAt[T]),w.set(M,"flank")}),[[d,y,"near"],[v,m,"far"]].forEach(([M,T,E])=>M.forEach((f,b)=>{_.set(f,[T[b*12],T[b*12+1],T[b*12+2]]),w.set(f,E)})),{pos:_,where:w,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:g,nearIds:d,farIds:v,near:y,far:m,scan:t||null}}var Q_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],bt=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,Qt=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,Kn=i=>{let[,t,e]=i.split("-");return`${Q_[+t-1]} ${+e}`},ec=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var Fo=tn.SCALE,Hh=28,K_=.3,dr=i=>[i[0]*Fo,-i[1]*Fo,-i[2]*Fo];function Wh(i,t,e){let n=new Be,s=new se(t,e,i.n),r=new Kt,o=new It;for(let a=0;a<i.n;a++){r.makeScale(tn.ATOM,tn.ATOM,tn.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],Qe).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(Fo),n.add(s),{root:n,mesh:s}}var Uf={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=No(),l=new Map(e.nodes.map($=>[$.id,$])),h=$=>l.get($)?l.get($).name:$,c=new Mn(1,1),u=new ds,{root:p,mesh:g}=Wh(a,c,u);i.scene.add(p);let d=new Kt,v=new It,y=($,Q)=>v.setRGB($[0],$[1],$[2],Qe).multiplyScalar(Q),m=null,_=null,w=[],M={atoms:0,pairs:0,fine:0,beads:0},T=n.scan||null,E=n.selected||null,f=null,b=null,C=$=>{let Q=_.hits.get($);return Q==="hit"?tn.HIT:Q==="near"?tn.NEAR:null},R=$=>b&&!b.has($)?K_:1;function F(){for(let $=0;$<a.n;$++){let Q=a.flank[$]>=0?_.flankIds[a.flank[$]]:null,J=Q?C(Q):null;g.setColorAt($,y(J||a.base[a.kind[$]],a.shade[$]*(Q?R(Q):1)))}g.instanceColor.needsUpdate=!0}function D(){m&&(p.remove(m),m.dispose());let $=[_.nearIds,_.farIds].reduce((J,U)=>J+Math.min(U.length,Hh)*a.pair.length+Math.max(0,U.length-Hh)*a.beads.length,0);m=new se(c,u,Math.max($,1)),m.count=$;let Q=0;M={atoms:a.n,pairs:_.nearIds.length+_.farIds.length,fine:0,beads:0},[[_.nearIds,_.near,!0],[_.farIds,_.far,!1]].forEach(([J,U,z])=>J.forEach((ft,pt)=>{let xt=pt<Hh,Mt=pt*12,wt=C(ft),Lt=R(ft);xt?M.fine++:M.beads++;for(let Et of xt?a.pair:a.beads){d.makeScale(Et.r,Et.r,Et.r).setPosition(U[Mt]+U[Mt+3]*Et.x+U[Mt+6]*Et.y+U[Mt+9]*Et.z,U[Mt+1]+U[Mt+4]*Et.x+U[Mt+7]*Et.y+U[Mt+10]*Et.z,U[Mt+2]+U[Mt+5]*Et.x+U[Mt+8]*Et.y+U[Mt+11]*Et.z),m.setMatrixAt(Q,d);let Dt=Et.strand===0===z?tn.OTHER:tn.TARGET;m.setColorAt(Q++,y(wt&&(Et.base||!xt)?wt:Dt,(Et.base?.78:1)*Lt))}})),M.atoms+=Q,p.add(m)}let O=()=>{if(!T)return`${bt(_.all.length,"note")} \xB7 no guide`;let $=`\u201C${T.guide}\u201D${T.where?" "+T.where:""}`,Q=[..._.hits.values()].filter(J=>J==="near").length;return _.sites.length?`${$}: exact in ${bt(_.sites.length,"note")} of ${_.all.length}${Q?` \xB7 look-alikes in ${Q}`:""}`:`${$}: no match in ${bt(_.all.length,"note")}`},A={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},B=()=>_.sites.findIndex($=>$.id===_.site);function V($){let Q=_.sites.length;Q&&(f=_.sites[(B()+$+Q)%Q].id,st(),o())}function X($){_.hits.get($)==="hit"&&(f=$,st(),o())}function G(){t.stat(O());let $=[{text:"Cas9 protein",at:dr(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:T?`RNA \xB7 ${Qt(T.guide,24)}`:"RNA",at:dr(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:dr(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:_.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!_.sites.length)return r("guide-scan");b=new Set(_.sites.map(J=>J.id)),j(),o()}}],Q=_.site||(E&&_.pos.has(E)?E:null);if(Q&&$.unshift({text:Qt(h(Q),34),at:dr(_.pos.get(Q)),strong:!0,dy:30,run:()=>s(Q),title:`Open ${h(Q)}`}),t.labels($),t.chip(b?`Exact matches of \u201C${Qt(T.guide,24)}\u201D`:null,()=>{b=null,j(),o()}),!T)t.controls({lines:[`${bt(_.all.length,"note")}, a base pair each. No guide yet.`],buttons:[A]});else if(!_.sites.length)t.controls({lines:[`No \u201C${Qt(T.guide,24)}\u201D in these ${bt(_.all.length,"note")}.`],buttons:[A]});else{let J=_.sites.length===1;t.controls({lines:[`Site ${B()+1} of ${_.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:J,run:()=>V(-1)},{label:h(_.site),title:`Open ${h(_.site)}`,wide:!0,run:()=>s(_.site)},{label:"\u203A",title:"Next site",off:J,run:()=>V(1)}]})}}function j(){F(),D(),G()}function st(){_=Pf(e.nodes,T,f),b&&!_.sites.length&&(b=null),w=[];for(let[$,Q]of _.pos){let J=_.where.get($);w.push({at:dr(Q),r:(J==="held"?14:J==="flank"?6:7)*Fo,key:{kind:"note",id:$,tip:h($)}})}j()}function rt(){E&&_.hits.get(E)==="hit"&&_.site!==E?(f=E,st()):f=_.site}return st(),rt(),{targets:()=>w,click($){E=$.id,_.hits.get($.id)==="hit"?(f=$.id,st()):G(),s($.id)},update($){"scan"in $&&(T=$.scan||null,b=null),"selected"in $&&(E=$.selected||null),st(),rt()},stat:O,today(){if(!_.site)return null;let $=_.sites.length;return{text:`Cas9 is on ${h(_.site)}: site ${B()+1} of ${$} for \u201C${T.guide}\u201D`,label:$>1?"Next site":"Open it",run:()=>$>1?V(1):s(_.site)}},api:{layout:()=>_,drew:()=>M,at:$=>_.pos.has($)?dr(_.pos.get($)):null,step:V,go:X,highlighted:()=>b?[...b]:null}}}};var $_=new W(0,1,0),Zh=new W,nc=new W,Nf=new W,tM=new W,Ff=new Le,eM=new It;function _s(i,t,e,n){Zh.set(t[0],t[1],t[2]),nc.set(e[0],e[1],e[2]).sub(Zh);let s=nc.length()||1e-6;return Nf.copy(Zh).addScaledVector(nc,.5),Ff.setFromUnitVectors($_,nc.multiplyScalar(1/s)),i.compose(Nf,Ff,tM.set(n,s,n))}function In(i,t,e,n){let s=new se(i,t,Math.max(1,e.length)),r=new Kt;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,eM.set(l))}),s}var Yh=null;function nM(){if(Yh||typeof document>"u")return Yh;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Yh=new Yn(i)}function Te(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new de().setAttribute("position",new Xt(new Float32Array(Math.max(1,i)*3),3)),o=new hs(r,new Wi({color:n,size:e*2,map:nM(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:jn,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let u=t(c,l);h.setXYZ(c,u[0],u[1],u[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function Ii(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var Ce=(i,t,e)=>"#"+new It(i).lerp(new It(t),e).getHexString();var ic=18,Df=4,sc="#facc15",Lf="#7dd3fc",kf=10,iM=6,rc=34,sM=6.5,rM=2.5,Xh=12;function oM(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([m,_],w)=>{for(let M=m;M<=_&&M<t.n;M++)s[M]=w});let a=t.X.map(m=>[m[0]*ic,m[1]*ic,(m[2]||0)*ic]),l=a.map(m=>[...m]),h=[],c=e?1:0,u=e?0:1,p=e?-1:1,g=0;n.forEach((m,_)=>{let w=l.map((b,C)=>C).filter(b=>s[b]===_),M=[0,1,2].map(b=>w.reduce((C,R)=>C+a[R][b]/w.length,0)),T=sM*Math.cbrt(w.length/(t.n/n.length)),E=Math.max(0,...w.map(b=>Math.hypot(...a[b].map((C,R)=>C-M[R])))),f=[0,0,0];f[c]=p*(g+T),f[u]=(_%2?-1:1)*T*(e?1.5:.3),f[2]=(_%2?1:-1)*T*.25,g+=2*T+rM,w.forEach((b,C)=>{let R=E>1e-9?a[b].map((F,D)=>(F-M[D])*(T/E)):[Math.cos(C*2.4)*T*.6,(C/w.length-.5)*T,Math.sin(C*2.4)*T*.6];l[b]=R.map((F,D)=>F+f[D])}),h.push({c:f,r:T})});let d=t.loops.map(m=>{let _=l[m.a],w=l[m.b],M=[0,1,2].map(T=>(_[T]+w[T])/2);return M[u]+=Math.hypot(..._.map((T,E)=>T-w[E]))*(e?.28:.42),M}),v=[...l,...t.loops.map((m,_)=>d[_].map((w,M)=>(w+(l[m.a][M]+l[m.b][M])/2)/2))],y=[0,1,2].map(m=>(Math.min(...v.map(_=>_[m]))+Math.max(...v.map(_=>_[m])))/2);for(let m of[...l,...d,...h.map(_=>_.c)])for(let _=0;_<3;_++)m[_]-=y[_];i.rows.forEach((m,_)=>{for(let w of new Set(m)){let M=i.ids[w];r.has(M)||r.set(M,[]),r.get(M).push(_)}});for(let[m,_]of r){let w=h.map((F,D)=>_.filter(O=>s[O]===D).length),M=w.lastIndexOf(Math.max(...w)),T=_.filter(F=>s[F]===M),E=[0,0,0],f=De(m),b=f%628/100,C=(f>>>10)%314/100-1.57,R=ic*.07;for(let F of T)for(let D=0;D<3;D++)E[D]+=l[F][D]/T.length;o.set(m,[E[0]+Math.cos(b)*Math.cos(C)*R,E[1]+Math.sin(C)*R,E[2]+Math.sin(b)*Math.cos(C)*R])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:d}}function aM(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var Bf={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,u=r.fold,p=u.n;if(p<Df){let Z=()=>`${bt(p,"day")} of journals`;return t.stat(Z()),t.controls({at:"centre",lines:[`Genome fold needs ${Df} days of journals that name notes.`,`${bt(p,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:Z,today:()=>null,api:{empty:!0}}}let g=(i.camera.aspect||1)<1,d=oM(c,u,g),v=new Map(s.nodes.map(Z=>[Z.id,Z])),y=$e(s.nodes),m=[...d.notes.keys()].filter(Z=>v.has(Z)),_=new Map(m.map(Z=>[Z,y(v.get(Z))])),w=Z=>.12+.34*Math.sqrt(Math.max(0,_.get(Z))),M=l.palette,T=Z=>M[Z%M.length],E=new Kt,f=new It,b=Z=>(i.scene.add(Z),Z),C=g,R=new qs(d.beads.map(Z=>new W(...Z)),!1,"centripetal");R.getPointAt=(Z,St)=>R.getPoint(Z,St),R.getTangentAt=(Z,St)=>R.getTangent(Z,St);let F=(p-1)*Xh,D=10,O=new Zi(R,F,.13,D),A=[];for(let Z=0;Z<=F;Z++){let St=Math.min(Math.floor(Z/Xh),p-2),dt=d.domainOf[St],Rt=d.domainOf[St+1],Ct=Z/Xh-St;f.set(T(Ct<.5?dt:Rt)),dt!==Rt&&f.lerp(new It(l.bg),.55*Math.sin(Math.PI*Ct));for(let yt=0;yt<=D;yt++)A.push(f.r,f.g,f.b)}O.setAttribute("color",new Xt(A,3));let B=b(new ie(O,new Re({vertexColors:!0,roughness:.4,metalness:.15}))),V=b(new se(new me(1,20,14),new Re({roughness:.35,metalness:.15}),p)),X=b(new se(new me(1,16,12),new Re({roughness:.4}),Math.max(m.length,1)));X.count=m.length,X.frustumCulled=V.frustumCulled=!1;function G(Z,St){let dt=[...new Set(c.rows[Z].filter(yt=>c.rows[St].includes(yt)))].map(yt=>c.ids[yt]),Rt=ec(c.days[Z],c.days[St]),Ct=`${Kn(c.days[Z])} and ${Kn(c.days[St])}`;return{a:Z,b:St,ids:dt,apart:Rt,pair:Ct,tip:`${Ct}: ${bt(dt.length,"note")} named on both, ${bt(Rt,"day")} apart`}}let j=new xe({color:sc,transparent:!0,opacity:.8}),st=new me(.24,12,8),rt=u.loops.map((Z,St)=>{let dt=d.beads[Z.a],Rt=d.beads[Z.b],Ct=new wi(new W(...dt),new W(...d.arcs[St]),new W(...Rt)),yt=Ct.getPoint(.5),qt=b(new ie(new Zi(Ct,32,.035+.015*Math.min(4,Z.count),6),j)),Ae=b(new ie(st,j));return Ae.position.copy(yt),{...G(Z.a,Z.b),k:St,count:Z.count,arc:Ct,body:qt,dot:Ae,mid:[yt.x,yt.y,yt.z]}}),$=[...rt].sort((Z,St)=>St.count-Z.count||St.apart-Z.apart||Z.k-St.k),Q=new us(1,1.18,40),J=Z=>b(new ie(Q,new xe({color:Z,side:be,fog:!1}))),U=J(l.fg),z=J(l.accent);U.position.set(...d.beads[p-1]),U.scale.setScalar(.62);let ft=b(new on(new de,new Ze({color:l.accent,transparent:!0,opacity:.7})));ft.frustumCulled=!1;let pt=rc/p,xt=Z=>-rc/2+(Z+.5)*pt,Mt=(Z,St)=>[xt(Z),0,xt(St)],wt=aM(c.rows),Lt=wt.reduce((Z,St)=>Math.max(Z,St.count),1),Et=[...d.beads.map((Z,St)=>({i:St,j:St})),...wt.flatMap(Z=>[{i:Z.a,j:Z.b,count:Z.count},{i:Z.b,j:Z.a,count:Z.count}])],Dt=new Set(rt.map(Z=>`${Z.a}-${Z.b}`)),Zt=b(new se(new Ee(pt*.88,.1,pt*.88),new xe({fog:!1,toneMapped:!1}),Et.length));Zt.frustumCulled=!1;let Ht=[];u.domains.forEach(([Z,St],dt)=>{let Rt=xt(Z)-pt/2,Ct=xt(Math.min(St,p-1))+pt/2,yt=[Rt,.1,Rt,Ct,.1,Rt,Ct,.1,Rt,Ct,.1,Ct,Ct,.1,Ct,Rt,.1,Ct,Rt,.1,Ct,Rt,.1,Rt];Ht.push(b(new on(new de().setAttribute("position",new Xt(yt,3)),new Ze({color:T(dt),fog:!1}))))});let Vt=r.selected||null,Wt=null,tt=null,Ut=!e.tilted,Pt=[],te=()=>Wt&&d.notes.has(Wt)?Wt:Vt&&d.notes.has(Vt)?Vt:null,$t=null;function et(){let Z=te();if(tt)return rt.filter(dt=>dt.a===tt.a&&dt.b===tt.b);let St=$t===null?[]:rt.filter(dt=>dt.a===$t||dt.b===$t);return St.length?St:Z?rt.filter(dt=>dt.ids.includes(Z)):$.slice(0,kf)}let ue=7,ne=Te(ue,(Z,St)=>R.getPoint(((St*5-Z*.18)%p+p)%p/p).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ae=kf*2,N=Te(ae,(Z,St)=>{let dt=Pt.length,Rt=Z%Math.max(1,2*dt),Ct=Pt[Rt%Math.max(1,dt)];return Ct?Ct.arc.getPoint((St*.12+(Rt>=dt?.5:0)+Rt%dt*.137)%1).toArray():d.beads[p-1]},{size:4,color:sc,opacity:1}),vt=[ne,N],mt=0;for(let Z of vt)b(Z.object);i.sky({top:"#04060c",haze:"#0e121c"});let it=Z=>v.get(Z)?v.get(Z).name:Z,P=()=>`${bt(p,"day")} \xB7 ${bt(u.domains.length,"stretch","stretches")} \xB7 ${bt(u.loops.length,"loop")}`,S=$[0]||null,k=[...m].sort((Z,St)=>_.get(St)-_.get(Z)).slice(0,C?4:iM),Y=Z=>Z.filter(St=>v.has(St));function nt(){let Z=te(),St=Z?new Set(d.daysOf.get(Z)):null,dt=tt?new Set(tt.ids):null;for(let Ct=0;Ct<p;Ct++){let yt=tt&&(tt.a===Ct||tt.b===Ct),qt=yt?.55:St&&St.has(Ct)?.45:.24;E.makeScale(qt,qt,qt).setPosition(...d.beads[Ct]),V.setMatrixAt(Ct,E),V.setColorAt(Ct,f.set(T(d.domainOf[Ct])).multiplyScalar(St&&!St.has(Ct)||tt&&!yt?.35:1))}m.forEach((Ct,yt)=>{let qt=w(Ct)*(Ct===Z||dt&&dt.has(Ct)?1.35:1);E.makeScale(qt,qt,qt).setPosition(...d.notes.get(Ct)),X.setMatrixAt(yt,E),X.setColorAt(yt,f.set(M[(v.get(Ct).cluster||0)%M.length]).multiplyScalar(dt&&!dt.has(Ct)||Z&&Ct!==Z?.25:.8))});for(let Ct of[V,X])Ct.instanceMatrix.needsUpdate=!0,Ct.instanceColor&&(Ct.instanceColor.needsUpdate=!0),Ct.boundingSphere=null;let Rt=[];if(Z)for(let Ct of d.daysOf.get(Z))Rt.push(...d.notes.get(Z),...d.beads[Ct]);ft.geometry.dispose(),ft.geometry=new de().setAttribute("position",new Xt(Rt,3))}function ct(){let Z=te(),St=Z?new Set(d.daysOf.get(Z)):null;Et.forEach((dt,Rt)=>{let Ct=tt&&(dt.i===tt.a&&dt.j===tt.b||dt.i===tt.b&&dt.j===tt.a),yt=!tt&&!St?!0:Ct||St&&St.has(dt.i)&&St.has(dt.j)||tt&&dt.i===dt.j&&(dt.i===tt.a||dt.i===tt.b);dt.i===dt.j?f.set(T(d.domainOf[dt.i])):f.set(Ce(l.bg,Dt.has(`${Math.min(dt.i,dt.j)}-${Math.max(dt.i,dt.j)}`)?sc:Lf,.3+.7*(dt.count/Lt))),Ct&&f.set(l.fg),yt||f.lerp(new It(l.bg),.75),E.makeScale(1,1,1).setPosition(...Mt(dt.i,dt.j)),Zt.setMatrixAt(Rt,E),Zt.setColorAt(Rt,f)}),Zt.instanceMatrix.needsUpdate=!0,Zt.instanceColor&&(Zt.instanceColor.needsUpdate=!0),Zt.boundingSphere=null}let ut=Z=>({title:`Open the journal of ${c.days[Z]}`,run:()=>o(c.paths[Z])});function ot(){let Z=te(),St=[],dt=(Rt,Ct)=>({text:Qt(it(Rt),26),at:d.notes.get(Rt),dy:14,run:()=>at(Rt),title:`Open ${it(Rt)}`,...Ct});if(Ut){u.domains.forEach(([Ct,yt],qt)=>{yt-Ct>=3&&St.push({text:Kn(c.days[Ct]),at:[xt(Ct),0,-rc/2-1],color:T(qt)})});let Rt=tt?[tt.a,tt.b]:Z?d.daysOf.get(Z).slice(-3):[0,p-1];for(let Ct of Rt)St.push({text:Kn(c.days[Ct]),at:[-rc/2-2.6,0,xt(Ct)],strong:!!tt,...tt?ut(Ct):{}})}else{if(Z&&St.push(dt(Z,{text:Qt(it(Z),34),strong:!0,dy:-22})),tt)for(let Rt of[tt.a,tt.b])St.push({text:Kn(c.days[Rt]),at:d.beads[Rt],strong:!0,dy:-20,...ut(Rt)});tt||u.domains.forEach(([Rt,Ct],yt)=>{let qt=d.knots[yt];Ct-Rt>=3&&St.push({text:`${Kn(c.days[Rt])} \u2013 ${Kn(c.days[Math.min(Ct,p-1)])}`,at:[qt.c[0],qt.c[1]-qt.r,qt.c[2]],color:T(yt),dy:16,strong:!0})});for(let Rt of tt?Y(tt.ids).slice(0,6):Z?[]:k)Rt!==Z&&St.push(dt(Rt))}t.labels(St)}function ht(){let Z=Vt&&d.notes.has(Vt)&&v.has(Vt)?Vt:null,St={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},dt={label:"Clear",title:"Show the whole strand",run:()=>lt(null)},Rt=Ut?"A square is two days: press one":"Pick a day, a note or a loop",Ct=S?[{label:"Strongest loop",title:S.tip,run:()=>I(S)}]:[];if(tt){let yt=Y(tt.ids);Rt=yt.length?`${tt.pair} both name ${Qt(yt.map(it).join(", "),C?40:80)}`:`${tt.pair} name no note in common`,Ct=[...yt.slice(0,C?1:3).map(qt=>({label:Qt(it(qt),18),title:`Open ${it(qt)}`,run:()=>at(qt)})),...C?[]:[tt.a,tt.b].map(qt=>({label:Kn(c.days[qt]),...ut(qt)})),dt]}else if(Z){let yt=rt.filter(qt=>qt.ids.includes(Z));Rt=`${Qt(it(Z),40)} \xB7 named on ${bt(d.daysOf.get(Z).length,"day")} \xB7 in ${bt(yt.length,"loop")}`,Ct=[...yt.length?[{label:"Its strongest loop",title:yt[0].tip,run:()=>I($.find(qt=>qt.ids.includes(Z)))}]:[],dt]}t.controls({lines:[Rt],buttons:[...Ct,St]})}function Tt(){Pt=Ut?[]:et();for(let Z of rt)Z.body.visible=Z.dot.visible=Pt.includes(Z);for(let Z of[B,V,X,ft,ne.object])Z.visible=!Ut;U.visible=!Ut,N.object.visible=!Ut&&Pt.length>0,Zt.visible=Ut;for(let Z of Ht)Z.visible=Ut;z.visible=!Ut&&!!(Vt&&d.notes.has(Vt)&&v.has(Vt)),z.visible&&(z.position.set(...d.notes.get(Vt)),z.scale.setScalar(w(Vt)+.25)),Ut?ct():nt(),N.tick(mt),ot(),ht(),t.stat(P())}function I(Z){tt=Z,$t=null,Tt(),h()}function lt(Z){Vt=Z,tt=null,Tt(),h()}function at(Z){Vt=Z,tt=null,Tt(),h(),o(Z)}let _t=Z=>`${c.days[Z]} \xB7 ${bt(new Set(c.rows[Z]).size,"note")} named`,At=[...d.beads.map((Z,St)=>({at:Z,r:.4,key:{kind:"day",id:St,tip:_t(St)}})),...m.map(Z=>({at:d.notes.get(Z),r:w(Z),key:{kind:"note",id:Z,tip:it(Z)}}))],Nt=[...d.beads.map((Z,St)=>({at:Mt(St,St),r:pt*.45,key:{kind:"day",id:St,tip:_t(St)}})),...wt.flatMap(Z=>{let St=G(Z.a,Z.b).tip;return[[Z.a,Z.b],[Z.b,Z.a]].map(([dt,Rt])=>({at:Mt(dt,Rt),r:pt*.45,key:{kind:"cell",id:`${dt}-${Rt}`,tip:St}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${u.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:T(0),text:"a day; one colour a stretch"},{color:sc,text:"a loop: far-apart days, same notes"},{color:Lf,text:"grid: notes two days share"}],insights:S?[{text:`Strongest loop: ${S.pair} name the same ${bt(S.count,"note")}, ${bt(S.apart,"day")} apart.`,label:"Show it",run:()=>I(S)}]:[]}),Tt(),{targets:()=>Ut?Nt:[...At,...Pt.map(Z=>({at:Z.mid,r:.7,under:!0,key:{kind:"loop",id:Z.k,tip:Z.tip}}))],click(Z){if(Z.kind==="note")at(Z.id);else if(Z.kind==="day")o(c.paths[Z.id]);else if(Z.kind==="loop")I(rt[Z.id]);else{let[St,dt]=Z.id.split("-").map(Number),Rt=Math.min(St,dt),Ct=Math.max(St,dt);I(rt.find(yt=>yt.a===Rt&&yt.b===Ct)||G(Rt,Ct))}},hover(Z){let St=Z&&Z.kind==="note"?Z.id:null,dt=!Ut&&Z&&Z.kind==="day"?Z.id:null;Z&&Z.kind==="loop"||(St!==Wt||dt!==$t)&&(Wt=St,$t=dt,Tt())},frame(){U.quaternion.copy(i.camera.quaternion),z.quaternion.copy(i.camera.quaternion)},relabel(){Ut=!e.tilted,$t=Wt=null,Tt(),h()},update(Z){"selected"in Z&&(Vt=Z.selected||null,tt=null,Tt())},tick(Z){mt=Z;for(let St of vt)St.tick(Z)},fits:Z=>Z<1===C,stat:P,today:()=>S?{text:`Strongest loop: ${S.pair} name the same ${bt(S.count,"note")}, ${bt(S.apart,"day")} apart`,label:"Show them",run:()=>I(S)}:null,api:{layout:()=>d,loops:()=>rt.map(Z=>({a:Z.a,b:Z.b,count:Z.count,ids:Z.ids,mid:Z.mid})),drawn:()=>Pt.map(Z=>Z.k).sort((Z,St)=>Z-St),shown:()=>tt&&tt.k!==void 0?tt.k:null,pair:()=>tt?{a:tt.a,b:tt.b,ids:tt.ids}:null,cell:Mt,selected:()=>Vt,notes:()=>m,show:Z=>I(rt[Z])},dispose(){for(let Z of vt)i.scene.remove(Z.object),Z.object.geometry.dispose(),Z.object.material.dispose();j.dispose(),st.dispose(),Q.dispose()}}}};var vs=18,ts="#60a5fa",Ms="#f59e0b",Do=864e5,$n=vs*.8,lM=600,cM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],hM=140,oc={long:40,across:24,tallLong:42,tallAcross:20};function uM(i,t){let e=new Map;for(let o of i)!Ve(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/Do);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function lc(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var ac=i=>2+.45*Math.abs(i),Vf=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},zf=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function Gf(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var Hf=i=>{let t=Gf(i);return e=>(t(e)-.5)*$n*2},Wf=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function Of(i,t,e=null){let{from:n,to:s}=Vf(t),r=Hf(t),{byId:o,clusters:a}=zf(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((d,v)=>({cluster:d,angle:v*l})),c=e&&t.day.has(e)?lc(t.older,e):null,u=c&&lc(t.newer,e),p=c?r(t.day.get(e)):0,g=new Map;for(let d of t.day.keys()){let[v,y]=Wf(De(d)),m=a.indexOf(o.get(d).cluster||0)*l+(v-.5)*l*.8,_=r(t.day.get(d)),w=vs*(.25+.65*y);if(c){let M=ac(_-p);w=d===e?0:c.has(d)||u.has(d)?M*(.2+.65*y):Math.max(w,M+2+3*y)}g.set(d,[Math.cos(m)*w,_,Math.sin(m)*w])}return{pos:g,from:n,to:s,sectors:h,axis:[[0,-$n,0],[0,$n,0]]}}function dM(i,t,e){let{from:n,to:s}=Vf(t),r=Gf(t),{byId:o,clusters:a}=zf(i,t),l=e?oc.tallLong:oc.long,h=e?oc.tallAcross:oc.across,c=h/Math.max(a.length,1),u=a.map((d,v)=>({cluster:d,at:-h/2+(v+.5)*c,width:c})),p=d=>(r(d)-.5)*l,g=new Map;for(let d of t.day.keys()){let[v]=Wf(De(d)),y=u[a.indexOf(o.get(d).cluster||0)],m=p(t.day.get(d)),_=y.at+(v-.5)*y.width*.7;g.set(d,e?[_,0,m]:[m,0,_])}return{pos:g,lanes:u,long:l,across:h,from:n,to:s,timeAt:p}}function fM(i,t){let e=new Date(i*Do),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/Do<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/Do;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${cM[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var Jh=i=>new Date(i*Do).toISOString().slice(0,10),Zf={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let u=uM(s.nodes,s.links),p=[...u.day.keys()];if(p.length<2){let S=()=>bt(p.length,"dated note");return t.stat(S()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${bt(p.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:S,today:()=>null,api:{empty:!0}}}let g=new Map(s.nodes.map(S=>[S.id,S])),d=$e(s.nodes),v=S=>g.get(S).name,y=new Map((s.clusters||[]).map(S=>[S.id,S.name])),m=S=>.28+.62*Math.sqrt(Math.max(0,d(g.get(S)))),_=h.palette,w=S=>_[(g.get(S).cluster||0)%_.length],M=new Kt,T=new It,E=(S,k=i.scene)=>(k.add(S),S),f=(S,k,Y)=>new on(new de().setAttribute("position",new Xt(S,3)),new Ze({color:k,transparent:!0,opacity:Y,depthWrite:!1})),b=S=>{for(let k of[...S.children])S.remove(k),k.geometry&&k.geometry.dispose(),k.material&&k.material.dispose()},C=(i.camera.aspect||1)<1,R=dM(s.nodes,u,C),{from:F,to:D}=R,O=Hf(u),A=fM(F,D).reduceRight((S,k)=>!S.length||O(S[0].day)-O(k.day)>$n*.16?[k,...S]:S,[]),B=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),V=r.selected&&u.day.has(r.selected)?r.selected:null,X=null,G=!e.tilted,j=Of(s.nodes,u,V),st=()=>G?R.pos:j.pos,rt=new Map(p.map(S=>[S,[...st().get(S)]])),$=null,Q=new Map,J=S=>(Q.has(S)||Q.set(S,{past:lc(u.older,S),future:lc(u.newer,S)}),Q.get(S)),U=()=>V||X,z=E(new se(new me(1,20,14),new Re({roughness:.35,metalness:.15}),p.length));z.frustumCulled=!1;let ft=[];for(let[S,k]of u.older)for(let Y of k)ft.push([Y,S]);let pt=E(f(new Array(ft.length*6).fill(0),h.muted,.14));pt.frustumCulled=!1;let xt=E(new Be),Mt=E(new Be),wt=E(new Be),Lt=[],Et=null,Dt=Te(24,(S,k)=>[0,((S/24+k*.03)%1-.5)*$n*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});E(Dt.object),i.sky({top:"#03050b",haze:"#0b1020"});let Zt=A.map(()=>[0,0,0]);function Ht(){if(b(wt),G){let k=R.across/2,Y=[],nt=(ct,ut)=>C?[ut,-.4,ct]:[ct,-.4,ut];for(let ct of A){let ut=R.timeAt(ct.day);Y.push(...nt(ut,-k),...nt(ut,k))}for(let ct of R.lanes)Y.push(...nt(-R.long/2,ct.at-ct.width/2),...nt(R.long/2,ct.at-ct.width/2));Y.push(...nt(-R.long/2,k),...nt(R.long/2,k)),E(f(Y,h.muted,.22),wt);return}E(f([...j.axis[0],...j.axis[1]],h.muted,.5),wt),[-$n,...A.map(k=>O(k.day))].forEach((k,Y)=>{let nt=[],ct=vs*1.05;for(let ot=0;ot<96;ot++)nt.push(Math.cos(ot/96*Math.PI*2)*ct,k,Math.sin(ot/96*Math.PI*2)*ct);E(new Yr(new de().setAttribute("position",new Xt(nt,3)),new Ze({color:ts,transparent:!0,opacity:Y?.22:.45,depthWrite:!1})),wt);let ut=E(new ie(new bi(ct,96),new xe({color:"#16233f",transparent:!0,opacity:Y?.05:.4,side:be,depthWrite:!1})),wt);ut.rotation.x=-Math.PI/2,ut.position.y=k})}function Vt(){if(b(Mt),!V||G)return;let S=j.pos.get(V)[1],k=J(V);for(let[Y,nt,ct,ut]of[[S+$n,ts,-1,k.past.size],[$n-S,Ms,1,k.future.size]]){if(Y<.5||!ut)continue;let ot=ac(0),ht=ac(Y),Tt=E(new ie(new pe(ct>0?ht:ot,ct>0?ot:ht,Y,72,1,!0),new Re({color:nt,emissive:nt,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:be,depthWrite:!1})),Mt);Tt.position.y=S+ct*Y/2;let I=[];for(let lt=0;lt<72;lt++){let at=lt/72*Math.PI*2,_t=(lt+1)/72*Math.PI*2;for(let[At,Nt]of[[ht,S+ct*Y],[ot,S]])I.push(Math.cos(at)*At,Nt,Math.sin(at)*At,Math.cos(_t)*At,Nt,Math.sin(_t)*At);lt%6===0&&I.push(Math.cos(at)*ot,S,Math.sin(at)*ot,Math.cos(at)*ht,S+ct*Y,Math.sin(at)*ht)}E(f(I,nt,.28),Mt)}}function Wt([S,k]){let Y=new W(...rt.get(S)),nt=new W(...rt.get(k)),ct=Y.clone().add(nt).multiplyScalar(.5),ut=Y.distanceTo(nt)*.14;if(G)ct.add(C?new W(ut,0,0):new W(0,0,-ut));else{let ot=new W(ct.x,0,ct.z);ot.lengthSq()>.01&&ct.add(ot.normalize().multiplyScalar(ut))}return new wi(Y,ct,nt)}function tt(){b(xt),Et&&(Et.object.removeFromParent(),Et.object.geometry.dispose(),Et.object.material.dispose(),Et=null);let S=U(),k=S?J(S):null;if(Lt=S?ft.filter(([ot,ht])=>k.past.has(ot)&&(ht===S||k.past.has(ht))||k.future.has(ht)&&(ot===S||k.future.has(ot))):[],pt.material.opacity=S?.04:.14,!Lt.length)return;let Y=Lt.map(Wt),nt=[[],[]];Lt.forEach(([ot,ht],Tt)=>{let I=k.future.has(ht),lt=ot===S||ht===S;if(Lt.length<=hM)E(new ie(new Zi(Y[Tt],20,lt?.1:.05,6),new xe({color:I?Ms:ts,transparent:!0,opacity:lt?.95:.6})),xt);else{let at=Y[Tt].getPoints(12);for(let _t=0;_t<12;_t++)nt[I?1:0].push(...at[_t].toArray(),...at[_t+1].toArray())}}),nt.forEach((ot,ht)=>{ot.length&&E(f(ot,ht?Ms:ts,.7),xt)});let ct=Math.min(Y.length,80),ut=new W;Et=Te(ct*2,(ot,ht)=>Y[ot%ct].getPoint((ht*.25+Math.floor(ot/ct)*.5+ot%ct*.137)%1,ut).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),E(Et.object),Et.tick(0)}function Ut(){let S=U(),k=S?J(S):null;p.forEach((nt,ct)=>{let ut=!k||nt===S||k.past.has(nt)||k.future.has(nt),ot=m(nt)*(nt===S?1.4:ut?1:.6)*(G?.75:1);M.makeScale(ot,ot,ot).setPosition(...rt.get(nt)),z.setMatrixAt(ct,M),k?nt===S?T.set(h.accent):k.past.has(nt)?T.set(ts):k.future.has(nt)?T.set(Ms):T.set(w(nt)).multiplyScalar(.25):T.set(w(nt)),z.setColorAt(ct,T)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),z.boundingSphere=null;let Y=pt.geometry.attributes.position;ft.forEach(([nt,ct],ut)=>{Y.array.set(rt.get(nt),ut*6),Y.array.set(rt.get(ct),ut*6+3)}),Y.needsUpdate=!0,pt.geometry.computeBoundingSphere()}let Pt=()=>V?`${v(V)} \xB7 ${bt(J(V).past.size,"note")} in its past \xB7 ${bt(J(V).future.size,"note")} in its future`:`${bt(p.length,"dated note")} \xB7 ${bt(ft.length,"link")} \xB7 ${ec(Jh(F),Jh(D))} days`,te=S=>[...S].sort((k,Y)=>d(g.get(Y))-d(g.get(k)));function $t(){let S=U(),k=S?J(S):null,Y=[],nt=[],ct=(ut,ot)=>({text:Qt(v(ut),28),at:rt.get(ut),dy:-16,run:()=>it(ut),title:`Open ${v(ut)}`,...ot});if(S){Y.push(ct(S,{text:Qt(v(S),34),strong:!0,dy:-20}));for(let[ut,ot,ht]of[[u.older.get(S),ts,16],[u.newer.get(S),Ms,-16]])for(let Tt of te(ut).slice(0,4))Y.push(ct(Tt,{color:ot,dy:ht}));G||(k.past.size&&Y.push({text:`Rested on ${k.past.size}`,at:[0,-$n,0],dy:16,color:ts,strong:!0}),k.future.size&&Y.push({text:`Could have touched ${k.future.size}`,at:[0,$n,0],dy:-16,color:Ms,strong:!0}))}if(A.forEach((ut,ot)=>Y.push({text:ut.text,at:Zt[ot],color:h.muted,dy:G&&!C?14:0})),G)R.lanes.forEach((ut,ot)=>{let ht=-R.long/2-.6,Tt=ut.at;nt.push({text:Qt(y.get(ut.cluster)||"No topic",C?12:22),at:C?[Tt,0,ht]:[ht,0,Tt-ut.width*.32],color:_[ut.cluster%_.length],...C?{dy:-(ot%3)*22}:{side:"right",dx:12}})});else if(!S)for(let ut of j.sectors.slice(0,6))Y.push({text:Qt(y.get(ut.cluster)||"No topic",20),at:[Math.cos(ut.angle)*vs*.95,$n+3,Math.sin(ut.angle)*vs*.95],color:_[ut.cluster%_.length]});if(!S)for(let ut of te(p).slice(0,4))Y.push(ct(ut));Y.splice(S?1:Y.length,0,...nt),t.labels(Y)}function et(){A.forEach((S,k)=>{let Y=Zt[k];if(G){let nt=R.timeAt(S.day),ct=-R.across/2-.7;Y.splice(0,3,...C?[R.across/2+.6,0,nt]:[nt,0,-ct])}else Y.splice(0,3,-Math.cos(e.yaw)*vs*1.1,O(S.day),Math.sin(e.yaw)*vs*1.1)})}function ue(){let S=V,k=(ut,ot)=>[...ut].sort((ht,Tt)=>ot*(u.day.get(ht)-u.day.get(Tt)))[0],Y=S&&k(u.older.get(S),-1),nt=S&&k(u.newer.get(S),1),ct=ne();t.controls({lines:S?[`${Qt(v(S),40)} \xB7 ${Kn(Jh(u.day.get(S)))}`]:["Pick a note to open its cones"],buttons:[...Y?[{label:"Earlier",title:`Step back to ${v(Y)}`,run:()=>it(Y)}]:[],...nt?[{label:"Later",title:`Step on to ${v(nt)}`,run:()=>it(nt)}]:[],...S?[{label:"Clear",title:"Show every note",run:()=>mt(null)}]:ct?[{label:"Furthest reach",title:`Show ${v(ct)}`,run:()=>it(ct)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let ne=()=>{let S=p.reduce((k,Y)=>k&&J(k).future.size>=J(Y).future.size?k:Y,null);return S&&J(S).future.size?S:null};function ae(){tt(),Ut(),$t(),t.stat(Pt()),ue()}function N(){j=Of(s.nodes,u,V),$={start:performance.now(),from:new Map(p.map(S=>[S,[...rt.get(S)]]))},Dt.object.visible=!G,Vt(),c()}function vt(){if(!$)return;let S=B?1:Math.min(1,(performance.now()-$.start)/lM),k=S*S*(3-2*S),Y=st();for(let nt of p){let ct=$.from.get(nt),ut=Y.get(nt),ot=rt.get(nt);for(let ht=0;ht<3;ht++)ot[ht]=ct[ht]+(ut[ht]-ct[ht])*k}S>=1&&($=null),tt(),Ut(),$&&c()}function mt(S){V=S&&u.day.has(S)?S:null,X=null,N(),ae()}function it(S){mt(S),a(S)}let P=ne();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:ts,text:"what it rested on"},{color:Ms,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:P?[{text:`${Qt(v(P),40)} reaches the most: ${bt(J(P).future.size,"note")} in its future.`,label:"Show it",run:()=>it(P)}]:[]}),b(Mt),Ht(),Vt(),et(),Dt.object.visible=!G,ae(),{targets:()=>p.map(S=>({at:rt.get(S),r:m(S),key:{kind:"note",id:S,tip:`${v(S)} \xB7 ${g.get(S).born}`}})),tick(S){Dt.tick(S),Et&&Et.tick(S)},frame(){vt(),et()},click(S){S.kind==="note"&&it(S.id)},hover(S){let k=S&&S.kind==="note"?S.id:null;k!==X&&(X=k,V||(tt(),Ut(),$t()))},update(S){"selected"in S&&S.selected!==V&&mt(S.selected)},relabel(){G=!e.tilted,Ht(),N(),et(),ae()},fits:S=>S<1===C,keep:()=>G&&C?[[0,0,-R.long/2-R.long*.13]]:[],stat:Pt,today:()=>{let S=ne();return S?{text:`${v(S)} reaches the most: ${bt(J(S).future.size,"note")} in its future`,label:"Show it",run:()=>{mt(S),c()}}:null},api:{layout:()=>j,graph:()=>u,cones:S=>J(S),selected:()=>V,notes:()=>p,pos:()=>Object.fromEntries(rt),settled:()=>!$,lit:()=>V?Lt.length:0,walls:()=>Mt.children.filter(S=>S.isMesh).length,curves:()=>xt.children.length,coneRadius:ac},dispose(){b(xt),b(Mt),b(wt)}}}};function Lo(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!Ve(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function fr(i,t,{max:e=120,hubs:n=0}={}){let s=$e(i),{own:r,adj:o}=Lo(i,t,{hubs:!!n}),a=new Set,l=[];for(let v of[...o.keys()].sort()){if(a.has(v)||!o.get(v).size)continue;let y=[v];a.add(v);for(let m=0;m<y.length;m++)for(let _ of o.get(y[m]))a.has(_)||(a.add(_),y.push(_));y.length>l.length&&(l=y)}let h=(v,y)=>s(r.get(y))-s(r.get(v))||(v<y?-1:1),c=v=>!!r.get(v).moc,p=[...l.filter(c).sort((v,y)=>o.get(y).size-o.get(v).size||(v<y?-1:1)).slice(0,n),...l.filter(v=>!c(v)).sort(h)].slice(0,e),g=new Map(p.map((v,y)=>[v,y])),d=[];for(let v of p)for(let y of o.get(v))g.has(y)&&g.get(v)<g.get(y)&&d.push([g.get(v),g.get(y)]);return{ids:p,bars:d,own:r,imp:s}}function pr(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=De(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let u=r[h][0]-r[c][0],p=r[h][1]-r[c][1],g=6/(u*u+p*p+.01);a[h][0]+=u*g,a[h][1]+=p*g,a[c][0]-=u*g,a[c][1]-=p*g}for(let[h,c]of t){let u=r[c][0]-r[h][0],p=r[c][1]-r[h][1],g=Math.hypot(u,p)||1e-6,d=(g-n)*.08;a[h][0]+=u*d,a[h][1]+=p*d,a[c][0]-=u*d,a[c][1]-=p*d}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,u=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*u,r[h][1]+=a[h][1]*u}}return r}function pM(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let u=(s[c][c]-s[h][h])/(2*s[h][c]),p=Math.sign(u||1)/(Math.abs(u)+Math.sqrt(u*u+1)),g=1/Math.sqrt(p*p+1),d=p*g;for(let v=0;v<n;v++){let y=s[v][h],m=s[v][c];s[v][h]=g*y-d*m,s[v][c]=d*y+g*m}for(let v=0;v<n;v++){let y=s[h][v],m=s[c][v];s[h][v]=g*y-d*m,s[c][v]=d*y+g*m}for(let v=0;v<n;v++){let y=r[v][h],m=r[v][c];r[v][h]=g*y-d*m,r[v][c]=d*y+g*m}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function mM(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function gM(i,t){let{values:e,vectors:n}=pM(mM(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var Yf=.05,Ss=(i,t=Yf)=>i>t?1:i<-t?-1:0;function jh(i,t=Yf){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][Ss(r,t)+1].push(o)),{up:e,down:n,rest:s}}function Xf(i,t,{max:e=100}={}){let{ids:n,bars:s}=fr(i,t,{max:e});return{ids:n,bars:s,pos:pr(n,s),modes:n.length>=3?gM(n.length,s):[]}}var Jf=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function jf({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=Jf(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${bt(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let u=h.map((p,g)=>[p,g]).filter(([p,g])=>p===1&&!e.includes(g)).length;return u&&c.push({text:`${bt(u,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function qf({bars:i,vector:t,freq:e,k:n,count:s},r){let o=d=>Ss(t[d]),a=t.filter((d,v)=>o(v)>0).length,l=t.filter((d,v)=>o(v)<0).length,h=i.filter(([d,v])=>o(d)*o(v)<0).length,c=t.indexOf(Math.max(...t)),u=t.indexOf(Math.min(...t)),p=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${bt(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==u&&p.push({text:`${r(c)} and ${r(u)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let g=t.filter((d,v)=>o(v)===0).length;return g&&p.push({text:`${bt(g,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:p,freq:e,count:s}}function Qf({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([u,p],g)=>{e[g]&&(o[u]++,o[p]++)});let a=s.filter(u=>!o[u]&&!n.includes(u)),l=Jf(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${bt(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${bt(a.length,"note")} are off the backbone. ${r(a[0])} has ${bt(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function Kf({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let M of e)l[M]=0;let h=t.map(([M,T])=>{let E=[0,1,2].map(b=>i[T][b]-i[M][b]),f=Math.hypot(...E)||1e-9;return{L:f,c:E.map(b=>b/f)}}),c=o,u=M=>{let T=new Float64Array(3*a);t.forEach(([E,f],b)=>{let{L:C,c:R}=h[b],F=0;for(let D=0;D<3;D++)F+=R[D]*(M[3*f+D]-M[3*E+D]);F/=C;for(let D=0;D<3;D++)T[3*f+D]+=R[D]*F,T[3*E+D]-=R[D]*F});for(let E=0;E<a;E++)for(let f=0;f<3;f++)T[3*E+f]=l[E]?T[3*E+f]+c*M[3*E+f]:0;return T},p=new Float64Array(3*a),g=0;for(let M=0;M<a;M++)if(l[M]&&n[M])for(let T=0;T<3;T++)p[3*M+T]=n[M][T],g+=p[3*M+T]**2;let d=new Float64Array(3*a),v=Float64Array.from(p),y=Float64Array.from(p),m=v.reduce((M,T)=>M+T*T,0);for(let M=0;M<s&&m>r*Math.max(g,1e-30);M++){let T=u(y),E=0;for(let R=0;R<y.length;R++)E+=y[R]*T[R];if(E<=0)break;let f=m/E,b=0;for(let R=0;R<d.length;R++)d[R]+=f*y[R],v[R]-=f*T[R],b+=v[R]*v[R];let C=b/m;m=b;for(let R=0;R<y.length;R++)y[R]=v[R]+C*y[R]}let _=Array.from({length:a},(M,T)=>[d[3*T],d[3*T+1],d[3*T+2]]),w=t.map(([M,T],E)=>{let{L:f,c:b}=h[E],C=0;for(let R=0;R<3;R++)C+=b[R]*(_[T][R]-_[M][R]);return C/f});return{u:_,force:w,residual:g?Math.sqrt(m/g):0}}function $f(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=fr(i,t,{max:e}),l=s.length,h=pr(s,r),c=Math.max(1e-9,...s.map(y=>a(o.get(y)))),u=10,p=s.map((y,m)=>[h[m][0],(.5-a(o.get(y))/c)*2*u,h[m][1]]),g=Math.min(l,Math.max(3,Math.round(l*n))),d=[...Array(g).keys()],v=s.map(y=>(o.get(y).tasks||0)+.1);return{ids:s,pos:p,bars:r,fixed:d,loads:v.map(y=>[0,-y,0]),weight:v,ground:d.map(y=>s[y])}}function tp(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var xM=.01,ep="#60a5fa",qh="#f87171",np="#f59e0b",ip={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=$f(e.nodes,e.links);if(l.ids.length<4){let U=()=>bt(l.ids.length,"linked note");return t.stat(U()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${bt(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:U,today:()=>null,api:{empty:!0}}}let h=Kf(l,{sway:xM}),c=tp(l,h),u=new Map(e.nodes.map(U=>[U.id,U])),p=$e(e.nodes),g=l.ids.length,d=U=>u.get(l.ids[U]).name,v=new Map(l.ids.map((U,z)=>[U,z])),y=U=>.3+.55*Math.sqrt(Math.max(0,p(u.get(l.ids[U])))),m=Math.max(...c.carry,1e-9),_=o.palette,w=new Kt,M=new Le,T=new It,E=new W(0,1,0),f=U=>(i.scene.add(U),U),b=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let C=[!1,!0].map(U=>{let z=[];l.bars.forEach(([xt,Mt],wt)=>{if(h.force[wt]<0!==U)return;let Lt=Math.min(6,Math.round(1+5*c.carry[wt]/m));for(let Et=0;Et<Lt;Et++)z.push({i:xt,j:Mt,phase:(wt*.618+Et/Lt)%1,dir:U?-1:1})});let ft=(xt,Mt)=>{let wt=z[xt],Lt=((wt.phase+wt.dir*Mt*.12)%1+1)%1,Et=l.pos[wt.i],Dt=l.pos[wt.j];return[Et[0]+(Dt[0]-Et[0])*Lt,Et[1]+(Dt[1]-Et[1])*Lt,Et[2]+(Dt[2]-Et[2])*Lt]},pt=Te(z.length,ft,{color:U?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return f(pt.object),pt}),R=f(new se(new me(1,16,12),new Re({roughness:.45}),g)),F=f(new se(new pe(1,1,1,8,1),new Re({roughness:.6}),Math.max(l.bars.length,1))),D=U=>.03+.17*Math.sqrt(c.carry[U]/m),O=n.selected&&v.has(n.selected)?v.get(n.selected):null,A=null,B=null,V=U=>l.bars.map((z,ft)=>z[0]===U||z[1]===U?ft:-1).filter(z=>z>=0),X=U=>h.force[U]<0?"pushed":"pulled",G=U=>c.carry[U].toFixed(c.carry[U]<10?2:1),j=()=>{if(A!=null)return`${d(l.bars[A][0])} \u2013 ${d(l.bars[A][1])} \xB7 ${X(A)} with ${G(A)}`;let U=B??O;if(U!=null){let z=V(U),ft=z.reduce((pt,xt)=>pt+c.carry[xt],0);return`${d(U)} \xB7 ${b.has(U)?"ground":`sags ${c.sag[U].toFixed(2)}`} \xB7 ${bt(z.length,"bar")} carrying ${ft.toFixed(1)}`}return`${bt(g,"note")} \xB7 ${bt(l.bars.length,"bar")} \xB7 ${bt(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((z,ft)=>z+ft,0).toFixed(1)}`};function st(){let U=B??O,z=new Set(U!=null?V(U):A!=null?[A]:[]),ft=new Set(A!=null?l.bars[A]:[]);for(let Mt=0;Mt<g;Mt++){let wt=y(Mt)*(Mt===U?1.4:1);w.makeScale(wt,wt,wt).setPosition(...l.pos[Mt]),R.setMatrixAt(Mt,w);let Lt=(U!=null||A!=null)&&Mt!==U&&!ft.has(Mt)&&!V(Mt).some(Et=>z.has(Et));T.set(b.has(Mt)?np:_[(u.get(l.ids[Mt]).cluster||0)%_.length]),Mt===U&&T.set(o.fg),Lt&&T.multiplyScalar(.25),R.setColorAt(Mt,T)}l.bars.forEach(([Mt,wt],Lt)=>{let Et=new W(...l.pos[Mt]),Dt=new W(...l.pos[wt]),Zt=Dt.clone().sub(Et),Ht=Zt.length()||1e-6,Vt=D(Lt)*(z.has(Lt)?1.6:1);M.setFromUnitVectors(E,Zt.normalize()),w.compose(Et.add(Dt).multiplyScalar(.5),M,new W(Vt,Ht,Vt)),F.setMatrixAt(Lt,w),T.set(h.force[Lt]<0?qh:ep),(U!=null||A!=null)&&!z.has(Lt)&&T.multiplyScalar(.25),F.setColorAt(Lt,T)});for(let Mt of[R,F])Mt.instanceMatrix.needsUpdate=!0,Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0);let pt=[],xt=(Mt,wt,Lt)=>pt.push({text:Qt(wt,34),at:l.pos[Mt],dy:-14,color:Lt});if(U!=null)pt.push({text:Qt(d(U),34),at:l.pos[U],strong:!0,dy:-18,run:()=>rt(U),title:`Open ${d(U)}`});else if(A==null){if(c.sag[c.sagging]>0&&xt(c.sagging,`${d(c.sagging)} sags most`,o.fg),c.weakest>=0){let[Mt,wt]=l.bars[c.weakest];xt(c.sag[Mt]>=c.sag[wt]?Mt:wt,"closest to buckling",qh)}}else for(let Mt of l.bars[A])xt(Mt,d(Mt),o.fg);t.labels(pt),t.stat(j())}function rt(U){O=U,A=null,st(),a(),s(l.ids[U])}let $=U=>[0,1,2].map(z=>(l.pos[l.bars[U][0]][z]+l.pos[l.bars[U][1]][z])/2),Q=[...l.ids.map((U,z)=>({at:l.pos[z],r:y(z),key:{kind:"note",id:U,tip:`${d(z)} \xB7 ${b.has(z)?"ground":`sags ${c.sag[z].toFixed(2)}`}`}})),...l.bars.map((U,z)=>({at:$(z),r:Math.max(D(z)*2,.35),key:{kind:"bar",id:String(z),tip:`${d(U[0])} \u2013 ${d(U[1])} \xB7 ${X(z)} with ${G(z)}`}}))];return(()=>{let U=jf({n:g,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},d);t.explain({plain:U.plain,about:U.about,legend:[{color:ep,text:"pulled"},{color:qh,text:"pushed"},{color:np,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:U.insights.map(z=>({text:z.text,label:z.label,run:()=>{z.bar!=null?(A=z.bar,O=null,st(),a()):rt(z.note)}}))})})(),st(),{targets:()=>Q,tick(U){for(let z of C)z.tick(U)},click(U){U.kind==="note"?rt(v.get(U.id)):U.kind==="bar"&&(A=+U.id,O=null,st(),a())},hover(U){let z=U&&U.kind==="note"?v.get(U.id):null;z!==B&&(B=z,st())},update(U){"selected"in U&&(O=U.selected&&v.has(U.selected)?v.get(U.selected):null,A=null,st())},stat:j,today:()=>c.busiest<0?null:{text:`${d(l.bars[c.busiest][0])} \u2013 ${d(l.bars[c.busiest][1])} carries the most (${G(c.busiest)}), ${X(c.busiest)}`,label:"Show it",run:()=>{A=c.busiest,O=null,st(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>O==null?null:l.ids[O],bar:()=>A,notes:()=>l.ids},dispose(){R.material.dispose(),F.material.dispose()}}}};var Qh="#f59e0b",Kh="#38bdf8",yM=6,_M=.18,sp=44,rp={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Xf(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let it=()=>bt(h,"linked note");return t.stat(it()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${bt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:it,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(it=>[it.id,it])),u=it=>c.get(l.ids[it]).name,p=new Map(l.ids.map((it,P)=>[it,P])),g=new It(Qh),d=new It(Kh),v=new It(o.bg).lerp(new It(o.muted),.12),y=new Kt,m=new It,_=it=>(i.scene.add(it),it),w=l.pos.map(it=>it[0]),M=l.pos.map(it=>it[1]),T=2,E=Math.min(...w)-T,f=Math.max(...w)+T,b=Math.min(...M)-T,C=Math.max(...M)+T,R=(E+f)/2,F=(b+C)/2,D=f-E,O=C-b,A=it=>[l.pos[it][0]-R,l.pos[it][1]-F],B=Math.max(yM,_M*Math.max(D,O)),V=new Jn(D,O,sp,sp).rotateX(-Math.PI/2),X=V.attributes.position.count,G=new Float32Array(X*h);for(let it=0;it<X;it++){let P=V.attributes.position.getX(it),S=V.attributes.position.getZ(it),k=0;for(let Y=0;Y<h;Y++){let[nt,ct]=A(Y),ut=1/((P-nt)**2+(S-ct)**2+4);G[it*h+Y]=ut,k+=ut}for(let Y=0;Y<h;Y++)G[it*h+Y]/=k}V.setAttribute("color",new Xt(new Float32Array(X*3),3));let j=_(new ie(V,new Re({vertexColors:!0,roughness:.55,metalness:.05,side:be,transparent:!0,opacity:.9}))),st=_(new ie(V,new Re({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),rt=_(new se(new me(1,16,12),new Re({roughness:.4}),h)),$=new de;$.setAttribute("position",new Tn(new Float32Array(l.bars.length*6),3));let Q=_(new on($,new Ze({color:o.fg,transparent:!0,opacity:.55})));Q.frustumCulled=rt.frustumCulled=j.frustumCulled=st.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let J=it=>.4+(it<6?.2:0),U=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,z=!1,ft=0,pt=0,xt=!U,Mt=U?.25:0,wt=null,Lt=n.selected&&p.has(n.selected)?p.get(n.selected):null,Et=null,Dt=()=>l.modes[pt],Zt=()=>Math.sin(Mt*2*Math.PI),Ht=new Float64Array(h),Vt=()=>jh(Dt().vector),Wt=it=>Dt().vector[it],tt=()=>{let it=Et??Lt;if(it!=null)return`${u(it)} \xB7 ${["swings down","on a nodal line","swings up"][Ss(Wt(it))+1]} ${Math.abs(Wt(it)).toFixed(2)} in mode ${pt+1}`;let P=Vt();return`Mode ${pt+1} of ${l.modes.length} \xB7 ${P.up.length} up, ${P.down.length} down \xB7 frequency ${Dt().freq.toFixed(2)}`};function Ut(){let it=Vt(),P=[pt===0?"The cleanest cut of the vault into two halves":`${bt(it.up.length,"note")} swinging up, ${bt(it.down.length,"note")} down, ${bt(it.rest.length,"note")} on a nodal line`];t.controls({lines:P,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:pt===0,run:()=>ne(pt-1)},{label:`Mode ${pt+1}`,title:"Back to mode 1, the slowest",run:()=>ne(0)},{label:"\u25B6",title:"Next mode (faster)",off:pt===l.modes.length-1,run:()=>ne(pt+1)},{label:xt?"Hold":"Ring",title:xt?"Hold the sheet still":"Let the sheet ring",run:()=>{xt=!xt,wt=null,Ut(),a()}}]})}function Pt(){let it=[],P=Dt().vector,S=P.indexOf(Math.max(...P)),k=P.indexOf(Math.min(...P)),Y=Et??Lt,nt=(ct,ut,ot)=>it.push({text:Qt(ut,34),at:[A(ct)[0],0,A(ct)[1]],dy:-14,color:ot});Y!=null?it.push({text:Qt(u(Y),34),at:[A(Y)[0],0,A(Y)[1]],strong:!0,dy:-18,run:()=>ae(Y),title:`Open ${u(Y)}`}):(nt(S,u(S),Qh),k!==S&&nt(k,u(k),Kh)),t.labels(it)}function te(){let it=Dt().vector,P=V.attributes.color;for(let S=0;S<X;S++){let k=0;for(let Y=0;Y<h;Y++)k+=G[S*h+Y]*it[Y];m.copy(v).lerp(k>=0?g:d,Math.min(1,Math.abs(k)**.8*1.25)),P.setXYZ(S,m.r,m.g,m.b)}P.needsUpdate=!0,et()}function $t(){let it=qf({bars:l.bars,vector:Dt().vector,freq:Dt().freq,k:pt,count:l.modes.length},u);t.explain({plain:it.plain,about:it.about,legend:[{color:Qh,text:"swings up"},{color:Kh,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:it.insights.map(P=>({text:P.text,label:P.label,run:()=>{P.note!=null?ae(P.note):(Lt=null,ne(pt))}}))})}function et(){Pt(),t.stat(tt())}function ue(){let it=Dt().vector,P=Zt(),S=V.attributes.position;for(let Y=0;Y<X;Y++){let nt=0;for(let ct=0;ct<h;ct++)nt+=G[Y*h+ct]*it[ct];S.setY(Y,nt*B*P)}S.needsUpdate=!0,V.computeVertexNormals();let k=$.attributes.position;for(let Y=0;Y<h;Y++)Ht[Y]=it[Y]*B*P;l.bars.forEach(([Y,nt],ct)=>{let[ut,ot]=A(Y),[ht,Tt]=A(nt);k.setXYZ(2*ct,ut,Ht[Y]+.05,ot),k.setXYZ(2*ct+1,ht,Ht[nt]+.05,Tt)}),k.needsUpdate=!0;for(let Y=0;Y<h;Y++){let[nt,ct]=A(Y),ut=Y===(Et??Lt),ot=J(Y)*(ut?1.5:1);y.makeScale(ot,ot,ot).setPosition(nt,Ht[Y]+ot*.6,ct),rt.setMatrixAt(Y,y),Ss(it[Y])?m.copy(v).lerp(it[Y]>0?g:d,Math.min(1,Math.abs(it[Y])**.8*1.25+.25)):m.set(o.muted),ut&&m.set(o.fg),rt.setColorAt(Y,m)}rt.instanceMatrix.needsUpdate=!0,rt.instanceColor&&(rt.instanceColor.needsUpdate=!0)}function ne(it){pt=Math.max(0,Math.min(l.modes.length-1,it)),te(),$t(),Ut(),ue(),a()}function ae(it){Lt=it,et(),ue(),a(),s(l.ids[it])}let N=()=>l.ids.map((it,P)=>{let[S,k]=A(P);return{at:[S,Ht[P]+.4,k],r:J(P)*1.2,key:{kind:"note",id:it,tip:`${u(P)} \xB7 ${["down","still","up"][Ss(Wt(P))+1]} ${Math.abs(Wt(P)).toFixed(2)}`}}}),vt=()=>{z=!0,clearTimeout(ft)},mt=()=>{clearTimeout(ft),ft=setTimeout(()=>{z=!1,wt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",vt,!0),addEventListener("pointerup",mt),addEventListener("pointercancel",mt),$t(),te(),Ut(),ue(),{targets:N,click(it){it.kind==="note"&&ae(p.get(it.id))},hover(it){let P=it&&it.kind==="note"?p.get(it.id):null;P!==Et&&(Et=P,et(),ue())},update(it){"selected"in it&&(Lt=it.selected&&p.has(it.selected)?p.get(it.selected):null,et(),ue())},frame(){if(xt&&!z){let it=performance.now();wt!=null&&(Mt=(Mt+(it-wt)/1e3*.5*Math.min(2.2,.45+Dt().freq*.8))%1),wt=it,ue(),a()}else wt=null},stat:tt,today:()=>{let it=jh(l.modes[0].vector);return{text:`The vault's cleanest cut is ${it.up.length} notes against ${it.down.length}`,label:"Show it",run:()=>{Lt=null,ne(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>pt,setMode:ne,playing:()=>xt,moving:()=>xt&&!z,hold(it){xt=!1,it!=null&&(Mt=it),ue(),Ut(),a()},span:()=>Math.max(D,O),rise:()=>B,selected:()=>Lt==null?null:l.ids[Lt],heights:()=>Array.from(Ht),sheetHeights:()=>Array.from(V.attributes.position.array.filter((it,P)=>P%3===1)),split:Vt,tones:()=>l.ids.map((it,P)=>(rt.getColorAt(P,m),m.getHexString()))},dispose(){clearTimeout(ft),i.canvas.removeEventListener("pointerdown",vt,!0),removeEventListener("pointerup",mt),removeEventListener("pointercancel",mt);for(let it of[j,st,rt,Q])it.material.dispose();V.dispose(),$.dispose()}}}};function $h(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,u],p)=>{let g=e[p];for(let[d,v]of[[c,u],[u,c]])o[d]>=0&&(l[o[d]][o[d]]+=g,o[v]>=0&&(l[o[d]][o[v]]-=g))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let u=c;for(let g=c+1;g<a;g++)Math.abs(l[g][c])>Math.abs(l[u][c])&&(u=g);[l[c],l[u]]=[l[u],l[c]];let p=l[c][c];if(!(Math.abs(p)<1e-300))for(let g=c+1;g<a;g++){let d=l[g][c]/p;if(d)for(let v=c;v<=a;v++)l[g][v]-=d*l[c][v]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let u=l[c][a];for(let p=c+1;p<a;p++)u-=l[c][p]*h[p];h[c]=Math.abs(l[c][c])<1e-300?0:u/l[c][c]}return Array.from({length:i},(c,u)=>o[u]>=0?h[o[u]]:0)}function MM(i,t,e,n,s,r){let o=$h(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function vM(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],u=Math.max(1,Math.floor(s/(a-1)));for(let p=0;p<s&&n.length;p++){let[g,d]=n[p%n.length],v=MM(i,t,h,l,g,d);for(let y=0;y<h.length;y++)h[y]=Math.max(o,h[y]+r*(Math.abs(v[y])-h[y]));(p+1)%u===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function SM(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var bM=24;function op(i,t,{max:e=80,hubs:n=6,hubMax:s=bM,steps:r=200}={}){let{ids:o,bars:a,own:l}=fr(i,t,{max:e,hubs:s}),h=o.map((m,_)=>l.get(m).moc?_:-1).filter(m=>m>=0),c=h.length>=2?"hubs":"top",u=o.map((m,_)=>_).filter(m=>!h.includes(m)),p=c==="hubs"?h:u.slice(0,Math.min(n,u.length)),g=[];for(let m=0;m<p.length;m++)for(let _=m+1;_<p.length;_++)g.push([p[m],p[_]]);let d=g.length?vM(o.length,a,{pairs:g,steps:Math.max(r,g.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:v,kept:y}=SM(d.D);return{ids:o,bars:a,pos:pr(o,a),hubs:p,fed:c,D:d.D,frames:d.frames,share:v,kept:y}}function ap(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function lp(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function cc(i,t,e){if(e.length<2)return 0;let n=lp(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:$h(i,t,s,e[a],e[l])[e[a]];return r/o}function cp(i,t,e){if(i<2)return null;let n=lp(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let d=0;d<i;d++)r.has(n[d])?s[d]=o++:r.add(n[d]);let a=Array.from({length:o},(d,v)=>{let y=new Float64Array(2*o);return y[o+v]=1,y});for(let[d,v]of t){let y=s[d],m=s[v];y>=0&&a[y][y]++,m>=0&&a[m][m]++,y>=0&&m>=0&&(a[y][m]--,a[m][y]--)}for(let d=0;d<o;d++){let v=d;for(let m=d+1;m<o;m++)Math.abs(a[m][d])>Math.abs(a[v][d])&&(v=m);[a[d],a[v]]=[a[v],a[d]];let y=a[d][d];for(let m=d;m<2*o;m++)a[d][m]/=y;for(let m=0;m<o;m++){if(m===d||!a[m][d])continue;let _=a[m][d];for(let w=d;w<2*o;w++)a[m][w]-=_*a[d][w]}}let l=(d,v)=>s[d]<0||s[v]<0?0:a[s[d]][o+s[v]],h=(d,v)=>l(d,d)+l(v,v)-2*l(d,v),c=[];for(let d=0;d<e.length;d++)for(let v=d+1;v<e.length;v++)c.push([e[d],e[v]]);let u=(d,v)=>n[d]!==n[v],p=(d,v)=>u(d,v)?i:h(d,v),g=d=>c.length?c.reduce((v,[y,m])=>v+d(y,m),0)/c.length:0;return{base:g(p),after:([d,v])=>{if(u(d,v))return g((m,_)=>n[m]===n[d]&&n[_]===n[v]?h(m,d)+1+h(v,_):n[m]===n[v]&&n[_]===n[d]?h(m,v)+1+h(d,_):p(m,_));let y=h(d,v);return g((m,_)=>{if(u(m,_)||n[m]!==n[d])return p(m,_);let w=l(m,d)-l(m,v)-l(_,d)+l(_,v);return h(m,_)-w*w/(1+y)})}}}var mr=(i,t)=>i<t?i+","+t:t+","+i;function wM(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(mr(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function EM(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?cp(i,t,e):o,h=l?l.base:cc(i,t,e),c=m=>l?l.after(m):cc(i,[...t,m],e),u=new Set(t.map(([m,_])=>mr(m,_))),p=a&&a.length?new Set(a):null;if(n[0]===n[1]||u.has(mr(n[0],n[1]))||p&&(p.has(n[0])||p.has(n[1])))return{gain:0,p:1,valid:!1};let g=h-c(n),d=ap(r),v=0,y=new Set(u);y.add(mr(n[0],n[1]));for(let m=0;m<s;m++){let _=wM(i,y,d,p);if(!_)break;h-c(_)>=g&&v++}return{gain:g,p:(1+v)/(1+s),valid:!0}}function TM(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=cp(i,t,e);return n.map(c=>({link:c,...EM(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,u)=>u.gain-c.gain||c.p-u.p)}function AM(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>mr(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(mr(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=ap(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function hp(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([g,d])=>[g,d]),u=[],p=cc(i,c,e);for(let g=0;g<n;g++){let d=TM(i,c,e,AM(i,c,{max:s,seed:o+g,skip:h}),{shuffles:r,seed:o+g,alpha:a,minGain:l,skip:h})[0];if(!d)break;c=[...c,d.link],u.push(d)}return{added:u,before:p,after:cc(i,c,e)}}var RM=8,tu=.1,up={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=op(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let I=()=>bt(h,"linked note");return t.stat(I()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${bt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:I,today:()=>null,api:{empty:!0}}}let u=new Map(e.nodes.map(I=>[I.id,I])),p=I=>u.get(l.ids[I]).name,g=new Map(l.ids.map((I,lt)=>[I,lt])),d=l.fed==="hubs"?"hubs":"most linked notes",v=new Set(l.hubs),y=Math.max(...l.D,1e-12),m=I=>(i.scene.add(I),I),_=l.pos.map(I=>I[0]),w=l.pos.map(I=>I[1]),M=(Math.min(..._)+Math.max(..._))/2,T=(Math.min(...w)+Math.max(...w))/2,E=20,f=Math.max(1e-9,...l.pos.map(I=>Math.hypot(I[0]-M,I[1]-T))),b=E/f,C=I=>[(l.pos[I][0]-M)*b,(l.pos[I][1]-T)*b],R=9,F=new Float64Array(h),D=[],O=I=>[C(I)[0],F[I],C(I)[1]],A=()=>{let I=new Float64Array(h);l.bars.forEach(([at,_t],At)=>{let Nt=Vt[At]/y;I[at]+=Nt,I[_t]+=Nt});let lt=Math.max(...I,1e-9);for(let at=0;at<h;at++)F[at]=R*Math.sqrt(I[at]/lt)*(v.has(at)?1:.85)},B=new Kt,V=new It,X=new It(o.bg).lerp(new It(o.muted),.55),G=new It("#f59e0b"),j=new It(o.accent||"#38bdf8"),st=new It(o.fg),rt=new W(0,1,0),$=new W,Q=new W,J=new Le,U=new W,z=m(new se(new pe(1,1,1,10,1),new Re({roughness:.5}),l.bars.length)),ft=m(new se(new me(1,16,12),new Re({roughness:.4}),h));z.frustumCulled=ft.frustumCulled=!1;let pt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,xt=pt?c:0,Mt=!pt,wt=null,Lt=n.selected&&g.has(n.selected)?g.get(n.selected):null,Et=null,Dt=()=>{let I=l.frames[Math.floor(xt)],lt=l.frames[Math.min(c,Math.floor(xt)+1)],at=xt-Math.floor(xt);return Array.from(I,(_t,At)=>_t+(lt[At]-_t)*at)},Zt=I=>I.filter(lt=>lt/y>=tu).length,Ht=I=>v.has(I)?.75:.4,Vt=Dt(),Wt=new Float64Array(h),tt=new Float64Array(h).fill(1/0);for(let I=0;I<=c;I++)Vt=l.frames[I],A(),F.forEach((lt,at)=>{Wt[at]=Math.max(Wt[at],lt),tt[at]=Math.min(tt[at],lt)});Vt=Dt(),A();let Ut=2,Pt=[...v],te=Te(Math.max(1,Pt.length),I=>Pt[I]===void 0?[0,-99,0]:O(Pt[I]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),$t=Te(l.bars.length*Ut,(I,lt)=>{let at=I%l.bars.length,[_t,At]=l.bars[at],Nt=Vt[at]/y>=tu,[Z,St]=F[_t]<=F[At]?[_t,At]:[At,_t];if(!Nt)return O(Z);let dt=(lt*.35+Math.floor(I/l.bars.length)/Ut+at*.173)%1,Rt=O(Z),Ct=O(St);return[0,1,2].map(yt=>Rt[yt]+(Ct[yt]-Rt[yt])*dt)},{size:8,color:"#fde68a",opacity:.95}),et=[te,$t];for(let I of et)m(I.object);i.sky({top:"#04060c",haze:"#0e121c"});let ue=()=>{let I=Et??Lt;if(I!=null){let lt=l.bars.map((_t,At)=>_t[0]===I||_t[1]===I?At:-1).filter(_t=>_t>=0),at=lt.filter(_t=>Vt[_t]/y>=tu).length;return`${p(I)} \xB7 ${v.has(I)?"hub \xB7 ":""}${at} of ${bt(lt.length,"link")} carry on`}return`${Zt(Vt)} of ${bt(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${d} \xB7 step ${Math.round(xt)} of ${c}`};function ne(){let I=xt>=c;t.controls({lines:[I?`The links that carry flow between the ${d}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:Mt&&!I?"Hold":I?"Grow again":"Play",title:Mt&&!I?"Hold the growth":I?"Start again from tubes of equal width":"Let the mould grow",run:()=>{xt>=c&&(xt=0),Mt=!(Mt&&!I),wt=null,N(),a()}},{label:"Start",title:"Back to tubes of equal width",off:xt===0,run:()=>{xt=0,Mt=!1,wt=null,N(),a()}},{label:"End",title:"Jump to the finished backbone",off:xt>=c,run:()=>{xt=c,Mt=!1,N(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${d}, and test each against random links`,run:ot}]})}function ae(){let I=[],lt=Et??Lt;D.length=0;let at=(_t,At)=>{At.at=O(_t),D.push([_t,At.at]),I.push(At)};for(let _t of l.hubs.slice(0,4))_t!==lt&&at(_t,{text:Qt(p(_t),30),dy:-16,color:o.accent});lt!=null&&at(lt,{text:Qt(p(lt),34),strong:!0,dy:-20,run:()=>mt(lt),title:`Open ${p(lt)}`}),t.labels(I)}function N(){Vt=Dt(),vt(),ae(),ne(),t.stat(ue())}function vt(){A(),l.bars.forEach(([I,lt],at)=>{let[_t,At,Nt]=O(I),[Z,St,dt]=O(lt),Rt=Math.min(1,Vt[at]/y),Ct=.05+.4*Math.sqrt(Rt);$.set(Z-_t,St-At,dt-Nt);let yt=$.length()||1e-6;$.normalize(),Q.set((_t+Z)/2,(At+St)/2,(Nt+dt)/2),J.setFromUnitVectors(rt,$),U.set(Ct,yt,Ct),B.compose(Q,J,U),z.setMatrixAt(at,B),V.copy(X).lerp(G,Math.min(1,Math.sqrt(Rt)*1.1)),z.setColorAt(at,V)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0);for(let I=0;I<h;I++){let[lt,at,_t]=O(I),At=I===(Et??Lt),Nt=Ht(I)*(At?1.4:1);B.makeScale(Nt,Nt,Nt).setPosition(lt,at,_t),ft.setMatrixAt(I,B),V.copy(v.has(I)?j:X).lerp(st,v.has(I)?0:.35),At&&V.copy(st),ft.setColorAt(I,V)}for(let[I,lt]of D)lt[1]=F[I];ft.instanceMatrix.needsUpdate=!0,ft.instanceColor&&(ft.instanceColor.needsUpdate=!0)}function mt(I){Lt=I,N(),a(),s(l.ids[I])}let it=()=>l.ids.flatMap((I,lt)=>[Wt[lt],tt[lt]].map(at=>[C(lt)[0],at,C(lt)[1]])),P=()=>l.ids.map((I,lt)=>({at:O(lt),r:Ht(lt)*1.3,key:{kind:"note",id:I,tip:`${p(lt)}${v.has(lt)?" \xB7 hub":""}`}})),S=Qf({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((I,lt)=>lt)},p),k=null,Y=new Set,nt=()=>{Y.clear();for(let I of n.declined||[])Y.add(I.from+">"+I.to)};nt();let ct=()=>k?k.rows.filter(I=>!Y.has(I.from+">"+I.to)):[],ut=I=>{let lt=I.from+">"+I.to,at=[g.get(I.from),g.get(I.to)],_t=`about 1 in ${Math.max(2,Math.round(1/I.p))}`;return{text:`Link ${p(at[0])} to ${p(at[1])}: routes between your ${d} get ${Math.max(1,Math.round(I.pct*100))}% shorter. A random link would do this ${_t} times.`,label:"Add link",title:`Add a link between ${p(at[0])} and ${p(at[1])}`,run:()=>{Y.add(lt),ht(),r("add-link",{from:I.from,to:I.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{Y.add(lt),ht(),r("decline-link",{from:I.from,to:I.to})}},{label:"Show",title:`Show ${p(at[0])}`,run:()=>mt(at[0])}]}};function ot(){let I=hp(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),lt=I.before;k={rows:I.added.map(_t=>{let At={from:l.ids[_t.link[0]],to:l.ids[_t.link[1]],p:_t.p,pct:lt>0?_t.gain/lt:0};return lt-=_t.gain,At})},nt(),ht(),t.card(!0)}function ht(){let I=ct(),lt=k&&!I.length?[{text:k.rows.length?"No more links to test.":`No link does better than a random one would. Your ${d} already reach each other about as well as links can.`,label:"Show it",run:()=>{Lt=null,xt=c,Mt=!1,N(),a()}}]:[];t.explain({plain:S.plain,about:S.about,legend:Tt,insights:[...I.map(ut),...lt,...S.insights.map(at=>({text:at.text,label:at.label,run:()=>{at.note!=null?mt(at.note):(Lt=null,xt=c,Mt=!1,N(),a())}}))]})}let Tt=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return ht(),N(),{targets:P,framing:it,keep:()=>l.hubs.flatMap(I=>[[C(I)[0],Wt[I],C(I)[1]],[C(I)[0],tt[I],C(I)[1]]]),click(I){I.kind==="note"&&mt(g.get(I.id))},hover(I){let lt=I&&I.kind==="note"?g.get(I.id):null;lt!==Et&&(Et=lt,N())},update(I){"declined"in I&&(n={...n,declined:I.declined},k&&(nt(),ht())),"selected"in I&&(Lt=I.selected&&g.has(I.selected)?g.get(I.selected):null,N())},frame(){if(Mt&&xt<c){let I=performance.now();wt!=null&&(xt=Math.min(c,xt+(I-wt)/1e3*RM)),wt=I,xt>=c?(Mt=!1,N()):(Vt=Dt(),vt(),t.stat(ue())),a()}else wt=null},tick(I){for(let lt of et)lt.tick(I)},stat:ue,today:()=>({text:`${Zt(l.frames[c])} of ${bt(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${d}`,label:"Show it",run:()=>{Lt=null,xt=c,Mt=!1,N()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(I=>l.ids[I]),step:()=>xt,steps:()=>c,playing:()=>Mt&&xt<c,widths:()=>Array.from(Vt),final:()=>Array.from(l.D),setStep(I){xt=Math.max(0,Math.min(c,I)),Mt=!1,N(),a()},hold(){Mt=!1,N()},selected:()=>Lt==null?null:l.ids[Lt],carrying:()=>Zt(Vt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(O)},dispose(){for(let I of et)i.scene.remove(I.object),I.object.geometry.dispose(),I.object.material.dispose();for(let I of[z,ft])I.material.dispose(),I.geometry.dispose()}}}};function hc(i,{linkedOnly:t=!0}={}){let e=$e(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!Ve(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var eu=(i,t=1)=>{let e=Math.max(1,Math.ceil(Math.sqrt(i*t)));return{cols:e,rows:Math.ceil(i/e)}},es=i=>{let t=De(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};function dp(i,t=eu(i).cols){let e=Math.ceil(i/t),n=(t-1)/2,s=(e-1)/2,r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++)r.push([a-n,o-s]);return r.sort((o,a)=>Math.hypot(o[0],o[1])-Math.hypot(a[0],a[1])||o[1]-a[1]||o[0]-a[0]).slice(0,i)}var ye=256;function CM(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var en=(i,t=1)=>{let e=Math.max(0,Math.min(255,Math.round(i*255)));return`rgba(${e},${e},${e},${t})`},ko=(i,t,e,n)=>{for(let s of[0,ye,-ye])for(let r of[0,ye,-ye])i+s>-e&&i+s<ye+e&&t+r>-e&&t+r<ye+e&&n(i+s,t+r)};function uc(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let h=t()*ye,c=t()*ye,u=n+t()*(s-n),p=r+t()*(o-r);ko(h,c,u,(g,d)=>{let v=i.createRadialGradient(g,d,0,g,d,u);v.addColorStop(0,en(p,a)),v.addColorStop(1,en(p,0)),i.fillStyle=v,i.fillRect(g-u,d-u,u*2,u*2)})}}function nu(i,t,e,n,[s,r],o=1){for(let a=0;a<e;a++)i.fillStyle=en(s+t()*(r-s),o),i.fillRect(t()*ye,t()*ye,n,n)}function IM(i,t,e,n,[s,r],o=0){let a=ye/e;for(let l=0;l<e;l++)for(let h=0;h<e;h++){let c=(h+l%2*o)*a,u=s+t()*(r-s);ko(c%ye,l*a,a,(p,g)=>{i.fillStyle=en(n),i.fillRect(p,g,a,a),i.fillStyle=en(u),i.fillRect(p+1.5,g+1.5,a-3,a-3),i.fillStyle=en(1,.35),i.fillRect(p+1.5,g+1.5,a-3,1.5)})}}var fp={asphalt:{units:3,paint(i,t){i.fillStyle=en(.86),i.fillRect(0,0,ye,ye),uc(i,t,70,[12,50],[.7,1],.5),nu(i,t,5200,2,[.55,1],.8)}},paving:{units:3.2,paint(i,t){IM(i,t,4,.55,[.8,.99],.5),nu(i,t,1800,2,[.65,1],.45),uc(i,t,24,[10,40],[.6,1],.25)}},grass:{units:14,paint(i,t){i.fillStyle=en(.84),i.fillRect(0,0,ye,ye),uc(i,t,140,[8,44],[.62,1],.6);for(let e=0;e<2600;e++)i.fillStyle=en(.55+t()*.45,.75),i.fillRect(t()*ye,t()*ye,1.5,3+t()*4)}},gravel:{units:2,paint(i,t){i.fillStyle=en(.82),i.fillRect(0,0,ye,ye);for(let e=0;e<1500;e++){let n=t()*ye,s=t()*ye,r=2+t()*6;ko(n,s,r,(o,a)=>{i.fillStyle=en(.5+t()*.5),i.beginPath(),i.arc(o,a,r/2,0,Math.PI*2),i.fill()})}}},cobble:{units:2.6,paint(i,t){i.fillStyle=en(.5),i.fillRect(0,0,ye,ye);let e=8,n=ye/e;for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=.72+t()*.28,a=t()*4-2;ko(((r+s%2*.5)*n+n/2)%ye,s*n+n/2+a,n,(l,h)=>{i.fillStyle=en(o),i.beginPath(),i.ellipse(l,h,n*.44,n*.4,0,0,Math.PI*2),i.fill(),i.fillStyle=en(1,.35),i.beginPath(),i.ellipse(l-3,h-4,n*.2,n*.14,0,0,Math.PI*2),i.fill()})}}},plaster:{units:2.4,paint(i,t){i.fillStyle=en(.9),i.fillRect(0,0,ye,ye),uc(i,t,60,[14,60],[.76,1],.45),nu(i,t,2600,2,[.72,1],.5);for(let e=0;e<ye;e+=32)i.fillStyle=en(.62,.5),i.fillRect(0,e,ye,1.5)}},water:{units:12,paint(i,t){i.fillStyle=en(.78),i.fillRect(0,0,ye,ye);for(let e=0;e<420;e++){let n=t()*ye,s=t()*ye,r=8+t()*38,o=t()<.5?1:.55;ko(n,s,r,(a,l)=>{i.strokeStyle=en(o,.4),i.lineWidth=1.5,i.beginPath(),i.ellipse(a,l,r/2,2.5,0,0,Math.PI),i.stroke()})}}}},iu=new Map;function PM(i){if(!iu.has(i)){let t=document.createElement("canvas");t.width=t.height=ye,fp[i].paint(t.getContext("2d"),CM(i)),iu.set(i,t)}return iu.get(i)}function kn(i,t,{units:e=fp[t].units,strength:n=1}={}){let s=new Yn(PM(t));return s.wrapS=s.wrapT=Gi,s.anisotropy=8,i.userData.surface=s,i.addEventListener("dispose",()=>s.dispose()),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{surfaceMap:{value:s},surfaceUnits:{value:e},surfaceStrength:{value:n}}),r.vertexShader=`varying vec3 vSurfaceAt;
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
      diffuseColor.rgb *= mix(1.0, texture2D(surfaceMap, surfaceUv / surfaceUnits).r / 0.88, surfaceStrength);`)},i.customProgramCacheKey=()=>"surface",i.needsUpdate=!0,i}var gr=5,Pi=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},ke=(i,t)=>De(`land:${i}:${t}`)%1e5/1e5;function bs(i,t){let e=Math.floor(i),n=Math.floor(t),s=Pi(0,1,i-e),r=Pi(0,1,t-n),o=ke(e,n)+(ke(e+1,n)-ke(e,n))*s,a=ke(e,n+1)+(ke(e+1,n+1)-ke(e,n+1))*s;return o+(a-o)*r}var pp=(i,t,e)=>[(t-i.x)*Math.cos(i.turn)+(e-i.z)*Math.sin(i.turn),(e-i.z)*Math.cos(i.turn)-(t-i.x)*Math.sin(i.turn)],su=(i,t,e)=>{let[n,s]=pp(i,t,e);return Math.abs(n)<=i.w/2&&Math.abs(s)<=i.d/2};function UM(i){let t=(i.x[0]+i.x[1])/2,e=(i.z[0]+i.z[1])/2,n=i.x[1]-i.x[0],s=i.z[1]-i.z[0],r=Math.max(n,s,30),o=r*4,a=Math.min(14,r*.16),l=(f,b)=>Math.hypot(Math.max(i.x[0]-gr-f,0,f-i.x[1]-gr),Math.max(i.z[0]-gr-b,0,b-i.z[1]-gr)),h=r*.2,c={x:i.x[1]+gr+h*1.25,z:e+s*.15,r:h,level:-.35},u=(f,b)=>{let C=l(f,b);if(C===0)return 0;let R=Pi(r*.25,r*1.1,C)*(.25+bs(f/26,b/26)*.55+bs(f/9,b/9)*.2)*a,F=Pi(0,r*.3,C)*(bs(f/14+40,b/14+40)-.45)*1.2,D=1-Pi(h*.75,h*1.35,Math.hypot(f-c.x,b-c.z));return(R+F)*(1-D)-1.6*D},p=(f,b)=>l(f,b)>1.5&&Math.hypot(f-c.x,b-c.z)>h*1.2,g=[],d=[],v=Math.max(2.4,r/28),y=o*.6;for(let f=-y;f<=y;f+=v)for(let b=-y;b<=y;b+=v){let C=t+f+(ke(f,b)-.5)*v,R=e+b+(ke(b,f)-.5)*v;if(!p(C,R)||Math.hypot(f,b)>y)continue;let F=bs(C/17+7,R/17+7),D=ke(C,R);(F>.55?D<.75:D<.05)?g.push({x:C,y:u(C,R),z:R,size:.6+ke(R,C)*.9,kind:bs(C/31,R/31)>.5?1:0}):D>.975&&d.push({x:C,y:u(C,R),z:R,size:.25+ke(R,C)*.7,turn:D*90})}let m=[],_=13,w=Math.hypot(n,s)/2+36;for(let f=-w;f<=w;f+=_)for(let b=-w;b<=w;b+=_){let C=t+f+(ke(f,b+1)-.5)*3,R=e+b+(ke(b,f+1)-.5)*3,F=6+ke(C,1)*5,D=5+ke(R,2)*4,O=Math.hypot(F,D)/2;l(C,R)+gr>O+1&&l(C,R)<r*.5&&Math.hypot(C-c.x,R-c.z)>O+h*1.35&&ke(C,3)<.7&&m.push({x:C,z:R,w:F,d:D,turn:(ke(C,R+5)-.5)*.5,kind:Math.floor(ke(R,C+5)*3)})}let M=[],T=1.7,E=24;for(let f=i.x[0]-E;f<=i.x[1]+E;f+=T)for(let b=i.z[0]-E;b<=i.z[1]+E;b+=T){let C=f+(ke(f,b+9)-.5)*T,R=b+(ke(b,f+9)-.5)*T,F=Math.hypot(Math.max(i.x[0]-C,0,C-i.x[1]),Math.max(i.z[0]-R,0,R-i.z[1]));Math.max(i.x[0]-C,C-i.x[1],i.z[0]-R,R-i.z[1])<2.6||Math.hypot(C-c.x,R-c.z)<h*1.2||m.some(D=>su(D,C,R))||bs(C/8+3,R/8+3)>.5&&ke(C,R+11)<.6*(1-Pi(8,E,F))&&M.push({x:C,y:u(C,R),z:R,size:.18+ke(R,C+11)*.3})}return{height:u,reach:o,mid:[t,e],lake:c,trees:g.filter(f=>!m.some(b=>su(b,f.x,f.z))),rocks:d,bushes:M,fields:m}}var Bn={meadow:"#5f8a52",dry:"#8a9a5b",high:"#7c7f72",shore:"#bfae84",water:"#3d7ea6",trunk:"#6b4f3a",pine:"#3f7a4f",leaf:"#6f9e48",rock:"#8d9096",bush:"#55803f",fields:["#c3ab5a","#8c6a45","#86ad4f"]};function mp(i,{core:t,base:e,dim:n=.3,floor:s=-.16}){let r=UM(t),o=new Be,a=A=>new It(A).lerp(new It(e),n),l=A=>(A.userData.backdrop=!0,A.frustumCulled=!1,o.add(A),A),h=new Jn(r.reach*2,r.reach*2,360,360).rotateX(-Math.PI/2),c=h.getAttribute("position"),u=[],p=a(Bn.meadow),g=a(Bn.dry),d=a(Bn.high),v=a(Bn.shore),y=new It,m=Bn.fields.map(a);for(let A=0;A<c.count;A++){let B=c.getX(A)+r.mid[0],V=c.getZ(A)+r.mid[1],X=r.height(B,V);c.setXYZ(A,B,s+X,V),y.copy(p).lerp(g,Pi(.35,.75,bs(B/21+90,V/21+90))).lerp(d,Pi(5,11,X)).lerp(v,1-Pi(r.lake.r*1.05,r.lake.r*1.4,Math.hypot(B-r.lake.x,V-r.lake.z)));let G=r.fields.find(j=>su(j,B,V));G&&y.copy(m[G.kind]).multiplyScalar(Math.floor(pp(G,B,V)[1]/1.3)%2?.88:1.04),u.push(y.r,y.g,y.b)}h.setAttribute("color",new Xt(u,3)),h.computeVertexNormals();let _=kn(i.material("matte","#ffffff"),"grass");_.vertexColors=!0,l(new ie(h,_));let w=kn(i.material("metal",a(Bn.water)),"water");w.roughness=.18,w.metalness=.55,l(new ie(new bi(r.lake.r*1.3,64).rotateX(-Math.PI/2),w)).position.set(r.lake.x,s+r.lake.level,r.lake.z);let M=new Kt,T=new Le,E=new W,f=new W,b=new sn,C=(A,B,V,X,G)=>{let j=l(new se(B,V,Math.max(1,A.length)));return j.count=A.length,A.forEach((st,rt)=>{X(st),j.setMatrixAt(rt,M.compose(E,T,f)),G&&j.setColorAt(rt,G(st,rt))}),j},R=(A,B,V=A.size)=>{T.identity(),E.set(A.x,s+A.y+B*A.size,A.z),f.setScalar(V)},F=(A,B)=>a(A).multiplyScalar(.8+B%7*.065),D=r.trees.filter(A=>A.kind===0),O=r.trees.filter(A=>A.kind===1);return C(r.trees,new pe(.09,.13,.7,5),i.material("matte",a(Bn.trunk)),A=>R(A,.35)),C(D,new Xn(.62,1.2,8),i.material("matte","#ffffff"),A=>R(A,.95),(A,B)=>F(Bn.pine,B)),C(D,new Xn(.45,.95,8),i.material("matte","#ffffff"),A=>R(A,1.55),(A,B)=>F(Bn.pine,B+2)),C(O,new Mn(.65,1),i.material("matte","#ffffff"),A=>R(A,1.15),(A,B)=>F(Bn.leaf,B)),C(r.bushes,new Mn(1,0),i.material("matte","#ffffff"),A=>{T.identity(),E.set(A.x,s+A.y+A.size*.45,A.z),f.set(A.size,A.size*.75,A.size)},(A,B)=>F(Bn.bush,B)),C(r.rocks,new Qr(.7),kn(i.material("matte",a(Bn.rock)),"gravel"),A=>{T.setFromEuler(b.set(A.turn,A.turn*1.7,0)),E.set(A.x,s+A.y+A.size*.15,A.z),f.set(A.size,A.size*.7,A.size)}),{group:o,layout:r,counts:{trees:r.trees.length,rocks:r.rocks.length,bushes:r.bushes.length,fields:r.fields.length,water:1}}}var Oo=2.4,NM=(i,t,e)=>e(i)?0:t(i)>.3?2:1,xr=1.7,yp=1.2;function FM(i){let t=o=>o*Oo+3,e=o=>o*Oo+3+yp,n=o=>{let a=Math.max(eu(o.notes.length).rows,2);return{rows:a,cols:Math.max(2,Math.ceil(o.notes.length/a))}},s=Math.sqrt(i.reduce((o,a)=>o+t(n(a).cols)*e(n(a).rows),0)*1.4),r=[];for(let o of i){let a=r[r.length-1],l=a?Math.max(2,Math.ceil(o.notes.length/a.rows)):0;if(a&&a.width+t(l)<=s&&o.notes.length>=a.rows)a.list.push({d:o,cols:l}),a.width+=t(l);else{let h=n(o);r.push({rows:h.rows,deep:e(h.rows),width:t(h.cols),list:[{d:o,cols:h.cols}]})}}return r}function DM(i,{now:t=Date.now()}={}){let e=$e(i.nodes),n=ur(i.nodes),s=$i(i),r=hc(i),o=FM(r),a=[],l=[],h=new Set,c=Math.max(...o.map(f=>f.width),12),u=o.reduce((f,b)=>f+b.deep,0)||12,p=-u/2,g=0;for(let f of o){let b=Math.min(1.25,c/f.width),C=-(f.width*b)/2;for(let{d:R,cols:F}of f.list){let D=(F*Oo+3)*b,O=C+D/2,A=p+f.deep/2;C+=D,R.x=O,R.z=A-yp/2;let B={x:O,z:A,w:D-1.2,deep:f.deep-1.2,d:g};l.push(B),R.nameAt=[O,0,A+B.deep/2];let V=dp(R.notes.length,F);R.notes.forEach((X,G)=>{let j=Math.max(.7,Math.min(1.8,.35+Math.log1p(X.words||0)*.2)),st=.9+9*Math.sqrt(Math.max(0,e(X))),[rt,$]=V[G];a.push({n:X,x:O+rt*Oo,z:R.z+$*Oo,w:j,h:st,kind:"tower",d:g,level:NM(X,n,s)}),h.add(X.id)}),R.moc&&(a.push({n:R.moc,x:O,z:A+f.deep/2-1.5,w:1.4,h:1.1,kind:"hall",d:g,level:2}),h.add(R.moc.id)),R.cars=Math.round(2+10*Math.min(1,R.notes.reduce((X,G)=>X+n(G),0)/6)),g++}p+=f.deep}let d=i.nodes.filter(f=>!Ve(f)&&!h.has(f.id)).sort((f,b)=>De(f.id)-De(b.id)||(f.id<b.id?-1:1)),v=p+3,y=Math.max(1,Math.min(Math.floor((c-2)/xr),Math.max(8,Math.ceil(Math.sqrt(d.length*6))))),m=Math.ceil(d.length/y);d.forEach((f,b)=>{let C=Math.floor(b/y),R=Math.min(y,d.length-C*y);a.push({n:f,x:(b%y-(R-1)/2)*xr,z:v+C*xr,w:.7,h:.8,kind:"stall",d:-1,level:1})});let _=d.length?{x:0,z:v+(m-1)*xr/2,w:Math.min(c,Math.min(y,d.length)*xr+.4),deep:m*xr+.8,notes:d.length}:null,w=t-7*864e5,M=f=>typeof f.n.born=="string"?Date.parse(f.n.born):NaN,T=a.filter(f=>f.kind==="tower"&&M(f)>=w).sort((f,b)=>M(b)-M(f)).slice(0,15).map(f=>f.n.id),E=a.filter(f=>f.kind==="tower").sort((f,b)=>b.h-f.h||(f.n.id<b.n.id?-1:1)).slice(0,3).map(f=>f.n.id);return{towers:a,pads:l,districts:r,front:v,fresh:T,landmarks:E,market:_,bounds:{x:[-c/2,c/2],z:[-u/2,_?_.z+_.deep/2+.5:v]}}}function LM(i,t){let e=(l,h)=>{let c=document.createElement("canvas");c.width=c.height=256;let u=c.getContext("2d");u.scale(2,2),u.fillStyle=l;for(let g=0;g<8;g++)for(let d=0;d<8;d++){let v=De(`${i}:${d}:${g}`)%1e3/1e3,y=v<i;h(u,y,v,d,g)}let p=new Yn(c);return p.wrapS=p.wrapT=Gi,p.anisotropy=8,p},n=(l,h,c)=>l.fillRect(h*16+3,c*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,h,c,u,p)=>{l.fillStyle=h?t.lit[(u+p*3)%t.lit.length]:t.pane,l.globalAlpha=h?s(c):.75,n(l,u,p),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(u*16+3,p*16+2,10,1),l.fillStyle="#fff",l.fillRect(u*16+2,p*16+14,12,1),l.globalAlpha=.85,l.fillStyle=t.wall,l.fillRect(u*16+7.6,p*16+3,.8,11),l.fillRect(u*16+3,p*16+6.6,10,.8),l.globalAlpha=.16,l.fillStyle="#000",l.fillRect(u*16,p*16,16,.8),l.globalAlpha=.4,l.fillStyle="#fff",l.fillRect(u*16,p*16+.8,16,.5);for(let g=0;g<5;g++){let d=De(`wall:${u}:${p}:${g}`);l.globalAlpha=.07,l.fillStyle=g%2?"#000":"#fff",l.fillRect(u*16+d%15,p*16+(g%2?1.6:14.8),1,1)}}),o=e("#000",(l,h,c,u,p)=>{h&&(l.globalAlpha=s(c),l.fillStyle=t.lit[(u+p*3)%t.lit.length],n(l,u,p))}),a=e("#e8e8e8",(l,h,c,u,p)=>{l.fillStyle=h?"#808080":"#202020",n(l,u,p)});return r.colorSpace=o.colorSpace=Qe,{colour:r,shine:o,gloss:a}}var On=(i,t,e)=>new It(i).lerp(new It(t),e),ru=["#e5e7eb","#475569","#b91c1c","#1d4ed8","#0f766e"],ou=2.4,au="#e5e7eb",Bo="#facc15",gp="#5e626d",kM="#6b7280",BM={night:!1,stage:{fog:[55,170],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",land:{dim:.75,light:.15},cobble:"#c2b8a3",door:"#4a3428",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:gp,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?On(i,gp,.72):On(i,"#ffffff",.18),cars:["#f87171","#fef08a"],awnings:["#b91c1c","#0f766e","#b45309"],kerb:0,tint:.86},OM={night:!0,stage:{fog:[55,170],ambient:.55,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",land:{dim:.85,light:.85},cobble:"#3b4264",door:"#b98a45",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:kM,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>On(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"],awnings:["#f472b6","#22d3ee","#facc15"],kerb:.85,tint:.7},xp=i=>i&&i.night?OM:BM,VM=i=>({stat:t=>`${bt(t.towers,"building")} \xB7 ${t.fresh} new this week \xB7 tallest: ${t.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:Bo,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:au,text:"hall = the topic's map"}]}),_p={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...xp(i).stage,quality:i&&i.quality||null}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=xp(n),h=VM(l),c=DM(e),u=c.towers,p=u.filter(x=>x.kind!=="stall");if(p.length<3){let x=()=>bt(u.length,"note");return t.stat(x()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${bt(p.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:x,today:()=>null,api:{empty:!0}}}let g=new Map(u.map(x=>[x.n.id,x])),d=x=>x.n.name,v=x=>(i.scene.add(x),x),y=x=>x.kind==="stall"?l.stall:x.kind==="hall"?au:o.palette[(x.n.cluster||0)%o.palette.length],m=new Map,_=(x,L)=>{m.has(x)||m.set(x,new Set),m.get(x).add(L)};for(let x of e.links)x.kind!=="wanted"&&g.has(x.source)&&g.has(x.target)&&(_(x.source,x.target),_(x.target,x.source));let w=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,M=new Kt,T=typeof n.hour=="number"?n.hour:new Date().getHours(),E=T<5||T>=21,f=new It(o.bg).getHSL({}).l<.5,b=l.sky?l.sky(T):null,C=x=>f?On(x,o.bg,.45):new It(x);!b&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),b&&i.sky({top:On(o.bg,b,f?0:.3),haze:On(o.bg,b,f?.025:.1),stars:E&&f?160:0});let R=mp(i,{core:{x:[c.bounds.x[0]-1.5,c.bounds.x[1]+1.5],z:[c.bounds.z[0]-1.5,c.bounds.z[1]+1]},base:b?o.bg:"#0e121c",dim:f?l.land.dim:l.land.light});v(R.group);let F=()=>i.material("matte","#ffffff"),D=v(new se(new Ee(1,.1,1),kn(F(),"paving"),c.pads.length));c.pads.forEach((x,L)=>{D.setMatrixAt(L,M.makeScale(x.w,1,x.deep).setPosition(x.x,-.05,x.z)),D.setColorAt(L,On(o.palette[c.districts[x.d].cluster%o.palette.length],o.bg,l.tint))});let O=c.market||{x:0,z:c.front,w:0,deep:0},A=v(new ie(new Ee(1,.1,1),kn(i.material("matte",C(l.cobble)),"cobble")));A.scale.set(O.w,1,O.deep),A.position.set(O.x,-.06,O.z),A.visible=!!c.market;let B=l.kerb?c.pads.flatMap(x=>[[x.x,x.z-x.deep/2,x.w,.14,x.d],[x.x,x.z+x.deep/2,x.w,.14,x.d],[x.x-x.w/2,x.z,.14,x.deep,x.d],[x.x+x.w/2,x.z,.14,x.deep,x.d]]):[],V=v(new se(new Ee(1,.06,1),i.material("light","#ffffff"),Math.max(B.length,1)));V.count=B.length,V.frustumCulled=!1,V.userData.backdrop=!0;let X=x=>new It(o.palette[c.districts[x].cluster%o.palette.length]).multiplyScalar(l.kerb);B.forEach(([x,L,q,H,K],gt)=>{V.setMatrixAt(gt,M.makeScale(q,1,H).setPosition(x,.03,L)),V.setColorAt(gt,X(K))});let G=[],j=[];for(let x of c.pads){let L=x.w/2+.55,q=x.deep/2+.55;for(let H of[-1,1]){G.push([x.x,x.z+H*q,x.w+2.2,1.1],[x.x+H*L,x.z,1.1,x.deep]);for(let K=-L+.4;K<L;K+=1.2)j.push([x.x+K,x.z+H*q,.5,.06]);for(let K=-q+.4;K<q;K+=1.2)j.push([x.x+H*L,x.z+K,.06,.5])}}let st=(x,L,q,H)=>{let K=i.material("matte",q),gt=v(new se(new Ee(1,.04,1),H?kn(K,H):K,Math.max(x.length,1)));return x.forEach(([kt,Ft,Bt,Ot],Jt)=>gt.setMatrixAt(Jt,M.makeScale(Bt,1,Ot).setPosition(kt,L,Ft))),gt.count=x.length,gt.frustumCulled=!1,gt.userData.backdrop=!0,gt},rt=st(G,-.1,C(l.road),"asphalt"),$=st(j,-.075,C(l.paint)),Q=v(i.contact(u.map(x=>({x:x.x,z:x.z,w:x.w,d:x.w})),{y:.012,spread:2.1,strength:.45})),J=[0,1,2].map(x=>{let L=u.filter(Ot=>Ot.level===x&&Ot.kind==="tower"),q=[],H=[],K=[];L.forEach(Ot=>{let Jt=Ot.w/2,re=De(Ot.n.id)%8/8;for(let[Yt,ce,Pe,we]of[[-Jt,-Jt,Jt,-Jt],[Jt,-Jt,Jt,Jt],[Jt,Jt,-Jt,Jt],[-Jt,Jt,-Jt,-Jt]]){let _e=q.length/3,He=Math.hypot(Pe-Yt,we-ce)/4,jt=Ot.h/4;q.push(Ot.x+Yt,0,Ot.z+ce,Ot.x+Pe,0,Ot.z+we,Ot.x+Pe,Ot.h,Ot.z+we,Ot.x+Yt,Ot.h,Ot.z+ce),H.push(re,0,re+He,0,re+He,jt,re,jt),K.push(_e,_e+2,_e+1,_e,_e+3,_e+2)}});let gt=new de().setAttribute("position",new Xt(q,3)).setAttribute("uv",new Xt(H,2)).setAttribute("color",new Xt(new Float32Array(q.length),3));gt.setIndex(K),gt.computeVertexNormals();let kt=LM([.04,.28,.7][x],l.sheet),Ft=i.material("matte","#ffffff");Object.assign(Ft,{map:kt.colour,emissiveMap:kt.shine,roughnessMap:kt.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),Ft.emissive.set("#ffffff");let Bt=v(new ie(gt,Ft));return Bt.frustumCulled=!1,{list:L,geo:gt,mesh:Bt}}),U=v(new se(new Ee(1,1,1),kn(F(),"gravel",{strength:.75}),u.length));U.frustumCulled=!1;let z=u.filter(x=>x.n.tasks>0),ft=v(new se(new me(1,10,8),i.material("light",l.beacon.color),Math.max(z.length,1)));ft.count=z.length,ft.frustumCulled=!1;let pt=x=>x.kind==="tower"&&x.h>4?Math.min(1.4,x.h*.12):0;z.forEach((x,L)=>ft.setMatrixAt(L,M.makeScale(.28,.28,.28).setPosition(x.x,x.h+pt(x)+(x.kind==="stall"?.75:.35),x.z)));let xt=u.filter(x=>pt(x)>0),Mt=v(new se(new Ee(1,1,1),kn(F(),"plaster"),Math.max(xt.length,1)));Mt.count=xt.length,Mt.frustumCulled=!1,xt.forEach((x,L)=>{let q=pt(x);Mt.setMatrixAt(L,M.makeScale(x.w*.66,q,x.w*.66).setPosition(x.x,x.h+.12+q/2,x.z)),Mt.setColorAt(L,l.wall(y(x),x.level).multiplyScalar(.7))});let wt=c.landmarks.map(x=>g.get(x)),Lt=xt.filter(x=>De(x.n.id)%3===0&&!wt.includes(x)),Et=v(new se(new Ee(1,1,1),i.material("metal","#ffffff"),Math.max(Lt.length,1)));Et.count=Lt.length,Et.frustumCulled=!1,Lt.forEach((x,L)=>{let q=1.2+De(x.n.id)%5*.35;Et.setMatrixAt(L,M.makeScale(.05,q,.05).setPosition(x.x,x.h+.12+pt(x)+q/2,x.z)),Et.setColorAt(L,On(y(x),"#ffffff",.4))});let Dt=v(new se(new Xn(.2,1,6),i.material("metal",Bo),Math.max(wt.length,1)));Dt.count=wt.length,Dt.frustumCulled=!1,wt.forEach((x,L)=>Dt.setMatrixAt(L,M.makeScale(1,ou,1).setPosition(x.x,x.h+.12+pt(x)+ou/2,x.z)));let Zt=u.filter(x=>x.kind==="stall"),Ht=v(new se(new Xn(Math.SQRT1_2,1,4).rotateY(Math.PI/4),F(),Math.max(Zt.length,1)));Ht.count=Zt.length,Ht.frustumCulled=!1,Zt.forEach((x,L)=>{Ht.setMatrixAt(L,M.makeScale(x.w*1.5,.42,x.w*1.5).setPosition(x.x,x.h+.21,x.z)),Ht.setColorAt(L,new It(l.awnings[De(x.n.id)%l.awnings.length]))});let Vt=c.districts.flatMap((x,L)=>Array.from({length:x.cars},(q,H)=>{let[K,gt]=es(`car:${x.cluster}:${H}`),kt=c.pads[L],Ft=H%2?1:-1;return{pad:kt,u:K,v:(.02+gt*.05)*Ft,y:.06,z:Ft*(kt.deep/2+.3),c:l.cars[H%2]}})),Wt=v(new se(new Ee(.62,.22,.3),i.material(l.night?"light":"matte","#ffffff"),Math.max(Vt.length,1)));Wt.count=Vt.length,Wt.frustumCulled=!1,Vt.forEach((x,L)=>Wt.setColorAt(L,new It(x.c)));let tt=c.pads.flatMap((x,L)=>[-1,1].flatMap(q=>{let H=[];for(let K=-x.deep/2+.8;K<=x.deep/2-.8;K+=.9){let[gt,kt]=es(`park:${c.districts[L].cluster}:${q}:${K.toFixed(1)}`);(gt<.32||q===1&&!H.length)&&H.push({x:x.x+q*(x.w/2+.27),z:x.z+K,c:ru[Math.floor(kt*ru.length)%ru.length]})}return H})),Ut=v(new se(new Ee(.3,.2,.62),F(),Math.max(tt.length,1)));Ut.count=tt.length,Ut.frustumCulled=!1,Ut.userData.backdrop=!0,tt.forEach((x,L)=>{Ut.setMatrixAt(L,M.makeTranslation(x.x,.04,x.z)),Ut.setColorAt(L,C(x.c))});let Pt=v(new se(new Ee(.3,.14,.26),i.material("glass","#9fb8d0"),Math.max(Vt.length+tt.length,1)));Pt.count=Vt.length+tt.length,Pt.frustumCulled=!1,Pt.userData.backdrop=!0;let te=new Kt().makeRotationY(Math.PI/2);tt.forEach((x,L)=>Pt.setMatrixAt(Vt.length+L,M.copy(te).setPosition(x.x,.2,x.z)));let $t=v(new on(new de,new Ze({color:l.arc,transparent:!0,opacity:.9})));$t.frustumCulled=!1;let et=c.fresh.map(x=>g.get(x)),ue=u.filter(x=>x.kind==="hall"),ne=[],ae=[];for(let x of et)ne.push([x.x+x.w/2,x.h+.8,x.z+x.w/2,.09,1.6,.09,Bo],[x.x+x.w/2-.45,x.h+1.55,x.z+x.w/2,1.5,.09,.09,Bo]);for(let x of ue)ne.push([x.x,x.h+.7,x.z,.07,1.4,.07,"#94a3b8"],[x.x+.32,x.h+1.2,x.z,.6,.36,.05,o.palette[c.districts[x.d].cluster%o.palette.length]]);let N=u.filter(x=>x.kind==="tower"&&!pt(x)),vt=N.filter(x=>!(x.n.tasks>0)&&!wt.includes(x)),mt=vt.filter((x,L)=>L===0||De(`tank:${x.n.id}`)%4===0),it=v(new se(new Ee(1,1,1),kn(F(),"plaster"),Math.max(N.length*4,1)));it.count=N.length*4,it.frustumCulled=!1,it.userData.backdrop=!0,N.forEach((x,L)=>{let q=x.w*.52-.035,H=x.w*1.04;[[0,-q,H,.07],[0,q,H,.07],[-q,0,.07,H],[q,0,.07,H]].forEach(([K,gt,kt,Ft],Bt)=>it.setMatrixAt(L*4+Bt,M.makeScale(kt,.12,Ft).setPosition(x.x+K,x.h+.17,x.z+gt)))});let P=v(new se(new pe(.5,.5,1,10),i.material("metal","#b7bcc6"),Math.max(mt.length,1)));P.count=mt.length,P.frustumCulled=!1,P.userData.backdrop=!0,mt.forEach((x,L)=>{P.setMatrixAt(L,M.makeScale(x.w*.42,.34,x.w*.42).setPosition(x.x,x.h+.47,x.z));for(let q of[-1,1])ae.push([x.x+q*x.w*.14,x.h+.21,x.z,.05,.2,.05,"#6b7280"])});for(let x of N)if(!mt.includes(x)){let[L,q]=es(`roof:${x.n.id}`);ne.push([x.x+(L-.5)*x.w*.4,x.h+.24,x.z+(q-.5)*x.w*.4,x.w*.3,.24,x.w*.24,"#8b92a3"])}let S=[],k=4.8;for(let x of c.pads)for(let L=0;L<=Math.floor(x.w/k);L++){let q=-x.w/2+.3+L*k;S.push([x.x+q,.5,x.z-x.deep/2+.3],[x.x+q,.5,x.z+x.deep/2-.3])}for(let[x,,L]of S)ae.push([x,.24,L,.05,.48,.05,"#4b5563"]);let Y=u.filter(x=>x.kind==="tower"),nt=v(new se(new Ee(1,1,1),i.material(l.night?"light":"matte",l.door),Math.max(Y.length,1)));nt.count=Y.length,nt.frustumCulled=!1,nt.userData.backdrop=!0;let ct=Y.map(x=>[x.x,.23,x.z+x.w/2+.02]);ct.forEach((x,L)=>nt.setMatrixAt(L,M.makeScale(Y[L].w*.24,.46,.04).setPosition(...x)));let ut=x=>{let L=v(new se(new Ee(1,1,1),F(),Math.max(x.length,1)));return L.count=x.length,L.frustumCulled=!1,x.forEach(([q,H,K,gt,kt,Ft,Bt],Ot)=>{L.setMatrixAt(Ot,M.makeScale(gt,kt,Ft).setPosition(q,H,K)),L.setColorAt(Ot,new It(Bt))}),L},ot=ut(ne),ht=ut(ae);ht.userData.backdrop=!0;let Tt=v(new se(new Xn(Math.SQRT1_2,1,4).rotateY(Math.PI/4),kn(F(),"paving",{units:.9}),Math.max(ue.length,1)));Tt.count=ue.length,Tt.frustumCulled=!1,ue.forEach((x,L)=>{Tt.setMatrixAt(L,M.makeScale(x.w*1.12,.5,x.w*1.12).setPosition(x.x,x.h+.25,x.z)),Tt.setColorAt(L,new It(au).multiplyScalar(.75))});let I=(x,L)=>u.some(q=>Math.abs(x-q.x)<q.w/2+.35&&Math.abs(L-q.z)<q.w/2+.35),lt=[];for(let x of c.pads){let L=x.w/2-.75,q=x.deep/2-.75,H=[];for(let K=-L;K<=L;K+=1.5)H.push([x.x+K,x.z-q],[x.x+K,x.z+q]);for(let K=-q+1.5;K<q;K+=1.5)H.push([x.x-L,x.z+K],[x.x+L,x.z+K]);for(let[K,gt]of H){let[kt,Ft]=es(`tree:${K.toFixed(1)}:${gt.toFixed(1)}`);kt>.4&&!I(K,gt)&&lt.push([K,gt,.75+Ft*.5])}}let at=lt.filter((x,L)=>es(`kind:${L}`)[0]>.55),_t=lt.filter(x=>!at.includes(x)),At=(x,L,q,H,K)=>{let gt=v(new se(L,q,Math.max(x.length,1)));return gt.count=x.length,gt.frustumCulled=!1,x.forEach(([kt,Ft,Bt],Ot)=>{gt.setMatrixAt(Ot,M.makeScale(Bt,Bt,Bt).setPosition(kt,H*Bt,Ft)),K&&gt.setColorAt(Ot,On(K[Ot%K.length],o.bg,f?.18:0))}),gt},Nt=At(lt,new pe(.05,.07,.3,5),i.material("matte",C("#7a5a40")),.15);Nt.userData.backdrop=!0;let Z=At(_t,new Xn(.26,.62,8),F(),.54,["#3f7f52","#4f8f5b","#356b48"]),St=At(at,new Mn(.27,1),F(),.47,["#6da34d","#82b366","#5c9448"]),dt=u.filter(x=>x.kind==="tower").sort((x,L)=>L.h-x.h)[0]||null,Rt=n.selected&&g.has(n.selected)?n.selected:null,Ct=null,yt=null,qt=w,Ae=()=>Ct||Rt,Sn=new Set,Es=x=>(yt==null||x.d===yt||x.d<0)&&(!Ae()||Sn.has(x.n.id)),Ni=u.filter(x=>x.kind==="tower"&&x.level===0),yc=x=>Ni.filter(L=>L.d===x),vr=()=>{let x=Ae()&&g.get(Ae());return x&&x.kind==="hall"?`${d(x)} \xB7 map of ${bt(c.districts[x.d].notes.length,"note")}`:x?`${d(x)} \xB7 ${bt(x.n.inlinks||0,"link")} in \xB7 ${x.level===0?"dark":x.level===2?"busy":"dim"}${x.n.tasks?` \xB7 ${bt(x.n.tasks,"open task")}`:""}`:h.stat({towers:u.filter(L=>L.kind==="tower").length,dark:Ni.length,districts:c.districts.length,fresh:c.fresh.length,tallest:dt?Qt(d(dt),22):""})};function ti(){let x=Ae();if(Sn.clear(),x){Sn.add(x);for(let H of m.get(x)||[])Sn.add(H)}for(let H of J){let K=H.geo.getAttribute("color"),gt=0;H.list.forEach(kt=>{let Ft=l.wall(y(kt),kt.level).multiplyScalar(Es(kt)?1:.16);for(let Bt=0;Bt<16;Bt++)K.setXYZ(gt++,Ft.r,Ft.g,Ft.b)}),K.needsUpdate=!0}u.forEach((H,K)=>{let gt=H.kind==="stall"||H.kind==="hall",kt=gt?H.w:H.w*1.04;U.setMatrixAt(K,M.makeScale(kt,gt?H.h:.12,kt).setPosition(H.x,gt?H.h/2:H.h+.06,H.z)),U.setColorAt(K,On(y(H),o.bg,Es(H)?H.level===0?.55:0:.85))}),N.forEach((H,K)=>{let gt=l.wall(y(H),H.level).multiplyScalar(Es(H)?.85:.18);for(let kt=0;kt<4;kt++)it.setColorAt(K*4+kt,gt)}),it.instanceColor&&(it.instanceColor.needsUpdate=!0),U.instanceMatrix.needsUpdate=!0,U.instanceColor.needsUpdate=!0;let L=[];if(x){let H=g.get(x);for(let K of m.get(x)||[]){let gt=g.get(K),kt=[H.x,H.h,H.z],Ft=[gt.x,gt.h,gt.z],Bt=[(H.x+gt.x)/2,Math.max(H.h,gt.h)+3+Math.hypot(H.x-gt.x,H.z-gt.z)*.25,(H.z+gt.z)/2],Ot=kt;for(let Jt=1;Jt<=12;Jt++){let re=Jt/12,Yt=[0,1,2].map(ce=>(1-re)*(1-re)*kt[ce]+2*(1-re)*re*Bt[ce]+re*re*Ft[ce]);L.push(...Ot,...Yt),Ot=Yt}}}$t.geometry.setAttribute("position",new Xt(L,3)),$t.visible=L.length>0;let q=c.districts.map((H,K)=>({d:H,i:K})).filter(H=>yt==null||yt===H.i).map(({d:H})=>({text:Qt(H.name,28)+(H.moc?"":" \xB7 no map"),at:H.nameAt,color:On(o.palette[H.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(c.market&&yt==null&&q.push({text:`No topic \xB7 ${bt(c.market.notes,"note")}`,at:[c.market.x,0,c.market.z+c.market.deep/2],dy:12}),!x)for(let H of wt.filter(K=>yt==null||K.d===yt))q.unshift({text:Qt(d(H),28),at:[H.x,H.h+pt(H)+ou+.4,H.z],strong:!0,stack:!0,color:On(Bo,o.fg,f?.55:.75).getStyle(),dy:-8,run:()=>mn(H.n.id),title:`Open ${d(H)}`});if(x){let H=g.get(x);q.unshift({text:Qt(d(H),34),at:[H.x,H.h,H.z],strong:!0,dy:-18,run:()=>mn(x),title:`Open ${d(H)}`})}t.labels(q),t.stat(vr()),t.chip(yt==null?null:`District: ${Qt(c.districts[yt].name,24)}`,()=>{yt=null,ti(),a()})}function mn(x){Rt=x,ti(),a(),s(x)}let Sr=x=>{yt=null,Rt=x,ti(),a()},Ts=x=>{yt=x,Rt=null,ti(),a()},bn=c.districts.map((x,L)=>[yc(L).length,L]).sort((x,L)=>L[0]-x[0])[0],di=u.filter(x=>x.kind==="stall"),Fi=[...Ni].sort((x,L)=>L.h-x.h)[0],Vn=[];bn&&bn[0]&&Vn.push({text:`${c.districts[bn[1]].name} is the darkest district: ${bt(bn[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>Ts(bn[1])}),Fi&&Fi.h>3&&Vn.push({text:`${d(Fi)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${Fi.n.age} days.`,label:"Open note",run:()=>mn(Fi.n.id)}),z.length&&Vn.push({text:`${bt(z.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>mn([...z].sort((x,L)=>L.h-x.h)[0].n.id)}),di.length&&Vn.push({text:`${bt(di.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>mn(di[0].n.id)}),dt&&Vn.unshift({text:`${d(dt)} is the tallest building: ${bt(dt.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>Sr(dt.n.id)}),et.length&&Vn.push({text:`${bt(et.length,"building")} went up this week, each with a crane. The newest is ${d(et[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>mn(et[0].n.id)});let ei=c.districts.filter(x=>!x.moc);ei.length&&Vn.push({text:`${bt(ei.length,"district")} have no town hall: the topic has no map note. The biggest is ${ei[0].name}.`,label:"Show district",run:()=>Ts(c.districts.indexOf(ei[0]))}),t.explain({plain:h.plain,about:h.about,legend:h.legend,insights:Vn}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night})}]}),ti();let _c=performance.now(),As=(x,L)=>[x.pad.x+(((x.u+x.v*L)%1+1)%1-.5)*x.pad.w,x.y,x.pad.z+x.z],Ho=([x,L,q])=>L<.5&&c.pads.some(H=>Math.abs(x-H.x)<=H.w/2+1.1&&Math.abs(Math.abs(q-H.z)-(H.deep/2+.55))<=.55),Mc=Te(S.length,x=>S[x],{size:3,color:l.lamp,opacity:.8});v(Mc.object);let Wo=Te(Vt.length,(x,L)=>As(Vt[x],L),{size:3.5,color:l.glow,opacity:.9});v(Wo.object);let Zo=x=>{Wo.tick(x),Vt.forEach((L,q)=>{let[H,K,gt]=As(L,x);Wt.setMatrixAt(q,M.makeTranslation(H,K,gt)),Pt.setMatrixAt(q,M.makeTranslation(H,K+.17,gt))}),Wt.instanceMatrix.needsUpdate=Pt.instanceMatrix.needsUpdate=!0,Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0)};Zo(0);let Rs=0;return{targets:()=>u.filter(x=>yt==null||x.d===yt||x.d<0).map(x=>({at:[x.x,x.h/2,x.z],r:Math.max(x.w*.7,Math.min(x.h*.3,1.5)),key:{kind:"note",id:x.n.id,tip:`${d(x)}${x.level===0?" \xB7 dark":""}${x.n.tasks?` \xB7 ${bt(x.n.tasks,"open task")}`:""}`}})),click(x){x.kind==="note"&&mn(x.id)},hover(x){let L=x&&x.kind==="note"?x.id:null;L!==Ct&&(Ct=L,ti())},update(x){"selected"in x&&(Rt=x.selected&&g.has(x.selected)?x.selected:null,ti())},frame(){if(qt)return;let x=(performance.now()-_c)/1e3;ft.visible=Math.sin(x*4)>-.3,Zo(x),clearTimeout(Rs),Rs=setTimeout(a,33)},stat:vr,today:()=>bn&&bn[0]?{text:`Darkest district: ${c.districts[bn[1]].name} \xB7 ${bt(bn[0],"stale note")}`,label:"Go there",run:()=>Ts(bn[1])}:null,api:{surfaces:()=>{let x=[D,A,rt,$,Nt,Z,St,Tt,Dt,Ht,it,P,Ut,Pt,...R.group.children,U,Mt,Et,ot,ht,...J.map(q=>q.mesh)],L=0;for(let q of J){let H=q.geo.getAttribute("position"),K=q.geo.getAttribute("normal");for(let gt=0;gt<H.count;gt+=4){let kt=q.list[Math.floor(gt/16)];((H.getX(gt)+H.getX(gt+1))/2-kt.x)*K.getX(gt)+((H.getZ(gt)+H.getZ(gt+1))/2-kt.z)*K.getZ(gt)<=0&&L++}}return{spires:Dt.count,awnings:Ht.count,kerbs:V.count,kerbTints:new Set(B.map(q=>X(q[4]).getHexString())).size,cars:Vt.length,carsOffRoad:Vt.filter(q=>!Ho(As(q,0))).length,bare:[["pavements",D],["market",A],["roads",rt],["roofs",U],["crowns",Mt],["halls",Tt]].filter(([,q])=>!q.material.userData.surface).map(([q])=>q),windowSheet:{size:J[0].mesh.material.map.image.width,blocky:J[0].mesh.material.map.magFilter===Ge},land:R.counts,market:c.market?{red:+A.material.color.r.toFixed(3),blue:+A.material.color.b.toFixed(3)}:null,doors:nt.count,doorsInside:ct.filter((q,H)=>q[2]-Y[H].z<=Y[H].w/2).length,parapets:it.count/4,tanks:P.count,parked:tt.length,trunks:Nt.count,roundTrees:St.count,trees:Z.count+St.count,treesInside:lt.filter(([q,H])=>u.some(K=>Math.abs(q-K.x)<K.w/2&&Math.abs(H-K.z)<K.w/2)).length,gables:Tt.count,flat:x.filter(q=>!q.material.isMeshStandardMaterial).map(q=>q.material.type),inward:L,glow:J[0].mesh.material.emissiveIntensity,feet:Q.count,roads:rt.count,shadows:i.renderer.shadowMap.enabled,casting:J.every(q=>q.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>b?{hour:T,glow:b,stars:E&&f}:null,layout:()=>c,selected:()=>Rt,district:()=>yt==null?null:c.districts[yt].cluster,hold(){qt=!0,ft.visible=!0,a()},towers:()=>u.filter(x=>x.kind==="tower").length,stalls:()=>di.length,dark:()=>Ni.length,halls:()=>ue.length,cranes:()=>et.length,tallest:()=>dt?dt.n.id:null},dispose(){qt=!0,clearTimeout(Rs);for(let x of[Q,...J.map(L=>L.mesh)])for(let L of[x.material.map,x.material.emissiveMap,x.material.roughnessMap])L&&L.dispose()}}}};var fc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],vp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],yr=3.2,Vo=1.5,Sp=1.2,zM=2.2,lu=12,bp=3,dc="#fde047",Mp="#f87171",Ui=90,hu=-1,ns=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:Ui,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],uu=i=>ns.findIndex(t=>i<=t.upTo),fn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,GM=[{key:"wd",n:7,name:"WEEK",labels:fc},{key:"mo",n:12,name:"YEAR",labels:vp}],HM={key:"age",n:ns.length,name:"WAITING",labels:ns.map(i=>i.short)},ci=(i,t)=>i/t*2*Math.PI-Math.PI/2;function WM(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!Ve(c)&&c.tasks>0),n=(c,u,p,g)=>({cluster:c,name:u,wd:p?p.wd:new Array(7).fill(0),mo:p?p.mo:new Array(12).fill(0),tot:p?p.wd.reduce((d,v)=>d+v,0):0,tasked:[...g].sort((d,v)=>fn(v)-fn(d)||(d.id<v.id?-1:1)),tasks:g.reduce((d,v)=>d+v.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(u=>u.cluster===c))).filter(c=>c.tot>=bp||c.tasks).sort((c,u)=>c.tot-u.tot||c.tasks-u.tasks||c.cluster-u.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-lu).some(c=>c.tasks),l=r.slice(-(a?lu-1:lu));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(hu,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function ZM(i,t=new Date,e=!1){let n=WM(i),s=yr+n.length*Vo,r=2*s+6,o=n.some(d=>d.tot>=bp),a=n.flatMap(d=>d.tasked),l=[...o?GM:[],...a.length?[HM]:[]],h=[],c=l.map((d,v)=>{let y=new Array(d.n).fill(0);n.forEach((_,w)=>{let M=d.key==="age"?ns.map((f,b)=>_.tasked.filter(C=>uu(fn(C))===b)):null,T=M?M.map(f=>f.length):_[d.key],E=Math.max(1,...T);for(let f=0;f<d.n;f++){let b=T[f],C=b/E;y[f]+=b,h.push({dial:v,ring:w,s:f,v:b,t:C,cluster:_.cluster,a0:ci(f,d.n),a1:ci(f+1,d.n),r0:yr+w*Vo,r1:yr+w*Vo+Sp,h:b?.15+zM*C:.04,...M?{tasks:M[f].reduce((R,F)=>R+F.tasks,0),holding:b>0&&ns[f].upTo>Ui}:{}})}});let m=(v-(l.length-1)/2)*r;return{...d,centre:e?[0,m]:[m,0],totals:y,peak:y.indexOf(Math.max(...y))}}),u=(t.getDay()+6)%7,p=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),g=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:u,mo:g,frac:{wd:(u+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(g+(t.getDate()-1+t.getHours()/24)/p)/12}},tasks:a.reduce((d,v)=>d+v.tasks,0),notes:a.length,holding:a.filter(d=>fn(d)>Ui).length}}var cu=(i,t)=>i[t].indexOf(Math.max(...i[t])),wp={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,u=ZM(s,r.now||new Date,c),p=N=>(i.scene.add(N),N);if(u.rings.length<1){let N=()=>"Nothing to show yet";return t.stat(N()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:N,today:()=>null,api:{empty:!0}}}let g=N=>N===hu?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(vt=>vt.id===N))%l.palette.length],d=u.dials.filter(N=>N.key!=="age"),v=new It("#1f2933"),y=new It("#1a2027"),m=new It,_=new It,w=(N,vt,mt)=>[N.centre[0]+Math.cos(vt)*mt,N.centre[1]+Math.sin(vt)*mt];i.sky({top:"#02040a",haze:"#070b14"});let M=[],T=[],E=N=>N.n<9?3:2,f=(...N)=>{for(let vt of N)M.push(vt[0],vt[1],vt[2])};for(let N of u.cells){let vt=u.dials[N.dial],mt=M.length/3,it=E(vt),P=(N.a1-N.a0)/it,S=.012,k=(ct,ut,ot)=>{let[ht,Tt]=w(vt,ct,ut);return[ht,ot,Tt]};for(let ct=0;ct<it;ct++){let ut=N.a0+ct*P+(ct===0?S:0),ot=N.a0+(ct+1)*P-(ct===it-1?S:0);f(k(ut,N.r0,N.h),k(ot,N.r0,N.h),k(ot,N.r1,N.h),k(ut,N.r0,N.h),k(ot,N.r1,N.h),k(ut,N.r1,N.h)),f(k(ut,N.r1,0),k(ot,N.r1,0),k(ot,N.r1,N.h),k(ut,N.r1,0),k(ot,N.r1,N.h),k(ut,N.r1,N.h)),f(k(ut,N.r0,0),k(ot,N.r0,N.h),k(ot,N.r0,0),k(ut,N.r0,0),k(ut,N.r0,N.h),k(ot,N.r0,N.h))}let Y=N.a0+S,nt=N.a1-S;f(k(Y,N.r0,0),k(Y,N.r1,0),k(Y,N.r1,N.h),k(Y,N.r0,0),k(Y,N.r1,N.h),k(Y,N.r0,N.h)),f(k(nt,N.r0,0),k(nt,N.r1,N.h),k(nt,N.r1,0),k(nt,N.r0,0),k(nt,N.r0,N.h),k(nt,N.r1,N.h)),T.push([mt,M.length/3-mt,it*6])}let b=new de().setAttribute("position",new Xt(M,3)),C=new Xt(new Float32Array(M.length),3);b.setAttribute("color",C),p(new ie(b,new xe({vertexColors:!0,side:be}))).frustumCulled=!1;let R=[],F=(N,vt,mt)=>{for(let it=0;it<96;it++){let[P,S]=w(N,it/96*2*Math.PI,vt),[k,Y]=w(N,(it+1)/96*2*Math.PI,vt);mt.push(P,.02,S,k,.02,Y)}};u.dials.forEach(N=>{F(N,yr-.6,R),F(N,u.rOut+.7,R);for(let vt=0;vt<N.n;vt++){let mt=ci(vt,N.n),[it,P]=w(N,mt,u.rOut+.7),[S,k]=w(N,mt,u.rOut+1.1);R.push(it,.02,P,S,.02,k)}});{let N=new de().setAttribute("position",new Xt(R,3));p(new on(N,new Ze({color:"#94a3b8",transparent:!0,opacity:.55})))}let D=[],O=[];d.forEach(N=>{let vt=u.now.frac[N.key],mt=ci(vt*N.n,N.n),it=u.now[N.key],P=yr-.6,S=u.rOut+.4,[k,Y]=w(N,mt,P),[nt,ct]=w(N,mt,S);D.push(k,.3,Y,nt,.3,ct);for(let ut of[ci(it,N.n),ci(it+1,N.n)]){let[ot,ht]=w(N,ut,P),[Tt,I]=w(N,ut,S);O.push(ot,.3,ht,Tt,.3,I)}});let A=(N,vt)=>{let mt=new de().setAttribute("position",new Xt(N,3));return p(new on(mt,new Ze({color:dc,transparent:!0,opacity:vt})))};A(D,1);let B=A(O,.55),V=d.map(N=>{let vt=ci(u.now.frac[N.key]*N.n,N.n),[mt,it]=w(N,vt,u.rOut+.4),P=p(new ie(new me(.4,12,8),new xe({color:dc})));return P.position.set(mt,.3,it),P}),X=new Map(u.rings.map(N=>[N.cluster,N])),G=N=>(N===hu?X.get(N).tasked:s.nodes.filter(vt=>vt.cluster===N&&!Ve(vt))).slice().sort((vt,mt)=>mt.inlinks+mt.outlinks-(vt.inlinks+vt.outlinks)||(vt.id<mt.id?-1:1)),j=new Map(u.rings.flatMap(N=>N.tasked.map(vt=>[vt.id,{n:vt,cluster:N.cluster}]))),st=null,rt=null,$=null,Q=null,J=N=>u.dials[N.dial].key==="age",U=N=>J(N)?ns[N.s].long:u.dials[N.dial].labels[N.s],z=N=>Math.round(100*N.v/Math.max(1,X.get(N.cluster).tot)),ft=new Map(u.cells.map((N,vt)=>[`${N.dial}:${N.ring}:${N.s}`,vt])),pt=N=>{let vt=j.get(N);return vt&&u.cells.find(mt=>J(mt)&&mt.cluster===vt.cluster&&mt.s===uu(fn(vt.n)))},xt=N=>X.get(N.cluster).tasked.filter(vt=>uu(fn(vt))===N.s),Mt=N=>`${Qt(X.get(N.cluster).name,28)} \xB7 ${U(N)} \xB7 `+(J(N)?`${bt(N.v,"note")} \xB7 ${bt(N.tasks,"open task")}`:bt(N.v,"mention")),wt=()=>d.map(N=>N.labels[N.peak]).join(" \xB7 "),Lt=()=>{if(Q!=null)return Mt(u.cells[Q]);if($){let N=j.get($).n;return`${Qt(N.name,28)} \xB7 ${bt(N.tasks,"open task")} \xB7 waiting ${bt(fn(N),"day")}`}if(rt!=null)return Mt(u.cells[rt]);if(st!=null){let N=X.get(st);return[Qt(N.name,28),...N.tot?[`busiest ${fc[cu(N,"wd")]} \xB7 ${vp[cu(N,"mo")]} \xB7 ${bt(N.tot,"mention")}`]:[],...N.tasks?[bt(N.tasks,"open task")]:[]].join(" \xB7 ")}return[bt(u.rings.length,"topic"),...d.length?[`busiest ${wt()}`]:[],...u.tasks?[bt(u.tasks,"open task")]:[]].join(" \xB7 ")};function Et(){let N=C.array;u.cells.forEach((mt,it)=>{let P=st==null||mt.cluster===st,[S,k,Y]=T[it],nt=it===Q||it===rt;mt.v?_.copy(v).lerp(m.set(mt.holding?Mp:g(mt.cluster)),mt.holding?.45+.55*mt.t:.15+.85*mt.t):_.copy(y),P||_.multiplyScalar(.3),nt&&_.lerp(m.set(l.fg),.35);for(let ct=0;ct<k;ct++){let ut=ct<Y?1:.62;N[(S+ct)*3]=_.r*ut,N[(S+ct)*3+1]=_.g*ut,N[(S+ct)*3+2]=_.b*ut}}),C.needsUpdate=!0;let vt=[];if(u.dials.forEach(mt=>{let it=mt.key==="age"?null:u.now[mt.key];mt.labels.forEach((P,S)=>{let k=(ci(S,mt.n)+ci(S+1,mt.n))/2,[Y,nt]=w(mt,k,u.rOut+1.6);vt.push({text:P,at:[Y,0,nt],color:S===it?dc:mt.key==="age"&&ns[S].upTo>Ui?"#fecaca":"#e2e8f0"})}),vt.push({text:mt.name,at:[mt.centre[0],0,mt.centre[1]],dy:-11,color:"#94a3b8"},{text:mt.key==="age"?`${u.holding} past ${Ui} days`:`busiest: ${mt.labels[mt.peak]}`,at:[mt.centre[0],0,mt.centre[1]],dy:11,color:"#f8fafc"})}),st!=null){let mt=G(st)[0],it=X.get(st),P=u.dials[0],S=u.rings.indexOf(it),[k,Y]=w(P,ci(0,P.n),yr+S*Vo+Sp/2);vt.push({text:Qt(it.name,26),at:[k,.5,Y],strong:!0,dy:-10,...mt?{run:()=>o(mt.id),title:`Open ${mt.name}`}:{}})}if($){let mt=pt($),it=u.dials[mt.dial],[P,S]=w(it,(mt.a0+mt.a1)/2,(mt.r0+mt.r1)/2),k=j.get($).n;vt.unshift({text:Qt(k.name,30),at:[P,mt.h+.5,S],strong:!0,dy:-18,run:()=>tt($),title:`Open ${k.name}`})}t.labels(vt),t.stat(Lt())}let Dt=()=>{Et(),ne(),h()};function Zt(N){st=st===N&&rt==null&&!$?null:N,rt=$=null,Dt()}function Ht(N){let vt=u.cells[N],mt=rt===N&&!$;rt=mt?null:N,st=mt?null:vt.cluster,$=null,Dt()}function Vt(){st=rt=$=null,Dt()}function Wt(N){let vt=j.get(N);vt&&($=N,st=vt.cluster,rt=Q=null,Dt())}function tt(N){Wt(N),o(N)}let Ut=()=>a("triage"),Pt=u.rings.flatMap(N=>N.tasked).filter(N=>fn(N)>Ui).sort((N,vt)=>fn(vt)-fn(N)),te=u.rings.flatMap(N=>N.tasked).sort((N,vt)=>fn(vt)-fn(N))[0],$t=u.rings.filter(N=>N.tot>=10).map(N=>({r:N,k:Math.max(...N.wd)/N.tot})).sort((N,vt)=>vt.k-N.k)[0],et=[];Pt.length&&et.push({text:`${bt(Pt.length,"note")} ${Pt.length===1?"has":"have"} a task waiting more than ${Ui} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:Ut}),te&&fn(te)>30&&et.push({text:`${Qt(te.name,40)} has waited longest: ${fn(te)} days.`,label:"Open note",run:()=>tt(te.id)}),d.length&&et.push({text:`Mentions peak on ${d[0].labels[d[0].peak]} and in ${d[1].labels[d[1].peak]}.`,label:"Busiest topic",run:()=>Zt(u.rings[u.rings.length-1].cluster)}),$t&&$t.k>.3&&et.push({text:`${$t.r.name} clusters on ${fc[cu($t.r,"wd")]}: ${Math.round($t.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Zt($t.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...u.tasks?[{color:Mp,text:`tasks waiting ${Ui}+ days`}]:[],...d.length?[{color:dc,text:"now"}]:[]],insights:et});let ue=N=>{let vt=((s.timeline||{}).clusters||{})[N];return!vt||vt.length<2?[]:[`This week ${bt(vt[vt.length-1],"mention")} \xB7 usual ${(vt.slice(0,-1).reduce((mt,it)=>mt+it,0)/(vt.length-1)).toFixed(1)}`]};function ne(){let N=rt!=null||$,vt=st!=null&&!N?G(st)[0]:null,mt=$?pt($):rt!=null?u.cells[rt]:null,it=mt?xt(mt).slice(0,3):[];t.controls({lines:mt?[`${X.get(mt.cluster).name} \xB7 ${ns[mt.s].long}`,...ue(mt.cluster)]:st!=null?[X.get(st).name,...ue(st)]:["Pick a cell to see its topic"],buttons:[...it.map(P=>({label:Qt(P.name,18),title:`Open ${P.name}, ${bt(P.tasks,"open task")}, waiting ${bt(fn(P),"day")}`,run:()=>tt(P.id)})),...vt?[{label:`Open ${Qt(vt.name,18)}`,title:`Open ${vt.name}, the topic's most linked note`,run:()=>o(vt.id)}]:[],...u.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:Ut}]:[],...st!=null?[{label:"Clear",title:"Show every topic again",run:Vt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Wt(r.selected),ne(),Et();let ae=u.rings[u.rings.length-1];return{targets:()=>u.cells.map((N,vt)=>{let mt=u.dials[N.dial],it=(N.a0+N.a1)/2,[P,S]=w(mt,it,(N.r0+N.r1)/2),k=(N.a1-N.a0)*(N.r0+N.r1)/2,Y=`${X.get(N.cluster).name} \xB7 ${U(N)} \xB7 `+(J(N)?`${bt(N.v,"note")}, ${bt(N.tasks,"open task")}`:`${bt(N.v,"mention")} (${z(N)}%)`);return{at:[P,N.h/2,S],r:Math.max(.55,Math.min(Vo*.6,k*.4)),key:{kind:"ring",id:N.cluster,cell:vt,tip:Y}}}),click(N){if(N.kind!=="ring")return;let vt=u.cells[N.cell];J(vt)&&vt.v?Ht(N.cell):Zt(N.id)},hover(N){let vt=N&&N.kind==="ring"?N.cell:null;vt!==Q&&(Q=vt,Et())},update(N){!("selected"in N)||N.selected===$||(j.has(N.selected)?Wt(N.selected):$&&Vt())},tick(N){let vt=.5+.5*Math.sin(N*2*Math.PI/4);V.forEach(mt=>mt.scale.setScalar(.85+.45*vt)),B.material.opacity=.3+.5*vt},stat:Lt,today(){if(Pt.length)return{text:`${bt(Pt.length,"note")} ${Pt.length===1?"has":"have"} tasks waiting ${Ui}+ days \xB7 oldest: ${Qt(Pt[0].name,30)} (${fn(Pt[0])} days)`,label:"Triage",run:Ut};if(!d.length)return null;let N=u.now.wd,vt=u.rings.filter(it=>it.tot).map(it=>({r:it,k:it.wd[N]/it.tot})).sort((it,P)=>P.k-it.k)[0],mt=vt&&G(vt.r.cluster)[0];return vt&&vt.k>0?{text:`It is ${fc[N]}: ${Qt(vt.r.name,30)} usually comes up most on this day (${Math.round(vt.k*100)}% of its mentions)`,label:mt?"Open note":"Show ring",run:()=>mt?o(mt.id):Zt(vt.r.cluster)}:null},relabel:()=>ne(),fits:N=>N<1===c,api:{beadScale:()=>V[0]?V[0].scale.x:null,layout:()=>u,focus:()=>st,selected:()=>$,hovered:()=>Q,tilted:()=>e.tilted,rings:()=>u.rings.length,cells:()=>u.cells.length,vertical:()=>c,cell:(N,vt,mt)=>ft.get(`${N}:${vt}:${mt}`),top:()=>ae&&ae.cluster},dispose(){}}}};var YM=4,XM=1.3,JM=1.15,Cp=4,Ep="#f87171",Tp="#fde047",Ap="#22d3ee",jM=2.399963;function qM(i,t){let e=new Map(t.ids.map((d,v)=>[d,v])),n=$e(i.nodes),s=$i(i),r=new Map,o=new Map,a=(d,v,y)=>{d.has(v)||d.set(v,[]),d.get(v).push(y)};for(let[d,v]of t.edges)a(r,t.ids[d],t.ids[v]),a(o,t.ids[v],t.ids[d]);let l=i.nodes.filter(d=>e.has(d.id)&&!Ve(d)&&!d.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(d=>t.level[e.get(d.id)])))),c=Array.from({length:h},()=>[]);for(let d of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(d.id)])-1))].push(d);let u=[];c.forEach((d,v)=>{d.sort((y,m)=>y.cluster-m.cluster||n(m)-n(y)),d.forEach((y,m)=>{let _=t.level[e.get(y.id)],w=JM*Math.sqrt(m+.5)*1.5,M=m*jM,T=(o.get(y.id)||[]).length;u.push({n:y,x:w*Math.cos(M),z:w*Math.sin(M),y:_-1,r:.3+.9*Math.sqrt(Math.max(0,n(y))),level:_,band:v,reliedOn:T,leansOn:(r.get(y.id)||[]).length,endangered:T>=Cp&&s(y)})})});let p=Math.max(4,...u.map(d=>Math.hypot(d.x,d.z)))+2,g=Math.max(YM,XM*p/(h-1));for(let d of u)d.y*=g;return{notes:u,bands:c.map(d=>d.length),radius:p,gap:g,up:d=>o.get(d)||[],down:d=>r.get(d)||[]}}var Rp=(i,t,e)=>new It(i).lerp(new It(t),e),Ip={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=qM(e,n.web),h=l.notes,c=n.web.stats,u=G=>(i.scene.add(G),G);if(h.length<3){let G=()=>bt(h.length,"note");return t.stat(G()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${bt(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:G,today:()=>null,api:{empty:!0}}}let p=new Map(h.map(G=>[G.n.id,G])),g=G=>G.n.name,d=new Kt,v=G=>G.endangered?Ep:o.palette[(G.n.cluster||0)%o.palette.length],y=l.bands.map((G,j)=>{if(!G)return null;let st=u(new ie(new bi(l.radius,48),new xe({color:Rp(o.palette[j%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:be})));return st.rotation.x=-Math.PI/2,st.position.y=j*l.gap-.4,st.frustumCulled=!1,st}),m=u(new se(new me(1,14,10),new xe,h.length));m.frustumCulled=!1;let _=G=>u(new on(new de,new Ze({color:G,transparent:!0,opacity:.9}))),w=_(Tp),M=_(Ap);w.frustumCulled=M.frustumCulled=!1;let T=n.selected&&p.has(n.selected)?n.selected:null,E=null,f=()=>E||T,b=new Set,C=h.filter(G=>G.endangered),R=G=>G.endangered?" \xB7 stale, others rest on it":"",F=()=>{let G=f()&&p.get(f());return G?`${g(G)} \xB7 rests on ${bt(G.leansOn,"note")} \xB7 ${bt(G.reliedOn,"note")} rest on it${R(G)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${bt(C.length,"endangered note")}`},D=(G,j,st)=>st.push(G.x,G.y,G.z,j.x,j.y,j.z);function O(){let G=f();b.clear(),G&&(b.add(G),l.up(G).forEach($=>b.add($)),l.down(G).forEach($=>b.add($))),h.forEach(($,Q)=>{m.setMatrixAt(Q,d.makeScale($.r,$.r,$.r).setPosition($.x,$.y,$.z)),m.setColorAt(Q,Rp(v($),o.bg,!G||b.has($.n.id)?0:.8))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let j=[],st=[];if(G){let $=p.get(G);l.up(G).forEach(Q=>p.has(Q)&&D(p.get(Q),$,j)),l.down(G).forEach(Q=>p.has(Q)&&D($,p.get(Q),st))}w.geometry.setAttribute("position",new Xt(j,3)),w.visible=j.length>0,M.geometry.setAttribute("position",new Xt(st,3)),M.visible=st.length>0;let rt=l.bands.map(($,Q)=>$?{text:`${Q===0?"Level 1 \xB7 the base":"Level "+(Q+1)} (${$})`,at:[-l.radius,Q*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(G){let $=p.get(G);rt.unshift({text:Qt(g($),34),at:[$.x,$.y+$.r,$.z],strong:!0,dy:-18,run:()=>A(G),title:`Open ${g($)}`})}t.labels(rt),t.stat(F())}function A(G){T=G,O(),a(),s(G)}let B=[...C].sort((G,j)=>j.reliedOn-G.reliedOn)[0],V=[...h].filter(G=>G.band===0).sort((G,j)=>j.reliedOn-G.reliedOn)[0],X=[];return B&&X.push({text:`${g(B)} holds up ${bt(B.reliedOn,"note")} and has not been edited in ${B.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>A(B.n.id)}),V&&V.reliedOn&&X.push({text:`${g(V)} is the most relied-on note at the base: ${bt(V.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>A(V.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${Cp} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:Ep,text:"stale, and others rest on it"},{color:Tp,text:"rests on the picked note"},{color:Ap,text:"the picked note rests on"}],insights:X}),t.controls({lines:["Pick a note to see what rests on it"]}),O(),{targets:()=>h.map(G=>({at:[G.x,G.y,G.z],r:Math.max(G.r*1.2,.9),key:{kind:"note",id:G.n.id,tip:`${g(G)} \xB7 level ${G.level.toFixed(1)}${R(G)}`}})),click(G){G.kind==="note"&&A(G.id)},hover(G){let j=G&&G.kind==="note"?G.id:null;j!==E&&(E=j,O())},update(G){"selected"in G&&(T=G.selected&&p.has(G.selected)?G.selected:null,O())},stat:F,today:()=>B?{text:`${g(B)} is stale and ${bt(B.reliedOn,"note")} rest on it`,label:"Open note",run:()=>A(B.n.id)}:null,api:{layout:()=>l,selected:()=>T,hold(){},notes:()=>h.length},dispose(){for(let G of[...y.filter(Boolean),m,w,M])G.geometry.dispose(),G.material.dispose()}}}};var du=18,QM=1.15,KM=1.3,$M=7,t1=.16,e1=.55,Up=1.25,pc="#f8fafc",n1=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function i1(i,t){let e=new Map(i.nodes.map(m=>[m.id,m])),n=new Map(t.stations.filter(m=>e.has(m.id)).map(m=>[m.id,m])),s=t.lines.map(m=>({...m,stops:m.stops.filter(_=>n.has(_))})).filter(m=>m.stops.length>1),r=[...new Set(s.flatMap(m=>m.stops))],o=r.map(m=>n.get(m).x),a=r.map(m=>n.get(m).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(m=>Math.hypot(n.get(m).x-l,n.get(m).y-h))),u=du/c,p=m=>[(n.get(m).x-l)*u,(n.get(m).y-h)*u],g=Math.min($M,Math.max(KM,QM*du/Math.max(1,s.length-1))),d=s.map((m,_)=>{let w=(s.length-1-_)*g,M=[];return m.stops.forEach((T,E)=>{let f=p(T);if(!E)M.push([f[0],w,f[1]]);else for(let[b,C]of n1(p(m.stops[E-1]),f))M.push([b,w,C])}),{c:m.c,name:m.name,y:w,stops:m.stops,track:M}}),v=new Map;for(let m of s)m.stops.forEach((_,w)=>{if(!w)return;let M=p(_),T=p(m.stops[w-1]),E=Math.hypot(M[0]-T[0],M[1]-T[1]);for(let f of[_,m.stops[w-1]])v.set(f,Math.min(v.has(f)?v.get(f):1/0,E))});let y=r.map(m=>{let _=e.get(m),w=d.map((E,f)=>E.stops.includes(m)?f:-1).filter(E=>E>=0),[M,T]=p(m);return{id:m,n:_,x:M,z:T,lines:w,ys:w.map(E=>d[E].y),r:Math.max(t1,Math.min(e1,.26+(_.recent||0)*.02,v.get(m)*.45/Up)),connects:w.length>1||!!_.bridge}});return{lines:d,stations:y,gap:g,radius:du}}var Pp=(i,t,e)=>new It(i).lerp(new It(t),e),Np={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=i1(e,n.subway),h=Q=>(i.scene.add(Q),Q.frustumCulled=!1,Q);if(!l.lines.length){let Q=()=>"No lines yet";return t.stat(Q()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Q,today:()=>null,api:{empty:!0}}}let c=Q=>o.palette[(l.lines[Q].c||0)%o.palette.length],u=new Map(l.stations.map(Q=>[Q.id,Q])),p=new Kt,g=new Le,d=new W(0,1,0),v=new W,y=new W,m=new W,_=new W,w=new W,M=[];l.lines.forEach((Q,J)=>Q.track.forEach((U,z)=>{z&&M.push({from:Q.track[z-1],to:U,r:.13,line:J})}));for(let Q of l.stations)Q.ys.length>1&&M.push({from:[Q.x,Math.min(...Q.ys),Q.z],to:[Q.x,Math.max(...Q.ys),Q.z],r:.07,shaft:Q});let T=h(new se(new pe(1,1,1,8),new xe,M.length)),E=l.stations.flatMap(Q=>Q.lines.map(J=>({s:Q,line:J,y:l.lines[J].y}))),f=h(new se(new me(1,14,10),new xe,E.length));M.forEach((Q,J)=>{v.set(...Q.from),y.set(...Q.to),_.subVectors(y,v);let U=_.length();T.setMatrixAt(J,p.compose(m.addVectors(v,y).multiplyScalar(.5),g.setFromUnitVectors(d,U?_.normalize():d),w.set(Q.r,Math.max(.001,U),Q.r)))}),E.forEach((Q,J)=>{let U=Q.s.r*(Q.s.connects?Up:1);f.setMatrixAt(J,p.makeScale(U,U,U).setPosition(Q.s.x,Q.y,Q.s.z))});let b=n.selected&&u.has(n.selected)?n.selected:null,C=null,R=null,F=()=>C||b,D=l.stations.filter(Q=>Q.connects),O=()=>R!=null?[R]:F()?u.get(F()).lines:null,A=()=>{let Q=F()&&u.get(F());return Q?`${Qt(Q.n.name,40)} \xB7 on ${Q.lines.map(J=>l.lines[J].name).join(" and ")}`:R!=null?`${l.lines[R].name} \xB7 ${bt(l.lines[R].stops.length,"station")}`:`${bt(l.lines.length,"line")} \xB7 ${bt(l.stations.length,"station")} \xB7 ${D.length} connect topics`};function B(){let Q=O(),J=(U,z)=>Pp(U,o.bg,z?0:.82);M.forEach((U,z)=>T.setColorAt(z,U.shaft?J(pc,!Q||U.shaft.lines.some(ft=>Q.includes(ft))):J(c(U.line),!Q||Q.includes(U.line)))),E.forEach((U,z)=>f.setColorAt(z,J(U.s.connects?pc:Pp(c(U.line),pc,.45),!Q||Q.includes(U.line)))),T.instanceColor.needsUpdate=!0,f.instanceColor.needsUpdate=!0,t.stat(A())}function V(){let Q=b&&u.get(b),J=l.lines.map((U,z)=>({text:U.name,at:U.track[0],color:c(z),dy:-16,run:()=>G(z),title:`Show the ${U.name} line alone`}));if(R!=null)for(let U of l.lines[R].stops){let z=u.get(U);J.push({text:Qt(z.n.name,28),at:[z.x,l.lines[R].y,z.z],dy:18,run:()=>X(U),title:`Open ${z.n.name}`})}Q&&J.unshift({text:Qt(Q.n.name,34),at:[Q.x,Math.max(...Q.ys),Q.z],strong:!0,dy:-20,run:()=>X(Q.id),title:`Open ${Q.n.name}`}),t.labels(J),t.chip(R!=null?`Line: ${l.lines[R].name}`:null,()=>G(R))}function X(Q){b=Q,B(),V(),a(),s(Q)}function G(Q){R=R===Q?null:Q,R!=null&&(b=C=null),B(),V(),a()}let j=Q=>l.lines[Q].stops.reduce((J,U)=>J+(u.get(U).n.recent||0),0),st=l.lines.map((Q,J)=>J).sort((Q,J)=>j(J)-j(Q))[0],rt=[...l.stations].sort((Q,J)=>J.lines.length-Q.lines.length)[0],$=[];return j(st)&&$.push({text:`${l.lines[st].name} is the busiest line: ${bt(j(st),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>G(st)}),rt.lines.length>1&&$.push({text:`${rt.n.name} is on ${rt.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>X(rt.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:pc,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:$}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),B(),V(),{targets:()=>E.map(Q=>({at:[Q.s.x,Q.y,Q.s.z],r:Math.max(Q.s.r*1.3,.8),key:{kind:"note",id:Q.s.id,tip:`${Q.s.n.name} \xB7 ${l.lines[Q.line].name}`}})),click(Q){Q.kind==="note"&&X(Q.id)},hover(Q){let J=Q&&Q.kind==="note"?Q.id:null;J!==C&&(C=J,B())},update(Q){"selected"in Q&&(b=Q.selected&&u.has(Q.selected)?Q.selected:null,b&&(R=null),B(),V())},stat:A,today:()=>j(st)?{text:`Busiest line: ${l.lines[st].name} \xB7 ${bt(j(st),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>G(st)}:null,api:{layout:()=>l,selected:()=>b,only:()=>R},dispose(){for(let Q of[T,f])Q.geometry.dispose(),Q.material.dispose()}}}};var pu=[8,18,32],hi=[6,9,12],Lp=40,Fp="#ef4444",mc="#60a5fa",gc=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],s1=2.399963,zo=.95;function fu(i,t){let{own:e,adj:n}=Lo(i.nodes,i.links),s=$e(i.nodes),r=(f,b)=>s(e.get(b))-s(e.get(f))||(f<b?-1:1),o=[...e.keys()].filter(f=>n.get(f).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let f=0;f<h.length;f++)for(let b of n.get(h[f]))l.has(b)||(l.set(b,l.get(h[f])+1),h.push(b));let c=pu.map((f,b)=>{let C=h.filter(R=>l.get(R)===b+1).sort(r);return{all:C.length,ids:C.slice(0,f)}}),u=new Set,p=new Set;for(let f of i.links)f.kind==="link"&&f.source!==f.target&&e.has(f.source)&&e.has(f.target)&&(f.target===a&&u.add(f.source),f.source===a&&p.add(f.target));let g=u.size,d=p.size,v=g+d,y=Math.min(v,Lp),m=v?Math.max(g?1:0,Math.min(y-(d?1:0),Math.round(y*g/v))):0,_=[];for(let f=0,b=0;f<y;f++){let C=y>1?zo*.92*Math.cbrt(f+.35):0,R=1-2*((f*.618034+.5)%1),F=Math.sqrt(1-R*R),D=f*s1,O=Math.floor((f+1)*m/y)>b;O&&b++,_.push({at:[C*F*Math.cos(D),C*R,C*F*Math.sin(D)],proton:O})}let w=new W,M=[];c.forEach((f,b)=>{let C=new sn(...gc[b]);f.ids.forEach((R,F)=>{let D=F/f.ids.length*Math.PI*2+b*.7;w.set(hi[b]*Math.cos(D),hi[b]*Math.sin(D),0).applyEuler(C),M.push({id:R,shell:b,at:[w.x,w.y,w.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(R))))})})});let T=c.map((f,b)=>{let C=.5/Math.max(1,f.ids.length)*Math.PI*2+b*.7+Math.PI;return w.set(hi[b]*Math.cos(C),hi[b]*Math.sin(C),0).applyEuler(new sn(...gc[b])),[w.x,w.y,w.z]}),E=h[h.length-1];return{centre:a,own:e,protons:g,neutrons:d,shells:c,electrons:M,gaps:T,nucleus:_,nucleusR:zo*(1+.92*Math.cbrt(Math.max(y,1))),dist:f=>l.has(f)?l.get(f):null,within:h.filter(f=>l.get(f)>=1&&l.get(f)<=pu.length).length,linked:o.length,unreached:o.filter(f=>!l.has(f)),far:{id:E,d:l.get(E)}}}var Dp=["one link away","two links away","three links away"],kp={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=fu(e,n.selected),h=null,c=null,u=null,p=null,g=[];if(!l.centre)return Ki(t,r,bt(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let d=E=>l.own.get(E).name,v=E=>o.palette[(l.own.get(E).cluster||0)%o.palette.length],y=[],m=()=>new an({color:"#ffffff",specular:"#777777",shininess:55}),_=()=>`${d(l.centre)} \xB7 ${bt(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(E=>E.all).join(", ")} notes one, two and three links away`;function w(){h&&Ii(i.scene,h),h=new Be;let E=()=>new me(1,24,16);h.add(In(E(),m(),l.nucleus,(A,B,V)=>(V.makeScale(zo,zo,zo).setPosition(...A.at),A.proton?Fp:mc))),g=[[1.35,.16],[1.9,.07]].map(([A,B])=>{let V=new ie(new me(l.nucleusR*A,32,16),new xe({color:mc,transparent:!0,opacity:B,blending:jn,depthWrite:!1,side:Fe}));return h.add(V),V});let f=gc.map(A=>new sn(...A)),b=new W;c=Te(9,(A,B)=>{let V=Math.floor(A/3),X=B*(.9-.25*V)+A%3*Math.PI*2/3;return b.set(hi[V]*Math.cos(X),hi[V]*Math.sin(X),0).applyEuler(f[V]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),u=Te(63,(A,B)=>{let V=A%9,X=Math.floor(A/9)+1,G=Math.floor(V/3),j=B*(.9-.25*G)+V%3*Math.PI*2/3-X*.09;return b.set(hi[G]*Math.cos(j),hi[G]*Math.sin(j),0).applyEuler(f[G]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(u.object);let C=720,R=A=>[hi[A%3],(A*2654435761>>>0)%10007/10007,(A*40503>>>0)%7919/7919,(A*69069>>>0)%6007/6007];p=Te(C,(A,B)=>{let[V,X,G,j]=R(A),st=X*Math.PI*2+.05*B*(1+A%3),rt=Math.acos(2*G-1),$=V*(1+.16*(j-.5)+.02*Math.sin(B*2+A));return[$*Math.sin(rt)*Math.cos(st),$*Math.cos(rt),$*Math.sin(rt)*Math.sin(st)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(p.object),l.shells.forEach((A,B)=>{let V=new ie(new An(hi[B],.16-.04*B,8,160),new xe({color:Ce(mc,o.fg,.35+.15*B),transparent:!0,opacity:A.ids.length?.85-.2*B:.25}));V.rotation.set(...gc[B]),h.add(V)}),h.add(In(E(),m(),l.electrons,(A,B,V)=>(V.makeScale(A.r,A.r,A.r).setPosition(...A.at),v(A.id)))),i.scene.add(h);let F=[{text:Qt(d(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${d(l.centre)}`}];l.shells.forEach((A,B)=>{A.ids.length&&F.push({text:`${Dp[B]} (${A.ids.length<A.all?`${A.ids.length} of ${A.all}`:A.all})`,at:l.gaps[B],color:o.muted,dy:14})});for(let A of l.electrons.filter(B=>B.shell===0).slice(0,4))F.push({text:Qt(d(A.id),22),at:A.at,dy:-16,run:()=>R(A.id),title:`Open ${d(A.id)}`});t.labels(F),t.stat(_());let D=l.unreached[0],O=[];O.push({text:`${l.within} of ${bt(l.linked-1,"other linked note")} are within three links of ${d(l.centre)}.${l.far.d>3?` The farthest, ${d(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>R(l.far.id)}:{}}),l.shells[0].all===1&&O.push({text:`One link holds ${d(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>R(l.shells[0].ids[0])}),D&&O.push({text:`${bt(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${d(D)} is the most relied-on of them.`,label:"Open note",run:()=>R(D)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${d(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${Lp} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${pu.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:Fp,text:"a note that links to it"},{color:mc,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:O}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!y.length,run:()=>{l=fu(e,y.pop()),w(),a()}},{label:d(l.centre),title:`Open ${d(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function M(E){if(E===l.centre||!l.own.has(E))return;let f=fu(e,E);f.centre===E&&(y.push(l.centre),l=f,w())}function T(E){M(E),a(),s(E)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),w(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${d(l.centre)} \xB7 ${bt(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(E=>({at:E.at,r:Math.max(E.r*1.3,.9),key:{kind:"note",id:E.id,tip:`${d(E.id)} \xB7 ${Dp[E.shell]}`}}))],click(E){E.kind==="note"&&T(E.id)},update(E){"selected"in E&&E.selected&&M(E.selected)},stat:_,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>y.length},tick(E){c&&c.tick(E),u&&u.tick(E),p&&p.tick(E),g.forEach((f,b)=>f.scale.setScalar(1+.05*Math.sin(E*1.6+b)))},dispose(){h&&Ii(i.scene,h)}}}};var pn=9,_n=1.8,mu=48,Vp=40,Bp="#fbbf24";function Op(i,t){let e=hc(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(w=>w.cluster===t)),s=e[n],{adj:r}=Lo(i.nodes,i.links,{hubs:!0}),o=$e(i.nodes),a=ur(i.nodes),l=$i(i),h=s.moc||s.notes[0],c=s.notes.filter(w=>w!==h),u=new Set(c.map(w=>w.id)),p=r.get(h.id)||new Set,g=w=>({id:w.id,state:l(w)?"stale":a(w)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(w)))}),d={docked:[],second:[],adrift:[]};for(let w of c)(p.has(w.id)?d.docked:[...r.get(w.id)||[]].some(M=>u.has(M))?d.second:d.adrift).push(w);let v=d.docked.slice(0,mu).map((w,M,T)=>{let E=M/T.length*Math.PI*2+Math.PI/2;return{...g(w),a:E,at:[pn*Math.cos(E),pn*Math.sin(E),_n]}}),y=new Map(v.map(w=>[w.id,w.a])),m=d.second.slice(0,mu).map(w=>({...g(w),anchor:[...r.get(w.id)].filter(M=>y.has(M)).sort((M,T)=>y.get(M)-y.get(T))[0]||null})).sort((w,M)=>(w.anchor?y.get(w.anchor):99)-(M.anchor?y.get(M.anchor):99)||(w.id<M.id?-1:1)).map((w,M,T)=>{let E=M/T.length*Math.PI*2+Math.PI/2;return{...w,a:E,at:[pn*Math.cos(E),pn*Math.sin(E),-_n]}}),_=d.adrift.slice(0,Vp).map(w=>{let[M,T]=es(w.id),E=M*Math.PI*2,f=pn+4.5+4*T;return{...g(w),at:[f*Math.cos(E),f*Math.sin(E),(De(w.id)%100/100-.5)*8]}});return{topics:e.map(w=>({cluster:w.cluster,name:w.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:v,second:m,adrift:_,counts:{docked:d.docked.length,second:d.second.length,adrift:d.adrift.length}}}var zp={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(T=>[T.id,T])),h=T=>l.has(T)?l.get(T).cluster:void 0,c=Op(e,h(n.selected)),u=null,p=null,g=null;if(!c.core)return Ki(t,r,bt(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let d=T=>l.get(T).name,v=(T,E)=>T.length<E?`${T.length} of ${E}`:`${E}`,y=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function m(){u&&Ii(i.scene,u),u=new Be;let T=o.palette[(c.cluster||0)%o.palette.length],E=Ce(o.muted,o.bg,.25),f=Ce(o.muted,o.fg,.3),b=tt=>tt.state==="stale"?E:tt.state==="active"?Bp:T,C=tt=>new an({color:tt,specular:"#888888",shininess:40}),R=(tt,Ut,Pt,te)=>{let $t=new ie(tt,Ut);return $t.position.set(...Pt),te&&$t.rotation.set(...te),u.add($t),$t},F=Ce(f,"#000000",.45),D=Ce(T,"#ffffff",.1),O=new W,A=new Le,B=new Kt,V=(tt,Ut,Pt,te)=>u.add(In(tt,Ut,Pt,te));R(new pe(1.5,1.5,7,28),C(f),[0,0,0],[Math.PI/2,0,0]),R(new me(1.5,28,16),C(T),[0,0,3.5]),R(new me(1.5,28,16),C(F),[0,0,-3.5]),R(new pe(.22,.22,16,10),C(f),[0,0,0],[Math.PI/2,0,0]);for(let tt of[-2.7,-.9,.9,2.7])R(new An(1.56,.07,6,40),C(F),[0,0,tt]);for(let tt of[_n,-_n])R(new pe(2.1,2.1,.22,36),C(F),[0,0,tt],[Math.PI/2,0,0]),R(new An(2.1,.06,6,48),new an({color:D,emissive:D,emissiveIntensity:.6}),[0,0,tt+(tt>0?.12:-.12)]);V(new pe(.16,.26,.5,8),C(F),Array.from({length:6},(tt,Ut)=>Ut),(tt,Ut,Pt)=>Pt.makeRotationZ(tt/6*Math.PI*2).multiply(B.makeTranslation(1.05,0,-4.8)).multiply(B.makeRotationX(Math.PI/2)));let X=new me(1.5,24,8,0,Math.PI*2,0,.8);X.rotateX(-Math.PI/2),R(X,new an({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:be}),[0,0,8.4]),R(new pe(.05,.05,1.2,6),C(f),[0,0,8.7],[Math.PI/2,0,0]);let G=new an({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),j=[];for(let tt of[7.2,-7.2]){R(new pe(.12,.12,13,8),C(f),[0,0,tt],[0,0,Math.PI/2]);for(let Ut of[4,-4]){R(new Ee(5,2.6,.08),G,[Ut,0,tt]);for(let Pt=-2;Pt<=2;Pt++)j.push({at:[Ut+Pt*.83,0,tt+.06],sc:[.04,2.6,.05]});for(let Pt of[-.86,.86,1.3,-1.3])j.push({at:[Ut,Pt,tt+.06],sc:[5,.04,.05]})}}V(new Ee(1,1,1),C("#ffffff"),j,(tt,Ut,Pt)=>(Pt.compose(O.set(...tt.at),A.identity(),new W(...tt.sc)),"#6f84ad"));for(let tt of[_n,-_n]){R(new An(pn,.16,8,96),C(f),[0,0,tt]);for(let Pt of[.55,-.55])R(new An(pn-.15,.05,6,96),C(F),[0,0,tt+Pt]);let Ut=R(new pe(pn-.8,pn-.8,.9,96,1,!0),new an({color:F,specular:"#555555",shininess:30,side:be}),[0,0,tt],[Math.PI/2,0,0]);Ut.material.transparent=!0,Ut.material.opacity=.85}let st=Array.from({length:96},(tt,Ut)=>({a:Ut/96*Math.PI*2,z:Ut%2?_n:-_n}));V(new Ee(1,1,1),C("#ffffff"),st,(tt,Ut,Pt)=>(Pt.makeRotationZ(tt.a).setPosition(pn*Math.cos(tt.a),pn*Math.sin(tt.a),tt.z).multiply(B.makeScale(.12,.12,1.15)),F));let rt=Array.from({length:12},(tt,Ut)=>Ut/12*Math.PI*2);V(new Ee(1,1,1),C("#ffffff"),rt,(tt,Ut,Pt)=>(Pt.makeRotationZ(tt).setPosition((pn-.8)*Math.cos(tt),(pn-.8)*Math.sin(tt),0).multiply(B.makeScale(.28,.28,_n*2+.6)),f));let $=[...c.docked,...c.second],Q=new W,J=(tt,Ut,Pt,te)=>Ut.makeRotationZ(tt.a).setPosition(...tt.at).multiply(B.compose(O.set(Pt[0],Pt[1],Pt[2]),A.identity(),Q.set(te[0],te[1],te[2]))),U=tt=>tt.rotateZ(Math.PI/2);V(new Ee(1,1,1),C("#ffffff"),$,(tt,Ut,Pt)=>(J(tt,Pt,[0,0,0],[.85*tt.size,1.15*tt.size,1.1*tt.size]),b(tt))),V(U(new pe(.34,.42,1,10)),C("#ffffff"),$,(tt,Ut,Pt)=>(J(tt,Pt,[-.42*tt.size-.3,0,0],[.6,tt.size,tt.size]),F)),V(U(new pe(.03,.03,1,5)),C("#ffffff"),$,(tt,Ut,Pt)=>(J(tt,Pt,[.42*tt.size+.5+Ut%3*.25,0,.2],[1+Ut%3*.5,1,1]),"#8a96ad")),V(new Ee(1,1,1),C("#ffffff"),$,(tt,Ut,Pt)=>(J(tt,Pt,[0,0,Math.sign(tt.at[2])*(.55*tt.size+.5)],[.7*tt.size,1*tt.size,.04]),Ce(b(tt),"#000000",.35))),V(new Ee(1,1,1),new xe,$,(tt,Ut,Pt)=>(J(tt,Pt,[.43*tt.size,0,0],[.03,.85*tt.size,.14*tt.size]),tt.state==="stale"?"#3a3f4c":"#c9a05a"));let z=new Map(c.docked.map(tt=>[tt.id,tt.at])),ft=()=>new pe(1,1,1,6),pt=()=>new an({color:f,transparent:!0,opacity:.35,depthWrite:!1});u.add(In(ft(),pt(),c.docked,(tt,Ut,Pt)=>{_s(Pt,[0,0,_n],tt.at,.05)})),u.add(In(ft(),pt(),c.second.filter(tt=>tt.anchor),(tt,Ut,Pt)=>{_s(Pt,tt.at,z.get(tt.anchor),.05)}));let xt=new Mn(1,1),Mt=xt.getAttribute("position");for(let tt=0;tt<Mt.count;tt++){let Ut=Mt.getX(tt),Pt=Mt.getY(tt),te=Mt.getZ(tt),$t=1+.28*Math.sin(Ut*4.1+Pt*2.3)*Math.cos(te*3.7+Ut*1.9)+.12*Math.sin(Pt*9+te*7);Mt.setXYZ(tt,Ut*$t,Pt*$t,te*$t)}xt.computeVertexNormals(),u.add(In(xt,new an({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,(tt,Ut,Pt)=>(Pt.makeRotationZ(Ut).scale(Q.set(.6*tt.size,.45*tt.size,.5*tt.size)).setPosition(...tt.at),tt.state==="stale"?E:Ce(T,E,.6))));let wt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];u.add(Te(wt.length,tt=>wt[tt],{size:5,color:"#ff8a7a"}).object);let Lt=[...c.docked.map(tt=>[[0,0,_n],tt.at]),...c.second.filter(tt=>tt.anchor).map(tt=>[z.get(tt.anchor),tt.at])];p=Te(Lt.length,(tt,Ut)=>{let[Pt,te]=Lt[tt],$t=(Ut*.35+tt*.618)%1;return[Pt[0]+(te[0]-Pt[0])*$t,Pt[1]+(te[1]-Pt[1])*$t,Pt[2]+(te[2]-Pt[2])*$t]},{size:4,color:"#ffe9a8"}),u.add(p.object);let Et=150;g=Te(Et,(tt,Ut)=>{let Pt=tt/Et*Math.PI*2,te=tt%2?_n:-_n,$t=pn+(tt%3-1)*.35;return[$t*Math.cos(Pt),$t*Math.sin(Pt),te+.45*(tt%5===0?1:-1)*(.6+.4*Math.sin(Ut*2.5+tt*7)*(tt%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),u.add(g.object),i.scene.add(u);let Dt=tt=>({run:()=>s(tt.id),title:`Open ${d(tt.id)}`}),Zt=[{text:Qt(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let tt of c.docked.slice(0,5))Zt.push({text:Qt(d(tt.id),22),at:tt.at,dy:-14,...Dt(tt)});c.docked.length&&Zt.push({text:`docked (${v(c.docked,c.counts.docked)})`,at:[0,-pn,_n],color:o.muted,dy:16}),c.second.length&&Zt.push({text:`second ring (${v(c.second,c.counts.second)})`,at:[pn,0,-_n],color:o.muted,dy:16}),c.adrift.length&&Zt.push({text:`adrift (${v(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(Zt),t.stat(y());let Ht=[],Vt=c.counts.docked+c.counts.second+c.counts.adrift;Vt&&Ht.push({text:`${c.counts.docked} of ${bt(Vt,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${Qt(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&Ht.push({text:`${bt(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${d(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&Ht.push({text:`${bt(c.counts.adrift,"note")} link with nothing in ${c.name}. ${d(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${mu} modules and ${Vp} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:Bp,text:"edited lately"},{color:T,text:"a note of the topic"},{color:E,text:"stale"},{color:f,text:"spoke or strut = a link"}],insights:Ht});let Wt=tt=>()=>{_(c.topics[(c.index+tt+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:Wt(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:Wt(1)}]})}function _(T){if(T===void 0||T===c.cluster)return;let E=Op(e,T);E.cluster===T&&(c=E,m())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),m();let w={active:"edited lately",steady:"",stale:"stale"},M=(T,E)=>[d(T.id),E,w[T.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(T=>({at:T.at,r:.9*T.size,key:{kind:"note",id:T.id,tip:M(T,"docked")}})),...c.second.map(T=>({at:T.at,r:.9*T.size,key:{kind:"note",id:T.id,tip:M(T,"second ring")}})),...c.adrift.map(T=>({at:T.at,r:.8*T.size,key:{kind:"note",id:T.id,tip:M(T,"adrift")}}))],click(T){T.kind==="note"&&s(T.id)},update(T){"selected"in T&&T.selected&&_(h(T.selected))},stat:y,today:()=>c.adrift.length?{text:`${d(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:T=>{_(T),a()}},tick(T){p&&p.tick(T),g&&g.tick(T)},dispose(){u&&Ii(i.scene,u)}}}};var Mr=30,Zp=37,Yp=12,Xp=4,Gp=1.5,Hp="#ef4444",gu="#3b82f6",Go=.6,_r=2.1,ui=7.2,ws=5;function Wp(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=Gp*(o+a/2),h=Gp*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function r1(i){let t=i.nodes.filter(_=>!Ve(_)),e=ur(i.nodes),n=$i(i),s=i.quality&&i.quality.stale_days||180,r=(_,w)=>_.id<w.id?-1:1,o=t.filter(_=>(_.age||0)<=Mr).sort((_,w)=>e(w)-e(_)||r(_,w)),a=t.filter(n),l=a.filter(_=>_.age<=s+Mr),h=Wp(3),c=Wp(3,[1/3,2/3]),u=o.slice(0,Zp).map((_,w)=>({id:_.id,cluster:_.cluster,heat:e(_),at:h[w],h:2.2+3.2*e(_)})),p=a.filter(_=>_.inlinks>0).sort((_,w)=>w.inlinks-_.inlinks||r(_,w)),g=p.length?p[0].inlinks:1,d=p.slice(0,Yp).map((_,w)=>({id:_.id,cluster:_.cluster,links:_.inlinks,depth:.25+.75*(_.inlinks/g),at:c[w]})),v=new Map;for(let _ of o)v.set(_.cluster,(v.get(_.cluster)||0)+1);let y=new Map(i.clusters.map(_=>[_.id,_.label||_.name])),m=[...v].sort((_,w)=>w[1]-_[1]||_[0]-w[0]).slice(0,Xp).map(([_,w])=>({cluster:_,name:y.get(_)||`Topic ${_}`,edited:w,share:w/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:p.length,fuel:u,control:d,loops:m}}var Jp={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:Go,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=r1(e),l=new Map(e.nodes.map(f=>[f.id,f])),h=f=>l.get(f).name;if(!a.fuel.length&&!a.control.length)return Ki(t,s,bt(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${Mr} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,u=null,p=null,g=null,d=null,v=null,y=f=>r.palette[(f||0)%r.palette.length],m=()=>`${bt(a.edited,"note")} edited in ${Mr} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:bt(a.leaned,"control rod")}`,_=f=>Go+Math.PI+(f-(a.loops.length-1)/2)*1,w=(f,b,C)=>[b*Math.sin(f),C,b*Math.cos(f)];function M(){c&&Ii(i.scene,c),c=new Be;let f=Ce("#5b6b86",r.bg,.25),b=Ce("#1b2742",r.bg,.2),C=Ce(r.fg,r.bg,.25),R=U=>u==null||u===U?0:.82,F=(U,z)=>new an({color:U,specular:"#666666",shininess:35,...z}),D=(U,z,ft)=>{let pt=new ie(U,z);return pt.position.y=ft,c.add(pt),pt},O=(U,z)=>new pe(U,U,z,64,1,!0,Go+_r/2,Math.PI*2-_r),A=(U,z)=>new me(U,64,20,Go+_r/2+Math.PI/2,Math.PI*2-_r,z?0:Math.PI/2,Math.PI/2);D(new pe(19,19,1,64),F(b),-5.5);let B=(U,z,ft=be)=>new xe({color:U,transparent:!0,opacity:z,blending:jn,depthWrite:!1,side:ft});[8,12.5,16,18.4].forEach((U,z)=>{let ft=D(new us(U-.07,U+.07,96),B(z===3?"#38bdf8":"#1d4ed8",.55-z*.08),-4.98);ft.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(U=>{let z=D(new An(18,.045,6,128),B("#3b82f6",.5),U-1);z.rotation.x=Math.PI/2});for(let U=0;U<12;U++){let z=D(new An(18,.045,6,64,Math.PI/2),B("#3b82f6",.38),12);z.scale.y=.6,z.rotation.order="YXZ",z.rotation.y=U/12*Math.PI*2,z.rotation.z=0}let V=new no("#38bdf8",90,40,1.6);V.position.set(0,3.5,0),c.add(V),D(new pe(5.9,5.9,ui,48,1,!0),B("#22d3ee",.16,Fe),ui/2);let X={side:be,transparent:!0,opacity:.3,depthWrite:!1};D(O(18,17),F(b,X),3.5),D(A(18,!0),F(b,X),12).scale.y=.6,D(O(6.2,12),F(f,{side:be}),3),D(A(6.2,!1),F(f,{side:be}),-3).scale.y=.5,D(A(6.2,!0),F(f,{side:be}),9).scale.y=.5,D(new pe(5.9,5.9,.3,48),F(C),-.2),D(new pe(5.9,5.9,.3,48),F(C),ui),D(new pe(5.8,5.8,ui,48,1,!1,Go+_r/2,Math.PI*2-_r),new an({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:be}),ui/2);let G=U=>new pe(1,1,1,U);c.add(In(G(12),new an({color:"#ffffff",shininess:70}),a.fuel,(U,z,ft)=>(_s(ft,[U.at[0],0,U.at[1]],[U.at[0],U.h,U.at[1]],.42),Ce(Ce(C,y(U.cluster),.5+.5*U.heat),r.bg,R(U.cluster))))),c.add(In(G(8),F("#ffffff"),a.control,(U,z,ft)=>{let pt=ui-ws*U.depth;return _s(ft,[U.at[0],pt,U.at[1]],[U.at[0],pt+ws+1.4,U.at[1]],.2),Ce(C,r.bg,R(U.cluster))})),c.add(In(new me(1,12,8),F("#ffffff"),a.control,(U,z,ft)=>(ft.makeScale(.36,.36,.36).setPosition(U.at[0],ui-ws*U.depth+ws+1.4,U.at[1]),Ce(C,r.bg,R(U.cluster)))));let j=[];a.loops.forEach((U,z)=>{let ft=_(z),pt=.28+.5*U.share,xt=R(U.cluster),Mt=w(ft,13.5,0),wt=w(ft+.2,10.5,0),Lt=new ie(new pe(1.9,1.4,12,24),F(Ce(y(U.cluster),r.bg,xt)));Lt.position.set(Mt[0],1,Mt[2]),c.add(Lt);let Et=new ie(new me(1.9,24,12,0,Math.PI*2,0,Math.PI/2),F(Ce(y(U.cluster),r.bg,xt)));Et.position.set(Mt[0],7,Mt[2]),c.add(Et);let Dt=new ie(new pe(.9,.9,3.4,16),F(Ce(f,r.bg,xt)));Dt.position.set(wt[0],1.2,wt[2]),c.add(Dt),j.push({from:w(ft-.07,6.1,5),to:w(ft-.05,12.4,5),w:pt,c:Ce(Hp,r.bg,xt)},{from:w(ft+.05,12.6,1),to:[wt[0],1,wt[2]],w:pt,c:Ce(gu,r.bg,xt)},{from:[wt[0],2.4,wt[2]],to:w(ft+.12,6.1,3.2),w:pt,c:Ce(gu,r.bg,xt)})});let st=a.fuel.slice(0,48);p=Te(st.length,(U,z)=>{let ft=st[U],pt=(z*(.18+.1*(U*7%5)/5)+U*.37)%1;return[ft.at[0]+.35*Math.sin(z*2+U),pt*ui,ft.at[1]+.35*Math.cos(z*2+U)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(p.object);let rt=a.fuel.map(U=>[U.at[0],U.h,U.at[1]]);g=Te(rt.length,(U,z)=>[rt[U][0],rt[U][1]+.1+.05*Math.sin(z*3+U),rt[U][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(g.object);let $=a.loops.map((U,z)=>w(_(z),13.5,8));d=$.length?Te($.length*14,(U,z)=>{let ft=$[U%$.length],pt=(z*.12+U*.173)%1;return[ft[0]+.9*Math.sin(U*2.3+pt*4),ft[1]+pt*6,ft[2]+.9*Math.cos(U*1.7+pt*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,d&&c.add(d.object),v=j.length?Te(j.length*4,(U,z)=>{let ft=j[U%j.length],pt=(z*.22+Math.floor(U/j.length)/4)%1;return[0,1,2].map(xt=>ft.from[xt]+(ft.to[xt]-ft.from[xt])*pt)},{size:4,color:"#fff1c2",opacity:.95}):null,v&&c.add(v.object),c.add(In(G(12),F("#ffffff"),j,(U,z,ft)=>(_s(ft,U.from,U.to,U.w),U.c))),i.scene.add(c);let Q=a.loops.map((U,z)=>({text:`${Qt(U.name,20)} (${U.edited})`,at:w(_(z),13.5,9),dy:-14,run:()=>T(U.cluster),title:`Only ${U.name}`}));for(let U of a.fuel.slice(0,3))Q.push({text:Qt(h(U.id),22),at:[U.at[0],U.h,U.at[1]],dy:-14,run:()=>n(U.id),title:`Open ${h(U.id)}`});a.control[0]&&Q.push({text:Qt(h(a.control[0].id),22),at:[a.control[0].at[0],ui+ws+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(Q),t.stat(m());let J=u==null?null:a.loops.find(U=>U.cluster===u);t.chip(J?`Only ${J.name}`:null,()=>T(null))}function T(f){u=f===u?null:f,M(),o()}let E=[];return E.push({text:`${bt(a.edited,"note")} edited in the last ${Mr} days, and ${a.wentStale?`${bt(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&E.push({text:`${bt(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${bt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&E.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>T(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${Mr} days, taller and brighter the livelier it is; the ${Zp} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Yp} most linked are drawn. Each coolant loop is one of the ${Xp} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:Ce(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:Hp,text:"hot leg"},{color:gu,text:"cold leg, back to the vessel"}],insights:E}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),M(),{targets:()=>[...a.fuel.map(f=>({at:[f.at[0],f.h*.6,f.at[1]],r:.7,key:{kind:"note",id:f.id,tip:`${h(f.id)} \xB7 edited ${bt(l.get(f.id).age||0,"day")} ago`}})),...a.control.map(f=>({at:[f.at[0],ui-ws*f.depth+ws+1.4,f.at[1]],r:.6,key:{kind:"note",id:f.id,tip:`${h(f.id)} \xB7 stale \xB7 ${bt(f.links,"note")} link to it`}})),...a.loops.map((f,b)=>({at:w(_(b),13.5,4),r:2.4,key:{kind:"loop",id:f.cluster,tip:`${f.name} \xB7 ${bt(f.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(f){f.kind==="note"?n(f.id):f.kind==="loop"&&T(f.id)},update(){},stat:m,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${bt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:T,only:()=>u},tick(f){for(let b of[p,g,d,v])b&&b.tick(f)},dispose(){c&&Ii(i.scene,c)}}}};var xc={low:0,medium:1,high:2},o1=i=>20*(i+1)**2;async function jp({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in xc))throw new Error(`bench: detail is one of ${Object.keys(xc).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=No(),o=tc(i,Xo(),{fog:!1});try{o.scene.add(Wh(r,new Mn(1,xc[t]),e?new Re({roughness:.6}):new ds).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(_=>requestAnimationFrame(_)),u=performance.now(),p=u,g=u,d=0,v=0,y=0;for(;p-u<n+s;)p=await c(),o.orbit(p/2e3,.3,42),o.render(),p-u>=n&&(y?(d++,v=Math.max(v,p-g)):y=p),g=p;let m=p-y;return{atoms:r.n,detail:t,triangles:r.n*o1(xc[t]),light:e?"pbr":"basic",fps:m>0?Math.round(d*1e3/m*10)/10:0,worstMs:Math.round(v*10)/10,frames:d,gpu:h}}finally{o.dispose()}}var xu={cas9:Uf,genome:Bf,cones:Zf,loadpaths:ip,modes:rp,slime:up,clock:wp,foodweb:Ip,subway:Np,city:_p,atom:kp,station:zp,reactor:Jp},a1=Object.values(xu).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),qp={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function l1(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=qp[t];h&&(t=h.view,n={...h.inputs,...n});let c=xu[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(xu).join(", ")})`);let u=Sc(e);if(u.length||u.push(...bc(t,e,n)),u.length)throw new Error("vault-graph-views: "+u.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return Rf(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:Xo(a)})}return nm(c1);})();
